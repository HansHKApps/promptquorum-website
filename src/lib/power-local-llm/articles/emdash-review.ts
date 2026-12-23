// Emdash Review: open-source desktop app (repo name "Emdash Classic") that runs coding agent CLIs in parallel Git worktrees; AI angle = ships no model, detects agent CLIs that bring their own provider
// Slug: emdash-review
// Facts read 2026-12-23 from emdash.com (home, /classic, docs providers + telemetry, privacy policy, terms), the GitHub README and API (generalaction/emdash: Apache-2.0, release v1.2.22 published 2026-12-21, last commit 2026-12-23).
// Not hands-on tested; no local model was connected. Stale-project warning is OFF. HQ flag US from the privacy policy (General Action, Inc., San Francisco).
// The maker says new development moved to Emdash 2.0 (a cloud product, early access); this review covers the open-source desktop app only.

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
    "heroImage": "/images/emdash-review-hero-en.webp",
    "title": "Emdash Review: Open-Source Desktop App for Parallel Coding Agents",
    "seoTitle": "Emdash Review: Parallel Coding Agents in Git Worktrees",
    "intro": "Emdash is an open-source desktop app that runs coding agent CLIs such as Claude Code, Codex and OpenCode in parallel, each in its own Git worktree. It is not a local AI app and ships no model; the model behind each agent depends on the CLI you choose. This review covers that AI angle and what stays on your machine.",
    "metaDescription": "Emdash is an Apache-2.0 desktop app that runs coding agent CLIs in parallel git worktrees, locally or over SSH. It ships no model of its own.",
    "twitterDescription": "Emdash review: open-source desktop app that runs coding agent CLIs in parallel Git worktrees. It ships no model; each agent uses its own provider. Sources checked, not hands-on tested.",
    "audience": "Developers who use coding agent CLIs and want to know how Emdash runs them and what stays on their machine.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "emdash review",
    "targetKeywords": [
      "emdash review",
      "emdash coding agents",
      "emdash classic",
      "run coding agents in parallel",
      "emdash local model"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Emdash is an open-source desktop app that runs coding agent CLIs in parallel, each in an isolated Git worktree, on your machine or over SSH.** It has no model of its own, and the maker says new development has moved to Emdash 2.0, a cloud product, while this desktop app, called Emdash Classic, keeps getting fixes. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Emdash use a local model?",
        "answer": "Emdash's docs do not mention local models: it launches agent CLIs, and each CLI uses its own provider settings. PromptQuorum did not connect a local model.",
        "bullets": [
          "The docs list 35 supported agent CLIs, including Claude Code, Codex, OpenCode, Qwen Code and Goose.",
          "The README says the app is local-first and does not send your code or chats to Emdash servers.",
          "According to the telemetry docs, anonymous telemetry is on by default in production builds and can be switched off."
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
        "label": "Get Emdash",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Emdash Does",
        "anchor": "what-is-emdash"
      },
      {
        "label": "Agents and Model Connections",
        "anchor": "local-ai-tools"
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
            "text": "Emdash is a desktop app that lets you run several coding agents at once without mixing their changes."
          },
          {
            "type": "plain-terms",
            "text": "Each task gets its own Git worktree and branch, and you review diffs, open pull requests and check CI from the same window."
          }
        ],
        "items": [
          "Emdash runs coding agent CLIs in parallel, each in its own Git worktree and branch.",
          "The docs list 35 supported agent CLIs, and the app detects installed ones automatically.",
          "It can also work on remote machines over SSH/SFTP.",
          "The license is Apache-2.0; macOS, Windows and Linux builds are on GitHub Releases.",
          "The maker says new development moved to Emdash 2.0, a cloud product; this desktop app is Emdash Classic."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Emdash",
        "content": [
          "**Download Emdash from GitHub Releases or install it with Homebrew on macOS; Windows and Linux builds are also published.** The README lists a macOS DMG for Apple Silicon and Intel, a Windows installer, and Linux AppImage, DEB and RPM packages."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "Item": "Download",
            "Link": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "Item": "Providers docs",
            "Link": "[Supported agent CLIs](https://emdash.com/docs/providers)"
          },
          {
            "Item": "Source code",
            "Link": "[Emdash on GitHub](https://github.com/generalaction/emdash)"
          },
          {
            "Item": "Telemetry docs",
            "Link": "[Telemetry](https://emdash.com/docs/telemetry)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Emdash privacy policy](https://emdash.com/privacy)"
          },
          {
            "Item": "License",
            "Link": "[License text](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        "note": "You also need the coding agent CLIs you want to use; Emdash detects installed ones."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Emdash"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Emdash": "1.2.22"
          },
          {
            "Attribute": "Last updated",
            "Emdash": "23 December 2026"
          },
          {
            "Attribute": "License",
            "Emdash": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Emdash": "macOS, Windows and Linux desktop"
          },
          {
            "Attribute": "Hardware",
            "Emdash": "No hardware figures found in the pages read"
          },
          {
            "Attribute": "GPU",
            "Emdash": "Not used by Emdash; a local model needs its own"
          },
          {
            "Attribute": "Price",
            "Emdash": "Free (open source)"
          },
          {
            "Attribute": "Company",
            "Emdash": "General Action, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-emdash",
        "title": "What Emdash Does",
        "content": [
          "**Emdash organizes coding work as tasks, and each task keeps its Git worktree, branch, terminal, conversation and review state together.** According to its README, you can send issues from Linear, GitHub, Jira, GitLab and other trackers to an agent, review diffs, create pull requests and inspect CI checks.",
          "The README says remote projects work over SSH/SFTP with an SSH agent, a key or a password, and that credentials are stored in the OS keychain.",
          "The website calls the desktop app Emdash Classic and says it still gets fixes, while new development has moved to Emdash 2.0, which is in early access."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Agents and Model Connections",
        "content": [
          "**Emdash runs no model: it detects agent CLIs that you install, and each CLI sends requests to its own provider.** The providers page lists 35 CLIs, among them Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline and Continue.",
          "The README says agent CLIs may send code, prompts and context to their own providers, and that data handling depends on the provider you choose. For agents that support lifecycle hooks, the app adds marked entries to the agent's user config.",
          "The Emdash docs do not describe local models, and PromptQuorum did not run an agent against one. Whether a given CLI can use a local model is a question for that CLI's own documentation."
        ],
        "columns": [
          "Part",
          "What it does"
        ],
        "rows": [
          {
            "Part": "Task",
            "What it does": "One worktree, branch, terminal and chat"
          },
          {
            "Part": "Agent CLIs",
            "What it does": "Detected on your machine; 35 listed"
          },
          {
            "Part": "Issues",
            "What it does": "Linear, GitHub, Jira and others go to an agent"
          },
          {
            "Part": "Review",
            "What it does": "Diffs, pull requests and CI checks"
          },
          {
            "Part": "Remote",
            "What it does": "SSH/SFTP projects on other machines"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the README, Emdash is local-first: it keeps app state in a local SQLite database and does not send your code or chats to Emdash servers.** PromptQuorum did not inspect the code paths or the network traffic."
        ],
        "items": [
          "The telemetry docs say anonymous telemetry is on by default in production builds, goes to PostHog, and can be switched off in Settings or with TELEMETRY_ENABLED=false.",
          "Those docs say normal usage events do not include code, file contents, prompts or file paths, but error events may include exception messages and stack traces.",
          "The privacy policy names General Action, Inc. in San Francisco and says Emdash does not access, read or store your code.",
          "Each agent CLI has its own provider and privacy terms, which PromptQuorum did not review."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Emdash vs. Alternatives",
        "content": [
          "These tools wrap coding agents in a desktop workspace, but they differ in focus."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Emdash",
            "Pick it when": "You want several coding agents in parallel worktrees",
            "Price": "Free (open source)"
          },
          {
            "Tool": "[Orca](/power-local-llm/orca-review)",
            "Pick it when": "You want a similar agent workspace with phone companion apps",
            "Price": "Free (open source)"
          },
          {
            "Tool": "[T3 Code](/power-local-llm/t3-code-review)",
            "Pick it when": "You want one interface for the coding agents you already use",
            "Price": "Free (open source)"
          },
          {
            "Tool": "[CC Switch](/power-local-llm/cc-switch-review)",
            "Pick it when": "You want to manage config and routing across coding tools",
            "Price": "Free (open source)"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Emdash free?",
            "a": "The desktop app is open source under Apache-2.0. The agent CLIs you connect have their own subscriptions or API costs."
          },
          {
            "q": "Which operating systems does it support?",
            "a": "macOS, Windows and Linux, according to the README."
          },
          {
            "q": "Is Emdash Classic still maintained?",
            "a": "The maker says it still gets fixes and that new development has moved to Emdash 2.0; the GitHub repository had a commit on 23 December 2026."
          },
          {
            "q": "Does Emdash need a GPU?",
            "a": "No. It runs no model; a local model would need its own hardware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Emdash suits developers who already use coding agent CLIs and want parallel, isolated worktrees with diff review in one desktop app.",
          "The reservations: it ships no model and its docs do not cover local models, telemetry is on by default (it can be switched off), the maker has moved new development to a cloud product, and PromptQuorum did not test the app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/generalaction/emdash) — README, license and releases.",
          "[Emdash Classic website](https://emdash.com/classic) — features and the move to Emdash 2.0.",
          "[Providers docs](https://emdash.com/docs/providers) — supported agent CLIs.",
          "[Telemetry docs](https://emdash.com/docs/telemetry) — what is collected and how to opt out.",
          "[Privacy policy](https://emdash.com/privacy) — company name and address.",
          "[Release v1.2.22](https://github.com/generalaction/emdash/releases/tag/v1.2.22) — version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Orca Review](/power-local-llm/orca-review) — an agent workspace with parallel worktrees.",
          "[T3 Code Review](/power-local-llm/t3-code-review) — one interface for several coding agents.",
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
    "heroImage": "/images/emdash-review-hero-de.webp",
    "title": "Emdash Test: Open-Source-Desktop-App für parallele Coding-Agenten",
    "seoTitle": "Emdash Test: Coding-Agenten parallel in Git-Worktrees",
    "intro": "Emdash ist eine Open-Source-Desktop-App, die Coding-Agenten-CLIs wie Claude Code, Codex und OpenCode parallel ausführt, jeden in einem eigenen Git-Worktree. Es ist keine App für lokale KI und liefert kein Modell mit; das Modell hinter jedem Agenten hängt von der gewählten CLI ab. Dieser Test zeigt diese KI-Seite und was auf Ihrem Rechner bleibt.",
    "metaDescription": "Emdash ist eine Apache-2.0-Desktop-App, die Coding-Agenten parallel in Git-Worktrees ausführt, lokal oder per SSH. Ein eigenes Modell liefert sie nicht.",
    "twitterDescription": "Emdash im Test: Open-Source-Desktop-App, die Coding-Agenten-CLIs parallel in Git-Worktrees ausführt. Kein eigenes Modell; jeder Agent nutzt seinen Anbieter. Quellen geprüft, nicht selbst getestet.",
    "audience": "Entwickler, die Coding-Agenten-CLIs nutzen und wissen wollen, wie Emdash sie ausführt und was auf ihrem Rechner bleibt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "emdash review",
    "targetKeywords": [
      "emdash test",
      "emdash coding agenten",
      "emdash classic",
      "coding agenten parallel ausführen",
      "emdash lokales modell"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Emdash ist eine Open-Source-Desktop-App, die Coding-Agenten-CLIs parallel ausführt, jeden in einem isolierten Git-Worktree, auf Ihrem Rechner oder per SSH.** Sie hat kein eigenes Modell, und laut Hersteller ist die Neuentwicklung zu Emdash 2.0, einem Cloud-Produkt, umgezogen, während diese Desktop-App namens Emdash Classic weiter Korrekturen erhält. Dieser Test stützt sich auf Website, Dokumentation und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Emdash ein lokales Modell nutzen?",
        "answer": "Die Emdash-Doku erwähnt keine lokalen Modelle: Die App startet Agenten-CLIs, und jede CLI nutzt ihre eigenen Anbieter-Einstellungen. PromptQuorum hat kein lokales Modell angebunden.",
        "bullets": [
          "Die Doku listet 35 unterstützte Agenten-CLIs, darunter Claude Code, Codex, OpenCode, Qwen Code und Goose.",
          "Laut README ist die App Local-first und sendet Ihren Code und Ihre Chats nicht an Emdash-Server.",
          "Laut Telemetrie-Doku ist anonyme Telemetrie in Produktionsbuilds standardmäßig an und lässt sich abschalten."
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
        "label": "Emdash holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Emdash kann",
        "anchor": "what-is-emdash"
      },
      {
        "label": "Agenten und Modellanbindung",
        "anchor": "local-ai-tools"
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
            "text": "Emdash ist eine Desktop-App, mit der Sie mehrere Coding-Agenten gleichzeitig ausführen, ohne ihre Änderungen zu vermischen."
          },
          {
            "type": "plain-terms",
            "text": "Jede Aufgabe bekommt einen eigenen Git-Worktree und Branch, und Sie prüfen Diffs, öffnen Pull Requests und kontrollieren CI im selben Fenster."
          }
        ],
        "items": [
          "Emdash führt Coding-Agenten-CLIs parallel aus, jeden in einem eigenen Git-Worktree und Branch.",
          "Die Doku listet 35 unterstützte Agenten-CLIs, und die App erkennt installierte automatisch.",
          "Sie kann auch auf entfernten Rechnern per SSH/SFTP arbeiten.",
          "Die Lizenz ist Apache-2.0; Builds für macOS, Windows und Linux liegen auf GitHub Releases.",
          "Laut Hersteller ist die Neuentwicklung zu Emdash 2.0, einem Cloud-Produkt, umgezogen; diese Desktop-App ist Emdash Classic."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Emdash holen",
        "content": [
          "**Laden Sie Emdash von GitHub Releases oder installieren Sie es unter macOS mit Homebrew; Builds für Windows und Linux gibt es ebenfalls.** Die README nennt ein macOS-DMG für Apple Silicon und Intel, einen Windows-Installer sowie Linux-Pakete als AppImage, DEB und RPM."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "Angebot": "Download",
            "Link": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "Angebot": "Doku zu Anbietern",
            "Link": "[Unterstützte Agenten-CLIs](https://emdash.com/docs/providers)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Emdash auf GitHub](https://github.com/generalaction/emdash)"
          },
          {
            "Angebot": "Doku zur Telemetrie",
            "Link": "[Telemetrie](https://emdash.com/docs/telemetry)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Emdash](https://emdash.com/privacy)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenztext](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        "note": "Sie brauchen außerdem die Coding-Agenten-CLIs, die Sie nutzen wollen; Emdash erkennt installierte."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Emdash"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Emdash": "1.2.22"
          },
          {
            "Merkmal": "Letztes Update",
            "Emdash": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Emdash": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Emdash": "Desktop für macOS, Windows und Linux"
          },
          {
            "Merkmal": "Hardware",
            "Emdash": "In den gelesenen Seiten keine Hardwareangaben gefunden"
          },
          {
            "Merkmal": "GPU",
            "Emdash": "Von Emdash nicht genutzt; ein lokales Modell braucht eigene"
          },
          {
            "Merkmal": "Preis",
            "Emdash": "Kostenlos (Open Source)"
          },
          {
            "Merkmal": "Firma",
            "Emdash": "General Action, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-emdash",
        "title": "Was Emdash kann",
        "content": [
          "**Emdash organisiert Coding-Arbeit als Aufgaben, und jede Aufgabe hält Git-Worktree, Branch, Terminal, Unterhaltung und Review-Status zusammen.** Laut README können Sie Tickets aus Linear, GitHub, Jira, GitLab und anderen Trackern an einen Agenten schicken, Diffs prüfen, Pull Requests erstellen und CI-Checks ansehen.",
          "Laut README funktionieren Remote-Projekte per SSH/SFTP mit SSH-Agent, Schlüssel oder Passwort, und die Zugangsdaten liegen im Schlüsselbund des Betriebssystems.",
          "Die Website nennt die Desktop-App Emdash Classic und sagt, sie erhalte weiter Korrekturen, während die Neuentwicklung zu Emdash 2.0 umgezogen ist, das im Early Access ist."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Agenten und Modellanbindung",
        "content": [
          "**Emdash führt kein Modell aus: Es erkennt Agenten-CLIs, die Sie installieren, und jede CLI sendet Anfragen an ihren eigenen Anbieter.** Die Seite zu den Anbietern listet 35 CLIs, darunter Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline und Continue.",
          "Laut README können Agenten-CLIs Code, Prompts und Kontext an ihre eigenen Anbieter senden, und der Umgang mit Daten hängt vom gewählten Anbieter ab. Für Agenten mit Lifecycle-Hooks fügt die App markierte Einträge in die Nutzerkonfiguration des Agenten ein.",
          "Die Emdash-Doku beschreibt keine lokalen Modelle, und PromptQuorum hat keinen Agenten mit einem solchen betrieben. Ob eine bestimmte CLI ein lokales Modell nutzen kann, steht in der Dokumentation dieser CLI."
        ],
        "columns": [
          "Teil",
          "Was er tut"
        ],
        "rows": [
          {
            "Teil": "Aufgabe",
            "Was er tut": "Ein Worktree, Branch, Terminal und Chat"
          },
          {
            "Teil": "Agenten-CLIs",
            "Was er tut": "Auf Ihrem Rechner erkannt; 35 gelistet"
          },
          {
            "Teil": "Tickets",
            "Was er tut": "Linear, GitHub, Jira u. a. gehen an einen Agenten"
          },
          {
            "Teil": "Review",
            "Was er tut": "Diffs, Pull Requests und CI-Checks"
          },
          {
            "Teil": "Remote",
            "Was er tut": "SSH/SFTP-Projekte auf anderen Rechnern"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut README ist Emdash Local-first: Es hält den App-Zustand in einer lokalen SQLite-Datenbank und sendet Ihren Code und Ihre Chats nicht an Emdash-Server.** PromptQuorum hat weder die Codepfade noch den Netzwerkverkehr geprüft."
        ],
        "items": [
          "Laut Telemetrie-Doku ist anonyme Telemetrie in Produktionsbuilds standardmäßig an, geht an PostHog und lässt sich in den Einstellungen oder mit TELEMETRY_ENABLED=false abschalten.",
          "Laut dieser Doku enthalten normale Nutzungsereignisse weder Code, Dateiinhalte, Prompts noch Dateipfade, Fehlerereignisse können aber Fehlermeldungen und Stacktraces enthalten.",
          "Die Datenschutzerklärung nennt General Action, Inc. in San Francisco und sagt, Emdash greife nicht auf Ihren Code zu, lese ihn nicht und speichere ihn nicht.",
          "Jede Agenten-CLI hat einen eigenen Anbieter und eigene Datenschutzbedingungen, die PromptQuorum nicht geprüft hat."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Emdash im Vergleich zu Alternativen",
        "content": [
          "Diese Werkzeuge packen Coding-Agenten in einen Desktop-Arbeitsplatz, setzen aber unterschiedliche Schwerpunkte."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Emdash",
            "Sinnvoll, wenn": "Sie wollen mehrere Coding-Agenten in parallelen Worktrees",
            "Preis": "Kostenlos (Open Source)"
          },
          {
            "Werkzeug": "[Orca](/de/power-local-llm/orca-review)",
            "Sinnvoll, wenn": "Sie wollen einen ähnlichen Agenten-Arbeitsplatz mit Handy-Apps",
            "Preis": "Kostenlos (Open Source)"
          },
          {
            "Werkzeug": "[T3 Code](/de/power-local-llm/t3-code-review)",
            "Sinnvoll, wenn": "Sie wollen eine Oberfläche für Ihre bisherigen Coding-Agenten",
            "Preis": "Kostenlos (Open Source)"
          },
          {
            "Werkzeug": "[CC Switch](/de/power-local-llm/cc-switch-review)",
            "Sinnvoll, wenn": "Sie wollen Konfiguration und Routing mehrerer Coding-Tools verwalten",
            "Preis": "Kostenlos (Open Source)"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Emdash kostenlos?",
            "a": "Die Desktop-App ist Open Source unter Apache-2.0. Die angebundenen Agenten-CLIs haben eigene Abonnements oder API-Kosten."
          },
          {
            "q": "Welche Betriebssysteme unterstützt es?",
            "a": "Laut README macOS, Windows und Linux."
          },
          {
            "q": "Wird Emdash Classic noch gepflegt?",
            "a": "Laut Hersteller erhält es weiter Korrekturen, und die Neuentwicklung ist zu Emdash 2.0 umgezogen; das GitHub-Repository hatte am 23. Dezember 2026 einen Commit."
          },
          {
            "q": "Braucht Emdash eine GPU?",
            "a": "Nein. Es führt kein Modell aus; ein lokales Modell bräuchte eigene Hardware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Emdash passt zu Entwicklern, die bereits Coding-Agenten-CLIs nutzen und parallele, isolierte Worktrees mit Diff-Review in einer Desktop-App wollen.",
          "Die Vorbehalte: Es liefert kein Modell und die Doku behandelt keine lokalen Modelle, die Telemetrie ist standardmäßig an (abschaltbar), der Hersteller hat die Neuentwicklung in ein Cloud-Produkt verlegt, und PromptQuorum hat die App nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/generalaction/emdash) — README, Lizenz und Releases.",
          "[Website von Emdash Classic](https://emdash.com/classic) — Funktionen und der Wechsel zu Emdash 2.0.",
          "[Doku zu Anbietern](https://emdash.com/docs/providers) — unterstützte Agenten-CLIs.",
          "[Telemetrie-Doku](https://emdash.com/docs/telemetry) — was erhoben wird und wie man abwählt.",
          "[Datenschutzerklärung](https://emdash.com/privacy) — Firmenname und Adresse.",
          "[Release v1.2.22](https://github.com/generalaction/emdash/releases/tag/v1.2.22) — Version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Orca Test](/de/power-local-llm/orca-review) — ein Agenten-Arbeitsplatz mit parallelen Worktrees.",
          "[T3 Code Test](/de/power-local-llm/t3-code-review) — eine Oberfläche für mehrere Coding-Agenten.",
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
    "heroImage": "/images/emdash-review-hero-es.webp",
    "title": "Reseña de Emdash: app de escritorio de código abierto para agentes de programación en paralelo",
    "seoTitle": "Reseña de Emdash: agentes de código en git worktrees",
    "intro": "Emdash es una app de escritorio de código abierto que ejecuta en paralelo CLIs de agentes de programación como Claude Code, Codex y OpenCode, cada uno en su propio git worktree. No es una app de IA local y no incluye ningún modelo; el modelo de cada agente depende de la CLI que elijas. Esta reseña cubre ese ángulo de IA y lo que se queda en tu equipo.",
    "metaDescription": "Emdash es una app de escritorio Apache-2.0 que ejecuta agentes de código en git worktrees paralelos, en local o por SSH. No incluye modelo propio.",
    "twitterDescription": "Reseña de Emdash: app de escritorio de código abierto que ejecuta CLIs de agentes de programación en git worktrees paralelos. Sin modelo propio; cada agente usa su proveedor. Fuentes revisadas, sin pruebas propias.",
    "audience": "Desarrolladores que usan CLIs de agentes de programación y quieren saber cómo las ejecuta Emdash y qué se queda en su equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "emdash review",
    "targetKeywords": [
      "reseña de emdash",
      "emdash agentes de programación",
      "emdash classic",
      "ejecutar agentes de programación en paralelo",
      "emdash modelo local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Emdash es una app de escritorio de código abierto que ejecuta CLIs de agentes de programación en paralelo, cada una en un git worktree aislado, en tu equipo o por SSH.** No tiene modelo propio, y el fabricante dice que el desarrollo nuevo se ha trasladado a Emdash 2.0, un producto en la nube, mientras que esta app de escritorio, llamada Emdash Classic, sigue recibiendo correcciones. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Emdash usar un modelo local?",
        "answer": "La documentación de Emdash no menciona modelos locales: la app lanza CLIs de agentes y cada CLI usa su propia configuración de proveedor. PromptQuorum no conectó ningún modelo local.",
        "bullets": [
          "La documentación lista 35 CLIs de agentes compatibles, entre ellas Claude Code, Codex, OpenCode, Qwen Code y Goose.",
          "El README dice que la app prioriza lo local y no envía tu código ni tus chats a servidores de Emdash.",
          "Según la documentación de telemetría, la telemetría anónima está activada por defecto en las compilaciones de producción y se puede desactivar."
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
        "label": "Obtener Emdash",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Emdash",
        "anchor": "what-is-emdash"
      },
      {
        "label": "Agentes y conexión con modelos",
        "anchor": "local-ai-tools"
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
            "text": "Emdash es una app de escritorio que te permite ejecutar varios agentes de programación a la vez sin mezclar sus cambios."
          },
          {
            "type": "plain-terms",
            "text": "Cada tarea tiene su propio git worktree y rama, y revisas diffs, abres pull requests y compruebas la CI desde la misma ventana."
          }
        ],
        "items": [
          "Emdash ejecuta CLIs de agentes de programación en paralelo, cada una en su propio git worktree y rama.",
          "La documentación lista 35 CLIs de agentes compatibles, y la app detecta automáticamente las instaladas.",
          "También puede trabajar en máquinas remotas por SSH/SFTP.",
          "La licencia es Apache-2.0; las compilaciones para macOS, Windows y Linux están en GitHub Releases.",
          "El fabricante dice que el desarrollo nuevo se trasladó a Emdash 2.0, un producto en la nube; esta app de escritorio es Emdash Classic."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Emdash",
        "content": [
          "**Descarga Emdash desde GitHub Releases o instálalo con Homebrew en macOS; también hay compilaciones para Windows y Linux.** El README lista un DMG de macOS para Apple Silicon e Intel, un instalador para Windows y paquetes Linux AppImage, DEB y RPM."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "Elemento": "Documentación de proveedores",
            "Enlace": "[CLIs de agentes compatibles](https://emdash.com/docs/providers)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Emdash en GitHub](https://github.com/generalaction/emdash)"
          },
          {
            "Elemento": "Documentación de telemetría",
            "Enlace": "[Telemetría](https://emdash.com/docs/telemetry)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Emdash](https://emdash.com/privacy)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Texto de la licencia](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        "note": "También necesitas las CLIs de agentes de programación que quieras usar; Emdash detecta las instaladas."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Emdash"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Emdash": "1.2.22"
          },
          {
            "Atributo": "Última actualización",
            "Emdash": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Emdash": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Emdash": "Escritorio para macOS, Windows y Linux"
          },
          {
            "Atributo": "Hardware",
            "Emdash": "No se encontraron cifras de hardware en las páginas leídas"
          },
          {
            "Atributo": "GPU",
            "Emdash": "Emdash no la usa; un modelo local necesita la suya"
          },
          {
            "Atributo": "Precio",
            "Emdash": "Gratis (código abierto)"
          },
          {
            "Atributo": "Empresa",
            "Emdash": "General Action, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-emdash",
        "title": "Qué hace Emdash",
        "content": [
          "**Emdash organiza el trabajo de programación en tareas, y cada tarea mantiene juntos su git worktree, rama, terminal, conversación y estado de revisión.** Según su README, puedes enviar issues de Linear, GitHub, Jira, GitLab y otros gestores a un agente, revisar diffs, crear pull requests y consultar comprobaciones de CI.",
          "El README dice que los proyectos remotos funcionan por SSH/SFTP con un agente SSH, una clave o una contraseña, y que las credenciales se guardan en el llavero del sistema operativo.",
          "El sitio web llama a la app de escritorio Emdash Classic y dice que sigue recibiendo correcciones, mientras que el desarrollo nuevo se ha trasladado a Emdash 2.0, que está en acceso anticipado."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Agentes y conexión con modelos",
        "content": [
          "**Emdash no ejecuta ningún modelo: detecta las CLIs de agentes que instalas, y cada CLI envía solicitudes a su propio proveedor.** La página de proveedores lista 35 CLIs, entre ellas Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline y Continue.",
          "El README dice que las CLIs de agentes pueden enviar código, prompts y contexto a sus propios proveedores, y que el tratamiento de los datos depende del proveedor que elijas. Para los agentes con hooks de ciclo de vida, la app añade entradas marcadas a la configuración de usuario del agente.",
          "La documentación de Emdash no describe modelos locales, y PromptQuorum no ejecutó un agente con uno. Si una CLI concreta puede usar un modelo local es algo que responde la documentación de esa CLI."
        ],
        "columns": [
          "Parte",
          "Qué hace"
        ],
        "rows": [
          {
            "Parte": "Tarea",
            "Qué hace": "Un worktree, rama, terminal y chat"
          },
          {
            "Parte": "CLIs de agentes",
            "Qué hace": "Detectadas en tu equipo; 35 listadas"
          },
          {
            "Parte": "Issues",
            "Qué hace": "Linear, GitHub, Jira y otros van a un agente"
          },
          {
            "Parte": "Revisión",
            "Qué hace": "Diffs, pull requests y comprobaciones de CI"
          },
          {
            "Parte": "Remoto",
            "Qué hace": "Proyectos SSH/SFTP en otras máquinas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el README, Emdash prioriza lo local: guarda el estado de la app en una base de datos SQLite local y no envía tu código ni tus chats a servidores de Emdash.** PromptQuorum no inspeccionó las rutas del código ni el tráfico de red."
        ],
        "items": [
          "La documentación de telemetría dice que la telemetría anónima está activada por defecto en las compilaciones de producción, va a PostHog y se puede desactivar en Ajustes o con TELEMETRY_ENABLED=false.",
          "Esa documentación dice que los eventos de uso normales no incluyen código, contenido de archivos, prompts ni rutas de archivos, pero los eventos de error pueden incluir mensajes de excepción y trazas de pila.",
          "La política de privacidad nombra a General Action, Inc. en San Francisco y dice que Emdash no accede a tu código, no lo lee ni lo almacena.",
          "Cada CLI de agente tiene su propio proveedor y sus propios términos de privacidad, que PromptQuorum no revisó."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Emdash frente a alternativas",
        "content": [
          "Estas herramientas envuelven agentes de programación en un espacio de trabajo de escritorio, pero se centran en cosas distintas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Emdash",
            "Elígela si": "Quieres varios agentes de programación en worktrees paralelos",
            "Precio": "Gratis (código abierto)"
          },
          {
            "Herramienta": "[Orca](/es/power-local-llm/orca-review)",
            "Elígela si": "Quieres un espacio de agentes similar con apps para el móvil",
            "Precio": "Gratis (código abierto)"
          },
          {
            "Herramienta": "[T3 Code](/es/power-local-llm/t3-code-review)",
            "Elígela si": "Quieres una sola interfaz para los agentes que ya usas",
            "Precio": "Gratis (código abierto)"
          },
          {
            "Herramienta": "[CC Switch](/es/power-local-llm/cc-switch-review)",
            "Elígela si": "Quieres gestionar configuración y enrutado de varias herramientas",
            "Precio": "Gratis (código abierto)"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es Emdash gratis?",
            "a": "La app de escritorio es de código abierto con licencia Apache-2.0. Las CLIs de agentes que conectes tienen sus propias suscripciones o costes de API."
          },
          {
            "q": "¿Qué sistemas operativos admite?",
            "a": "macOS, Windows y Linux, según el README."
          },
          {
            "q": "¿Se mantiene todavía Emdash Classic?",
            "a": "El fabricante dice que sigue recibiendo correcciones y que el desarrollo nuevo se trasladó a Emdash 2.0; el repositorio de GitHub tuvo un commit el 23 de diciembre de 2026."
          },
          {
            "q": "¿Necesita Emdash una GPU?",
            "a": "No. No ejecuta ningún modelo; un modelo local necesitaría su propio hardware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Emdash encaja con desarrolladores que ya usan CLIs de agentes de programación y quieren worktrees paralelos y aislados con revisión de diffs en una sola app de escritorio.",
          "Las reservas: no incluye modelo y su documentación no cubre modelos locales, la telemetría está activada por defecto (se puede desactivar), el fabricante trasladó el desarrollo nuevo a un producto en la nube y PromptQuorum no probó la app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/generalaction/emdash) — README, licencia y versiones.",
          "[Sitio web de Emdash Classic](https://emdash.com/classic) — funciones y el paso a Emdash 2.0.",
          "[Documentación de proveedores](https://emdash.com/docs/providers) — CLIs de agentes compatibles.",
          "[Documentación de telemetría](https://emdash.com/docs/telemetry) — qué se recopila y cómo desactivarlo.",
          "[Política de privacidad](https://emdash.com/privacy) — nombre de la empresa y dirección.",
          "[Versión v1.2.22](https://github.com/generalaction/emdash/releases/tag/v1.2.22) — versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Orca](/es/power-local-llm/orca-review) — un espacio de agentes con worktrees paralelos.",
          "[Reseña de T3 Code](/es/power-local-llm/t3-code-review) — una interfaz para varios agentes de programación.",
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
    "heroImage": "/images/emdash-review-hero-fr.webp",
    "title": "Emdash : test de l’application de bureau open source pour agents de code en parallèle",
    "seoTitle": "Emdash : test des agents de code en git worktrees",
    "intro": "Emdash est une application de bureau open source qui exécute en parallèle des CLI d’agents de code comme Claude Code, Codex et OpenCode, chacune dans son propre git worktree. Ce n’est pas une application d’IA locale et elle n’embarque aucun modèle ; le modèle derrière chaque agent dépend de la CLI choisie. Ce test traite cet angle IA et ce qui reste sur votre machine.",
    "metaDescription": "Emdash est une application Apache-2.0 qui exécute des agents de code dans des git worktrees parallèles, en local ou en SSH. Aucun modèle n’est inclus.",
    "twitterDescription": "Test d’Emdash : application de bureau open source qui exécute des CLI d’agents de code en git worktrees parallèles. Aucun modèle propre ; chaque agent utilise son fournisseur. Sources vérifiées, sans test pratique.",
    "audience": "Développeurs qui utilisent des CLI d’agents de code et veulent savoir comment Emdash les exécute et ce qui reste sur leur machine.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "emdash review",
    "targetKeywords": [
      "test d’emdash",
      "emdash agents de code",
      "emdash classic",
      "exécuter des agents de code en parallèle",
      "emdash modèle local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Emdash est une application de bureau open source qui exécute des CLI d’agents de code en parallèle, chacune dans un git worktree isolé, sur votre machine ou via SSH.** Elle n’a pas de modèle propre, et l’éditeur indique que le développement nouveau a migré vers Emdash 2.0, un produit cloud, tandis que cette application de bureau, nommée Emdash Classic, continue de recevoir des correctifs. Ce test s’appuie sur le site web, la documentation et le dépôt, pas sur des tests pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Emdash peut-il utiliser un modèle local ?",
        "answer": "La documentation d’Emdash ne mentionne pas les modèles locaux : l’application lance des CLI d’agents, et chaque CLI utilise ses propres réglages de fournisseur. PromptQuorum n’a connecté aucun modèle local.",
        "bullets": [
          "La documentation liste 35 CLI d’agents prises en charge, dont Claude Code, Codex, OpenCode, Qwen Code et Goose.",
          "Le README indique que l’application privilégie le local et n’envoie ni votre code ni vos conversations aux serveurs d’Emdash.",
          "Selon la documentation sur la télémétrie, la télémétrie anonyme est activée par défaut dans les versions de production et peut être désactivée."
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
        "label": "Obtenir Emdash",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Emdash",
        "anchor": "what-is-emdash"
      },
      {
        "label": "Agents et connexion aux modèles",
        "anchor": "local-ai-tools"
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
            "text": "Emdash est une application de bureau qui permet d’exécuter plusieurs agents de code à la fois sans mélanger leurs modifications."
          },
          {
            "type": "plain-terms",
            "text": "Chaque tâche a son propre git worktree et sa branche, et vous relisez les diffs, ouvrez des pull requests et vérifiez la CI dans la même fenêtre."
          }
        ],
        "items": [
          "Emdash exécute des CLI d’agents de code en parallèle, chacune dans son propre git worktree et sa branche.",
          "La documentation liste 35 CLI d’agents prises en charge, et l’application détecte automatiquement celles qui sont installées.",
          "Elle peut aussi travailler sur des machines distantes via SSH/SFTP.",
          "La licence est Apache-2.0 ; les versions macOS, Windows et Linux sont sur GitHub Releases.",
          "L’éditeur indique que le développement nouveau a migré vers Emdash 2.0, un produit cloud ; cette application de bureau est Emdash Classic."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Emdash",
        "content": [
          "**Téléchargez Emdash depuis GitHub Releases ou installez-le avec Homebrew sur macOS ; des versions Windows et Linux sont aussi publiées.** Le README liste un DMG macOS pour Apple Silicon et Intel, un installateur Windows et des paquets Linux AppImage, DEB et RPM."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "Élément": "Documentation des fournisseurs",
            "Lien": "[CLI d’agents prises en charge](https://emdash.com/docs/providers)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Emdash sur GitHub](https://github.com/generalaction/emdash)"
          },
          {
            "Élément": "Documentation de la télémétrie",
            "Lien": "[Télémétrie](https://emdash.com/docs/telemetry)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité d’Emdash](https://emdash.com/privacy)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Texte de la licence](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        "note": "Il vous faut aussi les CLI d’agents de code que vous voulez utiliser ; Emdash détecte celles qui sont installées."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Emdash"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Emdash": "1.2.22"
          },
          {
            "Critère": "Dernière mise à jour",
            "Emdash": "23 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Emdash": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "Emdash": "Bureau macOS, Windows et Linux"
          },
          {
            "Critère": "Matériel",
            "Emdash": "Aucun chiffre matériel dans les pages lues"
          },
          {
            "Critère": "GPU",
            "Emdash": "Inutile pour Emdash ; un modèle local a la sienne"
          },
          {
            "Critère": "Prix",
            "Emdash": "Gratuit (open source)"
          },
          {
            "Critère": "Société",
            "Emdash": "General Action, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-emdash",
        "title": "Ce que fait Emdash",
        "content": [
          "**Emdash organise le travail de codage en tâches, et chaque tâche réunit son git worktree, sa branche, son terminal, sa conversation et son état de relecture.** Selon son README, vous pouvez envoyer à un agent des tickets de Linear, GitHub, Jira, GitLab et d’autres outils, relire les diffs, créer des pull requests et consulter les contrôles de CI.",
          "Le README indique que les projets distants fonctionnent via SSH/SFTP avec un agent SSH, une clé ou un mot de passe, et que les identifiants sont stockés dans le trousseau du système.",
          "Le site web appelle l’application de bureau Emdash Classic et dit qu’elle reçoit encore des correctifs, tandis que le développement nouveau a migré vers Emdash 2.0, en accès anticipé."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Agents et connexion aux modèles",
        "content": [
          "**Emdash n’exécute aucun modèle : il détecte les CLI d’agents que vous installez, et chaque CLI envoie ses requêtes à son propre fournisseur.** La page des fournisseurs liste 35 CLI, dont Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline et Continue.",
          "Le README indique que les CLI d’agents peuvent envoyer code, prompts et contexte à leurs propres fournisseurs, et que le traitement des données dépend du fournisseur choisi. Pour les agents compatibles avec les hooks de cycle de vie, l’application ajoute des entrées marquées à la configuration utilisateur de l’agent.",
          "La documentation d’Emdash ne décrit pas de modèles locaux, et PromptQuorum n’a pas exécuté d’agent avec l’un d’eux. Savoir si une CLI donnée peut utiliser un modèle local relève de la documentation de cette CLI."
        ],
        "columns": [
          "Élément",
          "Ce qu’il fait"
        ],
        "rows": [
          {
            "Élément": "Tâche",
            "Ce qu’il fait": "Un worktree, une branche, un terminal et un chat"
          },
          {
            "Élément": "CLI d’agents",
            "Ce qu’il fait": "Détectées sur votre machine ; 35 listées"
          },
          {
            "Élément": "Tickets",
            "Ce qu’il fait": "Linear, GitHub, Jira et autres vers un agent"
          },
          {
            "Élément": "Relecture",
            "Ce qu’il fait": "Diffs, pull requests et contrôles de CI"
          },
          {
            "Élément": "Distant",
            "Ce qu’il fait": "Projets SSH/SFTP sur d’autres machines"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le README, Emdash privilégie le local : il conserve l’état de l’application dans une base SQLite locale et n’envoie ni votre code ni vos conversations aux serveurs d’Emdash.** PromptQuorum n’a inspecté ni les chemins du code ni le trafic réseau."
        ],
        "items": [
          "La documentation sur la télémétrie indique que la télémétrie anonyme est activée par défaut dans les versions de production, part vers PostHog et peut être désactivée dans les Réglages ou avec TELEMETRY_ENABLED=false.",
          "Cette documentation précise que les événements d’usage normaux n’incluent ni code, ni contenu de fichiers, ni prompts, ni chemins de fichiers, mais que les événements d’erreur peuvent contenir des messages d’exception et des traces de pile.",
          "La politique de confidentialité nomme General Action, Inc. à San Francisco et indique qu’Emdash n’accède pas à votre code, ne le lit pas et ne le stocke pas.",
          "Chaque CLI d’agent a son propre fournisseur et ses propres conditions de confidentialité, que PromptQuorum n’a pas examinées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Emdash face aux alternatives",
        "content": [
          "Ces outils enveloppent des agents de code dans un espace de travail de bureau, mais leurs priorités diffèrent."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Emdash",
            "À choisir si": "Vous voulez plusieurs agents de code en worktrees parallèles",
            "Prix": "Gratuit (open source)"
          },
          {
            "Outil": "[Orca](/fr/power-local-llm/orca-review)",
            "À choisir si": "Vous voulez un espace d’agents similaire avec applis mobiles",
            "Prix": "Gratuit (open source)"
          },
          {
            "Outil": "[T3 Code](/fr/power-local-llm/t3-code-review)",
            "À choisir si": "Vous voulez une seule interface pour vos agents de code",
            "Prix": "Gratuit (open source)"
          },
          {
            "Outil": "[CC Switch](/fr/power-local-llm/cc-switch-review)",
            "À choisir si": "Vous voulez gérer configuration et routage de plusieurs outils",
            "Prix": "Gratuit (open source)"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Emdash est-il gratuit ?",
            "a": "L’application de bureau est open source sous licence Apache-2.0. Les CLI d’agents que vous connectez ont leurs propres abonnements ou coûts d’API."
          },
          {
            "q": "Quels systèmes d’exploitation prend-il en charge ?",
            "a": "macOS, Windows et Linux, selon le README."
          },
          {
            "q": "Emdash Classic est-il encore maintenu ?",
            "a": "L’éditeur indique qu’il reçoit encore des correctifs et que le développement nouveau a migré vers Emdash 2.0 ; le dépôt GitHub a reçu un commit le 23 décembre 2026."
          },
          {
            "q": "Emdash a-t-il besoin d’un GPU ?",
            "a": "Non. Il n’exécute aucun modèle ; un modèle local aurait besoin de son propre matériel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Emdash convient aux développeurs qui utilisent déjà des CLI d’agents de code et veulent des worktrees parallèles et isolés avec relecture des diffs dans une seule application de bureau.",
          "Les réserves : aucun modèle n’est fourni et la documentation ne couvre pas les modèles locaux, la télémétrie est activée par défaut (désactivable), l’éditeur a déplacé le développement nouveau vers un produit cloud, et PromptQuorum n’a pas testé l’application."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/generalaction/emdash) — README, licence et versions.",
          "[Site d’Emdash Classic](https://emdash.com/classic) — fonctions et passage à Emdash 2.0.",
          "[Documentation des fournisseurs](https://emdash.com/docs/providers) — CLI d’agents prises en charge.",
          "[Documentation de la télémétrie](https://emdash.com/docs/telemetry) — ce qui est collecté et comment se désinscrire.",
          "[Politique de confidentialité](https://emdash.com/privacy) — nom de la société et adresse.",
          "[Version v1.2.22](https://github.com/generalaction/emdash/releases/tag/v1.2.22) — version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Orca](/fr/power-local-llm/orca-review) — un espace d’agents avec worktrees parallèles.",
          "[Test de T3 Code](/fr/power-local-llm/t3-code-review) — une interface pour plusieurs agents de code.",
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
    "heroImage": "/images/emdash-review-hero-ja.webp",
    "title": "Emdashレビュー：コーディングエージェントを並列実行するオープンソースのデスクトップアプリ",
    "seoTitle": "Emdashレビュー：並列コーディングエージェント",
    "intro": "Emdashは、Claude Code、Codex、OpenCodeなどのコーディングエージェントCLIを、それぞれ専用のGit worktreeで並列実行するオープンソースのデスクトップアプリです。ローカルAIアプリではなくモデルも同梱しておらず、各エージェントの裏にあるモデルは選んだCLIによって決まります。このレビューでは、そのAI面と、手元のマシンに残るものを整理します。",
    "metaDescription": "EmdashはコーディングエージェントをGit worktreeで並列実行するApache-2.0のデスクトップアプリです。モデルは同梱せず、各CLIが自分の提供元を使います。",
    "twitterDescription": "Emdashレビュー：コーディングエージェントCLIをGit worktreeで並列実行するオープンソースのデスクトップアプリ。モデルは同梱せず、各エージェントが自分の提供元を利用。情報源を確認済みで、実機テストはしていません。",
    "audience": "コーディングエージェントCLIを使っていて、Emdashがそれらをどう実行し、何が手元に残るのかを知りたい開発者向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "emdash review",
    "targetKeywords": [
      "emdash レビュー",
      "emdash コーディングエージェント",
      "emdash classic",
      "コーディングエージェント 並列実行",
      "emdash ローカルモデル"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Emdashは、コーディングエージェントCLIを、それぞれ独立したGit worktreeで、手元のマシンまたはSSH経由で並列実行するオープンソースのデスクトップアプリです。** 独自のモデルはなく、開発元によれば新規開発はクラウド製品のEmdash 2.0に移っており、Emdash Classicと呼ばれるこのデスクトップアプリは修正が続いています。このレビューはウェブサイト、ドキュメント、リポジトリに基づいており、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Emdashはローカルモデルを使えますか？",
        "answer": "Emdashのドキュメントにローカルモデルの記載はありません。アプリはエージェントCLIを起動し、各CLIが自分のプロバイダー設定を使います。PromptQuorumはローカルモデルを接続していません。",
        "bullets": [
          "ドキュメントは、Claude Code、Codex、OpenCode、Qwen Code、Gooseなど35のエージェントCLIを対応として挙げています。",
          "READMEによると、アプリはローカル優先で、コードやチャットをEmdashのサーバーに送りません。",
          "テレメトリーのドキュメントによると、匿名テレメトリーは本番ビルドで既定でオンで、オフにできます。"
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
        "label": "Emdashの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "Emdashでできること",
        "anchor": "what-is-emdash"
      },
      {
        "label": "エージェントとモデルの接続",
        "anchor": "local-ai-tools"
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
            "text": "Emdashは、複数のコーディングエージェントを変更が混ざらないように同時に動かせるデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "タスクごとに専用のGit worktreeとブランチが用意され、差分の確認、プルリクエストの作成、CIの確認を同じウィンドウで行えます。"
          }
        ],
        "items": [
          "Emdashはコーディングエージェントを、それぞれ専用のGit worktreeとブランチで並列実行します。",
          "ドキュメントは35のエージェントCLIを対応として挙げ、アプリはインストール済みのものを自動で検出します。",
          "SSH/SFTP経由でリモートマシン上でも作業できます。",
          "ライセンスはApache-2.0で、macOS、Windows、Linux向けのビルドがGitHub Releasesにあります。",
          "開発元によれば新規開発はクラウド製品のEmdash 2.0に移っており、このデスクトップアプリはEmdash Classicです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Emdashの入手方法",
        "content": [
          "**EmdashはGitHub Releasesからダウンロードするか、macOSではHomebrewでインストールできます。WindowsとLinux向けのビルドも公開されています。** READMEには、Apple SiliconとIntel向けのmacOS用DMG、Windows用インストーラー、Linux用のAppImage、DEB、RPMが挙げられています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "項目": "プロバイダーのドキュメント",
            "リンク": "[対応エージェントCLI](https://emdash.com/docs/providers)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのEmdash](https://github.com/generalaction/emdash)"
          },
          {
            "項目": "テレメトリーのドキュメント",
            "リンク": "[テレメトリー](https://emdash.com/docs/telemetry)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Emdashのプライバシーポリシー](https://emdash.com/privacy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス全文](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        "note": "使いたいコーディングエージェントCLIは別途必要で、Emdashはインストール済みのものを検出します。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Emdash"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Emdash": "1.2.22"
          },
          {
            "項目": "最終更新",
            "Emdash": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "Emdash": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "Emdash": "macOS・Windows・Linuxのデスクトップ"
          },
          {
            "項目": "必要環境",
            "Emdash": "読んだページにハードウェア数値の記載なし"
          },
          {
            "項目": "GPU",
            "Emdash": "Emdashは使わない。ローカルモデルには別途必要"
          },
          {
            "項目": "料金",
            "Emdash": "無料（オープンソース）"
          },
          {
            "項目": "運営会社",
            "Emdash": "General Action, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-emdash",
        "title": "Emdashでできること",
        "content": [
          "**Emdashはコーディング作業をタスクとして整理し、各タスクにGit worktree、ブランチ、ターミナル、会話、レビュー状態をまとめて持たせます。** READMEによると、Linear、GitHub、Jira、GitLabなどのトラッカーのチケットをエージェントに渡し、差分を確認し、プルリクエストを作成し、CIチェックを確認できます。",
          "READMEによると、リモートプロジェクトはSSH/SFTPで動作し、SSHエージェント、鍵、パスワードで認証でき、認証情報はOSのキーチェーンに保存されます。",
          "ウェブサイトはこのデスクトップアプリをEmdash Classicと呼び、修正は続いているものの、新規開発は早期アクセス中のEmdash 2.0に移ったと説明しています。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "エージェントとモデルの接続",
        "content": [
          "**Emdashはモデルを動かしません。インストールしたエージェントCLIを検出し、各CLIが自分のプロバイダーにリクエストを送ります。** プロバイダーのページには、Claude Code、Codex、Cursor、OpenCode、Qwen Code、Goose、Cline、Continueなど35のCLIが載っています。",
          "READMEによると、エージェントCLIはコード、プロンプト、コンテキストをそれぞれのプロバイダーに送る場合があり、データの扱いは選んだプロバイダーによって変わります。ライフサイクルフックに対応するエージェントについては、アプリがエージェントのユーザー設定に目印付きの項目を追加します。",
          "Emdashのドキュメントにローカルモデルの説明はなく、PromptQuorumもローカルモデルでエージェントを動かしていません。特定のCLIがローカルモデルを使えるかどうかは、そのCLIのドキュメントで確認してください。"
        ],
        "columns": [
          "部分",
          "役割"
        ],
        "rows": [
          {
            "部分": "タスク",
            "役割": "1つのworktree、ブランチ、ターミナル、チャット"
          },
          {
            "部分": "エージェントCLI",
            "役割": "手元で検出。35を掲載"
          },
          {
            "部分": "チケット",
            "役割": "LinearやGitHub、Jiraなどからエージェントへ"
          },
          {
            "部分": "レビュー",
            "役割": "差分、プルリクエスト、CIチェック"
          },
          {
            "部分": "リモート",
            "役割": "他のマシン上のSSH/SFTPプロジェクト"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**READMEによると、Emdashはローカル優先で、アプリの状態をローカルのSQLiteデータベースに保存し、コードやチャットをEmdashのサーバーに送りません。** PromptQuorumは、コードの経路もネットワーク通信も確認していません。"
        ],
        "items": [
          "テレメトリーのドキュメントによると、匿名テレメトリーは本番ビルドで既定でオンで、PostHogに送られ、設定またはTELEMETRY_ENABLED=falseでオフにできます。",
          "同ドキュメントによると、通常の利用イベントにはコード、ファイルの内容、プロンプト、ファイルパスは含まれませんが、エラーイベントには例外メッセージやスタックトレースが含まれることがあります。",
          "プライバシーポリシーにはサンフランシスコのGeneral Action, Inc.と記載され、Emdashはユーザーのコードにアクセスせず、読み取らず、保存しないと述べています。",
          "各エージェントCLIには独自のプロバイダーとプライバシー条件があり、PromptQuorumは確認していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Emdashと代替候補",
        "content": [
          "どのツールもコーディングエージェントをデスクトップの作業環境にまとめますが、重点は異なります。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Emdash",
            "向いている場合": "複数のコーディングエージェントを並列のworktreeで動かしたい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[Orca](/ja/power-local-llm/orca-review)",
            "向いている場合": "スマホ用アプリ付きの同様の作業環境が欲しい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[T3 Code](/ja/power-local-llm/t3-code-review)",
            "向いている場合": "普段使うコーディングエージェントを1つの画面で使いたい",
            "料金": "無料（オープンソース）"
          },
          {
            "ツール": "[CC Switch](/ja/power-local-llm/cc-switch-review)",
            "向いている場合": "複数のコーディングツールの設定とルーティングを管理したい",
            "料金": "無料（オープンソース）"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Emdashは無料ですか？",
            "a": "デスクトップアプリはApache-2.0のオープンソースです。接続するエージェントCLIには、それぞれ独自のサブスクリプションやAPI費用がかかります。"
          },
          {
            "q": "対応OSは何ですか？",
            "a": "READMEによると、macOS、Windows、Linuxです。"
          },
          {
            "q": "Emdash Classicは今も保守されていますか？",
            "a": "開発元によれば修正は続いており、新規開発はEmdash 2.0に移っています。GitHubリポジトリには2026年12月23日のコミットがありました。"
          },
          {
            "q": "EmdashにGPUは必要ですか？",
            "a": "いいえ。Emdashはモデルを動かしません。ローカルモデルには別にハードウェアが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Emdashは、すでにコーディングエージェントCLIを使っていて、並列かつ独立したworktreeと差分レビューを1つのデスクトップアプリで使いたい開発者に向いています。",
          "留意点：モデルは同梱されずドキュメントもローカルモデルを扱っておらず、テレメトリーは既定でオン（オフにできます）で、開発元は新規開発をクラウド製品に移しており、PromptQuorumはアプリを試していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/generalaction/emdash) — README、ライセンス、リリース。",
          "[Emdash Classicのサイト](https://emdash.com/classic) — 機能とEmdash 2.0への移行。",
          "[プロバイダーのドキュメント](https://emdash.com/docs/providers) — 対応エージェントCLI。",
          "[テレメトリーのドキュメント](https://emdash.com/docs/telemetry) — 収集内容とオプトアウト方法。",
          "[プライバシーポリシー](https://emdash.com/privacy) — 会社名と所在地。",
          "[リリースv1.2.22](https://github.com/generalaction/emdash/releases/tag/v1.2.22) — バージョン。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Orcaレビュー](/ja/power-local-llm/orca-review) — 並列worktreeを備えたエージェント作業環境。",
          "[T3 Codeレビュー](/ja/power-local-llm/t3-code-review) — 複数のコーディングエージェント用の1つの画面。",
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
    "heroImage": "/images/emdash-review-hero-zh.webp",
    "title": "Emdash 评测：并行运行编程智能体的开源桌面应用",
    "seoTitle": "Emdash 评测：并行运行编程智能体的桌面应用",
    "intro": "Emdash 是一款开源桌面应用，可并行运行 Claude Code、Codex、OpenCode 等编程智能体 CLI，每个都在独立的 Git worktree 中。它不是本地 AI 应用，也不自带模型；每个智能体背后的模型取决于你选择的 CLI。本评测介绍这一 AI 层面，以及哪些内容留在你的电脑上。",
    "metaDescription": "Emdash 是 Apache-2.0 的桌面应用，在并行的 Git worktree 中运行编程智能体，可本地或通过 SSH 使用。不自带模型，各 CLI 使用自己的提供商。",
    "twitterDescription": "Emdash 评测：在并行 Git worktree 中运行编程智能体 CLI 的开源桌面应用。不自带模型，各智能体使用自己的提供商。已核对来源，未做实际测试。",
    "audience": "使用编程智能体 CLI、想了解 Emdash 如何运行它们以及哪些内容留在本机的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "emdash review",
    "targetKeywords": [
      "emdash 评测",
      "emdash 编程智能体",
      "emdash classic",
      "并行运行编程智能体",
      "emdash 本地模型"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Emdash 是一款开源桌面应用，可在本机或通过 SSH 并行运行编程智能体 CLI，每个都在隔离的 Git worktree 中。** 它没有自己的模型；开发方称新的开发工作已转到云产品 Emdash 2.0，而这款名为 Emdash Classic 的桌面应用仍会收到修复。本评测基于官网、文档和代码仓库，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Emdash 能使用本地模型吗？",
        "answer": "Emdash 文档没有提到本地模型：应用启动各智能体 CLI，每个 CLI 使用自己的提供商设置。PromptQuorum 没有连接过本地模型。",
        "bullets": [
          "文档列出 35 个受支持的智能体 CLI，包括 Claude Code、Codex、OpenCode、Qwen Code 和 Goose。",
          "README 称该应用以本地优先，不会把你的代码或聊天发送到 Emdash 服务器。",
          "据遥测文档，匿名遥测在正式版构建中默认开启，可以关闭。"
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
        "label": "获取 Emdash",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Emdash 能做什么",
        "anchor": "what-is-emdash"
      },
      {
        "label": "智能体与模型连接",
        "anchor": "local-ai-tools"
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
            "text": "Emdash 是一款桌面应用，可以同时运行多个编程智能体，而不会混淆它们的改动。"
          },
          {
            "type": "plain-terms",
            "text": "每个任务都有自己的 Git worktree 和分支，你可以在同一窗口中审查差异、创建拉取请求并查看 CI。"
          }
        ],
        "items": [
          "Emdash 并行运行编程智能体 CLI，每个都有自己的 Git worktree 和分支。",
          "文档列出 35 个受支持的智能体 CLI，应用会自动检测已安装的。",
          "它还可以通过 SSH/SFTP 在远程机器上工作。",
          "许可证为 Apache-2.0；macOS、Windows 和 Linux 版本发布在 GitHub Releases。",
          "开发方称新的开发工作已转到云产品 Emdash 2.0；这款桌面应用是 Emdash Classic。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Emdash",
        "content": [
          "**可从 GitHub Releases 下载 Emdash，或在 macOS 上用 Homebrew 安装；也提供 Windows 和 Linux 版本。** README 列出了适用于 Apple Silicon 和 Intel 的 macOS DMG、Windows 安装程序，以及 Linux 的 AppImage、DEB 和 RPM 包。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "项目": "下载",
            "链接": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "项目": "提供商文档",
            "链接": "[支持的智能体 CLI](https://emdash.com/docs/providers)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Emdash](https://github.com/generalaction/emdash)"
          },
          {
            "项目": "遥测文档",
            "链接": "[遥测](https://emdash.com/docs/telemetry)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Emdash 隐私政策](https://emdash.com/privacy)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证全文](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        "note": "你还需要自行安装想用的编程智能体 CLI；Emdash 会检测已安装的。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Emdash"
        ],
        "rows": [
          {
            "项目": "版本",
            "Emdash": "1.2.22"
          },
          {
            "项目": "最后更新",
            "Emdash": "2026年12月23日"
          },
          {
            "项目": "许可证",
            "Emdash": "Apache-2.0"
          },
          {
            "项目": "平台",
            "Emdash": "macOS、Windows 和 Linux 桌面端"
          },
          {
            "项目": "硬件",
            "Emdash": "所读页面未给出硬件数据"
          },
          {
            "项目": "GPU",
            "Emdash": "Emdash 不使用；本地模型需自备"
          },
          {
            "项目": "价格",
            "Emdash": "免费（开源）"
          },
          {
            "项目": "公司",
            "Emdash": "General Action, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-emdash",
        "title": "Emdash 能做什么",
        "content": [
          "**Emdash 把编码工作组织成任务，每个任务的 Git worktree、分支、终端、对话和审查状态都放在一起。** 据其 README，你可以把 Linear、GitHub、Jira、GitLab 等跟踪器中的工单交给智能体，审查差异、创建拉取请求并查看 CI 检查。",
          "README 称远程项目通过 SSH/SFTP 工作，可使用 SSH 代理、密钥或密码认证，凭据保存在操作系统钥匙串中。",
          "官网把这款桌面应用称为 Emdash Classic，并称它仍会收到修复，而新的开发工作已转到处于抢先体验阶段的 Emdash 2.0。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "智能体与模型连接",
        "content": [
          "**Emdash 本身不运行模型：它检测你安装的智能体 CLI，每个 CLI 把请求发送给自己的提供商。** 提供商页面列出 35 个 CLI，包括 Claude Code、Codex、Cursor、OpenCode、Qwen Code、Goose、Cline 和 Continue。",
          "README 称智能体 CLI 可能把代码、提示词和上下文发送给各自的提供商，数据处理方式取决于你选择的提供商。对支持生命周期钩子的智能体，应用会向智能体的用户配置添加带标记的条目。",
          "Emdash 文档没有介绍本地模型，PromptQuorum 也没有用本地模型运行过智能体。某个 CLI 能否使用本地模型，请查阅该 CLI 自己的文档。"
        ],
        "columns": [
          "部分",
          "作用"
        ],
        "rows": [
          {
            "部分": "任务",
            "作用": "一个 worktree、分支、终端和聊天"
          },
          {
            "部分": "智能体 CLI",
            "作用": "在本机检测；列出 35 个"
          },
          {
            "部分": "工单",
            "作用": "Linear、GitHub、Jira 等交给智能体"
          },
          {
            "部分": "审查",
            "作用": "差异、拉取请求和 CI 检查"
          },
          {
            "部分": "远程",
            "作用": "其他机器上的 SSH/SFTP 项目"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据 README，Emdash 以本地优先：应用状态保存在本地 SQLite 数据库中，不会把你的代码或聊天发送到 Emdash 服务器。** PromptQuorum 没有检查代码路径或网络流量。"
        ],
        "items": [
          "遥测文档称，匿名遥测在正式版构建中默认开启，发送到 PostHog，可在设置中或用 TELEMETRY_ENABLED=false 关闭。",
          "该文档称，普通使用事件不包含代码、文件内容、提示词或文件路径，但错误事件可能包含异常信息和堆栈跟踪。",
          "隐私政策写明 General Action, Inc. 位于旧金山，并称 Emdash 不访问、不读取、不存储你的代码。",
          "每个智能体 CLI 都有自己的提供商和隐私条款，PromptQuorum 未审阅。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Emdash 与同类工具",
        "content": [
          "这些工具都把编程智能体包进桌面工作区，但侧重点不同。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Emdash",
            "适合场景": "想在并行 worktree 中运行多个编程智能体",
            "价格": "免费（开源）"
          },
          {
            "工具": "[Orca](/zh/power-local-llm/orca-review)",
            "适合场景": "想要带手机配套应用的类似智能体工作区",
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
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Emdash 免费吗？",
            "a": "这款桌面应用以 Apache-2.0 开源。你接入的智能体 CLI 有各自的订阅或 API 费用。"
          },
          {
            "q": "支持哪些操作系统？",
            "a": "据 README，支持 macOS、Windows 和 Linux。"
          },
          {
            "q": "Emdash Classic 还在维护吗？",
            "a": "开发方称它仍会收到修复，新的开发工作已转到 Emdash 2.0；GitHub 仓库在 2026 年 12 月 23 日有提交。"
          },
          {
            "q": "Emdash 需要 GPU 吗？",
            "a": "不需要。它不运行模型；本地模型需要自己的硬件。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Emdash 适合已在使用编程智能体 CLI、并希望在一个桌面应用中获得并行隔离 worktree 和差异审查的开发者。",
          "需要注意：它不自带模型，文档也未涉及本地模型；遥测默认开启（可关闭）；开发方已把新的开发工作转向云产品；PromptQuorum 没有测试该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/generalaction/emdash) — README、许可证和版本发布。",
          "[Emdash Classic 官网](https://emdash.com/classic) — 功能以及转向 Emdash 2.0。",
          "[提供商文档](https://emdash.com/docs/providers) — 受支持的智能体 CLI。",
          "[遥测文档](https://emdash.com/docs/telemetry) — 收集内容以及如何退出。",
          "[隐私政策](https://emdash.com/privacy) — 公司名称和地址。",
          "[版本 v1.2.22](https://github.com/generalaction/emdash/releases/tag/v1.2.22) — 版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Orca 评测](/zh/power-local-llm/orca-review) — 带并行 worktree 的智能体工作区。",
          "[T3 Code 评测](/zh/power-local-llm/t3-code-review) — 面向多个编程智能体的统一界面。",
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
    "heroImage": "/images/emdash-review-hero-pt.webp",
    "title": "Análise do Emdash: app de desktop de código aberto para agentes de programação em paralelo",
    "seoTitle": "Análise do Emdash: agentes de código em git worktrees",
    "intro": "O Emdash é um app de desktop de código aberto que executa em paralelo CLIs de agentes de programação como Claude Code, Codex e OpenCode, cada uma em seu próprio git worktree. Não é um app de IA local e não inclui modelo; o modelo por trás de cada agente depende da CLI que você escolher. Esta análise cobre esse lado de IA e o que fica na sua máquina.",
    "metaDescription": "O Emdash é um app de desktop Apache-2.0 que executa agentes de código em git worktrees paralelos, local ou por SSH. Não inclui modelo próprio.",
    "twitterDescription": "Análise do Emdash: app de desktop de código aberto que executa CLIs de agentes de programação em git worktrees paralelos. Sem modelo próprio; cada agente usa seu provedor. Fontes verificadas, sem testes próprios.",
    "audience": "Desenvolvedores que usam CLIs de agentes de programação e querem saber como o Emdash as executa e o que fica na máquina deles.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "emdash review",
    "targetKeywords": [
      "análise do emdash",
      "emdash agentes de programação",
      "emdash classic",
      "executar agentes de programação em paralelo",
      "emdash modelo local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Emdash é um app de desktop de código aberto que executa CLIs de agentes de programação em paralelo, cada uma em um git worktree isolado, na sua máquina ou por SSH.** Ele não tem modelo próprio, e o fabricante diz que o desenvolvimento novo passou para o Emdash 2.0, um produto na nuvem, enquanto este app de desktop, chamado Emdash Classic, continua recebendo correções. Esta análise se baseia no site, na documentação e no repositório, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Emdash pode usar um modelo local?",
        "answer": "A documentação do Emdash não menciona modelos locais: o app inicia CLIs de agentes, e cada CLI usa suas próprias configurações de provedor. O PromptQuorum não conectou nenhum modelo local.",
        "bullets": [
          "A documentação lista 35 CLIs de agentes compatíveis, incluindo Claude Code, Codex, OpenCode, Qwen Code e Goose.",
          "O README diz que o app prioriza o local e não envia seu código nem seus chats para servidores do Emdash.",
          "Segundo a documentação de telemetria, a telemetria anônima vem ativada por padrão nas versões de produção e pode ser desativada."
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
        "label": "Obter o Emdash",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Emdash faz",
        "anchor": "what-is-emdash"
      },
      {
        "label": "Agentes e conexão com modelos",
        "anchor": "local-ai-tools"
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
            "text": "O Emdash é um app de desktop que permite executar vários agentes de programação ao mesmo tempo sem misturar as alterações deles."
          },
          {
            "type": "plain-terms",
            "text": "Cada tarefa tem seu próprio git worktree e branch, e você revisa diffs, abre pull requests e confere a CI na mesma janela."
          }
        ],
        "items": [
          "O Emdash executa CLIs de agentes de programação em paralelo, cada uma em seu próprio git worktree e branch.",
          "A documentação lista 35 CLIs de agentes compatíveis, e o app detecta automaticamente as instaladas.",
          "Ele também pode trabalhar em máquinas remotas por SSH/SFTP.",
          "A licença é Apache-2.0; as versões para macOS, Windows e Linux estão no GitHub Releases.",
          "O fabricante diz que o desenvolvimento novo passou para o Emdash 2.0, um produto na nuvem; este app de desktop é o Emdash Classic."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Emdash",
        "content": [
          "**Baixe o Emdash no GitHub Releases ou instale com Homebrew no macOS; também há versões para Windows e Linux.** O README lista um DMG de macOS para Apple Silicon e Intel, um instalador para Windows e pacotes Linux AppImage, DEB e RPM."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "Item": "Download",
            "Link": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "Item": "Documentação de provedores",
            "Link": "[CLIs de agentes compatíveis](https://emdash.com/docs/providers)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Emdash no GitHub](https://github.com/generalaction/emdash)"
          },
          {
            "Item": "Documentação de telemetria",
            "Link": "[Telemetria](https://emdash.com/docs/telemetry)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Emdash](https://emdash.com/privacy)"
          },
          {
            "Item": "Licença",
            "Link": "[Texto da licença](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        "note": "Você também precisa das CLIs de agentes de programação que quiser usar; o Emdash detecta as instaladas."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Emdash"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Emdash": "1.2.22"
          },
          {
            "Atributo": "Última atualização",
            "Emdash": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Emdash": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Emdash": "Desktop para macOS, Windows e Linux"
          },
          {
            "Atributo": "Hardware",
            "Emdash": "Nenhum dado de hardware nas páginas lidas"
          },
          {
            "Atributo": "GPU",
            "Emdash": "O Emdash não usa; um modelo local precisa da sua"
          },
          {
            "Atributo": "Preço",
            "Emdash": "Grátis (código aberto)"
          },
          {
            "Atributo": "Empresa",
            "Emdash": "General Action, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-emdash",
        "title": "O que o Emdash faz",
        "content": [
          "**O Emdash organiza o trabalho de programação em tarefas, e cada tarefa mantém juntos seu git worktree, branch, terminal, conversa e estado de revisão.** Segundo o README, você pode enviar issues do Linear, GitHub, Jira, GitLab e outros gerenciadores a um agente, revisar diffs, criar pull requests e inspecionar verificações de CI.",
          "O README diz que projetos remotos funcionam por SSH/SFTP com um agente SSH, uma chave ou uma senha, e que as credenciais ficam no chaveiro do sistema operacional.",
          "O site chama o app de desktop de Emdash Classic e diz que ele ainda recebe correções, enquanto o desenvolvimento novo passou para o Emdash 2.0, que está em acesso antecipado."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Agentes e conexão com modelos",
        "content": [
          "**O Emdash não executa nenhum modelo: ele detecta as CLIs de agentes que você instala, e cada CLI envia solicitações ao seu próprio provedor.** A página de provedores lista 35 CLIs, entre elas Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline e Continue.",
          "O README diz que as CLIs de agentes podem enviar código, prompts e contexto aos seus próprios provedores, e que o tratamento dos dados depende do provedor escolhido. Para agentes com hooks de ciclo de vida, o app adiciona entradas marcadas à configuração de usuário do agente.",
          "A documentação do Emdash não descreve modelos locais, e o PromptQuorum não executou um agente com um deles. Se uma CLI específica pode usar um modelo local é algo que a documentação dessa CLI responde."
        ],
        "columns": [
          "Parte",
          "O que faz"
        ],
        "rows": [
          {
            "Parte": "Tarefa",
            "O que faz": "Um worktree, branch, terminal e chat"
          },
          {
            "Parte": "CLIs de agentes",
            "O que faz": "Detectadas na sua máquina; 35 listadas"
          },
          {
            "Parte": "Issues",
            "O que faz": "Linear, GitHub, Jira e outros vão a um agente"
          },
          {
            "Parte": "Revisão",
            "O que faz": "Diffs, pull requests e verificações de CI"
          },
          {
            "Parte": "Remoto",
            "O que faz": "Projetos SSH/SFTP em outras máquinas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o README, o Emdash prioriza o local: guarda o estado do app em um banco SQLite local e não envia seu código nem seus chats aos servidores do Emdash.** O PromptQuorum não inspecionou os caminhos do código nem o tráfego de rede."
        ],
        "items": [
          "A documentação de telemetria diz que a telemetria anônima vem ativada por padrão nas versões de produção, vai para o PostHog e pode ser desativada em Configurações ou com TELEMETRY_ENABLED=false.",
          "Essa documentação diz que eventos de uso normais não incluem código, conteúdo de arquivos, prompts nem caminhos de arquivos, mas eventos de erro podem incluir mensagens de exceção e stack traces.",
          "A política de privacidade cita a General Action, Inc. em San Francisco e diz que o Emdash não acessa, não lê nem armazena seu código.",
          "Cada CLI de agente tem seu próprio provedor e seus próprios termos de privacidade, que o PromptQuorum não revisou."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Emdash frente às alternativas",
        "content": [
          "Estas ferramentas envolvem agentes de programação em um espaço de trabalho de desktop, mas têm focos diferentes."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Emdash",
            "Escolha se": "Você quer vários agentes de programação em worktrees paralelos",
            "Preço": "Grátis (código aberto)"
          },
          {
            "Ferramenta": "[Orca](/pt/power-local-llm/orca-review)",
            "Escolha se": "Você quer um espaço de agentes parecido com apps de celular",
            "Preço": "Grátis (código aberto)"
          },
          {
            "Ferramenta": "[T3 Code](/pt/power-local-llm/t3-code-review)",
            "Escolha se": "Você quer uma só interface para os agentes que já usa",
            "Preço": "Grátis (código aberto)"
          },
          {
            "Ferramenta": "[CC Switch](/pt/power-local-llm/cc-switch-review)",
            "Escolha se": "Você quer gerenciar configuração e roteamento de várias ferramentas",
            "Preço": "Grátis (código aberto)"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Emdash é grátis?",
            "a": "O app de desktop é de código aberto sob a licença Apache-2.0. As CLIs de agentes que você conectar têm suas próprias assinaturas ou custos de API."
          },
          {
            "q": "Quais sistemas operacionais ele suporta?",
            "a": "macOS, Windows e Linux, segundo o README."
          },
          {
            "q": "O Emdash Classic ainda é mantido?",
            "a": "O fabricante diz que ele ainda recebe correções e que o desenvolvimento novo passou para o Emdash 2.0; o repositório do GitHub teve um commit em 23 de dezembro de 2026."
          },
          {
            "q": "O Emdash precisa de GPU?",
            "a": "Não. Ele não executa nenhum modelo; um modelo local precisaria do seu próprio hardware."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Emdash combina com desenvolvedores que já usam CLIs de agentes de programação e querem worktrees paralelos e isolados com revisão de diffs em um só app de desktop.",
          "As ressalvas: não inclui modelo e sua documentação não cobre modelos locais, a telemetria vem ativada por padrão (dá para desativar), o fabricante levou o desenvolvimento novo para um produto na nuvem e o PromptQuorum não testou o app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/generalaction/emdash) — README, licença e versões.",
          "[Site do Emdash Classic](https://emdash.com/classic) — recursos e a mudança para o Emdash 2.0.",
          "[Documentação de provedores](https://emdash.com/docs/providers) — CLIs de agentes compatíveis.",
          "[Documentação de telemetria](https://emdash.com/docs/telemetry) — o que é coletado e como desativar.",
          "[Política de privacidade](https://emdash.com/privacy) — nome da empresa e endereço.",
          "[Versão v1.2.22](https://github.com/generalaction/emdash/releases/tag/v1.2.22) — versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Orca](/pt/power-local-llm/orca-review) — um espaço de agentes com worktrees paralelos.",
          "[Análise do T3 Code](/pt/power-local-llm/t3-code-review) — uma interface para vários agentes de programação.",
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
    "heroImage": "/images/emdash-review-hero-ar.webp",
    "title": "مراجعة Emdash: تطبيق سطح مكتب مفتوح المصدر لتشغيل وكلاء البرمجة بالتوازي",
    "seoTitle": "مراجعة Emdash: وكلاء البرمجة في git worktrees",
    "intro": "Emdash تطبيق سطح مكتب مفتوح المصدر يشغّل واجهات سطر أوامر لوكلاء البرمجة مثل Claude Code وCodex وOpenCode بالتوازي، كلٌّ في git worktree خاص به. ليس تطبيق ذكاء اصطناعي محليًا ولا يضم نموذجًا؛ والنموذج وراء كل وكيل يعتمد على الواجهة التي تختارها. تغطي هذه المراجعة جانب الذكاء الاصطناعي وما يبقى على جهازك.",
    "metaDescription": "Emdash تطبيق سطح مكتب برخصة Apache-2.0 يشغّل وكلاء البرمجة في git worktrees متوازية، محليًا أو عبر SSH، ولا يضم نموذجًا خاصًا.",
    "twitterDescription": "مراجعة Emdash: تطبيق سطح مكتب مفتوح المصدر يشغّل واجهات وكلاء البرمجة في git worktrees متوازية. لا نموذج خاصًا به؛ وكل وكيل يستخدم مزوّده. المصادر مفحوصة دون اختبار عملي.",
    "audience": "المطورون الذين يستخدمون واجهات وكلاء البرمجة ويريدون معرفة كيف يشغّلها Emdash وما الذي يبقى على أجهزتهم.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "emdash review",
    "targetKeywords": [
      "مراجعة emdash",
      "emdash وكلاء البرمجة",
      "emdash classic",
      "تشغيل وكلاء البرمجة بالتوازي",
      "emdash نموذج محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Emdash تطبيق سطح مكتب مفتوح المصدر يشغّل واجهات وكلاء البرمجة بالتوازي، كلٌّ في git worktree معزول، على جهازك أو عبر SSH.** لا يملك نموذجًا خاصًا به، وتقول الجهة المطوِّرة إن التطوير الجديد انتقل إلى Emdash 2.0، وهو منتج سحابي، بينما يواصل هذا التطبيق المسمّى Emdash Classic تلقي الإصلاحات. تستند هذه المراجعة إلى الموقع والتوثيق والمستودع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Emdash استخدام نموذج محلي؟",
        "answer": "لا يذكر توثيق Emdash النماذج المحلية: يشغّل التطبيق واجهات الوكلاء، وكل واجهة تستخدم إعدادات مزوّدها. لم يربط PromptQuorum أي نموذج محلي.",
        "bullets": [
          "يسرد التوثيق 35 واجهة وكيل مدعومة، منها Claude Code وCodex وOpenCode وQwen Code وGoose.",
          "يقول README إن التطبيق يعطي الأولوية للعمل المحلي ولا يرسل شيفرتك أو محادثاتك إلى خوادم Emdash.",
          "وفق توثيق القياس عن بُعد، تكون القياسات المجهولة مفعّلة افتراضيًا في نسخ الإنتاج ويمكن إيقافها."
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
        "label": "الحصول على Emdash",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Emdash",
        "anchor": "what-is-emdash"
      },
      {
        "label": "الوكلاء وربط النماذج",
        "anchor": "local-ai-tools"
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
            "text": "Emdash تطبيق سطح مكتب يتيح لك تشغيل عدة وكلاء برمجة في وقت واحد دون خلط تغييراتهم."
          },
          {
            "type": "plain-terms",
            "text": "تحصل كل مهمة على git worktree وفرع خاصين بها، وتراجع الفروق وتفتح طلبات السحب وتتحقق من CI في النافذة نفسها."
          }
        ],
        "items": [
          "يشغّل Emdash واجهات وكلاء البرمجة بالتوازي، كلٌّ في git worktree وفرع خاصين.",
          "يسرد التوثيق 35 واجهة وكيل مدعومة، ويكتشف التطبيق المثبّت منها تلقائيًا.",
          "يمكنه العمل أيضًا على أجهزة بعيدة عبر SSH/SFTP.",
          "الرخصة Apache-2.0؛ ونسخ macOS وWindows وLinux متاحة على GitHub Releases.",
          "تقول الجهة المطوِّرة إن التطوير الجديد انتقل إلى Emdash 2.0، وهو منتج سحابي؛ وهذا التطبيق هو Emdash Classic."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Emdash",
        "content": [
          "**نزّل Emdash من GitHub Releases أو ثبّته بواسطة Homebrew على macOS؛ وتتوفر أيضًا نسخ لنظامي Windows وLinux.** يذكر README ملف DMG لنظام macOS لمعالجات Apple Silicon وIntel، ومثبّتًا لنظام Windows، وحزم Linux بصيغ AppImage وDEB وRPM."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "البند": "توثيق المزوّدين",
            "الرابط": "[واجهات الوكلاء المدعومة](https://emdash.com/docs/providers)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Emdash على GitHub](https://github.com/generalaction/emdash)"
          },
          {
            "البند": "توثيق القياس عن بُعد",
            "الرابط": "[القياس عن بُعد](https://emdash.com/docs/telemetry)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Emdash](https://emdash.com/privacy)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[نص الرخصة](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        "note": "تحتاج أيضًا إلى واجهات وكلاء البرمجة التي تريد استخدامها؛ ويكتشف Emdash المثبّت منها."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Emdash"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Emdash": "1.2.22"
          },
          {
            "البند": "آخر تحديث",
            "Emdash": "23 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Emdash": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "Emdash": "سطح مكتب لأنظمة macOS وWindows وLinux"
          },
          {
            "البند": "العتاد",
            "Emdash": "لا أرقام عتاد في الصفحات المقروءة"
          },
          {
            "البند": "GPU",
            "Emdash": "لا يستخدمها Emdash؛ والنموذج المحلي يحتاج إلى معالجه"
          },
          {
            "البند": "السعر",
            "Emdash": "مجاني (مفتوح المصدر)"
          },
          {
            "البند": "الشركة",
            "Emdash": "General Action, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-emdash",
        "title": "ماذا يفعل Emdash",
        "content": [
          "**ينظّم Emdash عمل البرمجة في مهام، وتحتفظ كل مهمة بـ git worktree والفرع والطرفية والمحادثة وحالة المراجعة معًا.** وفق README، يمكنك إرسال تذاكر من Linear وGitHub وJira وGitLab وغيرها إلى وكيل، ومراجعة الفروق وإنشاء طلبات السحب وفحص نتائج CI.",
          "يقول README إن المشاريع البعيدة تعمل عبر SSH/SFTP بوكيل SSH أو مفتاح أو كلمة مرور، وإن بيانات الاعتماد تُخزَّن في سلسلة مفاتيح نظام التشغيل.",
          "يسمّي الموقع تطبيق سطح المكتب Emdash Classic ويقول إنه ما زال يتلقى الإصلاحات، بينما انتقل التطوير الجديد إلى Emdash 2.0 الموجود في مرحلة الوصول المبكر."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "الوكلاء وربط النماذج",
        "content": [
          "**لا يشغّل Emdash أي نموذج: يكتشف واجهات الوكلاء التي تثبّتها، وترسل كل واجهة طلباتها إلى مزوّدها الخاص.** تسرد صفحة المزوّدين 35 واجهة، منها Claude Code وCodex وCursor وOpenCode وQwen Code وGoose وCline وContinue.",
          "يقول README إن واجهات الوكلاء قد ترسل الشيفرة والموجّهات والسياق إلى مزوّديها، وإن معالجة البيانات تعتمد على المزوّد الذي تختاره. وللوكلاء الذين يدعمون خطافات دورة الحياة، يضيف التطبيق مدخلات موسومة إلى إعدادات المستخدم الخاصة بالوكيل.",
          "لا يصف توثيق Emdash النماذج المحلية، ولم يشغّل PromptQuorum وكيلًا مع نموذج منها. وإمكانية استخدام واجهة معيّنة لنموذج محلي يجيب عنها توثيق تلك الواجهة."
        ],
        "columns": [
          "الجزء",
          "ماذا يفعل"
        ],
        "rows": [
          {
            "الجزء": "المهمة",
            "ماذا يفعل": "worktree وفرع وطرفية ومحادثة واحدة"
          },
          {
            "الجزء": "واجهات الوكلاء",
            "ماذا يفعل": "تُكتشف على جهازك؛ 35 مدرجة"
          },
          {
            "الجزء": "التذاكر",
            "ماذا يفعل": "من Linear وGitHub وJira وغيرها إلى وكيل"
          },
          {
            "الجزء": "المراجعة",
            "ماذا يفعل": "الفروق وطلبات السحب وفحوص CI"
          },
          {
            "الجزء": "عن بُعد",
            "ماذا يفعل": "مشاريع SSH/SFTP على أجهزة أخرى"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**وفق README، يعطي Emdash الأولوية للعمل المحلي: يحفظ حالة التطبيق في قاعدة SQLite محلية ولا يرسل شيفرتك أو محادثاتك إلى خوادم Emdash.** لم يفحص PromptQuorum مسارات الشيفرة ولا حركة الشبكة."
        ],
        "items": [
          "يقول توثيق القياس عن بُعد إن القياسات المجهولة مفعّلة افتراضيًا في نسخ الإنتاج، وتُرسل إلى PostHog، ويمكن إيقافها من الإعدادات أو بالمتغير TELEMETRY_ENABLED=false.",
          "يقول التوثيق نفسه إن أحداث الاستخدام العادية لا تتضمن شيفرة أو محتوى ملفات أو موجّهات أو مسارات ملفات، لكن أحداث الأخطاء قد تتضمن رسائل الاستثناء وتتبّع المكدّس.",
          "تذكر سياسة الخصوصية شركة General Action, Inc. في سان فرانسيسكو وتقول إن Emdash لا يصل إلى شيفرتك ولا يقرؤها ولا يخزّنها.",
          "لكل واجهة وكيل مزوّدها وشروط خصوصيتها الخاصة، ولم يراجعها PromptQuorum."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Emdash مقابل البدائل",
        "content": [
          "تضع هذه الأدوات وكلاء البرمجة في مساحة عمل على سطح المكتب، لكن تركيزها يختلف."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Emdash",
            "اخترها إذا": "تريد عدة وكلاء برمجة في worktrees متوازية",
            "السعر": "مجاني (مفتوح المصدر)"
          },
          {
            "الأداة": "[Orca](/ar/power-local-llm/orca-review)",
            "اخترها إذا": "تريد مساحة وكلاء مشابهة مع تطبيقات للهاتف",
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
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Emdash مجاني؟",
            "a": "تطبيق سطح المكتب مفتوح المصدر برخصة Apache-2.0. أما واجهات الوكلاء التي تربطها فلها اشتراكاتها أو تكاليف API الخاصة بها."
          },
          {
            "q": "ما أنظمة التشغيل المدعومة؟",
            "a": "وفق README: macOS وWindows وLinux."
          },
          {
            "q": "هل ما زال Emdash Classic مُصانًا؟",
            "a": "تقول الجهة المطوِّرة إنه ما زال يتلقى الإصلاحات وإن التطوير الجديد انتقل إلى Emdash 2.0؛ وسجّل مستودع GitHub إيداعًا في 23 ديسمبر 2026."
          },
          {
            "q": "هل يحتاج Emdash إلى GPU؟",
            "a": "لا. لا يشغّل نموذجًا؛ والنموذج المحلي يحتاج إلى عتاده الخاص."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Emdash المطورين الذين يستخدمون واجهات وكلاء البرمجة أصلًا ويريدون worktrees متوازية ومعزولة مع مراجعة الفروق في تطبيق سطح مكتب واحد.",
          "التحفظات: لا يضم نموذجًا ولا يغطي توثيقه النماذج المحلية، والقياس عن بُعد مفعّل افتراضيًا (ويمكن إيقافه)، وقد نقلت الجهة المطوِّرة التطوير الجديد إلى منتج سحابي، ولم يختبر PromptQuorum التطبيق."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/generalaction/emdash) — README والرخصة والإصدارات.",
          "[موقع Emdash Classic](https://emdash.com/classic) — الميزات والانتقال إلى Emdash 2.0.",
          "[توثيق المزوّدين](https://emdash.com/docs/providers) — واجهات الوكلاء المدعومة.",
          "[توثيق القياس عن بُعد](https://emdash.com/docs/telemetry) — ما يُجمع وكيفية الإيقاف.",
          "[سياسة الخصوصية](https://emdash.com/privacy) — اسم الشركة وعنوانها.",
          "[الإصدار v1.2.22](https://github.com/generalaction/emdash/releases/tag/v1.2.22) — الإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Orca](/ar/power-local-llm/orca-review) — مساحة وكلاء بـ worktrees متوازية.",
          "[مراجعة T3 Code](/ar/power-local-llm/t3-code-review) — واجهة واحدة لعدة وكلاء برمجة.",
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
    "heroImage": "/images/emdash-review-hero-ko.webp",
    "title": "Emdash 리뷰: 코딩 에이전트를 병렬로 실행하는 오픈소스 데스크톱 앱",
    "seoTitle": "Emdash 리뷰: 병렬 코딩 에이전트 앱",
    "intro": "Emdash는 Claude Code, Codex, OpenCode 같은 코딩 에이전트 CLI를 각자 별도의 Git worktree에서 병렬로 실행하는 오픈소스 데스크톱 앱입니다. 로컬 AI 앱이 아니며 모델을 포함하지 않습니다. 각 에이전트 뒤의 모델은 선택한 CLI에 따라 달라집니다. 이 리뷰는 그 AI 측면과 내 컴퓨터에 남는 것을 다룹니다.",
    "metaDescription": "Emdash는 코딩 에이전트를 병렬 Git worktree에서 실행하는 Apache-2.0 데스크톱 앱입니다. 모델은 포함하지 않으며 각 CLI가 자체 제공업체를 사용합니다.",
    "twitterDescription": "Emdash 리뷰: 코딩 에이전트 CLI를 병렬 Git worktree에서 실행하는 오픈소스 데스크톱 앱. 모델은 포함하지 않고 각 에이전트가 자체 제공업체를 사용함. 출처를 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "코딩 에이전트 CLI를 사용하며 Emdash가 이를 어떻게 실행하는지, 무엇이 내 컴퓨터에 남는지 알고 싶은 개발자입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "emdash review",
    "targetKeywords": [
      "emdash 리뷰",
      "emdash 코딩 에이전트",
      "emdash classic",
      "코딩 에이전트 병렬 실행",
      "emdash 로컬 모델"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Emdash는 코딩 에이전트 CLI를 각자 격리된 Git worktree에서 내 컴퓨터 또는 SSH로 병렬 실행하는 오픈소스 데스크톱 앱입니다.** 자체 모델은 없으며, 개발사는 새로운 개발이 클라우드 제품인 Emdash 2.0으로 옮겨 갔고 Emdash Classic이라 불리는 이 데스크톱 앱은 계속 수정을 받는다고 밝힙니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Emdash는 로컬 모델을 쓸 수 있나요?",
        "answer": "Emdash 문서에는 로컬 모델에 대한 언급이 없습니다. 앱은 에이전트 CLI를 실행하고, 각 CLI가 자체 제공업체 설정을 사용합니다. PromptQuorum은 로컬 모델을 연결해 보지 않았습니다.",
        "bullets": [
          "문서는 Claude Code, Codex, OpenCode, Qwen Code, Goose를 포함해 35개의 에이전트 CLI를 지원 대상으로 나열합니다.",
          "README에 따르면 앱은 로컬 우선이며 코드나 채팅을 Emdash 서버로 보내지 않습니다.",
          "텔레메트리 문서에 따르면 익명 텔레메트리는 프로덕션 빌드에서 기본으로 켜져 있으며 끌 수 있습니다."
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
        "label": "Emdash 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Emdash가 하는 일",
        "anchor": "what-is-emdash"
      },
      {
        "label": "에이전트와 모델 연결",
        "anchor": "local-ai-tools"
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
            "text": "Emdash는 여러 코딩 에이전트의 변경 사항이 섞이지 않게 동시에 실행하는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "작업마다 별도의 Git worktree와 브랜치가 생기며, 같은 창에서 diff를 검토하고 풀 리퀘스트를 열고 CI를 확인합니다."
          }
        ],
        "items": [
          "Emdash는 코딩 에이전트 CLI를 각자 별도의 Git worktree와 브랜치에서 병렬로 실행합니다.",
          "문서는 35개의 에이전트 CLI를 지원 대상으로 나열하며, 앱은 설치된 CLI를 자동으로 감지합니다.",
          "SSH/SFTP로 원격 머신에서도 작업할 수 있습니다.",
          "라이선스는 Apache-2.0이며 macOS, Windows, Linux 빌드가 GitHub Releases에 있습니다.",
          "개발사는 새로운 개발이 클라우드 제품인 Emdash 2.0으로 옮겨 갔다고 밝히며, 이 데스크톱 앱은 Emdash Classic입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Emdash 받기",
        "content": [
          "**Emdash는 GitHub Releases에서 내려받거나 macOS에서는 Homebrew로 설치할 수 있으며, Windows와 Linux 빌드도 배포됩니다.** README에는 Apple Silicon과 Intel용 macOS DMG, Windows 설치 프로그램, Linux용 AppImage, DEB, RPM 패키지가 나와 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[Emdash Classic](https://emdash.com/classic)"
          },
          {
            "항목": "다운로드",
            "링크": "[GitHub Releases](https://github.com/generalaction/emdash/releases/latest)"
          },
          {
            "항목": "제공업체 문서",
            "링크": "[지원하는 에이전트 CLI](https://emdash.com/docs/providers)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Emdash](https://github.com/generalaction/emdash)"
          },
          {
            "항목": "텔레메트리 문서",
            "링크": "[텔레메트리](https://emdash.com/docs/telemetry)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Emdash 개인정보 처리방침](https://emdash.com/privacy)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스 전문](https://github.com/generalaction/emdash/blob/main/LICENSE.md)"
          }
        ],
        "note": "사용하려는 코딩 에이전트 CLI는 별도로 설치해야 하며, Emdash는 설치된 CLI를 감지합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Emdash"
        ],
        "rows": [
          {
            "항목": "버전",
            "Emdash": "1.2.22"
          },
          {
            "항목": "최근 업데이트",
            "Emdash": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "Emdash": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Emdash": "macOS, Windows, Linux 데스크톱"
          },
          {
            "항목": "사양",
            "Emdash": "읽은 페이지에 하드웨어 수치 없음"
          },
          {
            "항목": "GPU",
            "Emdash": "Emdash는 사용하지 않음, 로컬 모델은 자체 GPU 필요"
          },
          {
            "항목": "가격",
            "Emdash": "무료(오픈소스)"
          },
          {
            "항목": "회사",
            "Emdash": "General Action, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-emdash",
        "title": "Emdash가 하는 일",
        "content": [
          "**Emdash는 코딩 작업을 작업(task) 단위로 정리하며, 각 작업이 Git worktree, 브랜치, 터미널, 대화, 검토 상태를 함께 유지합니다.** README에 따르면 Linear, GitHub, Jira, GitLab 등의 이슈를 에이전트에게 넘기고, diff를 검토하고, 풀 리퀘스트를 만들고, CI 검사를 확인할 수 있습니다.",
          "README에 따르면 원격 프로젝트는 SSH/SFTP로 동작하며 SSH 에이전트, 키, 비밀번호로 인증할 수 있고 자격 증명은 OS 키체인에 저장됩니다.",
          "웹사이트는 이 데스크톱 앱을 Emdash Classic이라고 부르며 수정은 계속되지만 새로운 개발은 얼리 액세스 중인 Emdash 2.0으로 옮겨 갔다고 설명합니다."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "에이전트와 모델 연결",
        "content": [
          "**Emdash는 모델을 실행하지 않습니다. 설치한 에이전트 CLI를 감지하고, 각 CLI가 자체 제공업체로 요청을 보냅니다.** 제공업체 페이지에는 Claude Code, Codex, Cursor, OpenCode, Qwen Code, Goose, Cline, Continue 등 35개의 CLI가 나와 있습니다.",
          "README에 따르면 에이전트 CLI는 코드, 프롬프트, 컨텍스트를 각자의 제공업체로 보낼 수 있으며 데이터 처리 방식은 선택한 제공업체에 따라 달라집니다. 수명 주기 훅을 지원하는 에이전트의 경우 앱이 에이전트의 사용자 설정에 표시된 항목을 추가합니다.",
          "Emdash 문서에는 로컬 모델 설명이 없으며 PromptQuorum도 로컬 모델로 에이전트를 실행해 보지 않았습니다. 특정 CLI가 로컬 모델을 쓸 수 있는지는 해당 CLI의 문서를 확인해야 합니다."
        ],
        "columns": [
          "부분",
          "역할"
        ],
        "rows": [
          {
            "부분": "작업",
            "역할": "하나의 worktree, 브랜치, 터미널, 채팅"
          },
          {
            "부분": "에이전트 CLI",
            "역할": "내 컴퓨터에서 감지, 35개 나열"
          },
          {
            "부분": "이슈",
            "역할": "Linear, GitHub, Jira 등을 에이전트로 전달"
          },
          {
            "부분": "검토",
            "역할": "diff, 풀 리퀘스트, CI 검사"
          },
          {
            "부분": "원격",
            "역할": "다른 머신의 SSH/SFTP 프로젝트"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**README에 따르면 Emdash는 로컬 우선이며 앱 상태를 로컬 SQLite 데이터베이스에 저장하고 코드나 채팅을 Emdash 서버로 보내지 않습니다.** PromptQuorum은 코드 경로나 네트워크 트래픽을 점검하지 않았습니다."
        ],
        "items": [
          "텔레메트리 문서에 따르면 익명 텔레메트리는 프로덕션 빌드에서 기본으로 켜져 있고 PostHog로 전송되며, 설정 또는 TELEMETRY_ENABLED=false로 끌 수 있습니다.",
          "같은 문서에 따르면 일반 사용 이벤트에는 코드, 파일 내용, 프롬프트, 파일 경로가 포함되지 않지만 오류 이벤트에는 예외 메시지와 스택 트레이스가 포함될 수 있습니다.",
          "개인정보 처리방침은 샌프란시스코의 General Action, Inc.를 명시하고 Emdash가 사용자의 코드에 접근하거나 읽거나 저장하지 않는다고 밝힙니다.",
          "각 에이전트 CLI에는 자체 제공업체와 개인정보 약관이 있으며, PromptQuorum은 이를 검토하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Emdash과 대안 비교",
        "content": [
          "이 도구들은 코딩 에이전트를 데스크톱 작업 공간으로 묶지만 초점이 다릅니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Emdash",
            "이럴 때 선택": "여러 코딩 에이전트를 병렬 worktree에서 실행하고 싶을 때",
            "가격": "무료(오픈소스)"
          },
          {
            "도구": "[Orca](/ko/power-local-llm/orca-review)",
            "이럴 때 선택": "모바일 동반 앱이 있는 비슷한 에이전트 작업 공간이 필요할 때",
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
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Emdash는 무료인가요?",
            "a": "데스크톱 앱은 Apache-2.0 오픈소스입니다. 연결하는 에이전트 CLI에는 각자의 구독이나 API 비용이 있습니다."
          },
          {
            "q": "어떤 운영 체제를 지원하나요?",
            "a": "README에 따르면 macOS, Windows, Linux입니다."
          },
          {
            "q": "Emdash Classic은 아직 유지보수되나요?",
            "a": "개발사는 수정이 계속되며 새로운 개발은 Emdash 2.0으로 옮겨 갔다고 밝힙니다. GitHub 저장소에는 2026년 12월 23일 커밋이 있었습니다."
          },
          {
            "q": "Emdash에 GPU가 필요한가요?",
            "a": "아니요. Emdash는 모델을 실행하지 않으며, 로컬 모델에는 별도의 하드웨어가 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Emdash는 이미 코딩 에이전트 CLI를 쓰며 병렬로 격리된 worktree와 diff 검토를 하나의 데스크톱 앱에서 쓰고 싶은 개발자에게 적합합니다.",
          "유의할 점: 모델을 포함하지 않고 문서가 로컬 모델을 다루지 않으며, 텔레메트리가 기본으로 켜져 있고(끌 수 있음), 개발사가 새로운 개발을 클라우드 제품으로 옮겼고, PromptQuorum은 앱을 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/generalaction/emdash) — README, 라이선스, 릴리스.",
          "[Emdash Classic 웹사이트](https://emdash.com/classic) — 기능과 Emdash 2.0으로의 이동.",
          "[제공업체 문서](https://emdash.com/docs/providers) — 지원하는 에이전트 CLI.",
          "[텔레메트리 문서](https://emdash.com/docs/telemetry) — 수집 항목과 거부 방법.",
          "[개인정보 처리방침](https://emdash.com/privacy) — 회사명과 주소.",
          "[릴리스 v1.2.22](https://github.com/generalaction/emdash/releases/tag/v1.2.22) — 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Orca 리뷰](/ko/power-local-llm/orca-review) — 병렬 worktree를 갖춘 에이전트 작업 공간.",
          "[T3 Code 리뷰](/ko/power-local-llm/t3-code-review) — 여러 코딩 에이전트를 위한 하나의 화면.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
