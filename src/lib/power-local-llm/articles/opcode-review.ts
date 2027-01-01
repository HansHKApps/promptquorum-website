// opcode Review: open-source (AGPL-3.0) Tauri desktop GUI for Claude Code; AI angle = no model of its own, launches the Claude Code binary (Anthropic cloud), no local model documented
// Slug: opcode-review
// Facts read 2026-12-23 from the GitHub README, API, release v0.2.0 notes and source (winfunc/opcode: src/lib/analytics, src-tauri/src/claude_binary.rs, commands/claude.rs, commands/proxy.rs), and opcode.sh (a single-page site).
// Not hands-on tested. Last release v0.2.0 (2025-08-31); last commit on main 2026-11-06 -> stale-project warning is OFF (under 3 months). HQ flag unset: README credits Asterisk, no privacy policy/imprint/terms with an address was found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/opcode-review-hero-en.webp",
    title: "opcode Review: A Claude Code GUI With Session Checkpoints",
    seoTitle: "opcode Review: A Claude Code GUI With Session Checkpoints",
    intro: "opcode is an open-source desktop app, built with Tauri, that adds a graphical interface to Claude Code: project and session browsing, custom agents, usage tracking and MCP server management. It is not a local AI app: it needs the Claude Code command-line tool, which calls Anthropic's cloud models. This review covers what stays on your machine and what does not.",
    metaDescription: "opcode review: an open-source Claude Code GUI with checkpoints you can fork and restore, custom agents and MCP management. Setup and privacy facts.",
    twitterDescription: "Fork and restore Claude Code sessions from a desktop app, per the opcode README. Setup, custom agents, privacy facts and alternatives.",
    audience: "Claude Code users who want a graphical front end and need to know what runs locally and what is sent to the cloud.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opcode review",
    targetKeywords: [
      "opcode review",
      "opcode claude code gui",
      "opcode claude code agents",
      "claude code desktop app",
      "opcode local model"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**opcode’s standout feature, per its README, is a checkpoint timeline: you save a Claude Code session, fork it and restore an earlier point from a desktop app.** It also manages sessions, custom agents, usage and MCP servers on your machine. The AI work is done by Claude Code, which calls Anthropic’s models; the project documents no local model option.",
    quickAnswerTop: {
      en: {
        question: "Can opcode use a local model?",
        answer: "The README and the source files PromptQuorum read describe no local model or custom endpoint: opcode starts the Claude Code binary and passes it only a short list of environment variables.",
        bullets: [
          "It requires the Claude Code CLI, which you install separately.",
          "The README says all data stays on your machine and lists no telemetry; the v0.2.0 release notes and the source also mention anonymized analytics.",
          "The latest GitHub release is v0.2.0 from 31 August 2025; the last commit on the main branch is from 6 November 2026."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get opcode",
        anchor: "get-it"
      },
      {
        label: "How to Set Up opcode",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What opcode Does",
        anchor: "what-is-opcode"
      },
      {
        label: "AI Connection and Local Use",
        anchor: "local-ai-tools"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "opcode is a desktop app that wraps Claude Code in a graphical interface for sessions, agents and usage tracking."
          },
          {
            type: "plain-terms",
            text: "You browse the projects Claude Code keeps in your home folder, resume sessions, and create custom agents with their own prompts and permissions."
          }
        ],
        items: [
          "opcode manages Claude Code sessions, custom agents, usage analytics, MCP servers and checkpoints in one desktop app.",
          "It requires the Claude Code CLI; model calls go through Claude Code to Anthropic.",
          "The license is AGPL-3.0, and the builds on GitHub Releases cover macOS and Linux.",
          "The README says there is no telemetry; the v0.2.0 release notes and the source mention anonymized analytics.",
          "The project says it is not affiliated with Anthropic."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested opcode. This review rests on the project’s website, README, release pages, source files and issue tracker."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get opcode",
        content: [
          "**Download opcode from GitHub Releases: v0.2.0 ships a macOS universal DMG and Linux AppImage and DEB packages; for Windows the README describes building from source.** The Claude Code CLI must be installed separately."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[opcode.sh](https://opcode.sh/)"
          },
          {
            Item: "Download",
            Link: "[GitHub Releases](https://github.com/winfunc/opcode/releases)"
          },
          {
            Item: "Source code",
            Link: "[opcode on GitHub](https://github.com/winfunc/opcode)"
          },
          {
            Item: "Required CLI",
            Link: "[Claude Code](https://claude.ai/code)"
          },
          {
            Item: "Analytics source",
            Link: "[Analytics module](https://github.com/winfunc/opcode/tree/main/src/lib/analytics)"
          },
          {
            Item: "License",
            Link: "[License text](https://github.com/winfunc/opcode/blob/main/LICENSE)"
          }
        ],
        note: "The README still says release executables will be published soon, although v0.2.0 lists them. PromptQuorum found no privacy policy page on the project website."
      },
      setup: {
        id: "setup",
        title: "How to Set Up opcode",
        numberedItems: [
          "Install the Claude Code CLI and check it with `claude --version`.",
          "On macOS or Linux, download the DMG, AppImage or DEB from [GitHub Releases](https://github.com/winfunc/opcode/releases); on Windows, build from source as the README describes.",
          "Start opcode and choose CC Agents or Projects; it detects your ~/.claude directory.",
          "To build an agent, set its name, icon and system prompt, pick a Claude model and set file and network permissions.",
          "Review the analytics consent dialog when it appears and choose what you want to share."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**The README gives these figures for building from source.**"
        ],
        items: [
          "**System:** Windows 10 or 11, macOS 11 or later, or Linux such as Ubuntu 20.04 or later.",
          "**Memory:** 4 GB RAM minimum, 8 GB recommended.",
          "**Storage:** at least 1 GB free.",
          "**GPU:** none needed by opcode, because it runs no model."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "opcode"
        ],
        rows: [
          {
            Attribute: "Version",
            opcode: "0.2.0"
          },
          {
            Attribute: "Last updated",
            opcode: "6 November 2026"
          },
          {
            Attribute: "License",
            opcode: "AGPL-3.0"
          },
          {
            Attribute: "Platform",
            opcode: "macOS and Linux builds; Windows from source"
          },
          {
            Attribute: "Hardware",
            opcode: "Source build notes: 4 GB RAM, 8 GB advised"
          },
          {
            Attribute: "GPU",
            opcode: "Not used by opcode; Claude Code runs in the cloud"
          },
          {
            Attribute: "Price",
            opcode: "Free; Claude Code access is separate"
          },
          {
            Attribute: "Company",
            opcode: "Asterisk (named in the README)"
          }
        ]
      },
      whatIs: {
        id: "what-is-opcode",
        title: "What opcode Does",
        content: [
          "**opcode gives Claude Code a graphical front end.** According to its README, it lists the projects under ~/.claude/projects/, lets you resume past sessions, and edits CLAUDE.md files with a live preview.",
          "Custom agents have their own system prompt, model choice and file and network permissions, and can run as background processes with a run history.",
          "A usage dashboard tracks cost and tokens by model, project and date, and a checkpoint timeline lets you fork and restore sessions. opcode also manages MCP servers and can import them from Claude Desktop."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AI Connection and Local Use",
        content: [
          "**opcode runs no model: it launches the Claude Code binary, which sends requests to Anthropic's cloud models.** The README lists the Claude Code CLI as a prerequisite and says the project is not affiliated with Anthropic.",
          "The README and the source files PromptQuorum read describe no local model, no custom model endpoint and no Ollama option. The source passes only a short list of environment variables to the Claude Code process, such as PATH and HOME, and the app has proxy settings for HTTP proxies, which are network settings, not model settings.",
          "So the local part is the app and its data, not the AI."
        ],
        columns: [
          "Part",
          "Where it runs"
        ],
        rows: [
          {
            Part: "Desktop app and agent library",
            "Where it runs": "Your machine (Tauri app)"
          },
          {
            Part: "Projects and session history",
            "Where it runs": "Your machine, in ~/.claude"
          },
          {
            Part: "Model calls",
            "Where it runs": "Claude Code, then Anthropic's cloud"
          },
          {
            Part: "Usage analytics",
            "Where it runs": "PostHog, when enabled (see Privacy)"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Try two approaches.** Create a checkpoint, fork the session and compare the changes in the diff viewer.",
          "**Run an agent in the background.** Start a custom agent on a project and read its logs in the run history.",
          "**Check your usage.** Open the Usage Dashboard to see cost and tokens by model, project and date, and export the data.",
          "**Reuse MCP servers.** Import your server setup from Claude Desktop and test the connection."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Missing Claude Code CLI.** The README troubleshooting says \"claude command not found\" means the CLI is not installed or not in your PATH.",
          "**Node not found on macOS.** Users report the error \"env: node: No such file or directory\" ([issue #94](https://github.com/winfunc/opcode/issues/94), user report).",
          "**MCP servers fail to load.** Users report this message and link it to finding Claude Code ([issue #44](https://github.com/winfunc/opcode/issues/44), user report).",
          "**Building with too little memory.** The README suggests `cargo build -j 2` when a build runs out of memory."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**The README says all data stays on your machine and that opcode has no telemetry, but the project's own release notes and source mention analytics, so the statements need reading together.**"
        ],
        items: [
          "The README Security section lists local storage and no telemetry.",
          "The v0.2.0 release notes say \"Added anonymized analytics tracking\", and the source contains an analytics module that uses PostHog, with a consent dialog titled Help Improve opcode.",
          "In the consent code, the default settings are enabled; the source does not show what a release build actually sends.",
          "No privacy policy page was found on the project website, and Claude Code requests are governed by Anthropic's own terms, which PromptQuorum did not review."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "opcode vs. Alternatives",
        content: [
          "These tools put a desktop interface around coding agents, but they differ in scope."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "opcode",
            "Pick it when": "You want a GUI for Claude Code sessions and agents",
            Price: "Free (open source)"
          },
          {
            Tool: "[Orca](/power-local-llm/orca-review)",
            "Pick it when": "You want an agent workspace for several coding CLIs",
            Price: "Free (open source)"
          },
          {
            Tool: "[T3 Code](/power-local-llm/t3-code-review)",
            "Pick it when": "You want one interface for the coding agents you use",
            Price: "Free (open source)"
          },
          {
            Tool: "[CC Switch](/power-local-llm/cc-switch-review)",
            "Pick it when": "You want to manage config and routing across coding tools",
            Price: "Free (open source)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is opcode free?",
            a: "The app is open source under AGPL-3.0. Using Claude Code is not part of opcode and has its own access requirements."
          },
          {
            q: "Does opcode work on Windows?",
            a: "GitHub Releases list macOS and Linux builds only; the README describes building from source for Windows 10 and 11."
          },
          {
            q: "Is opcode still updated?",
            a: "The latest GitHub release is v0.2.0 from 31 August 2025, and the repository’s last commit is from 6 November 2026."
          },
          {
            q: "Does opcode need a GPU?",
            a: "No. It runs no model; Claude Code calls cloud models."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "opcode suits Claude Code users who want a visual way to browse sessions, build agents and track usage.",
          "The reservations: it relies on Claude Code and Anthropic’s cloud, documents no local model, the README’s no-telemetry statement and the analytics code point in different directions, and the last release is from 2025."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/winfunc/opcode) — README, license, commits and source files.",
          "[opcode website](https://opcode.sh/) — product page.",
          "[Release v0.2.0](https://github.com/winfunc/opcode/releases/tag/v0.2.0) — version, downloads and release notes.",
          "[Analytics module](https://github.com/winfunc/opcode/tree/main/src/lib/analytics) — PostHog and consent code.",
          "[Claude Code binary launcher](https://github.com/winfunc/opcode/blob/main/src-tauri/src/claude_binary.rs) — environment variables passed on."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Orca Review](/power-local-llm/orca-review) — an agent workspace with parallel worktrees.",
          "[CC Switch Review](/power-local-llm/cc-switch-review) — config and routing for coding tools.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://github.com/winfunc/opcode",
    nugget: {
      angle: "session checkpoints you can fork and restore",
      fact: "The README lists checkpoints, a branching timeline, instant restore, session forking and a diff viewer.",
      sourceUrl: "https://github.com/winfunc/opcode",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/opcode-review-hero-de.webp",
    title: "opcode Review: Claude-Code-GUI mit Sitzungs-Checkpoints",
    seoTitle: "opcode Review: Claude-Code-GUI mit Sitzungs-Checkpoints",
    intro: "opcode ist eine quelloffene Desktop-App auf Basis von Tauri, die Claude Code eine grafische Oberfläche gibt: Projekte und Sitzungen durchsuchen, eigene Agenten, Nutzungsübersicht und MCP-Server-Verwaltung. Es ist keine lokale KI-App: Sie benötigt das Kommandozeilenwerkzeug Claude Code, das die Cloud-Modelle von Anthropic aufruft. Diese Rezension zeigt, was auf Ihrem Rechner bleibt und was nicht.",
    metaDescription: "opcode Review: quelloffene GUI für Claude Code mit Checkpoints zum Verzweigen und Wiederherstellen, eigenen Agenten und MCP. Einrichtung, Datenschutz.",
    twitterDescription: "Claude-Code-Sitzungen in einer Desktop-App verzweigen und wiederherstellen, laut opcode-README. Einrichtung, Agenten, Datenschutz, Alternativen.",
    audience: "Claude-Code-Nutzer, die eine grafische Oberfläche möchten und wissen müssen, was lokal läuft und was in die Cloud geht.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opcode review",
    targetKeywords: [
      "opcode test",
      "opcode claude code gui",
      "opcode claude code agenten",
      "claude code desktop app",
      "opcode lokales modell"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Die Besonderheit von opcode ist laut README eine Checkpoint-Zeitleiste: Sie speichern eine Claude-Code-Sitzung, verzweigen sie und stellen in einer Desktop-App einen früheren Stand wieder her.** Außerdem verwaltet die App Sitzungen, eigene Agenten, Nutzung und MCP-Server auf Ihrem Rechner. Die KI-Arbeit erledigt Claude Code, das die Modelle von Anthropic aufruft; das Projekt dokumentiert keine Option für ein lokales Modell.",
    quickAnswerTop: {
      de: {
        question: "Kann opcode ein lokales Modell nutzen?",
        answer: "README und die von PromptQuorum gelesenen Quelldateien beschreiben kein lokales Modell und keinen eigenen Endpunkt: opcode startet das Claude-Code-Programm und gibt ihm nur eine kurze Liste von Umgebungsvariablen mit.",
        bullets: [
          "Die Claude-Code-CLI ist Voraussetzung und wird separat installiert.",
          "Laut README bleiben alle Daten auf Ihrem Rechner und es gibt keine Telemetrie; die Release-Notes zu v0.2.0 und der Quellcode erwähnen aber anonymisierte Analysen.",
          "Das neueste GitHub-Release ist v0.2.0 vom 31. August 2025; der letzte Commit im Hauptzweig stammt vom 6. November 2026."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "opcode holen",
        anchor: "get-it"
      },
      {
        label: "opcode einrichten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was opcode kann",
        anchor: "what-is-opcode"
      },
      {
        label: "KI-Anbindung und lokale Nutzung",
        anchor: "local-ai-tools"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "opcode ist eine Desktop-App, die Claude Code mit einer grafischen Oberfläche für Sitzungen, Agenten und Nutzungsübersicht umgibt."
          },
          {
            type: "plain-terms",
            text: "Sie durchsuchen die Projekte, die Claude Code in Ihrem Home-Ordner ablegt, setzen Sitzungen fort und erstellen eigene Agenten mit eigenen Prompts und Berechtigungen."
          }
        ],
        items: [
          "opcode verwaltet Claude-Code-Sitzungen, eigene Agenten, Nutzungsstatistik, MCP-Server und Checkpoints in einer Desktop-App.",
          "Es setzt die Claude-Code-CLI voraus; Modellaufrufe laufen über Claude Code zu Anthropic.",
          "Die Lizenz ist AGPL-3.0; die Builds auf GitHub Releases decken macOS und Linux ab.",
          "Das README nennt keine Telemetrie; die Release-Notes zu v0.2.0 und der Quellcode erwähnen anonymisierte Analysen.",
          "Das Projekt gibt an, nicht mit Anthropic verbunden zu sein."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat opcode nicht selbst getestet. Diese Rezension stützt sich auf Website, README, Release-Seiten, Quelldateien und Issue-Tracker des Projekts."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "opcode holen",
        content: [
          "**opcode lässt sich von GitHub Releases laden: v0.2.0 enthält ein universelles macOS-DMG sowie Linux-Pakete als AppImage und DEB; für Windows beschreibt das README den Bau aus dem Quellcode.** Die Claude-Code-CLI muss separat installiert sein."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[opcode.sh](https://opcode.sh/)"
          },
          {
            Angebot: "Download",
            Link: "[GitHub Releases](https://github.com/winfunc/opcode/releases)"
          },
          {
            Angebot: "Quellcode",
            Link: "[opcode auf GitHub](https://github.com/winfunc/opcode)"
          },
          {
            Angebot: "Benötigte CLI",
            Link: "[Claude Code](https://claude.ai/code)"
          },
          {
            Angebot: "Analyse-Quelle",
            Link: "[Analytics-Modul](https://github.com/winfunc/opcode/tree/main/src/lib/analytics)"
          },
          {
            Angebot: "Lizenz",
            Link: "[Lizenztext](https://github.com/winfunc/opcode/blob/main/LICENSE)"
          }
        ],
        note: "Das README sagt weiterhin, ausführbare Releases folgten bald, obwohl v0.2.0 sie auflistet. PromptQuorum fand auf der Projekt-Website keine Datenschutzerklärung."
      },
      setup: {
        id: "setup",
        title: "opcode einrichten",
        numberedItems: [
          "Installieren Sie die Claude-Code-CLI und prüfen Sie sie mit `claude --version`.",
          "Unter macOS oder Linux laden Sie DMG, AppImage oder DEB von den [GitHub-Releases](https://github.com/winfunc/opcode/releases); unter Windows bauen Sie laut README aus dem Quellcode.",
          "Starten Sie opcode und wählen Sie CC Agents oder Projects; die App erkennt Ihr Verzeichnis ~/.claude.",
          "Für einen Agenten legen Sie Name, Symbol und System-Prompt fest, wählen ein Claude-Modell und setzen Datei- und Netzwerkrechte.",
          "Prüfen Sie den Einwilligungsdialog zur Analyse, wenn er erscheint, und wählen Sie, was Sie teilen möchten."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardwareanforderungen",
        content: [
          "**Diese Werte nennt das README für den Bau aus dem Quellcode.**"
        ],
        items: [
          "**System:** Windows 10 oder 11, macOS 11 oder neuer, oder Linux wie Ubuntu 20.04 oder neuer.",
          "**Arbeitsspeicher:** mindestens 4 GB, empfohlen 8 GB.",
          "**Speicherplatz:** mindestens 1 GB frei.",
          "**GPU:** opcode braucht keine, da es kein Modell ausführt."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "opcode"
        ],
        rows: [
          {
            Merkmal: "Version",
            opcode: "0.2.0"
          },
          {
            Merkmal: "Letztes Update",
            opcode: "6. November 2026"
          },
          {
            Merkmal: "Lizenz",
            opcode: "AGPL-3.0"
          },
          {
            Merkmal: "Plattform",
            opcode: "macOS- und Linux-Builds; Windows aus Quellcode"
          },
          {
            Merkmal: "Hardware",
            opcode: "Hinweise zum Quellbau: 4 GB RAM, 8 GB empfohlen"
          },
          {
            Merkmal: "GPU",
            opcode: "Von opcode nicht genutzt; Claude Code läuft in der Cloud"
          },
          {
            Merkmal: "Preis",
            opcode: "Kostenlos; Zugang zu Claude Code ist separat"
          },
          {
            Merkmal: "Firma",
            opcode: "Asterisk (im README genannt)"
          }
        ]
      },
      whatIs: {
        id: "what-is-opcode",
        title: "Was opcode kann",
        content: [
          "**opcode gibt Claude Code eine grafische Oberfläche.** Laut README listet es die Projekte unter ~/.claude/projects/ auf, setzt frühere Sitzungen fort und bearbeitet CLAUDE.md-Dateien mit Live-Vorschau.",
          "Eigene Agenten haben einen eigenen System-Prompt, eine Modellwahl sowie Datei- und Netzwerkberechtigungen und können als Hintergrundprozesse mit Verlauf laufen.",
          "Ein Nutzungs-Dashboard erfasst Kosten und Tokens nach Modell, Projekt und Datum, und eine Checkpoint-Zeitleiste erlaubt Verzweigen und Wiederherstellen von Sitzungen. opcode verwaltet außerdem MCP-Server und kann sie aus Claude Desktop importieren."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "KI-Anbindung und lokale Nutzung",
        content: [
          "**opcode führt kein Modell aus: Es startet das Claude-Code-Programm, das Anfragen an die Cloud-Modelle von Anthropic sendet.** Das README nennt die Claude-Code-CLI als Voraussetzung und stellt klar, dass das Projekt nicht mit Anthropic verbunden ist.",
          "README und die von PromptQuorum gelesenen Quelldateien beschreiben kein lokales Modell, keinen eigenen Modell-Endpunkt und keine Ollama-Option. Der Quellcode reicht nur eine kurze Liste von Umgebungsvariablen wie PATH und HOME an den Claude-Code-Prozess weiter, und die App hat Proxy-Einstellungen für HTTP-Proxys; das sind Netzwerk-, keine Modelleinstellungen.",
          "Lokal sind also die App und ihre Daten, nicht die KI."
        ],
        columns: [
          "Teil",
          "Wo es läuft"
        ],
        rows: [
          {
            Teil: "Desktop-App und Agentenbibliothek",
            "Wo es läuft": "Ihr Rechner (Tauri-App)"
          },
          {
            Teil: "Projekte und Sitzungsverlauf",
            "Wo es läuft": "Ihr Rechner, in ~/.claude"
          },
          {
            Teil: "Modellaufrufe",
            "Wo es läuft": "Claude Code, dann Cloud von Anthropic"
          },
          {
            Teil: "Nutzungsanalyse",
            "Wo es läuft": "PostHog, wenn aktiviert (siehe Datenschutz)"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Zwei Wege ausprobieren.** Legen Sie einen Checkpoint an, verzweigen Sie die Sitzung und vergleichen Sie die Änderungen im Diff-Viewer.",
          "**Agent im Hintergrund.** Starten Sie einen eigenen Agenten für ein Projekt und lesen Sie seine Protokolle im Ausführungsverlauf.",
          "**Nutzung prüfen.** Das Usage Dashboard zeigt Kosten und Token nach Modell, Projekt und Datum; die Daten lassen sich exportieren.",
          "**MCP-Server übernehmen.** Importieren Sie Ihre Server-Konfiguration aus Claude Desktop und testen Sie die Verbindung."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Claude-Code-CLI fehlt.** Laut Fehlerbehebung im README bedeutet „claude command not found“, dass die CLI nicht installiert oder nicht im PATH ist.",
          "**Node auf macOS nicht gefunden.** Nutzer melden den Fehler „env: node: No such file or directory“ ([Issue #94](https://github.com/winfunc/opcode/issues/94), Nutzerbericht).",
          "**MCP-Server laden nicht.** Nutzer melden diese Meldung im Zusammenhang mit dem Auffinden von Claude Code ([Issue #44](https://github.com/winfunc/opcode/issues/44), Nutzerbericht).",
          "**Zu wenig Speicher beim Bauen.** Das README empfiehlt `cargo build -j 2`, wenn der Build an Speichermangel scheitert."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut README bleiben alle Daten auf Ihrem Rechner und opcode hat keine Telemetrie, doch die Release-Notes und der Quellcode des Projekts erwähnen Analysen; die Aussagen müssen daher zusammen gelesen werden.**"
        ],
        items: [
          "Der Abschnitt Security im README nennt lokale Speicherung und keine Telemetrie.",
          "Die Release-Notes zu v0.2.0 sagen „Added anonymized analytics tracking“, und der Quellcode enthält ein Analytics-Modul mit PostHog sowie einen Einwilligungsdialog namens Help Improve opcode.",
          "Im Einwilligungscode sind die Standardeinstellungen aktiviert; was ein Release-Build tatsächlich sendet, geht aus dem Quellcode nicht hervor.",
          "Auf der Projekt-Website wurde keine Datenschutzerklärung gefunden; Claude-Code-Anfragen unterliegen den Bedingungen von Anthropic, die PromptQuorum nicht geprüft hat."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "opcode im Vergleich zu Alternativen",
        content: [
          "Diese Werkzeuge legen eine Desktop-Oberfläche um Coding-Agenten, unterscheiden sich aber im Umfang."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "opcode",
            "Sinnvoll, wenn": "Sie möchten eine GUI für Claude-Code-Sitzungen und Agenten",
            Preis: "Kostenlos (Open Source)"
          },
          {
            Werkzeug: "[Orca](/de/power-local-llm/orca-review)",
            "Sinnvoll, wenn": "Sie möchten einen Agenten-Arbeitsbereich für mehrere Coding-CLIs",
            Preis: "Kostenlos (Open Source)"
          },
          {
            Werkzeug: "[T3 Code](/de/power-local-llm/t3-code-review)",
            "Sinnvoll, wenn": "Sie möchten eine Oberfläche für Ihre Coding-Agenten",
            Preis: "Kostenlos (Open Source)"
          },
          {
            Werkzeug: "[CC Switch](/de/power-local-llm/cc-switch-review)",
            "Sinnvoll, wenn": "Sie möchten Konfiguration und Routing mehrerer Tools verwalten",
            Preis: "Kostenlos (Open Source)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist opcode kostenlos?",
            a: "Die App ist quelloffen unter AGPL-3.0. Die Nutzung von Claude Code gehört nicht zu opcode und hat eigene Zugangsvoraussetzungen."
          },
          {
            q: "Läuft opcode unter Windows?",
            a: "GitHub Releases listen nur macOS- und Linux-Builds; das README beschreibt für Windows 10 und 11 den Bau aus dem Quellcode."
          },
          {
            q: "Wird opcode noch aktualisiert?",
            a: "Das neueste GitHub-Release ist v0.2.0 vom 31. August 2025, der letzte Commit des Repositorys stammt vom 6. November 2026."
          },
          {
            q: "Braucht opcode eine GPU?",
            a: "Nein. Es führt kein Modell aus; Claude Code ruft Cloud-Modelle auf."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "opcode passt zu Claude-Code-Nutzern, die Sitzungen visuell durchsuchen, Agenten bauen und die Nutzung verfolgen möchten.",
          "Die Vorbehalte: Es setzt Claude Code und die Cloud von Anthropic voraus, dokumentiert kein lokales Modell, die Aussage des README zur Telemetrie und der Analytics-Code zeigen in unterschiedliche Richtungen, und das letzte Release stammt von 2025."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/winfunc/opcode) — README, Lizenz, Commits und Quelldateien.",
          "[opcode-Website](https://opcode.sh/) — Produktseite.",
          "[Release v0.2.0](https://github.com/winfunc/opcode/releases/tag/v0.2.0) — Version, Downloads und Release-Notes.",
          "[Analytics-Modul](https://github.com/winfunc/opcode/tree/main/src/lib/analytics) — PostHog- und Einwilligungscode.",
          "[Claude-Code-Starter](https://github.com/winfunc/opcode/blob/main/src-tauri/src/claude_binary.rs) — weitergegebene Umgebungsvariablen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Orca Review](/de/power-local-llm/orca-review) — ein Agenten-Arbeitsbereich mit parallelen Worktrees.",
          "[CC Switch Review](/de/power-local-llm/cc-switch-review) — Konfiguration und Routing für Coding-Tools.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/opcode-review-hero-es.webp",
    title: "opcode reseña: la GUI de Claude Code con puntos de control",
    seoTitle: "opcode reseña: la GUI de Claude Code con puntos de control",
    intro: "opcode es una app de escritorio de código abierto, creada con Tauri, que añade una interfaz gráfica a Claude Code: explorar proyectos y sesiones, agentes personalizados, seguimiento de uso y gestión de servidores MCP. No es una app de IA local: necesita la herramienta de línea de comandos Claude Code, que llama a los modelos en la nube de Anthropic. Esta reseña explica qué se queda en tu equipo y qué no.",
    metaDescription: "Reseña de opcode: GUI de código abierto para Claude Code con puntos de control para bifurcar y restaurar, agentes propios y MCP. Instalación.",
    twitterDescription: "Bifurca y restaura sesiones de Claude Code desde una app de escritorio, según el README de opcode. Instalación, agentes, privacidad y alternativas.",
    audience: "Usuarios de Claude Code que quieren una interfaz gráfica y necesitan saber qué se ejecuta en local y qué se envía a la nube.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opcode review",
    targetKeywords: [
      "reseña de opcode",
      "opcode claude code gui",
      "opcode agentes claude code",
      "app de escritorio claude code",
      "opcode modelo local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**El punto fuerte de opcode, según su README, es una línea de tiempo de puntos de control: guardas una sesión de Claude Code, la bifurcas y vuelves a un estado anterior desde una app de escritorio.** También gestiona sesiones, agentes personalizados, uso y servidores MCP en tu equipo. El trabajo de IA lo hace Claude Code, que llama a los modelos de Anthropic; el proyecto no documenta ninguna opción de modelo local.",
    quickAnswerTop: {
      es: {
        question: "¿Puede opcode usar un modelo local?",
        answer: "El README y los archivos fuente que leyó PromptQuorum no describen ningún modelo local ni endpoint personalizado: opcode inicia el binario de Claude Code y solo le pasa una lista corta de variables de entorno.",
        bullets: [
          "Requiere la CLI de Claude Code, que se instala por separado.",
          "El README dice que todos los datos se quedan en tu equipo y no menciona telemetría; las notas de la versión v0.2.0 y el código fuente mencionan analítica anonimizada.",
          "La última versión en GitHub es la v0.2.0 del 31 de agosto de 2025; el último commit de la rama principal es del 6 de noviembre de 2026."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener opcode",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar opcode",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace opcode",
        anchor: "what-is-opcode"
      },
      {
        label: "Conexión con la IA y uso local",
        anchor: "local-ai-tools"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "opcode es una app de escritorio que envuelve Claude Code en una interfaz gráfica para sesiones, agentes y seguimiento de uso."
          },
          {
            type: "plain-terms",
            text: "Exploras los proyectos que Claude Code guarda en tu carpeta personal, retomas sesiones y creas agentes personalizados con sus propios prompts y permisos."
          }
        ],
        items: [
          "opcode gestiona sesiones de Claude Code, agentes personalizados, analítica de uso, servidores MCP y puntos de control en una sola app de escritorio.",
          "Requiere la CLI de Claude Code; las llamadas al modelo pasan por Claude Code hasta Anthropic.",
          "La licencia es AGPL-3.0, y las compilaciones de GitHub Releases cubren macOS y Linux.",
          "El README dice que no hay telemetría; las notas de la v0.2.0 y el código fuente mencionan analítica anonimizada.",
          "El proyecto afirma que no está afiliado a Anthropic."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado opcode en la práctica. Esta reseña se basa en el sitio web, el README, las páginas de versiones, los archivos fuente y el registro de incidencias del proyecto."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener opcode",
        content: [
          "**Descarga opcode desde GitHub Releases: la v0.2.0 incluye un DMG universal para macOS y paquetes AppImage y DEB para Linux; para Windows, el README describe compilar desde el código fuente.** La CLI de Claude Code debe instalarse por separado."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[opcode.sh](https://opcode.sh/)"
          },
          {
            Elemento: "Descarga",
            Enlace: "[GitHub Releases](https://github.com/winfunc/opcode/releases)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[opcode en GitHub](https://github.com/winfunc/opcode)"
          },
          {
            Elemento: "CLI necesaria",
            Enlace: "[Claude Code](https://claude.ai/code)"
          },
          {
            Elemento: "Fuente de analítica",
            Enlace: "[Módulo de analítica](https://github.com/winfunc/opcode/tree/main/src/lib/analytics)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[Texto de la licencia](https://github.com/winfunc/opcode/blob/main/LICENSE)"
          }
        ],
        note: "El README sigue diciendo que los ejecutables se publicarán pronto, aunque la v0.2.0 los incluye. PromptQuorum no encontró una página de política de privacidad en el sitio del proyecto."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar opcode",
        numberedItems: [
          "Instala la CLI de Claude Code y compruébala con `claude --version`.",
          "En macOS o Linux, descarga el DMG, AppImage o DEB desde las [versiones de GitHub](https://github.com/winfunc/opcode/releases); en Windows, compila desde el código como indica el README.",
          "Abre opcode y elige CC Agents o Projects; detecta tu carpeta ~/.claude.",
          "Para crear un agente, define nombre, icono y prompt de sistema, elige un modelo Claude y fija los permisos de archivos y red.",
          "Revisa el diálogo de consentimiento de analítica cuando aparezca y elige qué compartir."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Estas son las cifras que da el README para compilar desde el código.**"
        ],
        items: [
          "**Sistema:** Windows 10 u 11, macOS 11 o posterior, o Linux como Ubuntu 20.04 o posterior.",
          "**Memoria:** mínimo 4 GB de RAM, 8 GB recomendados.",
          "**Almacenamiento:** al menos 1 GB libre.",
          "**GPU:** opcode no necesita ninguna, porque no ejecuta modelos."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "opcode"
        ],
        rows: [
          {
            Atributo: "Versión",
            opcode: "0.2.0"
          },
          {
            Atributo: "Última actualización",
            opcode: "6 de noviembre de 2026"
          },
          {
            Atributo: "Licencia",
            opcode: "AGPL-3.0"
          },
          {
            Atributo: "Plataforma",
            opcode: "Compilaciones para macOS y Linux; Windows desde el código fuente"
          },
          {
            Atributo: "Hardware",
            opcode: "Notas de compilación: 4 GB de RAM, 8 GB recomendados"
          },
          {
            Atributo: "GPU",
            opcode: "opcode no lo usa; Claude Code se ejecuta en la nube"
          },
          {
            Atributo: "Precio",
            opcode: "Gratis; el acceso a Claude Code es aparte"
          },
          {
            Atributo: "Empresa",
            opcode: "Asterisk (mencionada en el README)"
          }
        ]
      },
      whatIs: {
        id: "what-is-opcode",
        title: "Qué hace opcode",
        content: [
          "**opcode da a Claude Code una interfaz gráfica.** Según su README, lista los proyectos de ~/.claude/projects/, permite retomar sesiones anteriores y edita archivos CLAUDE.md con vista previa en vivo.",
          "Los agentes personalizados tienen su propio prompt de sistema, elección de modelo y permisos de archivos y red, y pueden ejecutarse como procesos en segundo plano con historial.",
          "Un panel de uso registra coste y tokens por modelo, proyecto y fecha, y una línea de tiempo de puntos de control permite bifurcar y restaurar sesiones. opcode también gestiona servidores MCP y puede importarlos desde Claude Desktop."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Conexión con la IA y uso local",
        content: [
          "**opcode no ejecuta ningún modelo: inicia el binario de Claude Code, que envía las solicitudes a los modelos en la nube de Anthropic.** El README indica la CLI de Claude Code como requisito y aclara que el proyecto no está afiliado a Anthropic.",
          "El README y los archivos fuente que leyó PromptQuorum no describen modelo local, endpoint de modelo personalizado ni opción de Ollama. El código solo pasa al proceso de Claude Code una lista corta de variables de entorno, como PATH y HOME, y la app tiene ajustes de proxy HTTP, que son ajustes de red y no de modelo.",
          "Así que lo local es la app y sus datos, no la IA."
        ],
        columns: [
          "Parte",
          "Dónde se ejecuta"
        ],
        rows: [
          {
            Parte: "App de escritorio y biblioteca de agentes",
            "Dónde se ejecuta": "Tu equipo (app Tauri)"
          },
          {
            Parte: "Proyectos e historial de sesiones",
            "Dónde se ejecuta": "Tu equipo, en ~/.claude"
          },
          {
            Parte: "Llamadas al modelo",
            "Dónde se ejecuta": "Claude Code y luego la nube de Anthropic"
          },
          {
            Parte: "Analítica de uso",
            "Dónde se ejecuta": "PostHog, si está activada (ver Privacidad)"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Prueba dos caminos.** Crea un punto de control, bifurca la sesión y compara los cambios en el visor de diferencias.",
          "**Un agente en segundo plano.** Inicia un agente propio en un proyecto y lee sus registros en el historial.",
          "**Revisa tu consumo.** El Usage Dashboard muestra coste y tokens por modelo, proyecto y fecha, y permite exportar los datos.",
          "**Reutiliza servidores MCP.** Importa la configuración de Claude Desktop y prueba la conexión."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Falta la CLI de Claude Code.** Según la solución de problemas del README, «claude command not found» significa que la CLI no está instalada o no está en el PATH.",
          "**Node no encontrado en macOS.** Usuarios informan del error «env: node: No such file or directory» ([incidencia n.º 94](https://github.com/winfunc/opcode/issues/94), informe de usuario).",
          "**Los servidores MCP no cargan.** Usuarios informan de este mensaje y lo relacionan con la localización de Claude Code ([incidencia n.º 44](https://github.com/winfunc/opcode/issues/44), informe de usuario).",
          "**Compilar con poca memoria.** El README sugiere `cargo build -j 2` si la compilación se queda sin memoria."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**El README dice que todos los datos se quedan en tu equipo y que opcode no tiene telemetría, pero las notas de versión y el código fuente del propio proyecto mencionan analítica, así que las afirmaciones deben leerse juntas.**"
        ],
        items: [
          "La sección Security del README indica almacenamiento local y sin telemetría.",
          "Las notas de la v0.2.0 dicen \"Added anonymized analytics tracking\", y el código fuente contiene un módulo de analítica que usa PostHog, con un diálogo de consentimiento titulado Help Improve opcode.",
          "En el código de consentimiento, los ajustes por defecto están activados; el código fuente no muestra qué envía realmente una versión compilada.",
          "No se encontró una página de política de privacidad en el sitio del proyecto, y las solicitudes de Claude Code se rigen por los términos de Anthropic, que PromptQuorum no revisó."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "opcode frente a alternativas",
        content: [
          "Estas herramientas ponen una interfaz de escritorio alrededor de agentes de programación, pero difieren en alcance."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "opcode",
            "Elígela si": "Quieres una GUI para sesiones y agentes de Claude Code",
            Precio: "Gratis (código abierto)"
          },
          {
            Herramienta: "[Orca](/es/power-local-llm/orca-review)",
            "Elígela si": "Quieres un espacio de agentes para varias CLIs de programación",
            Precio: "Gratis (código abierto)"
          },
          {
            Herramienta: "[T3 Code](/es/power-local-llm/t3-code-review)",
            "Elígela si": "Quieres una interfaz para los agentes de programación que usas",
            Precio: "Gratis (código abierto)"
          },
          {
            Herramienta: "[CC Switch](/es/power-local-llm/cc-switch-review)",
            "Elígela si": "Quieres gestionar configuración y enrutamiento de varias herramientas",
            Precio: "Gratis (código abierto)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿opcode es gratis?",
            a: "La app es de código abierto bajo AGPL-3.0. Usar Claude Code no forma parte de opcode y tiene sus propios requisitos de acceso."
          },
          {
            q: "¿opcode funciona en Windows?",
            a: "GitHub Releases solo lista compilaciones para macOS y Linux; el README describe compilar desde el código fuente para Windows 10 y 11."
          },
          {
            q: "¿opcode sigue actualizándose?",
            a: "La última versión en GitHub es la v0.2.0 del 31 de agosto de 2025, y el último commit del repositorio es del 6 de noviembre de 2026."
          },
          {
            q: "¿opcode necesita GPU?",
            a: "No. No ejecuta ningún modelo; Claude Code llama a modelos en la nube."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "opcode encaja con usuarios de Claude Code que quieren explorar sesiones de forma visual, crear agentes y seguir el uso.",
          "Las reservas: depende de Claude Code y de la nube de Anthropic, no documenta modelo local, la afirmación del README sobre telemetría y el código de analítica apuntan en direcciones distintas, y la última versión es de 2025."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/winfunc/opcode) — README, licencia, commits y archivos fuente.",
          "[Sitio web de opcode](https://opcode.sh/) — página del producto.",
          "[Versión v0.2.0](https://github.com/winfunc/opcode/releases/tag/v0.2.0) — versión, descargas y notas.",
          "[Módulo de analítica](https://github.com/winfunc/opcode/tree/main/src/lib/analytics) — código de PostHog y consentimiento.",
          "[Lanzador de Claude Code](https://github.com/winfunc/opcode/blob/main/src-tauri/src/claude_binary.rs) — variables de entorno que se pasan."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Orca](/es/power-local-llm/orca-review) — un espacio de agentes con worktrees paralelos.",
          "[Reseña de CC Switch](/es/power-local-llm/cc-switch-review) — configuración y enrutamiento para herramientas de programación.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/opcode-review-hero-fr.webp",
    title: "opcode avis : l’interface Claude Code à points de reprise",
    seoTitle: "opcode avis : l’interface Claude Code à points de reprise",
    intro: "opcode est une application de bureau open source, construite avec Tauri, qui ajoute une interface graphique à Claude Code : navigation dans les projets et sessions, agents personnalisés, suivi d’utilisation et gestion des serveurs MCP. Ce n’est pas une application d’IA locale : elle exige l’outil en ligne de commande Claude Code, qui appelle les modèles cloud d’Anthropic. Cet avis explique ce qui reste sur votre machine et ce qui n’y reste pas.",
    metaDescription: "Avis opcode : interface open source pour Claude Code avec points de reprise à dupliquer et restaurer, agents personnalisés et MCP. Installation.",
    twitterDescription: "Dupliquez et restaurez des sessions Claude Code depuis une application de bureau, selon le README d’opcode. Installation, agents, confidentialité.",
    audience: "Utilisateurs de Claude Code qui veulent une interface graphique et doivent savoir ce qui tourne en local et ce qui part dans le cloud.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opcode review",
    targetKeywords: [
      "test opcode",
      "opcode claude code gui",
      "opcode agents claude code",
      "application de bureau claude code",
      "opcode modèle local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**L’atout d’opcode, d’après son README, est une chronologie de points de reprise : vous enregistrez une session Claude Code, vous la dupliquez et revenez à un état antérieur depuis une application de bureau.** Elle gère aussi sessions, agents personnalisés, usage et serveurs MCP sur votre machine. Le travail d’IA est effectué par Claude Code, qui appelle les modèles d’Anthropic ; le projet ne documente aucune option de modèle local.",
    quickAnswerTop: {
      fr: {
        question: "opcode peut-il utiliser un modèle local ?",
        answer: "Le README et les fichiers source lus par PromptQuorum ne décrivent aucun modèle local ni point d’accès personnalisé : opcode lance le binaire Claude Code et ne lui transmet qu’une courte liste de variables d’environnement.",
        bullets: [
          "Il exige la CLI Claude Code, installée séparément.",
          "Le README indique que toutes les données restent sur votre machine et ne mentionne aucune télémétrie ; les notes de version v0.2.0 et le code source évoquent des statistiques anonymisées.",
          "La dernière version GitHub est la v0.2.0 du 31 août 2025 ; le dernier commit de la branche principale date du 6 novembre 2026."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir opcode",
        anchor: "get-it"
      },
      {
        label: "Installer opcode pas à pas",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait opcode",
        anchor: "what-is-opcode"
      },
      {
        label: "Connexion à l’IA et usage local",
        anchor: "local-ai-tools"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "opcode est une application de bureau qui enveloppe Claude Code dans une interface graphique pour les sessions, les agents et le suivi d’usage."
          },
          {
            type: "plain-terms",
            text: "Vous parcourez les projets que Claude Code conserve dans votre dossier personnel, reprenez des sessions et créez des agents personnalisés avec leurs propres prompts et autorisations."
          }
        ],
        items: [
          "opcode gère les sessions Claude Code, agents personnalisés, statistiques d’usage, serveurs MCP et points de contrôle dans une seule application de bureau.",
          "Il exige la CLI Claude Code ; les appels au modèle passent par Claude Code vers Anthropic.",
          "La licence est AGPL-3.0, et les builds de GitHub Releases couvrent macOS et Linux.",
          "Le README indique qu’il n’y a pas de télémétrie ; les notes de la v0.2.0 et le code source évoquent des statistiques anonymisées.",
          "Le projet indique ne pas être affilié à Anthropic."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé opcode en pratique. Cet avis s’appuie sur le site, le README, les pages de versions, les fichiers source et le suivi des tickets du projet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir opcode",
        content: [
          "**Téléchargez opcode depuis GitHub Releases : la v0.2.0 propose un DMG universel pour macOS et des paquets AppImage et DEB pour Linux ; pour Windows, le README décrit une compilation depuis les sources.** La CLI Claude Code doit être installée séparément."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[opcode.sh](https://opcode.sh/)"
          },
          {
            "Élément": "Téléchargement",
            Lien: "[GitHub Releases](https://github.com/winfunc/opcode/releases)"
          },
          {
            "Élément": "Code source",
            Lien: "[opcode sur GitHub](https://github.com/winfunc/opcode)"
          },
          {
            "Élément": "CLI requise",
            Lien: "[Claude Code](https://claude.ai/code)"
          },
          {
            "Élément": "Source des statistiques",
            Lien: "[Module analytics](https://github.com/winfunc/opcode/tree/main/src/lib/analytics)"
          },
          {
            "Élément": "Licence",
            Lien: "[Texte de la licence](https://github.com/winfunc/opcode/blob/main/LICENSE)"
          }
        ],
        note: "Le README dit encore que les exécutables seront publiés bientôt, alors que la v0.2.0 les propose. PromptQuorum n’a trouvé aucune page de politique de confidentialité sur le site du projet."
      },
      setup: {
        id: "setup",
        title: "Installer opcode pas à pas",
        numberedItems: [
          "Installez la CLI Claude Code et vérifiez-la avec `claude --version`.",
          "Sur macOS ou Linux, téléchargez le DMG, l’AppImage ou le DEB depuis les [versions GitHub](https://github.com/winfunc/opcode/releases) ; sous Windows, compilez depuis les sources comme l’indique le README.",
          "Lancez opcode et choisissez CC Agents ou Projects ; il détecte votre dossier ~/.claude.",
          "Pour créer un agent, définissez son nom, son icône et son prompt système, choisissez un modèle Claude et réglez les droits sur les fichiers et le réseau.",
          "Examinez la fenêtre de consentement sur les statistiques quand elle apparaît et choisissez ce que vous partagez."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Voici les valeurs données par le README pour compiler depuis les sources.**"
        ],
        items: [
          "**Système :** Windows 10 ou 11, macOS 11 ou plus, ou Linux comme Ubuntu 20.04 ou plus.",
          "**Mémoire :** 4 Go de RAM au minimum, 8 Go recommandés.",
          "**Stockage :** au moins 1 Go libre.",
          "**GPU :** aucun n’est nécessaire pour opcode, qui n’exécute aucun modèle."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "opcode"
        ],
        rows: [
          {
            "Critère": "Version",
            opcode: "0.2.0"
          },
          {
            "Critère": "Dernière mise à jour",
            opcode: "6 novembre 2026"
          },
          {
            "Critère": "Licence",
            opcode: "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            opcode: "Builds macOS et Linux ; Windows depuis les sources"
          },
          {
            "Critère": "Matériel",
            opcode: "Notes de compilation : 4 Go de RAM, 8 Go conseillés"
          },
          {
            "Critère": "GPU",
            opcode: "Non utilisé par opcode ; Claude Code tourne dans le cloud"
          },
          {
            "Critère": "Prix",
            opcode: "Gratuit ; l’accès à Claude Code est séparé"
          },
          {
            "Critère": "Société",
            opcode: "Asterisk (citée dans le README)"
          }
        ]
      },
      whatIs: {
        id: "what-is-opcode",
        title: "Ce que fait opcode",
        content: [
          "**opcode donne à Claude Code une interface graphique.** Selon son README, il liste les projets de ~/.claude/projects/, permet de reprendre d’anciennes sessions et modifie les fichiers CLAUDE.md avec aperçu en direct.",
          "Les agents personnalisés ont leur propre prompt système, leur choix de modèle et leurs autorisations fichiers et réseau, et peuvent tourner en arrière-plan avec un historique d’exécution.",
          "Un tableau de bord d’usage suit le coût et les tokens par modèle, projet et date, et une chronologie de points de contrôle permet de bifurquer et de restaurer des sessions. opcode gère aussi les serveurs MCP et peut les importer depuis Claude Desktop."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Connexion à l’IA et usage local",
        content: [
          "**opcode n’exécute aucun modèle : il lance le binaire Claude Code, qui envoie les requêtes aux modèles cloud d’Anthropic.** Le README cite la CLI Claude Code comme prérequis et précise que le projet n’est pas affilié à Anthropic.",
          "Le README et les fichiers source lus par PromptQuorum ne décrivent ni modèle local, ni point d’accès de modèle personnalisé, ni option Ollama. Le code ne transmet au processus Claude Code qu’une courte liste de variables d’environnement, comme PATH et HOME, et l’application propose des réglages de proxy HTTP, qui sont des réglages réseau et non de modèle.",
          "Le local concerne donc l’application et ses données, pas l’IA."
        ],
        columns: [
          "Élément",
          "Où il s’exécute"
        ],
        rows: [
          {
            "Élément": "Application et bibliothèque d’agents",
            "Où il s’exécute": "Votre machine (application Tauri)"
          },
          {
            "Élément": "Projets et historique des sessions",
            "Où il s’exécute": "Votre machine, dans ~/.claude"
          },
          {
            "Élément": "Appels au modèle",
            "Où il s’exécute": "Claude Code, puis cloud d’Anthropic"
          },
          {
            "Élément": "Statistiques d’usage",
            "Où il s’exécute": "PostHog, si activé (voir Confidentialité)"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Tester deux approches.** Créez un point de reprise, dupliquez la session et comparez les changements dans la vue des différences.",
          "**Lancer un agent en arrière-plan.** Démarrez un agent personnalisé sur un projet et lisez ses journaux dans l’historique.",
          "**Suivre votre consommation.** Le Usage Dashboard affiche coûts et tokens par modèle, projet et date, avec export des données.",
          "**Réutiliser des serveurs MCP.** Importez la configuration de Claude Desktop et testez la connexion."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**CLI Claude Code absente.** Selon le dépannage du README, « claude command not found » signifie que la CLI n’est pas installée ou pas dans le PATH.",
          "**Node introuvable sur macOS.** Des utilisateurs signalent l’erreur « env: node: No such file or directory » ([ticket n° 94](https://github.com/winfunc/opcode/issues/94), signalement d’utilisateur).",
          "**Les serveurs MCP ne se chargent pas.** Des utilisateurs signalent ce message et le relient à la détection de Claude Code ([ticket n° 44](https://github.com/winfunc/opcode/issues/44), signalement d’utilisateur).",
          "**Compiler avec trop peu de mémoire.** Le README suggère `cargo build -j 2` si la compilation manque de mémoire."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Le README dit que toutes les données restent sur votre machine et qu’opcode n’a pas de télémétrie, mais les notes de version et le code source du projet évoquent des statistiques ; les déclarations doivent donc être lues ensemble.**"
        ],
        items: [
          "La section Security du README indique un stockage local et aucune télémétrie.",
          "Les notes de la v0.2.0 disent « Added anonymized analytics tracking », et le code source contient un module analytics utilisant PostHog, avec une boîte de dialogue de consentement intitulée Help Improve opcode.",
          "Dans le code de consentement, les réglages par défaut sont activés ; le code source ne montre pas ce qu’envoie réellement un build de production.",
          "Aucune page de politique de confidentialité n’a été trouvée sur le site du projet, et les requêtes de Claude Code relèvent des conditions d’Anthropic, que PromptQuorum n’a pas examinées."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "opcode face aux alternatives",
        content: [
          "Ces outils placent une interface de bureau autour d’agents de code, mais leur portée diffère."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "opcode",
            "À choisir si": "Vous voulez une GUI pour les sessions et agents Claude Code",
            Prix: "Gratuit (open source)"
          },
          {
            Outil: "[Orca](/fr/power-local-llm/orca-review)",
            "À choisir si": "Vous voulez un espace d’agents pour plusieurs CLI de code",
            Prix: "Gratuit (open source)"
          },
          {
            Outil: "[T3 Code](/fr/power-local-llm/t3-code-review)",
            "À choisir si": "Vous voulez une interface pour vos agents de code",
            Prix: "Gratuit (open source)"
          },
          {
            Outil: "[CC Switch](/fr/power-local-llm/cc-switch-review)",
            "À choisir si": "Vous voulez gérer config et routage de plusieurs outils",
            Prix: "Gratuit (open source)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "opcode est-il gratuit ?",
            a: "L’application est open source sous AGPL-3.0. L’utilisation de Claude Code ne fait pas partie d’opcode et a ses propres conditions d’accès."
          },
          {
            q: "opcode fonctionne-t-il sous Windows ?",
            a: "GitHub Releases ne liste que des builds macOS et Linux ; le README décrit une compilation depuis les sources pour Windows 10 et 11."
          },
          {
            q: "opcode est-il encore mis à jour ?",
            a: "La dernière version GitHub est la v0.2.0 du 31 août 2025, et le dernier commit du dépôt date du 6 novembre 2026."
          },
          {
            q: "opcode a-t-il besoin d’un GPU ?",
            a: "Non. Il n’exécute aucun modèle ; Claude Code appelle des modèles cloud."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "opcode convient aux utilisateurs de Claude Code qui veulent parcourir leurs sessions visuellement, créer des agents et suivre l’usage.",
          "Les réserves : il dépend de Claude Code et du cloud d’Anthropic, ne documente aucun modèle local, la déclaration du README sur la télémétrie et le code analytics vont dans des sens différents, et la dernière version date de 2025."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/winfunc/opcode) — README, licence, commits et fichiers source.",
          "[Site d’opcode](https://opcode.sh/) — page produit.",
          "[Version v0.2.0](https://github.com/winfunc/opcode/releases/tag/v0.2.0) — version, téléchargements et notes.",
          "[Module analytics](https://github.com/winfunc/opcode/tree/main/src/lib/analytics) — code PostHog et consentement.",
          "[Lanceur de Claude Code](https://github.com/winfunc/opcode/blob/main/src-tauri/src/claude_binary.rs) — variables d’environnement transmises."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Orca](/fr/power-local-llm/orca-review) — un espace d’agents avec worktrees parallèles.",
          "[Avis CC Switch](/fr/power-local-llm/cc-switch-review) — config et routage pour outils de code.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/opcode-review-hero-ja.webp",
    title: "opcodeレビュー：分岐できるClaude Code用GUI",
    seoTitle: "opcodeレビュー：分岐できるClaude Code用GUI",
    intro: "opcodeは、Tauriで作られたオープンソースのデスクトップアプリで、Claude Codeにグラフィカルな画面を追加します。プロジェクトとセッションの閲覧、カスタムエージェント、使用量の追跡、MCPサーバー管理ができます。ローカルAIアプリではなく、Anthropicのクラウドモデルを呼び出すコマンドラインツールのClaude Codeが必要です。このレビューでは、手元のパソコンに残るものと残らないものを説明します。",
    metaDescription: "opcodeレビュー。Claude Codeのセッションを分岐・復元できるチェックポイント、カスタムエージェント、MCP管理を備えたOSSのGUI。導入とプライバシー。",
    twitterDescription: "README によれば、デスクトップアプリでClaude Codeのセッションを分岐・復元できます。導入手順、エージェント、プライバシー、代替を解説。",
    audience: "グラフィカルな画面を使いたいClaude Codeユーザーで、何がローカルで動き何がクラウドに送られるかを知りたい方向けです。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opcode review",
    targetKeywords: [
      "opcode レビュー",
      "opcode claude code gui",
      "opcode claude code エージェント",
      "claude code デスクトップアプリ",
      "opcode ローカルモデル"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**READMEによると、opcodeの特長はチェックポイントのタイムラインです。Claude Codeのセッションを保存し、分岐させ、デスクトップアプリから以前の状態に戻せます。** セッション、カスタムエージェント、使用量、MCPサーバーも手元のパソコンで管理できます。AIの処理はAnthropicのモデルを呼び出すClaude Codeが行い、ローカルモデルの選択肢は記載されていません。",
    quickAnswerTop: {
      ja: {
        question: "opcodeでローカルモデルは使えますか？",
        answer: "PromptQuorumが読んだREADMEとソースファイルには、ローカルモデルやカスタムエンドポイントの記載はありません。opcodeはClaude Codeのバイナリを起動し、短い環境変数のリストだけを渡します。",
        bullets: [
          "別途インストールするClaude Code CLIが必要です。",
          "READMEには、すべてのデータは手元のパソコンに残り、テレメトリはないと書かれています。一方、v0.2.0のリリースノートとソースには匿名化された分析への言及があります。",
          "GitHubの最新リリースは2025年8月31日のv0.2.0で、mainブランチの最終コミットは2026年11月6日です。"
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "opcodeの入手方法",
        anchor: "get-it"
      },
      {
        label: "opcodeのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware-requirements"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "opcodeでできること",
        anchor: "what-is-opcode"
      },
      {
        label: "AIへの接続とローカル利用",
        anchor: "local-ai-tools"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
      },
      {
        label: "代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "opcodeは、Claude Codeをセッション、エージェント、使用量追跡のためのグラフィカルな画面で包むデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "Claude Codeがホームフォルダに保存するプロジェクトを閲覧し、セッションを再開し、独自のプロンプトと権限を持つカスタムエージェントを作成できます。"
          }
        ],
        items: [
          "opcodeは、Claude Codeのセッション、カスタムエージェント、使用量分析、MCPサーバー、チェックポイントを1つのデスクトップアプリで管理します。",
          "Claude Code CLIが必要で、モデルの呼び出しはClaude Code経由でAnthropicに送られます。",
          "ライセンスはAGPL-3.0で、GitHub ReleasesのビルドはmacOSとLinuxに対応しています。",
          "READMEにはテレメトリなしとありますが、v0.2.0のリリースノートとソースには匿名化された分析への言及があります。",
          "プロジェクトは、Anthropicとは提携していないとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはopcodeを実機で検証していません。本レビューはプロジェクトのウェブサイト、README、リリースページ、ソースファイル、Issueトラッカーに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "opcodeの入手方法",
        content: [
          "**opcodeはGitHub Releasesからダウンロードできます。v0.2.0にはmacOS用ユニバーサルDMGと、Linux用のAppImageおよびDEBパッケージがあり、WindowsについてはREADMEがソースからのビルドを説明しています。** Claude Code CLIは別途インストールが必要です。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "ウェブサイト",
            "リンク": "[opcode.sh](https://opcode.sh/)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[GitHub Releases](https://github.com/winfunc/opcode/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのopcode](https://github.com/winfunc/opcode)"
          },
          {
            "項目": "必要なCLI",
            "リンク": "[Claude Code](https://claude.ai/code)"
          },
          {
            "項目": "分析のソース",
            "リンク": "[分析モジュール](https://github.com/winfunc/opcode/tree/main/src/lib/analytics)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス全文](https://github.com/winfunc/opcode/blob/main/LICENSE)"
          }
        ],
        note: "READMEにはリリース版の実行ファイルを近日公開すると書かれたままですが、v0.2.0には含まれています。PromptQuorumはプロジェクトのウェブサイトでプライバシーポリシーのページを見つけられませんでした。"
      },
      setup: {
        id: "setup",
        title: "opcodeのセットアップ手順",
        numberedItems: [
          "Claude Code CLIをインストールし、`claude --version` で確認します。",
          "macOSかLinuxでは[GitHubのリリース](https://github.com/winfunc/opcode/releases)からDMG、AppImage、DEBを入手します。WindowsはREADMEの手順でソースからビルドします。",
          "opcodeを起動してCC AgentsかProjectsを選びます。~/.claudeは自動で検出されます。",
          "エージェントは名前、アイコン、システムプロンプトを決め、Claudeのモデルを選び、ファイルとネットワークの権限を設定します。",
          "分析の同意ダイアログが表示されたら内容を確認し、共有する範囲を選びます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要なハードウェア",
        content: [
          "**以下はソースからのビルドについてREADMEが示す値です。**"
        ],
        items: [
          "**OS：** Windows 10/11、macOS 11以降、Ubuntu 20.04以降などのLinux。",
          "**メモリ：** 最低4GB、推奨8GB。",
          "**空き容量：** 1GB以上。",
          "**GPU：** opcodeはモデルを実行しないため不要です。日本語のやり取りの品質はClaude側のモデルに依存します。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "opcode"
        ],
        rows: [
          {
            "項目": "バージョン",
            opcode: "0.2.0"
          },
          {
            "項目": "最終更新",
            opcode: "2026年11月6日"
          },
          {
            "項目": "ライセンス",
            opcode: "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            opcode: "macOSとLinux用ビルド、Windowsはソースから"
          },
          {
            "項目": "必要環境",
            opcode: "ソースビルドの注記：RAM 4 GB、8 GB推奨"
          },
          {
            "項目": "GPU",
            opcode: "opcodeは使用せず、Claude Codeはクラウドで動作"
          },
          {
            "項目": "料金",
            opcode: "無料、Claude Codeの利用は別"
          },
          {
            "項目": "運営会社",
            opcode: "Asterisk（READMEに記載）"
          }
        ]
      },
      whatIs: {
        id: "what-is-opcode",
        title: "opcodeでできること",
        content: [
          "**opcodeはClaude Codeにグラフィカルな画面を与えます。** READMEによると、~/.claude/projects/にあるプロジェクトを一覧表示し、過去のセッションを再開でき、CLAUDE.mdファイルをライブプレビュー付きで編集できます。",
          "カスタムエージェントは、独自のシステムプロンプト、モデルの選択、ファイルとネットワークの権限を持ち、実行履歴付きのバックグラウンドプロセスとして動かせます。",
          "使用量ダッシュボードはモデル、プロジェクト、日付ごとにコストとトークンを追跡し、チェックポイントのタイムラインでセッションを分岐・復元できます。opcodeはMCPサーバーも管理し、Claude Desktopから取り込めます。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AIへの接続とローカル利用",
        content: [
          "**opcodeはモデルを実行しません。Claude Codeのバイナリを起動し、それがAnthropicのクラウドモデルにリクエストを送ります。** READMEはClaude Code CLIを前提条件として挙げ、プロジェクトはAnthropicと提携していないと明記しています。",
          "PromptQuorumが読んだREADMEとソースファイルには、ローカルモデル、カスタムのモデルエンドポイント、Ollamaの選択肢は記載されていません。ソースがClaude Codeのプロセスに渡すのはPATHやHOMEなどの短い環境変数のリストだけで、アプリにはHTTPプロキシ用の設定がありますが、これはモデルではなくネットワークの設定です。",
          "つまりローカルなのはアプリとそのデータであり、AIではありません。"
        ],
        columns: [
          "部分",
          "動作する場所"
        ],
        rows: [
          {
            "部分": "デスクトップアプリとエージェント",
            "動作する場所": "お使いのパソコン（Tauriアプリ）"
          },
          {
            "部分": "プロジェクトとセッション履歴",
            "動作する場所": "お使いのパソコンの~/.claude"
          },
          {
            "部分": "モデルの呼び出し",
            "動作する場所": "Claude Code、その先はAnthropicのクラウド"
          },
          {
            "部分": "使用量の分析",
            "動作する場所": "有効時はPostHog（プライバシー参照）"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**2つの方針を比べる。** チェックポイントを作り、セッションを分岐して差分ビューアで変更を比較します。",
          "**エージェントを裏で実行。** プロジェクトでカスタムエージェントを動かし、実行履歴のログを確認します。",
          "**使用量を確認。** Usage Dashboardでモデル、プロジェクト、日付ごとの費用とトークンを確認し、書き出せます。",
          "**MCPサーバーを再利用。** Claude Desktopの設定を取り込み、接続をテストします。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Claude Code CLIがない。** READMEのトラブルシューティングでは、「claude command not found」はCLIが未導入かPATHにない状態とされます。",
          "**macOSでNodeが見つからない。** 「env: node: No such file or directory」というエラーが報告されています（[Issue #94](https://github.com/winfunc/opcode/issues/94)、利用者の報告）。",
          "**MCPサーバーが読み込めない。** このメッセージが報告されており、Claude Codeの検出との関連が指摘されています（[Issue #44](https://github.com/winfunc/opcode/issues/44)、利用者の報告）。",
          "**メモリ不足でビルドする。** ビルドでメモリが足りない場合、READMEは `cargo build -j 2` を提案しています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**READMEにはすべてのデータが手元に残りテレメトリはないとありますが、プロジェクト自身のリリースノートとソースには分析への言及があるため、両方を合わせて読む必要があります。**"
        ],
        items: [
          "READMEのSecurityセクションには、ローカル保存でテレメトリなしと書かれています。",
          "v0.2.0のリリースノートには「Added anonymized analytics tracking」とあり、ソースにはPostHogを使う分析モジュールと、Help Improve opcodeという同意ダイアログがあります。",
          "同意のコードでは初期設定が有効です。リリースビルドが実際に何を送信するかは、ソースからは分かりません。",
          "プロジェクトのウェブサイトでプライバシーポリシーのページは見つからず、Claude CodeのリクエストにはAnthropicの規約が適用されますが、PromptQuorumは確認していません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "opcodeと代替候補",
        content: [
          "これらのツールはコーディングエージェントにデスクトップ画面を付けますが、対象範囲が異なります。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
          {
            "ツール": "opcode",
            "向いている場合": "Claude Codeのセッションとエージェント用のGUIが欲しい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[Orca](/ja/power-local-llm/orca-review)",
            "向いている場合": "複数のコーディングCLI向けのエージェント作業環境が欲しい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[T3 Code](/ja/power-local-llm/t3-code-review)",
            "向いている場合": "使っているコーディングエージェントを1つの画面で扱いたい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[CC Switch](/ja/power-local-llm/cc-switch-review)",
            "向いている場合": "複数ツールの設定とルーティングを管理したい",
            "料金": "無料（オープンソース）"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "opcodeは無料ですか？",
            a: "アプリはAGPL-3.0のオープンソースです。Claude Codeの利用はopcodeに含まれず、独自のアクセス条件があります。"
          },
          {
            q: "opcodeはWindowsで動きますか？",
            a: "GitHub ReleasesにあるのはmacOSとLinuxのビルドだけで、READMEはWindows 10と11向けにソースからのビルドを説明しています。"
          },
          {
            q: "opcodeはまだ更新されていますか？",
            a: "GitHubの最新リリースは2025年8月31日のv0.2.0で、リポジトリの最終コミットは2026年11月6日です。"
          },
          {
            q: "opcodeにGPUは必要ですか？",
            a: "いいえ。モデルは実行せず、Claude Codeがクラウドモデルを呼び出します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "opcodeは、セッションを視覚的に閲覧し、エージェントを作り、使用量を追跡したいClaude Codeユーザーに向いています。",
          "留意点：Claude CodeとAnthropicのクラウドに依存し、ローカルモデルの記載がなく、READMEのテレメトリに関する記述と分析コードは食い違っており、最新リリースは2025年のものです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/winfunc/opcode) — README、ライセンス、コミット、ソースファイル。",
          "[opcodeのウェブサイト](https://opcode.sh/) — 製品ページ。",
          "[リリースv0.2.0](https://github.com/winfunc/opcode/releases/tag/v0.2.0) — バージョン、ダウンロード、リリースノート。",
          "[分析モジュール](https://github.com/winfunc/opcode/tree/main/src/lib/analytics) — PostHogと同意のコード。",
          "[Claude Code起動処理](https://github.com/winfunc/opcode/blob/main/src-tauri/src/claude_binary.rs) — 引き渡される環境変数。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Orcaレビュー](/ja/power-local-llm/orca-review) — 並列worktreeを備えたエージェント作業環境。",
          "[CC Switchレビュー](/ja/power-local-llm/cc-switch-review) — コーディングツールの設定とルーティング。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/opcode-review-hero-zh.webp",
    title: "opcode 评测：带检查点的 Claude Code 界面",
    seoTitle: "opcode 评测：带检查点的 Claude Code 界面",
    intro: "opcode 是一款用 Tauri 构建的开源桌面应用，为 Claude Code 增加图形界面：浏览项目和会话、自定义智能体、用量跟踪以及 MCP 服务器管理。它不是本地 AI 应用：需要命令行工具 Claude Code，而后者会调用 Anthropic 的云端模型。本评测说明哪些内容留在你的电脑上，哪些不会。",
    metaDescription: "opcode 评测：开源的 Claude Code 图形界面，支持检查点分叉与恢复、自定义智能体和 MCP 管理。本评测包含安装步骤、硬件要求与隐私要点。",
    twitterDescription: "据 opcode 的 README，可在桌面应用中分叉并恢复 Claude Code 会话。含安装、智能体、隐私要点与替代方案。",
    audience: "想要图形界面的 Claude Code 用户，需要了解哪些内容在本地运行、哪些会发送到云端。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opcode review",
    targetKeywords: [
      "opcode 评测",
      "opcode claude code 图形界面",
      "opcode claude code 智能体",
      "claude code 桌面应用",
      "opcode 本地模型"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据 README，opcode 的亮点是检查点时间线：你可以保存 Claude Code 会话、创建分支，并在桌面应用中恢复到之前的状态。** 它还在你的电脑上管理会话、自定义智能体、用量和 MCP 服务器。AI 工作由调用 Anthropic 模型的 Claude Code 完成，项目没有记载本地模型选项。",
    quickAnswerTop: {
      zh: {
        question: "opcode 能使用本地模型吗？",
        answer: "PromptQuorum 读到的 README 和源码文件没有描述本地模型或自定义端点：opcode 启动 Claude Code 可执行文件，只向它传递一小串环境变量。",
        bullets: [
          "它需要 Claude Code CLI，需单独安装。",
          "README 称所有数据都留在你的电脑上、没有遥测；v0.2.0 的发布说明和源码则提到匿名分析。",
          "GitHub 最新版本是 2025 年 8 月 31 日的 v0.2.0；主分支最后一次提交是 2026 年 11 月 6 日。"
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 opcode",
        anchor: "get-it"
      },
      {
        label: "opcode 安装步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "opcode 能做什么",
        anchor: "what-is-opcode"
      },
      {
        label: "AI 连接与本地使用",
        anchor: "local-ai-tools"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "同类工具",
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
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "opcode 是一款桌面应用，为 Claude Code 提供会话、智能体和用量跟踪的图形界面。"
          },
          {
            type: "plain-terms",
            text: "你可以浏览 Claude Code 保存在主目录中的项目、恢复会话，并创建带有独立提示词和权限的自定义智能体。"
          }
        ],
        items: [
          "opcode 在一个桌面应用中管理 Claude Code 会话、自定义智能体、用量分析、MCP 服务器和检查点。",
          "它需要 Claude Code CLI；模型调用经由 Claude Code 发往 Anthropic。",
          "许可证为 AGPL-3.0，GitHub Releases 上的构建覆盖 macOS 和 Linux。",
          "README 称没有遥测；v0.2.0 发布说明和源码提到匿名分析。",
          "该项目称与 Anthropic 没有关联。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 opcode。本文依据项目官网、README、发布页面、源码文件和问题跟踪器撰写。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 opcode",
        content: [
          "**可从 GitHub Releases 下载 opcode：v0.2.0 提供 macOS 通用 DMG，以及 Linux 的 AppImage 和 DEB 包；Windows 方面，README 介绍的是从源码构建。** Claude Code CLI 需要单独安装。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[opcode.sh](https://opcode.sh/)"
          },
          {
            "项目": "下载",
            "链接": "[GitHub Releases](https://github.com/winfunc/opcode/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 opcode](https://github.com/winfunc/opcode)"
          },
          {
            "项目": "所需 CLI",
            "链接": "[Claude Code](https://claude.ai/code)"
          },
          {
            "项目": "分析模块源码",
            "链接": "[分析模块](https://github.com/winfunc/opcode/tree/main/src/lib/analytics)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证全文](https://github.com/winfunc/opcode/blob/main/LICENSE)"
          }
        ],
        note: "README 仍写着可执行文件即将发布，而 v0.2.0 已列出它们。PromptQuorum 在项目官网上没有找到隐私政策页面。"
      },
      setup: {
        id: "setup",
        title: "opcode 安装步骤",
        numberedItems: [
          "安装 Claude Code CLI，并用 `claude --version` 检查。",
          "macOS 或 Linux 从 [GitHub 发布页](https://github.com/winfunc/opcode/releases)下载 DMG、AppImage 或 DEB；Windows 按 README 从源码构建。",
          "启动 opcode，选择 CC Agents 或 Projects；它会识别你的 ~/.claude 目录。",
          "创建智能体时，设置名称、图标和系统提示词，选择 Claude 模型，并设定文件与网络权限。",
          "出现分析同意对话框时仔细查看，选择愿意分享的内容。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**以下是 README 针对源码构建给出的数值。**"
        ],
        items: [
          "**系统：** Windows 10/11、macOS 11 及以上，或 Ubuntu 20.04 等 Linux。",
          "**内存：** 最低 4 GB，建议 8 GB。",
          "**存储：** 至少 1 GB 可用空间。",
          "**GPU：** opcode 不运行模型，因此不需要。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "opcode"
        ],
        rows: [
          {
            "项目": "版本",
            opcode: "0.2.0"
          },
          {
            "项目": "最后更新",
            opcode: "2026年11月6日"
          },
          {
            "项目": "许可证",
            opcode: "AGPL-3.0"
          },
          {
            "项目": "平台",
            opcode: "macOS 和 Linux 构建；Windows 需从源码构建"
          },
          {
            "项目": "硬件",
            opcode: "源码构建说明：4 GB 内存，建议 8 GB"
          },
          {
            "项目": "GPU",
            opcode: "opcode 不使用；Claude Code 在云端运行"
          },
          {
            "项目": "价格",
            opcode: "免费；Claude Code 的访问另行计算"
          },
          {
            "项目": "公司",
            opcode: "Asterisk（README 中提及）"
          }
        ]
      },
      whatIs: {
        id: "what-is-opcode",
        title: "opcode 能做什么",
        content: [
          "**opcode 为 Claude Code 提供图形前端。** 据其 README，它会列出 ~/.claude/projects/ 下的项目，支持恢复过去的会话，并可带实时预览地编辑 CLAUDE.md 文件。",
          "自定义智能体有自己的系统提示词、模型选择以及文件和网络权限，可作为带运行历史的后台进程运行。",
          "用量仪表板按模型、项目和日期跟踪费用与 token，检查点时间线可用于分叉和恢复会话。opcode 还管理 MCP 服务器，并可从 Claude Desktop 导入。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AI 连接与本地使用",
        content: [
          "**opcode 不运行任何模型：它启动 Claude Code 可执行文件，由后者向 Anthropic 的云端模型发送请求。** README 把 Claude Code CLI 列为前提条件，并说明该项目与 Anthropic 没有关联。",
          "PromptQuorum 读到的 README 和源码文件没有描述本地模型、自定义模型端点或 Ollama 选项。源码只向 Claude Code 进程传递 PATH、HOME 等一小串环境变量，应用有 HTTP 代理设置，但那是网络设置而非模型设置。",
          "因此本地的是应用及其数据，而不是 AI。"
        ],
        columns: [
          "部分",
          "运行位置"
        ],
        rows: [
          {
            "部分": "桌面应用和智能体库",
            "运行位置": "你的电脑（Tauri 应用）"
          },
          {
            "部分": "项目和会话历史",
            "运行位置": "你的电脑，位于 ~/.claude"
          },
          {
            "部分": "模型调用",
            "运行位置": "Claude Code，随后到 Anthropic 云端"
          },
          {
            "部分": "用量分析",
            "运行位置": "启用时使用 PostHog（见隐私）"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**尝试两种方案。** 建立检查点，分叉会话，在差异查看器中比较改动。",
          "**后台运行智能体。** 在项目上启动自定义智能体，在运行历史中查看日志。",
          "**查看用量。** Usage Dashboard 按模型、项目和日期显示费用与令牌数，并可导出。",
          "**复用 MCP 服务器。** 从 Claude Desktop 导入配置并测试连接。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**缺少 Claude Code CLI。** README 故障排除说明，“claude command not found” 表示 CLI 未安装或不在 PATH 中。",
          "**macOS 找不到 Node。** 有用户报告错误 “env: node: No such file or directory”（[问题 #94](https://github.com/winfunc/opcode/issues/94)，用户反馈）。",
          "**MCP 服务器加载失败。** 有用户报告此提示，并认为与定位 Claude Code 有关（[问题 #44](https://github.com/winfunc/opcode/issues/44)，用户反馈）。",
          "**内存不足时构建。** 构建内存不够时，README 建议使用 `cargo build -j 2`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**README 称所有数据留在你的电脑上、opcode 没有遥测，但项目自己的发布说明和源码提到了分析，因此这些说法需要结合起来看。**"
        ],
        items: [
          "README 的 Security 部分写着本地存储、没有遥测。",
          "v0.2.0 发布说明写有“Added anonymized analytics tracking”，源码中包含使用 PostHog 的分析模块，以及名为 Help Improve opcode 的同意对话框。",
          "同意代码中的默认设置为启用；仅凭源码无法看出正式构建实际发送什么。",
          "项目官网上没有找到隐私政策页面，Claude Code 的请求适用 Anthropic 自己的条款，PromptQuorum 未审阅。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "opcode 与同类工具",
        content: [
          "这些工具都为编程智能体提供桌面界面，但范围不同。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "opcode",
            "适合场景": "想要 Claude Code 会话和智能体的图形界面",
            "价格": "免费（开源）"
          },
          {
            "工具": "[Orca](/zh/power-local-llm/orca-review)",
            "适合场景": "想要面向多个编程 CLI 的智能体工作区",
            "价格": "免费（开源）"
          },
          {
            "工具": "[T3 Code](/zh/power-local-llm/t3-code-review)",
            "适合场景": "想用一个界面操作已在用的编程智能体",
            "价格": "免费（开源）"
          },
          {
            "工具": "[CC Switch](/zh/power-local-llm/cc-switch-review)",
            "适合场景": "想管理多个编程工具的配置和路由",
            "价格": "免费（开源）"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "opcode 免费吗？",
            a: "该应用以 AGPL-3.0 开源。使用 Claude Code 不属于 opcode，有自己的访问要求。"
          },
          {
            q: "opcode 能在 Windows 上运行吗？",
            a: "GitHub Releases 只列出 macOS 和 Linux 构建；README 介绍了在 Windows 10 和 11 上从源码构建。"
          },
          {
            q: "opcode 还在更新吗？",
            a: "GitHub 最新版本是 2025 年 8 月 31 日的 v0.2.0，仓库最后一次提交是 2026 年 11 月 6 日。"
          },
          {
            q: "opcode 需要 GPU 吗？",
            a: "不需要。它不运行模型；Claude Code 调用云端模型。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "opcode 适合想以可视化方式浏览会话、构建智能体并跟踪用量的 Claude Code 用户。",
          "需要注意：它依赖 Claude Code 和 Anthropic 的云端，没有记载本地模型，README 的无遥测说法与分析代码方向不一致，最新版本发布于 2025 年。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/winfunc/opcode) — README、许可证、提交和源码文件。",
          "[opcode 官网](https://opcode.sh/) — 产品页面。",
          "[版本 v0.2.0](https://github.com/winfunc/opcode/releases/tag/v0.2.0) — 版本、下载和发布说明。",
          "[分析模块](https://github.com/winfunc/opcode/tree/main/src/lib/analytics) — PostHog 和同意代码。",
          "[Claude Code 启动器](https://github.com/winfunc/opcode/blob/main/src-tauri/src/claude_binary.rs) — 传递的环境变量。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Orca 评测](/zh/power-local-llm/orca-review) — 带并行 worktree 的智能体工作区。",
          "[CC Switch 评测](/zh/power-local-llm/cc-switch-review) — 编程工具的配置和路由。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/opcode-review-hero-pt.webp",
    title: "opcode análise: a GUI do Claude Code com pontos de retorno",
    seoTitle: "opcode análise: a GUI do Claude Code com pontos de retorno",
    intro: "O opcode é um app de desktop de código aberto, feito com Tauri, que adiciona uma interface gráfica ao Claude Code: navegação por projetos e sessões, agentes personalizados, acompanhamento de uso e gerenciamento de servidores MCP. Não é um app de IA local: ele precisa da ferramenta de linha de comando Claude Code, que chama os modelos em nuvem da Anthropic. Esta análise mostra o que fica na sua máquina e o que não fica.",
    metaDescription: "Análise do opcode: GUI de código aberto para o Claude Code com pontos de retorno para ramificar e restaurar, agentes próprios e MCP. Instalação.",
    twitterDescription: "Ramifique e restaure sessões do Claude Code em um app de desktop, segundo o README do opcode. Instalação, agentes, privacidade e alternativas.",
    audience: "Usuários do Claude Code que querem uma interface gráfica e precisam saber o que roda localmente e o que vai para a nuvem.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opcode review",
    targetKeywords: [
      "análise do opcode",
      "opcode claude code gui",
      "opcode agentes claude code",
      "app de desktop claude code",
      "opcode modelo local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O destaque do opcode, segundo o README, é uma linha do tempo de pontos de retorno: você salva uma sessão do Claude Code, cria uma ramificação e volta a um estado anterior em um app de desktop.** Ele também gerencia sessões, agentes personalizados, uso e servidores MCP na sua máquina. O trabalho de IA é feito pelo Claude Code, que chama os modelos da Anthropic; o projeto não documenta nenhuma opção de modelo local.",
    quickAnswerTop: {
      pt: {
        question: "O opcode pode usar um modelo local?",
        answer: "O README e os arquivos-fonte que o PromptQuorum leu não descrevem modelo local nem endpoint personalizado: o opcode inicia o binário do Claude Code e repassa a ele apenas uma lista curta de variáveis de ambiente.",
        bullets: [
          "Ele exige a CLI do Claude Code, instalada separadamente.",
          "O README diz que todos os dados ficam na sua máquina e não cita telemetria; as notas da versão v0.2.0 e o código-fonte mencionam análises anonimizadas.",
          "A versão mais recente no GitHub é a v0.2.0, de 31 de agosto de 2025; o último commit da branch principal é de 6 de novembro de 2026."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o opcode",
        anchor: "get-it"
      },
      {
        label: "Como instalar o opcode",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o opcode faz",
        anchor: "what-is-opcode"
      },
      {
        label: "Conexão com a IA e uso local",
        anchor: "local-ai-tools"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O opcode é um app de desktop que envolve o Claude Code em uma interface gráfica para sessões, agentes e acompanhamento de uso."
          },
          {
            type: "plain-terms",
            text: "Você navega pelos projetos que o Claude Code guarda na sua pasta pessoal, retoma sessões e cria agentes personalizados com prompts e permissões próprios."
          }
        ],
        items: [
          "O opcode gerencia sessões do Claude Code, agentes personalizados, análise de uso, servidores MCP e checkpoints em um só app de desktop.",
          "Ele exige a CLI do Claude Code; as chamadas ao modelo passam pelo Claude Code até a Anthropic.",
          "A licença é AGPL-3.0, e as builds do GitHub Releases cobrem macOS e Linux.",
          "O README diz que não há telemetria; as notas da v0.2.0 e o código-fonte mencionam análises anonimizadas.",
          "O projeto afirma não ter afiliação com a Anthropic."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o opcode na prática. Esta análise se baseia no site, no README, nas páginas de versões, nos arquivos-fonte e no registro de problemas do projeto."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o opcode",
        content: [
          "**Baixe o opcode no GitHub Releases: a v0.2.0 traz um DMG universal para macOS e pacotes AppImage e DEB para Linux; para Windows, o README descreve a compilação a partir do código-fonte.** A CLI do Claude Code precisa ser instalada separadamente."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[opcode.sh](https://opcode.sh/)"
          },
          {
            Item: "Download",
            Link: "[GitHub Releases](https://github.com/winfunc/opcode/releases)"
          },
          {
            Item: "Código-fonte",
            Link: "[opcode no GitHub](https://github.com/winfunc/opcode)"
          },
          {
            Item: "CLI necessária",
            Link: "[Claude Code](https://claude.ai/code)"
          },
          {
            Item: "Fonte da análise",
            Link: "[Módulo de análise](https://github.com/winfunc/opcode/tree/main/src/lib/analytics)"
          },
          {
            Item: "Licença",
            Link: "[Texto da licença](https://github.com/winfunc/opcode/blob/main/LICENSE)"
          }
        ],
        note: "O README ainda diz que os executáveis serão publicados em breve, embora a v0.2.0 os liste. O PromptQuorum não encontrou página de política de privacidade no site do projeto."
      },
      setup: {
        id: "setup",
        title: "Como instalar o opcode",
        numberedItems: [
          "Instale a CLI do Claude Code e confira com `claude --version`.",
          "No macOS ou Linux, baixe o DMG, AppImage ou DEB nas [versões do GitHub](https://github.com/winfunc/opcode/releases); no Windows, compile a partir do código como descreve o README.",
          "Abra o opcode e escolha CC Agents ou Projects; ele detecta sua pasta ~/.claude.",
          "Para criar um agente, defina nome, ícone e prompt de sistema, escolha um modelo Claude e ajuste as permissões de arquivos e rede.",
          "Revise a janela de consentimento de análise quando ela aparecer e escolha o que compartilhar."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Estes são os valores que o README dá para compilar a partir do código.**"
        ],
        items: [
          "**Sistema:** Windows 10 ou 11, macOS 11 ou mais recente, ou Linux como Ubuntu 20.04 ou mais recente.",
          "**Memória:** mínimo de 4 GB de RAM, 8 GB recomendados.",
          "**Armazenamento:** pelo menos 1 GB livre.",
          "**GPU:** o opcode não precisa de nenhuma, pois não executa modelos."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "opcode"
        ],
        rows: [
          {
            Atributo: "Versão",
            opcode: "0.2.0"
          },
          {
            Atributo: "Última atualização",
            opcode: "6 de novembro de 2026"
          },
          {
            Atributo: "Licença",
            opcode: "AGPL-3.0"
          },
          {
            Atributo: "Plataforma",
            opcode: "Builds para macOS e Linux; Windows pelo código-fonte"
          },
          {
            Atributo: "Hardware",
            opcode: "Notas de build: 4 GB de RAM, 8 GB recomendados"
          },
          {
            Atributo: "GPU",
            opcode: "Não usada pelo opcode; o Claude Code roda na nuvem"
          },
          {
            Atributo: "Preço",
            opcode: "Grátis; o acesso ao Claude Code é separado"
          },
          {
            Atributo: "Empresa",
            opcode: "Asterisk (citada no README)"
          }
        ]
      },
      whatIs: {
        id: "what-is-opcode",
        title: "O que o opcode faz",
        content: [
          "**O opcode dá ao Claude Code uma interface gráfica.** Segundo o README, ele lista os projetos em ~/.claude/projects/, permite retomar sessões anteriores e edita arquivos CLAUDE.md com visualização ao vivo.",
          "Os agentes personalizados têm prompt de sistema, escolha de modelo e permissões de arquivos e rede próprios, e podem rodar como processos em segundo plano com histórico de execução.",
          "Um painel de uso acompanha custo e tokens por modelo, projeto e data, e uma linha do tempo de checkpoints permite ramificar e restaurar sessões. O opcode também gerencia servidores MCP e pode importá-los do Claude Desktop."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Conexão com a IA e uso local",
        content: [
          "**O opcode não executa nenhum modelo: ele inicia o binário do Claude Code, que envia as solicitações aos modelos em nuvem da Anthropic.** O README lista a CLI do Claude Code como pré-requisito e diz que o projeto não é afiliado à Anthropic.",
          "O README e os arquivos-fonte que o PromptQuorum leu não descrevem modelo local, endpoint de modelo personalizado nem opção de Ollama. O código repassa ao processo do Claude Code apenas uma lista curta de variáveis de ambiente, como PATH e HOME, e o app tem configurações de proxy HTTP, que são configurações de rede, não de modelo.",
          "Portanto o local é o app e seus dados, não a IA."
        ],
        columns: [
          "Parte",
          "Onde roda"
        ],
        rows: [
          {
            Parte: "App de desktop e biblioteca de agentes",
            "Onde roda": "Sua máquina (app Tauri)"
          },
          {
            Parte: "Projetos e histórico de sessões",
            "Onde roda": "Sua máquina, em ~/.claude"
          },
          {
            Parte: "Chamadas ao modelo",
            "Onde roda": "Claude Code, depois a nuvem da Anthropic"
          },
          {
            Parte: "Análise de uso",
            "Onde roda": "PostHog, quando ativada (veja Privacidade)"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Teste dois caminhos.** Crie um ponto de retorno, ramifique a sessão e compare as mudanças no visualizador de diferenças.",
          "**Agente em segundo plano.** Inicie um agente próprio em um projeto e leia os registros no histórico.",
          "**Confira o uso.** O Usage Dashboard mostra custo e tokens por modelo, projeto e data, com exportação dos dados.",
          "**Reaproveite servidores MCP.** Importe a configuração do Claude Desktop e teste a conexão."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**CLI do Claude Code ausente.** Segundo a solução de problemas do README, “claude command not found” significa que a CLI não está instalada ou não está no PATH.",
          "**Node não encontrado no macOS.** Usuários relatam o erro “env: node: No such file or directory” ([issue nº 94](https://github.com/winfunc/opcode/issues/94), relato de usuário).",
          "**Servidores MCP não carregam.** Usuários relatam essa mensagem e a relacionam à localização do Claude Code ([issue nº 44](https://github.com/winfunc/opcode/issues/44), relato de usuário).",
          "**Compilar com pouca memória.** O README sugere `cargo build -j 2` quando a compilação fica sem memória."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**O README diz que todos os dados ficam na sua máquina e que o opcode não tem telemetria, mas as notas de versão e o código-fonte do próprio projeto mencionam análises, então as afirmações precisam ser lidas juntas.**"
        ],
        items: [
          "A seção Security do README lista armazenamento local e nenhuma telemetria.",
          "As notas da v0.2.0 dizem \"Added anonymized analytics tracking\", e o código-fonte contém um módulo de análise que usa PostHog, com um diálogo de consentimento chamado Help Improve opcode.",
          "No código de consentimento, as configurações padrão estão ativadas; o código-fonte não mostra o que uma build de produção realmente envia.",
          "Nenhuma página de política de privacidade foi encontrada no site do projeto, e as solicitações do Claude Code seguem os termos da Anthropic, que o PromptQuorum não revisou."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "opcode frente às alternativas",
        content: [
          "Estas ferramentas colocam uma interface de desktop em torno de agentes de programação, mas diferem em escopo."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "opcode",
            "Escolha se": "Você quer uma GUI para sessões e agentes do Claude Code",
            "Preço": "Grátis (código aberto)"
          },
          {
            Ferramenta: "[Orca](/pt/power-local-llm/orca-review)",
            "Escolha se": "Você quer um espaço de agentes para várias CLIs de programação",
            "Preço": "Grátis (código aberto)"
          },
          {
            Ferramenta: "[T3 Code](/pt/power-local-llm/t3-code-review)",
            "Escolha se": "Você quer uma interface para os agentes que já usa",
            "Preço": "Grátis (código aberto)"
          },
          {
            Ferramenta: "[CC Switch](/pt/power-local-llm/cc-switch-review)",
            "Escolha se": "Você quer gerenciar configuração e roteamento de várias ferramentas",
            "Preço": "Grátis (código aberto)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O opcode é grátis?",
            a: "O app é de código aberto sob AGPL-3.0. O uso do Claude Code não faz parte do opcode e tem seus próprios requisitos de acesso."
          },
          {
            q: "O opcode funciona no Windows?",
            a: "O GitHub Releases lista apenas builds para macOS e Linux; o README descreve a compilação a partir do código-fonte para Windows 10 e 11."
          },
          {
            q: "O opcode ainda é atualizado?",
            a: "A versão mais recente no GitHub é a v0.2.0, de 31 de agosto de 2025, e o último commit do repositório é de 6 de novembro de 2026."
          },
          {
            q: "O opcode precisa de GPU?",
            a: "Não. Ele não executa modelo; o Claude Code chama modelos em nuvem."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O opcode combina com usuários do Claude Code que querem navegar por sessões de forma visual, criar agentes e acompanhar o uso.",
          "As ressalvas: ele depende do Claude Code e da nuvem da Anthropic, não documenta modelo local, a afirmação do README sobre telemetria e o código de análise apontam em direções diferentes, e a última versão é de 2025."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/winfunc/opcode) — README, licença, commits e arquivos-fonte.",
          "[Site do opcode](https://opcode.sh/) — página do produto.",
          "[Versão v0.2.0](https://github.com/winfunc/opcode/releases/tag/v0.2.0) — versão, downloads e notas.",
          "[Módulo de análise](https://github.com/winfunc/opcode/tree/main/src/lib/analytics) — código do PostHog e do consentimento.",
          "[Inicializador do Claude Code](https://github.com/winfunc/opcode/blob/main/src-tauri/src/claude_binary.rs) — variáveis de ambiente repassadas."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Orca](/pt/power-local-llm/orca-review) — um espaço de agentes com worktrees paralelos.",
          "[Análise do CC Switch](/pt/power-local-llm/cc-switch-review) — configuração e roteamento para ferramentas de programação.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/opcode-review-hero-ar.webp",
    title: "مراجعة opcode: واجهة Claude Code بنقاط استعادة للجلسات",
    seoTitle: "مراجعة opcode: واجهة Claude Code بنقاط استعادة للجلسات",
    intro: "opcode تطبيق سطح مكتب مفتوح المصدر مبني بـ Tauri يضيف واجهة رسومية إلى Claude Code: تصفح المشاريع والجلسات، ووكلاء مخصصون، وتتبع الاستخدام، وإدارة خوادم MCP. ليس تطبيق ذكاء اصطناعي محليًا: فهو يحتاج إلى أداة سطر الأوامر Claude Code التي تستدعي نماذج Anthropic السحابية. توضح هذه المراجعة ما يبقى على جهازك وما لا يبقى.",
    metaDescription: "مراجعة opcode: واجهة مفتوحة المصدر لـ Claude Code بنقاط استعادة يمكن تفريعها، ووكلاء مخصصين وإدارة MCP. خطوات الإعداد وحقائق الخصوصية.",
    twitterDescription: "فرّع جلسات Claude Code واستعدها من تطبيق سطح مكتب، بحسب README الخاص بـ opcode. الإعداد والوكلاء والخصوصية والبدائل.",
    audience: "مستخدمو Claude Code الذين يريدون واجهة رسومية ويحتاجون إلى معرفة ما يعمل محليًا وما يُرسل إلى السحابة.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opcode review",
    targetKeywords: [
      "مراجعة opcode",
      "opcode واجهة claude code",
      "opcode وكلاء claude code",
      "تطبيق سطح مكتب claude code",
      "opcode نموذج محلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ما يميز opcode بحسب README هو خط زمني لنقاط الاستعادة: تحفظ جلسة Claude Code وتفرّعها وتعود إلى حالة سابقة من تطبيق سطح مكتب.** كما يدير الجلسات والوكلاء المخصصين والاستخدام وخوادم MCP على جهازك. أما عمل الذكاء الاصطناعي فينفّذه Claude Code الذي يستدعي نماذج Anthropic، ولا يوثّق المشروع أي خيار لنموذج محلي.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع opcode استخدام نموذج محلي؟",
        answer: "لا يصف README ولا ملفات المصدر التي قرأها PromptQuorum نموذجًا محليًا أو نقطة وصول مخصصة: يشغّل opcode الملف التنفيذي لـ Claude Code ويمرّر إليه قائمة قصيرة فقط من متغيرات البيئة.",
        bullets: [
          "يتطلب Claude Code CLI الذي يُثبَّت بشكل منفصل.",
          "يقول README إن جميع البيانات تبقى على جهازك ولا يذكر قياسًا عن بُعد؛ أما ملاحظات الإصدار v0.2.0 والمصدر فتذكران تحليلات مجهولة الهوية.",
          "أحدث إصدار على GitHub هو v0.2.0 بتاريخ 31 أغسطس 2025؛ وآخر إيداع في الفرع الرئيسي بتاريخ 6 نوفمبر 2026."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على opcode",
        anchor: "get-it"
      },
      {
        label: "خطوات إعداد opcode",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل opcode",
        anchor: "what-is-opcode"
      },
      {
        label: "الاتصال بالذكاء الاصطناعي والاستخدام المحلي",
        anchor: "local-ai-tools"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والقيود",
        anchor: "privacy"
      },
      {
        label: "البدائل",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "opcode تطبيق سطح مكتب يغلّف Claude Code بواجهة رسومية للجلسات والوكلاء وتتبع الاستخدام."
          },
          {
            type: "plain-terms",
            text: "تتصفح المشاريع التي يحفظها Claude Code في مجلدك الرئيسي، وتستأنف الجلسات، وتنشئ وكلاء مخصصين بموجّهات وأذونات خاصة بهم."
          }
        ],
        items: [
          "يدير opcode جلسات Claude Code والوكلاء المخصصين وتحليل الاستخدام وخوادم MCP ونقاط الحفظ في تطبيق سطح مكتب واحد.",
          "يتطلب Claude Code CLI؛ وتمر استدعاءات النموذج عبر Claude Code إلى Anthropic.",
          "الرخصة AGPL-3.0، وتغطي النسخ على GitHub Releases نظامي macOS وLinux.",
          "يقول README إنه لا يوجد قياس عن بُعد؛ وتذكر ملاحظات الإصدار v0.2.0 والمصدر تحليلات مجهولة الهوية.",
          "يقول المشروع إنه غير تابع لشركة Anthropic."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum تطبيق opcode عمليًا. تستند هذه المراجعة إلى موقع المشروع وREADME وصفحات الإصدارات وملفات المصدر ومتتبع المشكلات."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على opcode",
        content: [
          "**نزّل opcode من GitHub Releases: يضم الإصدار v0.2.0 ملف DMG شاملًا لنظام macOS وحزمتي AppImage وDEB لنظام Linux؛ أما لنظام Windows فيصف README البناء من المصدر.** يجب تثبيت Claude Code CLI بشكل منفصل."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[opcode.sh](https://opcode.sh/)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[GitHub Releases](https://github.com/winfunc/opcode/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[opcode على GitHub](https://github.com/winfunc/opcode)"
          },
          {
            "البند": "الأداة المطلوبة",
            "الرابط": "[Claude Code](https://claude.ai/code)"
          },
          {
            "البند": "مصدر التحليلات",
            "الرابط": "[وحدة التحليلات](https://github.com/winfunc/opcode/tree/main/src/lib/analytics)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[نص الرخصة](https://github.com/winfunc/opcode/blob/main/LICENSE)"
          }
        ],
        note: "ما زال README يقول إن الملفات التنفيذية ستُنشر قريبًا، مع أن v0.2.0 يسردها. لم يجد PromptQuorum صفحة سياسة خصوصية في موقع المشروع."
      },
      setup: {
        id: "setup",
        title: "خطوات إعداد opcode",
        numberedItems: [
          "ثبّت Claude Code CLI وتحقق منها بالأمر `claude --version`.",
          "على macOS أو Linux نزّل DMG أو AppImage أو DEB من [إصدارات GitHub](https://github.com/winfunc/opcode/releases)، وعلى Windows ابنِ من المصدر كما يصف README.",
          "شغّل opcode واختر CC Agents أو Projects؛ يكتشف التطبيق مجلد ~/.claude.",
          "لإنشاء وكيل حدد اسمه وأيقونته وتعليمات النظام واختر نموذج Claude واضبط أذونات الملفات والشبكة.",
          "راجع نافذة الموافقة على التحليلات عند ظهورها واختر ما تريد مشاركته."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**هذه هي الأرقام التي يذكرها README للبناء من المصدر.**"
        ],
        items: [
          "**النظام:** Windows 10 أو 11، أو macOS 11 أو أحدث، أو Linux مثل Ubuntu 20.04 أو أحدث.",
          "**الذاكرة:** 4 GB على الأقل، ويُنصح بـ 8 GB.",
          "**التخزين:** 1 GB فارغ على الأقل.",
          "**GPU:** لا يحتاج opcode إلى أي منها لأنه لا يشغّل نماذج."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "opcode"
        ],
        rows: [
          {
            "البند": "الإصدار",
            opcode: "0.2.0"
          },
          {
            "البند": "آخر تحديث",
            opcode: "6 نوفمبر 2026"
          },
          {
            "البند": "الرخصة",
            opcode: "AGPL-3.0"
          },
          {
            "البند": "المنصة",
            opcode: "نسخ macOS وLinux؛ وWindows من المصدر"
          },
          {
            "البند": "العتاد",
            opcode: "ملاحظات البناء: 4 GB ذاكرة، ويُنصح بـ 8 GB"
          },
          {
            "البند": "GPU",
            opcode: "لا يستخدمها opcode؛ فـ Claude Code يعمل في السحابة"
          },
          {
            "البند": "السعر",
            opcode: "مجاني؛ والوصول إلى Claude Code منفصل"
          },
          {
            "البند": "الشركة",
            opcode: "Asterisk (مذكورة في README)"
          }
        ]
      },
      whatIs: {
        id: "what-is-opcode",
        title: "ماذا يفعل opcode",
        content: [
          "**يمنح opcode أداة Claude Code واجهة رسومية.** وفق README، يعرض المشاريع الموجودة في ~/.claude/projects/، ويتيح استئناف الجلسات السابقة، ويحرّر ملفات CLAUDE.md مع معاينة مباشرة.",
          "للوكلاء المخصصين موجّه نظام واختيار نموذج وأذونات للملفات والشبكة خاصة بهم، ويمكن تشغيلهم كعمليات في الخلفية مع سجل تشغيل.",
          "تتبع لوحة الاستخدام التكلفة والرموز حسب النموذج والمشروع والتاريخ، وتتيح خطوط نقاط الحفظ تفريع الجلسات واستعادتها. كما يدير opcode خوادم MCP ويمكنه استيرادها من Claude Desktop."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "الاتصال بالذكاء الاصطناعي والاستخدام المحلي",
        content: [
          "**لا يشغّل opcode أي نموذج: يشغّل الملف التنفيذي لـ Claude Code الذي يرسل الطلبات إلى نماذج Anthropic السحابية.** يذكر README أداة Claude Code CLI كشرط مسبق ويقول إن المشروع غير تابع لـ Anthropic.",
          "لا يصف README ولا ملفات المصدر التي قرأها PromptQuorum نموذجًا محليًا ولا نقطة وصول مخصصة للنموذج ولا خيار Ollama. يمرّر المصدر إلى عملية Claude Code قائمة قصيرة فقط من متغيرات البيئة مثل PATH وHOME، وللتطبيق إعدادات وكيل HTTP، وهي إعدادات شبكة لا إعدادات نموذج.",
          "فالمحلي إذن هو التطبيق وبياناته لا الذكاء الاصطناعي."
        ],
        columns: [
          "الجزء",
          "مكان التشغيل"
        ],
        rows: [
          {
            "الجزء": "تطبيق سطح المكتب ومكتبة الوكلاء",
            "مكان التشغيل": "جهازك (تطبيق Tauri)"
          },
          {
            "الجزء": "المشاريع وسجل الجلسات",
            "مكان التشغيل": "جهازك، في ~/.claude"
          },
          {
            "الجزء": "استدعاءات النموذج",
            "مكان التشغيل": "Claude Code ثم سحابة Anthropic"
          },
          {
            "الجزء": "تحليل الاستخدام",
            "مكان التشغيل": "PostHog عند التفعيل (انظر الخصوصية)"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**جرّب مسارين.** أنشئ نقطة استعادة وفرّع الجلسة وقارن التغييرات في عارض الفروقات.",
          "**وكيل في الخلفية.** شغّل وكيلًا مخصصًا على مشروع واقرأ سجلاته في سجل التشغيل.",
          "**راجع استهلاكك.** تعرض Usage Dashboard التكلفة والرموز حسب النموذج والمشروع والتاريخ مع إمكانية التصدير.",
          "**أعد استخدام خوادم MCP.** استورد إعداد Claude Desktop واختبر الاتصال."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**غياب Claude Code CLI.** وفق قسم استكشاف الأخطاء في README تعني رسالة «claude command not found» أن الأداة غير مثبتة أو غير موجودة في PATH.",
          "**تعذر العثور على Node في macOS.** أبلغ مستخدمون عن الخطأ «env: node: No such file or directory» ([المشكلة رقم 94](https://github.com/winfunc/opcode/issues/94)، بلاغ مستخدم).",
          "**تعذر تحميل خوادم MCP.** أبلغ مستخدمون عن هذه الرسالة وربطوها بالعثور على Claude Code ([المشكلة رقم 44](https://github.com/winfunc/opcode/issues/44)، بلاغ مستخدم).",
          "**البناء بذاكرة قليلة.** يقترح README الأمر `cargo build -j 2` عند نفاد الذاكرة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**يقول README إن جميع البيانات تبقى على جهازك وإن opcode بلا قياس عن بُعد، لكن ملاحظات الإصدار والمصدر في المشروع نفسه تذكران التحليلات، لذا ينبغي قراءة العبارات معًا.**"
        ],
        items: [
          "يذكر قسم Security في README التخزين المحلي وعدم وجود قياس عن بُعد.",
          "تقول ملاحظات الإصدار v0.2.0 \"Added anonymized analytics tracking\"، ويحتوي المصدر على وحدة تحليلات تستخدم PostHog مع مربع حوار موافقة بعنوان Help Improve opcode.",
          "في شيفرة الموافقة تكون الإعدادات الافتراضية مفعّلة؛ ولا تبيّن الشيفرة المصدرية ما ترسله نسخة الإصدار فعليًا.",
          "لم تُعثر على صفحة سياسة خصوصية في موقع المشروع، وتخضع طلبات Claude Code لشروط Anthropic التي لم يراجعها PromptQuorum."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "opcode مقابل البدائل",
        content: [
          "تضع هذه الأدوات واجهة سطح مكتب حول وكلاء البرمجة، لكنها تختلف في النطاق."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "opcode",
            "اخترها إذا": "تريد واجهة رسومية لجلسات Claude Code ووكلائه",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[Orca](/ar/power-local-llm/orca-review)",
            "اخترها إذا": "تريد مساحة وكلاء لعدة أدوات برمجة بسطر الأوامر",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[T3 Code](/ar/power-local-llm/t3-code-review)",
            "اخترها إذا": "تريد واجهة واحدة لوكلاء البرمجة الذين تستخدمهم",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[CC Switch](/ar/power-local-llm/cc-switch-review)",
            "اخترها إذا": "تريد إدارة إعدادات عدة أدوات برمجة وتوجيهها",
            "السعر": "مجاني (مفتوح المصدر)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل opcode مجاني؟",
            a: "التطبيق مفتوح المصدر برخصة AGPL-3.0. أما استخدام Claude Code فليس جزءًا من opcode وله شروط وصول خاصة."
          },
          {
            q: "هل يعمل opcode على Windows؟",
            a: "تسرد GitHub Releases نسخ macOS وLinux فقط؛ ويصف README البناء من المصدر لنظامي Windows 10 و11."
          },
          {
            q: "هل ما زال opcode يُحدَّث؟",
            a: "أحدث إصدار على GitHub هو v0.2.0 بتاريخ 31 أغسطس 2025، وآخر إيداع في المستودع بتاريخ 6 نوفمبر 2026."
          },
          {
            q: "هل يحتاج opcode إلى GPU؟",
            a: "لا. لا يشغّل نموذجًا؛ إذ يستدعي Claude Code نماذج سحابية."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب opcode مستخدمي Claude Code الذين يريدون تصفح الجلسات بصريًا وبناء الوكلاء وتتبع الاستخدام.",
          "التحفظات: يعتمد على Claude Code وسحابة Anthropic، ولا يوثّق نموذجًا محليًا، وعبارة README عن عدم وجود قياس عن بُعد وشيفرة التحليلات تشيران إلى اتجاهين مختلفين، وآخر إصدار يعود إلى 2025."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/winfunc/opcode) — README والرخصة والإيداعات وملفات المصدر.",
          "[موقع opcode](https://opcode.sh/) — صفحة المنتج.",
          "[الإصدار v0.2.0](https://github.com/winfunc/opcode/releases/tag/v0.2.0) — الإصدار والتنزيلات وملاحظاته.",
          "[وحدة التحليلات](https://github.com/winfunc/opcode/tree/main/src/lib/analytics) — شيفرة PostHog والموافقة.",
          "[مشغّل Claude Code](https://github.com/winfunc/opcode/blob/main/src-tauri/src/claude_binary.rs) — متغيرات البيئة الممرَّرة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Orca](/ar/power-local-llm/orca-review) — مساحة وكلاء بـ worktrees متوازية.",
          "[مراجعة CC Switch](/ar/power-local-llm/cc-switch-review) — الإعدادات والتوجيه لأدوات البرمجة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/opcode-review-hero-ko.webp",
    title: "opcode 리뷰: 체크포인트가 있는 Claude Code GUI",
    seoTitle: "opcode 리뷰: 체크포인트가 있는 Claude Code GUI",
    intro: "opcode는 Tauri로 만든 오픈소스 데스크톱 앱으로, Claude Code에 그래픽 인터페이스를 더해 줍니다. 프로젝트와 세션 탐색, 사용자 정의 에이전트, 사용량 추적, MCP 서버 관리를 제공합니다. 로컬 AI 앱이 아니며, Anthropic의 클라우드 모델을 호출하는 명령줄 도구인 Claude Code가 필요합니다. 이 리뷰는 내 컴퓨터에 남는 것과 남지 않는 것을 설명합니다.",
    metaDescription: "opcode 리뷰: 체크포인트를 분기·복원하는 Claude Code용 오픈소스 GUI. 사용자 정의 에이전트와 MCP 관리, 설치 단계와 개인정보 사항.",
    twitterDescription: "opcode README에 따르면 데스크톱 앱에서 Claude Code 세션을 분기하고 복원할 수 있습니다. 설치, 에이전트, 개인정보, 대안.",
    audience: "그래픽 인터페이스를 원하며 무엇이 로컬에서 실행되고 무엇이 클라우드로 전송되는지 알고 싶은 Claude Code 사용자입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opcode review",
    targetKeywords: [
      "opcode 리뷰",
      "opcode claude code gui",
      "opcode claude code 에이전트",
      "claude code 데스크톱 앱",
      "opcode 로컬 모델"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**README에 따르면 opcode의 강점은 체크포인트 타임라인입니다. Claude Code 세션을 저장하고 분기한 뒤 데스크톱 앱에서 이전 상태로 되돌릴 수 있습니다.** 세션, 사용자 정의 에이전트, 사용량, MCP 서버도 내 컴퓨터에서 관리합니다. AI 작업은 Anthropic 모델을 호출하는 Claude Code가 수행하며, 로컬 모델 옵션은 문서화되어 있지 않습니다.",
    quickAnswerTop: {
      ko: {
        question: "opcode는 로컬 모델을 쓸 수 있나요?",
        answer: "PromptQuorum이 읽은 README와 소스 파일에는 로컬 모델이나 사용자 지정 엔드포인트에 대한 설명이 없습니다. opcode는 Claude Code 바이너리를 실행하고 짧은 환경 변수 목록만 전달합니다.",
        bullets: [
          "별도로 설치하는 Claude Code CLI가 필요합니다.",
          "README에는 모든 데이터가 내 컴퓨터에 남고 텔레메트리가 없다고 되어 있지만, v0.2.0 릴리스 노트와 소스에는 익명화된 분석이 언급되어 있습니다.",
          "GitHub의 최신 릴리스는 2025년 8월 31일의 v0.2.0이며, 메인 브랜치의 마지막 커밋은 2026년 11월 6일입니다."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "opcode 받기",
        anchor: "get-it"
      },
      {
        label: "opcode 설치 단계",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "opcode가 하는 일",
        anchor: "what-is-opcode"
      },
      {
        label: "AI 연결과 로컬 사용",
        anchor: "local-ai-tools"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "대안",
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
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "opcode는 세션, 에이전트, 사용량 추적을 위한 그래픽 인터페이스로 Claude Code를 감싸는 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "Claude Code가 홈 폴더에 보관하는 프로젝트를 탐색하고, 세션을 이어서 진행하고, 고유한 프롬프트와 권한을 가진 사용자 정의 에이전트를 만들 수 있습니다."
          }
        ],
        items: [
          "opcode는 Claude Code 세션, 사용자 정의 에이전트, 사용량 분석, MCP 서버, 체크포인트를 하나의 데스크톱 앱에서 관리합니다.",
          "Claude Code CLI가 필요하며, 모델 호출은 Claude Code를 거쳐 Anthropic으로 전달됩니다.",
          "라이선스는 AGPL-3.0이며 GitHub Releases의 빌드는 macOS와 Linux를 지원합니다.",
          "README에는 텔레메트리가 없다고 되어 있지만, v0.2.0 릴리스 노트와 소스에는 익명화된 분석이 언급되어 있습니다.",
          "프로젝트는 Anthropic과 제휴 관계가 아니라고 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 opcode를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 웹사이트, README, 릴리스 페이지, 소스 파일, 이슈 트래커에 근거합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "opcode 받기",
        content: [
          "**opcode는 GitHub Releases에서 내려받을 수 있습니다. v0.2.0에는 macOS 유니버설 DMG와 Linux용 AppImage 및 DEB 패키지가 있으며, Windows는 README가 소스에서 빌드하는 방법을 설명합니다.** Claude Code CLI는 별도로 설치해야 합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[opcode.sh](https://opcode.sh/)"
          },
          {
            "항목": "다운로드",
            "링크": "[GitHub Releases](https://github.com/winfunc/opcode/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 opcode](https://github.com/winfunc/opcode)"
          },
          {
            "항목": "필수 CLI",
            "링크": "[Claude Code](https://claude.ai/code)"
          },
          {
            "항목": "분석 소스",
            "링크": "[분석 모듈](https://github.com/winfunc/opcode/tree/main/src/lib/analytics)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스 전문](https://github.com/winfunc/opcode/blob/main/LICENSE)"
          }
        ],
        note: "README에는 실행 파일이 곧 공개된다고 아직 적혀 있지만 v0.2.0에는 이미 포함되어 있습니다. PromptQuorum은 프로젝트 웹사이트에서 개인정보 처리방침 페이지를 찾지 못했습니다."
      },
      setup: {
        id: "setup",
        title: "opcode 설치 단계",
        numberedItems: [
          "Claude Code CLI를 설치하고 `claude --version`으로 확인합니다.",
          "macOS나 Linux에서는 [GitHub 릴리스](https://github.com/winfunc/opcode/releases)에서 DMG, AppImage 또는 DEB를 내려받고, Windows에서는 README에 따라 소스에서 빌드합니다.",
          "opcode를 실행해 CC Agents 또는 Projects를 선택합니다. ~/.claude 폴더는 자동으로 감지합니다.",
          "에이전트를 만들 때 이름, 아이콘, 시스템 프롬프트를 정하고 Claude 모델을 고른 뒤 파일·네트워크 권한을 설정합니다.",
          "분석 동의 창이 나타나면 확인하고 공유할 범위를 선택합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**다음은 README가 소스 빌드에 대해 제시한 값입니다.**"
        ],
        items: [
          "**운영체제:** Windows 10/11, macOS 11 이상 또는 Ubuntu 20.04 이상 등의 Linux.",
          "**메모리:** 최소 4GB, 권장 8GB.",
          "**저장 공간:** 최소 1GB 여유.",
          "**GPU:** opcode는 모델을 실행하지 않으므로 필요하지 않습니다. 한국어 응답 품질은 Claude 모델에 달려 있습니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "opcode"
        ],
        rows: [
          {
            "항목": "버전",
            opcode: "0.2.0"
          },
          {
            "항목": "최근 업데이트",
            opcode: "2026년 11월 6일"
          },
          {
            "항목": "라이선스",
            opcode: "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            opcode: "macOS와 Linux 빌드, Windows는 소스에서"
          },
          {
            "항목": "사양",
            opcode: "소스 빌드 안내: RAM 4 GB, 8 GB 권장"
          },
          {
            "항목": "GPU",
            opcode: "opcode는 사용하지 않음, Claude Code는 클라우드에서 실행"
          },
          {
            "항목": "가격",
            opcode: "무료, Claude Code 이용은 별도"
          },
          {
            "항목": "회사",
            opcode: "Asterisk(README에 명시)"
          }
        ]
      },
      whatIs: {
        id: "what-is-opcode",
        title: "opcode가 하는 일",
        content: [
          "**opcode는 Claude Code에 그래픽 프런트엔드를 제공합니다.** README에 따르면 ~/.claude/projects/ 아래의 프로젝트를 나열하고, 지난 세션을 이어서 진행하게 하며, CLAUDE.md 파일을 실시간 미리보기와 함께 편집합니다.",
          "사용자 정의 에이전트는 고유한 시스템 프롬프트, 모델 선택, 파일 및 네트워크 권한을 가지며 실행 기록과 함께 백그라운드 프로세스로 실행할 수 있습니다.",
          "사용량 대시보드는 모델, 프로젝트, 날짜별로 비용과 토큰을 추적하고, 체크포인트 타임라인으로 세션을 분기하거나 복원할 수 있습니다. opcode는 MCP 서버도 관리하며 Claude Desktop에서 가져올 수 있습니다."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AI 연결과 로컬 사용",
        content: [
          "**opcode는 모델을 실행하지 않습니다. Claude Code 바이너리를 실행하고, 그것이 Anthropic의 클라우드 모델로 요청을 보냅니다.** README는 Claude Code CLI를 전제 조건으로 나열하며 프로젝트가 Anthropic과 제휴 관계가 아니라고 밝힙니다.",
          "PromptQuorum이 읽은 README와 소스 파일에는 로컬 모델, 사용자 지정 모델 엔드포인트, Ollama 옵션에 대한 설명이 없습니다. 소스는 Claude Code 프로세스에 PATH, HOME 같은 짧은 환경 변수 목록만 전달하며, 앱에는 HTTP 프록시 설정이 있지만 이는 모델이 아닌 네트워크 설정입니다.",
          "따라서 로컬인 것은 앱과 그 데이터이지 AI가 아닙니다."
        ],
        columns: [
          "부분",
          "실행 위치"
        ],
        rows: [
          {
            "부분": "데스크톱 앱과 에이전트 라이브러리",
            "실행 위치": "내 컴퓨터(Tauri 앱)"
          },
          {
            "부분": "프로젝트와 세션 기록",
            "실행 위치": "내 컴퓨터의 ~/.claude"
          },
          {
            "부분": "모델 호출",
            "실행 위치": "Claude Code, 이후 Anthropic 클라우드"
          },
          {
            "부분": "사용량 분석",
            "실행 위치": "활성화 시 PostHog(개인정보 참조)"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**두 가지 방법 비교.** 체크포인트를 만들고 세션을 분기해 차이 보기에서 변경 사항을 비교합니다.",
          "**에이전트를 백그라운드로 실행.** 프로젝트에서 사용자 정의 에이전트를 실행하고 실행 기록의 로그를 확인합니다.",
          "**사용량 확인.** Usage Dashboard에서 모델, 프로젝트, 날짜별 비용과 토큰을 보고 내보낼 수 있습니다.",
          "**MCP 서버 재사용.** Claude Desktop 설정을 가져와 연결을 시험합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Claude Code CLI 누락.** README 문제 해결에 따르면 \"claude command not found\"는 CLI가 설치되지 않았거나 PATH에 없다는 뜻입니다.",
          "**macOS에서 Node를 찾지 못함.** \"env: node: No such file or directory\" 오류가 보고되어 있습니다([이슈 #94](https://github.com/winfunc/opcode/issues/94), 사용자 보고).",
          "**MCP 서버가 로드되지 않음.** 이 메시지가 보고되었으며 Claude Code 탐지와 관련된 것으로 언급됩니다([이슈 #44](https://github.com/winfunc/opcode/issues/44), 사용자 보고).",
          "**메모리가 부족한 상태의 빌드.** 빌드 중 메모리가 부족하면 README는 `cargo build -j 2`를 제안합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**README는 모든 데이터가 내 컴퓨터에 남고 opcode에 텔레메트리가 없다고 하지만, 프로젝트 자체의 릴리스 노트와 소스에는 분석이 언급되어 있으므로 두 진술을 함께 읽어야 합니다.**"
        ],
        items: [
          "README의 Security 섹션에는 로컬 저장과 텔레메트리 없음이라고 적혀 있습니다.",
          "v0.2.0 릴리스 노트에는 \"Added anonymized analytics tracking\"이라고 되어 있고, 소스에는 PostHog를 쓰는 분석 모듈과 Help Improve opcode라는 동의 대화상자가 있습니다.",
          "동의 코드의 기본 설정은 활성화되어 있으며, 릴리스 빌드가 실제로 무엇을 보내는지는 소스만으로 알 수 없습니다.",
          "프로젝트 웹사이트에서 개인정보 처리방침 페이지를 찾지 못했고, Claude Code 요청에는 Anthropic의 약관이 적용되지만 PromptQuorum은 이를 검토하지 않았습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "opcode과 대안 비교",
        content: [
          "이 도구들은 코딩 에이전트에 데스크톱 인터페이스를 입히지만 범위가 다릅니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "opcode",
            "이럴 때 선택": "Claude Code 세션과 에이전트용 GUI가 필요할 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[Orca](/ko/power-local-llm/orca-review)",
            "이럴 때 선택": "여러 코딩 CLI를 위한 에이전트 작업 공간이 필요할 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[T3 Code](/ko/power-local-llm/t3-code-review)",
            "이럴 때 선택": "이미 쓰는 코딩 에이전트를 하나의 화면에서 쓰고 싶을 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[CC Switch](/ko/power-local-llm/cc-switch-review)",
            "이럴 때 선택": "여러 코딩 도구의 설정과 라우팅을 관리하고 싶을 때",
            "가격": "무료(오픈소스)"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "opcode는 무료인가요?",
            a: "앱은 AGPL-3.0 오픈소스입니다. Claude Code 이용은 opcode에 포함되지 않으며 자체 이용 조건이 있습니다."
          },
          {
            q: "opcode는 Windows에서 동작하나요?",
            a: "GitHub Releases에는 macOS와 Linux 빌드만 있으며, README는 Windows 10과 11에서 소스로 빌드하는 방법을 설명합니다."
          },
          {
            q: "opcode는 아직 업데이트되나요?",
            a: "GitHub의 최신 릴리스는 2025년 8월 31일의 v0.2.0이며, 저장소의 마지막 커밋은 2026년 11월 6일입니다."
          },
          {
            q: "opcode에 GPU가 필요한가요?",
            a: "아니요. 모델을 실행하지 않으며 Claude Code가 클라우드 모델을 호출합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "opcode는 세션을 시각적으로 탐색하고, 에이전트를 만들고, 사용량을 추적하고 싶은 Claude Code 사용자에게 적합합니다.",
          "유의할 점: Claude Code와 Anthropic 클라우드에 의존하고, 로컬 모델이 문서화되어 있지 않으며, README의 텔레메트리 없음 진술과 분석 코드가 서로 다른 방향을 가리키고, 마지막 릴리스가 2025년입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/winfunc/opcode) — README, 라이선스, 커밋, 소스 파일.",
          "[opcode 웹사이트](https://opcode.sh/) — 제품 페이지.",
          "[릴리스 v0.2.0](https://github.com/winfunc/opcode/releases/tag/v0.2.0) — 버전, 다운로드, 릴리스 노트.",
          "[분석 모듈](https://github.com/winfunc/opcode/tree/main/src/lib/analytics) — PostHog와 동의 코드.",
          "[Claude Code 실행기](https://github.com/winfunc/opcode/blob/main/src-tauri/src/claude_binary.rs) — 전달되는 환경 변수."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Orca 리뷰](/ko/power-local-llm/orca-review) — 병렬 worktree를 갖춘 에이전트 작업 공간.",
          "[CC Switch 리뷰](/ko/power-local-llm/cc-switch-review) — 코딩 도구의 설정과 라우팅.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
