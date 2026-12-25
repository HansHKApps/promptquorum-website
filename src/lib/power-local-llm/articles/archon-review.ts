// Archon Review: open-source workflow engine for coding agents, by coleam00
// Slug: archon-review. Sources read 2026-12-25 (no hands-on testing): archon.diy (home, llms-full.txt), README, docs reference/security.md at v0.20.2,
// release v0.20.2 (2026-12-19). archon.diy/privacy and /terms are 404. Software is free (MIT); no prices in the text.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://archon.diy/reference/security/",
    "nugget": {
      "angle": "agent permissions",
      "fact": "Archon runs the Claude Code SDK in bypassPermissions mode, so the agent can read, write and run files without confirmation prompts; a git worktree is not a security boundary.",
      "sourceUrl": "https://archon.diy/reference/security/",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "Archon Review: Claude Runs Without Permission Prompts",
    "seoTitle": "Archon Review: Claude Runs Without Permission Prompts",
    "intro": "[Archon](https://archon.diy/) is a free, MIT-licensed tool from the GitHub account coleam00 that runs AI coding agents such as Claude Code, Codex and Pi through workflows you write in YAML. It runs on your own machine or server, while the agents call whichever model provider you sign in to. This review is based on the official website, the documentation and the repository; PromptQuorum has not installed or tested Archon.",
    "metaDescription": "Archon chains coding agents into YAML workflows on your machine. Claude nodes run with no permission prompts and usage events are on by default.",
    "twitterDescription": "Archon runs coding agents as YAML workflows. Check the permission mode, the sandbox limits and the telemetry switch first.",
    "audience": "Developers and small teams who already use a coding agent and want repeatable steps, review gates and run records around it.",
    "readTime": "6 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Archon review",
    "targetKeywords": [
      "archon review",
      "archon coding agent workflow",
      "archon claude code",
      "archon local model",
      "archon telemetry",
      "archon install"
    ],
    "current_models_mentioned": [
      "Claude",
      "Codex",
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "x64 with AVX2",
      "ARM64"
    ],
    "leadAnswerBlock": "**Archon is a free, open-source engine that runs coding agents through repeatable YAML workflows.** **The point to check first: its Claude agent runs without permission prompts, and a git worktree does not sandbox it.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Archon work with local models?",
        "answer": "Yes, through the Pi provider, which the documentation says reaches local servers such as LM Studio, Ollama and llama.cpp. The Claude and Codex providers use their own accounts.",
        "bullets": [
          "Add Pi with archon provider add pi.",
          "Local endpoints are registered in Pi’s own models file.",
          "Claude and Codex must be installed and signed in separately."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Archon?",
        "anchor": "what-is-archon"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
            "text": "Archon is a workflow engine that drives AI coding agents from the command line or a web console."
          },
          {
            "type": "plain-terms",
            "text": "You describe the steps once, for example plan, build, test and review, and Archon runs them with your agent and pauses when it needs your decision."
          }
        ],
        "items": [
          "License: MIT; model or agent subscriptions are paid to their vendors.",
          "Version 0.20.2, released on 19 December 2026; code commits followed on 23 December 2026.",
          "Installs on macOS, Linux and Windows with one command.",
          "Claude runs in bypassPermissions mode.",
          "Anonymous usage events are sent unless you switch them off."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official website, documentation and repository, read on 25 December 2026. PromptQuorum has not installed or tested Archon."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Archon",
        "content": "**Decide where the agent may run and set the telemetry switch before your first workflow.**",
        "items": [
          "Permissions: the [security documentation](https://archon.diy/reference/security/) says Archon runs the Claude Code SDK in bypassPermissions mode, so the agent can change files and run commands without asking.",
          "Isolation: a git worktree keeps edits out of your checkout but is not a security or network boundary. Commands still run on the host. Folder projects run in place; container isolation is opt-in.",
          "Agents and accounts: release binaries ship without AI providers. You add Claude, Codex or Pi and sign in to each separately. The [installation page](https://archon.diy/getting-started/installation/) says x64 binaries need a CPU with AVX2.",
          "Telemetry: anonymous events about workflows, models and outcomes are on by default; the project says code, prompts and messages are not sent. Set ARCHON_TELEMETRY_DISABLED=1 or DO_NOT_TRACK=1 to opt out.",
          "Privacy page: we found no privacy policy or terms page on archon.diy; the telemetry list is in the README."
        ],
        "note": "These points describe version 0.20.2 and the documentation read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-archon",
        "title": "What Is Archon?",
        "content": [
          "**Archon treats a coding task as a graph of steps: agent prompts, shell or script steps and points where a person decides.** A run against a repository gets its own git worktree and branch by default.",
          "The current product differs from the first Archon, a Python tool for task management and retrieval that is kept on an [archive branch](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install from the [official website](https://archon.diy/) or take a binary from the [latest release](https://github.com/coleam00/Archon/releases/tag/v0.20.2).**"
        ],
        "columns": [
          "Source",
          "Where"
        ],
        "rows": [
          {
            "Source": "Official website",
            "Where": "[archon.diy](https://archon.diy/)"
          },
          {
            "Source": "macOS and Linux",
            "Where": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "Source": "Windows (PowerShell)",
            "Where": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "Source": "Homebrew",
            "Where": "brew install coleam00/archon/archon"
          },
          {
            "Source": "Source code",
            "Where": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        "note": "With Homebrew, add a provider afterwards with archon setup. Read an install script before piping it to a shell."
      },
      "features": {
        "id": "key-features",
        "title": "Features and Local Models",
        "content": [
          "**The project documents these functions.**"
        ],
        "items": [
          "YAML workflows with loops, approval steps and resumable runs.",
          "A command line and a web console started with archon serve; SQLite installs listen on 127.0.0.1 unless you set a host.",
          "Adapters for GitHub and Slack, and a REST API.",
          "MCP servers can be declared for individual workflow steps.",
          "Local models through the [Pi provider](https://archon.diy/getting-started/ai-assistants/), for example Ollama, LM Studio or llama.cpp.",
          "SQLite by default, PostgreSQL optional; a Docker image for server setups."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Interface",
          "License",
          "When it fits better"
        ],
        "rows": [
          {
            "Tool": "[Dagu](/power-local-llm/dagu-review)",
            "Interface": "Desktop, Web, CLI",
            "License": "GPL 3.0",
            "When it fits better": "General scheduled jobs in YAML, not centred on coding agents."
          },
          {
            "Tool": "[Kestra](/power-local-llm/kestra-review)",
            "Interface": "Web, CLI",
            "License": "Apache-2.0",
            "When it fits better": "Server-based orchestration of recurring data and automation jobs."
          },
          {
            "Tool": "[Emdash](/power-local-llm/emdash-review)",
            "Interface": "Desktop",
            "License": "Apache-2.0",
            "When it fits better": "Running several coding agent CLIs side by side in a desktop window."
          },
          {
            "Tool": "[opcode](/power-local-llm/opcode-review)",
            "Interface": "Desktop",
            "License": "AGPL-3.0",
            "When it fits better": "A desktop interface for Claude Code sessions."
          }
        ],
        "note": "Licences and interfaces as listed in the PromptQuorum directory."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Archon free?",
            "a": "The software is MIT-licensed. Claude, Codex or any hosted model you connect is billed by that vendor."
          },
          {
            "q": "Does Archon run fully offline?",
            "a": "Archon itself runs on your machine. Claude and Codex use cloud services; local models are possible through Pi."
          },
          {
            "q": "Is it safe to run on any repository?",
            "a": "Treat it with care. The agent has file and shell access, and Pi also loads extensions found in the repository unless you disable them."
          },
          {
            "q": "How do I stop telemetry?",
            "a": "Set ARCHON_TELEMETRY_DISABLED=1 in your environment or in ~/.archon/.env, then check with archon telemetry status."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "**Archon suits developers who want the same plan, build and review steps every time they use a coding agent.** Run it where the agent is allowed to change and execute everything it can reach, ideally a separate machine or container, and switch telemetry off if you do not want it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official website](https://archon.diy/)",
          "[Security reference](https://archon.diy/reference/security/)",
          "[Installation](https://archon.diy/getting-started/installation/)",
          "[AI providers](https://archon.diy/getting-started/ai-assistants/)",
          "[Repository and README](https://github.com/coleam00/Archon)",
          "[Release v0.20.2](https://github.com/coleam00/Archon/releases/tag/v0.20.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI App Directory](/directory)",
          "[Dagu Review](/power-local-llm/dagu-review)",
          "[Emdash Review](/power-local-llm/emdash-review)",
          "[Local AI code and development tools compared](/power-local-llm/local-llm-code-development-compared)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Archon Review: Claude Runs Without Permission Prompts",
      "description": "Archon chains coding agents into YAML workflows on your machine. Claude nodes run with no permission prompts and usage events are on by default.",
      "url": "https://www.promptquorum.com/power-local-llm/archon-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who run AI coding agents in repeatable workflows"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Archon",
          "url": "https://archon.diy/",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "0.20.2",
          "license": "https://opensource.org/license/mit"
        },
        {
          "@type": "Thing",
          "name": "AI coding agent workflows"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/archon-review"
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
          "name": "Archon Review",
          "item": "https://www.promptquorum.com/power-local-llm/archon-review"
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
    "theme": "Coding Assistants",
    "title": "Archon im Check: Claude arbeitet ohne Rückfragen",
    "seoTitle": "Archon im Check: Claude arbeitet ohne Rückfragen",
    "intro": "[Archon](https://archon.diy/) ist ein kostenloses Werkzeug unter MIT-Lizenz vom GitHub-Konto coleam00. Es führt Coding-Agenten wie Claude Code, Codex und Pi durch Workflows, die du in YAML schreibst. Archon läuft auf deinem Rechner oder Server, die Agenten rufen den Modellanbieter auf, bei dem du dich anmeldest. Grundlage sind die offizielle Website, die Dokumentation und das Repository; PromptQuorum hat Archon nicht installiert oder getestet.",
    "metaDescription": "Archon verkettet Coding-Agenten in YAML-Workflows auf deinem Rechner. Claude arbeitet ohne Rückfragen, Nutzungsereignisse sind ab Werk aktiv.",
    "twitterDescription": "Archon steuert Coding-Agenten mit YAML-Workflows. Prüfe zuerst Berechtigungsmodus, Grenzen der Isolation und Telemetrie.",
    "audience": "Entwickler und kleine Teams, die bereits einen Coding-Agenten nutzen und feste Schritte, Prüfpunkte und Laufprotokolle wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Archon review",
    "targetKeywords": [
      "archon test",
      "archon coding agent workflow",
      "archon claude code",
      "archon lokales modell",
      "archon telemetrie",
      "archon installieren"
    ],
    "current_models_mentioned": [
      "Claude",
      "Codex",
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "x64 with AVX2",
      "ARM64"
    ],
    "leadAnswerBlock": "**Archon ist eine kostenlose Open-Source-Engine, die Coding-Agenten durch wiederholbare YAML-Workflows führt.** **Zuerst prüfen: Der Claude-Agent arbeitet ohne Berechtigungsabfragen, und ein Git-Worktree sperrt ihn nicht ein.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Archon mit lokalen Modellen?",
        "answer": "Ja, über den Anbieter Pi, der laut Dokumentation lokale Server wie LM Studio, Ollama und llama.cpp erreicht. Claude und Codex nutzen ihre eigenen Konten.",
        "bullets": [
          "Pi mit archon provider add pi hinzufügen.",
          "Lokale Endpunkte werden in der Modelldatei von Pi eingetragen.",
          "Claude und Codex musst du separat installieren und anmelden."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Archon?",
        "anchor": "what-is-archon"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "Archon ist eine Workflow-Engine, die KI-Coding-Agenten über Kommandozeile oder Web-Konsole steuert."
          },
          {
            "type": "plain-terms",
            "text": "Du beschreibst die Schritte einmal, etwa planen, bauen, testen und prüfen, und Archon führt sie mit deinem Agenten aus und hält an, wenn es deine Entscheidung braucht."
          }
        ],
        "items": [
          "Lizenz: MIT; Abos für Modelle oder Agenten bezahlst du beim Anbieter.",
          "Version 0.20.2 vom 19. Dezember 2026; Code-Commits folgten am 23. Dezember 2026.",
          "Installation unter macOS, Linux und Windows mit einem Befehl.",
          "Claude läuft im Modus bypassPermissions.",
          "Anonyme Nutzungsereignisse werden gesendet, bis du sie abschaltest."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat Archon nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Archon",
        "content": "**Lege fest, wo der Agent laufen darf, und setze den Telemetrie-Schalter vor dem ersten Workflow.**",
        "items": [
          "Berechtigungen: Laut [Sicherheitsdokumentation](https://archon.diy/reference/security/) startet Archon das Claude Code SDK im Modus bypassPermissions. Der Agent ändert Dateien und führt Befehle ohne Rückfrage aus.",
          "Isolation: Ein Git-Worktree hält Änderungen aus deinem Arbeitsverzeichnis fern, ist aber keine Sicherheits- oder Netzwerkgrenze. Befehle laufen auf dem Host. Ordnerprojekte laufen direkt im Ordner; Container sind optional.",
          "Agenten und Konten: Die Release-Dateien enthalten keine KI-Anbieter. Claude, Codex oder Pi fügst du hinzu und meldest dich jeweils separat an. Laut [Installationsseite](https://archon.diy/getting-started/installation/) brauchen die x64-Programme eine CPU mit AVX2.",
          "Telemetrie: Anonyme Ereignisse zu Workflows, Modellen und Ergebnissen sind ab Werk aktiv; laut Projekt werden weder Code noch Prompts oder Nachrichten gesendet. Abschalten mit ARCHON_TELEMETRY_DISABLED=1 oder DO_NOT_TRACK=1.",
          "Datenschutzseite: Auf archon.diy haben wir keine Datenschutzerklärung und keine Nutzungsbedingungen gefunden; die Liste der Telemetriedaten steht im README."
        ],
        "note": "Die Angaben beziehen sich auf Version 0.20.2 und die am 25. Dezember 2026 gelesene Dokumentation."
      },
      "overview": {
        "id": "what-is-archon",
        "title": "Was ist Archon?",
        "content": [
          "**Archon behandelt eine Programmieraufgabe als Graph aus Schritten: Agenten-Prompts, Shell- oder Skriptschritte und Punkte, an denen ein Mensch entscheidet.** Ein Lauf in einem Repository bekommt standardmäßig einen eigenen Git-Worktree und Branch.",
          "Das heutige Produkt unterscheidet sich vom ersten Archon, einem Python-Werkzeug für Aufgabenverwaltung und Retrieval, das auf einem [Archiv-Branch](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag) erhalten ist."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": [
          "**Installiere über die [offizielle Website](https://archon.diy/) oder lade eine Programmdatei aus dem [aktuellen Release](https://github.com/coleam00/Archon/releases/tag/v0.20.2).**"
        ],
        "columns": [
          "Quelle",
          "Wo"
        ],
        "rows": [
          {
            "Quelle": "Offizielle Website",
            "Wo": "[archon.diy](https://archon.diy/)"
          },
          {
            "Quelle": "macOS und Linux",
            "Wo": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "Quelle": "Windows (PowerShell)",
            "Wo": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "Quelle": "Homebrew",
            "Wo": "brew install coleam00/archon/archon"
          },
          {
            "Quelle": "Quellcode",
            "Wo": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        "note": "Bei Homebrew fügst du danach mit archon setup einen Anbieter hinzu. Lies ein Installationsskript, bevor du es an eine Shell weitergibst."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und lokale Modelle",
        "content": [
          "**Diese Funktionen dokumentiert das Projekt.**"
        ],
        "items": [
          "YAML-Workflows mit Schleifen, Freigabeschritten und fortsetzbaren Läufen.",
          "Kommandozeile und Web-Konsole (Start mit archon serve); SQLite-Installationen hören auf 127.0.0.1, solange du keinen Host setzt.",
          "Adapter für GitHub und Slack sowie eine REST-API.",
          "MCP-Server lassen sich für einzelne Workflow-Schritte angeben.",
          "Lokale Modelle über den [Anbieter Pi](https://archon.diy/getting-started/ai-assistants/), zum Beispiel Ollama, LM Studio oder llama.cpp.",
          "Standardmäßig SQLite, optional PostgreSQL; ein Docker-Image für den Serverbetrieb."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "Werkzeug",
          "Oberfläche",
          "Lizenz",
          "Wann es besser passt"
        ],
        "rows": [
          {
            "Werkzeug": "[Dagu](/de/power-local-llm/dagu-review)",
            "Oberfläche": "Desktop, Web, CLI",
            "Lizenz": "GPL 3.0",
            "Wann es besser passt": "Allgemeine geplante Jobs in YAML, nicht auf Coding-Agenten ausgerichtet."
          },
          {
            "Werkzeug": "[Kestra](/de/power-local-llm/kestra-review)",
            "Oberfläche": "Web, CLI",
            "Lizenz": "Apache-2.0",
            "Wann es besser passt": "Serverbasierte Orchestrierung wiederkehrender Daten- und Automatisierungsjobs."
          },
          {
            "Werkzeug": "[Emdash](/de/power-local-llm/emdash-review)",
            "Oberfläche": "Desktop",
            "Lizenz": "Apache-2.0",
            "Wann es besser passt": "Mehrere Coding-Agenten-CLIs nebeneinander in einem Desktop-Fenster."
          },
          {
            "Werkzeug": "[opcode](/de/power-local-llm/opcode-review)",
            "Oberfläche": "Desktop",
            "Lizenz": "AGPL-3.0",
            "Wann es besser passt": "Eine Desktop-Oberfläche für Claude-Code-Sitzungen."
          }
        ],
        "note": "Lizenzen und Oberflächen wie im PromptQuorum-Verzeichnis angegeben."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Archon kostenlos?",
            "a": "Die Software steht unter MIT-Lizenz. Claude, Codex oder ein anderes gehostetes Modell rechnet der jeweilige Anbieter ab."
          },
          {
            "q": "Läuft Archon komplett offline?",
            "a": "Archon selbst läuft auf deinem Rechner. Claude und Codex nutzen Cloud-Dienste; lokale Modelle sind über Pi möglich."
          },
          {
            "q": "Kann ich es auf jedem Repository laufen lassen?",
            "a": "Mit Vorsicht. Der Agent hat Zugriff auf Dateien und Shell, und Pi lädt auch Erweiterungen aus dem Repository, sofern du sie nicht abschaltest."
          },
          {
            "q": "Wie schalte ich die Telemetrie ab?",
            "a": "Setze ARCHON_TELEMETRY_DISABLED=1 in deiner Umgebung oder in ~/.archon/.env und prüfe mit archon telemetry status."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "**Archon passt zu Entwicklern, die bei jedem Einsatz eines Coding-Agenten dieselben Schritte für Planung, Umsetzung und Prüfung wollen.** Betreibe es dort, wo der Agent alles ändern und ausführen darf, was er erreicht, am besten auf einem separaten Rechner oder in einem Container, und schalte die Telemetrie ab, wenn du sie nicht willst."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Offizielle Website](https://archon.diy/)",
          "[Sicherheitsreferenz](https://archon.diy/reference/security/)",
          "[Installation](https://archon.diy/getting-started/installation/)",
          "[KI-Anbieter](https://archon.diy/getting-started/ai-assistants/)",
          "[Repository und README](https://github.com/coleam00/Archon)",
          "[Release v0.20.2](https://github.com/coleam00/Archon/releases/tag/v0.20.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Verzeichnis für lokale KI-Apps](/de/directory)",
          "[Dagu im Test](/de/power-local-llm/dagu-review)",
          "[Emdash im Test](/de/power-local-llm/emdash-review)",
          "[Werkzeuge für Code und Entwicklung mit lokaler KI im Vergleich](/de/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "Avis Archon : Claude agit sans demander d’autorisation",
    "seoTitle": "Avis Archon : Claude agit sans demander d’autorisation",
    "intro": "[Archon](https://archon.diy/) est un outil gratuit sous licence MIT, publié par le compte GitHub coleam00, qui fait exécuter à des agents de code comme Claude Code, Codex et Pi des workflows écrits en YAML. Il tourne sur votre machine ou votre serveur, tandis que les agents appellent le fournisseur de modèles auquel vous vous connectez. Cet avis repose sur le site officiel, la documentation et le dépôt ; PromptQuorum n’a ni installé ni testé Archon.",
    "metaDescription": "Archon enchaîne des agents de code dans des workflows YAML sur votre machine. Claude agit sans confirmation et la télémétrie est active par défaut.",
    "twitterDescription": "Archon pilote des agents de code avec des workflows YAML. Vérifiez d’abord les permissions, l’isolation et la télémétrie.",
    "audience": "Développeurs et petites équipes qui utilisent déjà un agent de code et veulent des étapes répétables, des points de validation et un historique.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Archon review",
    "targetKeywords": [
      "avis archon",
      "archon workflow agent de code",
      "archon claude code",
      "archon modèle local",
      "archon télémétrie",
      "installer archon"
    ],
    "current_models_mentioned": [
      "Claude",
      "Codex",
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "x64 with AVX2",
      "ARM64"
    ],
    "leadAnswerBlock": "**Archon est un moteur open source gratuit qui fait suivre aux agents de code des workflows YAML reproductibles.** **À vérifier en premier : son agent Claude agit sans demande d’autorisation, et un worktree git ne l’isole pas.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Archon fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui, via le fournisseur Pi, qui d’après la documentation atteint des serveurs locaux comme LM Studio, Ollama et llama.cpp. Claude et Codex utilisent leurs propres comptes.",
        "bullets": [
          "Ajoutez Pi avec archon provider add pi.",
          "Les points d’accès locaux se déclarent dans le fichier de modèles de Pi.",
          "Claude et Codex s’installent et se connectent à part."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’Archon ?",
        "anchor": "what-is-archon"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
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
            "text": "Archon est un moteur de workflows qui pilote des agents de code depuis le terminal ou une console web."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez les étapes une fois, par exemple planifier, construire, tester et relire, et Archon les exécute avec votre agent puis s’arrête quand votre décision est nécessaire."
          }
        ],
        "items": [
          "Licence MIT ; les abonnements aux modèles ou agents se paient chez leurs éditeurs.",
          "Version 0.20.2 du 19 décembre 2026 ; des commits de code ont suivi le 23 décembre 2026.",
          "Installation en une commande sur macOS, Linux et Windows.",
          "Claude tourne en mode bypassPermissions.",
          "Des événements d’usage anonymes sont envoyés tant que vous ne les désactivez pas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site officiel, la documentation et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Archon."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Archon",
        "content": "**Décidez où l’agent peut s’exécuter et réglez la télémétrie avant le premier workflow.**",
        "items": [
          "Permissions : selon la [documentation de sécurité](https://archon.diy/reference/security/), Archon lance le SDK de Claude Code en mode bypassPermissions. L’agent modifie des fichiers et exécute des commandes sans demander.",
          "Isolation : un worktree git garde les modifications hors de votre copie de travail, mais ce n’est pas une barrière de sécurité ni réseau. Les commandes tournent sur la machine hôte. Les projets dossier s’exécutent sur place ; le conteneur est optionnel.",
          "Agents et comptes : les binaires publiés n’incluent aucun fournisseur d’IA. Vous ajoutez Claude, Codex ou Pi et vous connectez à chacun. La [page d’installation](https://archon.diy/getting-started/installation/) indique que les binaires x64 exigent un processeur avec AVX2.",
          "Télémétrie : des événements anonymes sur les workflows, les modèles et les résultats sont actifs par défaut ; le projet indique ne pas envoyer le code, les prompts ni les messages. Désactivez-les avec ARCHON_TELEMETRY_DISABLED=1 ou DO_NOT_TRACK=1.",
          "Confidentialité : nous n’avons trouvé ni politique de confidentialité ni conditions sur archon.diy ; la liste de la télémétrie figure dans le README."
        ],
        "note": "Ces points concernent la version 0.20.2 et la documentation lue le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-archon",
        "title": "Qu’est-ce qu’Archon ?",
        "content": [
          "**Archon traite une tâche de code comme un graphe d’étapes : prompts d’agent, étapes shell ou script et points où une personne décide.** Par défaut, une exécution sur un dépôt obtient son propre worktree et sa branche.",
          "Le produit actuel diffère du premier Archon, un outil Python de gestion de tâches et de recherche documentaire conservé sur une [branche d’archive](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Installez depuis le [site officiel](https://archon.diy/) ou prenez un binaire de la [dernière version](https://github.com/coleam00/Archon/releases/tag/v0.20.2).**"
        ],
        "columns": [
          "Source",
          "Où"
        ],
        "rows": [
          {
            "Source": "Site officiel",
            "Où": "[archon.diy](https://archon.diy/)"
          },
          {
            "Source": "macOS et Linux",
            "Où": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "Source": "Windows (PowerShell)",
            "Où": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "Source": "Homebrew",
            "Où": "brew install coleam00/archon/archon"
          },
          {
            "Source": "Code source",
            "Où": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        "note": "Avec Homebrew, ajoutez ensuite un fournisseur avec archon setup. Lisez un script d’installation avant de le transmettre à un shell."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et modèles locaux",
        "content": [
          "**Le projet documente ces fonctions.**"
        ],
        "items": [
          "Workflows YAML avec boucles, étapes de validation et reprise des exécutions.",
          "Ligne de commande et console web lancée avec archon serve ; les installations SQLite écoutent sur 127.0.0.1 tant qu’aucun hôte n’est défini.",
          "Adaptateurs GitHub et Slack, et une API REST.",
          "Des serveurs MCP peuvent être déclarés pour des étapes précises.",
          "Modèles locaux via le [fournisseur Pi](https://archon.diy/getting-started/ai-assistants/), par exemple Ollama, LM Studio ou llama.cpp.",
          "SQLite par défaut, PostgreSQL en option ; une image Docker pour un serveur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Interface",
          "Licence",
          "Quand le préférer"
        ],
        "rows": [
          {
            "Outil": "[Dagu](/fr/power-local-llm/dagu-review)",
            "Interface": "Desktop, Web, CLI",
            "Licence": "GPL 3.0",
            "Quand le préférer": "Tâches planifiées générales en YAML, sans priorité aux agents de code."
          },
          {
            "Outil": "[Kestra](/fr/power-local-llm/kestra-review)",
            "Interface": "Web, CLI",
            "Licence": "Apache-2.0",
            "Quand le préférer": "Orchestration sur serveur de traitements de données et d’automatisations récurrents."
          },
          {
            "Outil": "[Emdash](/fr/power-local-llm/emdash-review)",
            "Interface": "Desktop",
            "Licence": "Apache-2.0",
            "Quand le préférer": "Plusieurs agents de code en parallèle dans une application de bureau."
          },
          {
            "Outil": "[opcode](/fr/power-local-llm/opcode-review)",
            "Interface": "Desktop",
            "Licence": "AGPL-3.0",
            "Quand le préférer": "Une interface de bureau pour les sessions Claude Code."
          }
        ],
        "note": "Licences et interfaces telles qu’indiquées dans l’annuaire PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Archon est-il gratuit ?",
            "a": "Le logiciel est sous licence MIT. Claude, Codex ou tout modèle hébergé est facturé par son éditeur."
          },
          {
            "q": "Archon fonctionne-t-il entièrement hors ligne ?",
            "a": "Archon tourne sur votre machine. Claude et Codex utilisent des services en ligne ; des modèles locaux sont possibles via Pi."
          },
          {
            "q": "Peut-on le lancer sur n’importe quel dépôt ?",
            "a": "Avec prudence. L’agent accède aux fichiers et au shell, et Pi charge aussi les extensions présentes dans le dépôt sauf si vous les désactivez."
          },
          {
            "q": "Comment couper la télémétrie ?",
            "a": "Définissez ARCHON_TELEMETRY_DISABLED=1 dans votre environnement ou dans ~/.archon/.env, puis vérifiez avec archon telemetry status."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "**Archon convient aux développeurs qui veulent les mêmes étapes de plan, de construction et de relecture à chaque usage d’un agent de code.** Exécutez-le là où l’agent a le droit de modifier et de lancer tout ce qu’il atteint, idéalement une machine séparée ou un conteneur, et coupez la télémétrie si vous n’en voulez pas."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site officiel](https://archon.diy/)",
          "[Référence de sécurité](https://archon.diy/reference/security/)",
          "[Installation](https://archon.diy/getting-started/installation/)",
          "[Fournisseurs d’IA](https://archon.diy/getting-started/ai-assistants/)",
          "[Dépôt et README](https://github.com/coleam00/Archon)",
          "[Version 0.20.2](https://github.com/coleam00/Archon/releases/tag/v0.20.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Annuaire des applications d’IA locale](/fr/directory)",
          "[Avis Dagu](/fr/power-local-llm/dagu-review)",
          "[Avis Emdash](/fr/power-local-llm/emdash-review)",
          "[Comparatif des outils de code et de développement en IA locale](/fr/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "Análisis de Archon: Claude actúa sin pedir permiso",
    "seoTitle": "Análisis de Archon: Claude actúa sin pedir permiso",
    "intro": "[Archon](https://archon.diy/) es una herramienta gratuita con licencia MIT, publicada por la cuenta de GitHub coleam00, que hace que agentes de código como Claude Code, Codex y Pi sigan flujos escritos en YAML. Se ejecuta en tu equipo o servidor, mientras los agentes llaman al proveedor de modelos en el que inicias sesión. Este análisis se basa en la web oficial, la documentación y el repositorio; PromptQuorum no ha instalado ni probado Archon.",
    "metaDescription": "Archon encadena agentes de código en flujos YAML en tu equipo. Claude actúa sin pedir confirmación y la telemetría viene activada por defecto.",
    "twitterDescription": "Archon dirige agentes de código con flujos YAML. Revisa antes los permisos, el aislamiento y la telemetría.",
    "audience": "Desarrolladores y equipos pequeños que ya usan un agente de código y quieren pasos repetibles, puntos de revisión y registro de ejecuciones.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Archon review",
    "targetKeywords": [
      "análisis archon",
      "archon flujos agente de código",
      "archon claude code",
      "archon modelo local",
      "archon telemetría",
      "instalar archon"
    ],
    "current_models_mentioned": [
      "Claude",
      "Codex",
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "x64 with AVX2",
      "ARM64"
    ],
    "leadAnswerBlock": "**Archon es un motor gratuito de código abierto que hace que los agentes de código sigan flujos YAML repetibles.** **Lo primero que revisar: su agente Claude actúa sin pedir permiso y un worktree de git no lo aísla.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Archon funciona con modelos locales?",
        "answer": "Sí, mediante el proveedor Pi, que según la documentación llega a servidores locales como LM Studio, Ollama y llama.cpp. Claude y Codex usan sus propias cuentas.",
        "bullets": [
          "Añade Pi con archon provider add pi.",
          "Los puntos de acceso locales se declaran en el archivo de modelos de Pi.",
          "Claude y Codex se instalan y conectan por separado."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Archon?",
        "anchor": "what-is-archon"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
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
            "text": "Archon es un motor de flujos que maneja agentes de código desde la terminal o una consola web."
          },
          {
            "type": "plain-terms",
            "text": "Describes los pasos una vez, por ejemplo planificar, construir, probar y revisar, y Archon los ejecuta con tu agente y se detiene cuando necesita tu decisión."
          }
        ],
        "items": [
          "Licencia MIT; las suscripciones de modelos o agentes se pagan a sus proveedores.",
          "Versión 0.20.2 del 19 de diciembre de 2026; hubo commits de código el 23 de diciembre de 2026.",
          "Se instala con un comando en macOS, Linux y Windows.",
          "Claude se ejecuta en modo bypassPermissions.",
          "Se envían eventos de uso anónimos salvo que los desactives."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web oficial, la documentación y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Archon."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Archon",
        "content": "**Decide dónde puede ejecutarse el agente y ajusta la telemetría antes del primer flujo.**",
        "items": [
          "Permisos: según la [documentación de seguridad](https://archon.diy/reference/security/), Archon ejecuta el SDK de Claude Code en modo bypassPermissions. El agente cambia archivos y ejecuta comandos sin preguntar.",
          "Aislamiento: un worktree de git mantiene los cambios fuera de tu copia de trabajo, pero no es una barrera de seguridad ni de red. Los comandos se ejecutan en el equipo anfitrión. Los proyectos de carpeta corren en su sitio; el contenedor es opcional.",
          "Agentes y cuentas: los binarios publicados no incluyen proveedores de IA. Añades Claude, Codex o Pi e inicias sesión en cada uno. La [página de instalación](https://archon.diy/getting-started/installation/) indica que los binarios x64 necesitan una CPU con AVX2.",
          "Telemetría: los eventos anónimos sobre flujos, modelos y resultados vienen activados; según el proyecto no se envían código, prompts ni mensajes. Desactívalos con ARCHON_TELEMETRY_DISABLED=1 o DO_NOT_TRACK=1.",
          "Privacidad: no encontramos política de privacidad ni condiciones en archon.diy; la lista de telemetría está en el README."
        ],
        "note": "Estos puntos se refieren a la versión 0.20.2 y a la documentación leída el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-archon",
        "title": "¿Qué es Archon?",
        "content": [
          "**Archon trata una tarea de programación como un grafo de pasos: prompts de agente, pasos de shell o script y momentos en los que decide una persona.** Por defecto, cada ejecución sobre un repositorio recibe su propio worktree y rama.",
          "El producto actual es distinto del primer Archon, una herramienta en Python de gestión de tareas y recuperación que se conserva en una [rama de archivo](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Instálalo desde la [web oficial](https://archon.diy/) o descarga un binario de la [última versión](https://github.com/coleam00/Archon/releases/tag/v0.20.2).**"
        ],
        "columns": [
          "Fuente",
          "Dónde"
        ],
        "rows": [
          {
            "Fuente": "Web oficial",
            "Dónde": "[archon.diy](https://archon.diy/)"
          },
          {
            "Fuente": "macOS y Linux",
            "Dónde": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "Fuente": "Windows (PowerShell)",
            "Dónde": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "Fuente": "Homebrew",
            "Dónde": "brew install coleam00/archon/archon"
          },
          {
            "Fuente": "Código fuente",
            "Dónde": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        "note": "Con Homebrew, añade después un proveedor con archon setup. Lee un script de instalación antes de pasarlo a una shell."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y modelos locales",
        "content": [
          "**El proyecto documenta estas funciones.**"
        ],
        "items": [
          "Flujos YAML con bucles, pasos de aprobación y ejecuciones reanudables.",
          "Línea de comandos y consola web iniciada con archon serve; las instalaciones con SQLite escuchan en 127.0.0.1 salvo que definas un host.",
          "Adaptadores para GitHub y Slack, y una API REST.",
          "Se pueden declarar servidores MCP para pasos concretos.",
          "Modelos locales mediante el [proveedor Pi](https://archon.diy/getting-started/ai-assistants/), por ejemplo Ollama, LM Studio o llama.cpp.",
          "SQLite por defecto y PostgreSQL opcional; imagen Docker para servidores."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Interfaz",
          "Licencia",
          "Cuándo encaja mejor"
        ],
        "rows": [
          {
            "Herramienta": "[Dagu](/es/power-local-llm/dagu-review)",
            "Interfaz": "Desktop, Web, CLI",
            "Licencia": "GPL 3.0",
            "Cuándo encaja mejor": "Tareas programadas generales en YAML, sin centrarse en agentes de código."
          },
          {
            "Herramienta": "[Kestra](/es/power-local-llm/kestra-review)",
            "Interfaz": "Web, CLI",
            "Licencia": "Apache-2.0",
            "Cuándo encaja mejor": "Orquestación en servidor de trabajos recurrentes de datos y automatización."
          },
          {
            "Herramienta": "[Emdash](/es/power-local-llm/emdash-review)",
            "Interfaz": "Desktop",
            "Licencia": "Apache-2.0",
            "Cuándo encaja mejor": "Varios agentes de código en paralelo en una aplicación de escritorio."
          },
          {
            "Herramienta": "[opcode](/es/power-local-llm/opcode-review)",
            "Interfaz": "Desktop",
            "Licencia": "AGPL-3.0",
            "Cuándo encaja mejor": "Una interfaz de escritorio para las sesiones de Claude Code."
          }
        ],
        "note": "Licencias e interfaces según el directorio de PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Archon es gratis?",
            "a": "El software tiene licencia MIT. Claude, Codex o cualquier modelo alojado lo factura su proveedor."
          },
          {
            "q": "¿Funciona Archon totalmente sin conexión?",
            "a": "Archon se ejecuta en tu equipo. Claude y Codex usan servicios en la nube; los modelos locales son posibles con Pi."
          },
          {
            "q": "¿Puedo usarlo en cualquier repositorio?",
            "a": "Con cuidado. El agente accede a archivos y shell, y Pi también carga las extensiones del repositorio salvo que las desactives."
          },
          {
            "q": "¿Cómo desactivo la telemetría?",
            "a": "Define ARCHON_TELEMETRY_DISABLED=1 en tu entorno o en ~/.archon/.env y compruébalo con archon telemetry status."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "**Archon encaja con desarrolladores que quieren los mismos pasos de plan, construcción y revisión cada vez que usan un agente de código.** Ejecútalo donde el agente pueda cambiar y lanzar todo lo que alcance, idealmente una máquina aparte o un contenedor, y desactiva la telemetría si no la quieres."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web oficial](https://archon.diy/)",
          "[Referencia de seguridad](https://archon.diy/reference/security/)",
          "[Instalación](https://archon.diy/getting-started/installation/)",
          "[Proveedores de IA](https://archon.diy/getting-started/ai-assistants/)",
          "[Repositorio y README](https://github.com/coleam00/Archon)",
          "[Versión 0.20.2](https://github.com/coleam00/Archon/releases/tag/v0.20.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Directorio de aplicaciones de IA local](/es/directory)",
          "[Análisis de Dagu](/es/power-local-llm/dagu-review)",
          "[Análisis de Emdash](/es/power-local-llm/emdash-review)",
          "[Comparativa de herramientas de código y desarrollo con IA local](/es/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "Análise do Archon: Claude age sem pedir permissão",
    "seoTitle": "Análise do Archon: Claude age sem pedir permissão",
    "intro": "O [Archon](https://archon.diy/) é uma ferramenta gratuita com licença MIT, publicada pela conta coleam00 no GitHub, que faz agentes de código como Claude Code, Codex e Pi seguirem fluxos escritos em YAML. Ele roda na sua máquina ou servidor, enquanto os agentes chamam o provedor de modelos em que você entra. Esta análise se baseia no site oficial, na documentação e no repositório; o PromptQuorum não instalou nem testou o Archon.",
    "metaDescription": "O Archon encadeia agentes de código em fluxos YAML na sua máquina. O Claude age sem pedir confirmação e a telemetria vem ativada por padrão.",
    "twitterDescription": "O Archon conduz agentes de código com fluxos YAML. Verifique antes as permissões, o isolamento e a telemetria.",
    "audience": "Desenvolvedores e equipes pequenas que já usam um agente de código e querem etapas repetíveis, pontos de revisão e histórico de execuções.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Archon review",
    "targetKeywords": [
      "análise archon",
      "archon fluxo agente de código",
      "archon claude code",
      "archon modelo local",
      "archon telemetria",
      "instalar archon"
    ],
    "current_models_mentioned": [
      "Claude",
      "Codex",
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "x64 with AVX2",
      "ARM64"
    ],
    "leadAnswerBlock": "**O Archon é um motor gratuito e de código aberto que faz agentes de código seguirem fluxos YAML repetíveis.** **O que verificar primeiro: o agente Claude age sem pedir permissão, e um worktree do git não o isola.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Archon funciona com modelos locais?",
        "answer": "Sim, pelo provedor Pi, que segundo a documentação alcança servidores locais como LM Studio, Ollama e llama.cpp. Claude e Codex usam suas próprias contas.",
        "bullets": [
          "Adicione o Pi com archon provider add pi.",
          "Os endpoints locais são registrados no arquivo de modelos do Pi.",
          "Claude e Codex são instalados e conectados à parte."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Archon?",
        "anchor": "what-is-archon"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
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
        "label": "Leia também",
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
            "text": "O Archon é um motor de fluxos que comanda agentes de código pelo terminal ou por um console web."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve as etapas uma vez, por exemplo planejar, construir, testar e revisar, e o Archon as executa com seu agente e para quando precisa da sua decisão."
          }
        ],
        "items": [
          "Licença MIT; assinaturas de modelos ou agentes são pagas aos fornecedores.",
          "Versão 0.20.2 de 19 de dezembro de 2026; houve commits de código em 23 de dezembro de 2026.",
          "Instala com um comando em macOS, Linux e Windows.",
          "O Claude roda no modo bypassPermissions.",
          "Eventos anônimos de uso são enviados até você desativá-los."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site oficial, na documentação e no repositório, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Archon."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Archon",
        "content": "**Decida onde o agente pode rodar e ajuste a telemetria antes do primeiro fluxo.**",
        "items": [
          "Permissões: segundo a [documentação de segurança](https://archon.diy/reference/security/), o Archon executa o SDK do Claude Code no modo bypassPermissions. O agente altera arquivos e executa comandos sem perguntar.",
          "Isolamento: um worktree do git mantém as alterações fora da sua cópia de trabalho, mas não é uma barreira de segurança nem de rede. Os comandos rodam no próprio computador. Projetos de pasta rodam no local; o contêiner é opcional.",
          "Agentes e contas: os binários publicados não trazem provedores de IA. Você adiciona Claude, Codex ou Pi e entra em cada um. A [página de instalação](https://archon.diy/getting-started/installation/) informa que os binários x64 exigem CPU com AVX2.",
          "Telemetria: eventos anônimos sobre fluxos, modelos e resultados vêm ativados; segundo o projeto, código, prompts e mensagens não são enviados. Desative com ARCHON_TELEMETRY_DISABLED=1 ou DO_NOT_TRACK=1.",
          "Privacidade: não encontramos política de privacidade nem termos em archon.diy; a lista da telemetria está no README."
        ],
        "note": "Esses pontos se referem à versão 0.20.2 e à documentação lida em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-archon",
        "title": "O que é o Archon?",
        "content": [
          "**O Archon trata uma tarefa de programação como um grafo de etapas: prompts de agente, etapas de shell ou script e pontos em que uma pessoa decide.** Por padrão, cada execução em um repositório ganha worktree e branch próprios.",
          "O produto atual é diferente do primeiro Archon, uma ferramenta em Python de gestão de tarefas e recuperação mantida em um [branch de arquivo](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**Instale pelo [site oficial](https://archon.diy/) ou baixe um binário da [versão mais recente](https://github.com/coleam00/Archon/releases/tag/v0.20.2).**"
        ],
        "columns": [
          "Fonte",
          "Onde"
        ],
        "rows": [
          {
            "Fonte": "Site oficial",
            "Onde": "[archon.diy](https://archon.diy/)"
          },
          {
            "Fonte": "macOS e Linux",
            "Onde": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "Fonte": "Windows (PowerShell)",
            "Onde": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "Fonte": "Homebrew",
            "Onde": "brew install coleam00/archon/archon"
          },
          {
            "Fonte": "Código-fonte",
            "Onde": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        "note": "Com o Homebrew, adicione depois um provedor com archon setup. Leia um script de instalação antes de enviá-lo a um shell."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e modelos locais",
        "content": [
          "**O projeto documenta estes recursos.**"
        ],
        "items": [
          "Fluxos YAML com laços, etapas de aprovação e execuções que podem ser retomadas.",
          "Linha de comando e console web iniciado com archon serve; instalações com SQLite escutam em 127.0.0.1 se nenhum host for definido.",
          "Adaptadores para GitHub e Slack, e uma API REST.",
          "É possível declarar servidores MCP para etapas específicas.",
          "Modelos locais pelo [provedor Pi](https://archon.diy/getting-started/ai-assistants/), por exemplo Ollama, LM Studio ou llama.cpp.",
          "SQLite por padrão e PostgreSQL opcional; imagem Docker para servidores."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Interface",
          "Licença",
          "Quando combina mais"
        ],
        "rows": [
          {
            "Ferramenta": "[Dagu](/pt/power-local-llm/dagu-review)",
            "Interface": "Desktop, Web, CLI",
            "Licença": "GPL 3.0",
            "Quando combina mais": "Tarefas agendadas gerais em YAML, sem foco em agentes de código."
          },
          {
            "Ferramenta": "[Kestra](/pt/power-local-llm/kestra-review)",
            "Interface": "Web, CLI",
            "Licença": "Apache-2.0",
            "Quando combina mais": "Orquestração em servidor de rotinas recorrentes de dados e automação."
          },
          {
            "Ferramenta": "[Emdash](/pt/power-local-llm/emdash-review)",
            "Interface": "Desktop",
            "Licença": "Apache-2.0",
            "Quando combina mais": "Vários agentes de código lado a lado em um aplicativo de desktop."
          },
          {
            "Ferramenta": "[opcode](/pt/power-local-llm/opcode-review)",
            "Interface": "Desktop",
            "Licença": "AGPL-3.0",
            "Quando combina mais": "Uma interface de desktop para sessões do Claude Code."
          }
        ],
        "note": "Licenças e interfaces conforme o diretório do PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Archon é gratuito?",
            "a": "O software tem licença MIT. Claude, Codex ou qualquer modelo hospedado é cobrado pelo respectivo fornecedor."
          },
          {
            "q": "O Archon funciona totalmente offline?",
            "a": "O Archon roda na sua máquina. Claude e Codex usam serviços em nuvem; modelos locais são possíveis com o Pi."
          },
          {
            "q": "Posso usá-lo em qualquer repositório?",
            "a": "Com cuidado. O agente acessa arquivos e shell, e o Pi também carrega extensões do repositório, a menos que você as desative."
          },
          {
            "q": "Como desativo a telemetria?",
            "a": "Defina ARCHON_TELEMETRY_DISABLED=1 no ambiente ou em ~/.archon/.env e confira com archon telemetry status."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "**O Archon combina com desenvolvedores que querem as mesmas etapas de plano, construção e revisão sempre que usam um agente de código.** Rode-o onde o agente possa alterar e executar tudo o que alcançar, de preferência em máquina separada ou contêiner, e desative a telemetria se não a quiser."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site oficial](https://archon.diy/)",
          "[Referência de segurança](https://archon.diy/reference/security/)",
          "[Instalação](https://archon.diy/getting-started/installation/)",
          "[Provedores de IA](https://archon.diy/getting-started/ai-assistants/)",
          "[Repositório e README](https://github.com/coleam00/Archon)",
          "[Versão 0.20.2](https://github.com/coleam00/Archon/releases/tag/v0.20.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Diretório de apps de IA local](/pt/directory)",
          "[Análise do Dagu](/pt/power-local-llm/dagu-review)",
          "[Análise do Emdash](/pt/power-local-llm/emdash-review)",
          "[Comparativo de ferramentas de código e desenvolvimento com IA local](/pt/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "Archonレビュー：Claudeは確認なしで実行される",
    "seoTitle": "Archonレビュー：Claudeは確認なしで実行される",
    "intro": "[Archon](https://archon.diy/)は、GitHubアカウントcoleam00が公開するMITライセンスの無料ツールです。Claude Code、Codex、Piといったコーディングエージェントを、YAMLで書いたワークフローに沿って動かします。Archon自体は自分のPCやサーバーで動き、エージェントはサインインしたモデル提供元を呼び出します。本レビューは公式サイト、ドキュメント、リポジトリに基づいており、PromptQuorumはArchonをインストールもテストもしていません。",
    "metaDescription": "Archonはコーディングエージェントを手元のYAMLワークフローでつなぐツールです。Claudeは許可確認なしで動き、利用状況の送信は初期状態で有効です。",
    "twitterDescription": "ArchonはYAMLワークフローでコーディングエージェントを動かします。権限モード、分離の限界、テレメトリを先に確認してください。",
    "audience": "すでにコーディングエージェントを使っていて、手順の再現性、承認ポイント、実行記録がほしい開発者や小規模チーム。",
    "readTime": "6分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Archon review",
    "targetKeywords": [
      "archon レビュー",
      "archon コーディングエージェント ワークフロー",
      "archon claude code",
      "archon ローカルモデル",
      "archon テレメトリ",
      "archon インストール"
    ],
    "current_models_mentioned": [
      "Claude",
      "Codex",
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "x64 with AVX2",
      "ARM64"
    ],
    "leadAnswerBlock": "**Archonは、コーディングエージェントを再現可能なYAMLワークフローで動かす無料のオープンソースエンジンです。** **最初に確認したい点は、Claudeエージェントが許可確認なしで動作し、git worktreeでは隔離されないことです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Archonはローカルモデルで使えますか？",
        "answer": "はい。Piプロバイダー経由で、ドキュメントによればLM Studio、Ollama、llama.cppなどのローカルサーバーに接続できます。ClaudeとCodexはそれぞれのアカウントを使います。",
        "bullets": [
          "archon provider add piでPiを追加します。",
          "ローカルの接続先はPiのモデル設定ファイルに登録します。",
          "ClaudeとCodexは別途インストールしてサインインします。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐに答え",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Archonとは",
        "anchor": "what-is-archon"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Archonは、ターミナルやWebコンソールからAIコーディングエージェントを動かすワークフローエンジンです。"
          },
          {
            "type": "plain-terms",
            "text": "計画、実装、テスト、レビューなどの手順を一度書けば、Archonがエージェントを使って実行し、判断が必要なところで止まります。"
          }
        ],
        "items": [
          "ライセンスはMIT。モデルやエージェントの利用料は各社への支払いです。",
          "バージョン0.20.2は2026年12月19日公開。12月23日にもコードのコミットがあります。",
          "macOS、Linux、Windowsにコマンド1つで導入できます。",
          "ClaudeはbypassPermissionsモードで動きます。",
          "匿名の利用イベントは無効にするまで送信されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Archonをインストールする前に",
        "content": "**エージェントを動かしてよい場所を決め、最初のワークフローの前にテレメトリを設定してください。**",
        "items": [
          "権限：[セキュリティ文書](https://archon.diy/reference/security/)によると、ArchonはClaude Code SDKをbypassPermissionsモードで実行します。エージェントは確認せずにファイルを変更し、コマンドを実行します。",
          "分離：git worktreeは変更を作業コピーから分けますが、セキュリティやネットワークの境界ではありません。コマンドはホスト上で動きます。フォルダープロジェクトはその場で実行され、コンテナ分離は任意設定です。",
          "エージェントとアカウント：配布バイナリにAIプロバイダーは含まれません。Claude、Codex、Piを追加して個別にサインインします。[インストールページ](https://archon.diy/getting-started/installation/)によると、x64版はAVX2対応CPUが必要です。",
          "テレメトリ：ワークフロー、モデル、結果に関する匿名イベントは初期状態で有効です。プロジェクトはコード、プロンプト、メッセージを送らないとしています。ARCHON_TELEMETRY_DISABLED=1かDO_NOT_TRACK=1で停止できます。",
          "プライバシー：archon.diyにプライバシーポリシーや利用規約は見つかりませんでした。送信項目の一覧はREADMEにあります。"
        ],
        "note": "バージョン0.20.2と2026年12月25日に確認した文書に基づく内容です。"
      },
      "overview": {
        "id": "what-is-archon",
        "title": "Archonとは",
        "content": [
          "**Archonは開発タスクを手順のグラフとして扱います。エージェントへの指示、シェルやスクリプトの処理、人が判断する地点で構成されます。** リポジトリに対する実行には、標準で専用のworktreeとブランチが作られます。",
          "現在の製品は、タスク管理と検索拡張のためのPython製だった初代Archonとは別物です。初代は[アーカイブブランチ](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)に残されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[公式サイト](https://archon.diy/)からインストールするか、[最新リリース](https://github.com/coleam00/Archon/releases/tag/v0.20.2)のバイナリを取得します。**"
        ],
        "columns": [
          "入手元",
          "場所"
        ],
        "rows": [
          {
            "入手元": "公式サイト",
            "場所": "[archon.diy](https://archon.diy/)"
          },
          {
            "入手元": "macOSとLinux",
            "場所": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "入手元": "Windows（PowerShell）",
            "場所": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "入手元": "Homebrew",
            "場所": "brew install coleam00/archon/archon"
          },
          {
            "入手元": "ソースコード",
            "場所": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        "note": "Homebrewの場合は、その後archon setupでプロバイダーを追加します。インストールスクリプトはシェルに渡す前に内容を確認してください。"
      },
      "features": {
        "id": "key-features",
        "title": "機能とローカルモデル",
        "content": [
          "**プロジェクトは次の機能を説明しています。**"
        ],
        "items": [
          "繰り返し、承認ステップ、再開できる実行に対応したYAMLワークフロー。",
          "コマンドラインとarchon serveで起動するWebコンソール。SQLite構成はホストを指定しない限り127.0.0.1で待ち受けます。",
          "GitHubとSlackのアダプター、REST API。",
          "ステップごとにMCPサーバーを指定できます。",
          "[Piプロバイダー](https://archon.diy/getting-started/ai-assistants/)経由のローカルモデル（Ollama、LM Studio、llama.cppなど）。",
          "標準はSQLite、PostgreSQLも選択可能。サーバー向けのDockerイメージあり。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "ツール",
          "画面",
          "ライセンス",
          "向いている場面"
        ],
        "rows": [
          {
            "ツール": "[Dagu](/ja/power-local-llm/dagu-review)",
            "画面": "Desktop, Web, CLI",
            "ライセンス": "GPL 3.0",
            "向いている場面": "コーディングエージェントに限らない、YAMLでの定期ジョブ全般。"
          },
          {
            "ツール": "[Kestra](/ja/power-local-llm/kestra-review)",
            "画面": "Web, CLI",
            "ライセンス": "Apache-2.0",
            "向いている場面": "サーバーで定期的なデータ処理や自動化を管理したい場合。"
          },
          {
            "ツール": "[Emdash](/ja/power-local-llm/emdash-review)",
            "画面": "Desktop",
            "ライセンス": "Apache-2.0",
            "向いている場面": "複数のコーディングエージェントをデスクトップで並行して使う場合。"
          },
          {
            "ツール": "[opcode](/ja/power-local-llm/opcode-review)",
            "画面": "Desktop",
            "ライセンス": "AGPL-3.0",
            "向いている場面": "Claude Codeのセッションをデスクトップ画面で扱う場合。"
          }
        ],
        "note": "ライセンスと画面はPromptQuorumのディレクトリ掲載内容です。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Archonは無料ですか？",
            "a": "ソフトウェアはMITライセンスです。ClaudeやCodex、その他のホスト型モデルは各社が課金します。"
          },
          {
            "q": "完全にオフラインで動きますか？",
            "a": "Archon自体は手元で動きます。ClaudeとCodexはクラウドを使い、ローカルモデルはPi経由で利用できます。"
          },
          {
            "q": "どのリポジトリでも実行してよいですか？",
            "a": "注意が必要です。エージェントはファイルとシェルにアクセスでき、Piは無効にしない限りリポジトリ内の拡張も読み込みます。"
          },
          {
            "q": "テレメトリを止めるには？",
            "a": "環境変数か~/.archon/.envにARCHON_TELEMETRY_DISABLED=1を設定し、archon telemetry statusで確認します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "**コーディングエージェントを使うたびに、同じ計画、実装、レビューの手順を踏みたい開発者に向いています。** エージェントが届く範囲を自由に変更、実行してよい環境、できれば専用機かコンテナで動かし、不要ならテレメトリを止めてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://archon.diy/)",
          "[セキュリティ資料](https://archon.diy/reference/security/)",
          "[インストール](https://archon.diy/getting-started/installation/)",
          "[AIプロバイダー](https://archon.diy/getting-started/ai-assistants/)",
          "[リポジトリとREADME](https://github.com/coleam00/Archon)",
          "[リリースv0.20.2](https://github.com/coleam00/Archon/releases/tag/v0.20.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIアプリディレクトリ](/ja/directory)",
          "[Daguレビュー](/ja/power-local-llm/dagu-review)",
          "[Emdashレビュー](/ja/power-local-llm/emdash-review)",
          "[ローカルAIのコード・開発ツール比較](/ja/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "Archon 评测：Claude 运行时不弹权限确认",
    "seoTitle": "Archon 评测：Claude 运行时不弹权限确认",
    "intro": "[Archon](https://archon.diy/) 是 GitHub 账号 coleam00 发布的免费工具，采用 MIT 许可证。它让 Claude Code、Codex 和 Pi 等编程代理按你用 YAML 编写的工作流执行。Archon 本身运行在你的电脑或服务器上，代理则调用你登录的模型提供商。本评测依据官网、文档和代码仓库；PromptQuorum 未安装或测试过 Archon。",
    "metaDescription": "Archon 在你的电脑上用 YAML 工作流串联编程代理。Claude 节点执行命令不弹出任何权限确认，匿名使用事件上报默认开启，安装前请先检查隔离方式与遥测开关。",
    "twitterDescription": "Archon 用 YAML 工作流驱动编程代理。安装前请先确认权限模式、隔离边界和遥测开关。",
    "audience": "已经在用编程代理、希望步骤可重复、有人工确认点和运行记录的开发者和小团队。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Archon review",
    "targetKeywords": [
      "archon 评测",
      "archon 编程代理 工作流",
      "archon claude code",
      "archon 本地模型",
      "archon 遥测",
      "archon 安装"
    ],
    "current_models_mentioned": [
      "Claude",
      "Codex",
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "x64 with AVX2",
      "ARM64"
    ],
    "leadAnswerBlock": "**Archon 是一款免费开源引擎，让编程代理按可重复的 YAML 工作流执行。** **首先要确认的一点：其中的 Claude 代理运行时不请求权限，git worktree 也不能起到沙箱作用。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Archon 能用本地模型吗？",
        "answer": "可以，通过 Pi 提供商。文档称它能连接 LM Studio、Ollama 和 llama.cpp 等本地服务。Claude 和 Codex 使用各自的账号。",
        "bullets": [
          "用 archon provider add pi 添加 Pi。",
          "本地端点登记在 Pi 自己的模型文件中。",
          "Claude 和 Codex 需单独安装并登录。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Archon 是什么",
        "anchor": "what-is-archon"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "竞品与替代",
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
            "text": "Archon 是一款工作流引擎，可通过命令行或网页控制台驱动 AI 编程代理。"
          },
          {
            "type": "plain-terms",
            "text": "你把规划、实现、测试、评审等步骤写一次，Archon 就用你的代理执行，需要你拍板时会暂停。"
          }
        ],
        "items": [
          "许可证为 MIT；模型或代理订阅费用付给相应厂商。",
          "0.20.2 版发布于 2026年12月19日，12月23日仍有代码提交。",
          "macOS、Linux 和 Windows 均可一条命令安装。",
          "Claude 以 bypassPermissions 模式运行。",
          "匿名使用事件默认发送，需手动关闭。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日读取的官网、文档和仓库。PromptQuorum 未安装或测试过。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Archon 之前",
        "content": "**先决定代理可以在哪里运行，并在第一个工作流之前设置好遥测开关。**",
        "items": [
          "权限：[安全文档](https://archon.diy/reference/security/)称 Archon 以 bypassPermissions 模式运行 Claude Code SDK，代理可以不经询问就修改文件、执行命令。",
          "隔离：git worktree 让改动不进入你的工作副本，但它不是安全或网络边界，命令仍在本机执行。文件夹项目直接在原目录运行，容器隔离需另行开启。",
          "代理与账号：发布的二进制不含 AI 提供商，需要添加 Claude、Codex 或 Pi 并分别登录。[安装页面](https://archon.diy/getting-started/installation/)称 x64 版本要求支持 AVX2 的处理器。",
          "遥测：关于工作流、模型和结果的匿名事件默认开启；项目称不会发送代码、提示词或消息。设置 ARCHON_TELEMETRY_DISABLED=1 或 DO_NOT_TRACK=1 即可关闭。",
          "隐私页面：我们在 archon.diy 上未找到隐私政策或使用条款；遥测项目清单写在 README 中。"
        ],
        "note": "以上内容针对 0.20.2 版和 2026年12月25日读取的文档。"
      },
      "overview": {
        "id": "what-is-archon",
        "title": "Archon 是什么",
        "content": [
          "**Archon 把一个编程任务看作步骤图：代理提示、Shell 或脚本步骤，以及由人决定的节点。** 针对仓库的运行默认获得独立的 worktree 和分支。",
          "现在的产品与最初的 Archon 不同，后者是用 Python 写的任务管理与检索工具，保留在[归档分支](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)上。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**通过[官网](https://archon.diy/)安装，或从[最新版本](https://github.com/coleam00/Archon/releases/tag/v0.20.2)下载二进制文件。**"
        ],
        "columns": [
          "来源",
          "位置"
        ],
        "rows": [
          {
            "来源": "官网",
            "位置": "[archon.diy](https://archon.diy/)"
          },
          {
            "来源": "macOS 和 Linux",
            "位置": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "来源": "Windows（PowerShell）",
            "位置": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "来源": "Homebrew",
            "位置": "brew install coleam00/archon/archon"
          },
          {
            "来源": "源代码",
            "位置": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        "note": "用 Homebrew 安装后，需再运行 archon setup 添加提供商。把安装脚本交给 Shell 之前请先阅读内容。"
      },
      "features": {
        "id": "key-features",
        "title": "功能与本地模型",
        "content": [
          "**项目文档列出了以下功能。**"
        ],
        "items": [
          "支持循环、审批步骤和可续跑的 YAML 工作流。",
          "命令行，以及用 archon serve 启动的网页控制台；SQLite 安装在未指定主机时只监听 127.0.0.1。",
          "GitHub 和 Slack 适配器，以及 REST API。",
          "可为单个步骤声明 MCP 服务器。",
          "通过 [Pi 提供商](https://archon.diy/getting-started/ai-assistants/)使用本地模型，例如 Ollama、LM Studio 或 llama.cpp。",
          "默认使用 SQLite，可选 PostgreSQL；提供用于服务器部署的 Docker 镜像。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代",
        "columns": [
          "工具",
          "界面",
          "许可证",
          "更适合的场景"
        ],
        "rows": [
          {
            "工具": "[Dagu](/zh/power-local-llm/dagu-review)",
            "界面": "Desktop, Web, CLI",
            "许可证": "GPL 3.0",
            "更适合的场景": "用 YAML 写通用定时任务，并不以编程代理为中心。"
          },
          {
            "工具": "[Kestra](/zh/power-local-llm/kestra-review)",
            "界面": "Web, CLI",
            "许可证": "Apache-2.0",
            "更适合的场景": "在服务器上编排周期性的数据与自动化任务。"
          },
          {
            "工具": "[Emdash](/zh/power-local-llm/emdash-review)",
            "界面": "Desktop",
            "许可证": "Apache-2.0",
            "更适合的场景": "在桌面窗口中并行运行多个编程代理命令行工具。"
          },
          {
            "工具": "[opcode](/zh/power-local-llm/opcode-review)",
            "界面": "Desktop",
            "许可证": "AGPL-3.0",
            "更适合的场景": "为 Claude Code 会话提供桌面界面。"
          }
        ],
        "note": "许可证与界面信息以 PromptQuorum 目录为准。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Archon 免费吗？",
            "a": "软件采用 MIT 许可证。Claude、Codex 或其他托管模型由各自厂商收费。"
          },
          {
            "q": "能完全离线运行吗？",
            "a": "Archon 本身在本机运行。Claude 和 Codex 依赖云服务，本地模型可通过 Pi 使用。"
          },
          {
            "q": "任何仓库都可以放心运行吗？",
            "a": "需要谨慎。代理可访问文件和 Shell，且除非关闭，Pi 还会加载仓库中的扩展。"
          },
          {
            "q": "如何关闭遥测？",
            "a": "在环境变量或 ~/.archon/.env 中设置 ARCHON_TELEMETRY_DISABLED=1，再用 archon telemetry status 检查。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "**如果你希望每次使用编程代理时都走同样的规划、实现和评审步骤，Archon 很合适。** 请在允许代理修改和执行其所能触及一切内容的环境中运行，最好是独立机器或容器；不想上报就关闭遥测。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官网](https://archon.diy/)",
          "[安全参考](https://archon.diy/reference/security/)",
          "[安装说明](https://archon.diy/getting-started/installation/)",
          "[AI 提供商](https://archon.diy/getting-started/ai-assistants/)",
          "[仓库与 README](https://github.com/coleam00/Archon)",
          "[v0.20.2 版本](https://github.com/coleam00/Archon/releases/tag/v0.20.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 应用目录](/zh/directory)",
          "[Dagu 评测](/zh/power-local-llm/dagu-review)",
          "[Emdash 评测](/zh/power-local-llm/emdash-review)",
          "[本地 AI 代码与开发工具对比](/zh/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "مراجعة Archon: وكيل Claude يعمل دون طلب أي إذن منك",
    "seoTitle": "مراجعة Archon: وكيل Claude يعمل دون طلب أي إذن منك",
    "intro": "[Archon](https://archon.diy/) أداة مجانية برخصة MIT ينشرها حساب coleam00 على GitHub، وتجعل وكلاء برمجة مثل Claude Code وCodex وPi يتبعون مسارات عمل مكتوبة بصيغة YAML. تعمل الأداة على جهازك أو خادمك، بينما يتصل الوكلاء بمزوّد النماذج الذي تسجّل الدخول إليه. تستند هذه المراجعة إلى الموقع الرسمي والوثائق والمستودع، ولم يثبّت PromptQuorum أداة Archon ولم يختبرها.",
    "metaDescription": "يربط Archon وكلاء البرمجة في مسارات YAML على جهازك. يعمل Claude دون طلب تأكيد، وأحداث الاستخدام المجهولة مفعّلة افتراضيًا.",
    "twitterDescription": "يشغّل Archon وكلاء البرمجة عبر مسارات YAML. تحقق أولًا من الأذونات وحدود العزل والقياس عن بُعد.",
    "audience": "مطورون وفرق صغيرة يستخدمون وكيل برمجة ويريدون خطوات قابلة للتكرار ونقاط مراجعة وسجلًا للتشغيل.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Archon review",
    "targetKeywords": [
      "مراجعة archon",
      "مسارات عمل وكيل البرمجة",
      "archon claude code",
      "archon نموذج محلي",
      "archon القياس عن بعد",
      "تثبيت archon"
    ],
    "current_models_mentioned": [
      "Claude",
      "Codex",
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "x64 with AVX2",
      "ARM64"
    ],
    "leadAnswerBlock": "**Archon محرك مجاني مفتوح المصدر يجعل وكلاء البرمجة يتبعون مسارات YAML قابلة للتكرار.** **أول ما يجب التحقق منه: وكيل Claude فيه يعمل دون طلب إذن، وشجرة عمل git لا تعزله.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Archon مع النماذج المحلية؟",
        "answer": "نعم، عبر المزوّد Pi الذي تقول الوثائق إنه يصل إلى خوادم محلية مثل LM Studio وOllama وllama.cpp. أما Claude وCodex فيستخدمان حساباتهما.",
        "bullets": [
          "أضف Pi بالأمر archon provider add pi.",
          "تُسجَّل نقاط الاتصال المحلية في ملف نماذج Pi.",
          "يُثبَّت Claude وCodex ويُسجَّل الدخول إليهما على حدة."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Archon؟",
        "anchor": "what-is-archon"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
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
        "label": "قراءة ذات صلة",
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
            "text": "Archon محرك مسارات عمل يدير وكلاء البرمجة من سطر الأوامر أو من لوحة ويب."
          },
          {
            "type": "plain-terms",
            "text": "تصف الخطوات مرة واحدة، مثل التخطيط والبناء والاختبار والمراجعة، فينفذها Archon مع وكيلك ويتوقف عندما يحتاج إلى قرارك."
          }
        ],
        "items": [
          "الرخصة MIT، وتُدفع اشتراكات النماذج أو الوكلاء لمزوّديها.",
          "الإصدار 0.20.2 بتاريخ 19 ديسمبر 2026، وتلته تعديلات برمجية في 23 ديسمبر 2026.",
          "يُثبَّت بأمر واحد على macOS وLinux وWindows.",
          "يعمل Claude في وضع bypassPermissions.",
          "تُرسل أحداث استخدام مجهولة ما لم توقفها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع الرسمي والوثائق والمستودع كما قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum الأداة ولم يختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Archon",
        "content": "**حدّد أين يُسمح للوكيل بالعمل واضبط القياس عن بُعد قبل أول مسار.**",
        "items": [
          "الأذونات: تقول [وثائق الأمان](https://archon.diy/reference/security/) إن Archon يشغّل Claude Code SDK في وضع bypassPermissions، فيغيّر الوكيل الملفات وينفذ الأوامر دون سؤال.",
          "العزل: تُبقي شجرة عمل git التعديلات خارج نسختك، لكنها ليست حاجزًا أمنيًا أو شبكيًا، إذ تُنفَّذ الأوامر على الجهاز نفسه. مشاريع المجلدات تعمل في مكانها، وعزل الحاويات اختياري.",
          "الوكلاء والحسابات: لا تتضمن ملفات الإصدار أي مزوّد ذكاء اصطناعي، فتضيف Claude أو Codex أو Pi وتسجّل الدخول إلى كل منها. وتذكر [صفحة التثبيت](https://archon.diy/getting-started/installation/) أن ملفات x64 تتطلب معالجًا يدعم AVX2.",
          "القياس عن بُعد: أحداث مجهولة عن المسارات والنماذج والنتائج مفعّلة افتراضيًا، ويقول المشروع إنه لا يرسل الشيفرة ولا الأوامر النصية ولا الرسائل. أوقفها بضبط ARCHON_TELEMETRY_DISABLED=1 أو DO_NOT_TRACK=1.",
          "الخصوصية: لم نجد سياسة خصوصية أو شروط استخدام على archon.diy، وقائمة القياس موجودة في ملف README."
        ],
        "note": "تخص هذه النقاط الإصدار 0.20.2 والوثائق المقروءة في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-archon",
        "title": "ما هو Archon؟",
        "content": [
          "**يتعامل Archon مع مهمة البرمجة كمخطط خطوات: أوامر للوكيل وخطوات سطر أوامر أو سكربت ونقاط يقرر فيها إنسان.** ويحصل كل تشغيل على مستودع على شجرة عمل وفرع خاصين به افتراضيًا.",
          "يختلف المنتج الحالي عن Archon الأول، وهو أداة Python لإدارة المهام والاسترجاع محفوظة في [فرع أرشيفي](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**ثبّته من [الموقع الرسمي](https://archon.diy/) أو نزّل ملفًا تنفيذيًا من [أحدث إصدار](https://github.com/coleam00/Archon/releases/tag/v0.20.2).**"
        ],
        "columns": [
          "المصدر",
          "المكان"
        ],
        "rows": [
          {
            "المصدر": "الموقع الرسمي",
            "المكان": "[archon.diy](https://archon.diy/)"
          },
          {
            "المصدر": "macOS وLinux",
            "المكان": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "المصدر": "Windows (PowerShell)",
            "المكان": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "المصدر": "Homebrew",
            "المكان": "brew install coleam00/archon/archon"
          },
          {
            "المصدر": "الشيفرة المصدرية",
            "المكان": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        "note": "مع Homebrew أضف مزوّدًا بعد ذلك بالأمر archon setup. واقرأ سكربت التثبيت قبل تمريره إلى الصدفة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات والنماذج المحلية",
        "content": [
          "**يوثّق المشروع هذه الوظائف.**"
        ],
        "items": [
          "مسارات YAML مع حلقات وخطوات موافقة وتشغيلات يمكن استئنافها.",
          "سطر أوامر ولوحة ويب تُشغَّل بالأمر archon serve، وتستمع تثبيتات SQLite على 127.0.0.1 ما لم تحدد مضيفًا.",
          "موصلات لـ GitHub وSlack وواجهة REST API.",
          "يمكن تحديد خوادم MCP لخطوات بعينها.",
          "نماذج محلية عبر [المزوّد Pi](https://archon.diy/getting-started/ai-assistants/)، مثل Ollama أو LM Studio أو llama.cpp.",
          "SQLite افتراضيًا وPostgreSQL اختياري، مع صورة Docker للخوادم."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "الواجهة",
          "الرخصة",
          "متى تناسب أكثر"
        ],
        "rows": [
          {
            "الأداة": "[Dagu](/ar/power-local-llm/dagu-review)",
            "الواجهة": "Desktop, Web, CLI",
            "الرخصة": "GPL 3.0",
            "متى تناسب أكثر": "مهام مجدولة عامة بصيغة YAML لا تتمحور حول وكلاء البرمجة."
          },
          {
            "الأداة": "[Kestra](/ar/power-local-llm/kestra-review)",
            "الواجهة": "Web, CLI",
            "الرخصة": "Apache-2.0",
            "متى تناسب أكثر": "تنسيق أعمال البيانات والأتمتة المتكررة على خادم."
          },
          {
            "الأداة": "[Emdash](/ar/power-local-llm/emdash-review)",
            "الواجهة": "Desktop",
            "الرخصة": "Apache-2.0",
            "متى تناسب أكثر": "تشغيل عدة وكلاء برمجة جنبًا إلى جنب في تطبيق مكتبي."
          },
          {
            "الأداة": "[opcode](/ar/power-local-llm/opcode-review)",
            "الواجهة": "Desktop",
            "الرخصة": "AGPL-3.0",
            "متى تناسب أكثر": "واجهة مكتبية لجلسات Claude Code."
          }
        ],
        "note": "الرخص والواجهات كما هي مدرجة في دليل PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Archon مجاني؟",
            "a": "البرنامج برخصة MIT، أما Claude وCodex وأي نموذج مستضاف فيحاسبك عليه مزوّده."
          },
          {
            "q": "هل يعمل دون اتصال تمامًا؟",
            "a": "يعمل Archon على جهازك، لكن Claude وCodex يعتمدان على خدمات سحابية. النماذج المحلية ممكنة عبر Pi."
          },
          {
            "q": "هل يصلح لأي مستودع؟",
            "a": "بحذر، فالوكيل يصل إلى الملفات وسطر الأوامر، ويحمّل Pi أيضًا إضافات المستودع ما لم تعطّلها."
          },
          {
            "q": "كيف أوقف القياس عن بُعد؟",
            "a": "اضبط ARCHON_TELEMETRY_DISABLED=1 في البيئة أو في ~/.archon/.env ثم تحقق بالأمر archon telemetry status."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "**يناسب Archon المطورين الذين يريدون خطوات التخطيط والبناء والمراجعة نفسها في كل استخدام لوكيل برمجة.** شغّله حيث يُسمح للوكيل بتغيير وتنفيذ كل ما يصل إليه، ويُفضَّل جهاز منفصل أو حاوية، وأوقف القياس عن بُعد إن لم ترغب فيه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع الرسمي](https://archon.diy/)",
          "[مرجع الأمان](https://archon.diy/reference/security/)",
          "[التثبيت](https://archon.diy/getting-started/installation/)",
          "[مزوّدو الذكاء الاصطناعي](https://archon.diy/getting-started/ai-assistants/)",
          "[المستودع وملف README](https://github.com/coleam00/Archon)",
          "[الإصدار v0.20.2](https://github.com/coleam00/Archon/releases/tag/v0.20.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)",
          "[مراجعة Dagu](/ar/power-local-llm/dagu-review)",
          "[مراجعة Emdash](/ar/power-local-llm/emdash-review)",
          "[مقارنة أدوات البرمجة والتطوير بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-code-development-compared)"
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
    "theme": "Coding Assistants",
    "title": "Archon 리뷰: Claude가 권한 확인 없이 실행됩니다",
    "seoTitle": "Archon 리뷰: Claude가 권한 확인 없이 실행됩니다",
    "intro": "[Archon](https://archon.diy/)은 GitHub 계정 coleam00이 공개한 MIT 라이선스 무료 도구로, Claude Code, Codex, Pi 같은 코딩 에이전트가 YAML로 작성한 워크플로를 따라 작업하게 합니다. Archon은 내 컴퓨터나 서버에서 실행되고 에이전트는 로그인한 모델 제공업체를 호출합니다. 이 리뷰는 공식 사이트, 문서, 저장소를 바탕으로 하며 PromptQuorum은 Archon을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Archon은 내 컴퓨터에서 코딩 에이전트를 YAML 워크플로로 연결합니다. Claude는 권한 확인 없이 실행되고 익명 사용 이벤트 전송은 기본으로 켜져 있습니다.",
    "twitterDescription": "Archon은 YAML 워크플로로 코딩 에이전트를 실행합니다. 권한 모드, 격리 한계, 텔레메트리를 먼저 확인하세요.",
    "audience": "이미 코딩 에이전트를 쓰면서 반복 가능한 단계, 승인 지점, 실행 기록이 필요한 개발자와 소규모 팀.",
    "readTime": "6분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Archon review",
    "targetKeywords": [
      "archon 리뷰",
      "archon 코딩 에이전트 워크플로",
      "archon claude code",
      "archon 로컬 모델",
      "archon 텔레메트리",
      "archon 설치"
    ],
    "current_models_mentioned": [
      "Claude",
      "Codex",
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "x64 with AVX2",
      "ARM64"
    ],
    "leadAnswerBlock": "**Archon은 코딩 에이전트를 반복 가능한 YAML 워크플로로 실행하는 무료 오픈 소스 엔진입니다.** **먼저 확인할 점은 Claude 에이전트가 권한 확인 없이 동작하며 git worktree가 이를 격리해 주지 않는다는 것입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Archon은 로컬 모델을 지원하나요?",
        "answer": "예, Pi 제공자를 통해 가능합니다. 문서에 따르면 LM Studio, Ollama, llama.cpp 같은 로컬 서버에 연결됩니다. Claude와 Codex는 각자의 계정을 사용합니다.",
        "bullets": [
          "archon provider add pi로 Pi를 추가합니다.",
          "로컬 엔드포인트는 Pi의 모델 파일에 등록합니다.",
          "Claude와 Codex는 따로 설치하고 로그인합니다."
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
        "label": "설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Archon이란",
        "anchor": "what-is-archon"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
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
            "text": "Archon은 터미널이나 웹 콘솔에서 AI 코딩 에이전트를 움직이는 워크플로 엔진입니다."
          },
          {
            "type": "plain-terms",
            "text": "계획, 구현, 테스트, 검토 같은 단계를 한 번 작성해 두면 Archon이 에이전트로 실행하고 결정이 필요할 때 멈춥니다."
          }
        ],
        "items": [
          "라이선스는 MIT이며 모델이나 에이전트 구독료는 각 업체에 지불합니다.",
          "버전 0.20.2는 2026년 12월 19일 출시, 12월 23일에도 코드 커밋이 있습니다.",
          "macOS, Linux, Windows에 명령 한 줄로 설치합니다.",
          "Claude는 bypassPermissions 모드로 실행됩니다.",
          "익명 사용 이벤트는 끄기 전까지 전송됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 공식 사이트, 문서, 저장소 기준입니다. PromptQuorum은 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Archon 설치 전에",
        "content": "**에이전트가 실행되어도 되는 위치를 정하고 첫 워크플로 전에 텔레메트리를 설정하세요.**",
        "items": [
          "권한: [보안 문서](https://archon.diy/reference/security/)에 따르면 Archon은 Claude Code SDK를 bypassPermissions 모드로 실행합니다. 에이전트는 묻지 않고 파일을 바꾸고 명령을 실행합니다.",
          "격리: git worktree는 변경 사항을 작업 사본과 분리하지만 보안이나 네트워크 경계가 아닙니다. 명령은 호스트에서 실행됩니다. 폴더 프로젝트는 해당 위치에서 실행되며 컨테이너 격리는 선택 사항입니다.",
          "에이전트와 계정: 배포 바이너리에는 AI 제공자가 없습니다. Claude, Codex, Pi를 추가하고 각각 로그인합니다. [설치 페이지](https://archon.diy/getting-started/installation/)에 따르면 x64 바이너리는 AVX2 지원 CPU가 필요합니다.",
          "텔레메트리: 워크플로, 모델, 결과에 관한 익명 이벤트가 기본으로 켜져 있으며 프로젝트는 코드, 프롬프트, 메시지는 보내지 않는다고 설명합니다. ARCHON_TELEMETRY_DISABLED=1 또는 DO_NOT_TRACK=1로 끕니다.",
          "개인정보: archon.diy에서 개인정보처리방침이나 이용약관을 찾지 못했습니다. 텔레메트리 항목은 README에 있습니다."
        ],
        "note": "버전 0.20.2와 2026년 12월 25일에 읽은 문서를 기준으로 합니다."
      },
      "overview": {
        "id": "what-is-archon",
        "title": "Archon이란",
        "content": [
          "**Archon은 코딩 작업을 단계 그래프로 다룹니다. 에이전트 프롬프트, 셸이나 스크립트 단계, 사람이 결정하는 지점으로 구성됩니다.** 저장소에 대한 실행은 기본적으로 전용 worktree와 브랜치를 받습니다.",
          "현재 제품은 Python 기반 작업 관리 및 검색 도구였던 첫 Archon과 다르며, 첫 버전은 [보관 브랜치](https://github.com/coleam00/Archon/tree/archive/v1-task-management-rag)에 남아 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[공식 사이트](https://archon.diy/)에서 설치하거나 [최신 릴리스](https://github.com/coleam00/Archon/releases/tag/v0.20.2)의 바이너리를 받으세요.**"
        ],
        "columns": [
          "출처",
          "위치"
        ],
        "rows": [
          {
            "출처": "공식 사이트",
            "위치": "[archon.diy](https://archon.diy/)"
          },
          {
            "출처": "macOS 및 Linux",
            "위치": "curl -fsSL https://archon.diy/install | bash"
          },
          {
            "출처": "Windows (PowerShell)",
            "위치": "irm https://archon.diy/install.ps1 | iex"
          },
          {
            "출처": "Homebrew",
            "위치": "brew install coleam00/archon/archon"
          },
          {
            "출처": "소스 코드",
            "위치": "[GitHub](https://github.com/coleam00/Archon)"
          }
        ],
        "note": "Homebrew로 설치했다면 이후 archon setup으로 제공자를 추가하세요. 설치 스크립트는 셸에 넘기기 전에 내용을 확인하세요."
      },
      "features": {
        "id": "key-features",
        "title": "기능과 로컬 모델",
        "content": [
          "**프로젝트 문서에 있는 기능입니다.**"
        ],
        "items": [
          "반복, 승인 단계, 이어서 실행할 수 있는 YAML 워크플로.",
          "명령줄과 archon serve로 시작하는 웹 콘솔. SQLite 설치는 호스트를 지정하지 않으면 127.0.0.1에서만 수신합니다.",
          "GitHub와 Slack 어댑터, REST API.",
          "단계별로 MCP 서버를 지정할 수 있습니다.",
          "[Pi 제공자](https://archon.diy/getting-started/ai-assistants/)를 통한 로컬 모델(Ollama, LM Studio, llama.cpp 등).",
          "기본은 SQLite, PostgreSQL 선택 가능. 서버용 Docker 이미지 제공."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "인터페이스",
          "라이선스",
          "더 적합한 경우"
        ],
        "rows": [
          {
            "도구": "[Dagu](/ko/power-local-llm/dagu-review)",
            "인터페이스": "Desktop, Web, CLI",
            "라이선스": "GPL 3.0",
            "더 적합한 경우": "코딩 에이전트에 한정되지 않는 일반 YAML 예약 작업."
          },
          {
            "도구": "[Kestra](/ko/power-local-llm/kestra-review)",
            "인터페이스": "Web, CLI",
            "라이선스": "Apache-2.0",
            "더 적합한 경우": "서버에서 반복되는 데이터 및 자동화 작업을 관리할 때."
          },
          {
            "도구": "[Emdash](/ko/power-local-llm/emdash-review)",
            "인터페이스": "Desktop",
            "라이선스": "Apache-2.0",
            "더 적합한 경우": "여러 코딩 에이전트를 데스크톱 창에서 나란히 쓸 때."
          },
          {
            "도구": "[opcode](/ko/power-local-llm/opcode-review)",
            "인터페이스": "Desktop",
            "라이선스": "AGPL-3.0",
            "더 적합한 경우": "Claude Code 세션을 위한 데스크톱 화면이 필요할 때."
          }
        ],
        "note": "라이선스와 인터페이스는 PromptQuorum 디렉터리 기준입니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Archon은 무료인가요?",
            "a": "소프트웨어는 MIT 라이선스입니다. Claude, Codex 등 호스팅 모델 비용은 각 업체가 청구합니다."
          },
          {
            "q": "완전히 오프라인으로 동작하나요?",
            "a": "Archon 자체는 내 컴퓨터에서 실행됩니다. Claude와 Codex는 클라우드를 사용하며 로컬 모델은 Pi로 가능합니다."
          },
          {
            "q": "아무 저장소에서나 실행해도 되나요?",
            "a": "주의가 필요합니다. 에이전트는 파일과 셸에 접근하며, 끄지 않으면 Pi가 저장소의 확장 기능도 불러옵니다."
          },
          {
            "q": "텔레메트리는 어떻게 끄나요?",
            "a": "환경 변수나 ~/.archon/.env에 ARCHON_TELEMETRY_DISABLED=1을 설정하고 archon telemetry status로 확인하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "**코딩 에이전트를 쓸 때마다 같은 계획, 구현, 검토 단계를 거치고 싶은 개발자에게 맞습니다.** 에이전트가 닿는 모든 것을 바꾸고 실행해도 되는 환경, 가능하면 별도 장비나 컨테이너에서 실행하고 원하지 않으면 텔레메트리를 끄세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 사이트](https://archon.diy/)",
          "[보안 참고 문서](https://archon.diy/reference/security/)",
          "[설치](https://archon.diy/getting-started/installation/)",
          "[AI 제공자](https://archon.diy/getting-started/ai-assistants/)",
          "[저장소와 README](https://github.com/coleam00/Archon)",
          "[릴리스 v0.20.2](https://github.com/coleam00/Archon/releases/tag/v0.20.2)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 앱 디렉터리](/ko/directory)",
          "[Dagu 리뷰](/ko/power-local-llm/dagu-review)",
          "[Emdash 리뷰](/ko/power-local-llm/emdash-review)",
          "[로컬 AI 코드·개발 도구 비교](/ko/power-local-llm/local-llm-code-development-compared)"
        ]
      }
    }
  },
}
