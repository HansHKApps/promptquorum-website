// Terax Review: terminal-first desktop workspace with an AI agent panel that can use local models
// Slug: terax-review
// Facts read 2026-12-23 from terax.app (home, docs, privacy, terms, security, about, changelog), the GitHub README, the GitHub API (crynta/terax-ai: Apache-2.0, v0.9.0 published 2026-10-16, last commit 2026-12-21) and the v0.9.0 release notes. Not hands-on tested, no network capture.
// Stale-project warning is OFF (repo updated 2026-12-21).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/terax-review-hero-en.webp",
    "title": "Terax Review: Run Claude Code and Codex in One Terminal",
    "seoTitle": "Terax Review: Run Claude Code and Codex in One Terminal",
    "intro": "Terax is a free, open-source desktop terminal for working with several coding agents at once. Claude Code and Codex run in it as they are, and a built-in assistant can use your own API keys or local models served by LM Studio, MLX or Ollama.",
    "metaDescription": "Terax review: a free Apache-2.0 terminal where Claude Code and Codex hand each other work, with code review, editor and local models for its assistant.",
    "twitterDescription": "Terax review: an open-source terminal for running several coding agents at once, with review beside the terminal.",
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
    "leadAnswerBlock": "**In Terax, Claude Code and Codex can start each other as real sessions, hand over work and report back, according to the [README](https://github.com/crynta/terax-ai).** Their changes are reviewed right beside the terminal. The app is free under Apache-2.0 for macOS, Windows and Linux.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes Terax worth trying?",
        "answer": "One window for several coding agents: Claude Code and Codex can hand each other work, and you review each change next to the terminal. Its own assistant can run on LM Studio, MLX or Ollama.",
        "bullets": [
          "Apache-2.0, free, no account and no telemetry, per the developer.",
          "Installers for macOS, Windows and Linux.",
          "Any command line agent runs in it; Claude Code and Codex are fully tracked."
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
        "label": "How to Set Up Terax",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "AI and Local Models",
        "anchor": "ai-and-local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "Terax is an open-source desktop terminal for running coding agents, reviewing their changes and editing code in one window."
          },
          {
            "type": "plain-terms",
            "text": "You use it like a terminal with extras; the AI panel only talks to a model if you connect one."
          }
        ],
        "items": [
          "Claude Code and Codex can start each other and hand over work on macOS and Linux.",
          "Ask Terax, the built-in assistant, uses your own key or a local model via LM Studio, MLX or Ollama.",
          "The developer states there is no account and no telemetry; see Privacy and Limits.",
          "Version 1.0.2 was released on 29 December 2026; the last repository commit was on 30 December 2026.",
          "The app is about 25 MB on disk and is built with Tauri and Rust, according to the README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Terax. This review rests on the project’s own documentation, repository and releases."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Terax",
        "content": [
          "**Download the installer for your system from the GitHub Releases page and run it; the terminal works without sign-in.** Connect a provider later under Settings > Models and keys."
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
            "Link": "[Terax 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2)"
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
        "note": "Release 1.0.2 lists DMG files for Apple silicon and Intel Macs, a Windows setup and MSI, and Linux AppImage, DEB and RPM files for x86_64 and arm64. The documentation also names an Arch (AUR) package and a Nix flake."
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
            "Terax": "1.0.2"
          },
          {
            "Attribute": "Last updated",
            "Terax": "30 December 2026"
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
            "Terax": "Free and open source (Apache-2.0)"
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
          "**Terax keeps a terminal, editor, file explorer, Git tools and web preview around your coding agents.** All Claude Code and Codex sessions appear in one list by project, with search.",
          "Changes can be reviewed per turn, uncommitted or on the whole branch; you can comment on a line, send it to the agent or go back to before a turn.",
          "The Git panel handles branches, worktrees and pull requests through your own `gh` sign-in."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Terax",
        "content": [
          "**These steps follow the official documentation.**"
        ],
        "numberedItems": [
          "Download the file for your system and install it; on macOS drag Terax to Applications.",
          "Start Terax; it opens a terminal with your login shell, or PowerShell on Windows.",
          "Open Settings > Agents and set up Claude Code or Codex; the screen shows every line it will change.",
          "For the assistant, open Settings > Models and keys and add a provider.",
          "For a local model, enter the server address and model ID, for example Ollama at `http://localhost:11434/v1`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**macOS:** 13 or later, Apple silicon or Intel.",
          "**Windows:** x64; the installer downloads WebView2 if it is missing.",
          "**Linux:** x86_64 or arm64; the AppImage needs FUSE.",
          "**Local models:** memory needs depend on the model your LM Studio, MLX or Ollama server runs."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "AI Panel and Local Models",
        "content": [
          "**The built-in assistant, Ask Terax, runs on your own keys or on local models.** You add a provider under Settings > Models and keys. Claude Code and Codex use their own sign-in instead.",
          "For local inference the documentation lists LM Studio (`http://localhost:1234/v1`), MLX (`http://127.0.0.1:8080/v1`) and Ollama (`http://localhost:11434/v1`), plus any OpenAI-compatible server."
        ],
        "columns": [
          "Area",
          "What the README lists"
        ],
        "rows": [
          {
            "Area": "Cloud providers",
            "What the README lists": "OpenAI, Anthropic, Google, xAI, Cerebras, Groq, DeepSeek, Mistral, OpenRouter"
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
            "What the README lists": "Claude Code and Codex start each other and report back"
          },
          {
            "Area": "Memory",
            "What the README lists": "Project notes in a TERAX.md file"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Hand over a task.** Ask one agent to start the other, then open that session and take over if needed.",
          "**Review before you keep.** See what changed since you last looked and undo a piece.",
          "**Ask about your project.** Press Cmd+I (Ctrl+Shift+I on Windows and Linux) to open Ask Terax."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Expecting agent handover on Windows.** On native Windows agents cannot start each other yet.",
          "**AppImage will not start.** Install FUSE or run it with `--appimage-extract-and-run`.",
          "**Rendering glitches on Wayland.** The docs suggest `WEBKIT_DISABLE_DMABUF_RENDERER=1` or the DEB or RPM package."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The developer says Terax has no account and no telemetry; what leaves your computer depends on the features you use.**"
        ],
        "items": [
          "Ask Terax, code completion and voice input send requests straight to the provider you chose; with a local model, the developer says, nothing leaves your computer for the assistant.",
          "Claude Code, Codex and other agents talk to their own services under their own terms.",
          "By itself Terax contacts GitHub: an update check at start, which the [data page](https://terax.app/docs/reference/data) says cannot be turned off, and repository lookups if you use `gh`.",
          "API keys are kept in the system keychain on macOS and Windows and in a file only your user can read on Linux.",
          "Ask Terax needs approval before it changes files or runs commands; an approved command is not sandboxed. Connect local model endpoints only to servers you trust.",
          "Terax replaces text that looks like a key or token before sending terminal output, but the developer says pattern matching can miss things."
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
            "Pick it when": "You want several coding agents, review and an editor in one app, with local models for the assistant",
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
            "a": "Yes. The website and README call it free and open source under Apache-2.0. Any cloud provider you connect bills you separately."
          },
          {
            "q": "Does it work without the AI panel?",
            "a": "Yes, according to the developer: the terminal, editor, file explorer and Git tools can be used while the AI side is ignored."
          },
          {
            "q": "Which Linux packages exist?",
            "a": "Release 1.0.2 lists AppImage, DEB and RPM files for x86_64 and arm64. The docs also name the Arch package terax-bin and a Nix flake, and say the AppImage needs FUSE."
          },
          {
            "q": "Can it run fully offline?",
            "a": "The assistant can run on a local model. The update check at start still contacts GitHub, and cloud agents need a connection."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Terax suits developers who run Claude Code or Codex and want to hand work between them and check every change in one place.",
          "Keep in mind: agent handover does not work on native Windows yet, local models need a separate server such as LM Studio or Ollama, and version 1.0 is recent."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, license and install options.",
          "[Terax website](https://terax.app/) — product overview and downloads.",
          "[Documentation](https://terax.app/docs) — workspace, AI providers and settings.",
          "[Privacy policy](https://terax.app/privacy) and [data page](https://terax.app/docs/reference/data) — data flow and storage.",
          "[Security page](https://terax.app/security) — approvals and trust notes.",
          "[Release 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2) — version, date and assets."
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
    },
    "originalSource": "https://github.com/crynta/terax-ai",
    "nugget": {
      "angle": "Claude Code and Codex hand each other work",
      "fact": "The README says Claude Code and Codex start each other as real sessions, hand over work and report back (not on native Windows yet).",
      "sourceUrl": "https://github.com/crynta/terax-ai",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/terax-review-hero-de.webp",
    "title": "Terax Review: Claude Code und Codex in einem Terminal",
    "seoTitle": "Terax Review: Claude Code und Codex in einem Terminal",
    "intro": "Terax ist ein kostenloses Open-Source-Terminal für den Desktop, um mit mehreren Coding-Agenten gleichzeitig zu arbeiten. Claude Code und Codex laufen darin unverändert, und ein eingebauter Assistent nutzt eigene API-Schlüssel oder lokale Modelle über LM Studio, MLX oder Ollama.",
    "metaDescription": "Terax Review: kostenloses Apache-2.0-Terminal, in dem Claude Code und Codex sich Aufgaben übergeben, mit Review, Editor und lokalen Modellen.",
    "twitterDescription": "Terax: Open-Source-Terminal für mehrere Coding-Agenten gleichzeitig, mit Review direkt daneben.",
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
    "leadAnswerBlock": "**In Terax können Claude Code und Codex sich gegenseitig als echte Sitzungen starten, Arbeit übergeben und zurückmelden, so die [README](https://github.com/crynta/terax-ai).** Ihre Änderungen prüfen Sie direkt neben dem Terminal. Die App ist unter Apache-2.0 kostenlos für macOS, Windows und Linux.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich Terax?",
        "answer": "Ein Fenster für mehrere Coding-Agenten: Claude Code und Codex übergeben sich Aufgaben, und Sie prüfen jede Änderung neben dem Terminal. Der eigene Assistent läuft auch mit LM Studio, MLX oder Ollama.",
        "bullets": [
          "Apache-2.0, kostenlos, laut Entwickler ohne Konto und ohne Telemetrie.",
          "Installationsdateien für macOS, Windows und Linux.",
          "Jeder Kommandozeilen-Agent läuft darin; Claude Code und Codex werden vollständig verfolgt."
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
        "label": "Terax einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "KI und lokale Modelle",
        "anchor": "ai-and-local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "Terax ist ein Open-Source-Desktop-Terminal, um Coding-Agenten auszuführen, ihre Änderungen zu prüfen und Code in einem Fenster zu bearbeiten."
          },
          {
            "type": "plain-terms",
            "text": "Sie nutzen es wie ein Terminal mit Extras; das KI-Panel spricht nur mit einem Modell, wenn Sie eines verbinden."
          }
        ],
        "items": [
          "Claude Code und Codex können sich unter macOS und Linux gegenseitig starten und Arbeit übergeben.",
          "Der eingebaute Assistent Ask Terax nutzt Ihren Schlüssel oder ein lokales Modell über LM Studio, MLX oder Ollama.",
          "Laut Entwickler gibt es kein Konto und keine Telemetrie; siehe Datenschutz und Grenzen.",
          "Version 1.0.2 erschien am 29. Dezember 2026; der letzte Commit im Repository ist vom 30. Dezember 2026.",
          "Die App belegt laut README etwa 25 MB und basiert auf Tauri und Rust."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Terax nicht selbst ausprobiert. Diese Rezension stützt sich auf Dokumentation, Repository und Releases des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Terax herunterladen",
        "content": [
          "**Laden Sie die Installationsdatei für Ihr System von GitHub Releases und starten Sie sie; das Terminal funktioniert ohne Anmeldung.** Einen Anbieter verbinden Sie später unter Settings > Models and keys."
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
            "Link": "[Terax 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2)"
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
        "note": "Release 1.0.2 enthält DMG-Dateien für Macs mit Apple Silicon und Intel, Windows-Setup und MSI sowie AppImage, DEB und RPM für Linux (x86_64 und arm64). Die Dokumentation nennt außerdem ein Arch-Paket (AUR) und ein Nix-Flake."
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
            "Terax": "1.0.2"
          },
          {
            "Merkmal": "Letztes Update",
            "Terax": "30. Dezember 2026"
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
            "Terax": "Kostenlos und quelloffen (Apache-2.0)"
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
          "**Terax legt Terminal, Editor, Dateimanager, Git-Werkzeuge und Webvorschau um Ihre Coding-Agenten.** Alle Sitzungen von Claude Code und Codex erscheinen in einer durchsuchbaren Liste nach Projekt.",
          "Änderungen lassen sich pro Runde, uncommitted oder für den ganzen Branch prüfen; Sie können eine Zeile kommentieren, an den Agenten senden oder vor eine Runde zurückgehen.",
          "Das Git-Panel verwaltet Branches, Worktrees und Pull Requests über Ihre eigene `gh`-Anmeldung."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Terax einrichten",
        "content": [
          "**Die Schritte folgen der offiziellen Dokumentation.**"
        ],
        "numberedItems": [
          "Laden Sie die Datei für Ihr System und installieren Sie sie; unter macOS ziehen Sie Terax in die Programme.",
          "Starten Sie Terax; es öffnet ein Terminal mit Ihrer Login-Shell, unter Windows PowerShell.",
          "Richten Sie unter Settings > Agents Claude Code oder Codex ein; der Bildschirm zeigt jede Zeile, die geändert wird.",
          "Für den Assistenten öffnen Sie Settings > Models and keys und fügen einen Anbieter hinzu.",
          "Für ein lokales Modell tragen Sie Serveradresse und Modell-ID ein, etwa Ollama unter `http://localhost:11434/v1`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**macOS:** ab Version 13, Apple Silicon oder Intel.",
          "**Windows:** x64; das Setup lädt WebView2 nach, falls es fehlt.",
          "**Linux:** x86_64 oder arm64; das AppImage braucht FUSE.",
          "**Lokale Modelle:** Der Speicherbedarf hängt vom Modell auf Ihrem LM-Studio-, MLX- oder Ollama-Server ab."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "KI-Panel und lokale Modelle",
        "content": [
          "**Der eingebaute Assistent Ask Terax läuft mit eigenen Schlüsseln oder lokalen Modellen.** Einen Anbieter fügen Sie unter Settings > Models and keys hinzu. Claude Code und Codex nutzen ihre eigene Anmeldung.",
          "Für lokale Inferenz nennt die Dokumentation LM Studio (`http://localhost:1234/v1`), MLX (`http://127.0.0.1:8080/v1`) und Ollama (`http://localhost:11434/v1`) sowie jeden OpenAI-kompatiblen Server."
        ],
        "columns": [
          "Bereich",
          "Laut README"
        ],
        "rows": [
          {
            "Bereich": "Cloud-Anbieter",
            "Laut README": "OpenAI, Anthropic, Google, xAI, Cerebras, Groq, DeepSeek, Mistral, OpenRouter"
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
            "Laut README": "Claude Code und Codex starten sich gegenseitig und berichten zurück"
          },
          {
            "Bereich": "Gedächtnis",
            "Laut README": "Projektnotizen in einer TERAX.md-Datei"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Aufgabe übergeben.** Lassen Sie einen Agenten den anderen starten, öffnen Sie diese Sitzung und übernehmen Sie bei Bedarf.",
          "**Vor dem Behalten prüfen.** Sehen Sie, was sich seit dem letzten Blick geändert hat, und machen Sie Teile rückgängig.",
          "**Zum Projekt fragen.** Cmd+I (Ctrl+Shift+I unter Windows und Linux) öffnet Ask Terax."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Übergabe unter Windows erwarten.** Unter nativem Windows können Agenten sich noch nicht gegenseitig starten.",
          "**AppImage startet nicht.** Installieren Sie FUSE oder nutzen Sie `--appimage-extract-and-run`.",
          "**Darstellungsfehler unter Wayland.** Die Dokumentation rät zu `WEBKIT_DISABLE_DMABUF_RENDERER=1` oder zum DEB- bzw. RPM-Paket."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Entwickler hat Terax kein Konto und keine Telemetrie; was Ihren Rechner verlässt, hängt von den genutzten Funktionen ab.**"
        ],
        "items": [
          "Ask Terax, Code-Vervollständigung und Spracheingabe senden direkt an den gewählten Anbieter; mit lokalem Modell verlässt laut Entwickler für den Assistenten nichts den Rechner.",
          "Claude Code, Codex und andere Agenten sprechen mit ihren eigenen Diensten zu deren Bedingungen.",
          "Von sich aus kontaktiert Terax GitHub: eine Update-Prüfung beim Start, die sich laut [Datenseite](https://terax.app/docs/reference/data) nicht abschalten lässt, und Repository-Abfragen, wenn Sie `gh` nutzen.",
          "API-Schlüssel liegen unter macOS und Windows im Schlüsselbund des Systems, unter Linux in einer nur für Ihr Konto lesbaren Datei.",
          "Ask Terax braucht Ihre Freigabe, bevor es Dateien ändert oder Befehle ausführt; ein freigegebener Befehl läuft nicht in einer Sandbox. Verbinden Sie lokale Modell-Endpunkte nur mit Servern, denen Sie vertrauen.",
          "Text, der wie ein Schlüssel oder Token aussieht, ersetzt Terax vor dem Senden von Terminalausgaben, laut Entwickler kann die Mustererkennung aber etwas übersehen."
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
            "Sinnvoll, wenn": "Sie wollen mehrere Coding-Agenten, Review und Editor in einer App, mit lokalen Modellen für den Assistenten",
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
            "a": "Ja. Website und README nennen es kostenlos und quelloffen unter Apache-2.0. Ein verbundener Cloud-Anbieter rechnet separat ab."
          },
          {
            "q": "Funktioniert es ohne das KI-Panel?",
            "a": "Ja, laut Entwickler: Terminal, Editor, Dateimanager und Git-Werkzeuge lassen sich nutzen, während die KI-Seite ignoriert wird."
          },
          {
            "q": "Welche Linux-Pakete gibt es?",
            "a": "Release 1.0.2 enthält AppImage, DEB und RPM für x86_64 und arm64. Die Dokumentation nennt auch das Arch-Paket terax-bin und ein Nix-Flake und sagt, dass das AppImage FUSE braucht."
          },
          {
            "q": "Läuft es komplett offline?",
            "a": "Der Assistent kann mit einem lokalen Modell laufen. Die Update-Prüfung beim Start kontaktiert dennoch GitHub, und Cloud-Agenten brauchen eine Verbindung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Terax passt zu Entwicklern, die Claude Code oder Codex nutzen, Aufgaben zwischen beiden weitergeben und jede Änderung an einem Ort prüfen wollen.",
          "Zu beachten: Die Übergabe zwischen Agenten geht unter nativem Windows noch nicht, lokale Modelle brauchen einen eigenen Server wie LM Studio oder Ollama, und Version 1.0 ist neu."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, Lizenz und Installationsoptionen.",
          "[Terax-Website](https://terax.app/) — Produktüberblick und Downloads.",
          "[Dokumentation](https://terax.app/docs) — Arbeitsbereich, KI-Anbieter und Einstellungen.",
          "[Datenschutzerklärung](https://terax.app/privacy) und [Datenseite](https://terax.app/docs/reference/data) — Datenfluss und Speicherorte.",
          "[Sicherheitsseite](https://terax.app/security) — Freigaben und Vertrauenshinweise.",
          "[Release 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2) — Version, Datum und Dateien."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Aider Review](/de/power-local-llm/aider-review) — ein Terminal-Coding-Agent.",
          "[OpenCode Review](/de/power-local-llm/opencode-review) — ein Terminal-Coding-Agent mit vielen Anbietern.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/terax-review-hero-es.webp",
    "title": "Reseña de Terax: Claude Code y Codex en una sola terminal",
    "seoTitle": "Reseña de Terax: Claude Code y Codex en una sola terminal",
    "intro": "Terax es una terminal de escritorio gratuita y de código abierto para trabajar con varios agentes de código a la vez. Claude Code y Codex funcionan en ella tal cual, y un asistente integrado puede usar tus claves de API o modelos locales con LM Studio, MLX u Ollama.",
    "metaDescription": "Reseña de Terax: terminal gratis Apache-2.0 donde Claude Code y Codex se pasan trabajo, con revisión de código, editor Git y modelos locales.",
    "twitterDescription": "Terax: terminal de código abierto para usar varios agentes de código a la vez, con la revisión al lado.",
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
    "leadAnswerBlock": "**En Terax, Claude Code y Codex pueden iniciarse entre sí como sesiones reales, pasarse trabajo e informar, según el [README](https://github.com/crynta/terax-ai).** Sus cambios se revisan junto a la terminal. La app es gratis bajo Apache-2.0 para macOS, Windows y Linux.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena probar Terax?",
        "answer": "Una ventana para varios agentes: Claude Code y Codex se pasan tareas y revisas cada cambio junto a la terminal. Su asistente puede funcionar con LM Studio, MLX u Ollama.",
        "bullets": [
          "Apache-2.0, gratis, sin cuenta ni telemetría según el desarrollador.",
          "Instaladores para macOS, Windows y Linux.",
          "Cualquier agente de línea de comandos funciona; Claude Code y Codex tienen seguimiento completo."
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
        "label": "Cómo configurar Terax",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "IA y modelos locales",
        "anchor": "ai-and-local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "Terax es una terminal de escritorio de código abierto para ejecutar agentes de código, revisar sus cambios y editar en una sola ventana."
          },
          {
            "type": "plain-terms",
            "text": "La usas como una terminal con extras; el panel de IA solo habla con un modelo si conectas uno."
          }
        ],
        "items": [
          "En macOS y Linux, Claude Code y Codex pueden iniciarse el uno al otro y pasarse trabajo.",
          "Ask Terax, el asistente integrado, usa tu clave o un modelo local con LM Studio, MLX u Ollama.",
          "El desarrollador afirma que no hay cuenta ni telemetría; consulta Privacidad y límites.",
          "La versión 1.0.2 salió el 29 de diciembre de 2026; el último commit es del 30 de diciembre de 2026.",
          "La app ocupa unos 25 MB y está hecha con Tauri y Rust, según el README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Terax de forma práctica. Esta reseña se basa en la documentación, el repositorio y las versiones publicadas del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Terax",
        "content": [
          "**Descarga el instalador de tu sistema desde GitHub Releases y ejecútalo; la terminal funciona sin iniciar sesión.** El proveedor se conecta después en Settings > Models and keys."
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
            "Enlace": "[Terax 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2)"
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
        "note": "La versión 1.0.2 incluye DMG para Mac con Apple Silicon e Intel, instalador y MSI de Windows, y AppImage, DEB y RPM de Linux (x86_64 y arm64). La documentación cita además un paquete de Arch (AUR) y un flake de Nix."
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
            "Terax": "1.0.2"
          },
          {
            "Atributo": "Última actualización",
            "Terax": "30 de diciembre de 2026"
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
            "Terax": "Gratis y de código abierto (Apache-2.0)"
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
          "**Terax rodea a tus agentes con terminal, editor, explorador de archivos, herramientas de Git y vista previa web.** Todas las sesiones de Claude Code y Codex aparecen en una lista por proyecto, con búsqueda.",
          "Puedes revisar los cambios por turno, sin confirmar o de toda la rama; comentar una línea, enviarla al agente o volver a antes de un turno.",
          "El panel de Git gestiona ramas, worktrees y pull requests con tu propia sesión de `gh`."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Terax",
        "content": [
          "**Los pasos siguen la documentación oficial.**"
        ],
        "numberedItems": [
          "Descarga el archivo de tu sistema e instálalo; en macOS arrastra Terax a Aplicaciones.",
          "Abre Terax; muestra una terminal con tu shell de inicio, o PowerShell en Windows.",
          "En Settings > Agents configura Claude Code o Codex; la pantalla muestra cada línea que cambiará.",
          "Para el asistente, abre Settings > Models and keys y añade un proveedor.",
          "Para un modelo local, indica la dirección del servidor y el ID del modelo, por ejemplo Ollama en `http://localhost:11434/v1`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**macOS:** 13 o posterior, Apple Silicon o Intel.",
          "**Windows:** x64; el instalador descarga WebView2 si falta.",
          "**Linux:** x86_64 o arm64; el AppImage necesita FUSE.",
          "**Modelos locales:** la memoria depende del modelo que ejecute tu servidor LM Studio, MLX u Ollama."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "Panel de IA y modelos locales",
        "content": [
          "**El asistente integrado, Ask Terax, usa tus claves o modelos locales.** El proveedor se añade en Settings > Models and keys. Claude Code y Codex usan su propio inicio de sesión.",
          "Para inferencia local la documentación cita LM Studio (`http://localhost:1234/v1`), MLX (`http://127.0.0.1:8080/v1`) y Ollama (`http://localhost:11434/v1`), además de cualquier servidor compatible con OpenAI."
        ],
        "columns": [
          "Área",
          "Qué indica el README"
        ],
        "rows": [
          {
            "Área": "Proveedores en la nube",
            "Qué indica el README": "OpenAI, Anthropic, Google, xAI, Cerebras, Groq, DeepSeek, Mistral, OpenRouter"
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
            "Qué indica el README": "Claude Code y Codex se inician entre sí e informan"
          },
          {
            "Área": "Memoria",
            "Qué indica el README": "Notas del proyecto en un archivo TERAX.md"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Delegar una tarea.** Pide a un agente que inicie al otro, abre esa sesión y toma el control si hace falta.",
          "**Revisar antes de conservar.** Mira qué cambió desde la última vez y deshaz una parte.",
          "**Preguntar por tu proyecto.** Cmd+I (Ctrl+Shift+I en Windows y Linux) abre Ask Terax."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Esperar el relevo en Windows.** En Windows nativo los agentes aún no pueden iniciarse entre sí.",
          "**El AppImage no arranca.** Instala FUSE o usa `--appimage-extract-and-run`.",
          "**Fallos gráficos en Wayland.** La documentación sugiere `WEBKIT_DISABLE_DMABUF_RENDERER=1` o el paquete DEB o RPM."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El desarrollador afirma que Terax no tiene cuenta ni telemetría; lo que sale de tu equipo depende de las funciones que uses.**"
        ],
        "items": [
          "Ask Terax, el autocompletado y la voz envían las peticiones al proveedor elegido; con un modelo local, según el desarrollador, el asistente no saca nada de tu equipo.",
          "Claude Code, Codex y otros agentes hablan con sus propios servicios según sus condiciones.",
          "Por sí sola, Terax contacta con GitHub: comprueba actualizaciones al arrancar, algo que según la [página de datos](https://terax.app/docs/reference/data) no se puede desactivar, y consulta repositorios si usas `gh`.",
          "Las claves de API se guardan en el llavero del sistema en macOS y Windows y en un archivo que solo tu usuario puede leer en Linux.",
          "Ask Terax necesita tu aprobación para cambiar archivos o ejecutar comandos; un comando aprobado no corre en un entorno aislado. Conecta modelos locales solo a servidores de confianza.",
          "Terax sustituye el texto que parece una clave o token antes de enviar salida de la terminal, pero el desarrollador advierte que el patrón puede fallar."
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
            "Elígela si": "Quieres varios agentes, revisión y editor en una app, con modelos locales para el asistente",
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
            "a": "Sí. La web y el README la presentan como gratuita y de código abierto bajo Apache-2.0. Los proveedores en la nube cobran aparte."
          },
          {
            "q": "¿Funciona sin el panel de IA?",
            "a": "Sí, según el desarrollador: la terminal, el editor, el explorador de archivos y las herramientas de Git se pueden usar ignorando la parte de IA."
          },
          {
            "q": "¿Qué paquetes hay para Linux?",
            "a": "La versión 1.0.2 incluye AppImage, DEB y RPM para x86_64 y arm64. La documentación cita también el paquete terax-bin de Arch y un flake de Nix, y dice que el AppImage necesita FUSE."
          },
          {
            "q": "¿Puede funcionar sin conexión?",
            "a": "El asistente puede funcionar con un modelo local. La comprobación de actualizaciones al arrancar sigue contactando con GitHub y los agentes en la nube necesitan conexión."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Terax encaja con desarrolladores que usan Claude Code o Codex y quieren repartir trabajo entre ambos y revisar cada cambio en un mismo sitio.",
          "Ten presente: el relevo entre agentes aún no funciona en Windows nativo, los modelos locales necesitan un servidor aparte como LM Studio u Ollama y la versión 1.0 es reciente."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, licencia y opciones de instalación.",
          "[Sitio de Terax](https://terax.app/) — resumen del producto y descargas.",
          "[Documentación](https://terax.app/docs) — espacio de trabajo, proveedores de IA y ajustes.",
          "[Política de privacidad](https://terax.app/privacy) y [página de datos](https://terax.app/docs/reference/data) — flujo y almacenamiento de datos.",
          "[Página de seguridad](https://terax.app/security) — aprobaciones y notas de confianza.",
          "[Release 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2) — versión, fecha y archivos."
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/terax-review-hero-fr.webp",
    "title": "Avis Terax : Claude Code et Codex dans un seul terminal",
    "seoTitle": "Avis Terax : Claude Code et Codex dans un seul terminal",
    "intro": "Terax est un terminal de bureau gratuit et open source pour travailler avec plusieurs agents de code à la fois. Claude Code et Codex y tournent tels quels, et un assistant intégré peut utiliser vos clés d’API ou des modèles locaux via LM Studio, MLX ou Ollama.",
    "metaDescription": "Avis Terax : terminal gratuit Apache-2.0 où Claude Code et Codex se passent le travail, avec revue de code, éditeur Git et des modèles locaux.",
    "twitterDescription": "Terax : terminal open source pour plusieurs agents de code à la fois, avec la revue juste à côté.",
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
    "leadAnswerBlock": "**Dans Terax, Claude Code et Codex peuvent se lancer l’un l’autre comme de vraies sessions, se transmettre du travail et rendre compte, selon le [README](https://github.com/crynta/terax-ai).** Leurs changements se relisent à côté du terminal. L’appli est gratuite sous Apache-2.0 pour macOS, Windows et Linux.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Terax ?",
        "answer": "Une fenêtre pour plusieurs agents : Claude Code et Codex se passent des tâches et vous relisez chaque changement à côté du terminal. Son assistant peut tourner sur LM Studio, MLX ou Ollama.",
        "bullets": [
          "Apache-2.0, gratuit, sans compte ni télémétrie selon le développeur.",
          "Installateurs pour macOS, Windows et Linux.",
          "Tout agent en ligne de commande y fonctionne ; Claude Code et Codex sont entièrement suivis."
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
        "label": "Installer et configurer Terax",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "IA et modèles locaux",
        "anchor": "ai-and-local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "Terax est un terminal de bureau open source pour lancer des agents de code, relire leurs changements et éditer dans une seule fenêtre."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’utilisez comme un terminal avec des extras ; le panneau d’IA ne parle à un modèle que si vous en connectez un."
          }
        ],
        "items": [
          "Sous macOS et Linux, Claude Code et Codex peuvent se lancer l’un l’autre et se passer du travail.",
          "Ask Terax, l’assistant intégré, utilise votre clé ou un modèle local via LM Studio, MLX ou Ollama.",
          "Le développeur indique qu’il n’y a ni compte ni télémétrie ; voir Confidentialité et limites.",
          "La version 1.0.2 est sortie le 29 décembre 2026 ; le dernier commit date du 30 décembre 2026.",
          "L’appli pèse environ 25 Mo et repose sur Tauri et Rust, selon le README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas essayé Terax en pratique. Cet avis repose sur la documentation, le dépôt et les versions publiées par le projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Terax",
        "content": [
          "**Téléchargez l’installateur de votre système depuis GitHub Releases et lancez-le ; le terminal fonctionne sans connexion à un compte.** Le fournisseur se configure ensuite dans Settings > Models and keys."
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
            "Lien": "[Terax 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2)"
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
        "note": "La version 1.0.2 fournit des DMG pour Mac Apple Silicon et Intel, un installateur et un MSI Windows, ainsi qu’AppImage, DEB et RPM pour Linux (x86_64 et arm64). La documentation cite aussi un paquet Arch (AUR) et un flake Nix."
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
            "Terax": "1.0.2"
          },
          {
            "Critère": "Dernière mise à jour",
            "Terax": "30 décembre 2026"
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
            "Terax": "Gratuit et open source (Apache-2.0)"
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
          "**Terax entoure vos agents d’un terminal, d’un éditeur, d’un explorateur de fichiers, d’outils Git et d’un aperçu web.** Toutes les sessions Claude Code et Codex figurent dans une liste par projet, avec recherche.",
          "Les changements se relisent par tour, non validés ou sur toute la branche ; vous pouvez commenter une ligne, l’envoyer à l’agent ou revenir avant un tour.",
          "Le panneau Git gère branches, worktrees et pull requests via votre propre connexion `gh`."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer Terax",
        "content": [
          "**Les étapes suivent la documentation officielle.**"
        ],
        "numberedItems": [
          "Téléchargez le fichier de votre système et installez-le ; sous macOS, glissez Terax dans Applications.",
          "Lancez Terax ; il ouvre un terminal avec votre shell de connexion, ou PowerShell sous Windows.",
          "Dans Settings > Agents, configurez Claude Code ou Codex ; l’écran montre chaque ligne qui sera modifiée.",
          "Pour l’assistant, ouvrez Settings > Models and keys et ajoutez un fournisseur.",
          "Pour un modèle local, saisissez l’adresse du serveur et l’identifiant du modèle, par exemple Ollama sur `http://localhost:11434/v1`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**macOS :** 13 ou plus récent, Apple Silicon ou Intel.",
          "**Windows :** x64 ; l’installateur télécharge WebView2 s’il manque.",
          "**Linux :** x86_64 ou arm64 ; l’AppImage nécessite FUSE.",
          "**Modèles locaux :** la mémoire dépend du modèle exécuté par votre serveur LM Studio, MLX ou Ollama."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "Panneau d’IA et modèles locaux",
        "content": [
          "**L’assistant intégré, Ask Terax, fonctionne avec vos clés ou des modèles locaux.** On ajoute un fournisseur dans Settings > Models and keys. Claude Code et Codex utilisent leur propre connexion.",
          "Pour l’inférence locale, la documentation cite LM Studio (`http://localhost:1234/v1`), MLX (`http://127.0.0.1:8080/v1`) et Ollama (`http://localhost:11434/v1`), ainsi que tout serveur compatible OpenAI."
        ],
        "columns": [
          "Domaine",
          "Ce que liste le README"
        ],
        "rows": [
          {
            "Domaine": "Fournisseurs cloud",
            "Ce que liste le README": "OpenAI, Anthropic, Google, xAI, Cerebras, Groq, DeepSeek, Mistral, OpenRouter"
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
            "Ce que liste le README": "Claude Code et Codex se lancent l’un l’autre et rendent compte"
          },
          {
            "Domaine": "Mémoire",
            "Ce que liste le README": "Notes de projet dans un fichier TERAX.md"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Déléguer une tâche.** Demandez à un agent de lancer l’autre, ouvrez cette session et reprenez la main au besoin.",
          "**Relire avant de garder.** Voyez ce qui a changé depuis votre dernier passage et annulez un morceau.",
          "**Interroger votre projet.** Cmd+I (Ctrl+Shift+I sous Windows et Linux) ouvre Ask Terax."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Attendre le relais sous Windows.** Sous Windows natif, les agents ne peuvent pas encore se lancer l’un l’autre.",
          "**L’AppImage ne démarre pas.** Installez FUSE ou utilisez `--appimage-extract-and-run`.",
          "**Défauts d’affichage sous Wayland.** La documentation conseille `WEBKIT_DISABLE_DMABUF_RENDERER=1` ou le paquet DEB ou RPM."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le développeur, Terax n’a ni compte ni télémétrie ; ce qui quitte votre ordinateur dépend des fonctions utilisées.**"
        ],
        "items": [
          "Ask Terax, la complétion et la voix envoient les requêtes au fournisseur choisi ; avec un modèle local, selon le développeur, l’assistant ne fait rien sortir de votre machine.",
          "Claude Code, Codex et les autres agents parlent à leurs propres services, à leurs conditions.",
          "De lui-même, Terax contacte GitHub : une vérification des mises à jour au démarrage, que la [page des données](https://terax.app/docs/reference/data) dit impossible à désactiver, et des requêtes sur le dépôt si vous utilisez `gh`.",
          "Les clés d’API sont dans le trousseau du système sous macOS et Windows et dans un fichier lisible par vous seul sous Linux.",
          "Ask Terax demande votre accord avant de modifier des fichiers ou d’exécuter des commandes ; une commande approuvée n’est pas isolée. Ne connectez des modèles locaux qu’à des serveurs de confiance.",
          "Terax remplace le texte ressemblant à une clé ou un jeton avant d’envoyer la sortie du terminal, mais le développeur prévient que des cas peuvent échapper."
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
            "À choisir si": "Vous voulez plusieurs agents, la revue et un éditeur dans une appli, avec des modèles locaux pour l’assistant",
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
            "a": "Oui. Le site et le README le présentent comme gratuit et open source sous Apache-2.0. Un fournisseur cloud connecté facture de son côté."
          },
          {
            "q": "Fonctionne-t-il sans le panneau d’IA ?",
            "a": "Oui, selon le développeur : le terminal, l’éditeur, l’explorateur de fichiers et les outils Git s’utilisent en ignorant la partie IA."
          },
          {
            "q": "Quels paquets existent pour Linux ?",
            "a": "La version 1.0.2 fournit AppImage, DEB et RPM pour x86_64 et arm64. La documentation cite aussi le paquet Arch terax-bin et un flake Nix, et précise que l’AppImage nécessite FUSE."
          },
          {
            "q": "Peut-il fonctionner entièrement hors ligne ?",
            "a": "L’assistant peut tourner sur un modèle local. La vérification des mises à jour au démarrage contacte tout de même GitHub, et les agents cloud ont besoin d’une connexion."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Terax convient aux développeurs qui utilisent Claude Code ou Codex et veulent répartir le travail entre eux et relire chaque changement au même endroit.",
          "À garder en tête : le relais entre agents ne marche pas encore sous Windows natif, les modèles locaux demandent un serveur séparé comme LM Studio ou Ollama, et la version 1.0 est récente."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, licence et options d’installation.",
          "[Site de Terax](https://terax.app/) — présentation du produit et téléchargements.",
          "[Documentation](https://terax.app/docs) — espace de travail, fournisseurs d’IA et réglages.",
          "[Politique de confidentialité](https://terax.app/privacy) et [page des données](https://terax.app/docs/reference/data) — flux et stockage des données.",
          "[Page de sécurité](https://terax.app/security) — accords et notes de confiance.",
          "[Release 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2) — version, date et fichiers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Aider Review](/fr/power-local-llm/aider-review) — un agent de code pour terminal.",
          "[OpenCode Review](/fr/power-local-llm/opencode-review) — un agent de code pour terminal avec de nombreux fournisseurs.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/terax-review-hero-ja.webp",
    "title": "Teraxレビュー：AIエージェントを1つの端末で",
    "seoTitle": "Teraxレビュー：AIエージェントを1つの端末で",
    "intro": "Teraxは、複数のコーディングエージェントを同時に使うための無料のオープンソース・デスクトップターミナルです。Claude CodeとCodexはそのまま動き、内蔵アシスタントは自分のAPIキーやLM Studio・MLX・Ollamaのローカルモデルを使えます。",
    "metaDescription": "Teraxレビュー：Claude CodeとCodexが仕事を引き継げる無料のApache-2.0ターミナル。コードレビュー、エディタ、ローカルモデル対応の補助機能も。",
    "twitterDescription": "Terax：複数のコーディングエージェントを同時に使い、横でレビューできるオープンソースのターミナル。",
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
    "leadAnswerBlock": "**Teraxでは、Claude CodeとCodexが互いを実際のセッションとして起動し、作業を引き継いで報告できます（[README](https://github.com/crynta/terax-ai)による）。** 変更はターミナルの横で確認できます。Apache-2.0で無料、macOS・Windows・Linuxに対応します。",
    "quickAnswerTop": {
      "ja": {
        "question": "Teraxを試す理由は？",
        "answer": "複数のエージェントを1画面で扱えることです。Claude CodeとCodexが作業を引き継ぎ、変更はターミナルの横で確認できます。内蔵アシスタントはLM Studio、MLX、Ollamaでも動きます。",
        "bullets": [
          "Apache-2.0で無料。開発者によるとアカウントもテレメトリもありません。",
          "macOS・Windows・Linux向けインストーラーあり。",
          "どのコマンドライン型エージェントも動き、Claude CodeとCodexは完全に追跡されます。"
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
        "label": "Teraxのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "AIとローカルモデル",
        "anchor": "ai-and-local-models"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "Teraxは、コーディングエージェントの実行、変更の確認、コード編集を1画面で行えるオープンソースのデスクトップターミナルです。"
          },
          {
            "type": "plain-terms",
            "text": "普段は機能の多いターミナルとして使え、AIパネルはモデルを接続したときだけモデルと通信します。"
          }
        ],
        "items": [
          "macOSとLinuxでは、Claude CodeとCodexが互いを起動して作業を引き継げます。",
          "内蔵アシスタントのAsk Teraxは、自分のキーかLM Studio・MLX・Ollamaのローカルモデルを使います。",
          "開発者はアカウントもテレメトリもないとしています。「プライバシーと制限」を参照してください。",
          "バージョン1.0.2は2026年12月29日公開。最終コミットは2026年12月30日です。",
          "READMEによるとアプリ容量は約25 MBで、TauriとRust製です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはTeraxを実機で検証していません。本レビューは公式ドキュメント、リポジトリ、リリース情報に基づいています。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Teraxの入手方法",
        "content": [
          "**GitHub ReleasesからOSに合うインストーラーを入手して実行します。サインインなしでターミナルが使えます。** プロバイダーは後からSettings > Models and keysで接続します。"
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
            "リンク": "[Terax 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2)"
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
        "note": "1.0.2にはApple SiliconとIntel向けのDMG、WindowsのセットアップとMSI、Linux（x86_64とarm64）のAppImage・DEB・RPMがあります。ドキュメントにはArch（AUR）パッケージとNix flakeも載っています。"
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
            "Terax": "1.0.2"
          },
          {
            "項目": "最終更新",
            "Terax": "2026年12月30日"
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
            "Terax": "無料のオープンソース（Apache-2.0）"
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
          "**Teraxはエージェントの周りにターミナル、エディタ、ファイル一覧、Gitツール、Webプレビューを備えます。** Claude CodeとCodexの全セッションがプロジェクト別の一覧に並び、検索できます。",
          "変更はターンごと、未コミット分、ブランチ全体で確認できます。行にコメントしてエージェントへ送ったり、ターン前に戻したりできます。",
          "Gitパネルは自分の`gh`ログインでブランチ、ワークツリー、プルリクエストを扱います。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Teraxのセットアップ手順",
        "content": [
          "**手順は公式ドキュメントに沿っています。**"
        ],
        "numberedItems": [
          "OSに合うファイルを入手してインストールします。macOSはアプリケーションへドラッグします。",
          "起動するとログインシェル（WindowsではPowerShell）のターミナルが開きます。",
          "Settings > AgentsでClaude CodeかCodexを設定します。変更される行がすべて表示されます。",
          "アシスタントはSettings > Models and keysでプロバイダーを追加します。",
          "ローカルモデルはサーバーのアドレスとモデルIDを入力します（例：Ollamaは`http://localhost:11434/v1`）。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**macOS：** 13以降、Apple SiliconまたはIntel。",
          "**Windows：** x64。WebView2がない場合はインストーラーが取得します。",
          "**Linux：** x86_64またはarm64。AppImageにはFUSEが必要です。",
          "**ローカルモデル：** 必要メモリはLM Studio・MLX・Ollamaで動かすモデル次第です。"
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "AIパネルとローカルモデル",
        "content": [
          "**内蔵アシスタントのAsk Teraxは自分のキーかローカルモデルで動きます。** Settings > Models and keysでプロバイダーを追加します。Claude CodeとCodexはそれぞれのサインインを使います。",
          "ローカル推論についてドキュメントはLM Studio（`http://localhost:1234/v1`）、MLX（`http://127.0.0.1:8080/v1`）、Ollama（`http://localhost:11434/v1`）とOpenAI互換サーバーを挙げています。"
        ],
        "columns": [
          "項目",
          "READMEの記載"
        ],
        "rows": [
          {
            "項目": "クラウド事業者",
            "READMEの記載": "OpenAI, Anthropic, Google, xAI, Cerebras, Groq, DeepSeek, Mistral, OpenRouter"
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
            "READMEの記載": "Claude CodeとCodexが互いを起動して報告"
          },
          {
            "項目": "メモリ",
            "READMEの記載": "TERAX.mdにプロジェクトの記録"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**作業を任せる。** 一方のエージェントにもう一方を起動させ、必要ならそのセッションを引き取ります。",
          "**採用前に確認。** 前回から変わった箇所を見て、一部を取り消します。",
          "**プロジェクトに質問。** Cmd+I（WindowsとLinuxはCtrl+Shift+I）でAsk Teraxを開きます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Windowsで引き継ぎを期待する。** ネイティブWindowsではエージェント同士の起動は未対応です。",
          "**AppImageが起動しない。** FUSEを入れるか`--appimage-extract-and-run`で実行します。",
          "**Waylandで表示が崩れる。** ドキュメントは`WEBKIT_DISABLE_DMABUF_RENDERER=1`かDEB・RPMを勧めています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**開発者によるとTeraxにはアカウントもテレメトリもありません。外部へ出る内容は使う機能次第です。**"
        ],
        "items": [
          "Ask Terax、コード補完、音声入力は選んだプロバイダーへ直接送ります。開発者によると、ローカルモデルならアシスタント分は手元から出ません。",
          "Claude CodeやCodexなどのエージェントは、それぞれの規約のもとで自社サービスと通信します。",
          "Terax自体はGitHubに接続します。起動時の更新確認は[データのページ](https://terax.app/docs/reference/data)によると無効化できず、`gh`を使う場合はリポジトリ照会も行います。",
          "APIキーはmacOSとWindowsではOSのキーチェーン、Linuxでは本人だけが読めるファイルに保存されます。",
          "Ask Teraxはファイル変更やコマンド実行の前に承認を求めます。承認したコマンドはサンドボックス化されません。ローカルモデルの接続先は信頼できるサーバーに限ってください。",
          "端末出力の送信前に鍵やトークンらしき文字列は置き換えられますが、開発者は見落としがあり得るとしています。"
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
            "向いている場合": "複数エージェント、レビュー、エディタを1つにまとめ、アシスタントはローカルモデルを使いたい",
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
            "a": "はい。公式サイトとREADMEはApache-2.0の無料オープンソースとしています。接続したクラウド事業者の料金は別です。"
          },
          {
            "q": "AIパネルなしでも使えますか。",
            "a": "開発者によれば使えます。AI側を使わなくても、ターミナル、エディター、ファイルエクスプローラー、Gitツールを利用できます。"
          },
          {
            "q": "Linux用のパッケージは何がありますか。",
            "a": "1.0.2にはx86_64とarm64向けのAppImage・DEB・RPMがあります。Archのterax-binとNix flakeもあり、AppImageにはFUSEが必要とされています。"
          },
          {
            "q": "完全オフラインで使えますか。",
            "a": "アシスタントはローカルモデルで動かせます。ただし起動時の更新確認はGitHubに接続し、クラウドのエージェントには通信が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "TeraxはClaude CodeやCodexを使い、両者で作業を分けて変更を1か所で確認したい開発者に向いています。",
          "留意点：ネイティブWindowsではエージェント間の引き継ぎが未対応で、ローカルモデルにはLM StudioやOllamaなどの別サーバーが必要です。1.0系は登場したばかりです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README、ライセンス、導入方法。",
          "[Terax公式サイト](https://terax.app/) — 製品概要とダウンロード。",
          "[ドキュメント](https://terax.app/docs) — ワークスペース、AIプロバイダー、設定。",
          "[プライバシーポリシー](https://terax.app/privacy)と[データのページ](https://terax.app/docs/reference/data) — データの流れと保存先。",
          "[セキュリティのページ](https://terax.app/security) — 承認と信頼に関する注記。",
          "[Release 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2) — バージョン、日付、配布ファイル。"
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/terax-review-hero-zh.webp",
    "title": "Terax 评测：一个终端运行多个 AI 编程智能体",
    "seoTitle": "Terax 评测：一个终端运行多个 AI 编程智能体",
    "intro": "Terax 是一款免费开源的桌面终端，用于同时使用多个编程智能体。Claude Code 和 Codex 可原样运行，内置助手可使用你自己的 API 密钥，或通过 LM Studio、MLX、Ollama 使用本地模型。",
    "metaDescription": "Terax 评测：免费的 Apache-2.0 终端，Claude Code 与 Codex 可互相交接任务，附代码审查、编辑器，内置助手支持本地模型。",
    "twitterDescription": "Terax：同时使用多个编程智能体、在旁边审查改动的开源终端。",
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
    "leadAnswerBlock": "**据 [README](https://github.com/crynta/terax-ai)，在 Terax 中，Claude Code 和 Codex 可以互相启动为真实会话、交接工作并汇报。** 它们的改动就在终端旁审查。应用按 Apache-2.0 免费提供，支持 macOS、Windows 和 Linux。",
    "quickAnswerTop": {
      "zh": {
        "question": "Terax 为什么值得一试？",
        "answer": "一个窗口管理多个智能体：Claude Code 和 Codex 能互相交接任务，每处改动都在终端旁审查。内置助手也能用 LM Studio、MLX 或 Ollama。",
        "bullets": [
          "Apache-2.0，免费；开发者称无需账户、没有遥测。",
          "提供 macOS、Windows 和 Linux 安装包。",
          "任何命令行智能体都能运行；Claude Code 和 Codex 可完整跟踪。"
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
        "label": "Terax 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "AI 与本地模型",
        "anchor": "ai-and-local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "Terax 是一款开源桌面终端，在一个窗口里运行编程智能体、审查改动并编辑代码。"
          },
          {
            "type": "plain-terms",
            "text": "平时把它当作功能更多的终端使用；只有你接入模型后，AI 面板才会与模型通信。"
          }
        ],
        "items": [
          "在 macOS 和 Linux 上，Claude Code 与 Codex 可以相互启动并交接工作。",
          "内置助手 Ask Terax 使用你的密钥，或经 LM Studio、MLX、Ollama 使用本地模型。",
          "开发者称没有账户和遥测；见“隐私与限制”。",
          "1.0.2 版发布于2026年12月29日；仓库最后一次提交为2026年12月30日。",
          "据 README，应用约占 25 MB，基于 Tauri 和 Rust 构建。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Terax 进行实机测试。本文依据该项目的官方文档、代码仓库和版本发布信息。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Terax",
        "content": [
          "**从 GitHub Releases 下载对应系统的安装包并运行；无需登录即可使用终端。** 模型提供商之后在 Settings > Models and keys 中添加。"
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
            "链接": "[Terax 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2)"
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
        "note": "1.0.2 版提供 Apple Silicon 与 Intel Mac 的 DMG、Windows 安装程序和 MSI，以及 x86_64 与 arm64 的 Linux AppImage、DEB、RPM。文档还提到 Arch（AUR）软件包和 Nix flake。"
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
            "Terax": "1.0.2"
          },
          {
            "项目": "最后更新",
            "Terax": "2026年12月30日"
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
            "Terax": "免费开源（Apache-2.0）"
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
          "**Terax 在你的智能体周围配备终端、编辑器、文件浏览器、Git 工具和网页预览。** 所有 Claude Code 和 Codex 会话按项目列出，可搜索。",
          "可按回合、未提交或整个分支审查改动；可以对某行评论并发给智能体，或回到某回合之前。",
          "Git 面板通过你自己的 `gh` 登录处理分支、工作树和拉取请求。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Terax 设置步骤",
        "content": [
          "**步骤依据官方文档。**"
        ],
        "numberedItems": [
          "下载对应系统的文件并安装；macOS 上将 Terax 拖入“应用程序”。",
          "启动后会打开使用登录 shell 的终端，Windows 上为 PowerShell。",
          "在 Settings > Agents 中设置 Claude Code 或 Codex；界面会显示将要修改的每一行。",
          "要用助手，打开 Settings > Models and keys 添加提供商。",
          "本地模型需填写服务器地址和模型 ID，例如 Ollama 为 `http://localhost:11434/v1`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**macOS：**13 或更高版本，Apple Silicon 或 Intel。",
          "**Windows：**x64；缺少 WebView2 时安装程序会自动下载。",
          "**Linux：**x86_64 或 arm64；AppImage 需要 FUSE。",
          "**本地模型：**内存需求取决于 LM Studio、MLX 或 Ollama 运行的模型。"
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "AI 面板与本地模型",
        "content": [
          "**内置助手 Ask Terax 使用你自己的密钥或本地模型。** 在 Settings > Models and keys 中添加提供商。Claude Code 和 Codex 使用各自的登录。",
          "本地推理方面，文档列出 LM Studio（`http://localhost:1234/v1`）、MLX（`http://127.0.0.1:8080/v1`）、Ollama（`http://localhost:11434/v1`），以及任何兼容 OpenAI 的服务器。"
        ],
        "columns": [
          "方面",
          "README 列出的内容"
        ],
        "rows": [
          {
            "方面": "云端服务商",
            "README 列出的内容": "OpenAI, Anthropic, Google, xAI, Cerebras, Groq, DeepSeek, Mistral, OpenRouter"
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
            "README 列出的内容": "Claude Code 与 Codex 可互相启动并汇报"
          },
          {
            "方面": "记忆",
            "README 列出的内容": "在 TERAX.md 文件中记录项目笔记"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**交接任务。**让一个智能体启动另一个，必要时打开该会话接手。",
          "**保留前先审查。**查看自上次以来的改动，撤销其中一部分。",
          "**就项目提问。**按 Cmd+I（Windows 和 Linux 为 Ctrl+Shift+I）打开 Ask Terax。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在 Windows 上指望智能体交接。**原生 Windows 上智能体还不能互相启动。",
          "**AppImage 无法启动。**安装 FUSE，或用 `--appimage-extract-and-run` 运行。",
          "**Wayland 下显示异常。**文档建议设置 `WEBKIT_DISABLE_DMABUF_RENDERER=1`，或改用 DEB、RPM 包。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**开发者称 Terax 没有账户和遥测；哪些内容离开你的电脑取决于你使用的功能。**"
        ],
        "items": [
          "Ask Terax、代码补全和语音输入把请求直接发给你选的提供商；开发者称，使用本地模型时，助手的数据不离开本机。",
          "Claude Code、Codex 等智能体按各自条款与自己的服务通信。",
          "Terax 自身会连接 GitHub：启动时检查更新，据[数据页面](https://terax.app/docs/reference/data)该检查无法关闭；若使用 `gh`，还会查询仓库。",
          "API 密钥在 macOS 和 Windows 上存于系统钥匙串，在 Linux 上存于仅本人可读的文件。",
          "Ask Terax 修改文件或执行命令前需要你批准；批准后的命令不在沙箱中运行。本地模型只应连接你信任的服务器。",
          "发送终端输出前，Terax 会替换形似密钥或令牌的文本，但开发者称模式匹配可能有遗漏。"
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
            "适合场景": "希望在一个应用里用多个智能体、做审查和编辑，并让助手使用本地模型",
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
            "a": "是的。官网和 README 称其为 Apache-2.0 免费开源软件。所连接的云服务商另行收费。"
          },
          {
            "q": "不用 AI 面板也能用吗？",
            "a": "据开发者说明可以：忽略 AI 部分，仍可使用终端、编辑器、文件浏览器和 Git 工具。"
          },
          {
            "q": "Linux 有哪些安装包？",
            "a": "1.0.2 版提供 x86_64 与 arm64 的 AppImage、DEB 和 RPM。文档还提到 Arch 的 terax-bin 包和 Nix flake，并称 AppImage 需要 FUSE。"
          },
          {
            "q": "能完全离线使用吗？",
            "a": "助手可以运行本地模型。但启动时的更新检查仍会连接 GitHub，云端智能体也需要联网。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Terax 适合使用 Claude Code 或 Codex、希望在两者间分配工作并在一处检查每项改动的开发者。",
          "需要注意：原生 Windows 上智能体交接尚不可用，本地模型需要 LM Studio 或 Ollama 等独立服务器，1.0 版本刚发布不久。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README、许可证和安装方式。",
          "[Terax 官网](https://terax.app/) — 产品概述与下载。",
          "[文档](https://terax.app/docs) — 工作区、AI 服务商与设置。",
          "[隐私政策](https://terax.app/privacy)和[数据页面](https://terax.app/docs/reference/data) — 数据流向与存储。",
          "[安全页面](https://terax.app/security) — 审批与信任说明。",
          "[Release 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2) — 版本、日期和安装文件。"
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/terax-review-hero-pt.webp",
    "title": "Análise do Terax: Claude Code e Codex em um só terminal",
    "seoTitle": "Análise do Terax: Claude Code e Codex em um só terminal",
    "intro": "O Terax é um terminal de desktop gratuito e de código aberto para trabalhar com vários agentes de código ao mesmo tempo. Claude Code e Codex rodam nele como são, e um assistente integrado pode usar suas chaves de API ou modelos locais via LM Studio, MLX ou Ollama.",
    "metaDescription": "Análise do Terax: terminal grátis Apache-2.0 em que Claude Code e Codex passam trabalho um ao outro, com revisão, editor Git e modelos locais.",
    "twitterDescription": "Terax: terminal de código aberto para vários agentes de código ao mesmo tempo, com a revisão ao lado.",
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
    "leadAnswerBlock": "**No Terax, Claude Code e Codex podem iniciar um ao outro como sessões reais, passar trabalho e reportar, segundo o [README](https://github.com/crynta/terax-ai).** As mudanças são revisadas ao lado do terminal. O app é grátis sob Apache-2.0 para macOS, Windows e Linux.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena testar o Terax?",
        "answer": "Uma janela para vários agentes: Claude Code e Codex passam tarefas entre si e você revisa cada mudança ao lado do terminal. O assistente pode rodar com LM Studio, MLX ou Ollama.",
        "bullets": [
          "Apache-2.0, grátis, sem conta nem telemetria segundo o desenvolvedor.",
          "Instaladores para macOS, Windows e Linux.",
          "Qualquer agente de linha de comando funciona; Claude Code e Codex têm acompanhamento completo."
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
        "label": "Como configurar o Terax",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "IA e modelos locais",
        "anchor": "ai-and-local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O Terax é um terminal de desktop de código aberto para rodar agentes de código, revisar as mudanças e editar em uma só janela."
          },
          {
            "type": "plain-terms",
            "text": "Você o usa como um terminal com extras; o painel de IA só fala com um modelo se você conectar um."
          }
        ],
        "items": [
          "No macOS e no Linux, Claude Code e Codex podem iniciar um ao outro e passar trabalho.",
          "O Ask Terax, assistente integrado, usa sua chave ou um modelo local via LM Studio, MLX ou Ollama.",
          "O desenvolvedor afirma que não há conta nem telemetria; veja Privacidade e limites.",
          "A versão 1.0.2 saiu em 29 de dezembro de 2026; o último commit é de 30 de dezembro de 2026.",
          "O app ocupa cerca de 25 MB e é feito com Tauri e Rust, segundo o README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Terax na prática. Esta análise se baseia na documentação, no repositório e nas versões publicadas pelo projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Terax",
        "content": [
          "**Baixe o instalador do seu sistema no GitHub Releases e execute; o terminal funciona sem login.** O provedor é conectado depois em Settings > Models and keys."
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
            "Link": "[Terax 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2)"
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
        "note": "A versão 1.0.2 traz DMG para Macs Apple Silicon e Intel, instalador e MSI para Windows e AppImage, DEB e RPM para Linux (x86_64 e arm64). A documentação cita ainda um pacote Arch (AUR) e um flake Nix."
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
            "Terax": "1.0.2"
          },
          {
            "Atributo": "Última atualização",
            "Terax": "30 de dezembro de 2026"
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
            "Terax": "Grátis e de código aberto (Apache-2.0)"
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
          "**O Terax coloca terminal, editor, explorador de arquivos, ferramentas Git e prévia web em volta dos seus agentes.** Todas as sessões do Claude Code e do Codex aparecem em uma lista por projeto, com busca.",
          "Dá para revisar mudanças por rodada, sem commit ou do branch inteiro; comentar uma linha, enviar ao agente ou voltar para antes de uma rodada.",
          "O painel Git cuida de branches, worktrees e pull requests com seu próprio login do `gh`."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Terax",
        "content": [
          "**Os passos seguem a documentação oficial.**"
        ],
        "numberedItems": [
          "Baixe o arquivo do seu sistema e instale; no macOS, arraste o Terax para Aplicativos.",
          "Abra o Terax; ele mostra um terminal com seu shell de login, ou PowerShell no Windows.",
          "Em Settings > Agents, configure o Claude Code ou o Codex; a tela mostra cada linha que será alterada.",
          "Para o assistente, abra Settings > Models and keys e adicione um provedor.",
          "Para um modelo local, informe o endereço do servidor e o ID do modelo, por exemplo Ollama em `http://localhost:11434/v1`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**macOS:** 13 ou superior, Apple Silicon ou Intel.",
          "**Windows:** x64; o instalador baixa o WebView2 se faltar.",
          "**Linux:** x86_64 ou arm64; o AppImage precisa de FUSE.",
          "**Modelos locais:** a memória depende do modelo rodando no seu servidor LM Studio, MLX ou Ollama."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "Painel de IA e modelos locais",
        "content": [
          "**O assistente integrado, Ask Terax, usa suas chaves ou modelos locais.** O provedor é adicionado em Settings > Models and keys. Claude Code e Codex usam o próprio login.",
          "Para inferência local, a documentação lista LM Studio (`http://localhost:1234/v1`), MLX (`http://127.0.0.1:8080/v1`) e Ollama (`http://localhost:11434/v1`), além de qualquer servidor compatível com OpenAI."
        ],
        "columns": [
          "Área",
          "O que o README lista"
        ],
        "rows": [
          {
            "Área": "Provedores na nuvem",
            "O que o README lista": "OpenAI, Anthropic, Google, xAI, Cerebras, Groq, DeepSeek, Mistral, OpenRouter"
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
            "O que o README lista": "Claude Code e Codex iniciam um ao outro e reportam"
          },
          {
            "Área": "Memória",
            "O que o README lista": "Notas do projeto em um arquivo TERAX.md"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Delegar uma tarefa.** Peça a um agente que inicie o outro, abra essa sessão e assuma se precisar.",
          "**Revisar antes de manter.** Veja o que mudou desde a última vez e desfaça um trecho.",
          "**Perguntar sobre o projeto.** Cmd+I (Ctrl+Shift+I no Windows e Linux) abre o Ask Terax."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esperar a passagem no Windows.** No Windows nativo os agentes ainda não iniciam um ao outro.",
          "**O AppImage não abre.** Instale o FUSE ou use `--appimage-extract-and-run`.",
          "**Falhas gráficas no Wayland.** A documentação sugere `WEBKIT_DISABLE_DMABUF_RENDERER=1` ou o pacote DEB ou RPM."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o desenvolvedor, o Terax não tem conta nem telemetria; o que sai do seu computador depende dos recursos usados.**"
        ],
        "items": [
          "Ask Terax, autocompletar e voz enviam os pedidos direto ao provedor escolhido; com modelo local, segundo o desenvolvedor, o assistente não envia nada para fora.",
          "Claude Code, Codex e outros agentes falam com os próprios serviços, sob os termos deles.",
          "Por conta própria, o Terax acessa o GitHub: uma checagem de atualização na inicialização, que segundo a [página de dados](https://terax.app/docs/reference/data) não pode ser desligada, e consultas ao repositório se você usa `gh`.",
          "As chaves de API ficam no chaveiro do sistema no macOS e no Windows e em um arquivo legível só pelo seu usuário no Linux.",
          "O Ask Terax pede aprovação antes de alterar arquivos ou rodar comandos; um comando aprovado não roda em sandbox. Conecte modelos locais apenas a servidores em que você confia.",
          "O Terax substitui textos que parecem chave ou token antes de enviar a saída do terminal, mas o desenvolvedor avisa que o padrão pode falhar."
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
            "Escolha se": "Você quer vários agentes, revisão e editor em um app, com modelos locais no assistente",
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
            "a": "Sim. O site e o README o apresentam como grátis e de código aberto sob Apache-2.0. Provedores na nuvem cobram à parte."
          },
          {
            "q": "Funciona sem o painel de IA?",
            "a": "Sim, segundo o desenvolvedor: terminal, editor, explorador de arquivos e ferramentas de Git podem ser usados ignorando a parte de IA."
          },
          {
            "q": "Quais pacotes existem para Linux?",
            "a": "A versão 1.0.2 traz AppImage, DEB e RPM para x86_64 e arm64. A documentação cita também o pacote terax-bin do Arch e um flake Nix, e diz que o AppImage precisa de FUSE."
          },
          {
            "q": "Funciona totalmente offline?",
            "a": "O assistente pode rodar com um modelo local. A checagem de atualização na inicialização ainda acessa o GitHub, e agentes na nuvem precisam de conexão."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Terax serve a desenvolvedores que usam Claude Code ou Codex e querem dividir o trabalho entre eles e conferir cada mudança no mesmo lugar.",
          "Considere: a passagem entre agentes ainda não funciona no Windows nativo, modelos locais exigem um servidor à parte como LM Studio ou Ollama e a versão 1.0 é recente."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, licença e opções de instalação.",
          "[Site do Terax](https://terax.app/) — visão geral do produto e downloads.",
          "[Documentação](https://terax.app/docs) — workspace, provedores de IA e configurações.",
          "[Política de privacidade](https://terax.app/privacy) e [página de dados](https://terax.app/docs/reference/data) — fluxo e armazenamento de dados.",
          "[Página de segurança](https://terax.app/security) — aprovações e notas de confiança.",
          "[Release 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2) — versão, data e arquivos."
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/terax-review-hero-ar.webp",
    "title": "مراجعة Terax: تشغيل Claude Code وCodex في طرفية واحدة",
    "seoTitle": "مراجعة Terax: تشغيل Claude Code وCodex في طرفية واحدة",
    "intro": "Terax طرفية مكتبية مجانية ومفتوحة المصدر للعمل مع عدة وكلاء برمجة في آن واحد. يعمل فيها Claude Code وCodex كما هما، ويمكن لمساعدها المدمج استخدام مفاتيح API الخاصة بك أو نماذج محلية عبر LM Studio أو MLX أو Ollama.",
    "metaDescription": "مراجعة Terax: طرفية مجانية برخصة Apache-2.0 يتبادل فيها Claude Code وCodex المهام، مع مراجعة الكود ومحرر ونماذج محلية.",
    "twitterDescription": "Terax: طرفية مفتوحة المصدر لتشغيل عدة وكلاء برمجة معاً مع مراجعة التغييرات بجانبها.",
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
    "leadAnswerBlock": "**في Terax يستطيع Claude Code وCodex أن يشغّل أحدهما الآخر كجلسة حقيقية ويسلّمه العمل ويستلم التقرير، وفق [ملف README](https://github.com/crynta/terax-ai).** وتُراجَع تغييراتهما بجانب الطرفية مباشرة. التطبيق مجاني برخصة Apache-2.0 على macOS وWindows وLinux.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا يستحق Terax التجربة؟",
        "answer": "نافذة واحدة لعدة وكلاء: يتبادل Claude Code وCodex المهام وتراجع كل تغيير بجانب الطرفية. ويمكن لمساعده المدمج العمل مع LM Studio أو MLX أو Ollama.",
        "bullets": [
          "رخصة Apache-2.0، مجاني، وبلا حساب أو قياس عن بُعد وفق المطوّر.",
          "مثبّتات لأنظمة macOS وWindows وLinux.",
          "يعمل فيه أي وكيل سطر أوامر؛ ويُتابَع Claude Code وCodex بالكامل."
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
        "label": "خطوات إعداد Terax",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "الذكاء الاصطناعي والنماذج المحلية",
        "anchor": "ai-and-local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "Terax طرفية مكتبية مفتوحة المصدر لتشغيل وكلاء البرمجة ومراجعة تغييراتهم وتحرير الكود في نافذة واحدة."
          },
          {
            "type": "plain-terms",
            "text": "تستخدمه كطرفية بميزات إضافية، ولا تتصل لوحة الذكاء الاصطناعي بنموذج إلا إذا ربطت نموذجًا."
          }
        ],
        "items": [
          "على macOS وLinux يستطيع Claude Code وCodex تشغيل أحدهما الآخر وتمرير العمل.",
          "يستخدم المساعد المدمج Ask Terax مفتاحك أو نموذجاً محلياً عبر LM Studio أو MLX أو Ollama.",
          "يقول المطوّر إنه لا حساب ولا قياس عن بُعد؛ انظر الخصوصية والقيود.",
          "صدر الإصدار 1.0.2 في 29 ديسمبر 2026، وآخر commit في 30 ديسمبر 2026.",
          "حجم التطبيق نحو 25 MB وهو مبني بـ Tauri وRust وفق ملف README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum Terax عملياً. تستند هذه المراجعة إلى وثائق المشروع ومستودعه وإصداراته."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Terax",
        "content": [
          "**نزّل مثبّت نظامك من GitHub Releases وشغّله؛ تعمل الطرفية دون تسجيل دخول.** وتضيف المزوّد لاحقاً من Settings > Models and keys."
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
            "الرابط": "[Terax 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2)"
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
        "note": "يضم الإصدار 1.0.2 ملفات DMG لأجهزة Apple Silicon وIntel، ومثبّت Windows وملف MSI، وحزم AppImage وDEB وRPM لنظام Linux (x86_64 وarm64). وتذكر الوثائق أيضاً حزمة Arch (AUR) وflake لـ Nix."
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
            "Terax": "1.0.2"
          },
          {
            "البند": "آخر تحديث",
            "Terax": "30 ديسمبر 2026"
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
            "Terax": "مجاني ومفتوح المصدر (Apache-2.0)"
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
          "**يحيط Terax وكلاءك بطرفية ومحرر ومستكشف ملفات وأدوات Git ومعاينة ويب.** وتظهر كل جلسات Claude Code وCodex في قائمة حسب المشروع مع بحث.",
          "يمكن مراجعة التغييرات لكل دور أو غير المودَعة أو للفرع كله، والتعليق على سطر وإرساله إلى الوكيل، أو الرجوع إلى ما قبل الدور.",
          "تدير لوحة Git الفروع وأشجار العمل وطلبات الدمج عبر تسجيل دخولك في `gh`."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Terax",
        "content": [
          "**تتبع هذه الخطوات الوثائق الرسمية.**"
        ],
        "numberedItems": [
          "نزّل ملف نظامك وثبّته؛ وعلى macOS اسحب Terax إلى مجلد التطبيقات.",
          "شغّل Terax لتظهر طرفية بالصدفة الافتراضية، أو PowerShell على Windows.",
          "من Settings > Agents أعدّ Claude Code أو Codex؛ تعرض الشاشة كل سطر سيتغير.",
          "للمساعد افتح Settings > Models and keys وأضف مزوّداً.",
          "للنموذج المحلي أدخل عنوان الخادم ومعرّف النموذج، مثل Ollama على `http://localhost:11434/v1`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**macOS:** الإصدار 13 أو أحدث، Apple Silicon أو Intel.",
          "**Windows:** x64؛ ينزّل المثبّت WebView2 إن لم يكن موجوداً.",
          "**Linux:** x86_64 أو arm64؛ ويحتاج AppImage إلى FUSE.",
          "**النماذج المحلية:** تتوقف الذاكرة على النموذج الذي يشغّله خادم LM Studio أو MLX أو Ollama."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "لوحة الذكاء الاصطناعي والنماذج المحلية",
        "content": [
          "**يعمل المساعد المدمج Ask Terax بمفاتيحك أو بنماذج محلية.** تضيف المزوّد من Settings > Models and keys. أما Claude Code وCodex فيستخدمان تسجيل دخولهما.",
          "للاستدلال المحلي تذكر الوثائق LM Studio (`http://localhost:1234/v1`) وMLX (`http://127.0.0.1:8080/v1`) وOllama (`http://localhost:11434/v1`) وأي خادم متوافق مع OpenAI."
        ],
        "columns": [
          "المجال",
          "ما يذكره README"
        ],
        "rows": [
          {
            "المجال": "مزودو السحابة",
            "ما يذكره README": "OpenAI, Anthropic, Google, xAI, Cerebras, Groq, DeepSeek, Mistral, OpenRouter"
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
            "ما يذكره README": "Claude Code وCodex يشغّل أحدهما الآخر ويقدّم تقريراً"
          },
          {
            "المجال": "الذاكرة",
            "ما يذكره README": "ملاحظات المشروع في ملف TERAX.md"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تفويض مهمة.** اطلب من وكيل تشغيل الآخر، ثم افتح تلك الجلسة وتولَّها عند الحاجة.",
          "**راجع قبل الاعتماد.** اطّلع على ما تغيّر منذ آخر مرة وتراجع عن جزء منه.",
          "**اسأل عن مشروعك.** اضغط Cmd+I (أو Ctrl+Shift+I على Windows وLinux) لفتح Ask Terax."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**توقّع التسليم على Windows.** على Windows الأصلي لا يستطيع الوكلاء بعد تشغيل بعضهم.",
          "**AppImage لا يعمل.** ثبّت FUSE أو شغّله بالخيار `--appimage-extract-and-run`.",
          "**خلل العرض على Wayland.** تقترح الوثائق `WEBKIT_DISABLE_DMABUF_RENDERER=1` أو حزمة DEB أو RPM."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يقول المطوّر إن Terax بلا حساب ولا قياس عن بُعد؛ وما يغادر جهازك يتوقف على الميزات التي تستخدمها.**"
        ],
        "items": [
          "يرسل Ask Terax والإكمال التلقائي والإدخال الصوتي الطلبات مباشرة إلى المزوّد الذي اخترته؛ ومع نموذج محلي، وفق المطوّر، لا يخرج شيء من جهازك عبر المساعد.",
          "يتصل Claude Code وCodex والوكلاء الآخرون بخدماتهم وفق شروطها.",
          "يتصل Terax من تلقاء نفسه بـ GitHub: فحص للتحديثات عند التشغيل لا يمكن إيقافه وفق [صفحة البيانات](https://terax.app/docs/reference/data)، واستعلامات عن المستودع إن كنت تستخدم `gh`.",
          "تُحفظ مفاتيح API في سلسلة مفاتيح النظام على macOS وWindows، وفي ملف لا يقرؤه إلا مستخدمك على Linux.",
          "يطلب Ask Terax موافقتك قبل تعديل الملفات أو تشغيل الأوامر؛ والأمر الموافَق عليه لا يعمل في بيئة معزولة. ولا تصل النماذج المحلية إلا بخوادم تثق بها.",
          "يستبدل Terax النصوص التي تشبه المفاتيح أو الرموز قبل إرسال مخرجات الطرفية، لكن المطوّر يقول إن المطابقة قد تفوّت بعضها."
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
            "اخترها إذا": "تريد عدة وكلاء ومراجعة ومحرراً في تطبيق واحد، مع نماذج محلية للمساعد",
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
            "a": "نعم. يصفه الموقع وملف README بأنه مجاني ومفتوح المصدر برخصة Apache-2.0. ويحاسبك أي مزوّد سحابي تربطه على حدة."
          },
          {
            "q": "هل يعمل دون لوحة الذكاء الاصطناعي؟",
            "a": "نعم بحسب المطوّر: يمكن استخدام الطرفية والمحرر ومستكشف الملفات وأدوات Git مع تجاهل جانب الذكاء الاصطناعي."
          },
          {
            "q": "ما حزم Linux المتاحة؟",
            "a": "يضم الإصدار 1.0.2 حزم AppImage وDEB وRPM لمعماريتي x86_64 وarm64. وتذكر الوثائق حزمة terax-bin في Arch وflake لـ Nix، وتقول إن AppImage يحتاج FUSE."
          },
          {
            "q": "هل يعمل دون اتصال بالكامل؟",
            "a": "يمكن تشغيل المساعد بنموذج محلي. لكن فحص التحديث عند التشغيل يتصل بـ GitHub، وتحتاج الوكلاء السحابية إلى اتصال."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Terax المطورين الذين يستخدمون Claude Code أو Codex ويريدون توزيع العمل بينهما ومراجعة كل تغيير في مكان واحد.",
          "ضع في اعتبارك: تسليم العمل بين الوكلاء لا يعمل بعد على Windows الأصلي، والنماذج المحلية تحتاج خادماً منفصلاً مثل LM Studio أو Ollama، والإصدار 1.0 حديث."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README والترخيص وخيارات التثبيت.",
          "[موقع Terax](https://terax.app/) — نظرة عامة على المنتج والتنزيلات.",
          "[التوثيق](https://terax.app/docs) — مساحة العمل ومزودو الذكاء الاصطناعي والإعدادات.",
          "[سياسة الخصوصية](https://terax.app/privacy) و[صفحة البيانات](https://terax.app/docs/reference/data) — تدفق البيانات وتخزينها.",
          "[صفحة الأمان](https://terax.app/security) — الموافقات وملاحظات الثقة.",
          "[Release 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2) — الإصدار والتاريخ والملفات."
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/terax-review-hero-ko.webp",
    "title": "Terax 리뷰: Claude Code와 Codex를 한 터미널에서",
    "seoTitle": "Terax 리뷰: Claude Code와 Codex를 한 터미널에서",
    "intro": "Terax는 여러 코딩 에이전트를 동시에 쓰기 위한 무료 오픈소스 데스크톱 터미널입니다. Claude Code와 Codex가 그대로 실행되며, 내장 도우미는 내 API 키나 LM Studio, MLX, Ollama의 로컬 모델을 쓸 수 있습니다.",
    "metaDescription": "Terax 리뷰: Claude Code와 Codex가 작업을 주고받는 무료 Apache-2.0 터미널. 코드 검토, 에디터, 로컬 모델을 쓰는 도우미를 갖췄습니다.",
    "twitterDescription": "Terax: 여러 코딩 에이전트를 동시에 돌리고 바로 옆에서 검토하는 오픈소스 터미널.",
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
    "leadAnswerBlock": "**[README](https://github.com/crynta/terax-ai)에 따르면 Terax에서는 Claude Code와 Codex가 서로를 실제 세션으로 실행해 작업을 넘기고 보고받을 수 있습니다.** 변경 내용은 터미널 바로 옆에서 검토합니다. Apache-2.0 무료 앱이며 macOS, Windows, Linux를 지원합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Terax를 써 볼 이유는?",
        "answer": "여러 에이전트를 한 창에서 다루는 점입니다. Claude Code와 Codex가 작업을 주고받고, 변경은 터미널 옆에서 검토합니다. 내장 도우미는 LM Studio, MLX, Ollama로도 동작합니다.",
        "bullets": [
          "Apache-2.0 무료이며, 개발자에 따르면 계정과 원격 수집이 없습니다.",
          "macOS, Windows, Linux 설치 파일 제공.",
          "어떤 명령줄 에이전트도 실행되며 Claude Code와 Codex는 완전히 추적됩니다."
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
        "label": "Terax 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "AI와 로컬 모델",
        "anchor": "ai-and-local-models"
      },
      {
        "label": "활용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "Terax는 코딩 에이전트를 실행하고 변경을 검토하며 코드를 편집하는 오픈소스 데스크톱 터미널입니다."
          },
          {
            "type": "plain-terms",
            "text": "평소에는 기능이 많은 터미널처럼 쓰며, AI 패널은 모델을 연결해야만 모델과 통신합니다."
          }
        ],
        "items": [
          "macOS와 Linux에서는 Claude Code와 Codex가 서로를 실행해 작업을 넘길 수 있습니다.",
          "내장 도우미 Ask Terax는 내 키나 LM Studio, MLX, Ollama의 로컬 모델을 씁니다.",
          "개발자는 계정과 원격 수집이 없다고 밝힙니다. 개인정보와 제한 사항을 참고하세요.",
          "1.0.2 버전은 2026년 12월 29일에 나왔고 마지막 커밋은 2026년 12월 30일입니다.",
          "README에 따르면 앱 크기는 약 25 MB이며 Tauri와 Rust로 만들었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Terax를 직접 사용해 검증하지 않았습니다. 이 리뷰는 프로젝트의 공식 문서, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Terax 받기",
        "content": [
          "**GitHub Releases에서 내 OS용 설치 파일을 받아 실행하면 로그인 없이 터미널을 쓸 수 있습니다.** 모델 제공업체는 나중에 Settings > Models and keys에서 연결합니다."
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
            "링크": "[Terax 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2)"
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
        "note": "1.0.2에는 Apple Silicon·Intel Mac용 DMG, Windows 설치 파일과 MSI, Linux(x86_64, arm64)용 AppImage·DEB·RPM이 있습니다. 문서에는 Arch(AUR) 패키지와 Nix flake도 있습니다."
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
            "Terax": "1.0.2"
          },
          {
            "항목": "최근 업데이트",
            "Terax": "2026년 12월 30일"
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
            "Terax": "무료 오픈소스(Apache-2.0)"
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
          "**Terax는 에이전트 주변에 터미널, 에디터, 파일 탐색기, Git 도구, 웹 미리보기를 갖췄습니다.** 모든 Claude Code·Codex 세션이 프로젝트별 목록에 표시되며 검색할 수 있습니다.",
          "턴별, 미커밋, 브랜치 전체 단위로 변경을 검토할 수 있고, 줄에 댓글을 달아 에이전트에 보내거나 턴 이전으로 되돌릴 수 있습니다.",
          "Git 패널은 내 `gh` 로그인으로 브랜치, 워크트리, 풀 리퀘스트를 다룹니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Terax 설정 방법",
        "content": [
          "**아래 순서는 공식 문서를 따릅니다.**"
        ],
        "numberedItems": [
          "내 OS용 파일을 받아 설치합니다. macOS에서는 Terax를 응용 프로그램으로 끌어다 놓습니다.",
          "Terax를 실행하면 로그인 셸(Windows는 PowerShell) 터미널이 열립니다.",
          "Settings > Agents에서 Claude Code나 Codex를 설정합니다. 바뀔 줄이 모두 표시됩니다.",
          "도우미를 쓰려면 Settings > Models and keys에서 제공업체를 추가합니다.",
          "로컬 모델은 서버 주소와 모델 ID를 입력합니다. 예: Ollama `http://localhost:11434/v1`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**macOS:** 13 이상, Apple Silicon 또는 Intel.",
          "**Windows:** x64. WebView2가 없으면 설치 파일이 내려받습니다.",
          "**Linux:** x86_64 또는 arm64. AppImage에는 FUSE가 필요합니다.",
          "**로컬 모델:** 필요한 메모리는 LM Studio, MLX, Ollama에서 돌리는 모델에 따라 다릅니다."
        ]
      },
      "details": {
        "id": "ai-and-local-models",
        "title": "AI 패널과 로컬 모델",
        "content": [
          "**내장 도우미 Ask Terax는 내 키나 로컬 모델로 동작합니다.** Settings > Models and keys에서 제공업체를 추가합니다. Claude Code와 Codex는 각자의 로그인을 씁니다.",
          "로컬 추론으로 문서는 LM Studio(`http://localhost:1234/v1`), MLX(`http://127.0.0.1:8080/v1`), Ollama(`http://localhost:11434/v1`)와 OpenAI 호환 서버를 안내합니다."
        ],
        "columns": [
          "영역",
          "README 기재 내용"
        ],
        "rows": [
          {
            "영역": "클라우드 제공업체",
            "README 기재 내용": "OpenAI, Anthropic, Google, xAI, Cerebras, Groq, DeepSeek, Mistral, OpenRouter"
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
            "README 기재 내용": "Claude Code와 Codex가 서로를 실행하고 보고"
          },
          {
            "영역": "메모리",
            "README 기재 내용": "TERAX.md 파일에 프로젝트 메모"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "활용 예시",
        "items": [
          "**작업 넘기기.** 한 에이전트에게 다른 에이전트를 실행하게 하고, 필요하면 그 세션을 이어받습니다.",
          "**반영 전 검토.** 마지막 확인 이후 바뀐 부분을 보고 일부를 되돌립니다.",
          "**프로젝트 질문.** Cmd+I(Windows·Linux는 Ctrl+Shift+I)로 Ask Terax를 엽니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Windows에서 작업 인계 기대.** 네이티브 Windows에서는 에이전트끼리 아직 실행하지 못합니다.",
          "**AppImage가 안 켜짐.** FUSE를 설치하거나 `--appimage-extract-and-run`으로 실행합니다.",
          "**Wayland 화면 깨짐.** 문서는 `WEBKIT_DISABLE_DMABUF_RENDERER=1` 설정이나 DEB·RPM 패키지를 권합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발자에 따르면 Terax에는 계정과 원격 수집이 없으며, 컴퓨터 밖으로 나가는 내용은 사용하는 기능에 달려 있습니다.**"
        ],
        "items": [
          "Ask Terax, 코드 자동 완성, 음성 입력은 선택한 제공업체로 바로 요청을 보냅니다. 개발자에 따르면 로컬 모델이면 도우미 관련 데이터는 밖으로 나가지 않습니다.",
          "Claude Code, Codex 등 에이전트는 각자의 약관에 따라 자체 서비스와 통신합니다.",
          "Terax 자체는 GitHub에 접속합니다. 시작 시 업데이트 확인은 [데이터 문서](https://terax.app/docs/reference/data)에 따르면 끌 수 없고, `gh`를 쓰면 저장소도 조회합니다.",
          "API 키는 macOS와 Windows에서는 시스템 키체인에, Linux에서는 본인만 읽는 파일에 저장됩니다.",
          "Ask Terax는 파일 수정이나 명령 실행 전에 승인을 요구합니다. 승인한 명령은 샌드박스 없이 실행됩니다. 로컬 모델은 신뢰하는 서버에만 연결하세요.",
          "터미널 출력을 보내기 전에 키나 토큰처럼 보이는 문자열을 바꾸지만, 개발자는 놓칠 수 있다고 밝힙니다."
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
            "이럴 때 선택": "여러 에이전트와 검토, 에디터를 한 앱에 두고 도우미는 로컬 모델로 쓰고 싶을 때",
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
            "a": "네. 웹사이트와 README는 Apache-2.0 무료 오픈소스라고 소개합니다. 연결한 클라우드 제공업체 요금은 별도입니다."
          },
          {
            "q": "AI 패널 없이도 쓸 수 있습니까?",
            "a": "개발자에 따르면 가능합니다. AI 쪽을 무시한 채 터미널, 편집기, 파일 탐색기, Git 도구를 쓸 수 있습니다."
          },
          {
            "q": "Linux 패키지는 무엇이 있습니까?",
            "a": "1.0.2에는 x86_64와 arm64용 AppImage, DEB, RPM이 있습니다. 문서는 Arch의 terax-bin과 Nix flake도 안내하며 AppImage에는 FUSE가 필요하다고 합니다."
          },
          {
            "q": "완전히 오프라인으로 쓸 수 있습니까?",
            "a": "도우미는 로컬 모델로 돌릴 수 있습니다. 다만 시작 시 업데이트 확인은 GitHub에 접속하고, 클라우드 에이전트는 연결이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Terax는 Claude Code나 Codex를 쓰면서 둘에게 일을 나누고 모든 변경을 한곳에서 확인하려는 개발자에게 맞습니다.",
          "알아 둘 점: 네이티브 Windows에서는 에이전트 간 작업 인계가 아직 안 되고, 로컬 모델에는 LM Studio나 Ollama 같은 별도 서버가 필요하며, 1.0 버전은 나온 지 얼마 안 됐습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/crynta/terax-ai) — README, 라이선스, 설치 방법.",
          "[Terax 웹사이트](https://terax.app/) — 제품 개요와 다운로드.",
          "[문서](https://terax.app/docs) — 워크스페이스, AI 제공업체, 설정.",
          "[개인정보 처리방침](https://terax.app/privacy)과 [데이터 문서](https://terax.app/docs/reference/data) — 데이터 흐름과 저장 위치.",
          "[보안 페이지](https://terax.app/security) — 승인과 신뢰 관련 안내.",
          "[Release 1.0.2](https://github.com/crynta/terax-ai/releases/tag/v1.0.2) — 버전, 날짜, 배포 파일."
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
  }
}
