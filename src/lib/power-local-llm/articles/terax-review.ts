// Terax Review: terminal-first desktop workspace with an AI agent panel that can use local models
// Slug: terax-review
// Facts read 2026-12-23 from terax.app (home, docs, privacy, terms, security, about, changelog), the GitHub README, the GitHub API (crynta/terax-ai: Apache-2.0, v0.9.0 published 2026-10-16, last commit 2026-12-21) and the v0.9.0 release notes. Not hands-on tested, no network capture.
// Stale-project warning is OFF (repo updated 2026-12-21).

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
    "heroImage": "/images/terax-review-hero-en.webp",
    "title": "Terax Review: Terminal-First AI Workspace with Local Model Support",
    "seoTitle": "Terax Review: AI Terminal Workspace for Local Models",
    "intro": "Terax is a free, open-source desktop app that combines a terminal, code editor, file explorer, Git tools and an AI side panel. The panel can use your own API keys or local models served by LM Studio, MLX or Ollama. This review covers installation, the AI setup, what the developer says about privacy and what to compare.",
    "metaDescription": "Terax is an Apache-2.0 desktop terminal with an editor and AI agent panel. It works with your own API keys or local models via LM Studio, MLX or Ollama.",
    "twitterDescription": "Terax review: open-source terminal workspace with an AI panel that can use local models. Sources checked, not hands-on tested.",
    "audience": "Developers who want a free, lightweight terminal with an optional AI agent panel and the choice of local models or their own API keys.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "terax review",
    "targetKeywords": [
      "terax review",
      "terax ai terminal",
      "terminal with local llm",
      "ollama terminal coding agent",
      "open source ai terminal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Terax is a terminal-first desktop workspace with an AI agent panel that can run against local models.** It installs from a desktop package, and the AI features are optional. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Terax use local models?",
        "answer": "Yes, according to the developer: the AI panel can point at an LM Studio, MLX or Ollama endpoint, or at cloud providers with your own key.",
        "bullets": [
          "Apache-2.0 and free, with no account.",
          "Installers for macOS, Windows and Linux.",
          "Terax also works as a plain terminal if you skip the AI panel."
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
        "label": "Get Terax",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-terax"
      },
      {
        "label": "AI and Local Models",
        "anchor": "ai-and-local-models"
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
            "text": "Terax is an open-source desktop app that puts a terminal, code editor, Git tools, web preview and AI agent panel in one window."
          },
          {
            "type": "plain-terms",
            "text": "You use it like a terminal with extras; the AI panel only talks to a model if you connect one."
          }
        ],
        "items": [
          "The AI panel offers plans, sub-agents, file edits shown as diffs, and shell commands that need your approval.",
          "Local models connect through LM Studio, MLX or Ollama; cloud models need your own API key.",
          "The developer states there is no account and no telemetry; see Privacy and Limits.",
          "Version 0.9.0 was released on 16 October 2026; the last repository commit was on 21 December 2026.",
          "The app is about 7 MB on disk and is built with Tauri and Rust, according to the README."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Terax",
        "content": [
          "**Download the installer for your system from the GitHub Releases page, run it, then open Settings > AI to connect a provider.** Terax checks GitHub for signed updates; the developer says this can be switched off."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[terax.app](https://terax.app/)"
          },
          {
            "Item": "Source code",
            "Link": "[crynta/terax-ai](https://github.com/crynta/terax-ai)"
          },
          {
            "Item": "Releases",
            "Link": "[Terax 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0)"
          },
          {
            "Item": "Documentation",
            "Link": "[terax.app/docs](https://terax.app/docs)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[terax.app/privacy](https://terax.app/privacy)"
          }
        ],
        "note": "Release 0.9.0 lists a macOS DMG (Apple silicon and Intel), a Windows setup and MSI, and Linux AppImage, DEB and RPM files; the README also names an Arch (AUR) package and a Nix flake. The website footer labels the app a preview and still shows version 0.8.6."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Terax"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Terax": "0.9.0"
          },
          {
            "Attribute": "Last updated",
            "Terax": "21 December 2026"
          },
          {
            "Attribute": "License",
            "Terax": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Terax": "macOS, Windows, Linux"
          },
          {
            "Attribute": "Local models",
            "Terax": "LM Studio, MLX, Ollama (per the README)"
          },
          {
            "Attribute": "Cloud models",
            "Terax": "Your own API key or any OpenAI-compatible endpoint"
          },
          {
            "Attribute": "Price",
            "Terax": "Free; the About page says there is no paid product"
          },
          {
            "Attribute": "Company",
            "Terax": "crynta (individual maintainer); no company named"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-terax",
        "title": "What Terax Does",
        "content": [
          "**Terax packs the tools of a small development environment into one window of about 7 MB.** The README lists a terminal with split panels, a CodeMirror 6 editor, a file explorer, source control with a commit graph and a web preview for local dev servers.",
          "The developer calls it not a full IDE: there is no debugger interface and no refactoring tools. The About page says it can be used as a plain terminal with the AI side ignored.",
          "It is mostly built by one person, who goes by crynta on GitHub, according to the About page."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "AI Panel and Local Models",
        "content": [
          "**The AI panel can run against your own keys or against local models, according to the README.** In Settings > AI you pick a provider and paste a key, or point Terax at a local endpoint.",
          "The README and docs name LM Studio, MLX and Ollama for local inference, while the privacy policy and About page mention only LM Studio, so check the docs for the backend you plan to use."
        ],
        "columns": [
          "Area",
          "What the README lists"
        ],
        "rows": [
          {
            "Area": "Cloud providers",
            "What the README lists": "OpenAI, Anthropic, Google, Groq, xAI, OpenRouter and others"
          },
          {
            "Area": "Local models",
            "What the README lists": "LM Studio, MLX, Ollama"
          },
          {
            "Area": "Agent workflow",
            "What the README lists": "Plans, sub-agents, file edits, bash with approval"
          },
          {
            "Area": "Editor AI",
            "What the README lists": "Inline autocomplete with local model support; diffs per hunk"
          },
          {
            "Area": "Terminal agents",
            "What the README lists": "Can start Claude Code and send it follow-up work"
          },
          {
            "Area": "Memory",
            "What the README lists": "Project notes in a TERAX.md file"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The developer says Terax has no account, no analytics and no backend, and that network requests happen only when you trigger them.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The privacy policy says AI requests go directly to the provider you configured and are not proxied; that provider receives your prompt.",
          "The policy advises using a local model through LM Studio if retention matters, because then nothing leaves your machine.",
          "Update checks contact GitHub Releases; the policy says they can be disabled in the settings.",
          "API keys are stored in the operating system keychain, according to the README and the policy.",
          "The security page says file writes and shell commands from the agent need your approval, and that local model endpoints are trusted at the network level, so point Terax only at servers you control.",
          "Terax runs commands with your permissions, and the terms put responsibility for what you run and send to providers on you."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Terax vs. Alternatives",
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
            "Tool": "Terax",
            "Pick it when": "You want a terminal, editor and AI agent panel in one small app, with local model support",
            "Price": "Free; paid cloud keys are your own"
          },
          {
            "Tool": "[Aider](/power-local-llm/aider-review)",
            "Pick it when": "You prefer a command-line coding agent that edits files in your Git repository",
            "Price": "Free, open source"
          },
          {
            "Tool": "[OpenCode](/power-local-llm/opencode-review)",
            "Pick it when": "You want a terminal-first coding agent that supports many model providers",
            "Price": "Free core; paid hosted option"
          },
          {
            "Tool": "[Orca](/power-local-llm/orca-review)",
            "Pick it when": "You want to run several CLI coding agents in parallel Git worktrees",
            "Price": "Free, open source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Terax free?",
            "a": "Yes. The About page says it is not a paid product and the code is Apache-2.0. Any cloud provider you connect with your own key bills you separately."
          },
          {
            "q": "Does it work without the AI panel?",
            "a": "Yes, according to the developer: the terminal, editor, file explorer and Git tools can be used while the AI side is ignored."
          },
          {
            "q": "Which Linux packages exist?",
            "a": "Release 0.9.0 lists AppImage, DEB and RPM files. The README also names the Arch package terax-bin and a Nix flake, and says the AppImage needs FUSE."
          },
          {
            "q": "Can it run fully offline?",
            "a": "The policy points to a local model through LM Studio for keeping prompts on your machine. Update checks need a network connection unless you disable them."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Terax suits developers who want a small, free terminal workspace with an optional AI panel and the choice of local models.",
          "The reservations: it is mostly one person's project, the website still shows older version numbers than GitHub, local models need a separate server such as LM Studio or Ollama, and PromptQuorum has not tested it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, license and install options.",
          "[Terax website](https://terax.app/) — product overview and downloads.",
          "[Documentation](https://terax.app/docs) — workspace, AI providers and settings.",
          "[Privacy policy](https://terax.app/privacy) and [terms](https://terax.app/terms) — data flow and responsibilities.",
          "[Security page](https://terax.app/security) — approvals and trust notes.",
          "[Release 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0) — version, date and assets."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Aider Review](/power-local-llm/aider-review) — a terminal coding agent.",
          "[OpenCode Review](/power-local-llm/opencode-review) — a terminal-first coding agent with many providers.",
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
    "heroImage": "/images/terax-review-hero-de.webp",
    "title": "Terax Test: KI-Arbeitsplatz im Terminal mit Unterstützung für lokale Modelle",
    "seoTitle": "Terax Test: KI-Terminal-Workspace für lokale Modelle",
    "intro": "Terax ist eine kostenlose Open-Source-Desktop-App, die Terminal, Code-Editor, Dateimanager, Git-Werkzeuge und ein KI-Seitenpanel vereint. Das Panel nutzt eigene API-Schlüssel oder lokale Modelle über LM Studio, MLX oder Ollama. Dieser Test behandelt Installation, KI-Einrichtung, die Datenschutzangaben des Entwicklers und Vergleichsoptionen.",
    "metaDescription": "Terax ist ein Apache-2.0-Desktop-Terminal mit Editor und KI-Agent-Panel. Es nutzt eigene API-Schlüssel oder lokale Modelle über LM Studio, MLX oder Ollama.",
    "twitterDescription": "Terax im Test: Open-Source-Terminal mit KI-Panel, das lokale Modelle nutzen kann. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Entwickler, die ein kostenloses, schlankes Terminal mit optionalem KI-Agent-Panel wollen und lokale Modelle oder eigene API-Schlüssel nutzen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "terax test",
    "targetKeywords": [
      "terax test",
      "terax ki terminal",
      "terminal mit lokalem llm",
      "ollama terminal coding agent",
      "open source ki terminal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Terax ist ein Desktop-Arbeitsplatz mit Terminal im Mittelpunkt und einem KI-Agent-Panel, das mit lokalen Modellen arbeiten kann.** Es wird über ein Desktop-Paket installiert, die KI-Funktionen sind optional. Dieser Test beruht auf Website, Dokumentation und Repository, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Terax lokale Modelle nutzen?",
        "answer": "Ja, laut Entwickler: Das KI-Panel kann auf einen Endpunkt von LM Studio, MLX oder Ollama zeigen oder mit eigenem Schlüssel auf Cloud-Anbieter.",
        "bullets": [
          "Apache-2.0 und kostenlos, ohne Konto.",
          "Installer für macOS, Windows und Linux.",
          "Terax funktioniert auch als reines Terminal, wenn Sie das KI-Panel auslassen."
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
        "label": "Terax herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-terax"
      },
      {
        "label": "KI und lokale Modelle",
        "anchor": "ai-and-local-models"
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
            "text": "Terax ist eine Open-Source-Desktop-App, die Terminal, Code-Editor, Git-Werkzeuge, Webvorschau und KI-Agent-Panel in einem Fenster vereint."
          },
          {
            "type": "plain-terms",
            "text": "Sie nutzen es wie ein Terminal mit Extras; das KI-Panel spricht nur mit einem Modell, wenn Sie eines verbinden."
          }
        ],
        "items": [
          "Das KI-Panel bietet Pläne, Sub-Agenten, Dateiänderungen als Diff und Shell-Befehle, die Ihre Freigabe brauchen.",
          "Lokale Modelle werden über LM Studio, MLX oder Ollama angebunden; Cloud-Modelle brauchen Ihren eigenen API-Schlüssel.",
          "Der Entwickler gibt an, es gebe kein Konto und keine Telemetrie; siehe Datenschutz und Grenzen.",
          "Version 0.9.0 erschien am 16. Oktober 2026; der letzte Commit im Repository stammt vom 21. Dezember 2026.",
          "Laut README belegt die App rund 7 MB und basiert auf Tauri und Rust."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Terax herunterladen",
        "content": [
          "**Laden Sie den Installer für Ihr System von der GitHub-Releases-Seite, führen Sie ihn aus und öffnen Sie dann Einstellungen > KI, um einen Anbieter zu verbinden.** Terax prüft GitHub auf signierte Updates; laut Entwickler lässt sich das abschalten."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[terax.app](https://terax.app/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[crynta/terax-ai](https://github.com/crynta/terax-ai)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Terax 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[terax.app/docs](https://terax.app/docs)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[terax.app/privacy](https://terax.app/privacy)"
          }
        ],
        "note": "Release 0.9.0 nennt ein macOS-DMG (Apple Silicon und Intel), ein Windows-Setup samt MSI sowie Linux-Dateien als AppImage, DEB und RPM; das README nennt zudem ein Arch-Paket (AUR) und ein Nix-Flake. Die Website-Fußzeile bezeichnet die App als Vorschau und zeigt noch Version 0.8.6."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Terax"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Terax": "0.9.0"
          },
          {
            "Merkmal": "Letztes Update",
            "Terax": "21. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Terax": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Terax": "macOS, Windows, Linux"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Terax": "LM Studio, MLX, Ollama (laut README)"
          },
          {
            "Merkmal": "Cloud-Modelle",
            "Terax": "Eigener API-Schlüssel oder OpenAI-kompatibler Endpunkt"
          },
          {
            "Merkmal": "Preis",
            "Terax": "Kostenlos; laut Über-Seite gibt es kein Bezahlprodukt"
          },
          {
            "Merkmal": "Firma",
            "Terax": "crynta (einzelner Maintainer); keine Firma genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-terax",
        "title": "Was Terax macht",
        "content": [
          "**Terax packt die Werkzeuge einer kleinen Entwicklungsumgebung in ein Fenster von rund 7 MB.** Das README nennt ein Terminal mit geteilten Bereichen, einen CodeMirror-6-Editor, einen Dateimanager, Versionskontrolle mit Commit-Graph und eine Webvorschau für lokale Entwicklungsserver.",
          "Der Entwickler sagt, es sei keine vollständige IDE: Es gibt keine Debugger-Oberfläche und keine Refactoring-Werkzeuge. Laut Über-Seite lässt es sich als reines Terminal nutzen, während die KI-Seite ignoriert wird.",
          "Laut Über-Seite wird es überwiegend von einer Person entwickelt, die auf GitHub als crynta auftritt."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "KI-Panel und lokale Modelle",
        "content": [
          "**Das KI-Panel kann laut README mit eigenen Schlüsseln oder mit lokalen Modellen arbeiten.** Unter Einstellungen > KI wählen Sie einen Anbieter und fügen einen Schlüssel ein oder richten Terax auf einen lokalen Endpunkt.",
          "README und Dokumentation nennen für lokale Inferenz LM Studio, MLX und Ollama, die Datenschutzerklärung und die Über-Seite dagegen nur LM Studio; prüfen Sie die Dokumentation für das Backend, das Sie verwenden wollen."
        ],
        "columns": [
          "Bereich",
          "Laut README"
        ],
        "rows": [
          {
            "Bereich": "Cloud-Anbieter",
            "Laut README": "OpenAI, Anthropic, Google, Groq, xAI, OpenRouter u. a."
          },
          {
            "Bereich": "Lokale Modelle",
            "Laut README": "LM Studio, MLX, Ollama"
          },
          {
            "Bereich": "Agent-Ablauf",
            "Laut README": "Pläne, Sub-Agenten, Dateiänderungen, Bash mit Freigabe"
          },
          {
            "Bereich": "KI im Editor",
            "Laut README": "Inline-Autovervollständigung mit lokalen Modellen; Diffs je Block"
          },
          {
            "Bereich": "Terminal-Agenten",
            "Laut README": "Kann Claude Code starten und Folgeaufgaben senden"
          },
          {
            "Bereich": "Gedächtnis",
            "Laut README": "Projektnotizen in einer TERAX.md-Datei"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Entwickler hat Terax kein Konto, keine Analyse und kein Backend; Netzwerkanfragen entstehen nur, wenn Sie sie auslösen.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Die Datenschutzerklärung sagt, KI-Anfragen gehen direkt an den konfigurierten Anbieter und werden nicht über einen Proxy geleitet; dieser Anbieter erhält Ihren Prompt.",
          "Die Erklärung rät zu einem lokalen Modell über LM Studio, wenn die Speicherung eine Rolle spielt, weil dann nichts Ihren Rechner verlässt.",
          "Update-Prüfungen kontaktieren GitHub Releases; laut Erklärung lassen sie sich in den Einstellungen abschalten.",
          "API-Schlüssel liegen laut README und Erklärung im Schlüsselbund des Betriebssystems.",
          "Laut Sicherheitsseite brauchen Dateischreibvorgänge und Shell-Befehle des Agenten Ihre Freigabe, und Endpunkte lokaler Modelle gelten auf Netzwerkebene als vertrauenswürdig; richten Sie Terax daher nur auf Server, die Sie kontrollieren.",
          "Terax führt Befehle mit Ihren Rechten aus, und die Nutzungsbedingungen legen die Verantwortung für das, was Sie ausführen und an Anbieter senden, bei Ihnen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Terax im Vergleich mit Alternativen",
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
            "Werkzeug": "Terax",
            "Sinnvoll, wenn": "Sie wollen Terminal, Editor und KI-Agent-Panel in einer kleinen App, mit Unterstützung für lokale Modelle",
            "Preis": "Kostenlos; Cloud-Schlüssel zahlen Sie selbst"
          },
          {
            "Werkzeug": "[Aider](/de/power-local-llm/aider-review)",
            "Sinnvoll, wenn": "Sie bevorzugen einen Coding-Agenten auf der Kommandozeile, der Dateien in Ihrem Git-Repository ändert",
            "Preis": "Kostenlos, Open Source"
          },
          {
            "Werkzeug": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Sinnvoll, wenn": "Sie wollen einen Terminal-Coding-Agenten, der viele Modellanbieter unterstützt",
            "Preis": "Kostenloser Kern; bezahlte gehostete Option"
          },
          {
            "Werkzeug": "[Orca](/de/power-local-llm/orca-review)",
            "Sinnvoll, wenn": "Sie wollen mehrere CLI-Coding-Agenten parallel in Git-Worktrees laufen lassen",
            "Preis": "Kostenlos, Open Source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Terax kostenlos?",
            "a": "Ja. Laut Über-Seite ist es kein Bezahlprodukt, und der Code steht unter Apache-2.0. Cloud-Anbieter, die Sie mit eigenem Schlüssel anbinden, berechnen Ihnen separat."
          },
          {
            "q": "Funktioniert es ohne das KI-Panel?",
            "a": "Ja, laut Entwickler: Terminal, Editor, Dateimanager und Git-Werkzeuge lassen sich nutzen, während die KI-Seite ignoriert wird."
          },
          {
            "q": "Welche Linux-Pakete gibt es?",
            "a": "Release 0.9.0 nennt AppImage-, DEB- und RPM-Dateien. Das README nennt außerdem das Arch-Paket terax-bin und ein Nix-Flake und sagt, das AppImage brauche FUSE."
          },
          {
            "q": "Läuft es komplett offline?",
            "a": "Die Erklärung verweist auf ein lokales Modell über LM Studio, damit Prompts auf Ihrem Rechner bleiben. Update-Prüfungen brauchen eine Netzverbindung, sofern Sie sie nicht abschalten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Terax passt zu Entwicklern, die einen kleinen, kostenlosen Terminal-Arbeitsplatz mit optionalem KI-Panel und der Wahl lokaler Modelle wollen.",
          "Die Vorbehalte: Es ist überwiegend das Projekt einer Person, die Website zeigt noch ältere Versionsnummern als GitHub, lokale Modelle brauchen einen separaten Server wie LM Studio oder Ollama, und PromptQuorum hat es nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, Lizenz und Installationsoptionen.",
          "[Terax-Website](https://terax.app/) — Produktüberblick und Downloads.",
          "[Dokumentation](https://terax.app/docs) — Arbeitsbereich, KI-Anbieter und Einstellungen.",
          "[Datenschutzerklärung](https://terax.app/privacy) und [Nutzungsbedingungen](https://terax.app/terms) — Datenfluss und Verantwortlichkeiten.",
          "[Sicherheitsseite](https://terax.app/security) — Freigaben und Vertrauenshinweise.",
          "[Release 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0) — Version, Datum und Dateien."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Aider Test](/de/power-local-llm/aider-review) — ein Terminal-Coding-Agent.",
          "[OpenCode Test](/de/power-local-llm/opencode-review) — ein Terminal-Coding-Agent mit vielen Anbietern.",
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
    "heroImage": "/images/terax-review-hero-es.webp",
    "title": "Reseña de Terax: espacio de trabajo con IA en la terminal y soporte de modelos locales",
    "seoTitle": "Terax: terminal con IA para modelos locales, reseña",
    "intro": "Terax es una app de escritorio gratuita y de código abierto que reúne terminal, editor de código, explorador de archivos, herramientas de Git y un panel lateral de IA. El panel puede usar tus propias claves de API o modelos locales servidos por LM Studio, MLX u Ollama. Esta reseña cubre la instalación, la configuración de IA, lo que dice el desarrollador sobre privacidad y con qué comparar.",
    "metaDescription": "Terax es una terminal de escritorio Apache-2.0 con editor y panel de agente de IA. Usa tus claves de API o modelos locales con LM Studio, MLX u Ollama.",
    "twitterDescription": "Reseña de Terax: terminal de código abierto con panel de IA que puede usar modelos locales. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Desarrolladores que quieren una terminal gratuita y ligera con un panel de agente de IA opcional y la opción de usar modelos locales o sus propias claves de API.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña terax",
    "targetKeywords": [
      "reseña terax",
      "terax terminal ia",
      "terminal con llm local",
      "agente de código ollama terminal",
      "terminal con ia de código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Terax es un espacio de trabajo de escritorio centrado en la terminal, con un panel de agente de IA que puede funcionar con modelos locales.** Se instala desde un paquete de escritorio y las funciones de IA son opcionales. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Terax usar modelos locales?",
        "answer": "Sí, según el desarrollador: el panel de IA puede apuntar a un endpoint de LM Studio, MLX u Ollama, o a proveedores en la nube con tu propia clave.",
        "bullets": [
          "Apache-2.0 y gratis, sin cuenta.",
          "Instaladores para macOS, Windows y Linux.",
          "Terax también funciona como terminal simple si no usas el panel de IA."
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
        "label": "Obtener Terax",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-terax"
      },
      {
        "label": "IA y modelos locales",
        "anchor": "ai-and-local-models"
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
            "text": "Terax es una app de escritorio de código abierto que reúne terminal, editor de código, herramientas de Git, vista previa web y panel de agente de IA en una sola ventana."
          },
          {
            "type": "plain-terms",
            "text": "La usas como una terminal con extras; el panel de IA solo habla con un modelo si conectas uno."
          }
        ],
        "items": [
          "El panel de IA ofrece planes, subagentes, ediciones de archivos mostradas como diffs y comandos de shell que requieren tu aprobación.",
          "Los modelos locales se conectan mediante LM Studio, MLX u Ollama; los modelos en la nube necesitan tu propia clave de API.",
          "El desarrollador afirma que no hay cuenta ni telemetría; consulta Privacidad y límites.",
          "La versión 0.9.0 se publicó el 16 de octubre de 2026; el último commit del repositorio es del 21 de diciembre de 2026.",
          "Según el README, la app ocupa unos 7 MB en disco y está hecha con Tauri y Rust."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Terax",
        "content": [
          "**Descarga el instalador para tu sistema desde la página de Releases de GitHub, ejecútalo y abre Ajustes > IA para conectar un proveedor.** Terax consulta GitHub en busca de actualizaciones firmadas; el desarrollador dice que esto se puede desactivar."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[terax.app](https://terax.app/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[crynta/terax-ai](https://github.com/crynta/terax-ai)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Terax 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[terax.app/docs](https://terax.app/docs)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[terax.app/privacy](https://terax.app/privacy)"
          }
        ],
        "note": "La versión 0.9.0 incluye un DMG para macOS (Apple silicon e Intel), un instalador y MSI para Windows y archivos AppImage, DEB y RPM para Linux; el README menciona además un paquete de Arch (AUR) y un flake de Nix. El pie del sitio web califica la app de vista previa y aún muestra la versión 0.8.6."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Terax"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Terax": "0.9.0"
          },
          {
            "Atributo": "Última actualización",
            "Terax": "21 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Terax": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Terax": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Modelos locales",
            "Terax": "LM Studio, MLX, Ollama (según el README)"
          },
          {
            "Atributo": "Modelos en la nube",
            "Terax": "Tu propia clave de API o cualquier endpoint compatible con OpenAI"
          },
          {
            "Atributo": "Precio",
            "Terax": "Gratis; la página Acerca de dice que no hay producto de pago"
          },
          {
            "Atributo": "Empresa",
            "Terax": "crynta (mantenedor individual); no se nombra ninguna empresa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-terax",
        "title": "Qué hace Terax",
        "content": [
          "**Terax reúne las herramientas de un pequeño entorno de desarrollo en una ventana de unos 7 MB.** El README menciona una terminal con paneles divididos, un editor CodeMirror 6, un explorador de archivos, control de versiones con grafo de commits y una vista previa web para servidores de desarrollo locales.",
          "El desarrollador dice que no es un IDE completo: no tiene interfaz de depuración ni herramientas de refactorización. Según la página Acerca de, puede usarse como terminal simple ignorando la parte de IA.",
          "Según la página Acerca de, lo desarrolla sobre todo una sola persona, que figura como crynta en GitHub."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "Panel de IA y modelos locales",
        "content": [
          "**Según el README, el panel de IA puede funcionar con tus propias claves o con modelos locales.** En Ajustes > IA eliges un proveedor y pegas una clave, o apuntas Terax a un endpoint local.",
          "El README y la documentación citan LM Studio, MLX y Ollama para la inferencia local, mientras que la política de privacidad y la página Acerca de solo mencionan LM Studio; consulta la documentación del backend que quieras usar."
        ],
        "columns": [
          "Área",
          "Qué indica el README"
        ],
        "rows": [
          {
            "Área": "Proveedores en la nube",
            "Qué indica el README": "OpenAI, Anthropic, Google, Groq, xAI, OpenRouter y otros"
          },
          {
            "Área": "Modelos locales",
            "Qué indica el README": "LM Studio, MLX, Ollama"
          },
          {
            "Área": "Flujo de agente",
            "Qué indica el README": "Planes, subagentes, ediciones, bash con aprobación"
          },
          {
            "Área": "IA en el editor",
            "Qué indica el README": "Autocompletado en línea con modelos locales; diffs por bloque"
          },
          {
            "Área": "Agentes en terminal",
            "Qué indica el README": "Puede iniciar Claude Code y enviarle tareas"
          },
          {
            "Área": "Memoria",
            "Qué indica el README": "Notas del proyecto en un archivo TERAX.md"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El desarrollador afirma que Terax no tiene cuenta, analítica ni backend, y que las solicitudes de red solo ocurren cuando tú las activas.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La política de privacidad dice que las solicitudes de IA van directamente al proveedor configurado y no pasan por un proxy; ese proveedor recibe tu prompt.",
          "La política aconseja usar un modelo local mediante LM Studio si la retención importa, porque así nada sale de tu equipo.",
          "Las comprobaciones de actualización contactan con GitHub Releases; según la política, se pueden desactivar en los ajustes.",
          "Las claves de API se guardan en el llavero del sistema operativo, según el README y la política.",
          "La página de seguridad dice que las escrituras de archivos y los comandos de shell del agente requieren tu aprobación, y que los endpoints de modelos locales se consideran de confianza a nivel de red, así que apunta Terax solo a servidores que controles.",
          "Terax ejecuta comandos con tus permisos, y los términos te atribuyen la responsabilidad de lo que ejecutas y envías a los proveedores."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Terax frente a las alternativas",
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
            "Herramienta": "Terax",
            "Elígela si": "Quieres terminal, editor y panel de agente de IA en una app pequeña, con soporte de modelos locales",
            "Precio": "Gratis; las claves de la nube las pagas tú"
          },
          {
            "Herramienta": "[Aider](/es/power-local-llm/aider-review)",
            "Elígela si": "Prefieres un agente de código en línea de comandos que edita archivos de tu repositorio Git",
            "Precio": "Gratis, código abierto"
          },
          {
            "Herramienta": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Elígela si": "Quieres un agente de código para terminal que admite muchos proveedores de modelos",
            "Precio": "Núcleo gratis; opción alojada de pago"
          },
          {
            "Herramienta": "[Orca](/es/power-local-llm/orca-review)",
            "Elígela si": "Quieres ejecutar varios agentes de código CLI en paralelo en worktrees de Git",
            "Precio": "Gratis, código abierto"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Terax es gratis?",
            "a": "Sí. La página Acerca de dice que no es un producto de pago y el código es Apache-2.0. Los proveedores en la nube que conectes con tu propia clave te facturan aparte."
          },
          {
            "q": "¿Funciona sin el panel de IA?",
            "a": "Sí, según el desarrollador: la terminal, el editor, el explorador de archivos y las herramientas de Git se pueden usar ignorando la parte de IA."
          },
          {
            "q": "¿Qué paquetes hay para Linux?",
            "a": "La versión 0.9.0 incluye archivos AppImage, DEB y RPM. El README también cita el paquete de Arch terax-bin y un flake de Nix, y dice que el AppImage necesita FUSE."
          },
          {
            "q": "¿Puede funcionar sin conexión?",
            "a": "La política remite a un modelo local mediante LM Studio para que los prompts se queden en tu equipo. Las comprobaciones de actualización necesitan red salvo que las desactives."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Terax encaja con desarrolladores que quieren un espacio de trabajo de terminal pequeño y gratuito, con panel de IA opcional y la opción de usar modelos locales.",
          "Las reservas: es sobre todo el proyecto de una persona, el sitio web aún muestra números de versión más antiguos que GitHub, los modelos locales necesitan un servidor aparte como LM Studio u Ollama, y PromptQuorum no lo ha probado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, licencia y opciones de instalación.",
          "[Sitio de Terax](https://terax.app/) — resumen del producto y descargas.",
          "[Documentación](https://terax.app/docs) — espacio de trabajo, proveedores de IA y ajustes.",
          "[Política de privacidad](https://terax.app/privacy) y [términos](https://terax.app/terms) — flujo de datos y responsabilidades.",
          "[Página de seguridad](https://terax.app/security) — aprobaciones y notas de confianza.",
          "[Versión 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0) — versión, fecha y archivos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Aider](/es/power-local-llm/aider-review) — un agente de código para terminal.",
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review) — un agente de código para terminal con muchos proveedores.",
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
    "heroImage": "/images/terax-review-hero-fr.webp",
    "title": "Test de Terax : espace de travail IA dans le terminal, avec modèles locaux",
    "seoTitle": "Test de Terax : un terminal IA pour modèles locaux",
    "intro": "Terax est une application de bureau gratuite et open source qui réunit terminal, éditeur de code, explorateur de fichiers, outils Git et panneau latéral d’IA. Le panneau peut utiliser vos propres clés d’API ou des modèles locaux servis par LM Studio, MLX ou Ollama. Ce test couvre l’installation, la configuration de l’IA, ce que dit le développeur sur la confidentialité et les points de comparaison.",
    "metaDescription": "Terax est un terminal de bureau Apache-2.0 avec éditeur et agent IA. Il utilise vos clés d’API ou des modèles locaux via LM Studio, MLX ou Ollama.",
    "twitterDescription": "Test de Terax : terminal open source avec panneau d’IA pouvant utiliser des modèles locaux. Sources vérifiées, non testé en pratique.",
    "audience": "Les développeurs qui veulent un terminal gratuit et léger avec un panneau d’agent IA facultatif, et le choix entre modèles locaux et leurs propres clés d’API.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test terax",
    "targetKeywords": [
      "test terax",
      "terax terminal ia",
      "terminal avec llm local",
      "agent de code ollama terminal",
      "terminal ia open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Terax est un espace de travail de bureau centré sur le terminal, avec un panneau d’agent IA capable de fonctionner avec des modèles locaux.** Il s’installe depuis un paquet de bureau et les fonctions d’IA sont facultatives. Ce test s’appuie sur le site, la documentation et le dépôt, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Terax peut-il utiliser des modèles locaux ?",
        "answer": "Oui, selon le développeur : le panneau d’IA peut pointer vers un point d’accès LM Studio, MLX ou Ollama, ou vers des fournisseurs cloud avec votre propre clé.",
        "bullets": [
          "Apache-2.0 et gratuit, sans compte.",
          "Installateurs pour macOS, Windows et Linux.",
          "Terax fonctionne aussi comme simple terminal si vous ignorez le panneau d’IA."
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
        "label": "Obtenir Terax",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-terax"
      },
      {
        "label": "IA et modèles locaux",
        "anchor": "ai-and-local-models"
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
            "text": "Terax est une application de bureau open source qui réunit terminal, éditeur de code, outils Git, aperçu web et panneau d’agent IA dans une seule fenêtre."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’utilisez comme un terminal avec des extras ; le panneau d’IA ne parle à un modèle que si vous en connectez un."
          }
        ],
        "items": [
          "Le panneau d’IA propose des plans, des sous-agents, des modifications de fichiers affichées en diff et des commandes shell soumises à votre accord.",
          "Les modèles locaux se connectent via LM Studio, MLX ou Ollama ; les modèles cloud demandent votre propre clé d’API.",
          "Le développeur affirme qu’il n’y a ni compte ni télémétrie ; voir Confidentialité et limites.",
          "La version 0.9.0 est sortie le 16 octobre 2026 ; le dernier commit du dépôt date du 21 décembre 2026.",
          "Selon le README, l’application occupe environ 7 Mo et repose sur Tauri et Rust."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Terax",
        "content": [
          "**Téléchargez l’installateur de votre système depuis la page Releases de GitHub, lancez-le, puis ouvrez Réglages > IA pour connecter un fournisseur.** Terax interroge GitHub pour les mises à jour signées ; le développeur dit que cela peut être désactivé."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[terax.app](https://terax.app/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[crynta/terax-ai](https://github.com/crynta/terax-ai)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Terax 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[terax.app/docs](https://terax.app/docs)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[terax.app/privacy](https://terax.app/privacy)"
          }
        ],
        "note": "La version 0.9.0 propose un DMG macOS (Apple silicon et Intel), un installateur et un MSI Windows, ainsi que des fichiers AppImage, DEB et RPM pour Linux ; le README cite aussi un paquet Arch (AUR) et un flake Nix. Le pied de page du site qualifie l’application d’aperçu et affiche encore la version 0.8.6."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Terax"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Terax": "0.9.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Terax": "21 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Terax": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "Terax": "macOS, Windows, Linux"
          },
          {
            "Critère": "Modèles locaux",
            "Terax": "LM Studio, MLX, Ollama (selon le README)"
          },
          {
            "Critère": "Modèles cloud",
            "Terax": "Votre propre clé d’API ou tout point d’accès compatible OpenAI"
          },
          {
            "Critère": "Prix",
            "Terax": "Gratuit ; la page À propos indique qu’il n’y a pas de produit payant"
          },
          {
            "Critère": "Société",
            "Terax": "crynta (mainteneur individuel) ; aucune société citée"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-terax",
        "title": "Ce que fait Terax",
        "content": [
          "**Terax range les outils d’un petit environnement de développement dans une fenêtre d’environ 7 Mo.** Le README cite un terminal à panneaux divisés, un éditeur CodeMirror 6, un explorateur de fichiers, un contrôle de version avec graphe de commits et un aperçu web pour les serveurs de développement locaux.",
          "Le développeur précise que ce n’est pas un IDE complet : pas d’interface de débogage ni d’outils de refactorisation. Selon la page À propos, on peut l’utiliser comme simple terminal en ignorant la partie IA.",
          "Selon la page À propos, il est surtout développé par une seule personne, qui apparaît sous le nom crynta sur GitHub."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "Panneau d’IA et modèles locaux",
        "content": [
          "**Selon le README, le panneau d’IA peut fonctionner avec vos propres clés ou avec des modèles locaux.** Dans Réglages > IA, vous choisissez un fournisseur et collez une clé, ou vous pointez Terax vers un point d’accès local.",
          "Le README et la documentation citent LM Studio, MLX et Ollama pour l’inférence locale, alors que la politique de confidentialité et la page À propos ne mentionnent que LM Studio ; consultez la documentation du moteur que vous comptez utiliser."
        ],
        "columns": [
          "Domaine",
          "Ce que liste le README"
        ],
        "rows": [
          {
            "Domaine": "Fournisseurs cloud",
            "Ce que liste le README": "OpenAI, Anthropic, Google, Groq, xAI, OpenRouter et autres"
          },
          {
            "Domaine": "Modèles locaux",
            "Ce que liste le README": "LM Studio, MLX, Ollama"
          },
          {
            "Domaine": "Flux d’agent",
            "Ce que liste le README": "Plans, sous-agents, modifications, bash avec accord"
          },
          {
            "Domaine": "IA dans l’éditeur",
            "Ce que liste le README": "Saisie semi-automatique avec modèles locaux ; diffs par bloc"
          },
          {
            "Domaine": "Agents en terminal",
            "Ce que liste le README": "Peut lancer Claude Code et lui envoyer des tâches"
          },
          {
            "Domaine": "Mémoire",
            "Ce que liste le README": "Notes de projet dans un fichier TERAX.md"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le développeur, Terax n’a ni compte, ni analytique, ni backend, et les requêtes réseau n’ont lieu que lorsque vous les déclenchez.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "La politique de confidentialité indique que les requêtes d’IA vont directement au fournisseur configuré, sans passer par un proxy ; ce fournisseur reçoit votre prompt.",
          "La politique conseille un modèle local via LM Studio si la conservation des données compte, car rien ne quitte alors votre machine.",
          "Les vérifications de mise à jour contactent GitHub Releases ; selon la politique, elles peuvent être désactivées dans les réglages.",
          "Les clés d’API sont stockées dans le trousseau du système, selon le README et la politique.",
          "La page de sécurité indique que les écritures de fichiers et les commandes shell de l’agent demandent votre accord, et que les points d’accès de modèles locaux sont considérés comme fiables au niveau du réseau ; ne pointez donc Terax que vers des serveurs que vous contrôlez.",
          "Terax exécute des commandes avec vos droits, et les conditions vous attribuent la responsabilité de ce que vous exécutez et envoyez aux fournisseurs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Terax face aux alternatives",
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
            "Outil": "Terax",
            "À choisir si": "Vous voulez terminal, éditeur et panneau d’agent IA dans une petite application, avec prise en charge de modèles locaux",
            "Prix": "Gratuit ; les clés cloud sont à votre charge"
          },
          {
            "Outil": "[Aider](/fr/power-local-llm/aider-review)",
            "À choisir si": "Vous préférez un agent de code en ligne de commande qui modifie les fichiers de votre dépôt Git",
            "Prix": "Gratuit, open source"
          },
          {
            "Outil": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "À choisir si": "Vous voulez un agent de code pour terminal compatible avec de nombreux fournisseurs de modèles",
            "Prix": "Noyau gratuit ; option hébergée payante"
          },
          {
            "Outil": "[Orca](/fr/power-local-llm/orca-review)",
            "À choisir si": "Vous voulez lancer plusieurs agents de code CLI en parallèle dans des worktrees Git",
            "Prix": "Gratuit, open source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Terax est-il gratuit ?",
            "a": "Oui. La page À propos dit que ce n’est pas un produit payant et le code est sous Apache-2.0. Les fournisseurs cloud connectés avec votre propre clé vous facturent séparément."
          },
          {
            "q": "Fonctionne-t-il sans le panneau d’IA ?",
            "a": "Oui, selon le développeur : le terminal, l’éditeur, l’explorateur de fichiers et les outils Git s’utilisent en ignorant la partie IA."
          },
          {
            "q": "Quels paquets existent pour Linux ?",
            "a": "La version 0.9.0 propose des fichiers AppImage, DEB et RPM. Le README cite aussi le paquet Arch terax-bin et un flake Nix, et précise que l’AppImage nécessite FUSE."
          },
          {
            "q": "Peut-il fonctionner entièrement hors ligne ?",
            "a": "La politique renvoie à un modèle local via LM Studio pour garder les prompts sur votre machine. Les vérifications de mise à jour demandent une connexion, sauf si vous les désactivez."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Terax convient aux développeurs qui veulent un petit espace de travail de terminal gratuit, avec un panneau d’IA facultatif et le choix de modèles locaux.",
          "Les réserves : c’est surtout le projet d’une seule personne, le site affiche encore des numéros de version plus anciens que GitHub, les modèles locaux demandent un serveur distinct comme LM Studio ou Ollama, et PromptQuorum ne l’a pas testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, licence et options d’installation.",
          "[Site de Terax](https://terax.app/) — présentation du produit et téléchargements.",
          "[Documentation](https://terax.app/docs) — espace de travail, fournisseurs d’IA et réglages.",
          "[Politique de confidentialité](https://terax.app/privacy) et [conditions](https://terax.app/terms) — flux de données et responsabilités.",
          "[Page de sécurité](https://terax.app/security) — accords et notes de confiance.",
          "[Version 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0) — version, date et fichiers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Aider](/fr/power-local-llm/aider-review) — un agent de code pour terminal.",
          "[Test de OpenCode](/fr/power-local-llm/opencode-review) — un agent de code pour terminal avec de nombreux fournisseurs.",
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
    "heroImage": "/images/terax-review-hero-ja.webp",
    "title": "Teraxレビュー：ローカルモデルに対応するターミナル中心のAIワークスペース",
    "seoTitle": "Teraxレビュー：ローカルモデル対応のAIターミナルとワークスペース",
    "intro": "Teraxは、ターミナル、コードエディター、ファイルエクスプローラー、Gitツール、AIサイドパネルを1つにまとめた無料のオープンソース・デスクトップアプリです。AIパネルは自分のAPIキー、またはLM Studio・MLX・Ollamaで動かすローカルモデルを使えます。このレビューでは、導入方法、AIの設定、開発者のプライバシーに関する説明、比較の観点を扱います。",
    "metaDescription": "TeraxはApache-2.0のデスクトップ用ターミナルで、エディターとAIエージェントパネルを備えます。自分のAPIキーか、LM Studio・MLX・Ollama経由のローカルモデルで使えます。",
    "twitterDescription": "Teraxレビュー：ローカルモデルを使えるAIパネル付きのオープンソース端末。出典を確認、実機検証なし。",
    "audience": "無料で軽量なターミナルと、任意で使えるAIエージェントパネルが欲しく、ローカルモデルか自分のAPIキーを選びたい開発者。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Terax レビュー",
    "targetKeywords": [
      "Terax レビュー",
      "Terax AI ターミナル",
      "ローカルLLM ターミナル",
      "Ollama ターミナル コーディングエージェント",
      "オープンソース AI ターミナル"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Teraxは、ローカルモデルでも動かせるAIエージェントパネルを備えた、ターミナル中心のデスクトップワークスペースです。** デスクトップ用パッケージで導入し、AI機能は任意です。このレビューは公式サイト、ドキュメント、リポジトリに基づいており、実機検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Teraxはローカルモデルを使えますか。",
        "answer": "開発者によれば使えます。AIパネルはLM Studio、MLX、Ollamaのエンドポイント、または自分のキーを使ったクラウド事業者に接続できます。",
        "bullets": [
          "Apache-2.0で無料、アカウント不要。",
          "macOS、Windows、Linux用のインストーラーあり。",
          "AIパネルを使わなければ、通常のターミナルとしても動作。"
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
        "label": "Teraxの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-terax"
      },
      {
        "label": "AIとローカルモデル",
        "anchor": "ai-and-local-models"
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
            "text": "Teraxは、ターミナル、コードエディター、Gitツール、Webプレビュー、AIエージェントパネルを1つのウィンドウにまとめたオープンソースのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "普段は機能の多いターミナルとして使え、AIパネルはモデルを接続したときだけモデルと通信します。"
          }
        ],
        "items": [
          "AIパネルには、計画、サブエージェント、差分表示のファイル編集、承認が必要なシェルコマンドがあります。",
          "ローカルモデルはLM Studio、MLX、Ollama経由で接続し、クラウドモデルには自分のAPIキーが必要です。",
          "開発者はアカウントもテレメトリーもないと述べています。「プライバシーと制限」を参照してください。",
          "バージョン0.9.0は2026年10月16日に公開され、リポジトリの最新コミットは2026年12月21日です。",
          "READMEによると、アプリはディスク上で約7MBで、TauriとRustで作られています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Teraxの入手方法",
        "content": [
          "**GitHubのReleasesページから使用中のOS向けインストーラーをダウンロードして実行し、設定 > AIでプロバイダーを接続します。** Teraxは署名付き更新をGitHubで確認します。開発者によれば、これは無効にできます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[terax.app](https://terax.app/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[crynta/terax-ai](https://github.com/crynta/terax-ai)"
          },
          {
            "項目": "リリース",
            "リンク": "[Terax 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[terax.app/docs](https://terax.app/docs)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[terax.app/privacy](https://terax.app/privacy)"
          }
        ],
        "note": "リリース0.9.0には、macOS用DMG（Apple siliconとIntel）、WindowsのセットアップとMSI、LinuxのAppImage・DEB・RPMが載っています。READMEにはArch（AUR）パッケージとNix flakeも記載があります。サイトのフッターはプレビュー版と表示し、バージョンはまだ0.8.6のままです。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Terax"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Terax": "0.9.0"
          },
          {
            "項目": "最終更新",
            "Terax": "2026年12月21日"
          },
          {
            "項目": "ライセンス",
            "Terax": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "Terax": "macOS、Windows、Linux"
          },
          {
            "項目": "ローカルモデル",
            "Terax": "LM Studio、MLX、Ollama（READMEより）"
          },
          {
            "項目": "クラウドモデル",
            "Terax": "自分のAPIキー、またはOpenAI互換エンドポイント"
          },
          {
            "項目": "料金",
            "Terax": "無料。Aboutページによれば有料製品はない"
          },
          {
            "項目": "運営会社",
            "Terax": "crynta（個人メンテナー）。会社名の記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-terax",
        "title": "Teraxでできること",
        "content": [
          "**Teraxは、小さな開発環境の道具を約7MBの1ウィンドウにまとめています。** READMEには、分割パネル付きターミナル、CodeMirror 6のエディター、ファイルエクスプローラー、コミットグラフ付きのソース管理、ローカル開発サーバー用のWebプレビューが挙げられています。",
          "開発者は、完全なIDEではなくデバッガーUIもリファクタリングツールもないと説明しています。Aboutページによれば、AI側を使わず通常のターミナルとして使うことも可能です。",
          "Aboutページによると、主に1人で開発されており、GitHub上ではcryntaの名前です。"
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "AIパネルとローカルモデル",
        "content": [
          "**READMEによれば、AIパネルは自分のキーでもローカルモデルでも動作します。** 設定 > AIでプロバイダーを選んでキーを貼り付けるか、Teraxをローカルのエンドポイントに向けます。",
          "READMEとドキュメントはローカル推論にLM Studio、MLX、Ollamaを挙げていますが、プライバシーポリシーとAboutページはLM Studioのみです。使いたいバックエンドはドキュメントで確認してください。"
        ],
        "columns": [
          "項目",
          "READMEの記載"
        ],
        "rows": [
          {
            "項目": "クラウド事業者",
            "READMEの記載": "OpenAI、Anthropic、Google、Groq、xAI、OpenRouterなど"
          },
          {
            "項目": "ローカルモデル",
            "READMEの記載": "LM Studio、MLX、Ollama"
          },
          {
            "項目": "エージェントの流れ",
            "READMEの記載": "計画、サブエージェント、編集、承認付きbash"
          },
          {
            "項目": "エディターのAI",
            "READMEの記載": "ローカルモデル対応の補完、ブロックごとの差分"
          },
          {
            "項目": "ターミナルのエージェント",
            "READMEの記載": "Claude Codeを起動し追加作業を送れる"
          },
          {
            "項目": "メモリ",
            "READMEの記載": "TERAX.mdにプロジェクトの記録"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**開発者によれば、Teraxにはアカウント、分析、バックエンドがなく、ネットワーク通信はユーザーが操作したときだけ発生します。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "プライバシーポリシーによると、AIへのリクエストは設定したプロバイダーに直接送られ、プロキシは経由しません。そのプロバイダーがプロンプトを受け取ります。",
          "ポリシーは、データの保持が気になる場合はLM Studio経由のローカルモデルを勧めています。その場合、データはマシンの外に出ません。",
          "更新確認はGitHub Releasesに接続します。ポリシーによれば、設定で無効にできます。",
          "APIキーは、READMEとポリシーによると、OSのキーチェーンに保存されます。",
          "セキュリティのページによると、エージェントのファイル書き込みとシェルコマンドには承認が必要で、ローカルモデルのエンドポイントはネットワーク上で信頼されるため、自分が管理するサーバーにのみ接続してください。",
          "Teraxはあなたの権限でコマンドを実行し、利用規約は、実行する内容とプロバイダーに送る内容の責任を利用者に負わせています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Teraxと代替候補",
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
            "ツール": "Terax",
            "向いている場合": "ターミナル、エディター、AIエージェントパネルを小さな1つのアプリで使いたく、ローカルモデルにも対応させたい",
            "料金": "無料。クラウドのキー費用は自己負担"
          },
          {
            "ツール": "[Aider](/ja/power-local-llm/aider-review)",
            "向いている場合": "Gitリポジトリのファイルを編集するコマンドライン型のコーディングエージェントが好み",
            "料金": "無料、オープンソース"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "向いている場合": "多くのモデル事業者に対応するターミナル中心のコーディングエージェントが欲しい",
            "料金": "コアは無料、ホスト版は有料"
          },
          {
            "ツール": "[Orca](/ja/power-local-llm/orca-review)",
            "向いている場合": "複数のCLIコーディングエージェントをGit worktreeで並列に動かしたい",
            "料金": "無料、オープンソース"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Teraxは無料ですか。",
            "a": "はい。Aboutページによれば有料製品ではなく、コードはApache-2.0です。自分のキーで接続したクラウド事業者の料金は別途かかります。"
          },
          {
            "q": "AIパネルなしでも使えますか。",
            "a": "開発者によれば使えます。AI側を使わなくても、ターミナル、エディター、ファイルエクスプローラー、Gitツールを利用できます。"
          },
          {
            "q": "Linux用のパッケージは何がありますか。",
            "a": "リリース0.9.0にはAppImage、DEB、RPMがあります。READMEにはArchのterax-binとNix flakeも載っており、AppImageにはFUSEが必要とあります。"
          },
          {
            "q": "完全オフラインで使えますか。",
            "a": "ポリシーは、プロンプトをマシン内にとどめるにはLM Studio経由のローカルモデルを使うよう示しています。更新確認は、無効にしない限りネットワーク接続が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Teraxは、小さく無料のターミナルワークスペースに、任意のAIパネルとローカルモデルの選択肢を求める開発者に向いています。",
          "留意点は、主に1人のプロジェクトであること、サイトのバージョン表記がGitHubより古いこと、ローカルモデルにはLM StudioやOllamaなど別のサーバーが必要なこと、そしてPromptQuorumが検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README、ライセンス、導入方法。",
          "[Terax公式サイト](https://terax.app/) — 製品概要とダウンロード。",
          "[ドキュメント](https://terax.app/docs) — ワークスペース、AIプロバイダー、設定。",
          "[プライバシーポリシー](https://terax.app/privacy)と[利用規約](https://terax.app/terms) — データの流れと責任。",
          "[セキュリティのページ](https://terax.app/security) — 承認と信頼に関する注記。",
          "[リリース0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0) — バージョン、日付、ファイル。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Aiderレビュー](/ja/power-local-llm/aider-review) — ターミナル用のコーディングエージェント。",
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — 多くの事業者に対応するターミナル中心のコーディングエージェント。",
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
    "heroImage": "/images/terax-review-hero-zh.webp",
    "title": "Terax 评测：支持本地模型的终端优先 AI 工作区",
    "seoTitle": "Terax 评测：支持本地模型的 AI 终端与工作区，免费开源",
    "intro": "Terax 是一款免费开源的桌面应用，把终端、代码编辑器、文件浏览器、Git 工具和 AI 侧边栏合在一起。AI 面板可使用你自己的 API 密钥，或通过 LM Studio、MLX、Ollama 提供的本地模型。本评测涵盖安装、AI 设置、开发者关于隐私的说明以及可比较的选项。",
    "metaDescription": "Terax 是 Apache-2.0 许可的桌面终端，带编辑器和 AI 智能体面板，可使用你自己的 API 密钥，或通过 LM Studio、MLX、Ollama 使用本地模型。",
    "twitterDescription": "Terax 评测：带 AI 面板、可用本地模型的开源终端。已核对来源，未实测。",
    "audience": "想要免费轻量的终端、可选 AI 智能体面板，并希望在本地模型和自有 API 密钥之间选择的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Terax 评测",
    "targetKeywords": [
      "Terax 评测",
      "Terax AI 终端",
      "本地 LLM 终端",
      "Ollama 终端 编程智能体",
      "开源 AI 终端"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Terax 是以终端为核心的桌面工作区，其 AI 智能体面板可以接入本地模型。** 通过桌面安装包安装，AI 功能为可选。本评测依据官网、文档和代码仓库，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Terax 能使用本地模型吗？",
        "answer": "据开发者说明可以：AI 面板可指向 LM Studio、MLX 或 Ollama 的端点，也可用你自己的密钥连接云端服务商。",
        "bullets": [
          "Apache-2.0 许可，免费，无需账号。",
          "提供 macOS、Windows 和 Linux 安装包。",
          "不使用 AI 面板时，也可当作普通终端。"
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
        "label": "获取 Terax",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-terax"
      },
      {
        "label": "AI 与本地模型",
        "anchor": "ai-and-local-models"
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
            "text": "Terax 是开源桌面应用，把终端、代码编辑器、Git 工具、网页预览和 AI 智能体面板放进同一个窗口。"
          },
          {
            "type": "plain-terms",
            "text": "平时把它当作功能更多的终端使用；只有你接入模型后，AI 面板才会与模型通信。"
          }
        ],
        "items": [
          "AI 面板提供计划、子智能体、以差异形式显示的文件修改，以及需要你批准的 Shell 命令。",
          "本地模型通过 LM Studio、MLX 或 Ollama 接入；云端模型需要你自己的 API 密钥。",
          "开发者称没有账号也没有遥测，详见“隐私与限制”。",
          "0.9.0 版发布于 2026 年 10 月 16 日；仓库最近一次提交在 2026 年 12 月 21 日。",
          "据 README，应用约占 7 MB 磁盘空间，基于 Tauri 和 Rust 构建。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Terax",
        "content": [
          "**从 GitHub 发布页下载适合你系统的安装包并运行，然后打开“设置 > AI”连接服务商。** Terax 会向 GitHub 检查已签名的更新；开发者表示可以关闭。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[terax.app](https://terax.app/)"
          },
          {
            "项目": "源代码",
            "链接": "[crynta/terax-ai](https://github.com/crynta/terax-ai)"
          },
          {
            "项目": "发布页",
            "链接": "[Terax 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0)"
          },
          {
            "项目": "文档",
            "链接": "[terax.app/docs](https://terax.app/docs)"
          },
          {
            "项目": "隐私政策",
            "链接": "[terax.app/privacy](https://terax.app/privacy)"
          }
        ],
        "note": "0.9.0 版列出 macOS 的 DMG（Apple 芯片和 Intel）、Windows 的安装程序和 MSI，以及 Linux 的 AppImage、DEB 和 RPM 文件；README 还提到 Arch（AUR）软件包和 Nix flake。官网页脚把应用标为预览版，且仍显示 0.8.6 版。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Terax"
        ],
        "rows": [
          {
            "项目": "版本",
            "Terax": "0.9.0"
          },
          {
            "项目": "最后更新",
            "Terax": "2026年12月21日"
          },
          {
            "项目": "许可证",
            "Terax": "Apache-2.0"
          },
          {
            "项目": "平台",
            "Terax": "macOS、Windows、Linux"
          },
          {
            "项目": "本地模型",
            "Terax": "LM Studio、MLX、Ollama（据 README）"
          },
          {
            "项目": "云端模型",
            "Terax": "你自己的 API 密钥或任何兼容 OpenAI 的端点"
          },
          {
            "项目": "价格",
            "Terax": "免费；“关于”页称没有付费产品"
          },
          {
            "项目": "公司",
            "Terax": "crynta（个人维护者）；未提及公司"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-terax",
        "title": "Terax 的功能",
        "content": [
          "**Terax 把一个小型开发环境的工具装进约 7 MB 的单个窗口。** README 列出带分屏的终端、CodeMirror 6 编辑器、文件浏览器、带提交图的源码管理，以及用于本地开发服务器的网页预览。",
          "开发者说明它不是完整的 IDE：没有调试器界面，也没有重构工具。据“关于”页，可以忽略 AI 部分，当作普通终端使用。",
          "据“关于”页，它主要由一个人开发，在 GitHub 上的名字是 crynta。"
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "AI 面板与本地模型",
        "content": [
          "**据 README，AI 面板既可用你自己的密钥，也可用本地模型。** 在“设置 > AI”中选择服务商并粘贴密钥，或让 Terax 指向本地端点。",
          "README 和文档在本地推理方面列出 LM Studio、MLX 和 Ollama，而隐私政策和“关于”页只提到 LM Studio；请查阅文档，确认你打算使用的后端。"
        ],
        "columns": [
          "方面",
          "README 列出的内容"
        ],
        "rows": [
          {
            "方面": "云端服务商",
            "README 列出的内容": "OpenAI、Anthropic、Google、Groq、xAI、OpenRouter 等"
          },
          {
            "方面": "本地模型",
            "README 列出的内容": "LM Studio、MLX、Ollama"
          },
          {
            "方面": "智能体流程",
            "README 列出的内容": "计划、子智能体、编辑、需批准的 bash"
          },
          {
            "方面": "编辑器 AI",
            "README 列出的内容": "支持本地模型的行内补全；按块显示差异"
          },
          {
            "方面": "终端智能体",
            "README 列出的内容": "可启动 Claude Code 并发送后续任务"
          },
          {
            "方面": "记忆",
            "README 列出的内容": "在 TERAX.md 文件中记录项目笔记"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**开发者称 Terax 没有账号、分析和后端，只有在你触发时才会发起网络请求。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "隐私政策称，AI 请求直接发往你配置的服务商，不经过代理；该服务商会收到你的提示词。",
          "政策建议，若在意数据留存，可通过 LM Studio 使用本地模型，这样数据不会离开你的机器。",
          "更新检查会连接 GitHub Releases；据政策，可在设置中关闭。",
          "据 README 和政策，API 密钥保存在操作系统的钥匙串中。",
          "安全页称，智能体写入文件和执行 Shell 命令需要你批准，并且本地模型端点在网络层面被视为可信，因此只应让 Terax 连接你自己控制的服务器。",
          "Terax 以你的权限执行命令，服务条款把你所运行内容及发送给服务商内容的责任归于用户。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Terax 与同类工具",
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
            "工具": "Terax",
            "适合场景": "想在一个小型应用里同时拥有终端、编辑器和 AI 智能体面板，并支持本地模型",
            "价格": "免费；云端密钥费用自理"
          },
          {
            "工具": "[Aider](/zh/power-local-llm/aider-review)",
            "适合场景": "更喜欢在 Git 仓库里修改文件的命令行编程智能体",
            "价格": "免费，开源"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "适合场景": "想要支持众多模型服务商的终端优先编程智能体",
            "价格": "核心免费；托管版付费"
          },
          {
            "工具": "[Orca](/zh/power-local-llm/orca-review)",
            "适合场景": "想在 Git worktree 中并行运行多个 CLI 编程智能体",
            "价格": "免费，开源"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Terax 免费吗？",
            "a": "免费。“关于”页称它不是付费产品，代码为 Apache-2.0。你用自己的密钥接入的云端服务商会另行计费。"
          },
          {
            "q": "不用 AI 面板也能用吗？",
            "a": "据开发者说明可以：忽略 AI 部分，仍可使用终端、编辑器、文件浏览器和 Git 工具。"
          },
          {
            "q": "Linux 有哪些安装包？",
            "a": "0.9.0 版列出 AppImage、DEB 和 RPM 文件。README 还提到 Arch 软件包 terax-bin 和 Nix flake，并说明 AppImage 需要 FUSE。"
          },
          {
            "q": "能完全离线使用吗？",
            "a": "政策建议通过 LM Studio 使用本地模型，让提示词留在本机。更新检查需要联网，除非你把它关闭。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Terax 适合想要小巧免费的终端工作区、可选 AI 面板，并希望使用本地模型的开发者。",
          "需要留意：它主要是一个人的项目，官网显示的版本号比 GitHub 旧，本地模型需要 LM Studio 或 Ollama 之类的独立服务器，而且 PromptQuorum 没有实测。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README、许可证和安装方式。",
          "[Terax 官网](https://terax.app/) — 产品概述与下载。",
          "[文档](https://terax.app/docs) — 工作区、AI 服务商与设置。",
          "[隐私政策](https://terax.app/privacy)和[服务条款](https://terax.app/terms) — 数据流向与责任。",
          "[安全页面](https://terax.app/security) — 审批与信任说明。",
          "[0.9.0 发布页](https://github.com/crynta/terax-ai/releases/tag/v0.9.0) — 版本、日期和文件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Aider 评测](/zh/power-local-llm/aider-review) — 一款终端编程智能体。",
          "[OpenCode 评测](/zh/power-local-llm/opencode-review) — 支持多种服务商的终端优先编程智能体。",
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
    "heroImage": "/images/terax-review-hero-pt.webp",
    "title": "Análise do Terax: workspace de IA no terminal com suporte a modelos locais",
    "seoTitle": "Análise do Terax: terminal com IA para modelos locais",
    "intro": "O Terax é um app de desktop gratuito e de código aberto que reúne terminal, editor de código, explorador de arquivos, ferramentas de Git e um painel lateral de IA. O painel pode usar suas próprias chaves de API ou modelos locais servidos por LM Studio, MLX ou Ollama. Esta análise cobre a instalação, a configuração da IA, o que o desenvolvedor diz sobre privacidade e com o que comparar.",
    "metaDescription": "O Terax é um terminal de desktop Apache-2.0 com editor e painel de agente de IA. Usa suas chaves de API ou modelos locais via LM Studio, MLX ou Ollama.",
    "twitterDescription": "Análise do Terax: terminal de código aberto com painel de IA que pode usar modelos locais. Fontes verificadas, sem teste prático.",
    "audience": "Desenvolvedores que querem um terminal gratuito e leve com painel de agente de IA opcional e a escolha entre modelos locais ou suas próprias chaves de API.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise terax",
    "targetKeywords": [
      "análise terax",
      "terax terminal ia",
      "terminal com llm local",
      "agente de código ollama terminal",
      "terminal com ia de código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Terax é um workspace de desktop centrado no terminal, com um painel de agente de IA que pode funcionar com modelos locais.** Instala-se por um pacote de desktop e os recursos de IA são opcionais. Esta análise se baseia no site, na documentação e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Terax pode usar modelos locais?",
        "answer": "Sim, segundo o desenvolvedor: o painel de IA pode apontar para um endpoint do LM Studio, MLX ou Ollama, ou para provedores na nuvem com sua própria chave.",
        "bullets": [
          "Apache-2.0 e gratuito, sem conta.",
          "Instaladores para macOS, Windows e Linux.",
          "O Terax também funciona como terminal comum se você ignorar o painel de IA."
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
        "label": "Obter o Terax",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-terax"
      },
      {
        "label": "IA e modelos locais",
        "anchor": "ai-and-local-models"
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
            "text": "O Terax é um app de desktop de código aberto que reúne terminal, editor de código, ferramentas de Git, prévia web e painel de agente de IA em uma só janela."
          },
          {
            "type": "plain-terms",
            "text": "Você o usa como um terminal com extras; o painel de IA só fala com um modelo se você conectar um."
          }
        ],
        "items": [
          "O painel de IA oferece planos, subagentes, edições de arquivos exibidas como diffs e comandos de shell que exigem sua aprovação.",
          "Modelos locais se conectam por LM Studio, MLX ou Ollama; modelos na nuvem exigem sua própria chave de API.",
          "O desenvolvedor afirma que não há conta nem telemetria; veja Privacidade e limites.",
          "A versão 0.9.0 foi lançada em 16 de outubro de 2026; o último commit do repositório é de 21 de dezembro de 2026.",
          "Segundo o README, o app ocupa cerca de 7 MB em disco e é feito com Tauri e Rust."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Terax",
        "content": [
          "**Baixe o instalador do seu sistema na página de Releases do GitHub, execute-o e abra Configurações > IA para conectar um provedor.** O Terax consulta o GitHub em busca de atualizações assinadas; o desenvolvedor diz que isso pode ser desativado."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[terax.app](https://terax.app/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[crynta/terax-ai](https://github.com/crynta/terax-ai)"
          },
          {
            "Item": "Versões",
            "Link": "[Terax 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0)"
          },
          {
            "Item": "Documentação",
            "Link": "[terax.app/docs](https://terax.app/docs)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[terax.app/privacy](https://terax.app/privacy)"
          }
        ],
        "note": "A versão 0.9.0 lista um DMG para macOS (Apple silicon e Intel), um instalador e MSI para Windows e arquivos AppImage, DEB e RPM para Linux; o README cita também um pacote do Arch (AUR) e um flake do Nix. O rodapé do site classifica o app como prévia e ainda mostra a versão 0.8.6."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Terax"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Terax": "0.9.0"
          },
          {
            "Atributo": "Última atualização",
            "Terax": "21 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Terax": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Terax": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Modelos locais",
            "Terax": "LM Studio, MLX, Ollama (segundo o README)"
          },
          {
            "Atributo": "Modelos na nuvem",
            "Terax": "Sua própria chave de API ou qualquer endpoint compatível com OpenAI"
          },
          {
            "Atributo": "Preço",
            "Terax": "Gratuito; a página Sobre diz que não há produto pago"
          },
          {
            "Atributo": "Empresa",
            "Terax": "crynta (mantenedor individual); nenhuma empresa citada"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-terax",
        "title": "O que o Terax faz",
        "content": [
          "**O Terax reúne as ferramentas de um pequeno ambiente de desenvolvimento em uma janela de cerca de 7 MB.** O README cita um terminal com painéis divididos, um editor CodeMirror 6, um explorador de arquivos, controle de versão com gráfico de commits e uma prévia web para servidores de desenvolvimento locais.",
          "O desenvolvedor diz que não é uma IDE completa: não há interface de depuração nem ferramentas de refatoração. Segundo a página Sobre, ele pode ser usado como terminal comum, ignorando a parte de IA.",
          "Segundo a página Sobre, é desenvolvido principalmente por uma pessoa, que aparece como crynta no GitHub."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "Painel de IA e modelos locais",
        "content": [
          "**Segundo o README, o painel de IA pode funcionar com suas próprias chaves ou com modelos locais.** Em Configurações > IA você escolhe um provedor e cola uma chave, ou aponta o Terax para um endpoint local.",
          "O README e a documentação citam LM Studio, MLX e Ollama para inferência local, enquanto a política de privacidade e a página Sobre mencionam apenas o LM Studio; consulte a documentação do backend que pretende usar."
        ],
        "columns": [
          "Área",
          "O que o README lista"
        ],
        "rows": [
          {
            "Área": "Provedores na nuvem",
            "O que o README lista": "OpenAI, Anthropic, Google, Groq, xAI, OpenRouter e outros"
          },
          {
            "Área": "Modelos locais",
            "O que o README lista": "LM Studio, MLX, Ollama"
          },
          {
            "Área": "Fluxo de agente",
            "O que o README lista": "Planos, subagentes, edições, bash com aprovação"
          },
          {
            "Área": "IA no editor",
            "O que o README lista": "Autocompletar com modelos locais; diffs por bloco"
          },
          {
            "Área": "Agentes no terminal",
            "O que o README lista": "Pode iniciar o Claude Code e enviar tarefas"
          },
          {
            "Área": "Memória",
            "O que o README lista": "Notas do projeto em um arquivo TERAX.md"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O desenvolvedor afirma que o Terax não tem conta, análise nem backend, e que as requisições de rede só ocorrem quando você as aciona.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "A política de privacidade diz que as requisições de IA vão direto ao provedor configurado, sem proxy; esse provedor recebe o seu prompt.",
          "A política aconselha usar um modelo local via LM Studio se a retenção importa, pois assim nada sai da sua máquina.",
          "As verificações de atualização contatam o GitHub Releases; segundo a política, podem ser desativadas nas configurações.",
          "As chaves de API ficam no chaveiro do sistema operacional, segundo o README e a política.",
          "A página de segurança diz que gravações de arquivos e comandos de shell do agente exigem sua aprovação, e que endpoints de modelos locais são considerados confiáveis na camada de rede, então aponte o Terax apenas para servidores que você controla.",
          "O Terax executa comandos com as suas permissões, e os termos atribuem a você a responsabilidade pelo que executa e envia aos provedores."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Terax e as alternativas",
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
            "Ferramenta": "Terax",
            "Escolha se": "Você quer terminal, editor e painel de agente de IA em um app pequeno, com suporte a modelos locais",
            "Preço": "Gratuito; as chaves da nuvem você paga"
          },
          {
            "Ferramenta": "[Aider](/pt/power-local-llm/aider-review)",
            "Escolha se": "Você prefere um agente de código em linha de comando que edita arquivos do seu repositório Git",
            "Preço": "Gratuito, código aberto"
          },
          {
            "Ferramenta": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Escolha se": "Você quer um agente de código para terminal que aceita muitos provedores de modelos",
            "Preço": "Núcleo gratuito; opção hospedada paga"
          },
          {
            "Ferramenta": "[Orca](/pt/power-local-llm/orca-review)",
            "Escolha se": "Você quer rodar vários agentes de código CLI em paralelo em worktrees do Git",
            "Preço": "Gratuito, código aberto"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Terax é gratuito?",
            "a": "Sim. A página Sobre diz que não é um produto pago e o código é Apache-2.0. Provedores na nuvem que você conecta com sua própria chave cobram à parte."
          },
          {
            "q": "Funciona sem o painel de IA?",
            "a": "Sim, segundo o desenvolvedor: terminal, editor, explorador de arquivos e ferramentas de Git podem ser usados ignorando a parte de IA."
          },
          {
            "q": "Quais pacotes existem para Linux?",
            "a": "A versão 0.9.0 lista arquivos AppImage, DEB e RPM. O README também cita o pacote do Arch terax-bin e um flake do Nix, e diz que o AppImage precisa do FUSE."
          },
          {
            "q": "Funciona totalmente offline?",
            "a": "A política indica um modelo local via LM Studio para manter os prompts na sua máquina. As verificações de atualização precisam de rede, a menos que você as desative."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Terax serve a desenvolvedores que querem um workspace de terminal pequeno e gratuito, com painel de IA opcional e a opção de modelos locais.",
          "As ressalvas: é principalmente o projeto de uma pessoa, o site ainda mostra números de versão mais antigos que o GitHub, modelos locais exigem um servidor separado como LM Studio ou Ollama, e a PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, licença e opções de instalação.",
          "[Site do Terax](https://terax.app/) — visão geral do produto e downloads.",
          "[Documentação](https://terax.app/docs) — workspace, provedores de IA e configurações.",
          "[Política de privacidade](https://terax.app/privacy) e [termos](https://terax.app/terms) — fluxo de dados e responsabilidades.",
          "[Página de segurança](https://terax.app/security) — aprovações e notas de confiança.",
          "[Versão 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0) — versão, data e arquivos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Aider](/pt/power-local-llm/aider-review) — um agente de código para terminal.",
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review) — um agente de código para terminal com muitos provedores.",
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
    "heroImage": "/images/terax-review-hero-ar.webp",
    "title": "مراجعة Terax: مساحة عمل بالذكاء الاصطناعي في الطرفية مع دعم النماذج المحلية",
    "seoTitle": "مراجعة Terax: طرفية ذكاء اصطناعي للنماذج المحلية",
    "intro": "Terax تطبيق مكتبي مجاني ومفتوح المصدر يجمع الطرفية ومحرر الأكواد ومستكشف الملفات وأدوات Git ولوحة جانبية للذكاء الاصطناعي. يمكن للوحة استخدام مفاتيح API الخاصة بك أو نماذج محلية تقدمها LM Studio أو MLX أو Ollama. تتناول هذه المراجعة التثبيت وإعداد الذكاء الاصطناعي وما يقوله المطوّر عن الخصوصية وما يمكن المقارنة به.",
    "metaDescription": "Terax طرفية مكتبية بترخيص Apache-2.0 مع محرر ولوحة وكيل ذكاء اصطناعي، تعمل بمفاتيح API الخاصة بك أو بنماذج محلية عبر LM Studio أو MLX أو Ollama.",
    "twitterDescription": "مراجعة Terax: طرفية مفتوحة المصدر بلوحة ذكاء اصطناعي تستخدم نماذج محلية. المصادر مفحوصة دون اختبار عملي.",
    "audience": "المطورون الذين يريدون طرفية مجانية وخفيفة مع لوحة وكيل ذكاء اصطناعي اختيارية، والاختيار بين النماذج المحلية ومفاتيح API الخاصة بهم.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة terax",
    "targetKeywords": [
      "مراجعة terax",
      "terax طرفية ذكاء اصطناعي",
      "طرفية مع نموذج لغوي محلي",
      "وكيل برمجة ollama طرفية",
      "طرفية ذكاء اصطناعي مفتوحة المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Terax مساحة عمل مكتبية تتمحور حول الطرفية، ولوحة وكيل الذكاء الاصطناعي فيها تعمل مع نماذج محلية.** يُثبَّت من حزمة مكتبية، وميزات الذكاء الاصطناعي اختيارية. تعتمد هذه المراجعة على الموقع والتوثيق والمستودع، وليس على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Terax استخدام النماذج المحلية؟",
        "answer": "نعم بحسب المطوّر: يمكن للوحة الذكاء الاصطناعي الاتصال بنقطة نهاية من LM Studio أو MLX أو Ollama، أو بمزودي السحابة بمفتاحك الخاص.",
        "bullets": [
          "ترخيص Apache-2.0 ومجاني دون حساب.",
          "مثبّتات لأنظمة macOS وWindows وLinux.",
          "يعمل Terax أيضًا كطرفية عادية إذا تجاهلت لوحة الذكاء الاصطناعي."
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
        "label": "الحصول على Terax",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-terax"
      },
      {
        "label": "الذكاء الاصطناعي والنماذج المحلية",
        "anchor": "ai-and-local-models"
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
            "text": "Terax تطبيق مكتبي مفتوح المصدر يضع الطرفية ومحرر الأكواد وأدوات Git ومعاينة الويب ولوحة وكيل الذكاء الاصطناعي في نافذة واحدة."
          },
          {
            "type": "plain-terms",
            "text": "تستخدمه كطرفية بميزات إضافية، ولا تتصل لوحة الذكاء الاصطناعي بنموذج إلا إذا ربطت نموذجًا."
          }
        ],
        "items": [
          "تقدّم لوحة الذكاء الاصطناعي خططًا ووكلاء فرعيين وتعديلات ملفات تظهر كفروق وأوامر shell تحتاج موافقتك.",
          "تُربط النماذج المحلية عبر LM Studio أو MLX أو Ollama، أما نماذج السحابة فتحتاج مفتاح API الخاص بك.",
          "يذكر المطوّر أنه لا حساب ولا قياس عن بُعد؛ راجع الخصوصية والقيود.",
          "صدر الإصدار 0.9.0 في 16 أكتوبر 2026، وكان آخر التزام في المستودع في 21 ديسمبر 2026.",
          "بحسب README يشغل التطبيق نحو 7 MB على القرص ويعتمد على Tauri وRust."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Terax",
        "content": [
          "**نزّل المثبّت المناسب لنظامك من صفحة Releases على GitHub ثم شغّله وافتح الإعدادات > الذكاء الاصطناعي لربط مزوّد.** يتحقق Terax من GitHub بحثًا عن تحديثات موقّعة، ويقول المطوّر إنه يمكن إيقاف ذلك."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[terax.app](https://terax.app/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[crynta/terax-ai](https://github.com/crynta/terax-ai)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Terax 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[terax.app/docs](https://terax.app/docs)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[terax.app/privacy](https://terax.app/privacy)"
          }
        ],
        "note": "يعرض الإصدار 0.9.0 ملف DMG لنظام macOS (Apple silicon وIntel) ومثبّت Windows وMSI وملفات AppImage وDEB وRPM لنظام Linux، ويذكر README أيضًا حزمة Arch (AUR) وNix flake. يصف تذييل الموقع التطبيق بأنه نسخة معاينة ولا يزال يعرض الإصدار 0.8.6."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Terax"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Terax": "0.9.0"
          },
          {
            "البند": "آخر تحديث",
            "Terax": "21 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Terax": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "Terax": "macOS وWindows وLinux"
          },
          {
            "البند": "النماذج المحلية",
            "Terax": "LM Studio وMLX وOllama (بحسب README)"
          },
          {
            "البند": "نماذج السحابة",
            "Terax": "مفتاح API الخاص بك أو أي نقطة نهاية متوافقة مع OpenAI"
          },
          {
            "البند": "السعر",
            "Terax": "مجاني؛ تقول صفحة «حول» إنه لا يوجد منتج مدفوع"
          },
          {
            "البند": "الشركة",
            "Terax": "crynta (مطوّر فردي)؛ لا تُذكر شركة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-terax",
        "title": "ماذا يفعل Terax",
        "content": [
          "**يجمع Terax أدوات بيئة تطوير صغيرة في نافذة واحدة بحجم نحو 7 MB.** يذكر README طرفية بألواح مقسّمة ومحرر CodeMirror 6 ومستكشف ملفات وإدارة إصدارات برسم بياني للالتزامات ومعاينة ويب لخوادم التطوير المحلية.",
          "يقول المطوّر إنه ليس بيئة تطوير متكاملة كاملة: لا توجد واجهة لتصحيح الأخطاء ولا أدوات إعادة هيكلة. وبحسب صفحة «حول» يمكن استخدامه كطرفية عادية مع تجاهل جانب الذكاء الاصطناعي.",
          "بحسب صفحة «حول» يطوّره في الغالب شخص واحد يظهر باسم crynta على GitHub."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "لوحة الذكاء الاصطناعي والنماذج المحلية",
        "content": [
          "**بحسب README تعمل لوحة الذكاء الاصطناعي بمفاتيحك الخاصة أو بنماذج محلية.** من الإعدادات > الذكاء الاصطناعي تختار مزوّدًا وتلصق مفتاحًا، أو توجّه Terax إلى نقطة نهاية محلية.",
          "يذكر README والتوثيق LM Studio وMLX وOllama للاستدلال المحلي، بينما تذكر سياسة الخصوصية وصفحة «حول» LM Studio فقط؛ راجع التوثيق للواجهة الخلفية التي تنوي استخدامها."
        ],
        "columns": [
          "المجال",
          "ما يذكره README"
        ],
        "rows": [
          {
            "المجال": "مزودو السحابة",
            "ما يذكره README": "OpenAI وAnthropic وGoogle وGroq وxAI وOpenRouter وغيرها"
          },
          {
            "المجال": "النماذج المحلية",
            "ما يذكره README": "LM Studio وMLX وOllama"
          },
          {
            "المجال": "سير عمل الوكيل",
            "ما يذكره README": "خطط ووكلاء فرعيون وتعديلات وbash بموافقة"
          },
          {
            "المجال": "الذكاء في المحرر",
            "ما يذكره README": "إكمال تلقائي مع نماذج محلية؛ فروق لكل كتلة"
          },
          {
            "المجال": "وكلاء الطرفية",
            "ما يذكره README": "يشغّل Claude Code ويرسل إليه مهام لاحقة"
          },
          {
            "المجال": "الذاكرة",
            "ما يذكره README": "ملاحظات المشروع في ملف TERAX.md"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يقول المطوّر إن Terax بلا حساب وبلا تحليلات وبلا خادم خلفي، وإن طلبات الشبكة لا تحدث إلا عندما تُطلقها أنت.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول سياسة الخصوصية إن طلبات الذكاء الاصطناعي تذهب مباشرة إلى المزوّد الذي ضبطته دون وسيط، وإن هذا المزوّد يتلقى موجّهك.",
          "تنصح السياسة باستخدام نموذج محلي عبر LM Studio إذا كان الاحتفاظ بالبيانات مهمًا، لأن شيئًا لن يغادر جهازك حينها.",
          "تتصل فحوصات التحديث بـ GitHub Releases، وبحسب السياسة يمكن إيقافها من الإعدادات.",
          "تُخزَّن مفاتيح API في سلسلة مفاتيح نظام التشغيل بحسب README والسياسة.",
          "تقول صفحة الأمان إن كتابة الملفات وأوامر shell من الوكيل تحتاج موافقتك، وإن نقاط نهاية النماذج المحلية موثوقة على مستوى الشبكة، لذا وجّه Terax فقط إلى خوادم تتحكم بها.",
          "ينفّذ Terax الأوامر بصلاحياتك، وتحمّلك الشروط مسؤولية ما تشغّله وما ترسله إلى المزودين."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Terax مقارنة بالبدائل",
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
            "الأداة": "Terax",
            "اخترها إذا": "تريد طرفية ومحررًا ولوحة وكيل ذكاء اصطناعي في تطبيق صغير مع دعم النماذج المحلية",
            "السعر": "مجاني؛ مفاتيح السحابة على حسابك"
          },
          {
            "الأداة": "[Aider](/ar/power-local-llm/aider-review)",
            "اخترها إذا": "تفضّل وكيل برمجة بسطر الأوامر يعدّل ملفات مستودع Git",
            "السعر": "مجاني، مفتوح المصدر"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "اخترها إذا": "تريد وكيل برمجة للطرفية يدعم مزودي نماذج كثيرين",
            "السعر": "نواة مجانية؛ خيار مستضاف مدفوع"
          },
          {
            "الأداة": "[Orca](/ar/power-local-llm/orca-review)",
            "اخترها إذا": "تريد تشغيل عدة وكلاء برمجة CLI بالتوازي في git worktrees",
            "السعر": "مجاني، مفتوح المصدر"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Terax مجاني؟",
            "a": "نعم. تقول صفحة «حول» إنه ليس منتجًا مدفوعًا، والكود بترخيص Apache-2.0. أما مزودو السحابة الذين تربطهم بمفتاحك فيحاسبونك على حدة."
          },
          {
            "q": "هل يعمل دون لوحة الذكاء الاصطناعي؟",
            "a": "نعم بحسب المطوّر: يمكن استخدام الطرفية والمحرر ومستكشف الملفات وأدوات Git مع تجاهل جانب الذكاء الاصطناعي."
          },
          {
            "q": "ما حزم Linux المتاحة؟",
            "a": "يعرض الإصدار 0.9.0 ملفات AppImage وDEB وRPM. ويذكر README أيضًا حزمة Arch باسم terax-bin وNix flake، ويقول إن AppImage يحتاج FUSE."
          },
          {
            "q": "هل يعمل دون اتصال بالكامل؟",
            "a": "تشير السياسة إلى نموذج محلي عبر LM Studio لإبقاء الموجّهات على جهازك. تحتاج فحوصات التحديث إلى شبكة ما لم توقفها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Terax المطورين الذين يريدون مساحة عمل طرفية صغيرة ومجانية مع لوحة ذكاء اصطناعي اختيارية وخيار النماذج المحلية.",
          "التحفظات: هو في الغالب مشروع شخص واحد، ويعرض الموقع أرقام إصدارات أقدم من GitHub، وتحتاج النماذج المحلية إلى خادم منفصل مثل LM Studio أو Ollama، ولم تختبره PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README والترخيص وخيارات التثبيت.",
          "[موقع Terax](https://terax.app/) — نظرة عامة على المنتج والتنزيلات.",
          "[التوثيق](https://terax.app/docs) — مساحة العمل ومزودو الذكاء الاصطناعي والإعدادات.",
          "[سياسة الخصوصية](https://terax.app/privacy) و[الشروط](https://terax.app/terms) — تدفق البيانات والمسؤوليات.",
          "[صفحة الأمان](https://terax.app/security) — الموافقات وملاحظات الثقة.",
          "[الإصدار 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0) — الإصدار والتاريخ والملفات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Aider](/ar/power-local-llm/aider-review) — وكيل برمجة للطرفية.",
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة للطرفية يدعم مزودين كثيرين.",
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
    "heroImage": "/images/terax-review-hero-ko.webp",
    "title": "Terax 리뷰: 로컬 모델을 지원하는 터미널 중심 AI 워크스페이스",
    "seoTitle": "Terax 리뷰: 로컬 모델을 지원하는 AI 터미널 워크스페이스",
    "intro": "Terax는 터미널, 코드 편집기, 파일 탐색기, Git 도구, AI 사이드 패널을 하나로 묶은 무료 오픈소스 데스크톱 앱입니다. 패널은 직접 발급한 API 키나 LM Studio, MLX, Ollama가 제공하는 로컬 모델을 사용할 수 있습니다. 이 리뷰는 설치, AI 설정, 개발자의 개인정보 관련 설명, 비교 대상을 다룹니다.",
    "metaDescription": "Terax는 편집기와 AI 에이전트 패널을 갖춘 Apache-2.0 데스크톱 터미널입니다. 직접 만든 API 키 또는 LM Studio, MLX, Ollama의 로컬 모델로 동작합니다.",
    "twitterDescription": "Terax 리뷰: 로컬 모델을 쓸 수 있는 AI 패널의 오픈소스 터미널. 출처 확인, 직접 테스트 안 함.",
    "audience": "무료이고 가벼운 터미널과 선택형 AI 에이전트 패널을 원하며, 로컬 모델이나 자신의 API 키 중에서 고르려는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Terax 리뷰",
    "targetKeywords": [
      "Terax 리뷰",
      "Terax AI 터미널",
      "로컬 LLM 터미널",
      "Ollama 터미널 코딩 에이전트",
      "오픈소스 AI 터미널"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Terax는 터미널 중심의 데스크톱 워크스페이스이며, AI 에이전트 패널은 로컬 모델로도 동작할 수 있습니다.** 데스크톱 패키지로 설치하고 AI 기능은 선택 사항입니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Terax는 로컬 모델을 쓸 수 있습니까?",
        "answer": "개발자에 따르면 가능합니다. AI 패널은 LM Studio, MLX, Ollama 엔드포인트나 본인 키를 쓰는 클라우드 제공업체에 연결할 수 있습니다.",
        "bullets": [
          "Apache-2.0, 무료이며 계정 불필요.",
          "macOS, Windows, Linux용 설치 파일 제공.",
          "AI 패널을 쓰지 않으면 일반 터미널로도 동작."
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
        "label": "Terax 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-terax"
      },
      {
        "label": "AI와 로컬 모델",
        "anchor": "ai-and-local-models"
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
            "text": "Terax는 터미널, 코드 편집기, Git 도구, 웹 미리보기, AI 에이전트 패널을 한 창에 담은 오픈소스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "평소에는 기능이 많은 터미널처럼 쓰며, AI 패널은 모델을 연결해야만 모델과 통신합니다."
          }
        ],
        "items": [
          "AI 패널은 계획, 하위 에이전트, 차이(diff)로 보이는 파일 수정, 승인이 필요한 셸 명령을 제공합니다.",
          "로컬 모델은 LM Studio, MLX, Ollama로 연결하고 클라우드 모델에는 본인의 API 키가 필요합니다.",
          "개발자는 계정도 텔레메트리도 없다고 밝힙니다. 「개인정보와 한계」를 참고하세요.",
          "버전 0.9.0은 2026년 10월 16일에 공개되었고, 저장소의 마지막 커밋은 2026년 12월 21일입니다.",
          "README에 따르면 앱은 디스크에서 약 7MB이며 Tauri와 Rust로 만들어졌습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Terax 받기",
        "content": [
          "**GitHub Releases 페이지에서 사용 중인 시스템용 설치 파일을 받아 실행한 뒤, 설정 > AI에서 제공업체를 연결합니다.** Terax는 서명된 업데이트를 GitHub에서 확인하며, 개발자는 이를 끌 수 있다고 말합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[terax.app](https://terax.app/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[crynta/terax-ai](https://github.com/crynta/terax-ai)"
          },
          {
            "항목": "릴리스",
            "링크": "[Terax 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0)"
          },
          {
            "항목": "문서",
            "링크": "[terax.app/docs](https://terax.app/docs)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[terax.app/privacy](https://terax.app/privacy)"
          }
        ],
        "note": "릴리스 0.9.0에는 macOS용 DMG(Apple 실리콘과 Intel), Windows 설치 파일과 MSI, Linux용 AppImage·DEB·RPM 파일이 있으며, README에는 Arch(AUR) 패키지와 Nix flake도 언급됩니다. 웹사이트 하단은 앱을 미리보기로 표시하고 아직 버전 0.8.6을 보여 줍니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Terax"
        ],
        "rows": [
          {
            "항목": "버전",
            "Terax": "0.9.0"
          },
          {
            "항목": "최근 업데이트",
            "Terax": "2026년 12월 21일"
          },
          {
            "항목": "라이선스",
            "Terax": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Terax": "macOS, Windows, Linux"
          },
          {
            "항목": "로컬 모델",
            "Terax": "LM Studio, MLX, Ollama(README 기준)"
          },
          {
            "항목": "클라우드 모델",
            "Terax": "본인의 API 키 또는 OpenAI 호환 엔드포인트"
          },
          {
            "항목": "가격",
            "Terax": "무료. 소개 페이지에 따르면 유료 제품 없음"
          },
          {
            "항목": "회사",
            "Terax": "crynta(개인 유지관리자). 회사 이름 언급 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-terax",
        "title": "Terax의 기능",
        "content": [
          "**Terax는 작은 개발 환경의 도구를 약 7MB의 창 하나에 담았습니다.** README에는 분할 패널 터미널, CodeMirror 6 편집기, 파일 탐색기, 커밋 그래프가 있는 소스 관리, 로컬 개발 서버용 웹 미리보기가 나와 있습니다.",
          "개발자는 완전한 IDE가 아니며 디버거 화면과 리팩터링 도구가 없다고 설명합니다. 소개 페이지에 따르면 AI 쪽을 무시하고 일반 터미널로 쓸 수 있습니다.",
          "소개 페이지에 따르면 주로 한 사람이 만들고 있으며, GitHub에서는 crynta라는 이름을 씁니다."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "AI 패널과 로컬 모델",
        "content": [
          "**README에 따르면 AI 패널은 본인 키나 로컬 모델로 동작합니다.** 설정 > AI에서 제공업체를 고르고 키를 붙여 넣거나, Terax를 로컬 엔드포인트로 지정합니다.",
          "README와 문서는 로컬 추론에 LM Studio, MLX, Ollama를 들지만 개인정보 처리방침과 소개 페이지는 LM Studio만 언급합니다. 사용할 백엔드는 문서에서 확인하세요."
        ],
        "columns": [
          "영역",
          "README 기재 내용"
        ],
        "rows": [
          {
            "영역": "클라우드 제공업체",
            "README 기재 내용": "OpenAI, Anthropic, Google, Groq, xAI, OpenRouter 등"
          },
          {
            "영역": "로컬 모델",
            "README 기재 내용": "LM Studio, MLX, Ollama"
          },
          {
            "영역": "에이전트 흐름",
            "README 기재 내용": "계획, 하위 에이전트, 수정, 승인 후 bash"
          },
          {
            "영역": "편집기 AI",
            "README 기재 내용": "로컬 모델 지원 자동 완성, 블록별 diff"
          },
          {
            "영역": "터미널 에이전트",
            "README 기재 내용": "Claude Code를 실행하고 후속 작업 전달"
          },
          {
            "영역": "메모리",
            "README 기재 내용": "TERAX.md 파일에 프로젝트 메모"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발자는 Terax에 계정, 분석, 백엔드가 없고 네트워크 요청은 사용자가 실행할 때만 발생한다고 밝힙니다.** PromptQuorum은 트래픽을 확인하지 않았습니다."
        ],
        "items": [
          "개인정보 처리방침에 따르면 AI 요청은 설정한 제공업체로 프록시 없이 직접 전달되며, 그 제공업체가 프롬프트를 받습니다.",
          "방침은 데이터 보관이 걱정된다면 LM Studio의 로컬 모델을 쓰라고 권하며, 그러면 데이터가 기기 밖으로 나가지 않습니다.",
          "업데이트 확인은 GitHub Releases에 접속하며, 방침에 따르면 설정에서 끌 수 있습니다.",
          "README와 방침에 따르면 API 키는 운영체제 키체인에 저장됩니다.",
          "보안 페이지에 따르면 에이전트의 파일 쓰기와 셸 명령에는 승인이 필요하고 로컬 모델 엔드포인트는 네트워크 수준에서 신뢰되므로, 직접 관리하는 서버에만 연결해야 합니다.",
          "Terax는 사용자의 권한으로 명령을 실행하며, 이용 약관은 실행하는 내용과 제공업체에 보내는 내용에 대한 책임을 사용자에게 둡니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Terax와 대안 비교",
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
            "도구": "Terax",
            "이럴 때 선택": "터미널, 편집기, AI 에이전트 패널을 작은 앱 하나로 쓰고 싶고 로컬 모델도 지원받고 싶을 때",
            "가격": "무료. 클라우드 키 비용은 본인 부담"
          },
          {
            "도구": "[Aider](/ko/power-local-llm/aider-review)",
            "이럴 때 선택": "Git 저장소의 파일을 수정하는 명령줄 코딩 에이전트를 선호할 때",
            "가격": "무료, 오픈소스"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "이럴 때 선택": "많은 모델 제공업체를 지원하는 터미널 중심 코딩 에이전트를 원할 때",
            "가격": "핵심 무료, 호스팅형은 유료"
          },
          {
            "도구": "[Orca](/ko/power-local-llm/orca-review)",
            "이럴 때 선택": "여러 CLI 코딩 에이전트를 Git worktree에서 병렬로 실행하고 싶을 때",
            "가격": "무료, 오픈소스"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Terax는 무료입니까?",
            "a": "네. 소개 페이지에 따르면 유료 제품이 아니며 코드는 Apache-2.0입니다. 본인 키로 연결한 클라우드 제공업체는 별도로 청구합니다."
          },
          {
            "q": "AI 패널 없이도 쓸 수 있습니까?",
            "a": "개발자에 따르면 가능합니다. AI 쪽을 무시한 채 터미널, 편집기, 파일 탐색기, Git 도구를 쓸 수 있습니다."
          },
          {
            "q": "Linux 패키지는 무엇이 있습니까?",
            "a": "릴리스 0.9.0에는 AppImage, DEB, RPM 파일이 있습니다. README는 Arch 패키지 terax-bin과 Nix flake도 언급하며, AppImage에는 FUSE가 필요하다고 합니다."
          },
          {
            "q": "완전히 오프라인으로 쓸 수 있습니까?",
            "a": "방침은 프롬프트를 기기 안에 두려면 LM Studio의 로컬 모델을 쓰라고 안내합니다. 업데이트 확인은 끄지 않는 한 네트워크 연결이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Terax는 작고 무료인 터미널 워크스페이스에 선택형 AI 패널과 로컬 모델 선택지를 원하는 개발자에게 맞습니다.",
          "유의할 점은 주로 한 사람의 프로젝트라는 것, 웹사이트의 버전 표기가 GitHub보다 오래되었다는 것, 로컬 모델에는 LM Studio나 Ollama 같은 별도 서버가 필요하다는 것, 그리고 PromptQuorum이 직접 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, 라이선스, 설치 방법.",
          "[Terax 웹사이트](https://terax.app/) — 제품 개요와 다운로드.",
          "[문서](https://terax.app/docs) — 워크스페이스, AI 제공업체, 설정.",
          "[개인정보 처리방침](https://terax.app/privacy)과 [약관](https://terax.app/terms) — 데이터 흐름과 책임.",
          "[보안 페이지](https://terax.app/security) — 승인과 신뢰 관련 안내.",
          "[릴리스 0.9.0](https://github.com/crynta/terax-ai/releases/tag/v0.9.0) — 버전, 날짜, 파일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Aider 리뷰](/ko/power-local-llm/aider-review) — 터미널용 코딩 에이전트.",
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 많은 제공업체를 지원하는 터미널 중심 코딩 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
