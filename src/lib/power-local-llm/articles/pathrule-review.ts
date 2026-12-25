// Pathrule Review: path-scoped memories, rules and skills for coding agents (Pathrule brand, Sertan Helvacı)
// Slug: pathrule-review
// Sources (all read 2026-12-25, no hands-on testing): pathrule.io (home, security, pricing, privacy-policy v1.6, terms-of-service,
// changelog), github.com/pathrule/pathrule (README, NOTICE, packages/cli README), npm @pathrule/cli (1.0.8, 2026-11-10), GitHub API.
// Prices are vendor-billed SaaS subscriptions in US dollars. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://www.pathrule.io",
    "nugget": {
      "angle": "without --local, prompts go to its cloud",
      "fact": "Plain pathrule setup signs in to Pathrule Cloud, where about the first 1,000 characters of a prompt are sent to rank notes; only setup --local keeps the store on the machine.",
      "sourceUrl": "https://www.pathrule.io/privacy-policy",
      "readDate": "2026-12-25"
    },
    "title": "Pathrule Review: Without --local, Prompts Go to Cloud",
    "seoTitle": "Pathrule Review: Without --local, Prompts Go to Cloud",
    "intro": "[Pathrule](https://www.pathrule.io) stores what a project has learned as memories, rules and skills attached to folders, and passes the relevant ones to a coding agent. This review rests on the official website, repository and policies, read on 25 December 2026; PromptQuorum has not installed or tested Pathrule.",
    "metaDescription": "Pathrule keeps project notes for coding agents. Local mode needs no account, but the CLI setup adds automatic hooks for Claude Code and Codex only.",
    "twitterDescription": "Pathrule review: project memory for coding agents. What stays local, what the cloud mode receives, which agents get notes automatically and what it costs.",
    "audience": "Developers who use a coding agent and want to keep project decisions between sessions, and need to know what stays on their machine.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Pathrule review",
    "targetKeywords": [
      "pathrule review",
      "pathrule cli",
      "pathrule local mode",
      "coding agent memory",
      "claude code memory tool",
      "agent rules per folder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pathrule is an Apache-2.0 tool that keeps notes, rules and skills per folder of your code and hands them to coding agents such as Claude Code and Codex.** **Only `pathrule setup --local` keeps that store on your machine; plain `pathrule setup` signs in to Pathrule Cloud, which receives prompt text to pick the notes.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Pathrule run locally?",
        "answer": "The knowledge store can: per the project, local mode needs no account and syncs nothing to Pathrule Cloud. The coding agent you connect still uses its own model provider.",
        "bullets": [
          "Needs Node.js 22.14.0 or newer on macOS, Linux or Windows.",
          "The project says no model runs on your machine in local mode; the open CLI does the matching.",
          "A local console (`pathrule ui`) shows the stored notes on 127.0.0.1."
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
        "label": "What Is Pathrule?",
        "anchor": "what-is-pathrule"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Pricing",
        "anchor": "pricing"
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
            "text": "Pathrule is a command-line tool and set of plugins that gives coding agents path-scoped project knowledge before or while they work."
          },
          {
            "type": "plain-terms",
            "text": "You correct your coding agent once, Pathrule files the lesson next to the code, and later sessions get it again."
          }
        ],
        "items": [
          "Version: CLI 1.0.8, released on 10 November 2026 (npm and GitHub), so no stale-project warning applies.",
          "Licence: the local foundation is Apache-2.0; team sync and the web console in Pathrule Cloud are proprietary.",
          "Price: the Solo plan is free and includes unlimited local workspaces.",
          "Telemetry: the maker says the CLI, MCP server and VS Code extension send no usage data.",
          "Maker: the Pathrule brand of Sertan Helvacı; the privacy policy gives a registered address in Türkiye."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or measured Pathrule. Its effect on cost or answer quality is not assessed here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**Decide between local and cloud mode before the first setup, and check which of your agents gets notes automatically.**",
        "items": [
          "What the short pitch leaves out: the CLI setup adds hooks, which deliver notes before the agent acts, for Claude Code and Codex. The [README](https://github.com/pathrule/pathrule) lists Cursor, GitHub Copilot and Windsurf as receiving notes when they call the MCP tool; a separate Cursor plugin in the repository also ships hooks.",
          "Known limits: the documents we read describe no setup with a locally hosted model, and the open-source 1.0 release is young (announced on 17 October 2026, per the [changelog](https://www.pathrule.io/changelog)).",
          "Be careful: in Cloud mode the [privacy policy](https://www.pathrule.io/privacy-policy) says about the first 1,000 characters of a prompt are sent for ranking, and up to 20 typed prompts at a time may go to a Cloudflare Workers AI model to find decisions worth saving. Setup also writes an MCP entry, hooks and its own rule files; CLAUDE.md and AGENTS.md are left as they are.",
          "Alternatives: [Claude-Mem](/power-local-llm/claude-mem-review), [LongMemory](/power-local-llm/longmemory-review) or [Memmy](/power-local-llm/memmy-agent-review).",
          "What this page adds: the local and cloud split, the difference between agents and the prices in one place."
        ],
        "note": "Read on 25 December 2026 from the project’s own documents."
      },
      "overview": {
        "id": "what-is-pathrule",
        "title": "What Is Pathrule?",
        "content": [
          "**Pathrule keeps three kinds of knowledge, matched to paths in your code: memories (decisions and pitfalls), rules (constraints the agent must follow) and skills (reusable procedures).** Notes are selected by path, scope and relevance and fitted to a budget per prompt.",
          "According to the project, a decision you state in a prompt or a lesson from a failing command is saved next to the code concerned, and edits are versioned. Claims tied to source files are held back when those files change."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Pathrule is installed from npm and set up inside a project folder.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "CLI",
            "How to get it": "`npm i -g @pathrule/cli`, then `pathrule setup --local`"
          },
          {
            "Option": "VS Code",
            "How to get it": "[Pathrule extension](https://marketplace.visualstudio.com/items?itemName=Pathrule.pathrule-vscode)"
          },
          {
            "Option": "Other MCP clients",
            "How to get it": "`npx -y @pathrule/mcp`"
          },
          {
            "Option": "Website",
            "How to get it": "[pathrule.io](https://www.pathrule.io)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub, Apache-2.0](https://github.com/pathrule/pathrule)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[pathrule.io/privacy-policy](https://www.pathrule.io/privacy-policy)"
          },
          {
            "Option": "Terms",
            "How to get it": "[Terms of Service](https://www.pathrule.io/terms-of-service)"
          }
        ],
        "note": "Run `pathrule doctor` afterwards to see what each agent receives, then restart the agent."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the [security page](https://www.pathrule.io/security), local mode needs no account and keeps knowledge in a local database under `~/.pathrule`, readable only by your user.** Moving it to the cloud requires a preview and a separate approval, and source code is not uploaded automatically.",
          "In Cloud mode your memories, rules and skills, plus task summaries and file paths from agent activity, are stored with the workspace on Cloudflare. Anthropic receives keywords, folder paths and up to six item titles per topic to name topics. Your coding agent’s own data handling stays governed by its provider."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. PromptQuorum has not inspected the code or the network traffic."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Pricing",
        "content": [
          "**Local use is free; paid plans add more Cloud AI Credits and team features.**"
        ],
        "columns": [
          "Plan",
          "Price",
          "What it adds"
        ],
        "rows": [
          {
            "Plan": "Solo",
            "Price": "Free",
            "What it adds": "One seat, unlimited local workspaces"
          },
          {
            "Plan": "Pro",
            "Price": "$19/month yearly, $24 monthly",
            "What it adds": "One person, more AI Credits"
          },
          {
            "Plan": "Team",
            "Price": "$15/seat yearly, $19 monthly",
            "What it adds": "From 2 seats, shared team knowledge"
          },
          {
            "Plan": "Enterprise",
            "Price": "On request",
            "What it adds": "Self-hosted deployment, SSO, audit logs"
          }
        ],
        "note": "Prices as listed on the [pricing page](https://www.pathrule.io/pricing) on 25 December 2026."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[Claude-Mem](/power-local-llm/claude-mem-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "A model writes notes from each session"
          },
          {
            "Tool": "[LongMemory](/power-local-llm/longmemory-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Self-hosted memory store for several AI tools"
          },
          {
            "Tool": "[Memmy](/power-local-llm/memmy-agent-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop agent with one memory from chats"
          }
        ],
        "note": "Check current licence and price on each project’s own page; none of them was tested against Pathrule."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "How reliable are the benchmark figures?",
            "a": "They are the maker’s own [PathruleBench](https://github.com/pathrule/benchmark): Claude Code against a CLAUDE.md file, with 55% lower cost a chain reported at 2,000 items. PromptQuorum has not reproduced it."
          },
          {
            "q": "Can I read and edit what was saved?",
            "a": "Yes. The CLI offers `pathrule search` and `memory list`, and `pathrule ui` opens a browser console for local knowledge."
          },
          {
            "q": "Can a team share notes without Pathrule Cloud?",
            "a": "Sharing across members is a Cloud feature. Self-hosted deployment is listed for the Enterprise plan, on terms set with sales."
          },
          {
            "q": "Do I have to run a model for Pathrule?",
            "a": "No. The project says none runs on your machine; your coding agent keeps its own model provider."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Pathrule suits developers who switch between coding agents and want project decisions kept per folder, especially with Claude Code or Codex. Use `--local` if prompt text must not reach a second cloud service, and choose another tool if you need a documented path with a locally hosted model or a CLI setup that also adds hooks for Cursor, Copilot or Windsurf."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Pathrule website](https://www.pathrule.io): product description, read 25 December 2026.",
          "[Pathrule repository](https://github.com/pathrule/pathrule): README and licence, read 25 December 2026.",
          "[Security page](https://www.pathrule.io/security): local and cloud data flow.",
          "[Privacy policy](https://www.pathrule.io/privacy-policy): prompt text, subprocessors and address.",
          "[Pricing page](https://www.pathrule.io/pricing): plans and limits.",
          "[Changelog](https://www.pathrule.io/changelog): 1.0 open-source announcement."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Claude-Mem Review](/power-local-llm/claude-mem-review): session memory for coding agents.",
          "[LongMemory Review](/power-local-llm/longmemory-review): self-hosted persistent memory.",
          "[Memmy Review](/power-local-llm/memmy-agent-review): a desktop agent with shared memory.",
          "[Local AI Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Pathrule Review: Without --local, Prompts Go to Cloud",
      "description": "Pathrule keeps project notes for coding agents. Local mode needs no account, but the CLI setup adds automatic hooks for Claude Code and Codex only.",
      "url": "https://www.promptquorum.com/power-local-llm/pathrule-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers evaluating a knowledge layer for coding agents"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Pathrule"
        },
        {
          "@type": "Thing",
          "name": "Coding agents"
        },
        {
          "@type": "Thing",
          "name": "Agent memory"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/pathrule-review"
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
          "name": "Pathrule Review",
          "item": "https://www.promptquorum.com/power-local-llm/pathrule-review"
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
    "title": "Pathrule Test: Ohne --local gehen Prompts in die Cloud",
    "seoTitle": "Pathrule Test: Ohne --local gehen Prompts in die Cloud",
    "intro": "[Pathrule](https://www.pathrule.io) speichert, was ein Projekt gelernt hat, als an Ordner gebundene Erinnerungen, Regeln und Skills und gibt die passenden an einen Coding-Agenten weiter. Grundlage sind die offizielle Website, das Repository und die Richtlinien, gelesen am 25. Dezember 2026; PromptQuorum hat Pathrule weder installiert noch getestet.",
    "metaDescription": "Pathrule bewahrt Projektwissen für Coding-Agenten auf. Lokal ist kein Konto nötig; das CLI-Setup richtet Hooks nur für Claude Code und Codex ein.",
    "twitterDescription": "Pathrule im Überblick: Projektgedächtnis für Coding-Agenten. Was lokal bleibt, was die Cloud erhält, welche Agenten Notizen automatisch bekommen und was es kostet.",
    "audience": "Entwickler, die einen Coding-Agenten nutzen, Projektentscheidungen über Sitzungen hinweg behalten wollen und wissen müssen, was auf dem eigenen Rechner bleibt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pathrule test",
    "targetKeywords": [
      "pathrule test",
      "pathrule cli",
      "pathrule lokaler modus",
      "coding agent gedächtnis",
      "claude code gedächtnis tool",
      "regeln pro ordner agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pathrule ist ein Werkzeug unter Apache-2.0, das Notizen, Regeln und Skills je Codeordner aufbewahrt und an Coding-Agenten wie Claude Code und Codex weitergibt.** **Nur `pathrule setup --local` hält diesen Speicher auf Ihrem Rechner; `pathrule setup` ohne Zusatz meldet Sie bei Pathrule Cloud an, die zur Auswahl der Notizen Prompt-Text erhält.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Pathrule lokal?",
        "answer": "Der Wissensspeicher kann es: Laut Projekt braucht der lokale Modus kein Konto und synchronisiert nichts mit Pathrule Cloud. Der angebundene Coding-Agent nutzt weiterhin seinen eigenen Modellanbieter.",
        "bullets": [
          "Voraussetzung ist Node.js 22.14.0 oder neuer unter macOS, Linux oder Windows.",
          "Laut Projekt läuft im lokalen Modus kein Modell auf Ihrem Rechner; die offene CLI übernimmt die Zuordnung.",
          "Eine lokale Konsole (`pathrule ui`) zeigt die Notizen unter 127.0.0.1."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Pathrule?",
        "anchor": "what-is-pathrule"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Preise",
        "anchor": "pricing"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "Pathrule ist ein Kommandozeilenwerkzeug mit Plugins, das Coding-Agenten pfadbezogenes Projektwissen vor oder während der Arbeit liefert."
          },
          {
            "type": "plain-terms",
            "text": "Sie korrigieren Ihren Coding-Agenten einmal, Pathrule legt die Lehre beim betroffenen Code ab, und spätere Sitzungen erhalten sie wieder."
          }
        ],
        "items": [
          "Version: CLI 1.0.8, veröffentlicht am 10. November 2026 (npm und GitHub); eine Warnung wegen Inaktivität entfällt.",
          "Lizenz: Die lokale Grundlage steht unter Apache-2.0; Team-Synchronisierung und Web-Konsole in Pathrule Cloud sind proprietär.",
          "Preis: Der Solo-Tarif ist kostenlos und enthält unbegrenzte lokale Workspaces.",
          "Telemetrie: Laut Anbieter senden CLI, MCP-Server und VS-Code-Erweiterung keine Nutzungsdaten.",
          "Anbieter: die Marke Pathrule von Sertan Helvacı; die Datenschutzerklärung nennt eine Anschrift in der Türkei."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Pathrule nicht installiert, ausgeführt oder gemessen. Wirkung auf Kosten oder Antwortqualität wird hier nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Entscheiden Sie vor dem ersten Setup zwischen lokalem und Cloud-Modus und prüfen Sie, welcher Ihrer Agenten die Notizen automatisch erhält.**",
        "items": [
          "Was die Kurzbeschreibung nicht zeigt: Das CLI-Setup richtet Hooks, die Notizen vor dem Handeln des Agenten liefern, für Claude Code und Codex ein. Laut [README](https://github.com/pathrule/pathrule) erhalten Cursor, GitHub Copilot und Windsurf die Notizen beim Aufruf des MCP-Werkzeugs; ein eigenes Cursor-Plugin im Repository bringt ebenfalls Hooks mit.",
          "Bekannte Grenzen: Die gelesenen Unterlagen beschreiben keine Einrichtung mit einem lokal betriebenen Modell, und die quelloffene Version 1.0 ist jung (laut [Changelog](https://www.pathrule.io/changelog) am 17. Oktober 2026 angekündigt).",
          "Vorsicht: Im Cloud-Modus werden laut [Datenschutzerklärung](https://www.pathrule.io/privacy-policy) etwa die ersten 1.000 Zeichen eines Prompts zur Sortierung gesendet, und jeweils bis zu 20 getippte Prompts können an ein Modell von Cloudflare Workers AI gehen, um merkenswerte Entscheidungen zu finden. Das Setup schreibt außerdem einen MCP-Eintrag, Hooks und eigene Regeldateien; CLAUDE.md und AGENTS.md bleiben unverändert.",
          "Alternativen: [Claude-Mem](/de/power-local-llm/claude-mem-review), [LongMemory](/de/power-local-llm/longmemory-review) oder [Memmy](/de/power-local-llm/memmy-agent-review).",
          "Was diese Seite ergänzt: die Trennung von lokal und Cloud, die Unterschiede zwischen Agenten und die Preise an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026 in den Unterlagen des Projekts."
      },
      "overview": {
        "id": "what-is-pathrule",
        "title": "Was ist Pathrule?",
        "content": [
          "**Pathrule führt drei Arten von Wissen, die Pfaden in Ihrem Code zugeordnet sind: Erinnerungen (Entscheidungen und Stolperfallen), Regeln (Vorgaben, die der Agent befolgen muss) und Skills (wiederverwendbare Abläufe).** Notizen werden nach Pfad, Geltungsbereich und Relevanz ausgewählt und in ein Budget je Prompt eingepasst.",
          "Laut Projekt wird eine in einem Prompt genannte Entscheidung oder eine Lehre aus einem fehlgeschlagenen Befehl beim betroffenen Code gespeichert, Änderungen sind versioniert. Aussagen, die an Quelldateien hängen, werden zurückgehalten, wenn sich diese ändern."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Pathrule wird über npm installiert und in einem Projektordner eingerichtet.**"
        ],
        "columns": [
          "Angebot",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Angebot": "CLI",
            "So erhalten Sie es": "`npm i -g @pathrule/cli`, dann `pathrule setup --local`"
          },
          {
            "Angebot": "VS Code",
            "So erhalten Sie es": "[Pathrule-Erweiterung](https://marketplace.visualstudio.com/items?itemName=Pathrule.pathrule-vscode)"
          },
          {
            "Angebot": "Andere MCP-Clients",
            "So erhalten Sie es": "`npx -y @pathrule/mcp`"
          },
          {
            "Angebot": "Website",
            "So erhalten Sie es": "[pathrule.io](https://www.pathrule.io)"
          },
          {
            "Angebot": "Quellcode",
            "So erhalten Sie es": "[GitHub, Apache-2.0](https://github.com/pathrule/pathrule)"
          },
          {
            "Angebot": "Datenschutz",
            "So erhalten Sie es": "[pathrule.io/privacy-policy](https://www.pathrule.io/privacy-policy)"
          },
          {
            "Angebot": "Bedingungen",
            "So erhalten Sie es": "[Nutzungsbedingungen](https://www.pathrule.io/terms-of-service)"
          }
        ],
        "note": "Mit `pathrule doctor` sehen Sie danach, was jeder Agent erhält; anschließend den Agenten neu starten."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Sicherheitsseite](https://www.pathrule.io/security) braucht der lokale Modus kein Konto und speichert das Wissen in einer lokalen Datenbank unter `~/.pathrule`, die nur Ihr Benutzer lesen kann.** Eine Übertragung in die Cloud verlangt eine Vorschau und eine gesonderte Freigabe; Quellcode wird nicht automatisch hochgeladen.",
          "Im Cloud-Modus liegen Erinnerungen, Regeln und Skills sowie Aufgabenzusammenfassungen und Dateipfade aus der Agentenaktivität im Workspace bei Cloudflare. Anthropic erhält zur Benennung von Themen Stichwörter, Ordnerpfade und bis zu sechs Titel je Thema. Für die Daten Ihres Coding-Agenten gilt weiterhin dessen Anbieter."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Anbieters. PromptQuorum hat weder Code noch Netzwerkverkehr geprüft."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preise",
        "content": [
          "**Die lokale Nutzung ist kostenlos; Bezahltarife bringen mehr Cloud-AI-Credits und Teamfunktionen.**"
        ],
        "columns": [
          "Tarif",
          "Preis",
          "Zusätzlich"
        ],
        "rows": [
          {
            "Tarif": "Solo",
            "Preis": "Kostenlos",
            "Zusätzlich": "Ein Platz, lokale Workspaces unbegrenzt"
          },
          {
            "Tarif": "Pro",
            "Preis": "$19/Monat jährlich, $24 monatlich",
            "Zusätzlich": "Eine Person, mehr AI-Credits"
          },
          {
            "Tarif": "Team",
            "Preis": "$15/Platz jährlich, $19 monatlich",
            "Zusätzlich": "Ab 2 Plätzen, geteiltes Teamwissen"
          },
          {
            "Tarif": "Enterprise",
            "Preis": "Auf Anfrage",
            "Zusätzlich": "Self-Hosting, SSO, Audit-Logs"
          }
        ],
        "note": "Stand der [Preisseite](https://www.pathrule.io/pricing) am 25. Dezember 2026. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Werkzeug",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[Claude-Mem](/de/power-local-llm/claude-mem-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Apache-2.0",
            "Wichtigster Unterschied": "Ein Modell schreibt Notizen aus Sitzungen"
          },
          {
            "Werkzeug": "[LongMemory](/de/power-local-llm/longmemory-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Selbst gehosteter Speicher für mehrere Tools"
          },
          {
            "Werkzeug": "[Memmy](/de/power-local-llm/memmy-agent-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-Agent mit Gedächtnis aus Chats"
          }
        ],
        "note": "Aktuelle Lizenz und Preise stehen auf den Projektseiten; keines wurde gegen Pathrule getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Wie belastbar sind die Benchmark-Zahlen?",
            "a": "Es ist der eigene [PathruleBench](https://github.com/pathrule/benchmark) des Anbieters: Claude Code gegen eine CLAUDE.md-Datei, mit angegebenen 55% geringeren Kosten je Kette bei 2.000 Einträgen. PromptQuorum hat ihn nicht nachgestellt."
          },
          {
            "q": "Kann ich Gespeichertes lesen und bearbeiten?",
            "a": "Ja. Die CLI bietet `pathrule search` und `memory list`, und `pathrule ui` öffnet eine Browser-Konsole für lokales Wissen."
          },
          {
            "q": "Kann ein Team Notizen ohne Pathrule Cloud teilen?",
            "a": "Das Teilen zwischen Mitgliedern ist eine Cloud-Funktion. Self-Hosting ist beim Enterprise-Tarif aufgeführt, zu Konditionen mit dem Vertrieb."
          },
          {
            "q": "Muss ich für Pathrule ein Modell betreiben?",
            "a": "Nein. Laut Projekt läuft keines auf Ihrem Rechner; Ihr Coding-Agent behält seinen Modellanbieter."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Pathrule passt zu Entwicklern, die zwischen Coding-Agenten wechseln und Projektentscheidungen je Ordner behalten wollen, vor allem mit Claude Code oder Codex. Nutzen Sie `--local`, wenn Prompt-Text keinen zweiten Cloud-Dienst erreichen darf, und wählen Sie ein anderes Werkzeug, wenn Sie einen dokumentierten Weg mit lokal betriebenem Modell oder ein CLI-Setup mit Hooks auch für Cursor, Copilot oder Windsurf brauchen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Pathrule-Website](https://www.pathrule.io): Produktbeschreibung, gelesen am 25. Dezember 2026.",
          "[Pathrule-Repository](https://github.com/pathrule/pathrule): README und Lizenz, gelesen am 25. Dezember 2026.",
          "[Sicherheitsseite](https://www.pathrule.io/security): Datenfluss lokal und Cloud.",
          "[Datenschutzerklärung](https://www.pathrule.io/privacy-policy): Prompt-Text, Unterauftragnehmer und Anschrift.",
          "[Preisseite](https://www.pathrule.io/pricing): Tarife und Grenzen.",
          "[Changelog](https://www.pathrule.io/changelog): Ankündigung der quelloffenen Version 1.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Claude-Mem Test](/de/power-local-llm/claude-mem-review): Sitzungsgedächtnis für Coding-Agenten.",
          "[LongMemory Test](/de/power-local-llm/longmemory-review): selbst gehosteter Dauerspeicher.",
          "[Memmy Test](/de/power-local-llm/memmy-agent-review): Desktop-Agent mit gemeinsamem Gedächtnis.",
          "[Verzeichnis für lokale KI-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Pathrule : sans --local, vos prompts vont dans le cloud",
    "seoTitle": "Pathrule : sans --local, les prompts vont au cloud",
    "intro": "[Pathrule](https://www.pathrule.io) enregistre ce qu’un projet a appris sous forme de mémoires, règles et skills rattachés à des dossiers, et transmet les éléments utiles à un agent de code. Cet article s’appuie sur le site, le dépôt et les politiques officiels, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Pathrule.",
    "metaDescription": "Pathrule garde le savoir d’un projet pour les agents de code. Sans compte en mode local ; le CLI n’ajoute de hooks que pour Claude Code et Codex.",
    "twitterDescription": "Pathrule : mémoire de projet pour agents de code. Ce qui reste local, ce que reçoit le cloud, quels agents reçoivent les notes et à quel prix.",
    "audience": "Développeurs qui utilisent un agent de code, veulent garder les décisions du projet d’une session à l’autre et savoir ce qui reste sur leur machine.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pathrule avis",
    "targetKeywords": [
      "pathrule avis",
      "pathrule cli",
      "pathrule mode local",
      "mémoire agent de code",
      "outil mémoire claude code",
      "règles par dossier agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pathrule est un outil sous Apache-2.0 qui conserve notes, règles et skills par dossier de code et les remet à des agents tels que Claude Code et Codex.** **Seul `pathrule setup --local` garde ce stock sur votre machine ; `pathrule setup` seul vous connecte à Pathrule Cloud, qui reçoit du texte de prompt pour choisir les notes.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Pathrule fonctionne-t-il en local ?",
        "answer": "Le stock de connaissances, oui : selon le projet, le mode local n’exige aucun compte et ne synchronise rien avec Pathrule Cloud. L’agent connecté continue d’utiliser son propre fournisseur de modèle.",
        "bullets": [
          "Il faut Node.js 22.14.0 ou plus récent, sous macOS, Linux ou Windows.",
          "Selon le projet, aucun modèle ne tourne sur votre machine en mode local ; le CLI ouvert fait la correspondance.",
          "Une console locale (`pathrule ui`) affiche les notes sur 127.0.0.1."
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
        "label": "Qu’est-ce que Pathrule ?",
        "anchor": "what-is-pathrule"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Tarifs",
        "anchor": "pricing"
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
            "text": "Pathrule est un outil en ligne de commande, avec des plugins, qui fournit aux agents de code un savoir de projet lié aux chemins avant ou pendant leur travail."
          },
          {
            "type": "plain-terms",
            "text": "Vous corrigez votre agent une fois, Pathrule range la leçon à côté du code, et les sessions suivantes la reçoivent."
          }
        ],
        "items": [
          "Version : CLI 1.0.8, publiée le 10 novembre 2026 (npm et GitHub) : aucun avertissement d’inactivité.",
          "Licence : le socle local est sous Apache-2.0 ; la synchronisation d’équipe et la console web de Pathrule Cloud sont propriétaires.",
          "Prix : l’offre Solo est gratuite et comprend des espaces de travail locaux illimités.",
          "Télémétrie : l’éditeur indique que le CLI, le serveur MCP et l’extension VS Code n’envoient aucune donnée d’usage.",
          "Éditeur : la marque Pathrule de Sertan Helvacı ; la politique de confidentialité donne une adresse en Turquie."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas installé, exécuté ni mesuré Pathrule. Son effet sur les coûts ou la qualité des réponses n’est pas évalué ici."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "content": "**Choisissez le mode local ou cloud avant la première configuration et vérifiez lequel de vos agents reçoit les notes automatiquement.**",
        "items": [
          "Ce que la présentation courte ne dit pas : la configuration par CLI ajoute les hooks, qui remettent les notes avant que l’agent agisse, pour Claude Code et Codex. Le [README](https://github.com/pathrule/pathrule) indique que Cursor, GitHub Copilot et Windsurf reçoivent les notes en appelant l’outil MCP ; un plugin Cursor distinct du dépôt contient aussi des hooks.",
          "Limites connues : la documentation consultée ne décrit aucune configuration avec un modèle hébergé localement, et la version open source 1.0 est récente (annoncée le 17 octobre 2026 dans le [journal des changements](https://www.pathrule.io/changelog)).",
          "Prudence : en mode cloud, la [politique de confidentialité](https://www.pathrule.io/privacy-policy) indique qu’environ les 1 000 premiers caractères d’un prompt sont envoyés pour le classement, et que jusqu’à 20 prompts saisis à la fois peuvent aller à un modèle Cloudflare Workers AI pour repérer les décisions à garder. La configuration écrit aussi une entrée MCP, des hooks et ses propres fichiers de règles ; CLAUDE.md et AGENTS.md restent inchangés.",
          "Alternatives : [Claude-Mem](/fr/power-local-llm/claude-mem-review), [LongMemory](/fr/power-local-llm/longmemory-review) ou [Memmy](/fr/power-local-llm/memmy-agent-review).",
          "Ce que cette page ajoute : la séparation entre local et cloud, les écarts entre agents et les prix au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 dans les documents du projet."
      },
      "overview": {
        "id": "what-is-pathrule",
        "title": "Qu’est-ce que Pathrule ?",
        "content": [
          "**Pathrule gère trois types de savoir rattachés à des chemins de votre code : les mémoires (décisions et pièges), les règles (contraintes que l’agent doit suivre) et les skills (procédures réutilisables).** Les notes sont choisies selon le chemin, la portée et la pertinence, dans un budget par prompt.",
          "Selon le projet, une décision énoncée dans un prompt ou une leçon tirée d’une commande en échec est enregistrée près du code concerné, et les modifications sont versionnées. Les affirmations liées à des fichiers sources sont retenues quand ces fichiers changent."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Pathrule s’installe depuis npm puis se configure dans un dossier de projet.**"
        ],
        "columns": [
          "Élément",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Élément": "CLI",
            "Comment l’obtenir": "`npm i -g @pathrule/cli`, puis `pathrule setup --local`"
          },
          {
            "Élément": "VS Code",
            "Comment l’obtenir": "[Extension Pathrule](https://marketplace.visualstudio.com/items?itemName=Pathrule.pathrule-vscode)"
          },
          {
            "Élément": "Autres clients MCP",
            "Comment l’obtenir": "`npx -y @pathrule/mcp`"
          },
          {
            "Élément": "Site web",
            "Comment l’obtenir": "[pathrule.io](https://www.pathrule.io)"
          },
          {
            "Élément": "Code source",
            "Comment l’obtenir": "[GitHub, Apache-2.0](https://github.com/pathrule/pathrule)"
          },
          {
            "Élément": "Confidentialité",
            "Comment l’obtenir": "[pathrule.io/privacy-policy](https://www.pathrule.io/privacy-policy)"
          },
          {
            "Élément": "Conditions",
            "Comment l’obtenir": "[Conditions d’utilisation](https://www.pathrule.io/terms-of-service)"
          }
        ],
        "note": "Lancez ensuite `pathrule doctor` pour voir ce que reçoit chaque agent, puis redémarrez l’agent."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la [page sécurité](https://www.pathrule.io/security), le mode local n’exige aucun compte et conserve le savoir dans une base locale sous `~/.pathrule`, lisible par votre seul utilisateur.** Le passage vers le cloud demande un aperçu et un accord distinct, et le code source n’est pas envoyé automatiquement.",
          "En mode cloud, mémoires, règles et skills, ainsi que les résumés de tâches et chemins de fichiers de l’activité de l’agent, sont stockés avec l’espace de travail chez Cloudflare. Anthropic reçoit des mots-clés, des chemins de dossiers et jusqu’à six titres par sujet pour nommer les sujets. Les données de votre agent restent régies par son fournisseur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur. PromptQuorum n’a inspecté ni le code ni le trafic réseau."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Tarifs",
        "content": [
          "**L’usage local est gratuit ; les offres payantes ajoutent des crédits IA cloud et des fonctions d’équipe.**"
        ],
        "columns": [
          "Offre",
          "Prix",
          "Ce qu’elle ajoute"
        ],
        "rows": [
          {
            "Offre": "Solo",
            "Prix": "Gratuit",
            "Ce qu’elle ajoute": "Une place, espaces locaux illimités"
          },
          {
            "Offre": "Pro",
            "Prix": "$19/mois annuel, $24 mensuel",
            "Ce qu’elle ajoute": "Une personne, plus de crédits IA"
          },
          {
            "Offre": "Team",
            "Prix": "$15/place annuel, $19 mensuel",
            "Ce qu’elle ajoute": "Dès 2 places, savoir d’équipe partagé"
          },
          {
            "Offre": "Enterprise",
            "Prix": "Sur demande",
            "Ce qu’elle ajoute": "Auto-hébergement, SSO, journaux d’audit"
          }
        ],
        "note": "Tarifs de la [page prix](https://www.pathrule.io/pricing) au 25 décembre 2026. Prix en dollars US ; les prix en France peuvent varier."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[Claude-Mem](/fr/power-local-llm/claude-mem-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / Apache-2.0",
            "Différence principale": "Un modèle rédige les notes de session"
          },
          {
            "Outil": "[LongMemory](/fr/power-local-llm/longmemory-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Mémoire auto-hébergée pour plusieurs outils"
          },
          {
            "Outil": "[Memmy](/fr/power-local-llm/memmy-agent-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent de bureau, mémoire tirée des chats"
          }
        ],
        "note": "Vérifiez licence et prix actuels sur la page de chaque projet ; aucun n’a été comparé à Pathrule par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Que valent les chiffres du benchmark ?",
            "a": "Il s’agit du [PathruleBench](https://github.com/pathrule/benchmark) de l’éditeur : Claude Code face à un fichier CLAUDE.md, avec 55% de coût en moins par chaîne annoncés à 2 000 éléments. PromptQuorum ne l’a pas reproduit."
          },
          {
            "q": "Puis-je lire et modifier ce qui a été enregistré ?",
            "a": "Oui. Le CLI propose `pathrule search` et `memory list`, et `pathrule ui` ouvre une console dans le navigateur pour le savoir local."
          },
          {
            "q": "Une équipe peut-elle partager ses notes sans Pathrule Cloud ?",
            "a": "Le partage entre membres est une fonction cloud. L’auto-hébergement figure dans l’offre Enterprise, à des conditions fixées avec le service commercial."
          },
          {
            "q": "Faut-il faire tourner un modèle pour Pathrule ?",
            "a": "Non. Selon le projet, aucun ne tourne sur votre machine ; votre agent garde son fournisseur de modèle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Pathrule convient aux développeurs qui passent d’un agent de code à l’autre et veulent garder les décisions du projet par dossier, surtout avec Claude Code ou Codex. Utilisez `--local` si le texte des prompts ne doit pas atteindre un second service cloud, et choisissez un autre outil si vous avez besoin d’un parcours documenté avec un modèle local ou d’une configuration CLI avec hooks aussi pour Cursor, Copilot ou Windsurf."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Pathrule](https://www.pathrule.io) : description du produit, consulté le 25 décembre 2026.",
          "[Dépôt Pathrule](https://github.com/pathrule/pathrule) : README et licence, consulté le 25 décembre 2026.",
          "[Page sécurité](https://www.pathrule.io/security) : flux de données local et cloud.",
          "[Politique de confidentialité](https://www.pathrule.io/privacy-policy) : texte des prompts, sous-traitants et adresse.",
          "[Page prix](https://www.pathrule.io/pricing) : offres et limites.",
          "[Journal des changements](https://www.pathrule.io/changelog) : annonce de la version open source 1.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Claude-Mem](/fr/power-local-llm/claude-mem-review) : mémoire de session pour agents de code.",
          "[Avis LongMemory](/fr/power-local-llm/longmemory-review) : mémoire persistante auto-hébergée.",
          "[Avis Memmy](/fr/power-local-llm/memmy-agent-review) : agent de bureau à mémoire partagée.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    "title": "Pathrule: sin --local, tus prompts van a la nube",
    "seoTitle": "Pathrule: sin --local, tus prompts van a la nube",
    "intro": "[Pathrule](https://www.pathrule.io) guarda lo que un proyecto ha aprendido como memorias, reglas y skills vinculadas a carpetas, y entrega las relevantes a un agente de programación. Esta reseña se basa en la web, el repositorio y las políticas oficiales, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Pathrule.",
    "metaDescription": "Pathrule guarda el conocimiento de un proyecto para agentes de código. El modo local no pide cuenta; la CLI solo añade hooks para Claude Code y Codex.",
    "twitterDescription": "Pathrule: memoria de proyecto para agentes de programación. Qué queda en local, qué recibe la nube, qué agentes reciben las notas y cuánto cuesta.",
    "audience": "Desarrolladores que usan un agente de programación, quieren conservar las decisiones del proyecto entre sesiones y saber qué se queda en su equipo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pathrule reseña",
    "targetKeywords": [
      "pathrule reseña",
      "pathrule cli",
      "pathrule modo local",
      "memoria para agentes de código",
      "herramienta memoria claude code",
      "reglas por carpeta agente"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pathrule es una herramienta con licencia Apache-2.0 que guarda notas, reglas y skills por carpeta de código y las entrega a agentes como Claude Code y Codex.** **Solo `pathrule setup --local` mantiene ese almacén en tu equipo; `pathrule setup` sin más inicia sesión en Pathrule Cloud, que recibe texto de tus prompts para elegir las notas.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Pathrule funciona en local?",
        "answer": "El almacén de conocimiento sí: según el proyecto, el modo local no pide cuenta ni sincroniza nada con Pathrule Cloud. El agente conectado sigue usando su propio proveedor de modelos.",
        "bullets": [
          "Requiere Node.js 22.14.0 o posterior en macOS, Linux o Windows.",
          "Según el proyecto, en modo local no se ejecuta ningún modelo en tu equipo; la CLI abierta hace la selección.",
          "Una consola local (`pathrule ui`) muestra las notas en 127.0.0.1."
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
        "label": "¿Qué es Pathrule?",
        "anchor": "what-is-pathrule"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Precios",
        "anchor": "pricing"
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
            "text": "Pathrule es una herramienta de línea de comandos con plugins que da a los agentes de programación conocimiento del proyecto por rutas, antes o mientras trabajan."
          },
          {
            "type": "plain-terms",
            "text": "Corriges a tu agente una vez, Pathrule archiva la lección junto al código y las sesiones siguientes la vuelven a recibir."
          }
        ],
        "items": [
          "Versión: CLI 1.0.8, publicada el 10 de noviembre de 2026 (npm y GitHub), así que no corresponde aviso de inactividad.",
          "Licencia: la base local es Apache-2.0; la sincronización de equipo y la consola web de Pathrule Cloud son propietarias.",
          "Precio: el plan Solo es gratuito e incluye espacios de trabajo locales ilimitados.",
          "Telemetría: el fabricante afirma que la CLI, el servidor MCP y la extensión de VS Code no envían datos de uso.",
          "Fabricante: la marca Pathrule de Sertan Helvacı; la política de privacidad indica una dirección en Turquía."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido Pathrule. Aquí no se evalúa su efecto en el coste ni en la calidad de las respuestas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Decide entre modo local y nube antes de la primera configuración y comprueba cuál de tus agentes recibe las notas automáticamente.**",
        "items": [
          "Lo que no cuenta la presentación breve: la configuración por CLI añade los hooks, que entregan las notas antes de que el agente actúe, para Claude Code y Codex. El [README](https://github.com/pathrule/pathrule) indica que Cursor, GitHub Copilot y Windsurf las reciben al llamar a la herramienta MCP; un plugin de Cursor aparte en el repositorio también incluye hooks.",
          "Límites conocidos: la documentación consultada no describe ninguna configuración con un modelo alojado en local, y la versión de código abierto 1.0 es reciente (anunciada el 17 de octubre de 2026 según el [registro de cambios](https://www.pathrule.io/changelog)).",
          "Precaución: en modo nube, la [política de privacidad](https://www.pathrule.io/privacy-policy) dice que se envían aproximadamente los primeros 1,000 caracteres de un prompt para ordenar las notas, y que hasta 20 prompts escritos a la vez pueden ir a un modelo de Cloudflare Workers AI para detectar decisiones que conviene guardar. La configuración también escribe una entrada MCP, hooks y sus propios archivos de reglas; CLAUDE.md y AGENTS.md no se tocan.",
          "Alternativas: [Claude-Mem](/es/power-local-llm/claude-mem-review), [LongMemory](/es/power-local-llm/longmemory-review) o [Memmy](/es/power-local-llm/memmy-agent-review).",
          "Lo que añade esta página: la división entre local y nube, las diferencias entre agentes y los precios en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026 en los documentos del proyecto."
      },
      "overview": {
        "id": "what-is-pathrule",
        "title": "¿Qué es Pathrule?",
        "content": [
          "**Pathrule gestiona tres tipos de conocimiento vinculados a rutas de tu código: memorias (decisiones y trampas), reglas (restricciones que el agente debe cumplir) y skills (procedimientos reutilizables).** Las notas se eligen por ruta, alcance y relevancia, dentro de un presupuesto por prompt.",
          "Según el proyecto, una decisión que expresas en un prompt o una lección de un comando fallido se guarda junto al código afectado, y los cambios quedan versionados. Las afirmaciones ligadas a archivos fuente se retienen cuando esos archivos cambian."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Pathrule se instala desde npm y se configura dentro de la carpeta de un proyecto.**"
        ],
        "columns": [
          "Elemento",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Elemento": "CLI",
            "Cómo conseguirlo": "`npm i -g @pathrule/cli` y luego `pathrule setup --local`"
          },
          {
            "Elemento": "VS Code",
            "Cómo conseguirlo": "[Extensión Pathrule](https://marketplace.visualstudio.com/items?itemName=Pathrule.pathrule-vscode)"
          },
          {
            "Elemento": "Otros clientes MCP",
            "Cómo conseguirlo": "`npx -y @pathrule/mcp`"
          },
          {
            "Elemento": "Sitio web",
            "Cómo conseguirlo": "[pathrule.io](https://www.pathrule.io)"
          },
          {
            "Elemento": "Código fuente",
            "Cómo conseguirlo": "[GitHub, Apache-2.0](https://github.com/pathrule/pathrule)"
          },
          {
            "Elemento": "Privacidad",
            "Cómo conseguirlo": "[pathrule.io/privacy-policy](https://www.pathrule.io/privacy-policy)"
          },
          {
            "Elemento": "Condiciones",
            "Cómo conseguirlo": "[Términos del servicio](https://www.pathrule.io/terms-of-service)"
          }
        ],
        "note": "Después ejecuta `pathrule doctor` para ver qué recibe cada agente y reinicia el agente."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [página de seguridad](https://www.pathrule.io/security), el modo local no pide cuenta y guarda el conocimiento en una base de datos local en `~/.pathrule`, legible solo por tu usuario.** Pasarlo a la nube exige una vista previa y una aprobación aparte, y el código fuente no se sube automáticamente.",
          "En modo nube, las memorias, reglas y skills, junto con los resúmenes de tareas y las rutas de archivos de la actividad del agente, se guardan con el espacio de trabajo en Cloudflare. Anthropic recibe palabras clave, rutas de carpetas y hasta seis títulos por tema para nombrar temas. Los datos de tu agente siguen regidos por su proveedor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante. PromptQuorum no ha inspeccionado el código ni el tráfico de red."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Precios",
        "content": [
          "**El uso local es gratuito; los planes de pago añaden más créditos de IA en la nube y funciones de equipo.**"
        ],
        "columns": [
          "Plan",
          "Precio",
          "Qué añade"
        ],
        "rows": [
          {
            "Plan": "Solo",
            "Precio": "Gratis",
            "Qué añade": "Una plaza, espacios locales ilimitados"
          },
          {
            "Plan": "Pro",
            "Precio": "$19/mes anual, $24 mensual",
            "Qué añade": "Una persona, más créditos de IA"
          },
          {
            "Plan": "Team",
            "Precio": "$15/plaza anual, $19 mensual",
            "Qué añade": "Desde 2 plazas, conocimiento compartido"
          },
          {
            "Plan": "Enterprise",
            "Precio": "A consultar",
            "Qué añade": "Autoalojamiento, SSO, registros de auditoría"
          }
        ],
        "note": "Según la [página de precios](https://www.pathrule.io/pricing) el 25 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[Claude-Mem](/es/power-local-llm/claude-mem-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / Apache-2.0",
            "Diferencia principal": "Un modelo redacta notas de cada sesión"
          },
          {
            "Herramienta": "[LongMemory](/es/power-local-llm/longmemory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Memoria autoalojada para varias herramientas"
          },
          {
            "Herramienta": "[Memmy](/es/power-local-llm/memmy-agent-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Agente de escritorio con memoria de chats"
          }
        ],
        "note": "Comprueba licencia y precio actuales en la página de cada proyecto; ninguno se ha probado frente a Pathrule."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Son fiables las cifras del benchmark?",
            "a": "Es el [PathruleBench](https://github.com/pathrule/benchmark) del propio fabricante: Claude Code frente a un archivo CLAUDE.md, con un 55% menos de coste por cadena declarado con 2,000 elementos. PromptQuorum no lo ha reproducido."
          },
          {
            "q": "¿Puedo leer y editar lo guardado?",
            "a": "Sí. La CLI ofrece `pathrule search` y `memory list`, y `pathrule ui` abre una consola en el navegador para el conocimiento local."
          },
          {
            "q": "¿Puede un equipo compartir notas sin Pathrule Cloud?",
            "a": "Compartir entre miembros es una función de la nube. El autoalojamiento aparece en el plan Enterprise, con condiciones que fija el equipo comercial."
          },
          {
            "q": "¿Tengo que ejecutar un modelo para Pathrule?",
            "a": "No. Según el proyecto, ninguno se ejecuta en tu equipo; tu agente mantiene su proveedor de modelos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Pathrule encaja con desarrolladores que alternan agentes de programación y quieren conservar las decisiones del proyecto por carpeta, sobre todo con Claude Code o Codex. Usa `--local` si el texto de los prompts no debe llegar a un segundo servicio en la nube, y elige otra herramienta si necesitas una vía documentada con un modelo local o una configuración por CLI con hooks también para Cursor, Copilot o Windsurf."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Pathrule](https://www.pathrule.io): descripción del producto, consultada el 25 de diciembre de 2026.",
          "[Repositorio de Pathrule](https://github.com/pathrule/pathrule): README y licencia, consultado el 25 de diciembre de 2026.",
          "[Página de seguridad](https://www.pathrule.io/security): flujo de datos en local y en la nube.",
          "[Política de privacidad](https://www.pathrule.io/privacy-policy): texto de prompts, subencargados y dirección.",
          "[Página de precios](https://www.pathrule.io/pricing): planes y límites.",
          "[Registro de cambios](https://www.pathrule.io/changelog): anuncio de la versión 1.0 de código abierto."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Claude-Mem](/es/power-local-llm/claude-mem-review): memoria de sesión para agentes.",
          "[Reseña de LongMemory](/es/power-local-llm/longmemory-review): memoria persistente autoalojada.",
          "[Reseña de Memmy](/es/power-local-llm/memmy-agent-review): agente de escritorio con memoria compartida.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "Pathrule: sem --local, seus prompts vão para a nuvem",
    "seoTitle": "Pathrule: sem --local, os prompts vão para a nuvem",
    "intro": "O [Pathrule](https://www.pathrule.io) guarda o que um projeto aprendeu como memórias, regras e skills ligadas a pastas e entrega as relevantes a um agente de código. Esta análise se baseia no site, no repositório e nas políticas oficiais, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Pathrule.",
    "metaDescription": "O Pathrule guarda o conhecimento de um projeto para agentes de código. O modo local dispensa conta; a CLI só adiciona hooks ao Claude Code e Codex.",
    "twitterDescription": "Pathrule: memória de projeto para agentes de código. O que fica local, o que a nuvem recebe, quais agentes recebem as notas e quanto custa.",
    "audience": "Desenvolvedores que usam um agente de código, querem manter as decisões do projeto entre sessões e saber o que fica na própria máquina.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pathrule análise",
    "targetKeywords": [
      "pathrule análise",
      "pathrule cli",
      "pathrule modo local",
      "memória para agentes de código",
      "ferramenta memória claude code",
      "regras por pasta agente"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Pathrule é uma ferramenta sob Apache-2.0 que guarda notas, regras e skills por pasta de código e as entrega a agentes como Claude Code e Codex.** **Só `pathrule setup --local` mantém esse acervo na sua máquina; `pathrule setup` sozinho faz login no Pathrule Cloud, que recebe texto dos prompts para escolher as notas.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Pathrule roda localmente?",
        "answer": "O acervo de conhecimento, sim: segundo o projeto, o modo local dispensa conta e não sincroniza nada com o Pathrule Cloud. O agente conectado continua usando o próprio provedor de modelo.",
        "bullets": [
          "Exige Node.js 22.14.0 ou mais novo em macOS, Linux ou Windows.",
          "Segundo o projeto, no modo local nenhum modelo roda na sua máquina; a CLI aberta faz a seleção.",
          "Um console local (`pathrule ui`) mostra as notas em 127.0.0.1."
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
        "label": "O que é o Pathrule?",
        "anchor": "what-is-pathrule"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Preços",
        "anchor": "pricing"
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
            "text": "O Pathrule é uma ferramenta de linha de comando com plugins que dá a agentes de código conhecimento do projeto por caminho, antes ou durante o trabalho."
          },
          {
            "type": "plain-terms",
            "text": "Você corrige o agente uma vez, o Pathrule arquiva a lição junto do código e as próximas sessões a recebem de novo."
          }
        ],
        "items": [
          "Versão: CLI 1.0.8, lançada em 10 de novembro de 2026 (npm e GitHub), então não há aviso de projeto parado.",
          "Licença: a base local é Apache-2.0; a sincronização de equipe e o console web do Pathrule Cloud são proprietários.",
          "Preço: o plano Solo é gratuito e inclui workspaces locais ilimitados.",
          "Telemetria: o fabricante diz que a CLI, o servidor MCP e a extensão do VS Code não enviam dados de uso.",
          "Fabricante: a marca Pathrule de Sertan Helvacı; a política de privacidade indica um endereço na Turquia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o Pathrule. O efeito em custo ou qualidade das respostas não é avaliado aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Escolha entre modo local e nuvem antes da primeira configuração e confira qual dos seus agentes recebe as notas automaticamente.**",
        "items": [
          "O que a apresentação curta não mostra: a configuração pela CLI adiciona hooks, que entregam as notas antes de o agente agir, para Claude Code e Codex. O [README](https://github.com/pathrule/pathrule) informa que Cursor, GitHub Copilot e Windsurf recebem as notas ao chamar a ferramenta MCP; um plugin separado do Cursor no repositório também traz hooks.",
          "Limites conhecidos: a documentação lida não descreve configuração com modelo hospedado localmente, e a versão 1.0 de código aberto é recente (anunciada em 17 de outubro de 2026 no [changelog](https://www.pathrule.io/changelog)).",
          "Cuidado: no modo nuvem, a [política de privacidade](https://www.pathrule.io/privacy-policy) diz que cerca dos primeiros 1,000 caracteres de um prompt são enviados para ordenar as notas, e que até 20 prompts digitados por vez podem ir a um modelo do Cloudflare Workers AI para achar decisões que valem ser guardadas. A configuração também grava uma entrada MCP, hooks e arquivos de regras próprios; CLAUDE.md e AGENTS.md ficam como estão.",
          "Alternativas: [Claude-Mem](/pt/power-local-llm/claude-mem-review), [LongMemory](/pt/power-local-llm/longmemory-review) ou [Memmy](/pt/power-local-llm/memmy-agent-review).",
          "O que esta página acrescenta: a divisão entre local e nuvem, as diferenças entre agentes e os preços em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026 nos documentos do projeto."
      },
      "overview": {
        "id": "what-is-pathrule",
        "title": "O que é o Pathrule?",
        "content": [
          "**O Pathrule mantém três tipos de conhecimento ligados a caminhos do seu código: memórias (decisões e armadilhas), regras (restrições que o agente deve seguir) e skills (procedimentos reutilizáveis).** As notas são escolhidas por caminho, escopo e relevância, dentro de um orçamento por prompt.",
          "Segundo o projeto, uma decisão dita em um prompt ou uma lição de um comando que falhou é salva junto do código afetado, e as edições são versionadas. Afirmações ligadas a arquivos-fonte são retidas quando esses arquivos mudam."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Pathrule é instalado pelo npm e configurado dentro da pasta de um projeto.**"
        ],
        "columns": [
          "Item",
          "Como obter"
        ],
        "rows": [
          {
            "Item": "CLI",
            "Como obter": "`npm i -g @pathrule/cli`, depois `pathrule setup --local`"
          },
          {
            "Item": "VS Code",
            "Como obter": "[Extensão Pathrule](https://marketplace.visualstudio.com/items?itemName=Pathrule.pathrule-vscode)"
          },
          {
            "Item": "Outros clientes MCP",
            "Como obter": "`npx -y @pathrule/mcp`"
          },
          {
            "Item": "Site",
            "Como obter": "[pathrule.io](https://www.pathrule.io)"
          },
          {
            "Item": "Código-fonte",
            "Como obter": "[GitHub, Apache-2.0](https://github.com/pathrule/pathrule)"
          },
          {
            "Item": "Privacidade",
            "Como obter": "[pathrule.io/privacy-policy](https://www.pathrule.io/privacy-policy)"
          },
          {
            "Item": "Termos",
            "Como obter": "[Termos de serviço](https://www.pathrule.io/terms-of-service)"
          }
        ],
        "note": "Depois rode `pathrule doctor` para ver o que cada agente recebe e reinicie o agente."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [página de segurança](https://www.pathrule.io/security), o modo local dispensa conta e guarda o conhecimento em um banco local em `~/.pathrule`, legível só pelo seu usuário.** Levar para a nuvem exige prévia e aprovação separada, e o código-fonte não é enviado automaticamente.",
          "No modo nuvem, memórias, regras e skills, além de resumos de tarefas e caminhos de arquivos da atividade do agente, ficam armazenados com o workspace na Cloudflare. A Anthropic recebe palavras-chave, caminhos de pastas e até seis títulos por tópico para nomear tópicos. Os dados do seu agente seguem as regras do provedor dele."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante. A PromptQuorum não inspecionou o código nem o tráfego de rede."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preços",
        "content": [
          "**O uso local é gratuito; os planos pagos acrescentam créditos de IA na nuvem e recursos de equipe.**"
        ],
        "columns": [
          "Plano",
          "Preço",
          "O que acrescenta"
        ],
        "rows": [
          {
            "Plano": "Solo",
            "Preço": "Grátis",
            "O que acrescenta": "Uma vaga, workspaces locais ilimitados"
          },
          {
            "Plano": "Pro",
            "Preço": "$19/mês anual, $24 mensal",
            "O que acrescenta": "Uma pessoa, mais créditos de IA"
          },
          {
            "Plano": "Team",
            "Preço": "$15/vaga anual, $19 mensal",
            "O que acrescenta": "A partir de 2 vagas, saber compartilhado"
          },
          {
            "Plano": "Enterprise",
            "Preço": "Sob consulta",
            "O que acrescenta": "Auto-hospedagem, SSO, logs de auditoria"
          }
        ],
        "note": "Conforme a [página de preços](https://www.pathrule.io/pricing) em 25 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[Claude-Mem](/pt/power-local-llm/claude-mem-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / Apache-2.0",
            "Principal diferença": "Um modelo escreve notas de cada sessão"
          },
          {
            "Ferramenta": "[LongMemory](/pt/power-local-llm/longmemory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Memória auto-hospedada para várias ferramentas"
          },
          {
            "Ferramenta": "[Memmy](/pt/power-local-llm/memmy-agent-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente de desktop com memória dos chats"
          }
        ],
        "note": "Confira licença e preço atuais na página de cada projeto; nenhum foi testado contra o Pathrule."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Os números do benchmark são confiáveis?",
            "a": "É o [PathruleBench](https://github.com/pathrule/benchmark) do próprio fabricante: Claude Code contra um arquivo CLAUDE.md, com custo 55% menor por cadeia declarado com 2,000 itens. A PromptQuorum não o reproduziu."
          },
          {
            "q": "Posso ler e editar o que foi salvo?",
            "a": "Sim. A CLI oferece `pathrule search` e `memory list`, e `pathrule ui` abre um console no navegador para o conhecimento local."
          },
          {
            "q": "Uma equipe pode compartilhar notas sem o Pathrule Cloud?",
            "a": "Compartilhar entre membros é recurso da nuvem. A auto-hospedagem aparece no plano Enterprise, em condições definidas com o comercial."
          },
          {
            "q": "Preciso rodar um modelo para o Pathrule?",
            "a": "Não. Segundo o projeto, nenhum roda na sua máquina; seu agente mantém o provedor de modelo dele."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Pathrule combina com quem alterna entre agentes de código e quer guardar as decisões do projeto por pasta, principalmente com Claude Code ou Codex. Use `--local` se o texto dos prompts não puder chegar a um segundo serviço de nuvem e escolha outra ferramenta se precisar de um caminho documentado com modelo local ou de uma configuração pela CLI com hooks também para Cursor, Copilot ou Windsurf."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Pathrule](https://www.pathrule.io): descrição do produto, lido em 25 de dezembro de 2026.",
          "[Repositório do Pathrule](https://github.com/pathrule/pathrule): README e licença, lido em 25 de dezembro de 2026.",
          "[Página de segurança](https://www.pathrule.io/security): fluxo de dados local e na nuvem.",
          "[Política de privacidade](https://www.pathrule.io/privacy-policy): texto de prompts, suboperadores e endereço.",
          "[Página de preços](https://www.pathrule.io/pricing): planos e limites.",
          "[Changelog](https://www.pathrule.io/changelog): anúncio da versão 1.0 de código aberto."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Claude-Mem](/pt/power-local-llm/claude-mem-review): memória de sessão para agentes de código.",
          "[Análise do LongMemory](/pt/power-local-llm/longmemory-review): memória persistente auto-hospedada.",
          "[Análise do Memmy](/pt/power-local-llm/memmy-agent-review): agente de desktop com memória compartilhada.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "Pathrule：--localなしではプロンプトがクラウドへ",
    "seoTitle": "Pathruleレビュー：--localなしはクラウド送信",
    "intro": "[Pathrule](https://www.pathrule.io)は、プロジェクトで得た知見をフォルダに紐づくメモリ・ルール・スキルとして保存し、関係するものをコーディングエージェントに渡します。本記事は2026年12月25日に読んだ公式サイト、リポジトリ、各ポリシーに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "PathruleはClaude Codeなどのコーディングエージェント向けにプロジェクトの知識を保存します。ローカルモードはアカウント不要で、CLI設定のフックはClaude CodeとCodexのみです。",
    "twitterDescription": "Pathrule：コーディングエージェント向けのプロジェクト記憶。ローカルに残るもの、クラウドが受け取るもの、対応状況と料金。",
    "audience": "コーディングエージェントを使い、セッションをまたいでプロジェクトの決定事項を残したい開発者で、端末内に何が残るか知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pathrule レビュー",
    "targetKeywords": [
      "pathrule レビュー",
      "pathrule cli",
      "pathrule ローカルモード",
      "コーディングエージェント 記憶",
      "claude code メモリ ツール",
      "フォルダ別ルール エージェント"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PathruleはApache-2.0のツールで、コードのフォルダごとにメモ・ルール・スキルを保存し、Claude CodeやCodexなどのエージェントに渡します。** **保存先が自分の端末に限られるのは`pathrule setup --local`だけです。`pathrule setup`のみではPathrule Cloudにサインインし、メモを選ぶためにプロンプトの文章が送られます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Pathruleはローカルで動きますか？",
        "answer": "知識の保存はローカルにできます。プロジェクトによると、ローカルモードはアカウント不要でPathrule Cloudと何も同期しません。接続するエージェントは自身のモデル提供元を使い続けます。",
        "bullets": [
          "macOS、Linux、WindowsでNode.js 22.14.0以降が必要です。",
          "プロジェクトによると、ローカルモードでは端末でモデルを動かさず、公開されたCLIが照合します。",
          "ローカルコンソール（`pathrule ui`）は127.0.0.1でメモを表示します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Pathruleとは",
        "anchor": "what-is-pathrule"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "料金",
        "anchor": "pricing"
      },
      {
        "label": "競合と代替手段",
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
            "text": "Pathruleはコマンドラインツールとプラグインで、パスに紐づくプロジェクト知識を作業の前や途中でコーディングエージェントに渡します。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントを一度直すと、Pathruleがその教訓をコードのそばに保存し、次のセッションにも届けます。"
          }
        ],
        "items": [
          "バージョン：CLI 1.0.8（2026年11月10日、npmとGitHubで公開）。更新停止の警告はありません。",
          "ライセンス：ローカルの基盤はApache-2.0。Pathrule Cloudのチーム同期とWebコンソールはプロプライエタリです。",
          "料金：Soloプランは無料で、ローカルワークスペースは無制限です。",
          "テレメトリ：開発元は、CLI、MCPサーバー、VS Code拡張は利用データを送らないとしています。",
          "開発元：Sertan HelvacıのPathruleブランド。プライバシーポリシーはトルコの住所を記載しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはPathruleをインストール、実行、測定していません。費用や回答品質への影響は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認: Pathrule",
        "content": "**最初の設定の前にローカルとクラウドを決め、どのエージェントがメモを自動で受け取るか確認してください。**",
        "items": [
          "短い紹介文では分からない点：CLIの設定は、動作前にメモを渡すフックをClaude CodeとCodexに追加します。[README](https://github.com/pathrule/pathrule)ではCursor、GitHub Copilot、WindsurfはMCPツールの呼び出し時に受け取るとされ、リポジトリの別のCursorプラグインにはフックも含まれます。",
          "既知の制限：確認した資料には、ローカルで動かすモデルを使う構成の説明はありません。オープンソースの1.0はまだ新しく、[変更履歴](https://www.pathrule.io/changelog)では2026年10月17日に発表されています。",
          "注意点：クラウドモードでは、[プライバシーポリシー](https://www.pathrule.io/privacy-policy)によるとプロンプトの先頭約1,000文字が順位付けのために送られ、保存すべき決定を探すため一度に最大20件の入力プロンプトがCloudflare Workers AIのモデルに送られることがあります。設定時にはMCP項目、フック、独自のルールファイルも書き込まれ、CLAUDE.mdとAGENTS.mdは変更されません。",
          "代替候補：[Claude-Mem](/ja/power-local-llm/claude-mem-review)、[LongMemory](/ja/power-local-llm/longmemory-review)、[Memmy](/ja/power-local-llm/memmy-agent-review)。",
          "このページが加える情報：ローカルとクラウドの違い、エージェントごとの差、料金をまとめています。"
        ],
        "note": "2026年12月25日にプロジェクトの資料を確認しました。"
      },
      "overview": {
        "id": "what-is-pathrule",
        "title": "Pathruleとは",
        "content": [
          "**Pathruleはコードのパスに紐づく3種類の知識を扱います。メモリ（決定事項や落とし穴）、ルール（エージェントが守る制約）、スキル（再利用できる手順）です。** パス、適用範囲、関連度で選び、プロンプトごとの上限内に収めます。",
          "プロジェクトによると、プロンプトで述べた決定や失敗したコマンドからの教訓は対象コードのそばに保存され、編集は版管理されます。ソースファイルに結びつく内容は、そのファイルが変わると保留されます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Pathruleはnpmからインストールし、プロジェクトのフォルダで設定します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "CLI",
            "入手方法": "`npm i -g @pathrule/cli`の後に`pathrule setup --local`"
          },
          {
            "項目": "VS Code",
            "入手方法": "[Pathrule拡張機能](https://marketplace.visualstudio.com/items?itemName=Pathrule.pathrule-vscode)"
          },
          {
            "項目": "その他のMCPクライアント",
            "入手方法": "`npx -y @pathrule/mcp`"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[pathrule.io](https://www.pathrule.io)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub（Apache-2.0）](https://github.com/pathrule/pathrule)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[pathrule.io/privacy-policy](https://www.pathrule.io/privacy-policy)"
          },
          {
            "項目": "利用規約",
            "入手方法": "[利用規約](https://www.pathrule.io/terms-of-service)"
          }
        ],
        "note": "その後`pathrule doctor`で各エージェントが受け取る内容を確認し、エージェントを再起動します。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[セキュリティページ](https://www.pathrule.io/security)によると、ローカルモードはアカウント不要で、知識は`~/.pathrule`のローカルデータベースに保存され、自分のユーザーだけが読めます。** クラウドへ移すにはプレビューと別途の承認が必要で、ソースコードは自動では送られません。",
          "クラウドモードでは、メモリ・ルール・スキルと、エージェントの活動のタスク要約やファイルパスがCloudflare上のワークスペースに保存されます。Anthropicはトピック名を付けるためにキーワード、フォルダパス、トピックごとに最大6件の項目タイトルを受け取ります。エージェント側のデータはその提供元の扱いに従います。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発元の説明です。PromptQuorumはコードも通信内容も検査していません。"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "料金",
        "content": [
          "**ローカル利用は無料で、有料プランはクラウドのAIクレジットとチーム機能を追加します。**"
        ],
        "columns": [
          "プラン",
          "料金",
          "追加される内容"
        ],
        "rows": [
          {
            "プラン": "Solo",
            "料金": "無料",
            "追加される内容": "1席、ローカルワークスペース無制限"
          },
          {
            "プラン": "Pro",
            "料金": "年払い月$19、月払い$24",
            "追加される内容": "1名、AIクレジットが増加"
          },
          {
            "プラン": "Team",
            "料金": "年払い1席$15、月払い$19",
            "追加される内容": "2席以上、チームの知識を共有"
          },
          {
            "プラン": "Enterprise",
            "料金": "要問い合わせ",
            "追加される内容": "セルフホスト、SSO、監査ログ"
          }
        ],
        "note": "2026年12月25日時点の[料金ページ](https://www.pathrule.io/pricing)の表示です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替手段",
        "columns": [
          "ツール",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Claude-Mem](/ja/power-local-llm/claude-mem-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアム／Apache-2.0",
            "主な違い": "モデルがセッションからメモを作成"
          },
          {
            "ツール": "[LongMemory](/ja/power-local-llm/longmemory-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "複数ツール向けのセルフホスト記憶"
          },
          {
            "ツール": "[Memmy](/ja/power-local-llm/memmy-agent-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "チャットから記憶を作るデスクトップ型"
          }
        ],
        "note": "ライセンスと料金は各プロジェクトのページで確認してください。Pathruleと比較するテストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ベンチマークの数値は信頼できますか？",
            "a": "開発元自身の[PathruleBench](https://github.com/pathrule/benchmark)です。Claude CodeでCLAUDE.mdファイルと比較し、2,000項目でチェーンあたりの費用が55%低いとしています。PromptQuorumは再現していません。"
          },
          {
            "q": "保存された内容を読んで編集できますか？",
            "a": "できます。CLIには`pathrule search`と`memory list`があり、`pathrule ui`でローカル知識のブラウザコンソールが開きます。"
          },
          {
            "q": "Pathrule Cloudなしでチーム共有できますか？",
            "a": "メンバー間の共有はクラウドの機能です。セルフホスト導入はEnterpriseプランに記載され、条件は営業との相談になります。"
          },
          {
            "q": "Pathruleのためにモデルを動かす必要はありますか？",
            "a": "ありません。プロジェクトによると端末でモデルは動かず、エージェントは自身のモデル提供元を使います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Pathruleは複数のコーディングエージェントを使い分け、プロジェクトの決定をフォルダごとに残したい開発者に向き、特にClaude CodeやCodexと相性があります。プロンプトの文章を別のクラウドに送れない場合は`--local`を使い、ローカルモデルでの手順やCursor・Copilot・WindsurfにもCLI設定でフックが必要なら別のツールを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Pathrule公式サイト](https://www.pathrule.io)：製品説明。2026年12月25日確認。",
          "[Pathruleリポジトリ](https://github.com/pathrule/pathrule)：READMEとライセンス。2026年12月25日確認。",
          "[セキュリティページ](https://www.pathrule.io/security)：ローカルとクラウドのデータの流れ。",
          "[プライバシーポリシー](https://www.pathrule.io/privacy-policy)：プロンプト文、委託先、住所。",
          "[料金ページ](https://www.pathrule.io/pricing)：プランと上限。",
          "[変更履歴](https://www.pathrule.io/changelog)：オープンソース版1.0の発表。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Claude-Memレビュー](/ja/power-local-llm/claude-mem-review)：コーディングエージェントのセッション記憶。",
          "[LongMemoryレビュー](/ja/power-local-llm/longmemory-review)：セルフホストの永続記憶。",
          "[Memmyレビュー](/ja/power-local-llm/memmy-agent-review)：記憶を共有するデスクトップエージェント。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの総合カタログ。"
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
    "title": "Pathrule 评测：不加 --local，提示词会上云",
    "seoTitle": "Pathrule 评测：不加 --local，提示词会上云",
    "intro": "[Pathrule](https://www.pathrule.io) 把项目积累的经验保存为绑定到文件夹的记忆、规则和技能，并把相关内容交给编程智能体。本文依据 2026 年 12 月 25 日阅读的官网、代码仓库和政策文件；PromptQuorum 没有安装或测试过 Pathrule。",
    "metaDescription": "Pathrule 为 Claude Code 等编程智能体按文件夹保存项目知识。本地模式无需账号；CLI 设置仅为 Claude Code 和 Codex 添加钩子。",
    "twitterDescription": "Pathrule：面向编程智能体的项目记忆。哪些内容留在本地、云端接收什么、哪些智能体自动获得笔记以及价格。",
    "audience": "使用编程智能体、希望跨会话保留项目决策，并需要知道哪些内容留在本机的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pathrule 评测",
    "targetKeywords": [
      "pathrule 评测",
      "pathrule cli",
      "pathrule 本地模式",
      "编程智能体记忆",
      "claude code 记忆工具",
      "按文件夹设置智能体规则"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pathrule 是一款采用 Apache-2.0 许可的工具，按代码文件夹保存笔记、规则和技能，并提供给 Claude Code、Codex 等编程智能体。** **只有 `pathrule setup --local` 会把这些内容留在本机；直接运行 `pathrule setup` 会登录 Pathrule Cloud，为挑选笔记而接收提示词文本。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Pathrule 能在本地运行吗？",
        "answer": "知识库可以：项目称本地模式无需账号，也不向 Pathrule Cloud 同步任何内容。所连接的编程智能体仍使用它自己的模型服务商。",
        "bullets": [
          "需要 macOS、Linux 或 Windows 上的 Node.js 22.14.0 或更高版本。",
          "项目称本地模式下本机不运行任何模型，由开源 CLI 完成匹配。",
          "本地控制台（`pathrule ui`）在 127.0.0.1 上显示笔记。"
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
        "label": "Pathrule 是什么？",
        "anchor": "what-is-pathrule"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "价格",
        "anchor": "pricing"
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
            "text": "Pathrule 是一套命令行工具和插件，在编程智能体工作之前或过程中提供按路径划分的项目知识。"
          },
          {
            "type": "plain-terms",
            "text": "你纠正智能体一次，Pathrule 就把经验记在相应代码旁，之后的会话会再次拿到。"
          }
        ],
        "items": [
          "版本：CLI 1.0.8，2026 年 11 月 10 日发布（npm 与 GitHub），因此不显示停更警告。",
          "许可：本地基础部分为 Apache-2.0；Pathrule Cloud 的团队同步和网页控制台为专有软件。",
          "价格：Solo 方案免费，本地工作区不限数量。",
          "遥测：开发方称 CLI、MCP 服务器和 VS Code 扩展不发送使用数据。",
          "开发方：Sertan Helvacı 的 Pathrule 品牌；隐私政策给出的注册地址位于土耳其。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、运行或测量过 Pathrule。本文不评价它对费用或回答质量的影响。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知: Pathrule",
        "content": "**首次设置前先决定用本地还是云端模式，并确认你的哪款智能体会自动收到笔记。**",
        "items": [
          "简短介绍没有说明的一点：CLI 设置会为 Claude Code 和 Codex 添加在智能体行动前推送笔记的钩子。[README](https://github.com/pathrule/pathrule) 写明 Cursor、GitHub Copilot 和 Windsurf 在调用 MCP 工具时获得笔记；仓库中另有一个 Cursor 插件也带有钩子。",
          "已知限制：我们阅读的文档没有介绍搭配本地部署模型的配置；开源版 1.0 还很新（[更新日志](https://www.pathrule.io/changelog)显示发布于 2026 年 10 月 17 日）。",
          "注意事项：[隐私政策](https://www.pathrule.io/privacy-policy)称，云端模式下提示词开头约 1,000 个字符会被发送用于排序，并且每次最多 20 条输入过的提示词可能发给 Cloudflare Workers AI 模型，以找出值得保存的决定。设置过程还会写入 MCP 配置项、钩子和自有规则文件；CLAUDE.md 和 AGENTS.md 保持不变。",
          "替代方案：[Claude-Mem](/zh/power-local-llm/claude-mem-review)、[LongMemory](/zh/power-local-llm/longmemory-review) 或 [Memmy](/zh/power-local-llm/memmy-agent-review)。",
          "本页补充的内容：本地与云端的区别、各智能体的差异和价格集中说明。"
        ],
        "note": "2026 年 12 月 25 日阅读自项目文档。"
      },
      "overview": {
        "id": "what-is-pathrule",
        "title": "Pathrule 是什么？",
        "content": [
          "**Pathrule 管理三类按代码路径归属的知识：记忆（决定和易错点）、规则（智能体必须遵守的约束）和技能（可复用的步骤）。** 笔记按路径、范围和相关性挑选，并控制在每条提示词的预算内。",
          "项目称，你在提示词中说出的决定或从失败命令中得到的经验会保存在相关代码旁，修改有版本记录。与源文件绑定的结论在文件变化后会被暂缓使用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Pathrule 从 npm 安装，然后在项目文件夹中完成设置。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "CLI",
            "获取方式": "先 `npm i -g @pathrule/cli`，再 `pathrule setup --local`"
          },
          {
            "项目": "VS Code",
            "获取方式": "[Pathrule 扩展](https://marketplace.visualstudio.com/items?itemName=Pathrule.pathrule-vscode)"
          },
          {
            "项目": "其他 MCP 客户端",
            "获取方式": "`npx -y @pathrule/mcp`"
          },
          {
            "项目": "官网",
            "获取方式": "[pathrule.io](https://www.pathrule.io)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub（Apache-2.0）](https://github.com/pathrule/pathrule)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[pathrule.io/privacy-policy](https://www.pathrule.io/privacy-policy)"
          },
          {
            "项目": "服务条款",
            "获取方式": "[服务条款](https://www.pathrule.io/terms-of-service)"
          }
        ],
        "note": "之后运行 `pathrule doctor` 查看各智能体收到的内容，再重启智能体。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据[安全页面](https://www.pathrule.io/security)，本地模式无需账号，知识保存在 `~/.pathrule` 下的本地数据库中，仅你的系统用户可读。** 转到云端需要先预览并单独确认，源代码不会自动上传。",
          "云端模式下，记忆、规则和技能，以及智能体活动中的任务摘要和文件路径，会随工作区存储在 Cloudflare。Anthropic 会收到关键词、文件夹路径和每个主题最多六个条目标题，用于给主题命名。编程智能体自身的数据仍按其服务商的规定处理。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方说法。PromptQuorum 未检查代码和网络流量。"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "价格",
        "content": [
          "**本地使用免费；付费方案增加云端 AI 额度和团队功能。**"
        ],
        "columns": [
          "方案",
          "价格",
          "增加的内容"
        ],
        "rows": [
          {
            "方案": "Solo",
            "价格": "免费",
            "增加的内容": "1 个席位，本地工作区不限"
          },
          {
            "方案": "Pro",
            "价格": "年付 $19/月，月付 $24",
            "增加的内容": "单人使用，AI 额度更多"
          },
          {
            "方案": "Team",
            "价格": "年付每席 $15，月付 $19",
            "增加的内容": "2 席起，团队知识共享"
          },
          {
            "方案": "Enterprise",
            "价格": "需咨询",
            "增加的内容": "自托管部署、SSO、审计日志"
          }
        ],
        "note": "以 2026 年 12 月 25 日[价格页面](https://www.pathrule.io/pricing)所列为准。"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Claude-Mem](/zh/power-local-llm/claude-mem-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费增值 / Apache-2.0",
            "主要区别": "由模型根据会话撰写笔记"
          },
          {
            "工具": "[LongMemory](/zh/power-local-llm/longmemory-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "供多种工具使用的自托管记忆库"
          },
          {
            "工具": "[Memmy](/zh/power-local-llm/memmy-agent-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "从聊天中积累记忆的桌面智能体"
          }
        ],
        "note": "最新许可和价格请查看各项目页面；我们没有把它们与 Pathrule 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "基准测试数字可信吗？",
            "a": "那是开发方自己的 [PathruleBench](https://github.com/pathrule/benchmark)：让 Claude Code 对比使用 CLAUDE.md 文件，称在 2,000 条知识时每条任务链费用低 55%。PromptQuorum 没有复现。"
          },
          {
            "q": "保存的内容可以查看和编辑吗？",
            "a": "可以。CLI 提供 `pathrule search` 和 `memory list`，`pathrule ui` 会打开本地知识的浏览器控制台。"
          },
          {
            "q": "团队不用 Pathrule Cloud 能共享笔记吗？",
            "a": "成员间共享属于云端功能。自托管部署列在 Enterprise 方案中，条款需与销售商定。"
          },
          {
            "q": "使用 Pathrule 需要自己运行模型吗？",
            "a": "不需要。项目称本机不运行任何模型，编程智能体继续使用自己的模型服务商。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Pathrule 适合在多款编程智能体之间切换、希望按文件夹保留项目决定的开发者，尤其是搭配 Claude Code 或 Codex。如果提示词文本不能发给第二个云服务，请使用 `--local`；如果需要有文档支持的本地模型方案，或要让 CLI 设置也为 Cursor、Copilot、Windsurf 添加钩子，请选择其他工具。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Pathrule 官网](https://www.pathrule.io)：产品说明，2026 年 12 月 25 日阅读。",
          "[Pathrule 仓库](https://github.com/pathrule/pathrule)：README 和许可，2026 年 12 月 25 日阅读。",
          "[安全页面](https://www.pathrule.io/security)：本地与云端的数据流向。",
          "[隐私政策](https://www.pathrule.io/privacy-policy)：提示词文本、分包处理方和地址。",
          "[价格页面](https://www.pathrule.io/pricing)：方案与限制。",
          "[更新日志](https://www.pathrule.io/changelog)：开源版 1.0 发布说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Claude-Mem 评测](/zh/power-local-llm/claude-mem-review)：编程智能体的会话记忆。",
          "[LongMemory 评测](/zh/power-local-llm/longmemory-review)：自托管持久记忆。",
          "[Memmy 评测](/zh/power-local-llm/memmy-agent-review)：共享记忆的桌面智能体。",
          "[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整清单。"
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
    "title": "مراجعة Pathrule: دون --local تُرسل مطالباتك إلى السحابة",
    "seoTitle": "مراجعة Pathrule: دون --local تذهب المطالبات للسحابة",
    "intro": "يحفظ [Pathrule](https://www.pathrule.io) ما تعلّمه المشروع على شكل ذكريات وقواعد ومهارات مرتبطة بالمجلدات، ويمرر المناسب منها إلى وكيل البرمجة. تعتمد هذه المراجعة على الموقع الرسمي والمستودع والسياسات كما قُرئت في 25 ديسمبر 2026، ولم يثبّت PromptQuorum أداة Pathrule ولم يختبرها.",
    "metaDescription": "يحفظ Pathrule معرفة المشروع لوكلاء البرمجة مثل Claude Code. الوضع المحلي لا يحتاج حساباً، وإعداد CLI يضيف الخطافات لـ Claude Code وCodex فقط.",
    "twitterDescription": "Pathrule: ذاكرة مشروع لوكلاء البرمجة. ما يبقى محلياً، وما تستقبله السحابة، وأي الوكلاء يتلقون الملاحظات تلقائياً وكم يكلّف.",
    "audience": "مطورون يستخدمون وكيل برمجة ويريدون الاحتفاظ بقرارات المشروع بين الجلسات ومعرفة ما يبقى على أجهزتهم.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة pathrule",
    "targetKeywords": [
      "مراجعة pathrule",
      "أداة pathrule cli",
      "الوضع المحلي pathrule",
      "ذاكرة وكيل البرمجة",
      "أداة ذاكرة claude code",
      "قواعد لكل مجلد للوكيل"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pathrule أداة برخصة Apache-2.0 تحفظ الملاحظات والقواعد والمهارات لكل مجلد من شيفرتك وتسلّمها إلى وكلاء برمجة مثل Claude Code وCodex.** **الأمر `pathrule setup --local` وحده يبقي هذا المخزن على جهازك، أما `pathrule setup` دون إضافة فيسجّل الدخول إلى Pathrule Cloud التي تستقبل نص المطالبات لاختيار الملاحظات.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Pathrule محلياً؟",
        "answer": "مخزن المعرفة يمكن أن يكون محلياً: بحسب المشروع لا يحتاج الوضع المحلي إلى حساب ولا يزامن شيئاً مع Pathrule Cloud. ويظل وكيل البرمجة المتصل يستخدم مزوّد النماذج الخاص به.",
        "bullets": [
          "يحتاج إلى Node.js 22.14.0 أو أحدث على macOS أو Linux أو Windows.",
          "يقول المشروع إن الوضع المحلي لا يشغّل أي نموذج على جهازك، وتتولى CLI المفتوحة المطابقة.",
          "تعرض وحدة تحكم محلية (`pathrule ui`) الملاحظات على 127.0.0.1."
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
        "label": "ما هو Pathrule؟",
        "anchor": "what-is-pathrule"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "الأسعار",
        "anchor": "pricing"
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
            "text": "Pathrule أداة سطر أوامر مع إضافات تزوّد وكلاء البرمجة بمعرفة المشروع بحسب المسار قبل العمل أو أثناءه."
          },
          {
            "type": "plain-terms",
            "text": "تصحّح الوكيل مرة واحدة فيحفظ Pathrule الدرس بجوار الشيفرة، وتتلقاه الجلسات اللاحقة من جديد."
          }
        ],
        "items": [
          "الإصدار: CLI 1.0.8 صدر في 10 نوفمبر 2026 (على npm وGitHub)، لذا لا ينطبق تحذير توقف المشروع.",
          "الرخصة: الأساس المحلي برخصة Apache-2.0، أما مزامنة الفرق ووحدة التحكم على الويب في Pathrule Cloud فمملوكة.",
          "السعر: خطة Solo مجانية وتشمل مساحات عمل محلية بلا حدود.",
          "القياس عن بُعد: يقول المطوّر إن CLI وخادم MCP وإضافة VS Code لا ترسل بيانات استخدام.",
          "المطوّر: علامة Pathrule التابعة لـ Sertan Helvacı، وتذكر سياسة الخصوصية عنواناً مسجلاً في تركيا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يثبّت PromptQuorum أداة Pathrule ولم يشغّلها ولم يقسها. ولا يُقيَّم هنا أثرها على التكلفة أو جودة الإجابات."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**قرر بين الوضع المحلي والسحابي قبل الإعداد الأول، وتحقق من الوكيل الذي يتلقى الملاحظات تلقائياً.**",
        "items": [
          "ما لا يذكره العرض المختصر: يضيف إعداد CLI الخطافات التي تسلّم الملاحظات قبل أن يتصرف الوكيل لـ Claude Code وCodex. ويذكر [README](https://github.com/pathrule/pathrule) أن Cursor وGitHub Copilot وWindsurf تتلقاها عند استدعاء أداة MCP، كما تتضمن إضافة Cursor منفصلة في المستودع خطافات أيضاً.",
          "حدود معروفة: لا تصف الوثائق التي قرأناها إعداداً مع نموذج مستضاف محلياً، والإصدار المفتوح المصدر 1.0 حديث العهد (أُعلن في 17 أكتوبر 2026 وفق [سجل التغييرات](https://www.pathrule.io/changelog)).",
          "تنبيه: تقول [سياسة الخصوصية](https://www.pathrule.io/privacy-policy) إن نحو أول 1,000 حرف من المطالبة تُرسل في الوضع السحابي لترتيب الملاحظات، وقد تُرسل حتى 20 مطالبة مكتوبة في المرة الواحدة إلى نموذج Cloudflare Workers AI للعثور على قرارات تستحق الحفظ. ويكتب الإعداد أيضاً مدخل MCP وخطافات وملفات قواعد خاصة به، ويترك CLAUDE.md وAGENTS.md كما هما.",
          "البدائل: [Claude-Mem](/ar/power-local-llm/claude-mem-review) أو [LongMemory](/ar/power-local-llm/longmemory-review) أو [Memmy](/ar/power-local-llm/memmy-agent-review).",
          "ما تضيفه هذه الصفحة: الفرق بين المحلي والسحابي واختلاف الوكلاء والأسعار في مكان واحد."
        ],
        "note": "قُرئ من وثائق المشروع في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-pathrule",
        "title": "ما هو Pathrule؟",
        "content": [
          "**يدير Pathrule ثلاثة أنواع من المعرفة مرتبطة بمسارات الشيفرة: الذكريات (القرارات والمزالق)، والقواعد (قيود يجب على الوكيل اتباعها)، والمهارات (إجراءات قابلة لإعادة الاستخدام).** وتُختار الملاحظات بحسب المسار والنطاق والصلة ضمن ميزانية لكل مطالبة.",
          "بحسب المشروع يُحفظ القرار الذي تذكره في مطالبة أو الدرس المستفاد من أمر فاشل بجوار الشيفرة المعنية، وتُسجَّل التعديلات بإصدارات. وتُحجب الادعاءات المرتبطة بملفات المصدر عند تغير تلك الملفات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت Pathrule من npm ثم يُعدّ داخل مجلد المشروع.**"
        ],
        "columns": [
          "العنصر",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "العنصر": "CLI",
            "طريقة الحصول عليه": "`npm i -g @pathrule/cli` ثم `pathrule setup --local`"
          },
          {
            "العنصر": "VS Code",
            "طريقة الحصول عليه": "[إضافة Pathrule](https://marketplace.visualstudio.com/items?itemName=Pathrule.pathrule-vscode)"
          },
          {
            "العنصر": "عملاء MCP آخرون",
            "طريقة الحصول عليه": "`npx -y @pathrule/mcp`"
          },
          {
            "العنصر": "الموقع",
            "طريقة الحصول عليه": "[pathrule.io](https://www.pathrule.io)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub برخصة Apache-2.0](https://github.com/pathrule/pathrule)"
          },
          {
            "العنصر": "الخصوصية",
            "طريقة الحصول عليه": "[pathrule.io/privacy-policy](https://www.pathrule.io/privacy-policy)"
          },
          {
            "العنصر": "الشروط",
            "طريقة الحصول عليه": "[شروط الخدمة](https://www.pathrule.io/terms-of-service)"
          }
        ],
        "note": "شغّل بعدها `pathrule doctor` لترى ما يتلقاه كل وكيل، ثم أعد تشغيل الوكيل."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [صفحة الأمان](https://www.pathrule.io/security) إن الوضع المحلي لا يحتاج إلى حساب ويحفظ المعرفة في قاعدة بيانات محلية ضمن `~/.pathrule` لا يقرؤها سوى مستخدمك.** ويتطلب نقلها إلى السحابة معاينة وموافقة منفصلة، ولا تُرفع الشيفرة المصدرية تلقائياً.",
          "في الوضع السحابي تُخزَّن الذكريات والقواعد والمهارات، مع ملخصات المهام ومسارات الملفات من نشاط الوكيل، ضمن مساحة العمل لدى Cloudflare. وتتلقى Anthropic كلمات مفتاحية ومسارات مجلدات وحتى ستة عناوين لكل موضوع لتسمية المواضيع. أما بيانات وكيل البرمجة فتخضع لمزوّده."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال المطوّر. لم يفحص PromptQuorum الشيفرة ولا حركة الشبكة."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "الأسعار",
        "content": [
          "**الاستخدام المحلي مجاني، وتضيف الخطط المدفوعة أرصدة ذكاء اصطناعي سحابية وميزات للفرق.**"
        ],
        "columns": [
          "الخطة",
          "السعر",
          "ما تضيفه"
        ],
        "rows": [
          {
            "الخطة": "Solo",
            "السعر": "مجانية",
            "ما تضيفه": "مقعد واحد ومساحات محلية بلا حدود"
          },
          {
            "الخطة": "Pro",
            "السعر": "$19 شهرياً سنوياً، $24 شهرياً",
            "ما تضيفه": "شخص واحد وأرصدة أكثر"
          },
          {
            "الخطة": "Team",
            "السعر": "$15 للمقعد سنوياً، $19 شهرياً",
            "ما تضيفه": "من مقعدين مع معرفة مشتركة"
          },
          {
            "الخطة": "Enterprise",
            "السعر": "عند الطلب",
            "ما تضيفه": "استضافة ذاتية وSSO وسجلات تدقيق"
          }
        ],
        "note": "كما وردت في [صفحة الأسعار](https://www.pathrule.io/pricing) في 25 ديسمبر 2026."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[Claude-Mem](/ar/power-local-llm/claude-mem-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "Freemium / Apache-2.0",
            "الفرق الأساسي": "نموذج يكتب ملاحظات من كل جلسة"
          },
          {
            "الأداة": "[LongMemory](/ar/power-local-llm/longmemory-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الأساسي": "مخزن ذاكرة ذاتي الاستضافة لعدة أدوات"
          },
          {
            "الأداة": "[Memmy](/ar/power-local-llm/memmy-agent-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأساسي": "وكيل مكتبي بذاكرة من المحادثات"
          }
        ],
        "note": "تحقق من الرخصة والسعر الحاليين في صفحة كل مشروع، ولم يُختبر أي منها مقارنة بـ Pathrule."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما مدى موثوقية أرقام الاختبار المعياري؟",
            "a": "هو اختبار المطوّر نفسه [PathruleBench](https://github.com/pathrule/benchmark): Claude Code مقابل ملف CLAUDE.md، ويذكر تكلفة أقل بنسبة 55% لكل سلسلة عند 2,000 عنصر. ولم يُعِد PromptQuorum إنتاجه."
          },
          {
            "q": "هل يمكنني قراءة ما حُفظ وتعديله؟",
            "a": "نعم. توفر CLI الأمرين `pathrule search` و`memory list`، ويفتح `pathrule ui` وحدة تحكم في المتصفح للمعرفة المحلية."
          },
          {
            "q": "هل يستطيع فريق مشاركة الملاحظات دون Pathrule Cloud؟",
            "a": "المشاركة بين الأعضاء ميزة سحابية. وتُذكر الاستضافة الذاتية ضمن خطة Enterprise بشروط تُحدَّد مع المبيعات."
          },
          {
            "q": "هل يجب أن أشغّل نموذجاً من أجل Pathrule؟",
            "a": "لا. يقول المشروع إن أي نموذج لا يعمل على جهازك، ويحتفظ وكيلك بمزوّد نماذجه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Pathrule المطورين الذين يتنقلون بين وكلاء البرمجة ويريدون حفظ قرارات المشروع لكل مجلد، خاصة مع Claude Code أو Codex. استخدم `--local` إن كان يجب ألا يصل نص المطالبات إلى خدمة سحابية ثانية، واختر أداة أخرى إن احتجت إلى مسار موثق مع نموذج محلي أو إلى إعداد CLI يضيف الخطافات أيضاً لـ Cursor أو Copilot أو Windsurf."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Pathrule](https://www.pathrule.io): وصف المنتج، قُرئ في 25 ديسمبر 2026.",
          "[مستودع Pathrule](https://github.com/pathrule/pathrule): ملف README والرخصة، قُرئ في 25 ديسمبر 2026.",
          "[صفحة الأمان](https://www.pathrule.io/security): تدفق البيانات محلياً وسحابياً.",
          "[سياسة الخصوصية](https://www.pathrule.io/privacy-policy): نص المطالبات والمعالجون الفرعيون والعنوان.",
          "[صفحة الأسعار](https://www.pathrule.io/pricing): الخطط والحدود.",
          "[سجل التغييرات](https://www.pathrule.io/changelog): إعلان الإصدار المفتوح المصدر 1.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[مراجعة Claude-Mem](/ar/power-local-llm/claude-mem-review): ذاكرة جلسات لوكلاء البرمجة.",
          "[مراجعة LongMemory](/ar/power-local-llm/longmemory-review): ذاكرة دائمة ذاتية الاستضافة.",
          "[مراجعة Memmy](/ar/power-local-llm/memmy-agent-review): وكيل مكتبي بذاكرة مشتركة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Pathrule 리뷰: --local 없이는 프롬프트가 클라우드로",
    "seoTitle": "Pathrule 리뷰: --local 없으면 프롬프트가 클라우드로",
    "intro": "[Pathrule](https://www.pathrule.io)은 프로젝트에서 배운 내용을 폴더에 연결된 메모리, 규칙, 스킬로 저장하고 관련 항목을 코딩 에이전트에 전달합니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 웹사이트, 저장소, 정책 문서를 바탕으로 하며, PromptQuorum은 Pathrule을 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Pathrule은 Claude Code 같은 코딩 에이전트를 위해 프로젝트 지식을 저장합니다. 로컬 모드는 계정이 필요 없고 CLI 설정의 훅은 Claude Code와 Codex만 지원합니다.",
    "twitterDescription": "Pathrule: 코딩 에이전트용 프로젝트 메모리. 로컬에 남는 것, 클라우드가 받는 것, 자동 전달 대상과 요금을 정리했습니다.",
    "audience": "코딩 에이전트를 쓰면서 세션이 바뀌어도 프로젝트 결정을 유지하고 싶고, 내 컴퓨터에 무엇이 남는지 알아야 하는 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pathrule 리뷰",
    "targetKeywords": [
      "pathrule 리뷰",
      "pathrule cli",
      "pathrule 로컬 모드",
      "코딩 에이전트 메모리",
      "claude code 메모리 도구",
      "폴더별 에이전트 규칙"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pathrule은 코드 폴더별로 노트, 규칙, 스킬을 보관해 Claude Code와 Codex 같은 코딩 에이전트에 넘겨주는 Apache-2.0 도구입니다.** **`pathrule setup --local`만 저장소를 내 컴퓨터에 둡니다. 그냥 `pathrule setup`을 실행하면 Pathrule Cloud에 로그인하며, 노트를 고르기 위해 프롬프트 텍스트가 전송됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Pathrule은 로컬에서 동작합니까?",
        "answer": "지식 저장소는 가능합니다. 프로젝트에 따르면 로컬 모드는 계정이 필요 없고 Pathrule Cloud와 아무것도 동기화하지 않습니다. 연결한 코딩 에이전트는 계속 자체 모델 제공사를 사용합니다.",
        "bullets": [
          "macOS, Linux, Windows에서 Node.js 22.14.0 이상이 필요합니다.",
          "프로젝트에 따르면 로컬 모드에서는 컴퓨터에서 모델을 실행하지 않으며 공개 CLI가 매칭합니다.",
          "로컬 콘솔(`pathrule ui`)은 127.0.0.1에서 노트를 보여 줍니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Pathrule란?",
        "anchor": "what-is-pathrule"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "경쟁 제품과 대안",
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
            "text": "Pathrule은 작업 전이나 작업 중에 경로별 프로젝트 지식을 코딩 에이전트에 제공하는 명령줄 도구와 플러그인입니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트를 한 번 바로잡으면 Pathrule이 그 교훈을 코드 옆에 저장하고 다음 세션에도 다시 전달합니다."
          }
        ],
        "items": [
          "버전: CLI 1.0.8, 2026년 11월 10일 출시(npm과 GitHub). 방치 경고는 해당하지 않습니다.",
          "라이선스: 로컬 기반은 Apache-2.0이며, Pathrule Cloud의 팀 동기화와 웹 콘솔은 독점 소프트웨어입니다.",
          "가격: Solo 요금제는 무료이며 로컬 워크스페이스는 무제한입니다.",
          "텔레메트리: 개발사는 CLI, MCP 서버, VS Code 확장이 사용 데이터를 보내지 않는다고 밝힙니다.",
          "개발사: Sertan Helvacı의 Pathrule 브랜드이며, 개인정보 처리방침에는 튀르키예의 주소가 기재되어 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Pathrule을 설치, 실행, 측정하지 않았습니다. 비용이나 답변 품질에 미치는 영향은 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**첫 설정 전에 로컬과 클라우드 모드를 정하고, 어떤 에이전트가 노트를 자동으로 받는지 확인하십시오.**",
        "items": [
          "짧은 소개에 나오지 않는 점: CLI 설정은 에이전트가 행동하기 전에 노트를 전달하는 훅을 Claude Code와 Codex에 추가합니다. [README](https://github.com/pathrule/pathrule)에 따르면 Cursor, GitHub Copilot, Windsurf는 MCP 도구를 호출할 때 노트를 받으며, 저장소의 별도 Cursor 플러그인에도 훅이 들어 있습니다.",
          "알려진 한계: 읽은 문서에는 로컬에서 호스팅하는 모델을 쓰는 구성이 없으며, 오픈소스 1.0은 아직 새 버전입니다([변경 기록](https://www.pathrule.io/changelog)에 따르면 2026년 10월 17일 발표).",
          "주의: [개인정보 처리방침](https://www.pathrule.io/privacy-policy)에 따르면 클라우드 모드에서는 프롬프트의 처음 약 1,000자가 순위 결정을 위해 전송되고, 저장할 만한 결정을 찾기 위해 한 번에 최대 20개의 입력 프롬프트가 Cloudflare Workers AI 모델로 갈 수 있습니다. 설정 과정은 MCP 항목, 훅, 자체 규칙 파일도 만들며 CLAUDE.md와 AGENTS.md는 그대로 둡니다.",
          "대안: [Claude-Mem](/ko/power-local-llm/claude-mem-review), [LongMemory](/ko/power-local-llm/longmemory-review), [Memmy](/ko/power-local-llm/memmy-agent-review).",
          "이 페이지가 더하는 것: 로컬과 클라우드의 구분, 에이전트별 차이, 요금을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 프로젝트 문서를 읽었습니다."
      },
      "overview": {
        "id": "what-is-pathrule",
        "title": "Pathrule란?",
        "content": [
          "**Pathrule은 코드 경로에 연결된 세 가지 지식을 관리합니다. 메모리(결정과 함정), 규칙(에이전트가 따라야 할 제약), 스킬(재사용 가능한 절차)입니다.** 노트는 경로, 범위, 관련성에 따라 선택되어 프롬프트별 예산 안에 맞춰집니다.",
          "프로젝트에 따르면 프롬프트에서 말한 결정이나 실패한 명령에서 얻은 교훈은 해당 코드 옆에 저장되고 수정 내역은 버전으로 관리됩니다. 소스 파일에 연결된 주장은 그 파일이 바뀌면 보류됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Pathrule은 npm에서 설치한 뒤 프로젝트 폴더에서 설정합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "CLI",
            "받는 방법": "`npm i -g @pathrule/cli` 후 `pathrule setup --local`"
          },
          {
            "항목": "VS Code",
            "받는 방법": "[Pathrule 확장](https://marketplace.visualstudio.com/items?itemName=Pathrule.pathrule-vscode)"
          },
          {
            "항목": "기타 MCP 클라이언트",
            "받는 방법": "`npx -y @pathrule/mcp`"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[pathrule.io](https://www.pathrule.io)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub (Apache-2.0)](https://github.com/pathrule/pathrule)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[pathrule.io/privacy-policy](https://www.pathrule.io/privacy-policy)"
          },
          {
            "항목": "이용 약관",
            "받는 방법": "[서비스 약관](https://www.pathrule.io/terms-of-service)"
          }
        ],
        "note": "이후 `pathrule doctor`로 각 에이전트가 받는 내용을 확인하고 에이전트를 다시 시작합니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[보안 페이지](https://www.pathrule.io/security)에 따르면 로컬 모드는 계정이 필요 없고 지식을 `~/.pathrule`의 로컬 데이터베이스에 저장하며 본인 사용자만 읽을 수 있습니다.** 클라우드로 옮기려면 미리보기와 별도 승인이 필요하며 소스 코드는 자동으로 업로드되지 않습니다.",
          "클라우드 모드에서는 메모리, 규칙, 스킬과 에이전트 활동의 작업 요약 및 파일 경로가 Cloudflare의 워크스페이스에 저장됩니다. Anthropic은 주제 이름을 붙이기 위해 키워드, 폴더 경로, 주제당 최대 여섯 개의 항목 제목을 받습니다. 코딩 에이전트의 데이터는 해당 제공사의 규정을 따릅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사의 설명입니다. PromptQuorum은 코드나 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "가격",
        "content": [
          "**로컬 사용은 무료이며 유료 요금제는 클라우드 AI 크레딧과 팀 기능을 더합니다.**"
        ],
        "columns": [
          "요금제",
          "가격",
          "추가 내용"
        ],
        "rows": [
          {
            "요금제": "Solo",
            "가격": "무료",
            "추가 내용": "1석, 로컬 워크스페이스 무제한"
          },
          {
            "요금제": "Pro",
            "가격": "연간 결제 월 $19, 월 결제 $24",
            "추가 내용": "1인, 더 많은 AI 크레딧"
          },
          {
            "요금제": "Team",
            "가격": "연간 1석 $15, 월 결제 $19",
            "추가 내용": "2석 이상, 팀 지식 공유"
          },
          {
            "요금제": "Enterprise",
            "가격": "문의",
            "추가 내용": "자체 호스팅, SSO, 감사 로그"
          }
        ],
        "note": "2026년 12월 25일 [가격 페이지](https://www.pathrule.io/pricing) 기준입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "도구",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[Claude-Mem](/ko/power-local-llm/claude-mem-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / Apache-2.0",
            "주요 차이": "모델이 세션에서 노트를 작성"
          },
          {
            "도구": "[LongMemory](/ko/power-local-llm/longmemory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "여러 AI 도구용 자체 호스팅 메모리"
          },
          {
            "도구": "[Memmy](/ko/power-local-llm/memmy-agent-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "대화에서 메모리를 쌓는 데스크톱 에이전트"
          }
        ],
        "note": "최신 라이선스와 가격은 각 프로젝트 페이지에서 확인하십시오. Pathrule과 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "벤치마크 수치는 믿을 만합니까?",
            "a": "개발사 자체의 [PathruleBench](https://github.com/pathrule/benchmark)입니다. Claude Code를 CLAUDE.md 파일 방식과 비교해 2,000개 항목에서 작업 체인당 비용이 55% 낮았다고 밝힙니다. PromptQuorum은 재현하지 않았습니다."
          },
          {
            "q": "저장된 내용을 읽고 수정할 수 있습니까?",
            "a": "가능합니다. CLI에 `pathrule search`와 `memory list`가 있고, `pathrule ui`는 로컬 지식용 브라우저 콘솔을 엽니다."
          },
          {
            "q": "Pathrule Cloud 없이 팀이 노트를 공유할 수 있습니까?",
            "a": "구성원 간 공유는 클라우드 기능입니다. 자체 호스팅 배포는 Enterprise 요금제에 있으며 조건은 영업팀과 정합니다."
          },
          {
            "q": "Pathrule을 쓰려면 모델을 실행해야 합니까?",
            "a": "아닙니다. 프로젝트에 따르면 컴퓨터에서 실행되는 모델은 없으며 에이전트는 자체 모델 제공사를 씁니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Pathrule은 여러 코딩 에이전트를 오가며 프로젝트 결정을 폴더별로 남기고 싶은 개발자, 특히 Claude Code나 Codex 사용자에게 맞습니다. 프롬프트 텍스트가 두 번째 클라우드 서비스로 가면 안 된다면 `--local`을 쓰고, 로컬 모델을 쓰는 문서화된 방법이나 Cursor, Copilot, Windsurf에도 CLI 설정 훅이 필요하면 다른 도구를 선택하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Pathrule 웹사이트](https://www.pathrule.io): 제품 설명, 2026년 12월 25일 확인.",
          "[Pathrule 저장소](https://github.com/pathrule/pathrule): README와 라이선스, 2026년 12월 25일 확인.",
          "[보안 페이지](https://www.pathrule.io/security): 로컬과 클라우드의 데이터 흐름.",
          "[개인정보 처리방침](https://www.pathrule.io/privacy-policy): 프롬프트 텍스트, 수탁사, 주소.",
          "[가격 페이지](https://www.pathrule.io/pricing): 요금제와 한도.",
          "[변경 기록](https://www.pathrule.io/changelog): 오픈소스 1.0 발표."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Claude-Mem 리뷰](/ko/power-local-llm/claude-mem-review): 코딩 에이전트의 세션 메모리.",
          "[LongMemory 리뷰](/ko/power-local-llm/longmemory-review): 자체 호스팅 영구 메모리.",
          "[Memmy 리뷰](/ko/power-local-llm/memmy-agent-review): 메모리를 공유하는 데스크톱 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
