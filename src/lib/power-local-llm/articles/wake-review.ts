// Wake Review: desktop app that indexes, searches and resumes the local session histories of coding agents; ships wake-mcp and wake-cli, no AI model of its own
// Slug: wake-review
// Facts read 2026-12-23 from wake.cool (home, docs/mcp), the GitHub README and API (iAmCorey/Wake: MIT, v0.11.3 published 2026-12-23) and the v0.11.3 release assets. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 2026-12-23).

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
    heroImage: "/images/wake-review-hero-en.webp",
    title: "Wake Review: New Sessions Know Where Your Agents Left Off",
    seoTitle: "Wake Review: Resume Claude Code and Codex Sessions",
    intro: "Wake is a free, open-source desktop app that gathers the session histories your coding agents keep on your computer into one searchable list. It has no AI model of its own. This review covers installation, the MCP server and command line, what the developer says about privacy and what to compare.",
    metaDescription: "Wake lets new Claude Code and Codex sessions start from where your agents left off, and searches every session locally. Free, MIT. Setup and fixes.",
    twitterDescription: "Wake review: free open-source app that searches your coding-agent sessions and gives new Claude Code or Codex sessions the project history.",
    audience: "Developers who use several coding agents and want to search old sessions, resume them in a terminal or let an agent read earlier work through MCP.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    originalSource: "https://wake.cool",
    primaryTerm: "wake review",
    targetKeywords: [
      "wake review",
      "wake coding agent sessions",
      "search claude code history",
      "coding agent session manager",
      "wake mcp server"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**With the Wake plugin, every new Claude Code or Codex session starts knowing where your agents left off in the project, per the developer.** Wake is a free local desktop app that reads the session files your agents already write, makes them searchable and runs no AI model of its own.",
    quickAnswerTop: {
      en: {
        question: "Does Wake run an AI model?",
        answer: "No. Wake reads the history files of agents such as Claude Code and Codex and can hand that history to new sessions through its plugin; any model use happens in those agents.",
        bullets: [
          "MIT-licensed and free, with no account.",
          "Builds for macOS, Linux and Windows; macOS is the main target.",
          "It can pass history to an agent through its MCP server or command line."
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
        label: "Get Wake",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Wake",
        anchor: "setup"
      },
      {
        label: "Hardware and Requirements",
        anchor: "requirements"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-wake"
      },
      {
        label: "Agents, MCP and CLI",
        anchor: "agents-mcp-and-cli"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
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
            text: "Wake is an open-source desktop app that indexes the session histories of about thirty coding agents on your machine, so you can search them and resume them in a terminal."
          },
          {
            type: "plain-terms",
            text: "It is a search and history tool around your agents, not an AI model or an agent itself."
          }
        ],
        items: [
          "It reads agent history files read-only; the README lists agents such as Claude Code, Codex, Cursor, OpenCode and Gemini CLI.",
          "The wake-mcp server and wake-cli command line let an agent search and read your past sessions.",
          "The developer states there is no account, no telemetry and no background network traffic; see Privacy and Limits.",
          "Version 0.11.8 was released on 28 December 2026, per the GitHub release.",
          "macOS is the main target; the Linux and Windows builds are labelled experimental in the README."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Wake. This review rests on the website, documentation and GitHub repository."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Wake",
        content: [
          "**Download the zip for your system from the GitHub Releases page, unzip it and move Wake to Applications.** The README says the macOS build is ad-hoc signed, so the first launch needs right-click, then Open."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[wake.cool](https://wake.cool/)"
          },
          {
            Item: "Source code",
            Link: "[iAmCorey/Wake](https://github.com/iAmCorey/Wake)"
          },
          {
            Item: "Releases",
            Link: "[Wake 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8)"
          },
          {
            Item: "Documentation",
            Link: "[wake.cool/docs/mcp](https://wake.cool/docs/mcp/)"
          },
          {
            Item: "Changelog",
            Link: "[wake.cool/changelog](https://wake.cool/changelog/)"
          }
        ],
        note: "Release 0.11.8 lists a macOS zip, Linux tar.gz and DEB files for x86_64 and arm64, and a Windows zip; the README says Linux and Windows are experimental. The wake-cli binary is a separate download per platform."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Wake",
        content: [
          "**Install the app, open it once, then connect your agent.**"
        ],
        numberedItems: [
          "Download the macOS zip from wake.cool or the latest GitHub release (Linux: `.deb` or tar.gz; Windows: zip).",
          "Move Wake to Applications and open it the first time with right-click, then Open.",
          "Let it build its index; it reads your agents’ folders read-only.",
          "For Claude Code run `claude plugin marketplace add iAmCorey/Wake --sparse .claude-plugin plugins/wake && claude plugin install wake@wake`, then start a new session.",
          "Or add only the MCP server: `claude mcp add --scope user wake -- \"/Applications/Wake.app/Contents/MacOS/wake-mcp\"`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware and Requirements",
        content: [
          "**macOS 14 or later is the main target.**"
        ],
        items: [
          "macOS 14 or later, Universal Binary for Apple silicon and Intel.",
          "Linux (`.deb` or tar.gz, x86_64 and arm64) and Windows builds are experimental.",
          "The plugin needs Wake 0.9 or later, opened at least once.",
          "Remote hosts need SSH without prompts and `rsync` on both ends."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Wake"
        ],
        rows: [
          {
            Attribute: "Version",
            Wake: "0.11.8"
          },
          {
            Attribute: "Last updated",
            Wake: "28 December 2026"
          },
          {
            Attribute: "License",
            Wake: "MIT"
          },
          {
            Attribute: "Platform",
            Wake: "macOS, Linux (experimental), Windows (experimental)"
          },
          {
            Attribute: "AI model",
            Wake: "None; reads other agents' history"
          },
          {
            Attribute: "Interfaces",
            Wake: "Desktop app, MCP server, command line"
          },
          {
            Attribute: "Price",
            Wake: "Free; no paid tier found"
          },
          {
            Attribute: "Company",
            Wake: "Individual developer (iAmCorey); no company named"
          }
        ]
      },
      whatIs: {
        id: "what-is-wake",
        title: "What Wake Does",
        content: [
          "**Wake gathers every coding-agent session on your machine into one list with full-text search.** The README describes a list filtered by project or agent, a transcript view, one-click resume in a terminal, export to Markdown and cleanup of large sessions.",
          "It also shows the notes and instruction files your agents keep, such as CLAUDE.md and AGENTS.md, the skills they have installed, and activity statistics. Remote machines can be mirrored over SSH and rsync.",
          "The README lists roughly thirty supported agents and says some tools are not supported, for example Windsurf and Trae (encrypted) and Amp and Warp (cloud only). Check the table in the README for yours."
        ]
      },
      details: {
        id: "agents-mcp-and-cli",
        title: "Agents, MCP and CLI",
        content: [
          "**Wake can give a coding agent read-only access to your history through an MCP server and a command line.** The README says new Claude Code or Codex sessions can start knowing where earlier agents left off once the Wake plugin is installed.",
          "Anything an agent reads this way becomes part of that agent's context, so it goes wherever that agent sends its prompts. Wake itself contains no model."
        ],
        columns: [
          "Part",
          "What the docs say"
        ],
        rows: [
          {
            Part: "wake_search",
            "What the docs say": "Search every session and memory file"
          },
          {
            Part: "wake_list_sessions",
            "What the docs say": "Recent sessions by project, agent or time"
          },
          {
            Part: "wake_get_session",
            "What the docs say": "Read a transcript or memory file, page by page"
          },
          {
            Part: "wake_list_projects",
            "What the docs say": "Projects with sessions, newest first"
          },
          {
            Part: "wake_list_memories",
            "What the docs say": "Agent memory and instruction files"
          },
          {
            Part: "wake-cli",
            "What the docs say": "Same answers from a shell, for agents that run commands"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Wake itself runs no model and needs no GPU.**"
        ],
        items: [
          "Your agents keep using whatever models they already use, cloud or local.",
          "What an agent reads through Wake joins its context and goes wherever that agent sends prompts."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**Typical requests and commands:**"
        ],
        items: [
          "**Find a past discussion:** `wake-cli search \"rate limiter\" --project \"$PWD\"`.",
          "**See recent work in a repo:** `wake-cli sessions --project \"$PWD\" --limit 5`.",
          "**Preview what a new session starts with:** `wake-cli context`.",
          "**In the app:** press ⌘K (Ctrl+K) to search titles and transcripts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**From the MCP troubleshooting notes:**"
        ],
        items: [
          "**“No Wake index” error.** Launch Wake once so it can build the index.",
          "**Stale results.** Keep Wake running or schedule `wake-cli refresh`.",
          "**macOS refuses to run it.** The build is not notarized; run `xattr -dr com.apple.quarantine /Applications/Wake.app`.",
          "**A project is not matched.** Pass the absolute repository path or its name."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**The developer says Wake opens agent data read-only, never reads credential files and makes no background network requests.**"
        ],
        items: [
          "The README lists only a manual update check and SSH or rsync to remote hosts you add as network use.",
          "The MCP documentation says the server makes no network requests and writes nothing to the index.",
          "The developer states Wake never writes to another tool's files; deleting a session sends it to the Trash.",
          "Remote hosts: only session data is copied, never credentials, according to the README.",
          "Session transcripts can contain secrets or private code that you pasted into an agent, and Wake makes them searchable; treat its index like those history files.",
          "The macOS build is ad-hoc signed, and the Linux and Windows builds are experimental, so expect rough edges there."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wake vs. Alternatives",
        content: [
          "These cover parts of the same ground."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Wake",
            "Pick it when": "You want to search, read and resume the session history of many coding agents locally",
            Price: "Free, open source"
          },
          {
            Tool: "[Orca](/power-local-llm/orca-review)",
            "Pick it when": "You want to run several CLI coding agents in parallel Git worktrees",
            Price: "Free, open source"
          },
          {
            Tool: "[Letta](/power-local-llm/letta-review)",
            "Pick it when": "You want agents with built-in long-term memory",
            Price: "Open source; paid cloud plans"
          },
          {
            Tool: "[Cognee](/power-local-llm/cognee-review)",
            "Pick it when": "You want a knowledge-graph memory layer for your own agents",
            Price: "Free, open source"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Wake free?",
            a: "Yes. The repository is MIT-licensed, and no paid tier appears on the website or in the README."
          },
          {
            q: "Which agents does Wake support?",
            a: "The README lists about thirty, including Claude Code, Codex CLI, Cursor, OpenCode, Gemini CLI, Kiro and Copilot CLI, and names tools it cannot read."
          },
          {
            q: "Does Wake upload my history?",
            a: "The developer says it makes no background network requests and has no account. Remote hosts use SSH and rsync only when you add them."
          },
          {
            q: "Do I need Wake for the MCP server?",
            a: "wake-mcp ships with the app, and the docs say Wake must have run once to build the index."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Wake suits developers who work with several coding agents and want one local place to search and resume their sessions.",
          "Keep in mind that it is mostly one person’s project, it contains no AI model, the Linux and Windows builds are experimental and the macOS build is ad-hoc signed."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/iAmCorey/Wake) — README, license and install options.",
          "[Wake website](https://wake.cool/) — product overview and downloads.",
          "[MCP documentation](https://wake.cool/docs/mcp/) — tools, setup and scope.",
          "[Command-line documentation](https://wake.cool/docs/cli/) — wake-cli reference.",
          "[Changelog](https://wake.cool/changelog/) — release history.",
          "[Release 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8) — version, date and assets."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Orca Review](/power-local-llm/orca-review) — a desktop app that runs several coding agents in parallel.",
          "[Letta Review](/power-local-llm/letta-review) — agents with long-term memory.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "new sessions start with the project history",
      fact: "With the Wake plugin, every new Claude Code or Codex session starts knowing where your agents left off in the project.",
      sourceUrl: "https://github.com/iAmCorey/Wake",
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
    heroImage: "/images/wake-review-hero-de.webp",
    title: "Wake-Rezension: neue Sitzungen kennen den letzten Stand",
    seoTitle: "Wake-Rezension: Claude Code und Codex fortsetzen",
    intro: "Wake ist eine kostenlose Open-Source-Desktop-App, die die Sitzungsverläufe Ihrer Coding-Agenten auf Ihrem Rechner in einer durchsuchbaren Liste bündelt. Sie enthält kein eigenes KI-Modell. Diese Rezension behandelt Installation, MCP-Server und Kommandozeile, die Datenschutzangaben des Entwicklers und Vergleichsoptionen.",
    metaDescription: "Mit Wake starten neue Claude-Code- und Codex-Sitzungen mit dem Stand Ihrer Agenten; alle Sitzungen lokal durchsuchbar. Kostenlos, MIT-Lizenz.",
    twitterDescription: "Wake-Rezension: kostenlose Open-Source-App, die Agenten-Sitzungen durchsucht und neuen Claude-Code- oder Codex-Sitzungen den Projektverlauf gibt.",
    audience: "Entwickler, die mehrere Coding-Agenten nutzen und alte Sitzungen durchsuchen, im Terminal fortsetzen oder von einem Agenten per MCP lesen lassen wollen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "wake test",
    targetKeywords: [
      "wake test",
      "wake coding-agent sitzungen",
      "claude code verlauf durchsuchen",
      "coding-agent sitzungsverwaltung",
      "wake mcp server"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit dem Wake-Plugin weiß laut Entwickler jede neue Claude-Code- oder Codex-Sitzung, wo Ihre Agenten im Projekt aufgehört haben.** Wake ist eine kostenlose lokale Desktop-App, die die Sitzungsdateien Ihrer Agenten liest und durchsuchbar macht; ein eigenes KI-Modell führt sie nicht aus.",
    quickAnswerTop: {
      de: {
        question: "Führt Wake ein KI-Modell aus?",
        answer: "Nein. Wake liest die Verlaufsdateien von Agenten wie Claude Code und Codex und kann diesen Verlauf per Plugin an neue Sitzungen weitergeben; Modelle laufen in den Agenten.",
        bullets: [
          "MIT-Lizenz und kostenlos, ohne Konto.",
          "Builds für macOS, Linux und Windows; Schwerpunkt ist macOS.",
          "Es kann den Verlauf über MCP-Server oder Kommandozeile an einen Agenten weitergeben."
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
        label: "Wake herunterladen",
        anchor: "get-it"
      },
      {
        label: "Wake einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware und Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-wake"
      },
      {
        label: "Agenten, MCP und CLI",
        anchor: "agents-mcp-and-cli"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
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
            text: "Wake ist eine Open-Source-Desktop-App, die die Sitzungsverläufe von rund dreißig Coding-Agenten auf Ihrem Rechner indiziert, damit Sie sie durchsuchen und im Terminal fortsetzen können."
          },
          {
            type: "plain-terms",
            text: "Es ist ein Such- und Verlaufswerkzeug rund um Ihre Agenten, kein KI-Modell und kein Agent."
          }
        ],
        items: [
          "Es liest die Verlaufsdateien der Agenten schreibgeschützt; das README nennt unter anderem Claude Code, Codex, Cursor, OpenCode und Gemini CLI.",
          "Der Server wake-mcp und die Kommandozeile wake-cli lassen einen Agenten Ihre früheren Sitzungen durchsuchen und lesen.",
          "Der Entwickler gibt an, es gebe kein Konto, keine Telemetrie und keinen Netzwerkverkehr im Hintergrund; siehe Datenschutz und Grenzen.",
          "Version 0.11.8 erschien laut GitHub-Release am 28. Dezember 2026.",
          "Schwerpunkt ist macOS; die Builds für Linux und Windows nennt das README experimentell."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Wake nicht selbst getestet. Diese Rezension stützt sich auf Website, Dokumentation und GitHub-Repository."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Wake herunterladen",
        content: [
          "**Laden Sie die Zip-Datei für Ihr System von der GitHub-Releases-Seite, entpacken Sie sie und verschieben Sie Wake in den Ordner „Programme“.** Laut README ist der macOS-Build ad hoc signiert, daher braucht der erste Start Rechtsklick und dann „Öffnen“."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[wake.cool](https://wake.cool/)"
          },
          {
            Angebot: "Quellcode",
            Link: "[iAmCorey/Wake](https://github.com/iAmCorey/Wake)"
          },
          {
            Angebot: "Releases",
            Link: "[Wake 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[wake.cool/docs/mcp](https://wake.cool/docs/mcp/)"
          },
          {
            Angebot: "Änderungsprotokoll",
            Link: "[wake.cool/changelog](https://wake.cool/changelog/)"
          }
        ],
        note: "Release 0.11.8 nennt eine macOS-Zip, Linux-Dateien als tar.gz und DEB für x86_64 und arm64 sowie eine Windows-Zip; laut README sind Linux und Windows experimentell. Das Programm wake-cli ist je Plattform ein separater Download."
      },
      setup: {
        id: "setup",
        title: "Wake einrichten",
        content: [
          "**App installieren, einmal öffnen, dann den Agenten verbinden.**"
        ],
        numberedItems: [
          "Laden Sie das macOS-Zip von wake.cool oder aus dem neuesten GitHub-Release (Linux: `.deb` oder tar.gz; Windows: Zip).",
          "Verschieben Sie Wake in den Programme-Ordner und öffnen Sie sie beim ersten Mal per Rechtsklick und „Öffnen“.",
          "Lassen Sie den Index aufbauen; die Agentenordner werden nur gelesen.",
          "Für Claude Code: `claude plugin marketplace add iAmCorey/Wake --sparse .claude-plugin plugins/wake && claude plugin install wake@wake`, dann eine neue Sitzung starten.",
          "Oder nur den MCP-Server ergänzen: `claude mcp add --scope user wake -- \"/Applications/Wake.app/Contents/MacOS/wake-mcp\"`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware und Voraussetzungen",
        content: [
          "**Hauptziel ist macOS 14 oder neuer.**"
        ],
        items: [
          "macOS 14 oder neuer, Universal Binary für Apple Silicon und Intel.",
          "Linux (`.deb` oder tar.gz, x86_64 und arm64) und Windows sind experimentell.",
          "Das Plugin braucht Wake 0.9 oder neuer, mindestens einmal geöffnet.",
          "Entfernte Rechner brauchen SSH ohne Rückfragen und `rsync` auf beiden Seiten."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Wake"
        ],
        rows: [
          {
            Merkmal: "Version",
            Wake: "0.11.8"
          },
          {
            Merkmal: "Letztes Update",
            Wake: "28. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Wake: "MIT"
          },
          {
            Merkmal: "Plattform",
            Wake: "macOS, Linux (experimentell), Windows (experimentell)"
          },
          {
            Merkmal: "KI-Modell",
            Wake: "Keines; liest den Verlauf anderer Agenten"
          },
          {
            Merkmal: "Schnittstellen",
            Wake: "Desktop-App, MCP-Server, Kommandozeile"
          },
          {
            Merkmal: "Preis",
            Wake: "Kostenlos; kein Bezahlangebot gefunden"
          },
          {
            Merkmal: "Firma",
            Wake: "Einzelner Entwickler (iAmCorey); keine Firma genannt"
          }
        ]
      },
      whatIs: {
        id: "what-is-wake",
        title: "Was Wake macht",
        content: [
          "**Wake bündelt jede Coding-Agent-Sitzung auf Ihrem Rechner in einer Liste mit Volltextsuche.** Das README beschreibt eine nach Projekt oder Agent filterbare Liste, eine Transkriptansicht, Fortsetzen im Terminal per Klick, Export nach Markdown und das Aufräumen großer Sitzungen.",
          "Außerdem zeigt es die Notiz- und Anweisungsdateien Ihrer Agenten wie CLAUDE.md und AGENTS.md, die installierten Skills und Aktivitätsstatistiken. Entfernte Rechner lassen sich per SSH und rsync spiegeln.",
          "Das README nennt etwa dreißig unterstützte Agenten und sagt, dass manche Werkzeuge nicht unterstützt werden, etwa Windsurf und Trae (verschlüsselt) sowie Amp und Warp (nur Cloud). Prüfen Sie die Tabelle im README für Ihren Agenten."
        ]
      },
      details: {
        id: "agents-mcp-and-cli",
        title: "Agenten, MCP und CLI",
        content: [
          "**Wake kann einem Coding-Agenten über einen MCP-Server und eine Kommandozeile schreibgeschützten Zugriff auf Ihren Verlauf geben.** Laut README starten neue Sitzungen von Claude Code oder Codex mit dem Wake-Plugin mit dem Wissen, wo frühere Agenten aufgehört haben.",
          "Was ein Agent auf diesem Weg liest, wird Teil seines Kontexts und geht dorthin, wohin dieser Agent seine Prompts sendet. Wake selbst enthält kein Modell."
        ],
        columns: [
          "Teil",
          "Laut Dokumentation"
        ],
        rows: [
          {
            Teil: "wake_search",
            "Laut Dokumentation": "Durchsucht jede Sitzung und Memory-Datei"
          },
          {
            Teil: "wake_list_sessions",
            "Laut Dokumentation": "Letzte Sitzungen nach Projekt, Agent oder Zeit"
          },
          {
            Teil: "wake_get_session",
            "Laut Dokumentation": "Liest ein Transkript oder eine Memory-Datei seitenweise"
          },
          {
            Teil: "wake_list_projects",
            "Laut Dokumentation": "Projekte mit Sitzungen, neueste zuerst"
          },
          {
            Teil: "wake_list_memories",
            "Laut Dokumentation": "Memory- und Anweisungsdateien der Agenten"
          },
          {
            Teil: "wake-cli",
            "Laut Dokumentation": "Dieselben Antworten in der Shell, für Agenten mit Befehlen"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Wake selbst führt kein Modell aus und braucht keine GPU.**"
        ],
        items: [
          "Ihre Agenten nutzen weiter ihre bisherigen Modelle, in der Cloud oder lokal.",
          "Was ein Agent über Wake liest, wird Teil seines Kontexts und geht dorthin, wohin er Prompts sendet."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Typische Anfragen und Befehle:**"
        ],
        items: [
          "**Alte Diskussion finden:** `wake-cli search \"rate limiter\" --project \"$PWD\"`.",
          "**Letzte Arbeit im Repo sehen:** `wake-cli sessions --project \"$PWD\" --limit 5`.",
          "**Startkontext einer neuen Sitzung ansehen:** `wake-cli context`.",
          "**In der App:** mit ⌘K (Ctrl+K) Titel und Verläufe durchsuchen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Aus den Fehlerhinweisen zum MCP-Server:**"
        ],
        items: [
          "**Fehler „no Wake index“.** Wake einmal starten, damit der Index entsteht.",
          "**Veraltete Treffer.** Wake laufen lassen oder `wake-cli refresh` planen.",
          "**macOS verweigert den Start.** Der Build ist nicht notarisiert; `xattr -dr com.apple.quarantine /Applications/Wake.app` ausführen.",
          "**Projekt wird nicht gefunden.** Absoluten Repository-Pfad oder Namen angeben."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Entwickler öffnet Wake Agentendaten schreibgeschützt, liest nie Zugangsdaten-Dateien und stellt keine Netzwerkanfragen im Hintergrund.**"
        ],
        items: [
          "Das README nennt als Netzwerknutzung nur eine manuelle Update-Prüfung sowie SSH oder rsync zu Hosts, die Sie hinzufügen.",
          "Die MCP-Dokumentation sagt, der Server stelle keine Netzwerkanfragen und schreibe nichts in den Index.",
          "Der Entwickler gibt an, Wake schreibe nie in die Dateien anderer Werkzeuge; gelöschte Sitzungen landen im Papierkorb.",
          "Entfernte Hosts: Laut README werden nur Sitzungsdaten kopiert, nie Zugangsdaten.",
          "Sitzungsprotokolle können Geheimnisse oder privaten Code enthalten, die Sie in einen Agenten eingefügt haben, und Wake macht sie durchsuchbar; behandeln Sie den Index wie diese Verlaufsdateien.",
          "Der macOS-Build ist ad hoc signiert, und die Builds für Linux und Windows sind experimentell; dort sind Ecken und Kanten zu erwarten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wake im Vergleich mit Alternativen",
        content: [
          "Diese Werkzeuge decken Teile desselben Feldes ab."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Wake",
            "Sinnvoll, wenn": "Sie wollen den Verlauf vieler Coding-Agenten lokal durchsuchen, lesen und fortsetzen",
            Preis: "Kostenlos, Open Source"
          },
          {
            Werkzeug: "[Orca](/de/power-local-llm/orca-review)",
            "Sinnvoll, wenn": "Sie wollen mehrere CLI-Coding-Agenten parallel in Git-Worktrees laufen lassen",
            Preis: "Kostenlos, Open Source"
          },
          {
            Werkzeug: "[Letta](/de/power-local-llm/letta-review)",
            "Sinnvoll, wenn": "Sie wollen Agenten mit eingebautem Langzeitgedächtnis",
            Preis: "Open Source; bezahlte Cloud-Tarife"
          },
          {
            Werkzeug: "[Cognee](/de/power-local-llm/cognee-review)",
            "Sinnvoll, wenn": "Sie wollen eine Wissensgraph-Gedächtnisschicht für eigene Agenten",
            Preis: "Kostenlos, Open Source"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Wake kostenlos?",
            a: "Ja. Das Repository steht unter der MIT-Lizenz, und weder auf der Website noch im README taucht ein Bezahltarif auf."
          },
          {
            q: "Welche Agenten unterstützt Wake?",
            a: "Das README nennt rund dreißig, darunter Claude Code, Codex CLI, Cursor, OpenCode, Gemini CLI, Kiro und Copilot CLI, und führt Werkzeuge auf, die es nicht lesen kann."
          },
          {
            q: "Lädt Wake meinen Verlauf hoch?",
            a: "Laut Entwickler stellt es keine Hintergrund-Netzwerkanfragen und braucht kein Konto. Entfernte Hosts nutzen SSH und rsync nur, wenn Sie sie hinzufügen."
          },
          {
            q: "Brauche ich Wake für den MCP-Server?",
            a: "wake-mcp wird mit der App geliefert, und laut Dokumentation muss Wake einmal gelaufen sein, um den Index aufzubauen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Wake passt zu Entwicklern, die mit mehreren Coding-Agenten arbeiten und einen lokalen Ort zum Durchsuchen und Fortsetzen ihrer Sitzungen wollen.",
          "Bedenken Sie: Es ist überwiegend das Projekt einer Person, es enthält kein KI-Modell, die Linux- und Windows-Builds sind experimentell und der macOS-Build ist ad hoc signiert."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/iAmCorey/Wake) — README, Lizenz und Installationsoptionen.",
          "[Wake-Website](https://wake.cool/) — Produktüberblick und Downloads.",
          "[MCP-Dokumentation](https://wake.cool/docs/mcp/) — Werkzeuge, Einrichtung und Umfang.",
          "[Kommandozeilen-Dokumentation](https://wake.cool/docs/cli/) — Referenz zu wake-cli.",
          "[Änderungsprotokoll](https://wake.cool/changelog/) — Versionsverlauf.",
          "[Release 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8) — Version, Datum und Dateien."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Orca Test](/de/power-local-llm/orca-review) — eine Desktop-App, die mehrere Coding-Agenten parallel ausführt.",
          "[Letta Test](/de/power-local-llm/letta-review) — Agenten mit Langzeitgedächtnis.",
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
    heroImage: "/images/wake-review-hero-es.webp",
    title: "Reseña de Wake: tus agentes retoman donde quedaron",
    seoTitle: "Reseña de Wake: retomar sesiones de Claude Code y Codex",
    intro: "Wake es una app de escritorio gratuita y de código abierto que reúne en una lista con búsqueda los historiales de sesiones que tus agentes de programación guardan en tu equipo. No incluye ningún modelo de IA propio. Esta reseña cubre la instalación, el servidor MCP y la línea de comandos, lo que dice el desarrollador sobre privacidad y con qué compararla.",
    metaDescription: "Con Wake, las sesiones nuevas de Claude Code y Codex parten de donde quedaron tus agentes; búsqueda local de todas ellas. Gratis, licencia MIT.",
    twitterDescription: "Reseña de Wake: app gratuita de código abierto que busca en tus sesiones de agentes y da el historial del proyecto a las nuevas de Claude Code o Codex.",
    audience: "Desarrolladores que usan varios agentes de programación y quieren buscar sesiones antiguas, reanudarlas en una terminal o dejar que un agente las lea por MCP.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña wake",
    targetKeywords: [
      "reseña wake",
      "wake sesiones agentes de programación",
      "buscar historial claude code",
      "gestor de sesiones de agentes",
      "servidor mcp wake"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Con el plugin de Wake, cada sesión nueva de Claude Code o Codex sabe dónde quedaron tus agentes en el proyecto, según el desarrollador.** Wake es una app de escritorio gratuita y local que lee los archivos de sesión que tus agentes ya escriben, permite buscarlos y no ejecuta ningún modelo de IA.",
    quickAnswerTop: {
      es: {
        question: "¿Wake ejecuta un modelo de IA?",
        answer: "No. Wake lee los historiales de agentes como Claude Code y Codex y puede pasarlos a sesiones nuevas con su plugin; los modelos se usan dentro de esos agentes.",
        bullets: [
          "Licencia MIT y gratis, sin cuenta.",
          "Compilaciones para macOS, Linux y Windows; el foco es macOS.",
          "Puede pasar el historial a un agente mediante su servidor MCP o la línea de comandos."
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
        label: "Obtener Wake",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Wake",
        anchor: "setup"
      },
      {
        label: "Hardware y requisitos",
        anchor: "requirements"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-wake"
      },
      {
        label: "Agentes, MCP y CLI",
        anchor: "agents-mcp-and-cli"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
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
            text: "Wake es una app de escritorio de código abierto que indexa los historiales de sesiones de unos treinta agentes de programación en tu equipo, para que puedas buscarlos y reanudarlos en una terminal."
          },
          {
            type: "plain-terms",
            text: "Es una herramienta de búsqueda e historial alrededor de tus agentes, no un modelo de IA ni un agente."
          }
        ],
        items: [
          "Lee los archivos de historial de los agentes en solo lectura; el README menciona agentes como Claude Code, Codex, Cursor, OpenCode y Gemini CLI.",
          "El servidor wake-mcp y la línea de comandos wake-cli permiten que un agente busque y lea tus sesiones anteriores.",
          "El desarrollador afirma que no hay cuenta, ni telemetría, ni tráfico de red en segundo plano; consulta Privacidad y límites.",
          "La versión 0.11.8 se publicó el 28 de diciembre de 2026, según el release de GitHub.",
          "El foco es macOS; el README califica de experimentales las compilaciones para Linux y Windows."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Wake en la práctica. Esta reseña se basa en la web, la documentación y el repositorio de GitHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Wake",
        content: [
          "**Descarga el zip para tu sistema desde la página de Releases de GitHub, descomprímelo y mueve Wake a Aplicaciones.** Según el README, la compilación de macOS tiene firma ad hoc, así que el primer arranque requiere clic derecho y Abrir."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[wake.cool](https://wake.cool/)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[iAmCorey/Wake](https://github.com/iAmCorey/Wake)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Wake 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[wake.cool/docs/mcp](https://wake.cool/docs/mcp/)"
          },
          {
            Elemento: "Registro de cambios",
            Enlace: "[wake.cool/changelog](https://wake.cool/changelog/)"
          }
        ],
        note: "El release 0.11.8 incluye un zip para macOS, archivos tar.gz y DEB de Linux para x86_64 y arm64, y un zip para Windows; el README dice que Linux y Windows son experimentales. El binario wake-cli es una descarga aparte por plataforma."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Wake",
        content: [
          "**Instala la app, ábrela una vez y conecta tu agente.**"
        ],
        numberedItems: [
          "Descarga el zip de macOS en wake.cool o en la última versión de GitHub (Linux: `.deb` o tar.gz; Windows: zip).",
          "Mueve Wake a Aplicaciones y ábrela la primera vez con clic derecho y Abrir.",
          "Deja que construya su índice; las carpetas de los agentes se leen sin modificarlas.",
          "Para Claude Code ejecuta `claude plugin marketplace add iAmCorey/Wake --sparse .claude-plugin plugins/wake && claude plugin install wake@wake` y abre una sesión nueva.",
          "O añade solo el servidor MCP: `claude mcp add --scope user wake -- \"/Applications/Wake.app/Contents/MacOS/wake-mcp\"`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware y requisitos",
        content: [
          "**El objetivo principal es macOS 14 o posterior.**"
        ],
        items: [
          "macOS 14 o posterior, binario universal para Apple silicon e Intel.",
          "Las versiones de Linux (`.deb` o tar.gz, x86_64 y arm64) y Windows son experimentales.",
          "El plugin requiere Wake 0.9 o posterior, abierto al menos una vez.",
          "Los equipos remotos necesitan SSH sin preguntas y `rsync` en ambos lados."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Wake"
        ],
        rows: [
          {
            Atributo: "Versión",
            Wake: "0.11.8"
          },
          {
            Atributo: "Última actualización",
            Wake: "28 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Wake: "MIT"
          },
          {
            Atributo: "Plataforma",
            Wake: "macOS, Linux (experimental), Windows (experimental)"
          },
          {
            Atributo: "Modelo de IA",
            Wake: "Ninguno; lee el historial de otros agentes"
          },
          {
            Atributo: "Interfaces",
            Wake: "App de escritorio, servidor MCP, línea de comandos"
          },
          {
            Atributo: "Precio",
            Wake: "Gratis; no se encontró plan de pago"
          },
          {
            Atributo: "Empresa",
            Wake: "Desarrollador individual (iAmCorey); sin empresa citada"
          }
        ]
      },
      whatIs: {
        id: "what-is-wake",
        title: "Qué hace Wake",
        content: [
          "**Wake reúne todas las sesiones de agentes de programación de tu equipo en una lista con búsqueda de texto completo.** El README describe una lista filtrable por proyecto o agente, vista de transcripción, reanudación en terminal con un clic, exportación a Markdown y limpieza de sesiones grandes.",
          "También muestra las notas y los archivos de instrucciones que guardan tus agentes, como CLAUDE.md y AGENTS.md, las skills instaladas y estadísticas de actividad. Se pueden replicar equipos remotos por SSH y rsync.",
          "El README enumera unos treinta agentes compatibles e indica que algunas herramientas no se admiten, por ejemplo Windsurf y Trae (cifradas) y Amp y Warp (solo nube). Consulta la tabla del README para el tuyo."
        ]
      },
      details: {
        id: "agents-mcp-and-cli",
        title: "Agentes, MCP y CLI",
        content: [
          "**Wake puede dar a un agente de programación acceso de solo lectura a tu historial mediante un servidor MCP y una línea de comandos.** Según el README, con el plugin de Wake las sesiones nuevas de Claude Code o Codex empiezan sabiendo dónde lo dejaron los agentes anteriores.",
          "Lo que un agente lee así pasa a formar parte de su contexto y va adonde ese agente envíe sus prompts. Wake en sí no incluye ningún modelo."
        ],
        columns: [
          "Parte",
          "Según la documentación"
        ],
        rows: [
          {
            Parte: "wake_search",
            "Según la documentación": "Busca en todas las sesiones y archivos de memoria"
          },
          {
            Parte: "wake_list_sessions",
            "Según la documentación": "Sesiones recientes por proyecto, agente o fecha"
          },
          {
            Parte: "wake_get_session",
            "Según la documentación": "Lee una transcripción o archivo de memoria por páginas"
          },
          {
            Parte: "wake_list_projects",
            "Según la documentación": "Proyectos con sesiones, los más recientes primero"
          },
          {
            Parte: "wake_list_memories",
            "Según la documentación": "Archivos de memoria e instrucciones de los agentes"
          },
          {
            Parte: "wake-cli",
            "Según la documentación": "Las mismas respuestas en la shell, para agentes con comandos"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Wake no ejecuta ningún modelo ni necesita GPU.**"
        ],
        items: [
          "Tus agentes siguen con sus modelos, en la nube o locales.",
          "Lo que un agente lee a través de Wake entra en su contexto y va adonde él envíe sus prompts."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Peticiones y comandos habituales:**"
        ],
        items: [
          "**Encontrar una conversación:** `wake-cli search \"rate limiter\" --project \"$PWD\"`.",
          "**Ver el trabajo reciente de un repositorio:** `wake-cli sessions --project \"$PWD\" --limit 5`.",
          "**Ver el contexto inicial de una sesión nueva:** `wake-cli context`.",
          "**En la app:** ⌘K (Ctrl+K) para buscar títulos y transcripciones."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: [
          "**Según las notas de solución de problemas del servidor MCP:**"
        ],
        items: [
          "**Error «no Wake index».** Abre Wake una vez para crear el índice.",
          "**Resultados antiguos.** Deja Wake abierto o programa `wake-cli refresh`.",
          "**macOS no lo deja ejecutar.** La versión no está notarizada; ejecuta `xattr -dr com.apple.quarantine /Applications/Wake.app`.",
          "**No reconoce un proyecto.** Indica la ruta absoluta del repositorio o su nombre."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**El desarrollador afirma que Wake abre los datos de los agentes en solo lectura, nunca lee archivos de credenciales y no hace solicitudes de red en segundo plano.**"
        ],
        items: [
          "El README solo cita como uso de red una comprobación manual de actualizaciones y SSH o rsync hacia los hosts que añadas.",
          "La documentación de MCP dice que el servidor no hace solicitudes de red y no escribe nada en el índice.",
          "El desarrollador afirma que Wake nunca escribe en los archivos de otras herramientas; las sesiones eliminadas van a la Papelera.",
          "Hosts remotos: según el README, solo se copian datos de sesión, nunca credenciales.",
          "Las transcripciones pueden contener secretos o código privado que pegaste en un agente, y Wake los hace buscables; trata el índice como esos archivos de historial.",
          "La compilación de macOS tiene firma ad hoc y las de Linux y Windows son experimentales, así que allí cabe esperar asperezas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wake frente a las alternativas",
        content: [
          "Estas opciones cubren parte del mismo terreno."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Wake",
            "Elígela si": "Quieres buscar, leer y reanudar en local el historial de muchos agentes de programación",
            Precio: "Gratis, código abierto"
          },
          {
            Herramienta: "[Orca](/es/power-local-llm/orca-review)",
            "Elígela si": "Quieres ejecutar varios agentes de programación CLI en paralelo en git worktrees",
            Precio: "Gratis, código abierto"
          },
          {
            Herramienta: "[Letta](/es/power-local-llm/letta-review)",
            "Elígela si": "Quieres agentes con memoria a largo plazo integrada",
            Precio: "Código abierto; planes de pago en la nube"
          },
          {
            Herramienta: "[Cognee](/es/power-local-llm/cognee-review)",
            "Elígela si": "Quieres una capa de memoria con grafo de conocimiento para tus propios agentes",
            Precio: "Gratis, código abierto"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Wake es gratis?",
            a: "Sí. El repositorio tiene licencia MIT y ni el sitio web ni el README muestran un plan de pago."
          },
          {
            q: "¿Qué agentes admite Wake?",
            a: "El README enumera unos treinta, entre ellos Claude Code, Codex CLI, Cursor, OpenCode, Gemini CLI, Kiro y Copilot CLI, y nombra las herramientas que no puede leer."
          },
          {
            q: "¿Wake sube mi historial?",
            a: "Según el desarrollador, no hace solicitudes de red en segundo plano y no tiene cuenta. Los hosts remotos usan SSH y rsync solo si los añades."
          },
          {
            q: "¿Necesito Wake para el servidor MCP?",
            a: "wake-mcp se entrega con la app y, según la documentación, Wake debe haberse ejecutado una vez para crear el índice."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Wake encaja con desarrolladores que trabajan con varios agentes de programación y quieren un único lugar local para buscar y reanudar sus sesiones.",
          "Ten presente que es sobre todo el proyecto de una persona, no contiene ningún modelo de IA, las versiones de Linux y Windows son experimentales y la de macOS tiene firma ad hoc."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/iAmCorey/Wake) — README, licencia y opciones de instalación.",
          "[Sitio web de Wake](https://wake.cool/) — resumen del producto y descargas.",
          "[Documentación de MCP](https://wake.cool/docs/mcp/) — herramientas, configuración y alcance.",
          "[Documentación de la línea de comandos](https://wake.cool/docs/cli/) — referencia de wake-cli.",
          "[Registro de cambios](https://wake.cool/changelog/) — historial de versiones.",
          "[Release 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8) — versión, fecha y archivos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Orca](/es/power-local-llm/orca-review) — una app de escritorio que ejecuta varios agentes de programación en paralelo.",
          "[Reseña de Letta](/es/power-local-llm/letta-review) — agentes con memoria a largo plazo.",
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
    heroImage: "/images/wake-review-hero-fr.webp",
    title: "Avis Wake : les sessions reprennent là où vous en étiez",
    seoTitle: "Avis Wake : reprendre les sessions Claude Code et Codex",
    intro: "Wake est une application de bureau gratuite et open source qui réunit dans une liste consultable les historiques de sessions que vos agents de code conservent sur votre ordinateur. Elle ne contient aucun modèle d’IA. Cet avis couvre l’installation, le serveur MCP et la ligne de commande, ce que dit le développeur sur la confidentialité et ce qu’il faut comparer.",
    metaDescription: "Avec Wake, les nouvelles sessions Claude Code et Codex partent de là où vos agents se sont arrêtés ; recherche locale. Gratuit, licence MIT.",
    twitterDescription: "Avis Wake : app open source gratuite qui cherche dans vos sessions d’agents et donne l’historique du projet aux nouvelles sessions Claude Code ou Codex.",
    audience: "Développeurs qui utilisent plusieurs agents de code et veulent chercher d’anciennes sessions, les reprendre dans un terminal ou laisser un agent les lire via MCP.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test wake",
    targetKeywords: [
      "test wake",
      "wake sessions agents de code",
      "chercher historique claude code",
      "gestionnaire de sessions d’agents",
      "serveur mcp wake"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Avec le plugin Wake, chaque nouvelle session Claude Code ou Codex sait où vos agents se sont arrêtés dans le projet, selon le développeur.** Wake est une app de bureau gratuite et locale qui lit les fichiers de session que vos agents écrivent déjà, les rend interrogeables et n’exécute aucun modèle d’IA.",
    quickAnswerTop: {
      fr: {
        question: "Wake exécute-t-il un modèle d’IA ?",
        answer: "Non. Wake lit les historiques d’agents comme Claude Code et Codex et peut les transmettre à de nouvelles sessions via son plugin ; les modèles tournent dans ces agents.",
        bullets: [
          "Licence MIT et gratuit, sans compte.",
          "Versions pour macOS, Linux et Windows ; macOS est la cible principale.",
          "Il peut transmettre l’historique à un agent via son serveur MCP ou la ligne de commande."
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
        label: "Obtenir Wake",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Wake",
        anchor: "setup"
      },
      {
        label: "Matériel et prérequis",
        anchor: "requirements"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce qu’il fait",
        anchor: "what-is-wake"
      },
      {
        label: "Agents, MCP et CLI",
        anchor: "agents-mcp-and-cli"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs courantes",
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
            text: "Wake est une application de bureau open source qui indexe les historiques de sessions d’une trentaine d’agents de code sur votre machine, pour les rechercher et les reprendre dans un terminal."
          },
          {
            type: "plain-terms",
            text: "C’est un outil de recherche et d’historique autour de vos agents, pas un modèle d’IA ni un agent."
          }
        ],
        items: [
          "Il lit les fichiers d’historique des agents en lecture seule ; le README cite notamment Claude Code, Codex, Cursor, OpenCode et Gemini CLI.",
          "Le serveur wake-mcp et la ligne de commande wake-cli permettent à un agent de chercher et de lire vos sessions passées.",
          "Le développeur indique qu’il n’y a ni compte, ni télémétrie, ni trafic réseau en arrière-plan ; voir Confidentialité et limites.",
          "La version 0.11.8 est sortie le 28 décembre 2026, d’après la release GitHub.",
          "macOS est la cible principale ; le README qualifie d’expérimentales les versions Linux et Windows."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Wake en pratique. Cet avis repose sur le site, la documentation et le dépôt GitHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Wake",
        content: [
          "**Téléchargez le zip de votre système depuis la page Releases de GitHub, décompressez-le et déplacez Wake dans Applications.** Selon le README, la version macOS est signée ad hoc : au premier lancement, faites un clic droit puis Ouvrir."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[wake.cool](https://wake.cool/)"
          },
          {
            "Élément": "Code source",
            Lien: "[iAmCorey/Wake](https://github.com/iAmCorey/Wake)"
          },
          {
            "Élément": "Versions",
            Lien: "[Wake 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8)"
          },
          {
            "Élément": "Documentation",
            Lien: "[wake.cool/docs/mcp](https://wake.cool/docs/mcp/)"
          },
          {
            "Élément": "Journal des modifications",
            Lien: "[wake.cool/changelog](https://wake.cool/changelog/)"
          }
        ],
        note: "La release 0.11.8 propose un zip macOS, des fichiers Linux tar.gz et DEB pour x86_64 et arm64, et un zip Windows ; le README précise que Linux et Windows sont expérimentaux. Le binaire wake-cli se télécharge à part selon la plateforme."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Wake",
        content: [
          "**Installez l’app, ouvrez-la une fois, puis connectez votre agent.**"
        ],
        numberedItems: [
          "Téléchargez le zip macOS sur wake.cool ou depuis la dernière publication GitHub (Linux : `.deb` ou tar.gz ; Windows : zip).",
          "Déplacez Wake dans Applications et ouvrez-la la première fois par clic droit puis Ouvrir.",
          "Laissez-la construire son index ; les dossiers d’agents sont lus sans modification.",
          "Pour Claude Code : `claude plugin marketplace add iAmCorey/Wake --sparse .claude-plugin plugins/wake && claude plugin install wake@wake`, puis démarrez une nouvelle session.",
          "Ou ajoutez seulement le serveur MCP : `claude mcp add --scope user wake -- \"/Applications/Wake.app/Contents/MacOS/wake-mcp\"`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Matériel et prérequis",
        content: [
          "**La cible principale est macOS 14 ou plus récent.**"
        ],
        items: [
          "macOS 14 ou plus récent, binaire universel Apple silicon et Intel.",
          "Les versions Linux (`.deb` ou tar.gz, x86_64 et arm64) et Windows sont expérimentales.",
          "Le plugin demande Wake 0.9 ou plus, ouvert au moins une fois.",
          "Les hôtes distants demandent SSH sans invite et `rsync` des deux côtés."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Wake"
        ],
        rows: [
          {
            "Critère": "Version",
            Wake: "0.11.8"
          },
          {
            "Critère": "Dernière mise à jour",
            Wake: "28 décembre 2026"
          },
          {
            "Critère": "Licence",
            Wake: "MIT"
          },
          {
            "Critère": "Plateforme",
            Wake: "macOS, Linux (expérimental), Windows (expérimental)"
          },
          {
            "Critère": "Modèle d’IA",
            Wake: "Aucun ; lit l’historique d’autres agents"
          },
          {
            "Critère": "Interfaces",
            Wake: "Appli de bureau, serveur MCP, ligne de commande"
          },
          {
            "Critère": "Prix",
            Wake: "Gratuit ; aucune offre payante trouvée"
          },
          {
            "Critère": "Société",
            Wake: "Développeur individuel (iAmCorey) ; aucune société citée"
          }
        ]
      },
      whatIs: {
        id: "what-is-wake",
        title: "Ce que fait Wake",
        content: [
          "**Wake réunit toutes les sessions d’agents de code de votre machine dans une liste avec recherche plein texte.** Le README décrit une liste filtrable par projet ou agent, une vue de transcription, la reprise en un clic dans un terminal, l’export en Markdown et le nettoyage des grosses sessions.",
          "Il affiche aussi les notes et fichiers d’instructions que gardent vos agents, comme CLAUDE.md et AGENTS.md, les skills installés et des statistiques d’activité. Des machines distantes peuvent être répliquées via SSH et rsync.",
          "Le README énumère une trentaine d’agents pris en charge et indique que certains outils ne le sont pas, par exemple Windsurf et Trae (chiffrés) ainsi qu’Amp et Warp (cloud uniquement). Consultez le tableau du README pour le vôtre."
        ]
      },
      details: {
        id: "agents-mcp-and-cli",
        title: "Agents, MCP et CLI",
        content: [
          "**Wake peut donner à un agent de code un accès en lecture seule à votre historique via un serveur MCP et une ligne de commande.** Selon le README, avec le plugin Wake, les nouvelles sessions de Claude Code ou Codex démarrent en sachant où les agents précédents se sont arrêtés.",
          "Ce qu’un agent lit ainsi entre dans son contexte et va là où cet agent envoie ses prompts. Wake lui-même ne contient aucun modèle."
        ],
        columns: [
          "Élément",
          "Selon la documentation"
        ],
        rows: [
          {
            "Élément": "wake_search",
            "Selon la documentation": "Cherche dans toutes les sessions et fichiers mémoire"
          },
          {
            "Élément": "wake_list_sessions",
            "Selon la documentation": "Sessions récentes par projet, agent ou date"
          },
          {
            "Élément": "wake_get_session",
            "Selon la documentation": "Lit une transcription ou un fichier mémoire par pages"
          },
          {
            "Élément": "wake_list_projects",
            "Selon la documentation": "Projets avec sessions, du plus récent au plus ancien"
          },
          {
            "Élément": "wake_list_memories",
            "Selon la documentation": "Fichiers mémoire et d’instructions des agents"
          },
          {
            "Élément": "wake-cli",
            "Selon la documentation": "Mêmes réponses dans le shell, pour agents à commandes"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Wake n’exécute aucun modèle et n’a pas besoin de GPU.**"
        ],
        items: [
          "Vos agents gardent leurs modèles actuels, cloud ou locaux.",
          "Ce qu’un agent lit via Wake rejoint son contexte et part là où il envoie ses prompts."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Demandes et commandes courantes :**"
        ],
        items: [
          "**Retrouver une discussion :** `wake-cli search \"rate limiter\" --project \"$PWD\"`.",
          "**Voir le travail récent d’un dépôt :** `wake-cli sessions --project \"$PWD\" --limit 5`.",
          "**Voir le contexte de départ d’une nouvelle session :** `wake-cli context`.",
          "**Dans l’app :** ⌘K (Ctrl+K) pour chercher titres et transcriptions."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        content: [
          "**D’après les notes de dépannage du serveur MCP :**"
        ],
        items: [
          "**Erreur « no Wake index ».** Lancez Wake une fois pour construire l’index.",
          "**Résultats périmés.** Laissez Wake ouvert ou planifiez `wake-cli refresh`.",
          "**macOS refuse de l’exécuter.** La version n’est pas notariée ; lancez `xattr -dr com.apple.quarantine /Applications/Wake.app`.",
          "**Projet non reconnu.** Indiquez le chemin absolu du dépôt ou son nom."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon le développeur, Wake ouvre les données des agents en lecture seule, ne lit jamais les fichiers d’identifiants et ne fait aucune requête réseau en arrière-plan.**"
        ],
        items: [
          "Le README ne cite comme usage réseau qu’une vérification manuelle des mises à jour, ainsi que SSH ou rsync vers les hôtes que vous ajoutez.",
          "La documentation MCP indique que le serveur ne fait aucune requête réseau et n’écrit rien dans l’index.",
          "Le développeur affirme que Wake n’écrit jamais dans les fichiers d’autres outils ; les sessions supprimées vont à la corbeille.",
          "Hôtes distants : d’après le README, seules les données de session sont copiées, jamais les identifiants.",
          "Les transcriptions peuvent contenir des secrets ou du code privé collés dans un agent, et Wake les rend consultables ; traitez l’index comme ces fichiers d’historique.",
          "La version macOS est signée ad hoc et les versions Linux et Windows sont expérimentales : attendez-vous à des aspérités."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wake face aux alternatives",
        content: [
          "Ces outils couvrent une partie du même terrain."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Wake",
            "À choisir si": "Vous voulez chercher, lire et reprendre en local l’historique de nombreux agents de code",
            Prix: "Gratuit, open source"
          },
          {
            Outil: "[Orca](/fr/power-local-llm/orca-review)",
            "À choisir si": "Vous voulez lancer plusieurs agents de code CLI en parallèle dans des git worktrees",
            Prix: "Gratuit, open source"
          },
          {
            Outil: "[Letta](/fr/power-local-llm/letta-review)",
            "À choisir si": "Vous voulez des agents avec mémoire à long terme intégrée",
            Prix: "Open source ; offres cloud payantes"
          },
          {
            Outil: "[Cognee](/fr/power-local-llm/cognee-review)",
            "À choisir si": "Vous voulez une couche de mémoire à graphe de connaissances pour vos agents",
            Prix: "Gratuit, open source"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Wake est-il gratuit ?",
            a: "Oui. Le dépôt est sous licence MIT et ni le site ni le README ne montrent d’offre payante."
          },
          {
            q: "Quels agents Wake prend-il en charge ?",
            a: "Le README en énumère une trentaine, dont Claude Code, Codex CLI, Cursor, OpenCode, Gemini CLI, Kiro et Copilot CLI, et nomme les outils qu’il ne peut pas lire."
          },
          {
            q: "Wake envoie-t-il mon historique quelque part ?",
            a: "Selon le développeur, il ne fait aucune requête réseau en arrière-plan et n’a pas de compte. Les hôtes distants n’utilisent SSH et rsync que si vous les ajoutez."
          },
          {
            q: "Faut-il Wake pour le serveur MCP ?",
            a: "wake-mcp est livré avec l’appli et, selon la documentation, Wake doit avoir été lancé une fois pour construire l’index."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Wake convient aux développeurs qui travaillent avec plusieurs agents de code et veulent un seul endroit local pour chercher et reprendre leurs sessions.",
          "À garder en tête : c’est surtout le projet d’une personne, il ne contient aucun modèle d’IA, les versions Linux et Windows sont expérimentales et la version macOS est signée ad hoc."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/iAmCorey/Wake) — README, licence et options d’installation.",
          "[Site de Wake](https://wake.cool/) — présentation du produit et téléchargements.",
          "[Documentation MCP](https://wake.cool/docs/mcp/) — outils, configuration et périmètre.",
          "[Documentation de la ligne de commande](https://wake.cool/docs/cli/) — référence de wake-cli.",
          "[Journal des modifications](https://wake.cool/changelog/) — historique des versions.",
          "[Release 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8) — version, date et fichiers."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Test de Orca](/fr/power-local-llm/orca-review) — une appli de bureau qui exécute plusieurs agents de code en parallèle.",
          "[Test de Letta](/fr/power-local-llm/letta-review) — des agents avec mémoire à long terme.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    heroImage: "/images/wake-review-hero-ja.webp",
    title: "Wakeレビュー：新セッションが前回の続きを把握",
    seoTitle: "Wakeレビュー：コーディング作業の続きから再開",
    intro: "Wakeは、コーディングエージェントがパソコン上に残すセッション履歴を、検索できる一覧にまとめる無料のオープンソースのデスクトップアプリです。独自のAIモデルは持っていません。このレビューでは、インストール、MCPサーバーとコマンドライン、開発者が述べるプライバシーの扱い、比較先を取り上げます。",
    metaDescription: "Wakeなら新しいClaude CodeやCodexのセッションが、エージェントの続きから始められます。全セッションをローカル検索できる無料のMITアプリ。",
    twitterDescription: "Wakeレビュー：コーディングエージェントのセッションを検索し、新しいClaude CodeやCodexに履歴を渡す無料のオープンソースアプリ。",
    audience: "複数のコーディングエージェントを使い、過去のセッションを検索したり、ターミナルで再開したり、MCP経由でエージェントに読ませたりしたい開発者。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "wake レビュー",
    targetKeywords: [
      "wake レビュー",
      "wake コーディングエージェント セッション",
      "claude code 履歴 検索",
      "エージェント セッション管理",
      "wake mcp サーバー"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**開発者によると、Wakeのプラグインを入れると、新しいClaude CodeやCodexのセッションはすべて、プロジェクトでエージェントがどこまで進んだかを把握して始まります。** Wakeはエージェントが書き出すセッションファイルを読んで検索できるようにする無料のローカルアプリで、自身はAIモデルを実行しません。",
    quickAnswerTop: {
      ja: {
        question: "WakeはAIモデルを実行しますか？",
        answer: "いいえ。WakeはClaude CodeやCodexなどの履歴ファイルを読み、プラグインで新しいセッションに渡せます。モデルを使うのはそれらのエージェント側です。",
        bullets: [
          "MITライセンスで無料、アカウント不要。",
          "macOS、Linux、Windows向けのビルドがあり、中心はmacOS。",
          "MCPサーバーまたはコマンドラインで、エージェントに履歴を渡せる。"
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
        label: "Wakeを入手",
        anchor: "get-it"
      },
      {
        label: "Wakeのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェアと環境",
        anchor: "requirements"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "主な機能",
        anchor: "what-is-wake"
      },
      {
        label: "エージェント、MCP、CLI",
        anchor: "agents-mcp-and-cli"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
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
            text: "Wakeは、パソコン上の約30種類のコーディングエージェントのセッション履歴を索引化し、検索やターミナルでの再開ができるオープンソースのデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "エージェントの周りの検索・履歴ツールであり、AIモデルでもエージェントでもありません。"
          }
        ],
        items: [
          "エージェントの履歴ファイルは読み取り専用で扱います。READMEにはClaude Code、Codex、Cursor、OpenCode、Gemini CLIなどが挙げられています。",
          "wake-mcpサーバーとwake-cliコマンドで、エージェントが過去のセッションを検索・読み取りできます。",
          "開発者は、アカウント、テレメトリ、バックグラウンドのネットワーク通信はないと述べています。詳しくは「プライバシーと制限」を参照してください。",
          "GitHubのリリースによると、バージョン0.11.8は2026年12月28日に公開されました。",
          "中心はmacOSで、READMEはLinux版とWindows版を実験的としています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはWakeを実機で試していません。このレビューは公式サイト、ドキュメント、GitHubリポジトリに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Wakeを入手",
        content: [
          "**GitHubのReleasesページからお使いのOS向けのzipをダウンロードし、展開してWakeをアプリケーションフォルダに移動します。** READMEによると、macOS版はアドホック署名のため、初回は右クリックから「開く」を選ぶ必要があります。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[wake.cool](https://wake.cool/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[iAmCorey/Wake](https://github.com/iAmCorey/Wake)"
          },
          {
            "項目": "リリース",
            "リンク": "[Wake 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[wake.cool/docs/mcp](https://wake.cool/docs/mcp/)"
          },
          {
            "項目": "変更履歴",
            "リンク": "[wake.cool/changelog](https://wake.cool/changelog/)"
          }
        ],
        note: "リリース0.11.8には、macOS用zip、x86_64とarm64向けのLinux用tar.gzとDEB、Windows用zipがあります。READMEはLinuxとWindowsを実験的としています。wake-cliのバイナリはプラットフォームごとに別ダウンロードです。"
      },
      setup: {
        id: "setup",
        title: "Wakeのセットアップ手順",
        content: [
          "**アプリを入れて一度開き、エージェントを接続します。**"
        ],
        numberedItems: [
          "wake.coolか最新のGitHubリリースからmacOS版zipを入手します（Linuxは `.deb` かtar.gz、Windowsはzip）。",
          "Wakeをアプリケーションに移し、初回は右クリックして「開く」を選びます。",
          "インデックス作成を待ちます。エージェントのフォルダは読み取りのみです。",
          "Claude Codeなら `claude plugin marketplace add iAmCorey/Wake --sparse .claude-plugin plugins/wake && claude plugin install wake@wake` を実行して新しいセッションを開始します。",
          "またはMCPサーバーだけを追加します：`claude mcp add --scope user wake -- \"/Applications/Wake.app/Contents/MacOS/wake-mcp\"`。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要なハードウェアと環境",
        content: [
          "**主な対象はmacOS 14以降です。**"
        ],
        items: [
          "macOS 14以降。Apple siliconとIntel対応のユニバーサルバイナリ。",
          "Linux版（`.deb` またはtar.gz、x86_64とarm64）とWindows版は実験的です。",
          "プラグインには一度起動したWake 0.9以降が必要です。",
          "リモートホストには確認なしのSSHと両側の `rsync` が必要です。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Wake"
        ],
        rows: [
          {
            "項目": "バージョン",
            Wake: "0.11.8"
          },
          {
            "項目": "最終更新",
            Wake: "2026年12月28日"
          },
          {
            "項目": "ライセンス",
            Wake: "MIT"
          },
          {
            "項目": "対応環境",
            Wake: "macOS、Linux（実験的）、Windows（実験的）"
          },
          {
            "項目": "AIモデル",
            Wake: "なし。他のエージェントの履歴を読む"
          },
          {
            "項目": "インターフェース",
            Wake: "デスクトップアプリ、MCPサーバー、コマンドライン"
          },
          {
            "項目": "料金",
            Wake: "無料。有料プランは見つからず"
          },
          {
            "項目": "運営会社",
            Wake: "個人開発者（iAmCorey）。会社名の記載なし"
          }
        ]
      },
      whatIs: {
        id: "what-is-wake",
        title: "Wakeの機能",
        content: [
          "**Wakeは、パソコン上のすべてのコーディングエージェントのセッションを、全文検索つきの一覧にまとめます。** READMEには、プロジェクトやエージェントで絞り込める一覧、トランスクリプト表示、ワンクリックでのターミナル再開、Markdownへの書き出し、大きなセッションの整理が記載されています。",
          "CLAUDE.mdやAGENTS.mdなど、エージェントが保持するメモや指示ファイル、インストール済みのスキル、利用統計も表示できます。SSHとrsyncでリモートマシンのミラーリングもできます。",
          "READMEは約30のエージェントを対応としてリストし、Windsurf・Trae（暗号化）やAmp・Warp（クラウドのみ）などは非対応と記しています。お使いのエージェントはREADMEの表で確認してください。"
        ]
      },
      details: {
        id: "agents-mcp-and-cli",
        title: "エージェント、MCP、CLI",
        content: [
          "**Wakeは、MCPサーバーとコマンドラインを通じて、コーディングエージェントに履歴への読み取り専用アクセスを与えられます。** READMEによると、Wakeのプラグインを入れると、Claude CodeやCodexの新しいセッションは、前のエージェントがどこまで進めたかを把握した状態で始まります。",
          "この方法でエージェントが読んだ内容はそのエージェントのコンテキストの一部となり、そのエージェントがプロンプトを送る先に渡ります。Wake自体にモデルは含まれません。"
        ],
        columns: [
          "部分",
          "ドキュメントの記載"
        ],
        rows: [
          {
            "部分": "wake_search",
            "ドキュメントの記載": "すべてのセッションとメモリファイルを検索"
          },
          {
            "部分": "wake_list_sessions",
            "ドキュメントの記載": "プロジェクト・エージェント・時間で最近のセッション"
          },
          {
            "部分": "wake_get_session",
            "ドキュメントの記載": "トランスクリプトやメモリファイルをページ単位で読む"
          },
          {
            "部分": "wake_list_projects",
            "ドキュメントの記載": "セッションのあるプロジェクトを新しい順に"
          },
          {
            "部分": "wake_list_memories",
            "ドキュメントの記載": "エージェントのメモリ・指示ファイル"
          },
          {
            "部分": "wake-cli",
            "ドキュメントの記載": "シェルで同じ結果。コマンド実行型のエージェント向け"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**Wake自体はモデルを実行せず、GPUも不要です。**"
        ],
        items: [
          "エージェントはこれまで使っているモデル（クラウドでもローカルでも）をそのまま使います。",
          "Wake経由でエージェントが読んだ内容はそのコンテキストに入り、プロンプトの送信先に渡ります。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: [
          "**よく使う操作とコマンド：**"
        ],
        items: [
          "**過去の議論を探す：** `wake-cli search \"rate limiter\" --project \"$PWD\"`。",
          "**リポジトリの最近の作業を見る：** `wake-cli sessions --project \"$PWD\" --limit 5`。",
          "**新セッションの開始コンテキストを確認：** `wake-cli context`。",
          "**アプリ内：** ⌘K（Ctrl+K）でタイトルと本文を検索します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**MCPサーバーのトラブルシューティングより：**"
        ],
        items: [
          "**「no Wake index」エラー。** 一度Wakeを起動してインデックスを作ります。",
          "**結果が古い。** Wakeを起動したままにするか `wake-cli refresh` を定期実行します。",
          "**macOSが実行を拒否する。** 公証されていないため `xattr -dr com.apple.quarantine /Applications/Wake.app` を実行します。",
          "**プロジェクトが一致しない。** リポジトリの絶対パスか名前を指定します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**開発者によると、Wakeはエージェントのデータを読み取り専用で開き、認証情報ファイルは読まず、バックグラウンドのネットワーク要求も行いません。**"
        ],
        items: [
          "READMEが挙げるネットワーク利用は、手動のアップデート確認と、追加したリモートホストへのSSHまたはrsyncのみです。",
          "MCPのドキュメントには、サーバーはネットワーク要求を行わず、インデックスにも書き込まないと記されています。",
          "開発者は、Wakeが他のツールのファイルに書き込むことはなく、削除したセッションはゴミ箱に入ると述べています。",
          "リモートホスト：READMEによると、コピーされるのはセッションデータだけで、認証情報は含まれません。",
          "セッションの記録には、エージェントに貼り付けた秘密情報や非公開コードが含まれることがあり、Wakeはそれらを検索可能にします。インデックスもそうした履歴ファイルと同じ扱いにしてください。",
          "macOS版はアドホック署名で、Linux版とWindows版は実験的なため、粗い部分があるかもしれません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wakeと代替候補",
        content: [
          "次のツールは、同じ領域の一部をカバーします。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
          {
            "ツール": "Wake",
            "向いている場合": "多くのコーディングエージェントの履歴をローカルで検索・閲覧・再開したい",
            "料金": "無料・オープンソース"
          },
          {
            "ツール": "[Orca](/ja/power-local-llm/orca-review)",
            "向いている場合": "複数のCLIコーディングエージェントをgit worktreeで並列実行したい",
            "料金": "無料・オープンソース"
          },
          {
            "ツール": "[Letta](/ja/power-local-llm/letta-review)",
            "向いている場合": "長期記憶を内蔵したエージェントがほしい",
            "料金": "オープンソース、有料クラウドプランあり"
          },
          {
            "ツール": "[Cognee](/ja/power-local-llm/cognee-review)",
            "向いている場合": "自作エージェント向けの知識グラフ型メモリ層がほしい",
            "料金": "無料・オープンソース"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Wakeは無料ですか？",
            a: "はい。リポジトリはMITライセンスで、公式サイトにもREADMEにも有料プランは見当たりません。"
          },
          {
            q: "Wakeはどのエージェントに対応していますか？",
            a: "READMEには約30種が挙げられ、Claude Code、Codex CLI、Cursor、OpenCode、Gemini CLI、Kiro、Copilot CLIなどを含みます。読み取れないツールも明記されています。"
          },
          {
            q: "Wakeは履歴をアップロードしますか？",
            a: "開発者によると、バックグラウンドのネットワーク要求はなく、アカウントも不要です。リモートホストは、追加した場合のみSSHとrsyncを使います。"
          },
          {
            q: "MCPサーバーを使うのにWakeは必要ですか？",
            a: "wake-mcpはアプリに同梱されています。ドキュメントによると、インデックスを作るためWakeを一度起動しておく必要があります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Wakeは、複数のコーディングエージェントを使い、セッションをローカルの1か所で検索・再開したい開発者に向いています。",
          "注意点は、主に個人の開発プロジェクトであること、AIモデルを含まないこと、Linux版とWindows版が実験的であること、macOS版がアドホック署名であることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/iAmCorey/Wake) — README、ライセンス、インストール方法。",
          "[Wake公式サイト](https://wake.cool/) — 製品概要とダウンロード。",
          "[MCPドキュメント](https://wake.cool/docs/mcp/) — ツール、設定、範囲。",
          "[コマンドラインのドキュメント](https://wake.cool/docs/cli/) — wake-cliのリファレンス。",
          "[変更履歴](https://wake.cool/changelog/) — リリース履歴。",
          "[リリース0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8) — バージョン、日付、ファイル。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Orcaレビュー](/ja/power-local-llm/orca-review) — 複数のコーディングエージェントを並列実行するデスクトップアプリ。",
          "[Lettaレビュー](/ja/power-local-llm/letta-review) — 長期記憶を持つエージェント。",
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
    heroImage: "/images/wake-review-hero-zh.webp",
    title: "Wake 评测：新会话接着上次的进度开始",
    seoTitle: "Wake 评测：新会话接着上次的编程进度继续开工",
    intro: "Wake 是一款免费开源的桌面应用，把编程智能体保存在你电脑上的会话历史汇总成一个可搜索的列表。它自身不带 AI 模型。本评测涵盖安装、MCP 服务器与命令行、开发者对隐私的说明，以及可比较的选项。",
    metaDescription: "借助 Wake，新的 Claude Code 和 Codex 会话可以从各代理停下的地方继续，并在本地搜索全部会话。免费、MIT 许可，含安装与排错。",
    twitterDescription: "Wake 评测：免费开源应用，搜索编程代理的会话记录，并把项目历史交给新的 Claude Code 或 Codex 会话。",
    audience: "同时使用多个编程智能体、想搜索旧会话、在终端恢复会话，或让智能体通过 MCP 读取过往工作的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "wake 评测",
    targetKeywords: [
      "wake 评测",
      "wake 编程智能体 会话",
      "搜索 claude code 历史",
      "智能体会话管理",
      "wake mcp 服务器"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**开发者称，装上 Wake 插件后，每个新的 Claude Code 或 Codex 会话一开始就知道各代理在项目中停在哪里。** Wake 是免费的本地桌面应用，读取代理已经写下的会话文件并支持搜索，本身不运行任何 AI 模型。",
    quickAnswerTop: {
      zh: {
        question: "Wake 会运行 AI 模型吗？",
        answer: "不运行。Wake 读取 Claude Code、Codex 等代理的历史文件，并可通过插件交给新会话；模型由这些代理使用。",
        bullets: [
          "MIT 许可，免费，无需账号。",
          "提供 macOS、Linux 和 Windows 构建，主要面向 macOS。",
          "可通过 MCP 服务器或命令行把历史交给智能体。"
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
        label: "获取 Wake",
        anchor: "get-it"
      },
      {
        label: "如何设置 Wake",
        anchor: "setup"
      },
      {
        label: "硬件与环境要求",
        anchor: "requirements"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-wake"
      },
      {
        label: "智能体、MCP 与命令行",
        anchor: "agents-mcp-and-cli"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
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
            text: "Wake 是一款开源桌面应用，为你电脑上约三十种编程智能体的会话历史建立索引，方便搜索并在终端中恢复。"
          },
          {
            type: "plain-terms",
            text: "它是围绕你的智能体的搜索与历史工具，本身既不是 AI 模型，也不是智能体。"
          }
        ],
        items: [
          "它以只读方式读取智能体的历史文件；README 列出了 Claude Code、Codex、Cursor、OpenCode、Gemini CLI 等。",
          "wake-mcp 服务器和 wake-cli 命令行可让智能体搜索并读取你过去的会话。",
          "开发者称没有账号、没有遥测、也没有后台网络流量；详见“隐私与限制”。",
          "据 GitHub 发布页，0.11.8 版本发布于 2026 年 12 月 28 日。",
          "主要面向 macOS；README 将 Linux 和 Windows 构建标为实验性。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 Wake。本评测依据官方网站、文档和 GitHub 仓库。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Wake",
        content: [
          "**从 GitHub 发布页下载适合你系统的 zip，解压后把 Wake 移到“应用程序”。** README 说明，macOS 版本使用临时（ad hoc）签名，首次启动需右键点击再选“打开”。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[wake.cool](https://wake.cool/zh/)"
          },
          {
            "项目": "源代码",
            "链接": "[iAmCorey/Wake](https://github.com/iAmCorey/Wake)"
          },
          {
            "项目": "发布页",
            "链接": "[Wake 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8)"
          },
          {
            "项目": "文档",
            "链接": "[wake.cool/docs/mcp](https://wake.cool/zh/docs/mcp/)"
          },
          {
            "项目": "更新日志",
            "链接": "[wake.cool/changelog](https://wake.cool/zh/changelog/)"
          }
        ],
        note: "0.11.8 版本提供 macOS zip、适用于 x86_64 和 arm64 的 Linux tar.gz 与 DEB 文件，以及 Windows zip；README 称 Linux 与 Windows 为实验性。wake-cli 二进制文件按平台单独下载。"
      },
      setup: {
        id: "setup",
        title: "如何设置 Wake",
        content: [
          "**安装应用并打开一次，然后连接你的代理。**"
        ],
        numberedItems: [
          "从 wake.cool 或最新的 GitHub 发布下载 macOS zip（Linux 为 `.deb` 或 tar.gz，Windows 为 zip）。",
          "把 Wake 移到“应用程序”，首次用右键“打开”。",
          "等它建立索引；代理的文件夹只读。",
          "Claude Code 用户执行 `claude plugin marketplace add iAmCorey/Wake --sparse .claude-plugin plugins/wake && claude plugin install wake@wake`，然后开启新会话。",
          "或只添加 MCP 服务器：`claude mcp add --scope user wake -- \"/Applications/Wake.app/Contents/MacOS/wake-mcp\"`。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "硬件与环境要求",
        content: [
          "**主要目标平台是 macOS 14 及以上。**"
        ],
        items: [
          "macOS 14 及以上，Apple silicon 与 Intel 通用二进制。",
          "Linux（`.deb` 或 tar.gz，x86_64 与 arm64）和 Windows 版本为实验性。",
          "插件需要 Wake 0.9 及以上，且至少打开过一次。",
          "远程主机需要免交互的 SSH，两端都要有 `rsync`。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Wake"
        ],
        rows: [
          {
            "项目": "版本",
            Wake: "0.11.8"
          },
          {
            "项目": "最后更新",
            Wake: "2026年12月28日"
          },
          {
            "项目": "许可证",
            Wake: "MIT"
          },
          {
            "项目": "平台",
            Wake: "macOS、Linux（实验性）、Windows（实验性）"
          },
          {
            "项目": "AI 模型",
            Wake: "无；读取其他智能体的历史"
          },
          {
            "项目": "接口",
            Wake: "桌面应用、MCP 服务器、命令行"
          },
          {
            "项目": "价格",
            Wake: "免费；未发现付费方案"
          },
          {
            "项目": "公司",
            Wake: "个人开发者（iAmCorey）；未提及公司"
          }
        ]
      },
      whatIs: {
        id: "what-is-wake",
        title: "Wake 的功能",
        content: [
          "**Wake 把你电脑上所有编程智能体的会话汇总到一个带全文搜索的列表中。** README 描述了可按项目或智能体筛选的列表、对话记录视图、一键在终端恢复、导出为 Markdown，以及清理大型会话。",
          "它还会显示智能体保存的笔记和指令文件（如 CLAUDE.md、AGENTS.md）、已安装的技能和活动统计。远程机器可通过 SSH 与 rsync 镜像。",
          "README 列出约三十种受支持的智能体，并说明部分工具不受支持，例如 Windsurf 和 Trae（已加密）以及 Amp 和 Warp（仅云端）。请在 README 的表格中查看你用的智能体。"
        ]
      },
      details: {
        id: "agents-mcp-and-cli",
        title: "智能体、MCP 与命令行",
        content: [
          "**Wake 可通过 MCP 服务器和命令行，让编程智能体以只读方式访问你的历史。** 据 README，安装 Wake 插件后，Claude Code 或 Codex 的新会话一开始就知道之前的智能体做到了哪里。",
          "智能体以这种方式读到的内容会成为它自身上下文的一部分，并随该智能体的提示词发送到它所连接的地方。Wake 本身不含任何模型。"
        ],
        columns: [
          "部分",
          "文档说明"
        ],
        rows: [
          {
            "部分": "wake_search",
            "文档说明": "搜索所有会话和记忆文件"
          },
          {
            "部分": "wake_list_sessions",
            "文档说明": "按项目、智能体或时间列出近期会话"
          },
          {
            "部分": "wake_get_session",
            "文档说明": "分页读取对话记录或记忆文件"
          },
          {
            "部分": "wake_list_projects",
            "文档说明": "列出有会话的项目，最新的在前"
          },
          {
            "部分": "wake_list_memories",
            "文档说明": "智能体的记忆与指令文件"
          },
          {
            "部分": "wake-cli",
            "文档说明": "在 shell 中得到相同结果，适合运行命令的智能体"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**Wake 本身不运行模型，也不需要 GPU。**"
        ],
        items: [
          "你的代理继续使用原有模型，云端或本地均可。",
          "代理通过 Wake 读到的内容会进入其上下文，并随提示发送到它的去向。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**常见用法与命令：**"
        ],
        items: [
          "**查找过去的讨论：** `wake-cli search \"rate limiter\" --project \"$PWD\"`。",
          "**查看仓库最近的工作：** `wake-cli sessions --project \"$PWD\" --limit 5`。",
          "**预览新会话的起始上下文：** `wake-cli context`。",
          "**应用内：** 按 ⌘K（Ctrl+K）搜索标题与记录。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**来自 MCP 服务器故障排查说明：**"
        ],
        items: [
          "**出现 “no Wake index” 错误。** 先启动一次 Wake 建立索引。",
          "**结果过时。** 保持 Wake 运行或定时执行 `wake-cli refresh`。",
          "**macOS 拒绝运行。** 构建未经公证，执行 `xattr -dr com.apple.quarantine /Applications/Wake.app`。",
          "**项目匹配不到。** 传入仓库绝对路径或名称。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据开发者介绍，Wake 以只读方式打开智能体数据，从不读取凭据文件，也不会在后台发起网络请求。**"
        ],
        items: [
          "README 提到的网络用途只有手动检查更新，以及连接你添加的远程主机时使用的 SSH 或 rsync。",
          "MCP 文档称，服务器不发起网络请求，也不向索引写入任何内容。",
          "开发者称 Wake 从不写入其他工具的文件；删除的会话会进入废纸篓。",
          "远程主机：据 README，只复制会话数据，不复制凭据。",
          "会话记录可能包含你粘贴给智能体的密钥或私有代码，而 Wake 会让它们可被搜索；请像对待这些历史文件一样对待它的索引。",
          "macOS 构建使用临时签名，Linux 和 Windows 构建为实验性，这些平台上可能存在不够完善之处。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wake 与同类工具",
        content: [
          "这些工具覆盖相近领域的一部分。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Wake",
            "适合场景": "你想在本地搜索、阅读并恢复多种编程智能体的历史",
            "价格": "免费，开源"
          },
          {
            "工具": "[Orca](/zh/power-local-llm/orca-review)",
            "适合场景": "你想在 git worktree 中并行运行多个 CLI 编程智能体",
            "价格": "免费，开源"
          },
          {
            "工具": "[Letta](/zh/power-local-llm/letta-review)",
            "适合场景": "你想要内置长期记忆的智能体",
            "价格": "开源；云端方案付费"
          },
          {
            "工具": "[Cognee](/zh/power-local-llm/cognee-review)",
            "适合场景": "你想为自己的智能体加一层知识图谱记忆",
            "价格": "免费，开源"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Wake 免费吗？",
            a: "是的。仓库采用 MIT 许可，官网和 README 中都没有出现付费方案。"
          },
          {
            q: "Wake 支持哪些智能体？",
            a: "README 列出约三十种，包括 Claude Code、Codex CLI、Cursor、OpenCode、Gemini CLI、Kiro 和 Copilot CLI，并注明了无法读取的工具。"
          },
          {
            q: "Wake 会上传我的历史吗？",
            a: "据开发者介绍，它不发起后台网络请求，也不需要账号。远程主机仅在你添加后才使用 SSH 和 rsync。"
          },
          {
            q: "使用 MCP 服务器需要 Wake 吗？",
            a: "wake-mcp 随应用一起提供；据文档，需要先运行一次 Wake 来建立索引。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Wake 适合同时使用多个编程智能体、希望在本地一处搜索并恢复会话的开发者。",
          "需要注意：它主要是一个人的项目，不含 AI 模型，Linux 和 Windows 构建为实验性，macOS 构建使用临时签名。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/iAmCorey/Wake) — README、许可证和安装方式。",
          "[Wake 官网](https://wake.cool/zh/) — 产品概览和下载。",
          "[MCP 文档](https://wake.cool/zh/docs/mcp/) — 工具、设置和范围。",
          "[命令行文档](https://wake.cool/zh/docs/cli/) — wake-cli 参考。",
          "[更新日志](https://wake.cool/zh/changelog/) — 版本历史。",
          "[0.11.8 版本](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8) — 版本、日期和文件。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Orca 评测](/zh/power-local-llm/orca-review) — 并行运行多个编程智能体的桌面应用。",
          "[Letta 评测](/zh/power-local-llm/letta-review) — 带长期记忆的智能体。",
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
    heroImage: "/images/wake-review-hero-pt.webp",
    title: "Análise do Wake: sessões novas retomam de onde parou",
    seoTitle: "Análise do Wake: retome sessões do Claude Code e Codex",
    intro: "O Wake é um app de desktop gratuito e de código aberto que reúne em uma lista pesquisável os históricos de sessões que seus agentes de programação guardam no seu computador. Ele não tem nenhum modelo de IA próprio. Esta análise cobre a instalação, o servidor MCP e a linha de comando, o que o desenvolvedor diz sobre privacidade e com o que comparar.",
    metaDescription: "Com o Wake, sessões novas do Claude Code e Codex partem de onde seus agentes pararam; busca local em todas. Grátis, licença MIT. Instalação.",
    twitterDescription: "Análise do Wake: app grátis de código aberto que busca suas sessões de agentes e dá o histórico do projeto a sessões novas do Claude Code ou Codex.",
    audience: "Desenvolvedores que usam vários agentes de programação e querem buscar sessões antigas, retomá-las no terminal ou deixar um agente lê-las via MCP.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise wake",
    targetKeywords: [
      "análise wake",
      "wake sessões agentes de programação",
      "buscar histórico claude code",
      "gerenciador de sessões de agentes",
      "servidor mcp wake"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Com o plugin do Wake, cada nova sessão do Claude Code ou Codex sabe onde seus agentes pararam no projeto, segundo o desenvolvedor.** O Wake é um app de desktop grátis e local que lê os arquivos de sessão que os agentes já gravam, permite pesquisá-los e não roda nenhum modelo de IA.",
    quickAnswerTop: {
      pt: {
        question: "O Wake executa um modelo de IA?",
        answer: "Não. O Wake lê os históricos de agentes como Claude Code e Codex e pode passá-los a novas sessões pelo plugin; os modelos são usados dentro desses agentes.",
        bullets: [
          "Licença MIT e gratuito, sem conta.",
          "Builds para macOS, Linux e Windows; o foco é o macOS.",
          "Pode repassar o histórico a um agente pelo servidor MCP ou pela linha de comando."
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
        label: "Obter o Wake",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Wake",
        anchor: "setup"
      },
      {
        label: "Hardware e requisitos",
        anchor: "requirements"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-wake"
      },
      {
        label: "Agentes, MCP e CLI",
        anchor: "agents-mcp-and-cli"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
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
            text: "O Wake é um app de desktop de código aberto que indexa os históricos de sessões de cerca de trinta agentes de programação no seu computador, para você pesquisá-los e retomá-los no terminal."
          },
          {
            type: "plain-terms",
            text: "É uma ferramenta de busca e histórico em torno dos seus agentes, não um modelo de IA nem um agente."
          }
        ],
        items: [
          "Ele lê os arquivos de histórico dos agentes somente para leitura; o README cita agentes como Claude Code, Codex, Cursor, OpenCode e Gemini CLI.",
          "O servidor wake-mcp e a linha de comando wake-cli permitem que um agente pesquise e leia suas sessões anteriores.",
          "O desenvolvedor afirma que não há conta, telemetria nem tráfego de rede em segundo plano; veja Privacidade e limites.",
          "A versão 0.11.8 foi publicada em 28 de dezembro de 2026, segundo o release no GitHub.",
          "O foco é o macOS; o README classifica os builds de Linux e Windows como experimentais."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Wake na prática. Esta análise se baseia no site, na documentação e no repositório do GitHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Wake",
        content: [
          "**Baixe o zip do seu sistema na página de Releases do GitHub, descompacte e mova o Wake para Aplicativos.** Segundo o README, o build do macOS tem assinatura ad hoc, então a primeira abertura exige clique direito e Abrir."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[wake.cool](https://wake.cool/)"
          },
          {
            Item: "Código-fonte",
            Link: "[iAmCorey/Wake](https://github.com/iAmCorey/Wake)"
          },
          {
            Item: "Versões",
            Link: "[Wake 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8)"
          },
          {
            Item: "Documentação",
            Link: "[wake.cool/docs/mcp](https://wake.cool/docs/mcp/)"
          },
          {
            Item: "Registro de alterações",
            Link: "[wake.cool/changelog](https://wake.cool/changelog/)"
          }
        ],
        note: "O release 0.11.8 lista um zip para macOS, arquivos tar.gz e DEB de Linux para x86_64 e arm64 e um zip para Windows; o README diz que Linux e Windows são experimentais. O binário wake-cli é um download separado por plataforma."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Wake",
        content: [
          "**Instale o app, abra uma vez e conecte seu agente.**"
        ],
        numberedItems: [
          "Baixe o zip do macOS em wake.cool ou na versão mais recente do GitHub (Linux: `.deb` ou tar.gz; Windows: zip).",
          "Mova o Wake para Aplicativos e abra a primeira vez com clique direito e Abrir.",
          "Deixe criar o índice; as pastas dos agentes são apenas lidas.",
          "Para o Claude Code rode `claude plugin marketplace add iAmCorey/Wake --sparse .claude-plugin plugins/wake && claude plugin install wake@wake` e inicie uma sessão nova.",
          "Ou adicione só o servidor MCP: `claude mcp add --scope user wake -- \"/Applications/Wake.app/Contents/MacOS/wake-mcp\"`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware e requisitos",
        content: [
          "**O alvo principal é o macOS 14 ou superior.**"
        ],
        items: [
          "macOS 14 ou superior, binário universal para Apple silicon e Intel.",
          "As versões de Linux (`.deb` ou tar.gz, x86_64 e arm64) e Windows são experimentais.",
          "O plugin exige Wake 0.9 ou superior, aberto ao menos uma vez.",
          "Hosts remotos precisam de SSH sem perguntas e `rsync` nos dois lados."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Wake"
        ],
        rows: [
          {
            Atributo: "Versão",
            Wake: "0.11.8"
          },
          {
            Atributo: "Última atualização",
            Wake: "28 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Wake: "MIT"
          },
          {
            Atributo: "Plataforma",
            Wake: "macOS, Linux (experimental), Windows (experimental)"
          },
          {
            Atributo: "Modelo de IA",
            Wake: "Nenhum; lê o histórico de outros agentes"
          },
          {
            Atributo: "Interfaces",
            Wake: "App de desktop, servidor MCP, linha de comando"
          },
          {
            Atributo: "Preço",
            Wake: "Grátis; nenhum plano pago encontrado"
          },
          {
            Atributo: "Empresa",
            Wake: "Desenvolvedor individual (iAmCorey); sem empresa citada"
          }
        ]
      },
      whatIs: {
        id: "what-is-wake",
        title: "O que o Wake faz",
        content: [
          "**O Wake reúne todas as sessões de agentes de programação do seu computador em uma lista com busca em texto completo.** O README descreve uma lista filtrável por projeto ou agente, visualização da transcrição, retomada no terminal com um clique, exportação para Markdown e limpeza de sessões grandes.",
          "Ele também mostra as notas e os arquivos de instruções que seus agentes guardam, como CLAUDE.md e AGENTS.md, as skills instaladas e estatísticas de atividade. Máquinas remotas podem ser espelhadas por SSH e rsync.",
          "O README lista cerca de trinta agentes compatíveis e informa que algumas ferramentas não são suportadas, como Windsurf e Trae (criptografados) e Amp e Warp (somente nuvem). Confira a tabela do README para o seu."
        ]
      },
      details: {
        id: "agents-mcp-and-cli",
        title: "Agentes, MCP e CLI",
        content: [
          "**O Wake pode dar a um agente de programação acesso somente leitura ao seu histórico por meio de um servidor MCP e de uma linha de comando.** Segundo o README, com o plugin do Wake as novas sessões do Claude Code ou do Codex começam sabendo onde os agentes anteriores pararam.",
          "O que um agente lê assim passa a fazer parte do contexto dele e vai para onde esse agente envia seus prompts. O Wake em si não contém modelo."
        ],
        columns: [
          "Parte",
          "Segundo a documentação"
        ],
        rows: [
          {
            Parte: "wake_search",
            "Segundo a documentação": "Busca em todas as sessões e arquivos de memória"
          },
          {
            Parte: "wake_list_sessions",
            "Segundo a documentação": "Sessões recentes por projeto, agente ou data"
          },
          {
            Parte: "wake_get_session",
            "Segundo a documentação": "Lê uma transcrição ou arquivo de memória por páginas"
          },
          {
            Parte: "wake_list_projects",
            "Segundo a documentação": "Projetos com sessões, os mais recentes primeiro"
          },
          {
            Parte: "wake_list_memories",
            "Segundo a documentação": "Arquivos de memória e instruções dos agentes"
          },
          {
            Parte: "wake-cli",
            "Segundo a documentação": "As mesmas respostas no shell, para agentes com comandos"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**O Wake não roda nenhum modelo e não precisa de GPU.**"
        ],
        items: [
          "Seus agentes continuam com os modelos que já usam, na nuvem ou locais.",
          "O que um agente lê pelo Wake entra no contexto dele e vai para onde ele envia os prompts."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**Pedidos e comandos comuns:**"
        ],
        items: [
          "**Achar uma conversa antiga:** `wake-cli search \"rate limiter\" --project \"$PWD\"`.",
          "**Ver o trabalho recente de um repositório:** `wake-cli sessions --project \"$PWD\" --limit 5`.",
          "**Ver o contexto inicial de uma sessão nova:** `wake-cli context`.",
          "**No app:** ⌘K (Ctrl+K) para buscar títulos e transcrições."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Das notas de solução de problemas do servidor MCP:**"
        ],
        items: [
          "**Erro “no Wake index”.** Abra o Wake uma vez para criar o índice.",
          "**Resultados desatualizados.** Deixe o Wake aberto ou agende `wake-cli refresh`.",
          "**O macOS se recusa a executar.** A versão não é notarizada; rode `xattr -dr com.apple.quarantine /Applications/Wake.app`.",
          "**Projeto não reconhecido.** Informe o caminho absoluto do repositório ou o nome."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**O desenvolvedor afirma que o Wake abre os dados dos agentes somente para leitura, nunca lê arquivos de credenciais e não faz requisições de rede em segundo plano.**"
        ],
        items: [
          "O README cita como uso de rede apenas uma verificação manual de atualizações e SSH ou rsync para os hosts que você adicionar.",
          "A documentação do MCP diz que o servidor não faz requisições de rede e não grava nada no índice.",
          "O desenvolvedor afirma que o Wake nunca grava nos arquivos de outras ferramentas; sessões excluídas vão para a Lixeira.",
          "Hosts remotos: segundo o README, só os dados de sessão são copiados, nunca credenciais.",
          "As transcrições podem conter segredos ou código privado que você colou em um agente, e o Wake os torna pesquisáveis; trate o índice como esses arquivos de histórico.",
          "O build do macOS tem assinatura ad hoc e os de Linux e Windows são experimentais, então espere arestas nessas plataformas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wake e as alternativas",
        content: [
          "Estas opções cobrem parte do mesmo terreno."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Wake",
            "Escolha se": "Você quer buscar, ler e retomar localmente o histórico de vários agentes de programação",
            "Preço": "Grátis, código aberto"
          },
          {
            Ferramenta: "[Orca](/pt/power-local-llm/orca-review)",
            "Escolha se": "Você quer executar vários agentes de programação CLI em paralelo em git worktrees",
            "Preço": "Grátis, código aberto"
          },
          {
            Ferramenta: "[Letta](/pt/power-local-llm/letta-review)",
            "Escolha se": "Você quer agentes com memória de longo prazo integrada",
            "Preço": "Código aberto; planos pagos na nuvem"
          },
          {
            Ferramenta: "[Cognee](/pt/power-local-llm/cognee-review)",
            "Escolha se": "Você quer uma camada de memória com grafo de conhecimento para seus agentes",
            "Preço": "Grátis, código aberto"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Wake é gratuito?",
            a: "Sim. O repositório tem licença MIT e nem o site nem o README mostram plano pago."
          },
          {
            q: "Quais agentes o Wake suporta?",
            a: "O README lista cerca de trinta, incluindo Claude Code, Codex CLI, Cursor, OpenCode, Gemini CLI, Kiro e Copilot CLI, e nomeia as ferramentas que não consegue ler."
          },
          {
            q: "O Wake envia meu histórico para algum lugar?",
            a: "Segundo o desenvolvedor, ele não faz requisições de rede em segundo plano e não tem conta. Hosts remotos usam SSH e rsync apenas se você os adicionar."
          },
          {
            q: "Preciso do Wake para usar o servidor MCP?",
            a: "O wake-mcp vem com o app e, segundo a documentação, o Wake precisa ter sido executado uma vez para criar o índice."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Wake combina com desenvolvedores que trabalham com vários agentes de programação e querem um único lugar local para buscar e retomar suas sessões.",
          "Tenha em mente que é principalmente o projeto de uma pessoa, não contém modelo de IA, as versões de Linux e Windows são experimentais e a do macOS tem assinatura ad hoc."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/iAmCorey/Wake) — README, licença e opções de instalação.",
          "[Site do Wake](https://wake.cool/) — visão geral do produto e downloads.",
          "[Documentação do MCP](https://wake.cool/docs/mcp/) — ferramentas, configuração e escopo.",
          "[Documentação da linha de comando](https://wake.cool/docs/cli/) — referência do wake-cli.",
          "[Registro de alterações](https://wake.cool/changelog/) — histórico de versões.",
          "[Release 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8) — versão, data e arquivos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Orca](/pt/power-local-llm/orca-review) — um app de desktop que executa vários agentes de programação em paralelo.",
          "[Análise do Letta](/pt/power-local-llm/letta-review) — agentes com memória de longo prazo.",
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
    heroImage: "/images/wake-review-hero-ar.webp",
    title: "مراجعة Wake: الجلسة الجديدة تبدأ من حيث توقفت",
    seoTitle: "مراجعة Wake: استئناف جلسات Claude Code وCodex",
    intro: "Wake تطبيق مكتبي مجاني ومفتوح المصدر يجمع سجلات الجلسات التي يحتفظ بها وكلاء البرمجة على جهازك في قائمة قابلة للبحث. لا يحتوي على أي نموذج ذكاء اصطناعي خاص به. تغطي هذه المراجعة التثبيت وخادم MCP وسطر الأوامر، وما يقوله المطوّر عن الخصوصية، وما يمكن مقارنته به.",
    metaDescription: "مع Wake تبدأ جلسات Claude Code وCodex الجديدة من حيث توقف وكلاؤك، مع بحث محلي في كل الجلسات. مجاني بترخيص MIT. الإعداد والحلول.",
    twitterDescription: "مراجعة Wake: تطبيق مجاني مفتوح المصدر يبحث في جلسات وكلاء البرمجة ويمنح الجلسات الجديدة سجل المشروع.",
    audience: "مطورون يستخدمون عدة وكلاء برمجة ويريدون البحث في الجلسات القديمة أو استئنافها في الطرفية أو تمكين وكيل من قراءتها عبر MCP.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة wake",
    targetKeywords: [
      "مراجعة wake",
      "جلسات وكلاء البرمجة wake",
      "البحث في سجل claude code",
      "مدير جلسات الوكلاء",
      "خادم wake mcp"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يقول المطوّر إنه مع إضافة Wake تبدأ كل جلسة جديدة في Claude Code أو Codex وهي تعرف أين توقف وكلاؤك في المشروع.** Wake تطبيق سطح مكتب مجاني ومحلي يقرأ ملفات الجلسات التي يكتبها وكلاؤك ويجعلها قابلة للبحث، ولا يشغّل أي نموذج ذكاء اصطناعي.",
    quickAnswerTop: {
      ar: {
        question: "هل يشغّل Wake نموذج ذكاء اصطناعي؟",
        answer: "لا. يقرأ Wake سجلات وكلاء مثل Claude Code وCodex ويمكنه تمريرها إلى جلسات جديدة عبر إضافته، أما النماذج فتعمل داخل هؤلاء الوكلاء.",
        bullets: [
          "رخصة MIT ومجاني، بلا حساب.",
          "إصدارات لأنظمة macOS وLinux وWindows، والتركيز على macOS.",
          "يمكنه تمرير السجل إلى وكيل عبر خادم MCP أو سطر الأوامر."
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
        label: "الحصول على Wake",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Wake",
        anchor: "setup"
      },
      {
        label: "العتاد والمتطلبات",
        anchor: "requirements"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل",
        anchor: "what-is-wake"
      },
      {
        label: "الوكلاء وMCP وسطر الأوامر",
        anchor: "agents-mcp-and-cli"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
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
            text: "Wake تطبيق مكتبي مفتوح المصدر يفهرس سجلات جلسات نحو ثلاثين وكيل برمجة على جهازك، لتبحث فيها وتستأنفها في الطرفية."
          },
          {
            type: "plain-terms",
            text: "هو أداة بحث وسجل حول وكلائك، وليس نموذج ذكاء اصطناعي ولا وكيلًا."
          }
        ],
        items: [
          "يقرأ ملفات سجل الوكلاء للقراءة فقط؛ ويذكر README وكلاء منهم Claude Code وCodex وCursor وOpenCode وGemini CLI.",
          "خادم wake-mcp وسطر الأوامر wake-cli يتيحان لوكيل البحث في جلساتك السابقة وقراءتها.",
          "يذكر المطوّر أنه لا يوجد حساب ولا قياس عن بُعد ولا حركة شبكة في الخلفية؛ انظر الخصوصية والحدود.",
          "صدر الإصدار 0.11.8 في 28 ديسمبر 2026 بحسب إصدار GitHub.",
          "التركيز على macOS؛ ويصف README إصداري Linux وWindows بأنهما تجريبيان."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق Wake عمليًا. تستند هذه المراجعة إلى الموقع والتوثيق ومستودع GitHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Wake",
        content: [
          "**نزّل ملف zip الخاص بنظامك من صفحة Releases على GitHub، وفكّ ضغطه، ثم انقل Wake إلى مجلد التطبيقات.** يذكر README أن إصدار macOS موقّع توقيعًا مؤقتًا (ad hoc)، لذا يتطلب أول تشغيل النقر بزر الفأرة الأيمن ثم «فتح»."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[wake.cool](https://wake.cool/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[iAmCorey/Wake](https://github.com/iAmCorey/Wake)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Wake 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[wake.cool/docs/mcp](https://wake.cool/docs/mcp/)"
          },
          {
            "البند": "سجل التغييرات",
            "الرابط": "[wake.cool/changelog](https://wake.cool/changelog/)"
          }
        ],
        note: "يضم الإصدار 0.11.8 ملف zip لنظام macOS وملفات tar.gz وDEB للينكس لمعماريتي x86_64 وarm64 وملف zip لنظام Windows؛ ويقول README إن Linux وWindows تجريبيان. أما ملف wake-cli التنفيذي فيُنزَّل منفصلًا لكل منصة."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Wake",
        content: [
          "**ثبّت التطبيق وافتحه مرة ثم اربط وكيلك.**"
        ],
        numberedItems: [
          "نزّل ملف zip لنظام macOS من wake.cool أو أحدث إصدار على GitHub (لـ Linux ‏`.deb` أو tar.gz، ولـ Windows ملف zip).",
          "انقل Wake إلى التطبيقات وافتحه أول مرة بالنقر الأيمن ثم «فتح».",
          "دعه يبني الفهرس، فمجلدات الوكلاء تُقرأ فقط.",
          "لـ Claude Code نفّذ `claude plugin marketplace add iAmCorey/Wake --sparse .claude-plugin plugins/wake && claude plugin install wake@wake` ثم ابدأ جلسة جديدة.",
          "أو أضف خادم MCP وحده: `claude mcp add --scope user wake -- \"/Applications/Wake.app/Contents/MacOS/wake-mcp\"`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "العتاد والمتطلبات",
        content: [
          "**المنصة الأساسية macOS 14 أو أحدث.**"
        ],
        items: [
          "macOS 14 أو أحدث، ملف ثنائي موحّد لـ Apple silicon وIntel.",
          "إصدارا Linux ‏(`.deb` أو tar.gz لـ x86_64 وarm64) وWindows تجريبيان.",
          "تحتاج الإضافة إلى Wake 0.9 أو أحدث بعد فتحه مرة على الأقل.",
          "تحتاج الأجهزة البعيدة إلى SSH دون أسئلة و`rsync` على الطرفين."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Wake"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Wake: "0.11.8"
          },
          {
            "البند": "آخر تحديث",
            Wake: "28 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            Wake: "MIT"
          },
          {
            "البند": "المنصة",
            Wake: "macOS وLinux (تجريبي) وWindows (تجريبي)"
          },
          {
            "البند": "نموذج الذكاء الاصطناعي",
            Wake: "لا يوجد؛ يقرأ سجل وكلاء آخرين"
          },
          {
            "البند": "الواجهات",
            Wake: "تطبيق مكتبي وخادم MCP وسطر أوامر"
          },
          {
            "البند": "السعر",
            Wake: "مجاني؛ لم تُعثر على خطة مدفوعة"
          },
          {
            "البند": "الشركة",
            Wake: "مطوّر فرد (iAmCorey)؛ لا تُذكر شركة"
          }
        ]
      },
      whatIs: {
        id: "what-is-wake",
        title: "ماذا يفعل Wake",
        content: [
          "**يجمع Wake كل جلسات وكلاء البرمجة على جهازك في قائمة واحدة مع بحث نصي كامل.** يصف README قائمة قابلة للتصفية بحسب المشروع أو الوكيل، وعرضًا للمحادثة، واستئنافًا بنقرة واحدة في الطرفية، وتصديرًا إلى Markdown، وتنظيف الجلسات الكبيرة.",
          "ويعرض أيضًا الملاحظات وملفات التعليمات التي يحتفظ بها وكلاؤك مثل CLAUDE.md وAGENTS.md، والمهارات المثبّتة وإحصاءات النشاط. ويمكن عكس الأجهزة البعيدة عبر SSH وrsync.",
          "يسرد README نحو ثلاثين وكيلًا مدعومًا ويذكر أن بعض الأدوات غير مدعومة، مثل Windsurf وTrae (مشفّرتان) وAmp وWarp (سحابيتان فقط). راجع جدول README لوكيلك."
        ]
      },
      details: {
        id: "agents-mcp-and-cli",
        title: "الوكلاء وMCP وسطر الأوامر",
        content: [
          "**يمكن لـ Wake منح وكيل البرمجة وصولًا للقراءة فقط إلى سجلك عبر خادم MCP وسطر أوامر.** بحسب README، مع إضافة Wake تبدأ جلسات Claude Code أو Codex الجديدة وهي تعرف أين توقف الوكلاء السابقون.",
          "ما يقرأه الوكيل بهذه الطريقة يصبح جزءًا من سياقه ويذهب إلى حيث يرسل ذلك الوكيل مطالباته. أما Wake نفسه فلا يتضمن أي نموذج."
        ],
        columns: [
          "الجزء",
          "بحسب التوثيق"
        ],
        rows: [
          {
            "الجزء": "wake_search",
            "بحسب التوثيق": "يبحث في كل الجلسات وملفات الذاكرة"
          },
          {
            "الجزء": "wake_list_sessions",
            "بحسب التوثيق": "الجلسات الأخيرة بحسب المشروع أو الوكيل أو الوقت"
          },
          {
            "الجزء": "wake_get_session",
            "بحسب التوثيق": "يقرأ محادثة أو ملف ذاكرة صفحة صفحة"
          },
          {
            "الجزء": "wake_list_projects",
            "بحسب التوثيق": "المشاريع التي فيها جلسات، الأحدث أولًا"
          },
          {
            "الجزء": "wake_list_memories",
            "بحسب التوثيق": "ملفات ذاكرة الوكلاء وتعليماتهم"
          },
          {
            "الجزء": "wake-cli",
            "بحسب التوثيق": "الإجابات نفسها في الطرفية للوكلاء الذين ينفذون أوامر"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**لا يشغّل Wake أي نموذج ولا يحتاج إلى بطاقة رسوميات.**"
        ],
        items: [
          "يواصل وكلاؤك استخدام نماذجهم سحابيةً كانت أو محلية.",
          "ما يقرؤه الوكيل عبر Wake يدخل سياقه ويذهب حيث يرسل أوامره."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**طلبات وأوامر شائعة:**"
        ],
        items: [
          "**العثور على نقاش سابق:** `wake-cli search \"rate limiter\" --project \"$PWD\"`.",
          "**عرض العمل الأخير في المستودع:** `wake-cli sessions --project \"$PWD\" --limit 5`.",
          "**معاينة سياق بداية جلسة جديدة:** `wake-cli context`.",
          "**داخل التطبيق:** اضغط ⌘K ‏(Ctrl+K) للبحث في العناوين والنصوص."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**من ملاحظات استكشاف أخطاء خادم MCP:**"
        ],
        items: [
          "**خطأ «no Wake index».** شغّل Wake مرة ليبني الفهرس.",
          "**نتائج قديمة.** أبقِ Wake مفتوحًا أو جدول `wake-cli refresh`.",
          "**يرفض macOS تشغيله.** الإصدار غير موثّق لدى Apple، فنفّذ `xattr -dr com.apple.quarantine /Applications/Wake.app`.",
          "**لا يُعثر على المشروع.** مرّر المسار المطلق للمستودع أو اسمه."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**يقول المطوّر إن Wake يفتح بيانات الوكلاء للقراءة فقط، ولا يقرأ ملفات بيانات الاعتماد أبدًا، ولا يجري طلبات شبكة في الخلفية.**"
        ],
        items: [
          "لا يذكر README من استخدام الشبكة سوى فحص يدوي للتحديثات، وSSH أو rsync إلى مضيفين تضيفهم أنت.",
          "يقول توثيق MCP إن الخادم لا يجري أي طلبات شبكة ولا يكتب شيئًا في الفهرس.",
          "يذكر المطوّر أن Wake لا يكتب أبدًا في ملفات أدوات أخرى؛ والجلسات المحذوفة تذهب إلى سلة المهملات.",
          "المضيفون البعيدون: بحسب README تُنسخ بيانات الجلسات فقط، وليس بيانات الاعتماد.",
          "قد تحتوي سجلات الجلسات على أسرار أو شيفرة خاصة لصقتها في وكيل، ويجعلها Wake قابلة للبحث؛ تعامل مع الفهرس كما تتعامل مع ملفات السجل هذه.",
          "إصدار macOS موقّع توقيعًا مؤقتًا، وإصدارا Linux وWindows تجريبيان، فتوقّع بعض الخشونة هناك."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wake مقارنة بالبدائل",
        content: [
          "تغطي هذه الأدوات جزءًا من المجال نفسه."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Wake",
            "اخترها إذا": "تريد البحث في سجل عدة وكلاء برمجة وقراءته واستئنافه محليًا",
            "السعر": "مجاني، مفتوح المصدر"
          },
          {
            "الأداة": "[Orca](/ar/power-local-llm/orca-review)",
            "اخترها إذا": "تريد تشغيل عدة وكلاء برمجة CLI بالتوازي في git worktrees",
            "السعر": "مجاني، مفتوح المصدر"
          },
          {
            "الأداة": "[Letta](/ar/power-local-llm/letta-review)",
            "اخترها إذا": "تريد وكلاء بذاكرة طويلة المدى مدمجة",
            "السعر": "مفتوح المصدر؛ خطط سحابية مدفوعة"
          },
          {
            "الأداة": "[Cognee](/ar/power-local-llm/cognee-review)",
            "اخترها إذا": "تريد طبقة ذاكرة بمخطط معرفة لوكلائك",
            "السعر": "مجاني، مفتوح المصدر"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Wake مجاني؟",
            a: "نعم. المستودع بترخيص MIT، ولا تظهر خطة مدفوعة في الموقع ولا في README."
          },
          {
            q: "ما الوكلاء الذين يدعمهم Wake؟",
            a: "يسرد README نحو ثلاثين، منها Claude Code وCodex CLI وCursor وOpenCode وGemini CLI وKiro وCopilot CLI، ويسمّي الأدوات التي لا يستطيع قراءتها."
          },
          {
            q: "هل يرفع Wake سجلي إلى أي مكان؟",
            a: "بحسب المطوّر لا يجري طلبات شبكة في الخلفية ولا يحتاج حسابًا. ولا تستخدم المضيفات البعيدة SSH وrsync إلا إذا أضفتها."
          },
          {
            q: "هل أحتاج Wake لاستخدام خادم MCP؟",
            a: "يأتي wake-mcp مع التطبيق، وبحسب التوثيق يجب تشغيل Wake مرة واحدة لبناء الفهرس."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Wake المطورين الذين يعملون مع عدة وكلاء برمجة ويريدون مكانًا محليًا واحدًا للبحث في جلساتهم واستئنافها.",
          "تذكّر أنه مشروع شخص واحد في الأساس، ولا يحتوي نموذج ذكاء اصطناعي، وإصدارا Linux وWindows تجريبيان، وإصدار macOS موقّع توقيعًا مؤقتًا."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/iAmCorey/Wake) — README والترخيص وخيارات التثبيت.",
          "[موقع Wake](https://wake.cool/) — نظرة عامة على المنتج والتنزيلات.",
          "[توثيق MCP](https://wake.cool/docs/mcp/) — الأدوات والإعداد والنطاق.",
          "[توثيق سطر الأوامر](https://wake.cool/docs/cli/) — مرجع wake-cli.",
          "[سجل التغييرات](https://wake.cool/changelog/) — تاريخ الإصدارات.",
          "[الإصدار 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8) — الإصدار والتاريخ والملفات."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Orca](/ar/power-local-llm/orca-review) — تطبيق مكتبي يشغّل عدة وكلاء برمجة بالتوازي.",
          "[مراجعة Letta](/ar/power-local-llm/letta-review) — وكلاء بذاكرة طويلة المدى.",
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
    heroImage: "/images/wake-review-hero-ko.webp",
    title: "Wake 리뷰: 새 세션이 이전 작업을 이어받습니다",
    seoTitle: "Wake 리뷰: Claude Code·Codex 세션 이어가기",
    intro: "Wake는 코딩 에이전트가 컴퓨터에 남기는 세션 기록을 검색 가능한 목록 하나로 모아 주는 무료 오픈소스 데스크톱 앱입니다. 자체 AI 모델은 없습니다. 이 리뷰는 설치, MCP 서버와 명령줄, 개발자가 밝히는 개인정보 처리, 비교 대상을 다룹니다.",
    metaDescription: "Wake를 쓰면 새 Claude Code와 Codex 세션이 에이전트가 멈춘 지점을 알고 시작합니다. 모든 세션을 로컬에서 검색하는 무료 MIT 앱입니다.",
    twitterDescription: "Wake 리뷰: 코딩 에이전트 세션을 검색하고 새 Claude Code나 Codex 세션에 프로젝트 기록을 넘겨주는 무료 오픈소스 앱.",
    audience: "여러 코딩 에이전트를 쓰면서 예전 세션을 검색하고, 터미널에서 재개하거나, MCP로 에이전트가 읽게 하고 싶은 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "wake 리뷰",
    targetKeywords: [
      "wake 리뷰",
      "wake 코딩 에이전트 세션",
      "claude code 기록 검색",
      "에이전트 세션 관리",
      "wake mcp 서버"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**개발자에 따르면 Wake 플러그인을 쓰면 모든 새 Claude Code나 Codex 세션이 프로젝트에서 에이전트가 어디까지 했는지 알고 시작합니다.** Wake는 에이전트가 이미 쓰는 세션 파일을 읽어 검색할 수 있게 하는 무료 로컬 데스크톱 앱이며, 자체 AI 모델은 실행하지 않습니다.",
    quickAnswerTop: {
      ko: {
        question: "Wake는 AI 모델을 실행하나요?",
        answer: "아니요. Wake는 Claude Code, Codex 같은 에이전트의 기록 파일을 읽고 플러그인으로 새 세션에 전달합니다. 모델은 해당 에이전트에서 사용됩니다.",
        bullets: [
          "MIT 라이선스, 무료, 계정 불필요.",
          "macOS, Linux, Windows용 빌드가 있으며 중심은 macOS.",
          "MCP 서버나 명령줄로 에이전트에 기록을 넘길 수 있음."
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
        label: "Wake 받기",
        anchor: "get-it"
      },
      {
        label: "Wake 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어와 요구 사항",
        anchor: "requirements"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-wake"
      },
      {
        label: "에이전트, MCP, CLI",
        anchor: "agents-mcp-and-cli"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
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
            text: "Wake는 컴퓨터에 있는 약 서른 가지 코딩 에이전트의 세션 기록을 색인해 검색하고 터미널에서 재개할 수 있게 하는 오픈소스 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "에이전트 주변의 검색·기록 도구이며, AI 모델도 에이전트도 아닙니다."
          }
        ],
        items: [
          "에이전트 기록 파일은 읽기 전용으로 읽으며, README에는 Claude Code, Codex, Cursor, OpenCode, Gemini CLI 등이 나옵니다.",
          "wake-mcp 서버와 wake-cli 명령줄로 에이전트가 과거 세션을 검색하고 읽을 수 있습니다.",
          "개발자는 계정, 텔레메트리, 백그라운드 네트워크 통신이 없다고 밝힙니다. 자세한 내용은 \"개인정보와 한계\"를 참고하십시오.",
          "GitHub 릴리스에 따르면 0.11.8 버전은 2026년 12월 28일에 공개되었습니다.",
          "중심은 macOS이며, README는 Linux와 Windows 빌드를 실험적이라고 표시합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Wake를 직접 사용해 검증하지 않았습니다. 이 리뷰는 웹사이트, 문서, GitHub 저장소를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Wake 받기",
        content: [
          "**GitHub Releases 페이지에서 사용 중인 OS용 zip을 내려받아 압축을 풀고 Wake를 응용 프로그램 폴더로 옮깁니다.** README에 따르면 macOS 빌드는 애드혹 서명이라 처음 실행할 때 마우스 오른쪽 버튼으로 \"열기\"를 선택해야 합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[wake.cool](https://wake.cool/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[iAmCorey/Wake](https://github.com/iAmCorey/Wake)"
          },
          {
            "항목": "릴리스",
            "링크": "[Wake 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8)"
          },
          {
            "항목": "문서",
            "링크": "[wake.cool/docs/mcp](https://wake.cool/docs/mcp/)"
          },
          {
            "항목": "변경 기록",
            "링크": "[wake.cool/changelog](https://wake.cool/changelog/)"
          }
        ],
        note: "릴리스 0.11.8에는 macOS zip, x86_64와 arm64용 Linux tar.gz 및 DEB 파일, Windows zip이 있으며, README는 Linux와 Windows를 실험적이라고 합니다. wake-cli 바이너리는 플랫폼별로 따로 내려받습니다."
      },
      setup: {
        id: "setup",
        title: "Wake 설정 방법",
        content: [
          "**앱을 설치해 한 번 열고 에이전트를 연결합니다.**"
        ],
        numberedItems: [
          "wake.cool이나 최신 GitHub 릴리스에서 macOS zip을 받습니다(Linux는 `.deb` 또는 tar.gz, Windows는 zip).",
          "Wake를 응용 프로그램으로 옮기고 처음에는 오른쪽 클릭 후 “열기”를 선택합니다.",
          "색인이 만들어지길 기다립니다. 에이전트 폴더는 읽기만 합니다.",
          "Claude Code는 `claude plugin marketplace add iAmCorey/Wake --sparse .claude-plugin plugins/wake && claude plugin install wake@wake` 실행 후 새 세션을 시작합니다.",
          "또는 MCP 서버만 추가합니다: `claude mcp add --scope user wake -- \"/Applications/Wake.app/Contents/MacOS/wake-mcp\"`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "하드웨어와 요구 사항",
        content: [
          "**주 대상은 macOS 14 이상입니다.**"
        ],
        items: [
          "macOS 14 이상, Apple silicon과 Intel용 유니버설 바이너리.",
          "Linux(`.deb` 또는 tar.gz, x86_64·arm64)와 Windows 빌드는 실험 단계입니다.",
          "플러그인은 한 번 이상 연 Wake 0.9 이상이 필요합니다.",
          "원격 호스트에는 프롬프트 없는 SSH와 양쪽의 `rsync`가 필요합니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Wake"
        ],
        rows: [
          {
            "항목": "버전",
            Wake: "0.11.8"
          },
          {
            "항목": "최근 업데이트",
            Wake: "2026년 12월 28일"
          },
          {
            "항목": "라이선스",
            Wake: "MIT"
          },
          {
            "항목": "플랫폼",
            Wake: "macOS, Linux(실험적), Windows(실험적)"
          },
          {
            "항목": "AI 모델",
            Wake: "없음, 다른 에이전트의 기록을 읽음"
          },
          {
            "항목": "인터페이스",
            Wake: "데스크톱 앱, MCP 서버, 명령줄"
          },
          {
            "항목": "가격",
            Wake: "무료, 유료 플랜은 찾지 못함"
          },
          {
            "항목": "회사",
            Wake: "개인 개발자(iAmCorey), 회사 언급 없음"
          }
        ]
      },
      whatIs: {
        id: "what-is-wake",
        title: "Wake가 하는 일",
        content: [
          "**Wake는 컴퓨터에 있는 모든 코딩 에이전트 세션을 전체 텍스트 검색이 되는 목록 하나로 모읍니다.** README에는 프로젝트나 에이전트별로 거를 수 있는 목록, 대화 기록 보기, 클릭 한 번으로 터미널에서 재개, Markdown 내보내기, 큰 세션 정리가 설명되어 있습니다.",
          "CLAUDE.md, AGENTS.md처럼 에이전트가 보관하는 메모와 지침 파일, 설치된 스킬, 활동 통계도 보여 줍니다. 원격 컴퓨터는 SSH와 rsync로 미러링할 수 있습니다.",
          "README는 약 서른 개의 지원 에이전트를 나열하고, Windsurf·Trae(암호화), Amp·Warp(클라우드 전용)처럼 지원하지 않는 도구도 밝힙니다. 사용하는 에이전트는 README 표에서 확인하십시오."
        ]
      },
      details: {
        id: "agents-mcp-and-cli",
        title: "에이전트, MCP, CLI",
        content: [
          "**Wake는 MCP 서버와 명령줄을 통해 코딩 에이전트에 기록에 대한 읽기 전용 접근을 줄 수 있습니다.** README에 따르면 Wake 플러그인을 설치하면 Claude Code나 Codex의 새 세션이 이전 에이전트가 어디까지 했는지 알고 시작합니다.",
          "이렇게 에이전트가 읽은 내용은 그 에이전트의 컨텍스트가 되어 해당 에이전트가 프롬프트를 보내는 곳으로 전달됩니다. Wake 자체에는 모델이 없습니다."
        ],
        columns: [
          "구성",
          "문서 기준"
        ],
        rows: [
          {
            "구성": "wake_search",
            "문서 기준": "모든 세션과 메모리 파일 검색"
          },
          {
            "구성": "wake_list_sessions",
            "문서 기준": "프로젝트·에이전트·시간별 최근 세션"
          },
          {
            "구성": "wake_get_session",
            "문서 기준": "대화 기록이나 메모리 파일을 페이지 단위로 읽기"
          },
          {
            "구성": "wake_list_projects",
            "문서 기준": "세션이 있는 프로젝트, 최신순"
          },
          {
            "구성": "wake_list_memories",
            "문서 기준": "에이전트의 메모리·지침 파일"
          },
          {
            "구성": "wake-cli",
            "문서 기준": "셸에서 같은 결과, 명령을 실행하는 에이전트용"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**Wake 자체는 모델을 실행하지 않으며 GPU가 필요 없습니다.**"
        ],
        items: [
          "에이전트는 기존 모델(클라우드 또는 로컬)을 그대로 씁니다.",
          "에이전트가 Wake로 읽은 내용은 그 컨텍스트에 들어가 프롬프트가 가는 곳으로 전달됩니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**자주 쓰는 작업과 명령:**"
        ],
        items: [
          "**지난 논의 찾기:** `wake-cli search \"rate limiter\" --project \"$PWD\"`.",
          "**저장소의 최근 작업 보기:** `wake-cli sessions --project \"$PWD\" --limit 5`.",
          "**새 세션의 시작 컨텍스트 확인:** `wake-cli context`.",
          "**앱에서:** ⌘K(Ctrl+K)로 제목과 대화를 검색합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: [
          "**MCP 서버 문제 해결 안내 기준:**"
        ],
        items: [
          "**“no Wake index” 오류.** Wake를 한 번 실행해 색인을 만듭니다.",
          "**오래된 결과.** Wake를 켜 두거나 `wake-cli refresh`를 예약합니다.",
          "**macOS가 실행을 거부.** 공증되지 않은 빌드이므로 `xattr -dr com.apple.quarantine /Applications/Wake.app`을 실행합니다.",
          "**프로젝트가 일치하지 않음.** 저장소의 절대 경로나 이름을 전달합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**개발자에 따르면 Wake는 에이전트 데이터를 읽기 전용으로 열고, 자격 증명 파일은 읽지 않으며, 백그라운드 네트워크 요청도 하지 않습니다.**"
        ],
        items: [
          "README가 밝히는 네트워크 사용은 수동 업데이트 확인과, 사용자가 추가한 원격 호스트에 대한 SSH 또는 rsync뿐입니다.",
          "MCP 문서는 서버가 네트워크 요청을 하지 않고 인덱스에 아무것도 쓰지 않는다고 설명합니다.",
          "개발자는 Wake가 다른 도구의 파일에 쓰지 않으며 삭제한 세션은 휴지통으로 간다고 밝힙니다.",
          "원격 호스트: README에 따르면 세션 데이터만 복사하고 자격 증명은 복사하지 않습니다.",
          "세션 기록에는 에이전트에 붙여 넣은 비밀 정보나 비공개 코드가 들어 있을 수 있고 Wake는 이를 검색 가능하게 하므로, 인덱스도 그런 기록 파일과 같게 다루십시오.",
          "macOS 빌드는 애드혹 서명이고 Linux와 Windows 빌드는 실험적이어서 그 플랫폼에서는 거친 부분이 있을 수 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wake와 대안 비교",
        content: [
          "다음 도구들은 같은 영역의 일부를 다룹니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Wake",
            "이럴 때 선택": "여러 코딩 에이전트의 기록을 로컬에서 검색하고 읽고 재개하고 싶다",
            "가격": "무료, 오픈소스"
          },
          {
            "도구": "[Orca](/ko/power-local-llm/orca-review)",
            "이럴 때 선택": "여러 CLI 코딩 에이전트를 git worktree에서 병렬로 실행하고 싶다",
            "가격": "무료, 오픈소스"
          },
          {
            "도구": "[Letta](/ko/power-local-llm/letta-review)",
            "이럴 때 선택": "장기 기억이 내장된 에이전트를 원한다",
            "가격": "오픈소스, 유료 클라우드 플랜"
          },
          {
            "도구": "[Cognee](/ko/power-local-llm/cognee-review)",
            "이럴 때 선택": "직접 만든 에이전트에 지식 그래프 메모리 계층을 붙이고 싶다",
            "가격": "무료, 오픈소스"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Wake는 무료인가요?",
            a: "네. 저장소는 MIT 라이선스이며 웹사이트와 README 어디에도 유료 플랜이 보이지 않습니다."
          },
          {
            q: "Wake는 어떤 에이전트를 지원하나요?",
            a: "README에는 Claude Code, Codex CLI, Cursor, OpenCode, Gemini CLI, Kiro, Copilot CLI를 포함한 약 서른 가지가 나오고, 읽을 수 없는 도구도 명시되어 있습니다."
          },
          {
            q: "Wake가 내 기록을 업로드하나요?",
            a: "개발자에 따르면 백그라운드 네트워크 요청이 없고 계정도 필요 없습니다. 원격 호스트는 사용자가 추가할 때만 SSH와 rsync를 씁니다."
          },
          {
            q: "MCP 서버를 쓰려면 Wake가 필요한가요?",
            a: "wake-mcp는 앱과 함께 제공되며, 문서에 따르면 인덱스를 만들기 위해 Wake를 한 번 실행해야 합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Wake는 여러 코딩 에이전트를 쓰면서 세션을 로컬 한곳에서 검색하고 재개하고 싶은 개발자에게 맞습니다.",
          "참고할 점: 주로 한 사람의 프로젝트이며 AI 모델이 없고, Linux와 Windows 빌드는 실험 단계이며 macOS 빌드는 애드혹 서명입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/iAmCorey/Wake) — README, 라이선스, 설치 옵션.",
          "[Wake 웹사이트](https://wake.cool/) — 제품 개요와 다운로드.",
          "[MCP 문서](https://wake.cool/docs/mcp/) — 도구, 설정, 범위.",
          "[명령줄 문서](https://wake.cool/docs/cli/) — wake-cli 참조.",
          "[변경 기록](https://wake.cool/changelog/) — 릴리스 이력.",
          "[릴리스 0.11.8](https://github.com/iAmCorey/Wake/releases/tag/v0.11.8) — 버전, 날짜, 파일."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Orca 리뷰](/ko/power-local-llm/orca-review) — 여러 코딩 에이전트를 병렬로 실행하는 데스크톱 앱.",
          "[Letta 리뷰](/ko/power-local-llm/letta-review) — 장기 기억을 가진 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
