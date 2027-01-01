// Engram Review
// Slug: engram-review
// Sources (read 2026-12-25, no hands-on testing): gentlemanprogramming.com/engram/, github.com/Gentleman-Programming/engram (README, docs/privacy.md,
// docs/code-signing-policy.md, docs/INSTALLATION.md, releases, issues). Other products are also named Engram. Fact file: docs/name-search-facts/engram.md.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://gentlemanprogramming.com/engram/",
    "nugget": {
      "angle": "one local memory for your coding agents",
      "fact": "Engram is a single Go binary with a SQLite file and MCP server that many coding agents can share, per the README.",
      "sourceUrl": "https://github.com/Gentleman-Programming/engram#readme",
      "readDate": "2027-01-01"
    },
    "title": "Engram Review: One Local Memory for Your Coding Agents",
    "seoTitle": "Engram Review: One Local Memory for Your Coding Agents",
    "intro": "Engram is a free, MIT-licensed memory tool for AI coding agents, built by Alan Buscaglia of [Gentleman Programming](https://gentlemanprogramming.com/engram/). Your agent saves decisions and fixes into a SQLite file on your computer and searches them in later sessions. Version 3.10.0 was released on 31 December 2026.",
    "metaDescription": "Engram review: one Go program and one SQLite file give Claude Code, Codex, Cursor and other agents a memory they can share. Free under MIT.",
    "twitterDescription": "Engram review: one Go program and one SQLite file give Claude Code, Codex, Cursor and other agents a memory they can share. Free under MIT.",
    "audience": "Developers who want their coding agent to remember project decisions and want to know where that data can go.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Engram review",
    "targetKeywords": [
      "Engram review",
      "engram memory for coding agents",
      "gentleman programming engram",
      "mcp memory server local",
      "persistent memory claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Engram gives your coding agents one shared memory in a SQLite file on your own computer, from a single Go program with no Node.js, Python or Docker, according to the project.** The agent you connect may send retrieved memories to its model provider, so local storage does not by itself keep them private.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes Engram worth trying?",
        "answer": "Claude Code, Codex, Cursor and other agents can share one memory that is stored on your computer by default, according to the project. What an agent sends on depends on the agent and its provider.",
        "bullets": [
          "Free under the MIT license.",
          "A single Go program; no Node.js, Python or Docker needed.",
          "Talks to agents over MCP."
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
        "label": "What Is Engram?",
        "anchor": "what-is-engram"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What It Does",
        "anchor": "key-features"
      },
      {
        "label": "How to Set Up Engram",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "Engram is a local memory server that lets AI coding agents save and search project knowledge across sessions."
          },
          {
            "type": "plain-terms",
            "text": "Your coding assistant writes notes about your project and can look them up next time."
          }
        ],
        "items": [
          "Maintenance: version 3.10.0 was released on 31 December 2026 and the main branch had commits on 1 January 2027, so no stale-project warning applies.",
          "Agents: setup commands for Claude Code, Codex, OpenCode, Gemini CLI, Cursor and others.",
          "Sharing is optional: Git Sync files or a self-hosted Engram Cloud.",
          "Install from the Gentleman-Programming/engram repository; other products share the Engram name."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Engram. This review rests on the project’s own published pages."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Your agent's provider.** The [privacy document](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md) says the agent you connect may send memories to its model provider under that provider's policy.",
          "**Update check.** On by default, at most once a day, to GitHub. If `GH_TOKEN` or `GITHUB_TOKEN` is set, Engram sends it with the request; `ENGRAM_NO_UPDATE_CHECK=1` turns the check off.",
          "**Windows signing.** The [signing policy](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md) says published Windows binaries are not Authenticode-signed yet.",
          "**Sharing features.** Git Sync, Engram Cloud, a remote `ENGRAM_URL` and the semantic conflict scan all move data off the machine when you use them.",
          "**Agent config changes.** `engram setup` writes MCP and integration settings into your agent's configuration."
        ]
      },
      "overview": {
        "id": "what-is-engram",
        "title": "What Is Engram?",
        "content": [
          "**Engram is memory, not a model: the agent decides what is worth saving, and Engram stores and searches it with SQLite full-text search.** It offers the same data through MCP tools, a command line, a local HTTP API and a terminal interface."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Releases and the source are free on GitHub.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS and Linux",
            "How to get it": "`brew install gentleman-programming/tap/engram`"
          },
          {
            "Option": "Windows",
            "How to get it": "Zip archive from [releases](https://github.com/Gentleman-Programming/engram/releases), or build with Go"
          },
          {
            "Option": "Connect an agent",
            "How to get it": "`engram setup claude-code` (or `codex`, `opencode`, `cursor` and others)"
          },
          {
            "Option": "Website",
            "How to get it": "[gentlemanprogramming.com/engram](https://gentlemanprogramming.com/engram/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram), MIT"
          },
          {
            "Option": "Privacy",
            "How to get it": "[docs/privacy.md](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)"
          }
        ],
        "note": "For production use the project recommends the latest stable release, not a release candidate."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**Features as the project describes them.**"
        ],
        "items": [
          "**Search and timeline.** An agent searches past observations, then reads the surrounding session before relying on one.",
          "**Project awareness.** Memories are scoped to the repository you work in, with an explicit option for searching all projects.",
          "**Conflict surfacing.** Related or contradicting memories are flagged for the agent to judge.",
          "**Terminal browser.** `engram tui` lets you read and search what has been stored."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Engram",
        "numberedItems": [
          "Install with `brew install gentleman-programming/tap/engram` on macOS or Linux; on Windows use the zip archive from the releases page.",
          "Run `engram version --verbose` to see which executable your shell starts.",
          "Connect your agent, for example `engram setup claude-code`, then restart the agent.",
          "Optional: set `ENGRAM_NO_UPDATE_CHECK=1` to switch off the daily update check."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "Release archives cover macOS, Linux and Windows on amd64 and arm64.",
          "No minimum memory or disk figure is published; Engram is a single program with a SQLite file."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "Engram is not a model and needs no local model: it stores and searches text with SQLite.",
          "The optional semantic conflict scan sends the compared memories to the provider behind the `claude` or `opencode` CLI you choose."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Ask your agent to search earlier decisions before it changes a module.",
          "Browse what has been stored with `engram tui`.",
          "Wrap secrets in `<private>` tags so they are stripped before saving, and check the result."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "Since 3.10.0, Claude Code and Codex no longer load memories at session start; the agent searches when a request needs it, or when you ask.",
          "Updating only the binary: the release notes say to update the agent plugins too.",
          "Assuming a running `engram serve` restarts after an upgrade; restart it yourself.",
          "Open report: on Windows, writes can fail with SQLite error 14 until a restart."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The project says Engram has no telemetry, analytics or advertising, and stores memories in `~/.engram` by default.** To delete them, remove that folder and any copies you synced or exported.",
          "Claude Code, Codex and Pi integrations start with cloud autosync on, but according to the project nothing syncs until you configure a server and token, and only enrolled projects are uploaded."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s statements."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[claude-mem](/power-local-llm/claude-mem-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "Captures sessions automatically and summarizes them with a model"
          },
          {
            "App": "[Basic Memory](/power-local-llm/basic-memory-review)",
            "Platforms": "Mac, Windows, Linux, web",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Keeps memory as Markdown files you can edit"
          },
          {
            "App": "[Captain Memo](/power-local-llm/captain-memo-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free for one machine / Apache-2.0",
            "Key difference": "Shared memory for several coding agents"
          },
          {
            "App": "[Remembra](/power-local-llm/remembra-review)",
            "Platforms": "Mac, Linux, self-hosted",
            "Price / license": "Freemium / MIT",
            "Key difference": "Hosted by default, with a self-hosting option"
          }
        ],
        "note": "Pick Engram if you want one small binary and agent-written notes; pick another if you want automatic capture or editable Markdown."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need to run a server?",
            "a": "Not for the standard setup: the project says agents connect directly over MCP stdio."
          },
          {
            "q": "Can a team share memory?",
            "a": "Yes, through Git Sync files or an optional self-hosted Engram Cloud that replicates the projects you enroll."
          },
          {
            "q": "Can I keep something out of memory?",
            "a": "The project documents `<private>` tags that are stripped before saving. Check the result yourself before relying on it for secrets."
          },
          {
            "q": "Are there known problems on Windows?",
            "a": "An open report in the tracker describes memory writes failing with SQLite error 14 until a restart."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Engram suits developers who switch between coding agents and want one local store of decisions. Treat anything saved as something your model provider may see, and on Windows expect unsigned binaries for now."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Engram website](https://gentlemanprogramming.com/engram/): overview and install.",
          "[GitHub repository](https://github.com/Gentleman-Programming/engram): README, releases and license.",
          "[Privacy document](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md): network connections and data flow.",
          "[Code signing policy](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md): Windows signing status.",
          "[Issue 1937](https://github.com/Gentleman-Programming/engram/issues/1937): Windows write errors.",
          "[Release v3.10.0](https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0)",
          "[Installation](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[claude-mem Review](/power-local-llm/claude-mem-review): automatic session memory.",
          "[Basic Memory Review](/power-local-llm/basic-memory-review): Markdown-based memory over MCP.",
          "[Captain Memo Review](/power-local-llm/captain-memo-review): shared memory for coding agents.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Engram Review: One Local Memory for Your Coding Agents",
      "description": "Engram review: one Go program and one SQLite file give Claude Code, Codex, Cursor and other agents a memory they can share. Free under MIT.",
      "url": "https://www.promptquorum.com/power-local-llm/engram-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who use AI coding agents"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Engram"
        },
        {
          "@type": "Thing",
          "name": "Agent memory"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        },
        {
          "@type": "Thing",
          "name": "Gentleman Programming"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/engram-review"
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
          "name": "Engram Review",
          "item": "https://www.promptquorum.com/power-local-llm/engram-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Engram Rezension: Ein lokales Gedächtnis für Coding-Agenten",
    "seoTitle": "Engram Rezension: Lokales Gedächtnis für Coding-Agenten",
    "intro": "Engram ist ein kostenloses Gedächtnis-Werkzeug unter MIT-Lizenz für KI-Coding-Agenten, entwickelt von Alan Buscaglia von [Gentleman Programming](https://gentlemanprogramming.com/engram/). Ihr Agent speichert Entscheidungen und Korrekturen in einer SQLite-Datei auf Ihrem Rechner und durchsucht sie in späteren Sitzungen. Version 3.10.0 erschien am 31. Dezember 2026.",
    "metaDescription": "Engram Rezension: Ein Go-Programm und eine SQLite-Datei geben Claude Code, Codex, Cursor und anderen Agenten ein gemeinsames Gedächtnis. MIT-Lizenz.",
    "twitterDescription": "Engram Rezension: Ein Go-Programm und eine SQLite-Datei geben Claude Code, Codex, Cursor und anderen Agenten ein gemeinsames Gedächtnis. MIT-Lizenz.",
    "audience": "Für Entwickler, deren Coding-Agent sich Projektentscheidungen merken soll und die wissen wollen, wohin diese Daten gelangen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Engram Test",
    "targetKeywords": [
      "Engram Test",
      "engram gedächtnis coding agenten",
      "gentleman programming engram",
      "mcp memory server lokal",
      "claude code codex dauerhaftes gedächtnis"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Engram gibt Ihren Coding-Agenten laut Projekt ein gemeinsames Gedächtnis in einer SQLite-Datei auf Ihrem Rechner, als einzelnes Go-Programm ohne Node.js, Python oder Docker.** Der angebundene Agent kann abgerufene Erinnerungen an seinen Modellanbieter senden; lokale Speicherung allein hält sie daher nicht privat.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich ein Blick auf Engram?",
        "answer": "Claude Code, Codex, Cursor und andere Agenten können laut Projekt ein Gedächtnis teilen, das standardmäßig auf Ihrem Rechner liegt. Was ein Agent weitergibt, hängt vom Agenten und seinem Anbieter ab.",
        "bullets": [
          "Kostenlos unter MIT-Lizenz.",
          "Ein einzelnes Go-Programm, ohne Node.js, Python oder Docker.",
          "Spricht mit Agenten über MCP."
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
        "label": "Was ist Engram?",
        "anchor": "what-is-engram"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Was die App kann",
        "anchor": "key-features"
      },
      {
        "label": "Engram einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "label": "Weiterführende Artikel",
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
            "text": "Engram ist ein lokaler Gedächtnisserver, mit dem KI-Coding-Agenten Projektwissen über Sitzungen hinweg speichern und suchen."
          },
          {
            "type": "plain-terms",
            "text": "Ihr Coding-Assistent macht sich Notizen zu Ihrem Projekt und kann sie beim nächsten Mal nachschlagen."
          }
        ],
        "items": [
          "Pflege: Version 3.10.0 erschien am 31. Dezember 2026, im Hauptzweig gab es am 1. Januar 2027 Commits; keine Warnung wegen Stillstands.",
          "Agenten: Einrichtungsbefehle für Claude Code, Codex, OpenCode, Gemini CLI, Cursor und weitere.",
          "Teilen ist optional: Git-Sync-Dateien oder eine selbst gehostete Engram Cloud.",
          "Installieren Sie aus dem Repository Gentleman-Programming/engram; auch andere Produkte heißen Engram."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Engram nicht selbst praktisch getestet. Diese Rezension stützt sich auf die veröffentlichten Seiten des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Anbieter Ihres Agenten.** Laut [Datenschutzdokument](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md) kann der verbundene Agent Erinnerungen nach den Regeln seines Modellanbieters an diesen senden.",
          "**Update-Prüfung.** Standardmäßig aktiv, höchstens einmal am Tag, an GitHub. Ist `GH_TOKEN` oder `GITHUB_TOKEN` gesetzt, sendet Engram das Token mit; `ENGRAM_NO_UPDATE_CHECK=1` schaltet die Prüfung ab.",
          "**Windows-Signatur.** Laut [Signaturrichtlinie](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md) sind veröffentlichte Windows-Programme noch nicht mit Authenticode signiert.",
          "**Teilfunktionen.** Git Sync, Engram Cloud, ein entferntes `ENGRAM_URL` und der semantische Konfliktscan übertragen bei Nutzung Daten vom Rechner.",
          "**Änderungen an der Agentenkonfiguration.** `engram setup` schreibt MCP- und Integrationseinstellungen in die Konfiguration Ihres Agenten."
        ]
      },
      "overview": {
        "id": "what-is-engram",
        "title": "Was ist Engram?",
        "content": [
          "**Engram ist ein Gedächtnis, kein Modell: Der Agent entscheidet, was speichernswert ist, und Engram speichert und durchsucht es mit SQLite-Volltextsuche.** Dieselben Daten stehen über MCP-Werkzeuge, Kommandozeile, eine lokale HTTP-API und eine Terminaloberfläche bereit."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Releases und Quellcode sind kostenlos auf GitHub.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "macOS und Linux",
            "Bezug": "`brew install gentleman-programming/tap/engram`"
          },
          {
            "Option": "Windows",
            "Bezug": "Zip-Archiv aus den [Releases](https://github.com/Gentleman-Programming/engram/releases) oder mit Go bauen"
          },
          {
            "Option": "Agent verbinden",
            "Bezug": "`engram setup claude-code` (oder `codex`, `opencode`, `cursor` und andere)"
          },
          {
            "Option": "Website",
            "Bezug": "[gentlemanprogramming.com/engram](https://gentlemanprogramming.com/engram/)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[github.com/Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram), MIT"
          },
          {
            "Option": "Datenschutz",
            "Bezug": "[docs/privacy.md](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)"
          }
        ],
        "note": "Für den produktiven Einsatz empfiehlt das Projekt die neueste stabile Version statt eines Release Candidate."
      },
      "features": {
        "id": "key-features",
        "title": "Was die App kann",
        "content": [
          "**Funktionen laut Projekt.**"
        ],
        "items": [
          "**Suche und Zeitleiste.** Ein Agent durchsucht frühere Einträge und liest den Sitzungskontext, bevor er sich darauf stützt.",
          "**Projektbezug.** Erinnerungen gehören zum jeweiligen Repository; eine projektübergreifende Suche muss ausdrücklich gewählt werden.",
          "**Konflikthinweise.** Verwandte oder widersprüchliche Erinnerungen werden dem Agenten zur Bewertung markiert.",
          "**Terminal-Ansicht.** Mit `engram tui` lesen und durchsuchen Sie das Gespeicherte."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Engram einrichten",
        "numberedItems": [
          "Unter macOS oder Linux mit `brew install gentleman-programming/tap/engram` installieren; unter Windows das Zip von der Release-Seite nutzen.",
          "`engram version --verbose` zeigt, welche Programmdatei Ihre Shell startet.",
          "Agenten verbinden, etwa `engram setup claude-code`, und den Agenten neu starten.",
          "Optional: `ENGRAM_NO_UPDATE_CHECK=1` schaltet die tägliche Update-Prüfung ab."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "Release-Archive gibt es für macOS, Linux und Windows auf amd64 und arm64.",
          "Mindestwerte für Speicher oder Platte sind nicht veröffentlicht; Engram ist ein einzelnes Programm mit einer SQLite-Datei."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "Engram ist kein Modell und braucht kein lokales Modell: Es speichert und durchsucht Text mit SQLite.",
          "Der optionale semantische Konflikt-Scan sendet die verglichenen Erinnerungen an den Anbieter hinter der gewählten `claude`- oder `opencode`-CLI."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Lassen Sie Ihren Agenten frühere Entscheidungen suchen, bevor er ein Modul ändert.",
          "Gespeicherte Inhalte mit `engram tui` durchsehen.",
          "Geheimnisse in `<private>`-Tags setzen, damit sie vor dem Speichern entfernt werden, und das Ergebnis prüfen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "Seit 3.10.0 laden Claude Code und Codex beim Sitzungsstart keine Erinnerungen mehr; der Agent sucht, wenn eine Anfrage es braucht oder Sie darum bitten.",
          "Nur die Programmdatei aktualisieren: Laut Release Notes auch die Agenten-Plugins aktualisieren.",
          "Annehmen, dass ein laufendes `engram serve` nach dem Update neu startet; starten Sie es selbst neu.",
          "Offener Bericht: Unter Windows können Schreibvorgänge bis zum Neustart mit SQLite-Fehler 14 scheitern."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt hat Engram weder Telemetrie noch Analyse oder Werbung und speichert standardmäßig in `~/.engram`.** Zum Löschen entfernen Sie diesen Ordner und alle synchronisierten oder exportierten Kopien.",
          "Die Integrationen für Claude Code, Codex und Pi starten mit aktivem Cloud-Autosync; laut Projekt wird aber erst synchronisiert, wenn Server und Token konfiguriert sind, und nur angemeldete Projekte werden hochgeladen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Projekts."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[claude-mem](/de/power-local-llm/claude-mem-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Apache-2.0",
            "Wichtigster Unterschied": "Zeichnet Sitzungen automatisch auf und fasst sie mit einem Modell zusammen"
          },
          {
            "App": "[Basic Memory](/de/power-local-llm/basic-memory-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wichtigster Unterschied": "Speichert das Gedächtnis als bearbeitbare Markdown-Dateien"
          },
          {
            "App": "[Captain Memo](/de/power-local-llm/captain-memo-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Für einen Rechner kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Gemeinsames Gedächtnis für mehrere Coding-Agenten"
          },
          {
            "App": "[Remembra](/de/power-local-llm/remembra-review)",
            "Plattformen": "Mac, Linux, selbst gehostet",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Standardmäßig gehostet, Selbsthosting möglich"
          }
        ],
        "note": "Engram, wenn Sie ein kleines Programm und vom Agenten verfasste Notizen wollen; andere Werkzeuge bei automatischer Erfassung oder bearbeitbarem Markdown."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Muss ich einen Server betreiben?",
            "a": "Bei der Standardeinrichtung nicht: Laut Projekt verbinden sich Agenten direkt über MCP stdio."
          },
          {
            "q": "Kann ein Team das Gedächtnis teilen?",
            "a": "Ja, über Git-Sync-Dateien oder eine optionale selbst gehostete Engram Cloud, die angemeldete Projekte repliziert."
          },
          {
            "q": "Kann ich etwas vom Speichern ausschließen?",
            "a": "Das Projekt dokumentiert `<private>`-Tags, die vor dem Speichern entfernt werden. Prüfen Sie das Ergebnis selbst, bevor Sie sich bei Geheimnissen darauf verlassen."
          },
          {
            "q": "Gibt es bekannte Probleme unter Windows?",
            "a": "Ein offenes Issue beschreibt Schreibvorgänge, die mit SQLite-Fehler 14 bis zum Neustart scheitern."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Engram passt zu Entwicklern, die zwischen Coding-Agenten wechseln und Entscheidungen an einem lokalen Ort sammeln wollen. Gehen Sie davon aus, dass Ihr Modellanbieter Gespeichertes sehen kann, und rechnen Sie unter Windows vorerst mit unsignierten Programmen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Engram-Website](https://gentlemanprogramming.com/engram/): Überblick und Installation.",
          "[GitHub-Repository](https://github.com/Gentleman-Programming/engram): README, Releases und Lizenz.",
          "[Datenschutzdokument](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md): Netzwerkverbindungen und Datenfluss.",
          "[Signaturrichtlinie](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md): Stand der Windows-Signatur.",
          "[Issue 1937](https://github.com/Gentleman-Programming/engram/issues/1937): Schreibfehler unter Windows.",
          "[Release v3.10.0](https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0)",
          "[Installation](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[claude-mem Rezension](/de/power-local-llm/claude-mem-review): automatisches Sitzungsgedächtnis.",
          "[Basic Memory Rezension](/de/power-local-llm/basic-memory-review): Markdown-Gedächtnis über MCP.",
          "[Captain Memo Rezension](/de/power-local-llm/captain-memo-review): gemeinsames Gedächtnis für Coding-Agenten.",
          "[Verzeichnis lokaler KI-Software](/de/directory): weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Engram : avis sur la mémoire locale de vos agents de code",
    "seoTitle": "Engram : avis sur la mémoire locale de vos agents de code",
    "intro": "Engram est un outil de mémoire gratuit, sous licence MIT, pour les agents de code IA, créé par Alan Buscaglia de [Gentleman Programming](https://gentlemanprogramming.com/engram/). Votre agent enregistre décisions et correctifs dans un fichier SQLite sur votre ordinateur et les recherche lors des sessions suivantes. La version 3.10.0 est sortie le 31 décembre 2026.",
    "metaDescription": "Avis Engram : un programme Go et un fichier SQLite offrent à Claude Code, Codex, Cursor et d’autres agents une mémoire commune. Licence MIT.",
    "twitterDescription": "Avis Engram : un programme Go et un fichier SQLite offrent à Claude Code, Codex, Cursor et d’autres agents une mémoire commune. Licence MIT.",
    "audience": "Pour les développeurs qui veulent que leur agent se souvienne des décisions du projet et savoir où ces données peuvent aller.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Engram avis",
    "targetKeywords": [
      "Engram avis",
      "engram mémoire agents de code",
      "gentleman programming engram",
      "serveur mcp mémoire local",
      "mémoire persistante claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Selon le projet, Engram donne à vos agents de code une mémoire commune dans un fichier SQLite sur votre ordinateur, avec un seul programme Go sans Node.js, Python ni Docker.** L’agent connecté peut envoyer les souvenirs récupérés à son fournisseur de modèle : le stockage local ne suffit donc pas à les garder privés.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Engram ?",
        "answer": "Claude Code, Codex, Cursor et d’autres agents peuvent partager une mémoire stockée par défaut sur votre ordinateur, selon le projet. Ce qu’un agent transmet dépend de lui et de son fournisseur.",
        "bullets": [
          "Gratuit sous licence MIT.",
          "Un seul programme Go, sans Node.js, Python ni Docker.",
          "Dialogue avec les agents via MCP."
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
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que Engram ?",
        "anchor": "what-is-engram"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Ce que fait l'application",
        "anchor": "key-features"
      },
      {
        "label": "Installer et configurer Engram",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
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
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "Engram est un serveur de mémoire local qui permet aux agents de code d'enregistrer et de retrouver les connaissances d'un projet d'une session à l'autre."
          },
          {
            "type": "plain-terms",
            "text": "Votre assistant de code prend des notes sur votre projet et les relit la fois suivante."
          }
        ],
        "items": [
          "Suivi : la version 3.10.0 date du 31 décembre 2026 et la branche principale recevait des commits le 1er janvier 2027 ; aucun avertissement d'abandon.",
          "Agents : commandes d'installation pour Claude Code, Codex, OpenCode, Gemini CLI, Cursor et d'autres.",
          "Partage facultatif : fichiers Git Sync ou Engram Cloud auto-hébergé.",
          "Installez depuis le dépôt Gentleman-Programming/engram ; d’autres produits portent aussi le nom Engram."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Engram en pratique. Cet article s’appuie sur les pages publiées par le projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "items": [
          "**Le fournisseur de votre agent.** Le [document de confidentialité](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md) indique que l'agent connecté peut envoyer des souvenirs à son fournisseur de modèle, selon la politique de celui-ci.",
          "**Vérification des mises à jour.** Activée par défaut, au plus une fois par jour, auprès de GitHub. Si `GH_TOKEN` ou `GITHUB_TOKEN` est défini, Engram envoie ce jeton ; `ENGRAM_NO_UPDATE_CHECK=1` désactive la vérification.",
          "**Signature Windows.** La [politique de signature](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md) précise que les binaires Windows publiés ne sont pas encore signés Authenticode.",
          "**Fonctions de partage.** Git Sync, Engram Cloud, un `ENGRAM_URL` distant et l'analyse sémantique des conflits font sortir des données quand vous les utilisez.",
          "**Configuration de l'agent.** `engram setup` écrit des réglages MCP et d'intégration dans la configuration de votre agent."
        ]
      },
      "overview": {
        "id": "what-is-engram",
        "title": "Qu'est-ce que Engram ?",
        "content": [
          "**Engram est une mémoire, pas un modèle : l'agent choisit ce qui mérite d'être gardé, Engram le stocke et le recherche avec la recherche plein texte de SQLite.** Les mêmes données sont accessibles par des outils MCP, une ligne de commande, une API HTTP locale et une interface en terminal."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Les versions et le code source sont gratuits sur GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "macOS et Linux",
            "Comment l'obtenir": "`brew install gentleman-programming/tap/engram`"
          },
          {
            "Option": "Windows",
            "Comment l'obtenir": "Archive zip des [versions](https://github.com/Gentleman-Programming/engram/releases) ou compilation avec Go"
          },
          {
            "Option": "Relier un agent",
            "Comment l'obtenir": "`engram setup claude-code` (ou `codex`, `opencode`, `cursor`, etc.)"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[gentlemanprogramming.com/engram](https://gentlemanprogramming.com/engram/)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[github.com/Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram), MIT"
          },
          {
            "Option": "Confidentialité",
            "Comment l'obtenir": "[docs/privacy.md](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)"
          }
        ],
        "note": "En production, le projet recommande la dernière version stable plutôt qu'une version candidate."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l'application",
        "content": [
          "**Fonctions telles que le projet les décrit.**"
        ],
        "items": [
          "**Recherche et chronologie.** L'agent cherche d'anciennes observations puis lit la session autour avant de s'y fier.",
          "**Par projet.** Les souvenirs sont rattachés au dépôt en cours ; la recherche dans tous les projets doit être demandée explicitement.",
          "**Signalement des conflits.** Les souvenirs liés ou contradictoires sont soumis au jugement de l'agent.",
          "**Consultation en terminal.** `engram tui` permet de lire et chercher ce qui a été enregistré."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer Engram",
        "numberedItems": [
          "Sous macOS ou Linux, installez avec `brew install gentleman-programming/tap/engram` ; sous Windows, utilisez l’archive zip de la page des versions.",
          "`engram version --verbose` indique quel exécutable votre terminal lance.",
          "Connectez votre agent, par exemple `engram setup claude-code`, puis redémarrez-le.",
          "Facultatif : `ENGRAM_NO_UPDATE_CHECK=1` désactive la vérification quotidienne des mises à jour."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "Les archives couvrent macOS, Linux et Windows en amd64 et arm64.",
          "Aucun minimum de mémoire ou de disque n’est publié ; Engram est un programme unique avec un fichier SQLite."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "Engram n’est pas un modèle et n’exige aucun modèle local : il stocke et cherche du texte avec SQLite.",
          "L’analyse sémantique des conflits, facultative, envoie les souvenirs comparés au fournisseur derrière la CLI `claude` ou `opencode` choisie."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Demandez à votre agent de rechercher les décisions passées avant de modifier un module.",
          "Parcourez ce qui est enregistré avec `engram tui`.",
          "Entourez les secrets de balises `<private>` pour qu’ils soient retirés avant l’enregistrement, puis vérifiez."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "Depuis la 3.10.0, Claude Code et Codex ne chargent plus les souvenirs au démarrage ; l’agent cherche quand une demande le justifie ou quand vous le demandez.",
          "Mettre à jour seulement le binaire : les notes de version demandent aussi de mettre à jour les plugins.",
          "Croire qu’un `engram serve` en cours redémarre après une mise à jour ; redémarrez-le vous-même.",
          "Signalement ouvert : sous Windows, les écritures peuvent échouer avec l’erreur SQLite 14 jusqu’au redémarrage."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, Engram n'a ni télémétrie, ni analyse, ni publicité et stocke par défaut dans `~/.engram`.** Pour effacer, supprimez ce dossier et les copies synchronisées ou exportées.",
          "Les intégrations Claude Code, Codex et Pi démarrent avec la synchronisation cloud activée, mais selon le projet rien n'est synchronisé sans serveur ni jeton configurés, et seuls les projets inscrits sont envoyés."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[claude-mem](/fr/power-local-llm/claude-mem-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / Apache-2.0",
            "Différence principale": "Capture automatiquement les sessions et les résume avec un modèle"
          },
          {
            "Application": "[Basic Memory](/fr/power-local-llm/basic-memory-review)",
            "Plateformes": "Mac, Windows, Linux, web",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Garde la mémoire en fichiers Markdown modifiables"
          },
          {
            "Application": "[Captain Memo](/fr/power-local-llm/captain-memo-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit sur une machine / Apache-2.0",
            "Différence principale": "Mémoire partagée entre plusieurs agents de code"
          },
          {
            "Application": "[Remembra](/fr/power-local-llm/remembra-review)",
            "Plateformes": "Mac, Linux, auto-hébergé",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Hébergé par défaut, auto-hébergement possible"
          }
        ],
        "note": "Engram pour un petit binaire et des notes rédigées par l'agent ; un autre outil pour la capture automatique ou du Markdown modifiable."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il faire tourner un serveur ?",
            "a": "Pas avec l'installation standard : selon le projet, les agents se connectent directement en MCP stdio."
          },
          {
            "q": "Une équipe peut-elle partager la mémoire ?",
            "a": "Oui, par des fichiers Git Sync ou un Engram Cloud auto-hébergé facultatif qui réplique les projets inscrits."
          },
          {
            "q": "Peut-on exclure une information ?",
            "a": "Le projet documente des balises `<private>` supprimées avant l'enregistrement. Vérifiez vous-même avant de vous y fier pour des secrets."
          },
          {
            "q": "Des problèmes connus sous Windows ?",
            "a": "Un ticket encore ouvert décrit des écritures qui échouent avec l'erreur SQLite 14 jusqu'au redémarrage."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Engram convient aux développeurs qui passent d'un agent de code à l'autre et veulent un seul stock local de décisions. Considérez que votre fournisseur de modèle peut voir ce qui est enregistré et, sous Windows, attendez-vous pour l'instant à des binaires non signés."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d'Engram](https://gentlemanprogramming.com/engram/) : présentation et installation.",
          "[Dépôt GitHub](https://github.com/Gentleman-Programming/engram) : README, versions et licence.",
          "[Document de confidentialité](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md) : connexions réseau et flux de données.",
          "[Politique de signature](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md) : état de la signature Windows.",
          "[Ticket 1937](https://github.com/Gentleman-Programming/engram/issues/1937) : erreurs d'écriture sous Windows.",
          "[Release v3.10.0](https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0)",
          "[Installation](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur claude-mem](/fr/power-local-llm/claude-mem-review) : mémoire automatique des sessions.",
          "[Avis sur Basic Memory](/fr/power-local-llm/basic-memory-review) : mémoire Markdown via MCP.",
          "[Avis sur Captain Memo](/fr/power-local-llm/captain-memo-review) : mémoire partagée pour agents de code.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) : d'autres outils d'IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Engram: análisis de la memoria local para tus agentes",
    "seoTitle": "Engram: análisis de la memoria local para tus agentes",
    "intro": "Engram es una herramienta de memoria gratuita con licencia MIT para agentes de programación con IA, creada por Alan Buscaglia de [Gentleman Programming](https://gentlemanprogramming.com/engram/). Tu agente guarda decisiones y correcciones en un archivo SQLite en tu equipo y las busca en sesiones posteriores. La versión 3.10.0 salió el 31 de diciembre de 2026.",
    "metaDescription": "Análisis de Engram: un programa en Go y un archivo SQLite dan a Claude Code, Codex, Cursor y otros agentes una memoria común. Licencia MIT.",
    "twitterDescription": "Análisis de Engram: un programa en Go y un archivo SQLite dan a Claude Code, Codex, Cursor y otros agentes una memoria común. Licencia MIT.",
    "audience": "Para desarrolladores que quieren que su agente recuerde decisiones del proyecto y saber a dónde pueden ir esos datos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Engram análisis",
    "targetKeywords": [
      "Engram análisis",
      "engram memoria para agentes de código",
      "gentleman programming engram",
      "servidor mcp de memoria local",
      "memoria persistente claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Según el proyecto, Engram da a tus agentes de código una memoria común en un archivo SQLite en tu ordenador, con un solo programa en Go sin Node.js, Python ni Docker.** El agente conectado puede enviar las memorias recuperadas a su proveedor de modelos, así que guardarlas en local no basta para mantenerlas privadas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Engram?",
        "answer": "Claude Code, Codex, Cursor y otros agentes pueden compartir una memoria que, según el proyecto, se guarda por defecto en tu ordenador. Lo que un agente reenvía depende de él y de su proveedor.",
        "bullets": [
          "Gratis con licencia MIT.",
          "Un solo programa en Go, sin Node.js, Python ni Docker.",
          "Se comunica con los agentes mediante MCP."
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
        "label": "¿Qué es Engram?",
        "anchor": "what-is-engram"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Qué hace",
        "anchor": "key-features"
      },
      {
        "label": "Cómo configurar Engram",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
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
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "Engram es un servidor de memoria local que permite a los agentes de código guardar y buscar conocimiento del proyecto entre sesiones."
          },
          {
            "type": "plain-terms",
            "text": "Tu asistente de código toma notas sobre tu proyecto y puede consultarlas la próxima vez."
          }
        ],
        "items": [
          "Mantenimiento: la versión 3.10.0 es del 31 de diciembre de 2026 y la rama principal tenía cambios el 1 de enero de 2027, sin aviso de abandono.",
          "Agentes: comandos de instalación para Claude Code, Codex, OpenCode, Gemini CLI, Cursor y otros.",
          "Compartir es opcional: archivos de Git Sync o un Engram Cloud autoalojado.",
          "Instala desde el repositorio Gentleman-Programming/engram; otros productos comparten el nombre Engram."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Engram en la práctica. Este análisis se basa en las páginas publicadas por el proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**El proveedor de tu agente.** El [documento de privacidad](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md) dice que el agente conectado puede enviar recuerdos a su proveedor de modelos, según la política de este.",
          "**Búsqueda de actualizaciones.** Activada por defecto, como máximo una vez al día, contra GitHub. Si `GH_TOKEN` o `GITHUB_TOKEN` está definido, Engram envía ese token; `ENGRAM_NO_UPDATE_CHECK=1` la desactiva.",
          "**Firma en Windows.** La [política de firma](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md) indica que los binarios de Windows publicados aún no llevan firma Authenticode.",
          "**Funciones para compartir.** Git Sync, Engram Cloud, un `ENGRAM_URL` remoto y el análisis semántico de conflictos sacan datos del equipo cuando los usas.",
          "**Cambios en la configuración.** `engram setup` escribe ajustes de MCP e integración en la configuración de tu agente."
        ]
      },
      "overview": {
        "id": "what-is-engram",
        "title": "¿Qué es Engram?",
        "content": [
          "**Engram es memoria, no un modelo: el agente decide qué merece guardarse y Engram lo almacena y lo busca con la búsqueda de texto completo de SQLite.** Los mismos datos se ofrecen mediante herramientas MCP, línea de comandos, una API HTTP local y una interfaz de terminal."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Las versiones y el código fuente son gratuitos en GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS y Linux",
            "Cómo conseguirlo": "`brew install gentleman-programming/tap/engram`"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Archivo zip de las [versiones](https://github.com/Gentleman-Programming/engram/releases) o compilación con Go"
          },
          {
            "Opción": "Conectar un agente",
            "Cómo conseguirlo": "`engram setup claude-code` (o `codex`, `opencode`, `cursor`, etc.)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[gentlemanprogramming.com/engram](https://gentlemanprogramming.com/engram/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram), MIT"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[docs/privacy.md](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)"
          }
        ],
        "note": "Para uso en producción el proyecto recomienda la última versión estable, no una candidata."
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Funciones según el proyecto.**"
        ],
        "items": [
          "**Búsqueda y cronología.** El agente busca observaciones anteriores y lee la sesión en torno a ellas antes de fiarse.",
          "**Por proyecto.** Los recuerdos se asocian al repositorio en el que trabajas; buscar en todos requiere pedirlo expresamente.",
          "**Aviso de conflictos.** Los recuerdos relacionados o contradictorios se señalan para que el agente los valore.",
          "**Vista en terminal.** `engram tui` permite leer y buscar lo guardado."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Engram",
        "numberedItems": [
          "En macOS o Linux instala con `brew install gentleman-programming/tap/engram`; en Windows usa el zip de la página de versiones.",
          "`engram version --verbose` muestra qué ejecutable arranca tu terminal.",
          "Conecta tu agente, por ejemplo `engram setup claude-code`, y reinícialo.",
          "Opcional: `ENGRAM_NO_UPDATE_CHECK=1` desactiva la comprobación diaria de actualizaciones."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "Hay archivos para macOS, Linux y Windows en amd64 y arm64.",
          "No se publican mínimos de memoria ni disco; Engram es un solo programa con un archivo SQLite."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "Engram no es un modelo ni necesita uno local: guarda y busca texto con SQLite.",
          "El análisis semántico de conflictos, opcional, envía las memorias comparadas al proveedor de la CLI `claude` u `opencode` que elijas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Pide a tu agente que busque decisiones anteriores antes de cambiar un módulo.",
          "Revisa lo guardado con `engram tui`.",
          "Encierra los secretos en etiquetas `<private>` para que se eliminen antes de guardar, y comprueba el resultado."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "Desde la 3.10.0, Claude Code y Codex ya no cargan memorias al iniciar; el agente busca cuando una petición lo requiere o cuando se lo pides.",
          "Actualizar solo el binario: las notas de la versión piden actualizar también los plugins.",
          "Suponer que un `engram serve` en marcha se reinicia tras actualizar; reinícialo tú.",
          "Informe abierto: en Windows las escrituras pueden fallar con el error 14 de SQLite hasta reiniciar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, Engram no tiene telemetría, analítica ni publicidad y guarda por defecto en `~/.engram`.** Para borrar, elimina esa carpeta y las copias sincronizadas o exportadas.",
          "Las integraciones de Claude Code, Codex y Pi arrancan con la sincronización en la nube activada, pero según el proyecto nada se sincroniza sin servidor y token configurados, y solo se suben los proyectos inscritos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[claude-mem](/es/power-local-llm/claude-mem-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / Apache-2.0",
            "Diferencia principal": "Captura las sesiones automáticamente y las resume con un modelo"
          },
          {
            "Aplicación": "[Basic Memory](/es/power-local-llm/basic-memory-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia principal": "Guarda la memoria en archivos Markdown editables"
          },
          {
            "Aplicación": "[Captain Memo](/es/power-local-llm/captain-memo-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis en un equipo / Apache-2.0",
            "Diferencia principal": "Memoria compartida entre varios agentes de código"
          },
          {
            "Aplicación": "[Remembra](/es/power-local-llm/remembra-review)",
            "Plataformas": "Mac, Linux, autoalojado",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Alojado por defecto, con opción de autoalojar"
          }
        ],
        "note": "Engram si quieres un binario pequeño y notas escritas por el agente; otra opción si prefieres captura automática o Markdown editable."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Tengo que ejecutar un servidor?",
            "a": "No en la instalación estándar: según el proyecto, los agentes se conectan directamente por MCP stdio."
          },
          {
            "q": "¿Puede un equipo compartir la memoria?",
            "a": "Sí, con archivos de Git Sync o un Engram Cloud autoalojado opcional que replica los proyectos inscritos."
          },
          {
            "q": "¿Puedo dejar algo fuera de la memoria?",
            "a": "El proyecto documenta etiquetas `<private>` que se eliminan antes de guardar. Comprueba tú mismo el resultado antes de confiarle secretos."
          },
          {
            "q": "¿Hay problemas conocidos en Windows?",
            "a": "Una incidencia abierta describe escrituras que fallan con el error 14 de SQLite hasta reiniciar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Engram encaja con quien alterna entre agentes de código y quiere un único almacén local de decisiones. Da por hecho que tu proveedor de modelos puede ver lo guardado y, en Windows, cuenta de momento con binarios sin firmar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Engram](https://gentlemanprogramming.com/engram/): presentación e instalación.",
          "[Repositorio en GitHub](https://github.com/Gentleman-Programming/engram): README, versiones y licencia.",
          "[Documento de privacidad](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md): conexiones y flujo de datos.",
          "[Política de firma](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md): estado de la firma en Windows.",
          "[Incidencia 1937](https://github.com/Gentleman-Programming/engram/issues/1937): errores de escritura en Windows.",
          "[Release v3.10.0](https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0)",
          "[Installation](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de claude-mem](/es/power-local-llm/claude-mem-review): memoria automática de sesiones.",
          "[Análisis de Basic Memory](/es/power-local-llm/basic-memory-review): memoria en Markdown por MCP.",
          "[Análisis de Captain Memo](/es/power-local-llm/captain-memo-review): memoria compartida para agentes.",
          "[Directorio de software de IA local](/es/directory): más herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Engram: análise da memória local para seus agentes",
    "seoTitle": "Engram: análise da memória local para seus agentes",
    "intro": "O Engram é uma ferramenta de memória gratuita, com licença MIT, para agentes de programação com IA, criada por Alan Buscaglia, da [Gentleman Programming](https://gentlemanprogramming.com/engram/). Seu agente grava decisões e correções em um arquivo SQLite no seu computador e as consulta em sessões futuras. A versão 3.10.0 saiu em 31 de dezembro de 2026.",
    "metaDescription": "Análise do Engram: um programa em Go e um arquivo SQLite dão a Claude Code, Codex, Cursor e outros agentes uma memória comum. Licença MIT.",
    "twitterDescription": "Análise do Engram: um programa em Go e um arquivo SQLite dão a Claude Code, Codex, Cursor e outros agentes uma memória comum. Licença MIT.",
    "audience": "Para quem quer que o agente lembre decisões do projeto e saber para onde esses dados podem ir.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Engram análise",
    "targetKeywords": [
      "Engram análise",
      "engram memória para agentes de código",
      "gentleman programming engram",
      "servidor mcp de memória local",
      "memória persistente claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Segundo o projeto, o Engram dá aos seus agentes de código uma memória comum em um arquivo SQLite no seu computador, com um único programa em Go, sem Node.js, Python ou Docker.** O agente conectado pode enviar memórias recuperadas ao provedor do modelo, então o armazenamento local sozinho não as mantém privadas.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o Engram?",
        "answer": "Claude Code, Codex, Cursor e outros agentes podem compartilhar uma memória que, segundo o projeto, fica por padrão no seu computador. O que um agente repassa depende dele e do provedor.",
        "bullets": [
          "Gratuito sob licença MIT.",
          "Um único programa em Go, sem Node.js, Python ou Docker.",
          "Conversa com os agentes via MCP."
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
        "label": "O que é o Engram?",
        "anchor": "what-is-engram"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que ele faz",
        "anchor": "key-features"
      },
      {
        "label": "Como configurar o Engram",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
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
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
        "label": "Leitura relacionada",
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
            "text": "O Engram é um servidor de memória local que permite a agentes de código salvar e buscar conhecimento do projeto entre sessões."
          },
          {
            "type": "plain-terms",
            "text": "Seu assistente de código anota coisas sobre o projeto e pode consultá-las na próxima vez."
          }
        ],
        "items": [
          "Manutenção: a versão 3.10.0 é de 31 de dezembro de 2026 e o ramo principal recebia commits em 25 de dezembro de 2026, sem aviso de abandono.",
          "Agentes: comandos de configuração para Claude Code, Codex, OpenCode, Gemini CLI, Cursor e outros.",
          "Compartilhar é opcional: arquivos do Git Sync ou um Engram Cloud auto-hospedado.",
          "Instale a partir do repositório Gentleman-Programming/engram; outros produtos também se chamam Engram."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Engram na prática. Esta análise se baseia nas páginas publicadas pelo projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**O provedor do seu agente.** O [documento de privacidade](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md) diz que o agente conectado pode enviar memórias ao provedor do modelo, conforme a política dele.",
          "**Verificação de atualização.** Ligada por padrão, no máximo uma vez por dia, junto ao GitHub. Se `GH_TOKEN` ou `GITHUB_TOKEN` estiver definido, o Engram envia o token; `ENGRAM_NO_UPDATE_CHECK=1` desliga.",
          "**Assinatura no Windows.** A [política de assinatura](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md) informa que os binários publicados para Windows ainda não têm assinatura Authenticode.",
          "**Recursos de compartilhamento.** Git Sync, Engram Cloud, um `ENGRAM_URL` remoto e a análise semântica de conflitos tiram dados da máquina quando usados.",
          "**Alterações na configuração.** `engram setup` grava ajustes de MCP e integração na configuração do agente."
        ]
      },
      "overview": {
        "id": "what-is-engram",
        "title": "O que é o Engram?",
        "content": [
          "**O Engram é memória, não um modelo: o agente decide o que vale a pena guardar, e o Engram armazena e pesquisa com a busca de texto completo do SQLite.** Os mesmos dados ficam disponíveis por ferramentas MCP, linha de comando, uma API HTTP local e uma interface de terminal."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**As versões e o código-fonte são gratuitos no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS e Linux",
            "Como obter": "`brew install gentleman-programming/tap/engram`"
          },
          {
            "Opção": "Windows",
            "Como obter": "Arquivo zip das [versões](https://github.com/Gentleman-Programming/engram/releases) ou compilação com Go"
          },
          {
            "Opção": "Conectar um agente",
            "Como obter": "`engram setup claude-code` (ou `codex`, `opencode`, `cursor` etc.)"
          },
          {
            "Opção": "Site",
            "Como obter": "[gentlemanprogramming.com/engram](https://gentlemanprogramming.com/engram/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram), MIT"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[docs/privacy.md](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)"
          }
        ],
        "note": "Para uso em produção o projeto recomenda a versão estável mais recente, não uma candidata."
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**Recursos descritos pelo projeto.**"
        ],
        "items": [
          "**Busca e linha do tempo.** O agente pesquisa observações antigas e lê a sessão ao redor antes de confiar nelas.",
          "**Por projeto.** As memórias ficam ligadas ao repositório em uso; buscar em todos exige pedir explicitamente.",
          "**Aviso de conflitos.** Memórias relacionadas ou contraditórias são sinalizadas para o agente avaliar.",
          "**Visão no terminal.** `engram tui` permite ler e pesquisar o que foi salvo."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Engram",
        "numberedItems": [
          "No macOS ou Linux, instale com `brew install gentleman-programming/tap/engram`; no Windows, use o zip da página de versões.",
          "`engram version --verbose` mostra qual executável o terminal está iniciando.",
          "Conecte o agente, por exemplo `engram setup claude-code`, e reinicie-o.",
          "Opcional: `ENGRAM_NO_UPDATE_CHECK=1` desliga a verificação diária de atualizações."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "Há pacotes para macOS, Linux e Windows em amd64 e arm64.",
          "Não há mínimos publicados de memória ou disco; o Engram é um único programa com um arquivo SQLite."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "O Engram não é um modelo nem precisa de modelo local: guarda e busca texto com SQLite.",
          "A varredura semântica de conflitos, opcional, envia as memórias comparadas ao provedor da CLI `claude` ou `opencode` escolhida."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Peça ao agente que procure decisões anteriores antes de alterar um módulo.",
          "Veja o que foi salvo com `engram tui`.",
          "Coloque segredos em tags `<private>` para serem removidos antes de salvar e confira o resultado."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "Desde a 3.10.0, Claude Code e Codex não carregam mais memórias ao iniciar; o agente busca quando o pedido exige ou quando você pede.",
          "Atualizar só o binário: as notas da versão pedem atualizar também os plugins.",
          "Supor que um `engram serve` em execução reinicia após atualizar; reinicie você mesmo.",
          "Relato aberto: no Windows, gravações podem falhar com o erro 14 do SQLite até reiniciar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, o Engram não tem telemetria, análise nem publicidade e grava por padrão em `~/.engram`.** Para apagar, remova essa pasta e as cópias sincronizadas ou exportadas.",
          "As integrações do Claude Code, Codex e Pi iniciam com a sincronização em nuvem ligada, mas segundo o projeto nada é sincronizado sem servidor e token configurados, e só os projetos inscritos são enviados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[claude-mem](/pt/power-local-llm/claude-mem-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / Apache-2.0",
            "Principal diferença": "Captura as sessões automaticamente e as resume com um modelo"
          },
          {
            "Aplicativo": "[Basic Memory](/pt/power-local-llm/basic-memory-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Guarda a memória em arquivos Markdown editáveis"
          },
          {
            "Aplicativo": "[Captain Memo](/pt/power-local-llm/captain-memo-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis em uma máquina / Apache-2.0",
            "Principal diferença": "Memória compartilhada entre vários agentes de código"
          },
          {
            "Aplicativo": "[Remembra](/pt/power-local-llm/remembra-review)",
            "Plataformas": "Mac, Linux, auto-hospedado",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Hospedado por padrão, com opção de auto-hospedagem"
          }
        ],
        "note": "Engram para quem quer um binário pequeno e notas escritas pelo agente; outra opção para captura automática ou Markdown editável."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso rodar um servidor?",
            "a": "Não na configuração padrão: segundo o projeto, os agentes se conectam direto por MCP stdio."
          },
          {
            "q": "Uma equipe pode compartilhar a memória?",
            "a": "Sim, por arquivos do Git Sync ou um Engram Cloud auto-hospedado opcional que replica os projetos inscritos."
          },
          {
            "q": "Posso deixar algo fora da memória?",
            "a": "O projeto documenta tags `<private>` removidas antes de salvar. Confira o resultado antes de confiar segredos a isso."
          },
          {
            "q": "Há problemas conhecidos no Windows?",
            "a": "Uma issue aberta descreve gravações que falham com o erro 14 do SQLite até reiniciar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Engram serve para quem alterna entre agentes de código e quer um único acervo local de decisões. Considere que o provedor do modelo pode ver o que foi salvo e, no Windows, conte por ora com binários sem assinatura."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Engram](https://gentlemanprogramming.com/engram/): visão geral e instalação.",
          "[Repositório no GitHub](https://github.com/Gentleman-Programming/engram): README, versões e licença.",
          "[Documento de privacidade](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md): conexões e fluxo de dados.",
          "[Política de assinatura](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md): situação da assinatura no Windows.",
          "[Issue 1937](https://github.com/Gentleman-Programming/engram/issues/1937): erros de gravação no Windows.",
          "[Release v3.10.0](https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0)",
          "[Installation](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do claude-mem](/pt/power-local-llm/claude-mem-review): memória automática de sessões.",
          "[Análise do Basic Memory](/pt/power-local-llm/basic-memory-review): memória em Markdown via MCP.",
          "[Análise do Captain Memo](/pt/power-local-llm/captain-memo-review): memória compartilhada para agentes.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Engramレビュー：コーディングエージェント共通のローカル記憶",
    "seoTitle": "Engramレビュー：コーディングエージェント共通のローカル記憶",
    "intro": "Engramは、AIコーディングエージェント向けの無料・MITライセンスの記憶ツールで、[Gentleman Programming](https://gentlemanprogramming.com/engram/)のAlan Buscaglia氏が開発しています。エージェントは決定事項や修正内容を手元のSQLiteファイルに保存し、次のセッションで検索します。バージョン3.10.0は2026年12月31日に公開されました。",
    "metaDescription": "Engramレビュー：GoのプログラムひとつとSQLiteファイルで、Claude CodeやCodex、Cursorなどが記憶を共有できます。MITライセンス。",
    "twitterDescription": "Engramレビュー：GoのプログラムひとつとSQLiteファイルで、Claude CodeやCodex、Cursorなどが記憶を共有できます。MITライセンス。",
    "audience": "エージェントにプロジェクトの決定事項を覚えさせたく、そのデータの行き先を知りたい開発者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Engram レビュー",
    "targetKeywords": [
      "Engram レビュー",
      "engram コーディングエージェント 記憶",
      "gentleman programming engram",
      "mcp メモリサーバー ローカル",
      "claude code codex 記憶の保持"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**プロジェクトによれば、Engramは単一のGoプログラムで、コーディングエージェントに共通の記憶をPC上のSQLiteファイルとして持たせます。Node.js、Python、Dockerは不要です。** 接続したエージェントは取得した記憶をモデル提供元に送る場合があるため、ローカル保存だけでは非公開とは限りません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Engramを試す価値はどこにありますか？",
        "answer": "Claude Code、Codex、Cursorなどが、初期設定ではPC上に保存される記憶を共有できます（プロジェクトの説明）。エージェントが何を送るかは、そのエージェントと提供元次第です。",
        "bullets": [
          "MITライセンスで無料です。",
          "Go製の単一プログラムで、Node.js、Python、Dockerは不要です。",
          "MCPでエージェントと連携します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に確認すること",
        "anchor": "before-you-install"
      },
      {
        "label": "Engramとは",
        "anchor": "what-is-engram"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "できること",
        "anchor": "key-features"
      },
      {
        "label": "Engramのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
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
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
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
            "text": "Engramは、AIコーディングエージェントがセッションをまたいでプロジェクトの知識を保存・検索できるローカル記憶サーバーです。"
          },
          {
            "type": "plain-terms",
            "text": "コーディング支援ツールがプロジェクトのメモを残し、次回に読み返せます。"
          }
        ],
        "items": [
          "保守状況：3.10.0は2026年12月31日公開で、2027年1月1日にもコミットがあり、更新停止の警告はありません。",
          "対応：Claude Code、Codex、OpenCode、Gemini CLI、Cursorなどの設定コマンドがあります。",
          "共有は任意で、Git SyncのファイルかセルフホストのEngram Cloudを使います。",
          "Gentleman-Programming/engramリポジトリから導入してください。Engramという名前の製品はほかにもあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはEngramを実機で検証していません。本レビューはプロジェクトが公開している情報に基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に確認すること",
        "items": [
          "**エージェントの提供元。** [プライバシー文書](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)は、接続したエージェントが記憶をモデル提供元へ、その提供元の方針に従って送る場合があるとしています。",
          "**更新確認。** 既定で有効で、最大1日1回GitHubに問い合わせます。`GH_TOKEN`か`GITHUB_TOKEN`が設定されていると、そのトークンも送ります。`ENGRAM_NO_UPDATE_CHECK=1`で無効にできます。",
          "**Windowsの署名。** [署名ポリシー](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md)によると、公開中のWindows版はまだAuthenticode署名されていません。",
          "**共有機能。** Git Sync、Engram Cloud、リモートの`ENGRAM_URL`、意味的な矛盾チェックは、使うとデータが端末外に出ます。",
          "**設定の書き換え。** `engram setup`はエージェントの設定にMCPと連携の項目を書き込みます。"
        ]
      },
      "overview": {
        "id": "what-is-engram",
        "title": "Engramとは",
        "content": [
          "**Engramはモデルではなく記憶の仕組みです。何を残すかはエージェントが決め、EngramがSQLiteの全文検索で保存・検索します。** 同じデータにMCPツール、コマンドライン、ローカルHTTP API、ターミナル画面からアクセスできます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**リリースとソースコードはGitHubで無料公開されています。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS・Linux",
            "入手方法": "`brew install gentleman-programming/tap/engram`"
          },
          {
            "項目": "Windows",
            "入手方法": "[リリース](https://github.com/Gentleman-Programming/engram/releases)のzip、またはGoでビルド"
          },
          {
            "項目": "エージェント接続",
            "入手方法": "`engram setup claude-code`（`codex`、`opencode`、`cursor`なども可）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[gentlemanprogramming.com/engram](https://gentlemanprogramming.com/engram/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram)、MIT"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[docs/privacy.md](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)"
          }
        ],
        "note": "本番利用にはリリース候補版ではなく最新の安定版が推奨されています。"
      },
      "features": {
        "id": "key-features",
        "title": "できること",
        "content": [
          "**以下はプロジェクトが説明する機能です。**"
        ],
        "items": [
          "**検索と時系列。** エージェントは過去の記録を検索し、前後の流れを読んでから利用します。",
          "**プロジェクト単位。** 記憶は作業中のリポジトリに紐づき、全体検索は明示した場合のみです。",
          "**矛盾の提示。** 関連する記憶や食い違う記憶をエージェントに判断させます。",
          "**ターミナル表示。** `engram tui`で保存内容を読んで検索できます。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Engramのセットアップ手順",
        "numberedItems": [
          "macOSとLinuxは`brew install gentleman-programming/tap/engram`、Windowsはリリースページのzipを使います。",
          "`engram version --verbose`で、シェルが起動する実行ファイルを確認します。",
          "`engram setup claude-code`などでエージェントに接続し、エージェントを再起動します。",
          "任意：`ENGRAM_NO_UPDATE_CHECK=1`で1日1回の更新確認を無効にできます。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作要件",
        "items": [
          "リリース版はmacOS、Linux、Windowsのamd64とarm64に対応します。",
          "メモリやディスクの最低要件は公開されていません。単一のプログラムとSQLiteファイルで動きます。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "Engramはモデルではなく、ローカルモデルも不要です。SQLiteでテキストを保存・検索します。",
          "任意の意味的な競合スキャンでは、比較する記憶が選択した`claude`または`opencode` CLIの提供元に送られます。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "モジュールを変更する前に、過去の判断を検索するようエージェントに頼みます。",
          "`engram tui`で保存内容を閲覧します。",
          "秘密情報は`<private>`タグで囲んで保存前に除去させ、結果を確認します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "3.10.0以降、Claude CodeとCodexはセッション開始時に記憶を読み込みません。必要なときや指示したときに検索します。",
          "本体だけを更新する：リリースノートはエージェントのプラグインも更新するよう案内しています。",
          "起動中の`engram serve`が更新後に自動で再起動すると考える：手動で再起動してください。",
          "未解決の報告：Windowsで再起動するまで書き込みがSQLiteエラー14で失敗することがあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発元によれば、Engramにテレメトリ、解析、広告はなく、既定では`~/.engram`に保存します。** 削除するには、このフォルダと同期・書き出したコピーを消してください。",
          "Claude Code、Codex、Piの連携はクラウド自動同期がオンの状態で始まりますが、開発元によればサーバーとトークンを設定するまで同期せず、登録したプロジェクトだけが送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクトの説明です。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[claude-mem](/ja/power-local-llm/claude-mem-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "フリーミアム / Apache-2.0",
            "主な違い": "セッションを自動で記録しモデルで要約"
          },
          {
            "アプリ": "[Basic Memory](/ja/power-local-llm/basic-memory-review)",
            "対応環境": "Mac、Windows、Linux、Web",
            "価格・ライセンス": "フリーミアム / AGPL-3.0",
            "主な違い": "編集できるMarkdownファイルとして記憶を保持"
          },
          {
            "アプリ": "[Captain Memo](/ja/power-local-llm/captain-memo-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "1台なら無料 / Apache-2.0",
            "主な違い": "複数のコーディングエージェントで記憶を共有"
          },
          {
            "アプリ": "[Remembra](/ja/power-local-llm/remembra-review)",
            "対応環境": "Mac、Linux、セルフホスト",
            "価格・ライセンス": "フリーミアム / MIT",
            "主な違い": "既定はホスト型でセルフホストも可能"
          }
        ],
        "note": "小さな単一バイナリとエージェントが書くメモならEngram、自動記録や編集できるMarkdownなら別の選択肢です。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "日本語の記憶も検索できますか？",
            "a": "開発元はSQLiteの全文検索（FTS5）を使うと説明していますが、日本語の検索精度には触れていません。日本語で使う場合は、保存したメモが検索で出るかを自分で確かめてください。"
          },
          {
            "q": "サーバーを立てる必要はありますか？",
            "a": "標準の設定では不要です。エージェントはMCP stdioで直接接続すると説明されています。"
          },
          {
            "q": "チームで共有できますか？",
            "a": "Git Syncのファイル、または任意のセルフホスト版Engram Cloudで、登録したプロジェクトを複製できます。"
          },
          {
            "q": "保存させない情報を指定できますか？",
            "a": "保存前に取り除く`<private>`タグが文書化されています。秘密情報を扱う前に自分で結果を確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Engramは、複数のコーディングエージェントを使い分け、決定事項をローカルの1か所にまとめたい開発者向けです。保存した内容はモデル提供元に届き得ると考え、Windowsでは当面未署名の実行ファイルになる点に注意してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Engram公式サイト](https://gentlemanprogramming.com/engram/)：概要と導入。",
          "[GitHubリポジトリ](https://github.com/Gentleman-Programming/engram)：README、リリース、ライセンス。",
          "[プライバシー文書](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)：通信とデータの流れ。",
          "[署名ポリシー](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md)：Windows版の署名状況。",
          "[Issue 1937](https://github.com/Gentleman-Programming/engram/issues/1937)：Windowsの書き込みエラー。",
          "[Release v3.10.0](https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0)",
          "[Installation](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[claude-memレビュー](/ja/power-local-llm/claude-mem-review)：セッションの自動記憶。",
          "[Basic Memoryレビュー](/ja/power-local-llm/basic-memory-review)：MCPで使うMarkdown記憶。",
          "[Captain Memoレビュー](/ja/power-local-llm/captain-memo-review)：コーディングエージェントの共有記憶。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Engram 评测：编程智能体共用的本地记忆",
    "seoTitle": "Engram 评测：编程智能体共用的本地记忆",
    "intro": "Engram 是面向 AI 编程智能体的免费记忆工具，采用 MIT 许可证，由 [Gentleman Programming](https://gentlemanprogramming.com/engram/) 的 Alan Buscaglia 开发。智能体把决定和修复记录保存到你电脑上的 SQLite 文件，并在之后的会话中检索。3.10.0 版本发布于 2026年12月31日。",
    "metaDescription": "Engram 评测：一个 Go 程序加一个 SQLite 文件，让 Claude Code、Codex、Cursor 等智能体共享记忆。MIT 许可证。",
    "twitterDescription": "Engram 评测：一个 Go 程序加一个 SQLite 文件，让 Claude Code、Codex、Cursor 等智能体共享记忆。MIT 许可证。",
    "audience": "适合希望编程智能体记住项目决定、并想知道这些数据会去哪里的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Engram 评测",
    "targetKeywords": [
      "Engram 评测",
      "engram 编程智能体记忆",
      "gentleman programming engram",
      "本地 mcp 记忆服务器",
      "claude code codex 持久记忆"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据项目称，Engram 用单一的 Go 程序让你的编程智能体共用一份记忆，保存在本机的 SQLite 文件里，无需 Node.js、Python 或 Docker。** 所连接的智能体可能把读取的记忆发给模型服务商，因此本地存储本身并不能保证私密。",
    "quickAnswerTop": {
      "zh": {
        "question": "Engram 值得一试的理由是什么？",
        "answer": "据项目称，Claude Code、Codex、Cursor 等智能体可以共享默认保存在本机的记忆。智能体转发什么取决于它和它的服务商。",
        "bullets": [
          "MIT 许可证下免费。",
          "单一 Go 程序，不需要 Node.js、Python 或 Docker。",
          "通过 MCP 与智能体通信。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "Engram 是什么？",
        "anchor": "what-is-engram"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "Engram 安装与设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "竞品与替代方案",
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
        "label": "资料来源",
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
            "text": "Engram 是本地记忆服务器，让 AI 编程智能体跨会话保存和搜索项目知识。"
          },
          {
            "type": "plain-terms",
            "text": "编程助手记下项目笔记，下次可以查阅。"
          }
        ],
        "items": [
          "维护情况：3.10.0 发布于 2026年12月31日，主分支在 2027年1月1日仍有提交，因此无需停更提醒。",
          "支持智能体：提供 Claude Code、Codex、OpenCode、Gemini CLI、Cursor 等的配置命令。",
          "共享为可选项：Git Sync 文件或自托管的 Engram Cloud。",
          "请从 Gentleman-Programming/engram 仓库安装；还有其他产品也叫 Engram。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Engram 做实机测试。本评测依据项目自己发布的页面。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**智能体的服务商。** [隐私文档](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)说明，所连接的智能体可能按模型服务商的政策把记忆发送给它。",
          "**更新检查。** 默认开启，每天最多一次向 GitHub 查询。若设置了 `GH_TOKEN` 或 `GITHUB_TOKEN`，Engram 会一并发送该令牌；`ENGRAM_NO_UPDATE_CHECK=1` 可关闭。",
          "**Windows 签名。** [代码签名政策](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md)称，目前发布的 Windows 可执行文件尚未做 Authenticode 签名。",
          "**共享功能。** 使用 Git Sync、Engram Cloud、远程 `ENGRAM_URL` 和语义冲突扫描时，数据会离开本机。",
          "**修改智能体配置。** `engram setup` 会向智能体配置写入 MCP 和集成设置。"
        ]
      },
      "overview": {
        "id": "what-is-engram",
        "title": "Engram 是什么？",
        "content": [
          "**Engram 是记忆系统而不是模型：由智能体决定什么值得保存，Engram 用 SQLite 全文检索存储和查找。** 同一批数据可通过 MCP 工具、命令行、本地 HTTP API 和终端界面访问。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**发布版本和源代码在 GitHub 上免费提供。**"
        ],
        "columns": [
          "选项",
          "获取方法"
        ],
        "rows": [
          {
            "选项": "macOS 和 Linux",
            "获取方法": "`brew install gentleman-programming/tap/engram`"
          },
          {
            "选项": "Windows",
            "获取方法": "从[发布页](https://github.com/Gentleman-Programming/engram/releases)下载 zip，或用 Go 编译"
          },
          {
            "选项": "连接智能体",
            "获取方法": "`engram setup claude-code`（也支持 `codex`、`opencode`、`cursor` 等）"
          },
          {
            "选项": "官网",
            "获取方法": "[gentlemanprogramming.com/engram](https://gentlemanprogramming.com/engram/)"
          },
          {
            "选项": "源代码",
            "获取方法": "[github.com/Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram)，MIT"
          },
          {
            "选项": "隐私",
            "获取方法": "[docs/privacy.md](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)"
          }
        ],
        "note": "项目建议生产环境使用最新稳定版，而非候选版本。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下功能来自项目说明。**"
        ],
        "items": [
          "**搜索与时间线。** 智能体先搜索过往记录，再阅读前后会话内容后使用。",
          "**按项目区分。** 记忆归属当前仓库，跨项目搜索需明确指定。",
          "**冲突提示。** 相关或矛盾的记忆会标给智能体判断。",
          "**终端浏览。** `engram tui` 可阅读和搜索已保存内容。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Engram 安装与设置步骤",
        "numberedItems": [
          "macOS 或 Linux 用 `brew install gentleman-programming/tap/engram` 安装；Windows 使用版本页的 zip 包。",
          "运行 `engram version --verbose` 查看终端实际启动的可执行文件。",
          "连接智能体，例如 `engram setup claude-code`，然后重启智能体。",
          "可选：设置 `ENGRAM_NO_UPDATE_CHECK=1` 关闭每日更新检查。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "发布包覆盖 amd64 和 arm64 上的 macOS、Linux 和 Windows。",
          "官方未公布最低内存或磁盘要求；Engram 是单一程序加一个 SQLite 文件。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "Engram 不是模型，也不需要本地模型：它用 SQLite 存储和搜索文本。",
          "可选的语义冲突扫描会把被比较的记忆发给你所选 `claude` 或 `opencode` CLI 背后的服务商。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "让智能体在修改模块前先搜索以前的决定。",
          "用 `engram tui` 浏览已保存内容。",
          "用 `<private>` 标签包住密钥，使其在保存前被去除，并检查结果。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "从 3.10.0 起，Claude Code 和 Codex 不再在会话开始时加载记忆；在请求需要或你要求时才搜索。",
          "只更新主程序：发布说明要求同时更新智能体插件。",
          "以为运行中的 `engram serve` 升级后会自动重启：请手动重启。",
          "未解决的反馈：Windows 上写入可能因 SQLite 错误 14 失败，直到重启。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称 Engram 没有遥测、分析或广告，默认存储在 `~/.engram`。** 要删除数据，请移除该目录以及同步或导出的副本。",
          "Claude Code、Codex 和 Pi 的集成启动时云端自动同步处于开启状态，但项目称在配置服务器和令牌之前不会同步，且只上传已登记的项目。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方的说法。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[claude-mem](/zh/power-local-llm/claude-mem-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费增值 / Apache-2.0",
            "主要区别": "自动记录会话并用模型总结"
          },
          {
            "应用": "[Basic Memory](/zh/power-local-llm/basic-memory-review)",
            "平台": "Mac、Windows、Linux、网页",
            "价格 / 许可证": "免费增值 / AGPL-3.0",
            "主要区别": "以可编辑的 Markdown 文件保存记忆"
          },
          {
            "应用": "[Captain Memo](/zh/power-local-llm/captain-memo-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "单机免费 / Apache-2.0",
            "主要区别": "多个编程智能体共享记忆"
          },
          {
            "应用": "[Remembra](/zh/power-local-llm/remembra-review)",
            "平台": "Mac、Linux、自托管",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "默认托管服务，也可自托管"
          }
        ],
        "note": "想要小巧的单一程序和智能体撰写的笔记选 Engram；需要自动记录或可编辑 Markdown 则另选。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要运行服务器吗？",
            "a": "标准配置不需要：项目称智能体通过 MCP stdio 直接连接。"
          },
          {
            "q": "团队能共享记忆吗？",
            "a": "可以，使用 Git Sync 文件，或可选的自托管 Engram Cloud 复制已登记项目。"
          },
          {
            "q": "能让某些内容不被记住吗？",
            "a": "项目文档提到保存前会剔除 `<private>` 标签内容。处理机密前请自行核实效果。"
          },
          {
            "q": "Windows 上有已知问题吗？",
            "a": "跟踪器中一个未关闭的问题描述：写入因 SQLite 错误 14 失败，重启后恢复。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Engram 适合在多个编程智能体之间切换、希望在本地一处保存决定的开发者。请假定已保存内容可能被模型服务商看到，并注意 Windows 版目前尚未签名。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Engram 官网](https://gentlemanprogramming.com/engram/)：概览与安装。",
          "[GitHub 仓库](https://github.com/Gentleman-Programming/engram)：README、版本发布和许可证。",
          "[隐私文档](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)：网络连接与数据流向。",
          "[代码签名政策](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md)：Windows 签名状态。",
          "[Issue 1937](https://github.com/Gentleman-Programming/engram/issues/1937)：Windows 写入错误。",
          "[Release v3.10.0](https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0)",
          "[Installation](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[claude-mem 评测](/zh/power-local-llm/claude-mem-review)：自动会话记忆。",
          "[Basic Memory 评测](/zh/power-local-llm/basic-memory-review)：通过 MCP 使用的 Markdown 记忆。",
          "[Captain Memo 评测](/zh/power-local-llm/captain-memo-review)：编程智能体共享记忆。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Engram: ذاكرة محلية واحدة لوكلاء البرمجة",
    "seoTitle": "مراجعة Engram: ذاكرة محلية واحدة لوكلاء البرمجة",
    "intro": "Engram أداة ذاكرة مجانية برخصة MIT لوكلاء البرمجة بالذكاء الاصطناعي، من تطوير Alan Buscaglia في [Gentleman Programming](https://gentlemanprogramming.com/engram/). يحفظ وكيلك القرارات والإصلاحات في ملف SQLite على حاسوبك ويبحث فيها في الجلسات اللاحقة. صدر الإصدار 3.10.0 في 31 ديسمبر 2026.",
    "metaDescription": "مراجعة Engram: برنامج Go واحد وملف SQLite يمنحان Claude Code وCodex وCursor وغيرها ذاكرة مشتركة. ترخيص MIT.",
    "twitterDescription": "مراجعة Engram: برنامج Go واحد وملف SQLite يمنحان Claude Code وCodex وCursor وغيرها ذاكرة مشتركة. ترخيص MIT.",
    "audience": "للمطورين الذين يريدون أن يتذكر وكيلهم قرارات المشروع ومعرفة أين قد تذهب هذه البيانات.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Engram",
    "targetKeywords": [
      "مراجعة Engram",
      "ذاكرة engram لوكلاء البرمجة",
      "gentleman programming engram",
      "خادم ذاكرة mcp محلي",
      "ذاكرة دائمة claude code codex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**بحسب المشروع يمنح Engram وكلاء البرمجة ذاكرة مشتركة في ملف SQLite على حاسوبك عبر برنامج Go واحد دون Node.js أو Python أو Docker.** وقد يرسل الوكيل المربوط الذكريات المسترجعة إلى مزوّد نموذجه، فالتخزين المحلي وحده لا يضمن خصوصيتها.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يجعل Engram جديرًا بالتجربة؟",
        "answer": "يمكن لـ Claude Code وCodex وCursor وغيرها مشاركة ذاكرة تُحفظ افتراضيًا على حاسوبك بحسب المشروع. وما يرسله الوكيل يعتمد عليه وعلى مزوّده.",
        "bullets": [
          "مجاني برخصة MIT.",
          "برنامج واحد بلغة Go دون Node.js أو Python أو Docker.",
          "يتواصل مع الوكلاء عبر MCP."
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
        "label": "ما هو Engram؟",
        "anchor": "what-is-engram"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "key-features"
      },
      {
        "label": "خطوات إعداد Engram",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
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
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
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
        "label": "قراءات ذات صلة",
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
            "text": "Engram خادم ذاكرة محلي يتيح لوكلاء البرمجة حفظ معرفة المشروع والبحث فيها عبر الجلسات."
          },
          {
            "type": "plain-terms",
            "text": "يدوّن مساعد البرمجة ملاحظات عن مشروعك ويرجع إليها لاحقًا."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 3.10.0 في 31 ديسمبر 2026 وكان الفرع الرئيسي يتلقى تعديلات في 1 يناير 2027، فلا ينطبق تحذير التوقف.",
          "الوكلاء: أوامر إعداد لـ Claude Code وCodex وOpenCode وGemini CLI وCursor وغيرها.",
          "المشاركة اختيارية: ملفات Git Sync أو Engram Cloud مستضاف ذاتيًا.",
          "ثبّت من مستودع Gentleman-Programming/engram؛ فهناك منتجات أخرى تحمل اسم Engram."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum ‏Engram اختبارًا عمليًا. تعتمد هذه المراجعة على الصفحات التي ينشرها المشروع."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**مزود وكيلك.** تقول [وثيقة الخصوصية](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md) إن الوكيل المتصل قد يرسل الذكريات إلى مزود النموذج وفق سياسته.",
          "**فحص التحديثات.** مفعّل افتراضيًا، مرة يوميًا على الأكثر، لدى GitHub. وإذا كان `GH_TOKEN` أو `GITHUB_TOKEN` معرّفًا أرسله Engram مع الطلب، ويوقفه `ENGRAM_NO_UPDATE_CHECK=1`.",
          "**التوقيع على Windows.** تذكر [سياسة التوقيع](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md) أن الملفات المنشورة لنظام Windows غير موقّعة بعد بتوقيع Authenticode.",
          "**ميزات المشاركة.** تُخرج Git Sync وEngram Cloud وعنوان `ENGRAM_URL` البعيد وفحص التعارض الدلالي بيانات من الجهاز عند استخدامها.",
          "**تعديل إعدادات الوكيل.** يكتب `engram setup` إعدادات MCP والتكامل في ملفات وكيلك."
        ]
      },
      "overview": {
        "id": "what-is-engram",
        "title": "ما هو Engram؟",
        "content": [
          "**Engram ذاكرة وليس نموذجًا: يقرر الوكيل ما يستحق الحفظ، ويخزنه Engram ويبحث فيه بالبحث النصي الكامل في SQLite.** وتتاح البيانات نفسها عبر أدوات MCP وسطر الأوامر وواجهة HTTP محلية وواجهة طرفية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**الإصدارات والشيفرة المصدرية مجانية على GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS وLinux",
            "طريقة الحصول عليه": "`brew install gentleman-programming/tap/engram`"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "ملف zip من [الإصدارات](https://github.com/Gentleman-Programming/engram/releases) أو البناء بلغة Go"
          },
          {
            "الخيار": "ربط وكيل",
            "طريقة الحصول عليه": "`engram setup claude-code` (أو `codex` و`opencode` و`cursor` وغيرها)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[gentlemanprogramming.com/engram](https://gentlemanprogramming.com/engram/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram)، MIT"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول عليه": "[docs/privacy.md](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)"
          }
        ],
        "note": "يوصي المشروع في بيئات العمل بأحدث إصدار مستقر لا بإصدار مرشح."
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**الميزات كما يصفها المشروع.**"
        ],
        "items": [
          "**البحث والخط الزمني.** يبحث الوكيل في الملاحظات السابقة ثم يقرأ سياق الجلسة قبل الاعتماد عليها.",
          "**حسب المشروع.** ترتبط الذكريات بالمستودع الحالي، ويلزم طلب صريح للبحث في كل المشاريع.",
          "**إبراز التعارض.** تُعلَّم الذكريات المتصلة أو المتناقضة ليحكم عليها الوكيل.",
          "**عرض طرفي.** يتيح `engram tui` قراءة المحفوظ والبحث فيه."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Engram",
        "numberedItems": [
          "على macOS أو Linux ثبّت بالأمر `brew install gentleman-programming/tap/engram`، وعلى Windows استخدم ملف zip من صفحة الإصدارات.",
          "يبيّن `engram version --verbose` أي ملف تنفيذي تشغّله الطرفية.",
          "اربط وكيلك، مثل `engram setup claude-code`، ثم أعد تشغيله.",
          "اختياري: `ENGRAM_NO_UPDATE_CHECK=1` يوقف فحص التحديث اليومي."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "تغطي الإصدارات macOS وLinux وWindows على amd64 وarm64.",
          "لا توجد أرقام دنيا منشورة للذاكرة أو القرص؛ Engram برنامج واحد مع ملف SQLite."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "Engram ليس نموذجًا ولا يحتاج إلى نموذج محلي: يخزّن النص ويبحث فيه بـ SQLite.",
          "فحص التعارض الدلالي الاختياري يرسل الذكريات المقارَنة إلى المزوّد خلف أداة `claude` أو `opencode` التي تختارها."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "اطلب من وكيلك البحث في القرارات السابقة قبل تعديل وحدة برمجية.",
          "تصفّح المحفوظ بالأمر `engram tui`.",
          "ضع الأسرار داخل وسوم `<private>` لتُحذف قبل الحفظ، وتحقق من النتيجة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "منذ 3.10.0 لم يعد Claude Code وCodex يحمّلان الذكريات عند بدء الجلسة؛ يبحث الوكيل عند الحاجة أو عندما تطلب.",
          "تحديث البرنامج وحده: تطلب ملاحظات الإصدار تحديث إضافات الوكلاء أيضًا.",
          "افتراض أن `engram serve` العامل يعاد تشغيله بعد الترقية؛ أعد تشغيله بنفسك.",
          "بلاغ مفتوح: على Windows قد تفشل الكتابة بخطأ SQLite رقم 14 حتى إعادة التشغيل."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**يقول المشروع إن Engram بلا قياس عن بُعد ولا تحليلات ولا إعلانات، ويحفظ افتراضيًا في `~/.engram`.** وللحذف أزل هذا المجلد وأي نسخ زامنتها أو صدّرتها.",
          "تبدأ تكاملات Claude Code وCodex وPi والمزامنة السحابية التلقائية مفعّلة، لكن المشروع يقول إن شيئًا لا يُزامَن قبل ضبط خادم ورمز، ولا تُرفع إلا المشاريع المسجّلة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[claude-mem](/ar/power-local-llm/claude-mem-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / Apache-2.0",
            "الفرق الأساسي": "يلتقط الجلسات تلقائيًا ويلخصها بنموذج"
          },
          {
            "التطبيق": "[Basic Memory](/ar/power-local-llm/basic-memory-review)",
            "المنصات": "Mac وWindows وLinux والويب",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / AGPL-3.0",
            "الفرق الأساسي": "يحفظ الذاكرة في ملفات Markdown قابلة للتعديل"
          },
          {
            "التطبيق": "[Captain Memo](/ar/power-local-llm/captain-memo-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني لجهاز واحد / Apache-2.0",
            "الفرق الأساسي": "ذاكرة مشتركة بين عدة وكلاء برمجة"
          },
          {
            "التطبيق": "[Remembra](/ar/power-local-llm/remembra-review)",
            "المنصات": "Mac وLinux واستضافة ذاتية",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / MIT",
            "الفرق الأساسي": "مستضاف افتراضيًا مع خيار الاستضافة الذاتية"
          }
        ],
        "note": "اختر Engram لبرنامج صغير وملاحظات يكتبها الوكيل، وغيره إن أردت التقاطًا تلقائيًا أو ملفات Markdown قابلة للتعديل."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يلزم تشغيل خادم؟",
            "a": "ليس في الإعداد القياسي: يقول المشروع إن الوكلاء يتصلون مباشرة عبر MCP stdio."
          },
          {
            "q": "هل يمكن لفريق مشاركة الذاكرة؟",
            "a": "نعم عبر ملفات Git Sync أو Engram Cloud اختياري مستضاف ذاتيًا يكرر المشاريع المسجّلة."
          },
          {
            "q": "هل يمكن استثناء معلومة من الحفظ؟",
            "a": "يوثق المشروع وسوم `<private>` التي تُحذف قبل الحفظ. تحقق بنفسك قبل الاعتماد عليها مع الأسرار."
          },
          {
            "q": "هل هناك مشكلات معروفة على Windows؟",
            "a": "يصف بلاغ مفتوح فشل الكتابة بخطأ SQLite رقم 14 إلى حين إعادة التشغيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Engram المطورين المتنقلين بين وكلاء البرمجة ويريدون مخزنًا محليًا واحدًا للقرارات. افترض أن مزود النموذج قد يرى ما تحفظه، وتوقّع حاليًا ملفات غير موقّعة على Windows."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Engram](https://gentlemanprogramming.com/engram/): نظرة عامة والتثبيت.",
          "[مستودع GitHub](https://github.com/Gentleman-Programming/engram): ملف README والإصدارات والرخصة.",
          "[وثيقة الخصوصية](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md): الاتصالات ومسار البيانات.",
          "[سياسة التوقيع](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md): حالة توقيع Windows.",
          "[البلاغ 1937](https://github.com/Gentleman-Programming/engram/issues/1937): أخطاء الكتابة على Windows.",
          "[Release v3.10.0](https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0)",
          "[Installation](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة claude-mem](/ar/power-local-llm/claude-mem-review): ذاكرة جلسات تلقائية.",
          "[مراجعة Basic Memory](/ar/power-local-llm/basic-memory-review): ذاكرة Markdown عبر MCP.",
          "[مراجعة Captain Memo](/ar/power-local-llm/captain-memo-review): ذاكرة مشتركة لوكلاء البرمجة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات محلية أخرى."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Engram 리뷰: 코딩 에이전트가 함께 쓰는 로컬 메모리",
    "seoTitle": "Engram 리뷰: 코딩 에이전트가 함께 쓰는 로컬 메모리",
    "intro": "Engram은 AI 코딩 에이전트용 MIT 라이선스 무료 기억 도구로, [Gentleman Programming](https://gentlemanprogramming.com/engram/)의 Alan Buscaglia가 만들었습니다. 에이전트가 결정 사항과 수정 내용을 내 컴퓨터의 SQLite 파일에 저장하고 다음 세션에서 검색합니다. 3.10.0 버전은 2026년 12월 31일에 출시되었습니다.",
    "metaDescription": "Engram 리뷰: Go 프로그램 하나와 SQLite 파일로 Claude Code, Codex, Cursor 등 여러 에이전트가 기억을 공유합니다. MIT 라이선스.",
    "twitterDescription": "Engram 리뷰: Go 프로그램 하나와 SQLite 파일로 Claude Code, Codex, Cursor 등 여러 에이전트가 기억을 공유합니다. MIT 라이선스.",
    "audience": "코딩 에이전트가 프로젝트 결정을 기억하길 원하고 그 데이터가 어디로 갈 수 있는지 알고 싶은 개발자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Engram 리뷰",
    "targetKeywords": [
      "Engram 리뷰",
      "engram 코딩 에이전트 기억",
      "gentleman programming engram",
      "로컬 mcp 메모리 서버",
      "claude code codex 영구 기억"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**프로젝트에 따르면 Engram은 Node.js, Python, Docker 없이 단일 Go 프로그램으로 코딩 에이전트들에게 내 컴퓨터의 SQLite 파일에 저장되는 공유 메모리를 제공합니다.** 연결한 에이전트가 불러온 기억을 모델 제공업체에 보낼 수 있으므로 로컬 저장만으로 비공개가 보장되지는 않습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Engram을 써 볼 이유는 무엇인가요?",
        "answer": "Claude Code, Codex, Cursor 등이 기본적으로 내 컴퓨터에 저장되는 기억을 함께 쓸 수 있습니다(프로젝트 설명). 에이전트가 무엇을 전달하는지는 에이전트와 제공업체에 달려 있습니다.",
        "bullets": [
          "MIT 라이선스로 무료입니다.",
          "Go 단일 프로그램으로 Node.js, Python, Docker가 필요 없습니다.",
          "MCP로 에이전트와 연결됩니다."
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
        "label": "설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Engram란?",
        "anchor": "what-is-engram"
      },
      {
        "label": "다운로드",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "Engram 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 앱과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Engram은 AI 코딩 에이전트가 세션을 넘어 프로젝트 지식을 저장하고 검색하는 로컬 기억 서버입니다."
          },
          {
            "type": "plain-terms",
            "text": "코딩 도우미가 프로젝트 메모를 남기고 다음에 다시 찾아봅니다."
          }
        ],
        "items": [
          "유지 관리: 3.10.0은 2026년 12월 31일에 출시되었고 2027년 1월 1일에도 커밋이 있어 중단 경고는 없습니다.",
          "지원 에이전트: Claude Code, Codex, OpenCode, Gemini CLI, Cursor 등의 설정 명령 제공.",
          "공유는 선택 사항: Git Sync 파일 또는 자체 호스팅 Engram Cloud.",
          "Gentleman-Programming/engram 저장소에서 설치하세요. Engram이라는 이름의 제품은 또 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Engram를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트가 공개한 자료를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전에 확인할 것",
        "items": [
          "**에이전트의 제공업체.** [개인정보 문서](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)는 연결된 에이전트가 제공업체의 정책에 따라 기억을 보낼 수 있다고 밝힙니다.",
          "**업데이트 확인.** 기본으로 켜져 있고 하루 최대 한 번 GitHub에 요청합니다. `GH_TOKEN`이나 `GITHUB_TOKEN`이 설정되어 있으면 토큰도 함께 보냅니다. `ENGRAM_NO_UPDATE_CHECK=1`로 끕니다.",
          "**Windows 서명.** [코드 서명 정책](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md)에 따르면 배포 중인 Windows 실행 파일은 아직 Authenticode 서명이 없습니다.",
          "**공유 기능.** Git Sync, Engram Cloud, 원격 `ENGRAM_URL`, 의미 기반 충돌 검사는 사용할 때 데이터가 컴퓨터 밖으로 나갑니다.",
          "**에이전트 설정 변경.** `engram setup`은 에이전트 설정에 MCP와 연동 항목을 기록합니다."
        ]
      },
      "overview": {
        "id": "what-is-engram",
        "title": "Engram란?",
        "content": [
          "**Engram은 모델이 아니라 기억 저장소입니다. 무엇을 남길지는 에이전트가 정하고, Engram은 SQLite 전문 검색으로 저장하고 찾습니다.** 같은 데이터를 MCP 도구, 명령줄, 로컬 HTTP API, 터미널 화면으로 볼 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드",
        "content": [
          "**릴리스와 소스 코드는 GitHub에서 무료입니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS와 Linux",
            "받는 방법": "`brew install gentleman-programming/tap/engram`"
          },
          {
            "항목": "Windows",
            "받는 방법": "[릴리스](https://github.com/Gentleman-Programming/engram/releases)의 zip 또는 Go로 빌드"
          },
          {
            "항목": "에이전트 연결",
            "받는 방법": "`engram setup claude-code` (`codex`, `opencode`, `cursor` 등도 가능)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[gentlemanprogramming.com/engram](https://gentlemanprogramming.com/engram/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram), MIT"
          },
          {
            "항목": "개인정보",
            "받는 방법": "[docs/privacy.md](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md)"
          }
        ],
        "note": "프로젝트는 운영 환경에서 후보판이 아닌 최신 안정판을 권장합니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**프로젝트가 설명하는 기능입니다.**"
        ],
        "items": [
          "**검색과 타임라인.** 에이전트가 과거 기록을 찾고 앞뒤 맥락을 읽은 뒤 활용합니다.",
          "**프로젝트 구분.** 기억은 작업 중인 저장소에 연결되며 전체 검색은 명시해야 합니다.",
          "**충돌 표시.** 관련되거나 모순되는 기억을 에이전트가 판단하도록 알립니다.",
          "**터미널 보기.** `engram tui`로 저장 내용을 읽고 검색합니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Engram 설정 방법",
        "numberedItems": [
          "macOS와 Linux는 `brew install gentleman-programming/tap/engram`으로 설치하고, Windows는 릴리스 페이지의 zip을 사용합니다.",
          "`engram version --verbose`로 셸이 실행하는 파일을 확인합니다.",
          "`engram setup claude-code`처럼 에이전트를 연결한 뒤 재시작합니다.",
          "선택: `ENGRAM_NO_UPDATE_CHECK=1`로 하루 한 번의 업데이트 확인을 끕니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "릴리스는 amd64와 arm64의 macOS, Linux, Windows를 지원합니다.",
          "최소 메모리나 디스크 수치는 공개되어 있지 않으며, 단일 프로그램과 SQLite 파일로 동작합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "Engram은 모델이 아니며 로컬 모델도 필요 없습니다. SQLite로 텍스트를 저장하고 검색합니다.",
          "선택 기능인 의미 충돌 검사는 비교하는 기억을 선택한 `claude` 또는 `opencode` CLI의 제공업체로 보냅니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "모듈을 고치기 전에 에이전트에게 이전 결정을 검색하게 합니다.",
          "`engram tui`로 저장된 내용을 살펴봅니다.",
          "비밀 값은 `<private>` 태그로 감싸 저장 전에 제거되게 하고 결과를 확인합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "3.10.0부터 Claude Code와 Codex는 세션 시작 시 기억을 불러오지 않으며, 필요하거나 요청할 때 검색합니다.",
          "본체만 업데이트: 릴리스 노트는 에이전트 플러그인도 업데이트하라고 안내합니다.",
          "실행 중인 `engram serve`가 업그레이드 후 자동 재시작된다고 생각하기: 직접 재시작하세요.",
          "미해결 보고: Windows에서 재시작 전까지 SQLite 오류 14로 쓰기가 실패할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 Engram에는 원격 측정, 분석, 광고가 없고 기본적으로 `~/.engram`에 저장합니다.** 삭제하려면 이 폴더와 동기화·내보낸 사본을 지우십시오.",
          "Claude Code, Codex, Pi 연동은 클라우드 자동 동기화가 켜진 상태로 시작하지만, 프로젝트에 따르면 서버와 토큰을 설정하기 전에는 동기화되지 않고 등록한 프로젝트만 올라갑니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명입니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[claude-mem](/ko/power-local-llm/claude-mem-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / Apache-2.0",
            "주요 차이": "세션을 자동 기록하고 모델로 요약"
          },
          {
            "앱": "[Basic Memory](/ko/power-local-llm/basic-memory-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "가격 / 라이선스": "부분 유료 / AGPL-3.0",
            "주요 차이": "편집 가능한 Markdown 파일로 기억 보관"
          },
          {
            "앱": "[Captain Memo](/ko/power-local-llm/captain-memo-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "한 대는 무료 / Apache-2.0",
            "주요 차이": "여러 코딩 에이전트가 기억 공유"
          },
          {
            "앱": "[Remembra](/ko/power-local-llm/remembra-review)",
            "플랫폼": "Mac, Linux, 자체 호스팅",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "기본은 호스팅, 자체 호스팅 가능"
          }
        ],
        "note": "작은 단일 프로그램과 에이전트가 쓰는 메모를 원하면 Engram, 자동 기록이나 편집 가능한 Markdown이 필요하면 다른 도구를 고르십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "한국어 메모도 검색되나요?",
            "a": "프로젝트는 SQLite 전문 검색(FTS5)을 쓴다고 설명하지만 한국어 검색 정확도는 언급하지 않습니다. 한국어로 쓴다면 저장한 메모가 검색되는지 직접 확인하십시오."
          },
          {
            "q": "서버를 실행해야 하나요?",
            "a": "표준 설정에서는 필요 없습니다. 에이전트가 MCP stdio로 직접 연결한다고 설명합니다."
          },
          {
            "q": "팀이 기억을 공유할 수 있나요?",
            "a": "Git Sync 파일이나 선택형 자체 호스팅 Engram Cloud로 등록한 프로젝트를 복제할 수 있습니다."
          },
          {
            "q": "저장하지 않을 내용을 지정할 수 있나요?",
            "a": "저장 전에 제거되는 `<private>` 태그가 문서에 있습니다. 비밀 정보에 의존하기 전에 직접 결과를 확인하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Engram은 여러 코딩 에이전트를 오가며 결정 사항을 로컬 한곳에 모으려는 개발자에게 맞습니다. 저장한 내용은 모델 제공업체가 볼 수 있다고 가정하고, Windows에서는 당분간 서명되지 않은 파일이라는 점을 감안하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Engram 웹사이트](https://gentlemanprogramming.com/engram/): 개요와 설치.",
          "[GitHub 저장소](https://github.com/Gentleman-Programming/engram): README, 릴리스, 라이선스.",
          "[개인정보 문서](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md): 네트워크 연결과 데이터 흐름.",
          "[코드 서명 정책](https://github.com/Gentleman-Programming/engram/blob/main/docs/code-signing-policy.md): Windows 서명 상태.",
          "[이슈 1937](https://github.com/Gentleman-Programming/engram/issues/1937): Windows 쓰기 오류.",
          "[Release v3.10.0](https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0)",
          "[Installation](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[claude-mem 리뷰](/ko/power-local-llm/claude-mem-review): 자동 세션 기억.",
          "[Basic Memory 리뷰](/ko/power-local-llm/basic-memory-review): MCP로 쓰는 Markdown 기억.",
          "[Captain Memo 리뷰](/ko/power-local-llm/captain-memo-review): 코딩 에이전트 공유 기억.",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
