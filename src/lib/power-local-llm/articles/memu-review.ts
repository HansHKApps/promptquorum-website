// memU review
// Slug: memu-review
// Sources read 2026-12-25 (no hands-on testing): https://memu.pro, https://github.com/NevaMind-AI/memU, https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md, https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md, https://memu.so/privacy, https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py, https://pypi.org/project/memu-cli/, https://github.com/NevaMind-AI/memU/releases
// No pictures (owner rule 2026-12-25).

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
    "originalSource": "https://memu.pro",
    "nugget": {
      "angle": "one Markdown memory for your agents, local with only an embedding model",
      "fact": "The README says memU shares memories and skills across supported agents (Codex, Claude Code, Cursor, OpenClaw, Hermes, WorkBuddy, pi) through one backend, and the local MemoryService needs no separate chat model for generation.",
      "sourceUrl": "https://github.com/NevaMind-AI/memU",
      "readDate": "2027-01-01"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "memU Review: One Memory for Your Agents, Cloud or Local",
    "seoTitle": "memU Review: One Memory for Your Agents, Cloud or Local",
    "intro": "memU is an Apache-2.0 memory tool from [NevaMind-AI](https://memu.pro) that gives coding agents such as Claude Code, Codex and Cursor a shared, readable memory. It can store that memory on your own computer or in MemU Cloud. This review is based on the official site, the repository, the documentation and the privacy policy.",
    "metaDescription": "memU review: one Markdown memory shared by Claude Code, Codex, Cursor and more. Local mode needs only an embedding model. Setup, privacy and telemetry.",
    "twitterDescription": "One Markdown memory for seven agents. Local mode runs on an embedding model alone, no extra chat model. Setup and privacy facts.",
    "audience": "Developers who want their coding agents to remember across sessions and need to decide between local and cloud storage.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "memU review",
    "targetKeywords": [
      "memU review",
      "memu memory agent",
      "memu local setup",
      "memu cloud privacy",
      "agent memory for claude code",
      "memu ollama",
      "memu telemetry"
    ],
    "current_models_mentioned": [
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**memU gives seven agents, including Claude Code, Codex and Cursor, one shared memory in plain Markdown, and in local mode it needs only a small embedding model, no extra chat model.** Your agent decides what to remember and memU stores and finds it. For confidential work, pick local mode with a local embedding service.",
    "quickAnswerTop": {
      "en": {
        "question": "Can memU run locally?",
        "answer": "Yes. The [configuration guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) describes a local mode with a SQLite or Postgres database and your own embedding service, with Ollama as the documented example.",
        "bullets": [
          "Local mode needs an embedding model, for example nomic-embed-text on Ollama.",
          "The installer registers hooks or a plugin in your agent.",
          "Client telemetry is on by default and can be switched off."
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
        "label": "Before You Install memU",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is memU?",
        "anchor": "what-is-memu"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Set Up memU",
        "anchor": "setup-steps"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-model-support"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "memU is an open-source tool that turns the history of your coding agent into Markdown memory and skills that other sessions and agents can retrieve."
          },
          {
            "type": "plain-terms",
            "text": "Your assistant forgets things between sessions; memU writes the useful parts down as text files and hands them back when a similar task comes up."
          }
        ],
        "items": [
          "One memory shared by Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy and pi.",
          "Local storage: SQLite on your computer or your own Postgres server. Cloud storage is free but not encrypted at rest, according to the privacy policy.",
          "Version: memu-cli 0.11.0 of 30 December 2026; last code update 30 December 2026.",
          "License: Apache-2.0; Python 3.11 or newer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 1 January 2027. PromptQuorum has not hands-on tested memU."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install memU",
        "content": "**Decide where memory lives before you paste the one-line install message.**",
        "items": [
          "What a quick start does not show: the [getting-started guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) recommends Cloud first, while the [privacy policy](https://memu.so/privacy) says Cloud content and API keys are not encrypted at rest.",
          "Be careful: the installer registers hooks or a plugin in your agent, for Claude Code in ~/.claude/settings.json, and client telemetry is on until you set MEMU_TELEMETRY=0 ([changelog](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)).",
          "Alternatives: [Letta](/power-local-llm/letta-review), [Cognee](/power-local-llm/cognee-review) or [Memanto](/power-local-llm/memanto-review), depending on how you want to build or host memory."
        ]
      },
      "overview": {
        "id": "what-is-memu",
        "title": "What Is memU?",
        "content": [
          "**memU connects to a desktop or coding agent and keeps what it learned between sessions.** Hooks or a plugin start a background task, your agent itself decides what is worth saving, and memU stores and embeds the resulting Markdown. The README says the local memory service needs no separate chat model.",
          "That has a consequence the quick start does not spell out: if the agent doing the summarising uses a cloud model, session content reaches that model provider even when the memory is stored locally."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**memU is installed as the Python package memu-cli; there is no desktop installer.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`uv tool install memu-cli`, then the install command for your agent, for example `memu-claude-code install`"
          },
          {
            "Item": "Website",
            "Details": "[memu.pro](https://memu.pro)"
          },
          {
            "Item": "Source code",
            "Details": "[NevaMind-AI/memU](https://github.com/NevaMind-AI/memU), Apache-2.0"
          },
          {
            "Item": "Version",
            "Details": "memu-cli 0.11.0 on PyPI, 30 December 2026"
          },
          {
            "Item": "Last update",
            "Details": "30 December 2026 (code commit)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro also has an older privacy page under a different company name; this review uses the newer memu.so policy, which states that it covers memu.pro too."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Set Up memU",
        "content": "**Four steps from the [getting-started guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md), shown here for Claude Code with local storage.**",
        "numberedItems": [
          "Install the package with uv: `uv tool install memu-cli`. If the command is not found, run `uv tool update-shell` and reopen the terminal.",
          "For local mode, install Ollama and run `ollama pull nomic-embed-text`.",
          "Save the settings: `memu-claude-code config --local --db \"~/.memu/memu.sqlite3\" --embed-provider openai --embed-model nomic-embed-text --embed-base-url \"http://localhost:11434/v1\" --embed-api-key \"ollama\"`",
          "Run `memu-claude-code install`, then open a new Claude Code session.",
          "Check the connection with `memu-claude-code doctor`."
        ],
        "note": "For other agents, replace the command prefix, for example `memu-codex` or `memu-cursor`. Instead of the manual steps you can ask your agent to read [memu.so/SKILL.md](https://memu.so/SKILL.md) and install memU."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": "**memU itself is a light Python tool: it needs Python 3.11 or newer, and uv can download that for you.** The documentation states no minimum RAM or GPU.",
        "items": [
          "Local mode adds an embedding service. The documented default, [nomic-embed-text on Ollama](https://ollama.com/library/nomic-embed-text), is a download of about 274 MB.",
          "The chat work stays with the agent you already use, so memU adds no chat model to your machine."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Local Model Support",
        "content": "**Local mode works with any embedding service that has an OpenAI-compatible endpoint; the [configuration guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) uses Ollama as its default.** It also documents OpenAI and Doubao. Changing the embedding model later does not re-encode stored vectors. Your coding agent still summarises sessions with its own model, so a cloud agent sees that content."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": "**After setup, memU works in the background, and you can also query it yourself.**",
        "items": [
          "`memu-claude-code retrieve \"project deployment decisions\"` searches the memory for a topic.",
          "A note such as \"Use pnpm for this project\" is saved under memory, so a later session in another agent can find it.",
          "A way to reproduce and fix a build failure is saved as a skill, a reusable Markdown procedure."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Shared memory.** One backend serves all supported agents on the machine.",
          "**Readable output.** Memory and skills are Markdown that you can open and edit.",
          "**Local embeddings.** Any service with an OpenAI-compatible embeddings endpoint can be set, including Ollama.",
          "**Uninstall keeps data.** Removing a host integration leaves your memory store unless you ask for deletion."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": "**These points come from the official documentation.**",
        "items": [
          "Switching from Cloud to local does not move your memories ([configuration guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)). Back up first.",
          "Variables exported only in one terminal may not reach the background tasks; put settings in `~/.memu/config.toml`.",
          "Open a new session after installing, or the hooks are not loaded.",
          "Do not expect a new memory from every session: brief factual questions can be skipped, and background runs have a 30-minute cooldown ([memorization guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)).",
          "Keep `config.toml` private: it holds your keys in plain text."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**In local mode the database stays on your computer, but the embedding service you pick receives the text it embeds.** The [configuration guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) says fully offline operation needs local embeddings. The same file holds your keys in plain text.",
          "For MemU Cloud, the [privacy policy](https://memu.so/privacy) of NEVAMIND AI PTE. LTD. says memory segments are sent to Voyage AI or another vectorization provider, search requests are stored, and no backup or export is promised. Separately, the telemetry setting is on in the shipped configuration; the code comments say it sends counts, not memory text."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers who switch between agents** and want one set of notes and skills.",
          "**People who can run local embeddings** and keep the database on their own disk.",
          "**Teams that review what gets stored,** since the output is plain Markdown."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Letta](/power-local-llm/letta-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache 2.0",
            "Key difference": "A framework for building agents with long-term memory, not a sidecar for coding agents"
          },
          {
            "App": "[Cognee](/power-local-llm/cognee-review)",
            "Platforms": "Docker",
            "License": "Apache-2.0",
            "Key difference": "A self-hosted memory engine built around a knowledge graph"
          },
          {
            "App": "[Memanto](/power-local-llm/memanto-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "A memory agent for coding agents, hosted or local with Docker and Ollama"
          }
        ],
        "note": "Compare license, hosting and data flow on each project page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does memU cost money?",
            "a": "The [getting-started guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) calls Cloud free, including its embeddings, and the code is Apache-2.0. Your own embedding or model provider may charge you."
          },
          {
            "q": "Does switching from Cloud to local move my memories?",
            "a": "No. The [configuration guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) says switching the backend does not migrate memories."
          },
          {
            "q": "How do I turn telemetry off?",
            "a": "Set MEMU_TELEMETRY=0 or DO_NOT_TRACK=1, or set enabled = false in the telemetry block of the configuration file."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "memU fits developers who want coding agents to share readable memory and are willing to configure it. Use local mode with local embeddings for confidential projects, switch telemetry off if you do not want usage events sent, and treat MemU Cloud as unsuitable for secrets, as its own policy advises against submitting passwords or keys."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[memU website](https://memu.pro)",
          "[memU repository and README](https://github.com/NevaMind-AI/memU)",
          "[Configuration reference](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)",
          "[Getting-started guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)",
          "[memU privacy policy, effective 20 September 2026](https://memu.so/privacy)",
          "[Client event reporting code](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)",
          "[memu-cli on PyPI](https://pypi.org/project/memu-cli/)",
          "[Release list](https://github.com/NevaMind-AI/memU/releases)",
          "[memU changelog](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)",
          "[Memorization guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)",
          "[nomic-embed-text on Ollama](https://ollama.com/library/nomic-embed-text)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Letta Review](/power-local-llm/letta-review) — agent framework with long-term memory",
          "[Cognee Review](/power-local-llm/cognee-review) — graph-based memory engine",
          "[Memanto Review](/power-local-llm/memanto-review) — shared memory for coding agents",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "memU Review: One Memory for Your Agents, Cloud or Local",
      "description": "memU review: one Markdown memory shared by Claude Code, Codex, Cursor and more. Local mode needs only an embedding model. Setup, privacy and telemetry.",
      "url": "https://www.promptquorum.com/power-local-llm/memu-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "memU",
          "url": "https://memu.pro"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/memu-review"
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
          "name": "memU Review",
          "item": "https://www.promptquorum.com/power-local-llm/memu-review"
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
    "title": "memU Rezension: Ein Gedächtnis für Agenten, auch lokal",
    "seoTitle": "memU Rezension: Ein Gedächtnis für Agenten, auch lokal",
    "intro": "memU ist ein Speicherwerkzeug unter Apache 2.0 von [NevaMind-AI](https://memu.pro), das Coding-Agenten wie Claude Code, Codex und Cursor ein gemeinsames, lesbares Gedächtnis gibt. Es liegt wahlweise auf Ihrem Rechner oder in der MemU Cloud. Grundlage dieser Rezension sind Website, Repository, Dokumentation und Datenschutzerklärung.",
    "metaDescription": "memU-Rezension: ein Markdown-Gedächtnis für Claude Code, Codex, Cursor und mehr. Lokal genügt ein Embedding-Modell. Einrichtung, Datenschutz, Telemetrie.",
    "twitterDescription": "Ein Markdown-Gedächtnis für sieben Agenten. Lokal reicht ein Embedding-Modell, kein zusätzliches Chatmodell. Einrichtung und Datenschutz.",
    "audience": "Für Entwickler, deren Coding-Agenten sich über Sitzungen hinweg erinnern sollen und die zwischen lokalem und Cloud-Speicher wählen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "memU Test",
    "targetKeywords": [
      "memU Test",
      "memU Gedächtnis für Agenten",
      "memU lokal installieren",
      "memU Cloud Datenschutz",
      "Gedächtnis für Claude Code",
      "memU Ollama",
      "memU Telemetrie"
    ],
    "current_models_mentioned": [
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**memU gibt sieben Agenten, darunter Claude Code, Codex und Cursor, ein gemeinsames Gedächtnis in einfachem Markdown. Im lokalen Modus genügt dafür ein kleines Embedding-Modell, ein zusätzliches Chatmodell braucht es nicht.** Ihr Agent entscheidet, was er sich merkt, memU speichert und findet es. Für Vertrauliches wählen Sie den lokalen Modus mit lokalem Embedding-Dienst.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft memU lokal?",
        "answer": "Ja. Die [Konfigurationsanleitung](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) beschreibt einen lokalen Modus mit SQLite- oder Postgres-Datenbank und eigenem Embedding-Dienst; als Beispiel dient Ollama.",
        "bullets": [
          "Der lokale Modus braucht ein Embedding-Modell, etwa nomic-embed-text in Ollama.",
          "Der Installer richtet Hooks oder ein Plugin in Ihrem Agenten ein.",
          "Die Client-Telemetrie ist ab Werk eingeschaltet und lässt sich abschalten."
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
        "label": "Bevor Sie memU installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist memU?",
        "anchor": "what-is-memu"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "memU einrichten",
        "anchor": "setup-steps"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-model-support"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Von den Quellen belegte Funktionen",
        "anchor": "key-features"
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
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Mitbewerber und Alternativen",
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
            "text": "memU ist ein Open-Source-Werkzeug, das aus dem Verlauf Ihres Coding-Agenten Markdown-Notizen und Skills macht, die andere Sitzungen und Agenten abrufen können."
          },
          {
            "type": "plain-terms",
            "text": "Ihr Assistent vergisst zwischen den Sitzungen vieles. memU schreibt das Nützliche in Textdateien und reicht es bei ähnlichen Aufgaben wieder zurück."
          }
        ],
        "items": [
          "Ein Gedächtnis für Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy und pi.",
          "Lokaler Speicher: SQLite auf dem Rechner oder ein eigener Postgres-Server. Der Cloud-Speicher ist kostenlos, laut Datenschutzerklärung aber im Ruhezustand unverschlüsselt.",
          "Version: memu-cli 0.11.0 vom 30. Dezember 2026; letzte Code-Änderung am 30. Dezember 2026.",
          "Lizenz: Apache 2.0; Python 3.11 oder neuer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 1. Januar 2027. PromptQuorum hat memU nicht selbst getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie memU installieren",
        "content": "**Entscheiden Sie vor dem Einfügen der Installationsnachricht, wo das Gedächtnis liegen soll.**",
        "items": [
          "Was der Schnellstart nicht zeigt: Der [Einstiegsleitfaden](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) empfiehlt zuerst die Cloud, die [Datenschutzerklärung](https://memu.so/privacy) nennt Cloud-Inhalte und API-Schlüssel dagegen unverschlüsselt.",
          "Vorsicht: Der Installer richtet Hooks oder ein Plugin in Ihrem Agenten ein, bei Claude Code in ~/.claude/settings.json, und die Client-Telemetrie bleibt aktiv, bis Sie MEMU_TELEMETRY=0 setzen ([Änderungsprotokoll](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)).",
          "Alternativen: [Letta](/de/power-local-llm/letta-review), [Cognee](/de/power-local-llm/cognee-review) oder [Memanto](/de/power-local-llm/memanto-review), je nachdem, wie Sie Gedächtnis bauen oder hosten möchten."
        ]
      },
      "overview": {
        "id": "what-is-memu",
        "title": "Was ist memU?",
        "content": [
          "**memU verbindet sich mit einem Desktop- oder Coding-Agenten und bewahrt Gelerntes über Sitzungen hinweg auf.** Hooks oder ein Plugin starten eine Hintergrundaufgabe, Ihr Agent entscheidet selbst, was aufbewahrt wird, und memU speichert und indiziert das Markdown. Laut README braucht der lokale Speicherdienst kein eigenes Chatmodell.",
          "Daraus folgt etwas, das der Schnellstart nicht ausspricht: Nutzt der zusammenfassende Agent ein Cloud-Modell, gelangen Sitzungsinhalte zu dessen Anbieter, auch wenn das Gedächtnis lokal liegt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**memU wird als Python-Paket memu-cli installiert; einen Desktop-Installer gibt es nicht.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Angaben": "`uv tool install memu-cli`, danach der Installationsbefehl des Agenten, z. B. `memu-claude-code install`"
          },
          {
            "Punkt": "Website",
            "Angaben": "[memu.pro](https://memu.pro)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[NevaMind-AI/memU](https://github.com/NevaMind-AI/memU), Apache 2.0"
          },
          {
            "Punkt": "Version",
            "Angaben": "memu-cli 0.11.0 auf PyPI, 30. Dezember 2026"
          },
          {
            "Punkt": "Letztes Update",
            "Angaben": "30. Dezember 2026 (Code-Commit)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro hat zusätzlich eine ältere Datenschutzseite mit anderem Firmennamen. Diese Rezension stützt sich auf die neuere Erklärung auf memu.so, die ausdrücklich auch memu.pro abdeckt."
      },
      "setup": {
        "id": "setup-steps",
        "title": "memU einrichten",
        "content": "**Die Schritte aus dem [Einstiegsleitfaden](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md), hier für Claude Code mit lokalem Speicher.**",
        "numberedItems": [
          "Installieren Sie das Paket mit uv: `uv tool install memu-cli`. Wird der Befehl nicht gefunden, führen Sie `uv tool update-shell` aus und öffnen das Terminal neu.",
          "Für den lokalen Modus installieren Sie Ollama und führen `ollama pull nomic-embed-text` aus.",
          "Speichern Sie die Einstellungen: `memu-claude-code config --local --db \"~/.memu/memu.sqlite3\" --embed-provider openai --embed-model nomic-embed-text --embed-base-url \"http://localhost:11434/v1\" --embed-api-key \"ollama\"`",
          "Führen Sie `memu-claude-code install` aus und öffnen Sie eine neue Claude-Code-Sitzung.",
          "Prüfen Sie die Verbindung mit `memu-claude-code doctor`."
        ],
        "note": "Bei anderen Agenten ersetzen Sie das Präfix, etwa `memu-codex` oder `memu-cursor`. Statt der Handarbeit können Sie Ihren Agenten bitten, [memu.so/SKILL.md](https://memu.so/SKILL.md) zu lesen und memU zu installieren."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": "**memU selbst ist ein schlankes Python-Werkzeug: Es braucht Python 3.11 oder neuer, das uv selbst herunterladen kann.** Die Dokumentation nennt weder Mindest-RAM noch GPU.",
        "items": [
          "Der lokale Modus braucht zusätzlich einen Embedding-Dienst. Der dokumentierte Standard, [nomic-embed-text in Ollama](https://ollama.com/library/nomic-embed-text), ist ein Download von rund 274 MB.",
          "Die Chatarbeit bleibt bei dem Agenten, den Sie ohnehin nutzen; memU bringt kein eigenes Chatmodell auf Ihren Rechner."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Unterstützung lokaler Modelle",
        "content": "**Der lokale Modus arbeitet mit jedem Embedding-Dienst mit OpenAI-kompatiblem Endpunkt; die [Konfigurationsanleitung](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) nutzt standardmäßig Ollama.** Außerdem sind OpenAI und Doubao dokumentiert. Ein späterer Wechsel des Embedding-Modells kodiert gespeicherte Vektoren nicht neu. Ihr Coding-Agent fasst Sitzungen weiterhin mit seinem eigenen Modell zusammen, ein Cloud-Agent sieht diese Inhalte also."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": "**Nach der Einrichtung arbeitet memU im Hintergrund, Sie können es aber auch selbst abfragen.**",
        "items": [
          "`memu-claude-code retrieve \"Entscheidungen zum Deployment\"` durchsucht das Gedächtnis zu einem Thema.",
          "Eine Notiz wie „Für dieses Projekt pnpm verwenden“ wird als Erinnerung gespeichert, sodass sie auch eine spätere Sitzung in einem anderen Agenten findet.",
          "Ein Weg, einen Build-Fehler nachzustellen und zu beheben, wird als Skill gespeichert, also als wiederverwendbare Markdown-Anleitung."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "items": [
          "**Gemeinsames Gedächtnis.** Ein Backend bedient alle unterstützten Agenten auf dem Rechner.",
          "**Lesbare Ausgabe.** Gedächtnis und Skills sind Markdown-Dateien zum Öffnen und Bearbeiten.",
          "**Lokale Embeddings.** Jeder Dienst mit OpenAI-kompatiblem Embedding-Endpunkt ist einstellbar, auch Ollama.",
          "**Deinstallation behält Daten.** Ohne ausdrückliche Löschung bleibt der Speicher erhalten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": "**Diese Punkte stammen aus der offiziellen Dokumentation.**",
        "items": [
          "Der Wechsel von Cloud zu lokal überträgt keine Erinnerungen ([Konfigurationsanleitung](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)). Sichern Sie vorher.",
          "Variablen, die nur in einem Terminal gesetzt sind, erreichen die Hintergrundaufgaben womöglich nicht; tragen Sie sie in `~/.memu/config.toml` ein.",
          "Öffnen Sie nach der Installation eine neue Sitzung, sonst werden die Hooks nicht geladen.",
          "Nicht jede Sitzung erzeugt eine neue Erinnerung: Kurze Sachfragen können übergangen werden, und Hintergrundläufe haben 30 Minuten Wartezeit ([Leitfaden zum Speichern](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)).",
          "Halten Sie `config.toml` privat: Die Schlüssel stehen darin im Klartext."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Im lokalen Modus bleibt die Datenbank auf Ihrem Rechner, der gewählte Embedding-Dienst erhält jedoch den eingebetteten Text.** Laut [Konfigurationsanleitung](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) ist vollständiger Offline-Betrieb nur mit lokalen Embeddings möglich. Die Konfigurationsdatei enthält Ihre Schlüssel im Klartext.",
          "Für die MemU Cloud nennt die [Datenschutzerklärung](https://memu.so/privacy) der NEVAMIND AI PTE. LTD.: Speichersegmente gehen an Voyage AI oder einen anderen Vektorisierungsdienst, Suchanfragen werden gespeichert, Backup oder Export werden nicht zugesagt. Zudem ist die Telemetrie in der mitgelieferten Konfiguration aktiv; laut Code-Kommentaren werden Zählwerte, keine Inhalte gesendet."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Entwickler, die zwischen Agenten wechseln** und eine gemeinsame Notizsammlung wollen.",
          "**Wer lokale Embeddings betreiben kann** und die Datenbank auf der eigenen Platte behält.",
          "**Teams, die Gespeichertes prüfen,** weil die Ausgabe einfaches Markdown ist."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mitbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Letta](/de/power-local-llm/letta-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache 2.0",
            "Wichtigster Unterschied": "Framework für Agenten mit Langzeitgedächtnis statt Zusatz für Coding-Agenten"
          },
          {
            "App": "[Cognee](/de/power-local-llm/cognee-review)",
            "Plattformen": "Docker",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Selbst gehostete Speicher-Engine auf Basis eines Wissensgraphen"
          },
          {
            "App": "[Memanto](/de/power-local-llm/memanto-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Gedächtnis-Agent für Coding-Agenten, gehostet oder lokal mit Docker und Ollama"
          }
        ],
        "note": "Vergleichen Sie Lizenz, Betrieb und Datenfluss auf den jeweiligen Projektseiten."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kostet memU Geld?",
            "a": "Der [Einstiegsleitfaden](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) nennt die Cloud samt Embeddings kostenlos, der Code steht unter Apache 2.0. Eigene Embedding- oder Modellanbieter können Kosten berechnen."
          },
          {
            "q": "Werden beim Wechsel von Cloud zu lokal Daten übertragen?",
            "a": "Nein. Laut [Konfigurationsanleitung](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) migriert ein Backend-Wechsel keine Erinnerungen."
          },
          {
            "q": "Wie schalte ich die Telemetrie ab?",
            "a": "MEMU_TELEMETRY=0 oder DO_NOT_TRACK=1 setzen oder im Telemetrie-Block der Konfiguration enabled = false eintragen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "memU passt zu Entwicklern, deren Coding-Agenten ein lesbares Gedächtnis teilen sollen und die etwas Konfiguration nicht scheuen. Für vertrauliche Projekte empfiehlt sich der lokale Modus mit lokalen Embeddings. Wer keine Nutzungsereignisse senden will, schaltet die Telemetrie ab. Geheimnisse gehören laut eigener Datenschutzerklärung nicht in die MemU Cloud."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von memU](https://memu.pro)",
          "[Repository und README](https://github.com/NevaMind-AI/memU)",
          "[Konfigurationsreferenz](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)",
          "[Einstiegsleitfaden](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)",
          "[Datenschutzerklärung, gültig ab 20. September 2026](https://memu.so/privacy)",
          "[Code der Ereignismeldungen](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)",
          "[memu-cli auf PyPI](https://pypi.org/project/memu-cli/)",
          "[Release-Liste](https://github.com/NevaMind-AI/memU/releases)",
          "[Änderungsprotokoll von memU](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)",
          "[Leitfaden zum Speichern](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)",
          "[nomic-embed-text bei Ollama](https://ollama.com/library/nomic-embed-text)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Letta Rezension](/de/power-local-llm/letta-review) — Agenten-Framework mit Langzeitgedächtnis",
          "[Cognee Rezension](/de/power-local-llm/cognee-review) — graphbasierte Speicher-Engine",
          "[Memanto Rezension](/de/power-local-llm/memanto-review) — gemeinsames Gedächtnis für Coding-Agenten",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge"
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
    "title": "memU Reseña: una memoria para tus agentes, nube o local",
    "seoTitle": "memU Reseña: una memoria para tus agentes, nube o local",
    "intro": "memU es una herramienta de memoria con licencia Apache 2.0, de [NevaMind-AI](https://memu.pro), que da a agentes de programación como Claude Code, Codex y Cursor una memoria compartida y legible. La guarda en tu equipo o en MemU Cloud. Este análisis se basa en la web oficial, el repositorio, la documentación y la política de privacidad.",
    "metaDescription": "Reseña de memU: una memoria Markdown compartida por Claude Code, Codex, Cursor y más. En local basta un modelo de embeddings. Instalación y privacidad.",
    "twitterDescription": "Una memoria Markdown para siete agentes. En local basta un modelo de embeddings, sin otro modelo de chat. Instalación y privacidad.",
    "audience": "Desarrolladores que quieren que sus agentes recuerden entre sesiones y deben elegir entre almacenamiento local o en la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "memU análisis",
    "targetKeywords": [
      "memU análisis",
      "memU memoria para agentes",
      "instalar memU en local",
      "memU privacidad nube",
      "memoria para Claude Code",
      "memU Ollama",
      "memU telemetría"
    ],
    "current_models_mentioned": [
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**memU da a siete agentes, entre ellos Claude Code, Codex y Cursor, una memoria común en Markdown, y en modo local le basta un modelo de embeddings pequeño, sin otro modelo de chat.** Tu agente decide qué recordar y memU lo guarda y lo encuentra. Para trabajo confidencial, elige el modo local con un servicio de embeddings local.",
    "quickAnswerTop": {
      "es": {
        "question": "¿memU funciona en local?",
        "answer": "Sí. La [guía de configuración](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) describe un modo local con base de datos SQLite o Postgres y tu propio servicio de embeddings, con Ollama como ejemplo.",
        "bullets": [
          "El modo local necesita un modelo de embeddings, por ejemplo nomic-embed-text en Ollama.",
          "El instalador registra hooks o un plugin en tu agente.",
          "La telemetría del cliente viene activada y se puede desactivar."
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
        "label": "Antes de instalar memU",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es memU?",
        "anchor": "what-is-memu"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar memU",
        "anchor": "setup-steps"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-model-support"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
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
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "memU es una herramienta de código abierto que convierte el historial de tu agente en memoria y habilidades en Markdown que otras sesiones y agentes pueden recuperar."
          },
          {
            "type": "plain-terms",
            "text": "Tu asistente olvida cosas entre sesiones; memU anota lo útil en archivos de texto y se lo devuelve cuando aparece una tarea parecida."
          }
        ],
        "items": [
          "Una memoria compartida por Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy y pi.",
          "Almacenamiento local: SQLite en tu equipo o tu propio servidor Postgres. La nube es gratuita pero, según la política de privacidad, no cifra los datos en reposo.",
          "Versión: memu-cli 0.11.0 del 30 de diciembre de 2026; último cambio de código el 30 de diciembre de 2026.",
          "Licencia: Apache 2.0; Python 3.11 o posterior."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las fuentes listadas abajo, leídas el 1 de enero de 2027. PromptQuorum no ha probado memU de forma práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar memU",
        "content": "**Decide dónde vivirá la memoria antes de pegar el mensaje de instalación.**",
        "items": [
          "Lo que el inicio rápido no muestra: la [guía de inicio](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) recomienda primero la nube, mientras que la [política de privacidad](https://memu.so/privacy) dice que allí el contenido y las claves API no se cifran en reposo.",
          "Atención: el instalador registra hooks o un plugin en tu agente, en Claude Code dentro de ~/.claude/settings.json, y la telemetría sigue activa hasta que definas MEMU_TELEMETRY=0 ([registro de cambios](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)).",
          "Alternativas: [Letta](/es/power-local-llm/letta-review), [Cognee](/es/power-local-llm/cognee-review) o [Memanto](/es/power-local-llm/memanto-review), según cómo quieras construir o alojar la memoria."
        ]
      },
      "overview": {
        "id": "what-is-memu",
        "title": "¿Qué es memU?",
        "content": [
          "**memU se conecta a un agente de escritorio o de código y conserva lo aprendido entre sesiones.** Unos hooks o un plugin lanzan una tarea en segundo plano, tu propio agente decide qué merece guardarse y memU almacena e indexa el Markdown resultante. Según el README, el servicio de memoria local no necesita un modelo de chat aparte.",
          "Eso implica algo que el inicio rápido no dice: si el agente que resume usa un modelo en la nube, el contenido de la sesión llega a ese proveedor aunque la memoria se guarde en local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**memU se instala como el paquete de Python memu-cli; no hay instalador de escritorio.**"
        ],
        "columns": [
          "Elemento",
          "Detalle"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalle": "`uv tool install memu-cli` y después el comando del agente, por ejemplo `memu-claude-code install`"
          },
          {
            "Elemento": "Sitio web",
            "Detalle": "[memu.pro](https://memu.pro)"
          },
          {
            "Elemento": "Código fuente",
            "Detalle": "[NevaMind-AI/memU](https://github.com/NevaMind-AI/memU), Apache 2.0"
          },
          {
            "Elemento": "Versión",
            "Detalle": "memu-cli 0.11.0 en PyPI, 30 de diciembre de 2026"
          },
          {
            "Elemento": "Última actualización",
            "Detalle": "30 de diciembre de 2026 (commit de código)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalle": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro tiene además una página de privacidad más antigua con otro nombre de empresa. Aquí usamos la política más reciente de memu.so, que dice cubrir también memu.pro."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Cómo instalar memU",
        "content": "**Los pasos de la [guía de inicio](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md), aquí para Claude Code con almacenamiento local.**",
        "numberedItems": [
          "Instala el paquete con uv: `uv tool install memu-cli`. Si no se encuentra el comando, ejecuta `uv tool update-shell` y vuelve a abrir el terminal.",
          "Para el modo local, instala Ollama y ejecuta `ollama pull nomic-embed-text`.",
          "Guarda los ajustes: `memu-claude-code config --local --db \"~/.memu/memu.sqlite3\" --embed-provider openai --embed-model nomic-embed-text --embed-base-url \"http://localhost:11434/v1\" --embed-api-key \"ollama\"`",
          "Ejecuta `memu-claude-code install` y abre una sesión nueva de Claude Code.",
          "Comprueba la conexión con `memu-claude-code doctor`."
        ],
        "note": "Con otro agente, cambia el prefijo, por ejemplo `memu-codex` o `memu-cursor`. También puedes pedir a tu agente que lea [memu.so/SKILL.md](https://memu.so/SKILL.md) e instale memU."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": "**memU es una herramienta Python ligera: necesita Python 3.11 o superior, que uv puede descargar por ti.** La documentación no indica RAM mínima ni GPU.",
        "items": [
          "El modo local añade un servicio de embeddings. La opción documentada por defecto, [nomic-embed-text en Ollama](https://ollama.com/library/nomic-embed-text), es una descarga de unos 274 MB.",
          "La conversación la sigue llevando el agente que ya usas, así que memU no añade ningún modelo de chat a tu equipo."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Compatibilidad con modelos locales",
        "content": "**El modo local funciona con cualquier servicio de embeddings con un endpoint compatible con OpenAI; la [guía de configuración](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) usa Ollama por defecto.** También documenta OpenAI y Doubao. Cambiar después de modelo de embeddings no vuelve a codificar los vectores guardados. Tu agente de código sigue resumiendo las sesiones con su propio modelo, así que un agente en la nube ve ese contenido."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": "**Tras la instalación, memU trabaja en segundo plano, y también puedes consultarlo tú.**",
        "items": [
          "`memu-claude-code retrieve \"decisiones de despliegue\"` busca un tema en la memoria.",
          "Una nota como «usar pnpm en este proyecto» se guarda en la memoria y la puede encontrar después otro agente.",
          "La forma de reproducir y arreglar un fallo de compilación se guarda como skill, un procedimiento Markdown reutilizable."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Memoria compartida.** Un mismo backend sirve a todos los agentes compatibles del equipo.",
          "**Salida legible.** La memoria y las habilidades son Markdown que puedes abrir y editar.",
          "**Embeddings locales.** Se puede usar cualquier servicio con endpoint compatible con OpenAI, incluido Ollama.",
          "**Desinstalar conserva los datos.** El almacén permanece salvo que pidas borrarlo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "content": "**Estos puntos proceden de la documentación oficial.**",
        "items": [
          "Pasar de la nube a local no traslada tus recuerdos ([guía de configuración](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)). Haz antes una copia.",
          "Las variables definidas en un solo terminal pueden no llegar a las tareas en segundo plano; pon los ajustes en `~/.memu/config.toml`.",
          "Abre una sesión nueva después de instalar o los hooks no se cargarán.",
          "No toda sesión genera un recuerdo: las preguntas breves de datos pueden omitirse y las tareas en segundo plano esperan 30 minutos entre ejecuciones ([guía de memorización](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)).",
          "Mantén privado `config.toml`: guarda las claves en texto plano."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**En modo local la base de datos se queda en tu equipo, pero el servicio de embeddings que elijas recibe el texto que procesa.** La [guía de configuración](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) señala que trabajar totalmente sin conexión exige embeddings locales. El archivo de configuración guarda tus claves en texto plano.",
          "Para MemU Cloud, la [política de privacidad](https://memu.so/privacy) de NEVAMIND AI PTE. LTD. indica que los fragmentos se envían a Voyage AI u otro proveedor de vectorización, las búsquedas se almacenan y no se promete copia de seguridad ni exportación. Además, la telemetría viene activada en la configuración incluida; los comentarios del código dicen que envía recuentos, no texto de memoria."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que alternan agentes** y quieren un único conjunto de notas y habilidades.",
          "**Quien puede ejecutar embeddings locales** y conservar la base de datos en su disco.",
          "**Equipos que revisan lo almacenado,** ya que la salida es Markdown sin más."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Letta](/es/power-local-llm/letta-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache 2.0",
            "Diferencia principal": "Framework para crear agentes con memoria a largo plazo, no un complemento"
          },
          {
            "App": "[Cognee](/es/power-local-llm/cognee-review)",
            "Plataformas": "Docker",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Motor de memoria autoalojado basado en un grafo de conocimiento"
          },
          {
            "App": "[Memanto](/es/power-local-llm/memanto-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Agente de memoria para agentes de código, alojado o local con Docker y Ollama"
          }
        ],
        "note": "Compara licencia, alojamiento y flujo de datos en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿memU cuesta dinero?",
            "a": "La [guía de inicio](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) dice que la nube es gratuita, embeddings incluidos, y el código es Apache 2.0. Tu propio proveedor de embeddings o de modelos puede cobrarte."
          },
          {
            "q": "¿Al pasar de la nube a local se migran mis recuerdos?",
            "a": "No. La [guía de configuración](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) dice que cambiar de backend no migra la memoria."
          },
          {
            "q": "¿Cómo apago la telemetría?",
            "a": "Define MEMU_TELEMETRY=0 o DO_NOT_TRACK=1, o pon enabled = false en el bloque de telemetría del archivo de configuración."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "memU encaja con desarrolladores que quieren que sus agentes compartan una memoria legible y aceptan configurarla. En proyectos confidenciales, usa el modo local con embeddings locales y apaga la telemetría si no quieres enviar eventos de uso. La propia política pide no introducir contraseñas ni claves en MemU Cloud."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de memU](https://memu.pro)",
          "[Repositorio y README](https://github.com/NevaMind-AI/memU)",
          "[Referencia de configuración](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)",
          "[Guía de inicio](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)",
          "[Política de privacidad, vigente desde el 20 de septiembre de 2026](https://memu.so/privacy)",
          "[Código de envío de eventos](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)",
          "[memu-cli en PyPI](https://pypi.org/project/memu-cli/)",
          "[Lista de versiones](https://github.com/NevaMind-AI/memU/releases)",
          "[Registro de cambios de memU](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)",
          "[Guía de memorización](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)",
          "[nomic-embed-text en Ollama](https://ollama.com/library/nomic-embed-text)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Letta análisis](/es/power-local-llm/letta-review) — framework de agentes con memoria",
          "[Cognee análisis](/es/power-local-llm/cognee-review) — motor de memoria basado en grafos",
          "[Memanto análisis](/es/power-local-llm/memanto-review) — memoria compartida para agentes de código",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    "title": "memU Avis : une mémoire pour vos agents, cloud ou local",
    "seoTitle": "memU Avis : une mémoire pour vos agents, cloud ou local",
    "intro": "memU est un outil de mémoire sous licence Apache 2.0, de [NevaMind-AI](https://memu.pro), qui donne aux agents de code comme Claude Code, Codex et Cursor une mémoire partagée et lisible, stockée sur votre ordinateur ou dans MemU Cloud. Cette analyse repose sur le site officiel, le dépôt, la documentation et la politique de confidentialité.",
    "metaDescription": "Avis memU : une mémoire Markdown partagée par Claude Code, Codex, Cursor et d’autres. En local, un modèle d’embeddings suffit. Installation et données.",
    "twitterDescription": "Une mémoire Markdown pour sept agents. En local, un modèle d’embeddings suffit, sans modèle de chat en plus. Installation et données.",
    "audience": "Développeurs qui veulent que leurs agents se souviennent d’une session à l’autre et doivent choisir entre stockage local et cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "memU test",
    "targetKeywords": [
      "memU test",
      "memU mémoire pour agents",
      "installer memU en local",
      "memU cloud confidentialité",
      "mémoire pour Claude Code",
      "memU Ollama",
      "memU télémétrie"
    ],
    "current_models_mentioned": [
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**memU donne à sept agents, dont Claude Code, Codex et Cursor, une mémoire commune en simple Markdown, et en local un petit modèle d’embeddings suffit, sans modèle de chat supplémentaire.** Votre agent décide quoi retenir, memU le stocke et le retrouve. Pour un travail confidentiel, choisissez le mode local avec un service d’embeddings local.",
    "quickAnswerTop": {
      "fr": {
        "question": "memU fonctionne-t-il en local ?",
        "answer": "Oui. Le [guide de configuration](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) décrit un mode local avec une base SQLite ou Postgres et votre propre service d’embeddings, Ollama servant d’exemple.",
        "bullets": [
          "Le mode local exige un modèle d’embeddings, par exemple nomic-embed-text dans Ollama.",
          "L’installateur enregistre des hooks ou un plugin dans votre agent.",
          "La télémétrie du client est activée par défaut et peut être coupée."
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
        "label": "Avant d’installer memU",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que memU ?",
        "anchor": "what-is-memu"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer memU",
        "anchor": "setup-steps"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-model-support"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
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
        "label": "Pour qui",
        "anchor": "who-should-use"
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
            "text": "memU est un outil open source qui transforme l’historique de votre agent en mémoire et compétences Markdown réutilisables par d’autres sessions et agents."
          },
          {
            "type": "plain-terms",
            "text": "Votre assistant oublie d’une session à l’autre ; memU note l’essentiel dans des fichiers texte et le lui rend lors d’une tâche semblable."
          }
        ],
        "items": [
          "Une mémoire partagée par Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy et pi.",
          "Stockage local : SQLite sur votre machine ou votre serveur Postgres. Le cloud est gratuit mais, selon la politique de confidentialité, non chiffré au repos.",
          "Version : memu-cli 0.11.0 du 30 décembre 2026 ; dernière mise à jour du code le 30 décembre 2026.",
          "Licence : Apache 2.0 ; Python 3.11 ou plus récent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les sources listées plus bas, lues le 1er janvier 2027. PromptQuorum n’a pas testé memU en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer memU",
        "content": "**Choisissez l’emplacement de la mémoire avant de coller le message d’installation.**",
        "items": [
          "Ce que le démarrage rapide ne montre pas : le [guide de démarrage](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) recommande d’abord le cloud, alors que la [politique de confidentialité](https://memu.so/privacy) indique que contenus et clés API n’y sont pas chiffrés au repos.",
          "Prudence : l’installateur enregistre des hooks ou un plugin dans votre agent, pour Claude Code dans ~/.claude/settings.json, et la télémétrie reste active tant que MEMU_TELEMETRY=0 n’est pas défini ([journal des modifications](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)).",
          "Alternatives : [Letta](/fr/power-local-llm/letta-review), [Cognee](/fr/power-local-llm/cognee-review) ou [Memanto](/fr/power-local-llm/memanto-review), selon la façon dont vous voulez construire ou héberger la mémoire."
        ]
      },
      "overview": {
        "id": "what-is-memu",
        "title": "Qu’est-ce que memU ?",
        "content": [
          "**memU se connecte à un agent de bureau ou de code et conserve ce qu’il a appris d’une session à l’autre.** Des hooks ou un plugin lancent une tâche en arrière-plan, votre agent décide lui-même ce qui mérite d’être gardé, puis memU stocke et indexe le Markdown obtenu. Selon le README, le service de mémoire local ne demande pas de modèle de chat séparé.",
          "Conséquence que le démarrage rapide ne dit pas : si l’agent qui résume utilise un modèle cloud, le contenu de session parvient à ce fournisseur, même avec un stockage local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**memU s’installe comme paquet Python memu-cli ; il n’existe pas d’installateur de bureau.**"
        ],
        "columns": [
          "Élément",
          "Détail"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détail": "`uv tool install memu-cli`, puis la commande de l’agent, par exemple `memu-claude-code install`"
          },
          {
            "Élément": "Site web",
            "Détail": "[memu.pro](https://memu.pro)"
          },
          {
            "Élément": "Code source",
            "Détail": "[NevaMind-AI/memU](https://github.com/NevaMind-AI/memU), Apache 2.0"
          },
          {
            "Élément": "Version",
            "Détail": "memu-cli 0.11.0 sur PyPI, 30 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détail": "30 décembre 2026 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détail": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro possède aussi une page de confidentialité plus ancienne, sous un autre nom de société. Cette analyse s’appuie sur la politique plus récente de memu.so, qui dit couvrir également memu.pro."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Installer memU",
        "content": "**Les étapes du [guide de démarrage](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md), ici pour Claude Code avec stockage local.**",
        "numberedItems": [
          "Installez le paquet avec uv : `uv tool install memu-cli`. Si la commande est introuvable, lancez `uv tool update-shell` puis rouvrez le terminal.",
          "Pour le mode local, installez Ollama et lancez `ollama pull nomic-embed-text`.",
          "Enregistrez les réglages : `memu-claude-code config --local --db \"~/.memu/memu.sqlite3\" --embed-provider openai --embed-model nomic-embed-text --embed-base-url \"http://localhost:11434/v1\" --embed-api-key \"ollama\"`",
          "Lancez `memu-claude-code install`, puis ouvrez une nouvelle session Claude Code.",
          "Vérifiez la connexion avec `memu-claude-code doctor`."
        ],
        "note": "Pour un autre agent, changez le préfixe, par exemple `memu-codex` ou `memu-cursor`. Vous pouvez aussi demander à votre agent de lire [memu.so/SKILL.md](https://memu.so/SKILL.md) et d’installer memU."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "content": "**memU est un outil Python léger : il faut Python 3.11 ou plus récent, que uv peut télécharger pour vous.** La documentation n’indique ni RAM minimale ni GPU.",
        "items": [
          "Le mode local ajoute un service d’embeddings. Le choix par défaut documenté, [nomic-embed-text sur Ollama](https://ollama.com/library/nomic-embed-text), pèse environ 274 Mo au téléchargement.",
          "La conversation reste assurée par l’agent que vous utilisez déjà : memU n’ajoute aucun modèle de chat sur votre machine."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Modèles locaux pris en charge",
        "content": "**Le mode local accepte tout service d’embeddings avec un point d’accès compatible OpenAI ; le [guide de configuration](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) prend Ollama par défaut.** Il documente aussi OpenAI et Doubao. Changer de modèle d’embeddings ensuite ne réencode pas les vecteurs stockés. Votre agent de code résume toujours les sessions avec son propre modèle : un agent dans le cloud voit donc ces contenus."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": "**Après l’installation, memU travaille en arrière-plan, mais vous pouvez aussi l’interroger.**",
        "items": [
          "`memu-claude-code retrieve \"décisions de déploiement\"` cherche un sujet dans la mémoire.",
          "Une consigne comme « utiliser pnpm pour ce projet » est gardée en mémoire et retrouvée plus tard, même par un autre agent.",
          "Une méthode pour reproduire et corriger un échec de build est enregistrée comme skill, une procédure Markdown réutilisable."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Mémoire partagée.** Un seul backend sert tous les agents pris en charge sur la machine.",
          "**Sortie lisible.** Mémoire et compétences sont des fichiers Markdown modifiables.",
          "**Embeddings locaux.** Tout service compatible avec l’API OpenAI convient, Ollama compris.",
          "**Désinstallation sans perte.** Le stock de mémoire reste tant que vous ne demandez pas sa suppression."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": "**Ces points viennent de la documentation officielle.**",
        "items": [
          "Passer du cloud au local ne déplace pas vos souvenirs ([guide de configuration](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)). Sauvegardez avant.",
          "Des variables définies dans un seul terminal peuvent ne pas atteindre les tâches de fond ; placez les réglages dans `~/.memu/config.toml`.",
          "Ouvrez une nouvelle session après l’installation, sinon les hooks ne sont pas chargés.",
          "Toutes les sessions ne créent pas un souvenir : les questions factuelles brèves peuvent être ignorées, et les tâches de fond ont un délai de 30 minutes ([guide de mémorisation](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)).",
          "Gardez `config.toml` privé : les clés y figurent en clair."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**En mode local, la base reste sur votre ordinateur, mais le service d’embeddings choisi reçoit le texte traité.** D’après le [guide de configuration](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md), un fonctionnement entièrement hors ligne exige des embeddings locaux. Le fichier de configuration contient vos clés en clair.",
          "Pour MemU Cloud, la [politique de confidentialité](https://memu.so/privacy) de NEVAMIND AI PTE. LTD. indique que les segments sont envoyés à Voyage AI ou à un autre service de vectorisation, que les recherches sont conservées et qu’aucune sauvegarde ni exportation n’est garantie. La télémétrie est par ailleurs active dans la configuration livrée ; les commentaires du code disent qu’elle envoie des compteurs, pas le texte."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Développeurs qui passent d’un agent à l’autre** et veulent un seul jeu de notes.",
          "**Ceux qui peuvent lancer des embeddings locaux** et garder la base sur leur disque.",
          "**Équipes qui relisent ce qui est stocké,** puisque la sortie est du Markdown simple."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Letta](/fr/power-local-llm/letta-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache 2.0",
            "Différence principale": "Framework pour créer des agents à mémoire longue, pas un module d’appoint"
          },
          {
            "Application": "[Cognee](/fr/power-local-llm/cognee-review)",
            "Plateformes": "Docker",
            "Licence": "Apache-2.0",
            "Différence principale": "Moteur de mémoire auto-hébergé fondé sur un graphe de connaissances"
          },
          {
            "Application": "[Memanto](/fr/power-local-llm/memanto-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Agent de mémoire pour agents de code, hébergé ou local avec Docker et Ollama"
          }
        ],
        "note": "Comparez la licence, l’hébergement et le flux des données sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "memU est-il payant ?",
            "a": "Le [guide de démarrage](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) présente le cloud comme gratuit, embeddings compris, et le code est sous Apache 2.0. Votre propre fournisseur d’embeddings ou de modèle peut facturer."
          },
          {
            "q": "Passer du cloud au local transfère-t-il les souvenirs ?",
            "a": "Non. Selon le [guide de configuration](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md), changer de backend ne migre pas la mémoire."
          },
          {
            "q": "Comment couper la télémétrie ?",
            "a": "Définissez MEMU_TELEMETRY=0 ou DO_NOT_TRACK=1, ou mettez enabled = false dans le bloc de télémétrie du fichier de configuration."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "memU convient aux développeurs qui veulent des agents partageant une mémoire lisible et acceptent de la configurer. Pour un projet confidentiel, prenez le mode local avec embeddings locaux et coupez la télémétrie si vous ne voulez rien envoyer. La politique elle-même demande de ne pas soumettre de mots de passe ni de clés."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de memU](https://memu.pro)",
          "[Dépôt et README](https://github.com/NevaMind-AI/memU)",
          "[Référence de configuration](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)",
          "[Guide de démarrage](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)",
          "[Politique de confidentialité, en vigueur au 20 septembre 2026](https://memu.so/privacy)",
          "[Code des événements client](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)",
          "[memu-cli sur PyPI](https://pypi.org/project/memu-cli/)",
          "[Liste des versions](https://github.com/NevaMind-AI/memU/releases)",
          "[Journal des modifications de memU](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)",
          "[Guide de mémorisation](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)",
          "[nomic-embed-text sur Ollama](https://ollama.com/library/nomic-embed-text)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Letta avis](/fr/power-local-llm/letta-review) — framework d’agents à mémoire longue",
          "[Cognee avis](/fr/power-local-llm/cognee-review) — moteur de mémoire en graphe",
          "[Memanto avis](/fr/power-local-llm/memanto-review) — mémoire partagée pour agents de code",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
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
    "title": "memUレビュー：複数エージェントで記憶を共有、ローカルも可",
    "seoTitle": "memUレビュー：複数エージェントで記憶を共有、ローカルも可",
    "intro": "memUは[NevaMind-AI](https://memu.pro)のApache 2.0ライセンスのメモリツールです。Claude Code、Codex、Cursorなどのコーディングエージェントに、読める形の共有メモリを持たせます。保存先は自分のPCかMemU Cloudです。本記事は公式サイト、リポジトリ、ドキュメント、プライバシーポリシーに基づきます。",
    "metaDescription": "memUレビュー：Claude Code、Codex、CursorなどでMarkdownの記憶を共有。ローカルは埋め込みモデルだけで動作。設定とプライバシーも解説。",
    "twitterDescription": "7つのエージェントで使うMarkdownの記憶。ローカルは埋め込みモデルだけで動き、追加のチャットモデルは不要です。",
    "audience": "エージェントに会話をまたいだ記憶を持たせたい開発者で、ローカルとクラウドの保存先を選びたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "memU レビュー",
    "targetKeywords": [
      "memU レビュー",
      "memU 記憶 エージェント",
      "memU ローカル 設定",
      "memU クラウド プライバシー",
      "Claude Code メモリ",
      "memU Ollama",
      "memU テレメトリ"
    ],
    "current_models_mentioned": [
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**memUは、Claude Code、Codex、Cursorを含む7つのエージェントに、Markdown形式の共通の記憶を持たせます。ローカルモードで必要なのは小さな埋め込みモデルだけで、追加のチャットモデルは要りません。** 何を覚えるかはエージェントが判断し、memUが保存と検索を担います。機密性の高い作業には、ローカルの埋め込みサービスを使うローカルモードを選んでください。",
    "quickAnswerTop": {
      "ja": {
        "question": "memUはローカルで動きますか？",
        "answer": "はい。[設定ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)には、SQLiteかPostgresのデータベースと自前の埋め込みサービスを使うローカルモードがあり、例としてOllamaが示されています。",
        "bullets": [
          "ローカルモードには埋め込みモデルが必要です（例：Ollamaのnomic-embed-text）。",
          "インストーラーがエージェントにフックまたはプラグインを登録します。",
          "クライアントのテレメトリは初期状態で有効で、無効にできます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "memUをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "memUとは？",
        "anchor": "what-is-memu"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "memUの設定手順",
        "anchor": "setup-steps"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-model-support"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
            "text": "memUは、エージェントの作業履歴をMarkdownの記憶とスキルに変え、別のセッションやエージェントから呼び出せるようにするオープンソースのツールです。"
          },
          {
            "type": "plain-terms",
            "text": "アシスタントは会話をまたぐと忘れます。memUは役立つ内容をテキストファイルに書き残し、似た作業のときに渡します。"
          }
        ],
        "items": [
          "Codex、Claude Code、Cursor、OpenClaw、Hermes Agent、WorkBuddy、piで1つの記憶を共有します。",
          "ローカル保存は自分のPC上のSQLiteか自前のPostgresサーバー。クラウドは無料ですが、プライバシーポリシーによると保存時に暗号化されません。",
          "バージョン：memu-cli 0.11.0（2026年12月30日）。コードの最終更新も2026年12月30日です。",
          "ライセンス：Apache 2.0、Python 3.11以上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは下記の情報源（2027年1月1日に確認）に基づきます。PromptQuorumは実機でのテストをしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "memUをインストールする前に",
        "content": "**導入メッセージを貼る前に、記憶の保存先を決めてください。**",
        "items": [
          "クイックスタートでは分かりにくい点：[スタートガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)はまずCloudを勧めていますが、[プライバシーポリシー](https://memu.so/privacy)には、Cloud上の内容とAPIキーは保存時に暗号化されないと書かれています。",
          "注意点：インストーラーはエージェントにフックまたはプラグインを登録します（Claude Codeは~/.claude/settings.json）。テレメトリはMEMU_TELEMETRY=0を設定するまで有効です（[変更履歴](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)）。",
          "代替候補：記憶の作り方や置き場所に応じて、[Letta](/ja/power-local-llm/letta-review)、[Cognee](/ja/power-local-llm/cognee-review)、[Memanto](/ja/power-local-llm/memanto-review)。"
        ]
      },
      "overview": {
        "id": "what-is-memu",
        "title": "memUとは？",
        "content": [
          "**memUはデスクトップ型やコーディング型のエージェントにつなぎ、セッションをまたいで学んだことを残します。** フックまたはプラグインがバックグラウンド処理を起動し、何を残すかはエージェント自身が判断し、memUがそのMarkdownを保存して埋め込みます。READMEによると、ローカルの記憶サービスに別のチャットモデルは不要です。",
          "クイックスタートに書かれていない点があります。要約するエージェントがクラウドモデルを使うなら、保存先がローカルでもセッション内容はその提供元に届きます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**memUはPythonパッケージmemu-cliとして導入します。デスクトップ用インストーラーはありません。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "`uv tool install memu-cli`の後、エージェント別コマンド（例：`memu-claude-code install`）"
          },
          {
            "項目": "公式サイト",
            "内容": "[memu.pro](https://memu.pro)"
          },
          {
            "項目": "ソースコード",
            "内容": "[NevaMind-AI/memU](https://github.com/NevaMind-AI/memU)、Apache 2.0"
          },
          {
            "項目": "バージョン",
            "内容": "PyPIのmemu-cli 0.11.0（2026年12月30日）"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月30日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.proには別の会社名の古いプライバシーページもあります。本記事は、memu.proも対象と明記している新しいmemu.soのポリシーに基づきます。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "memUの設定手順",
        "content": "**[スタートガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)の手順を、Claude Codeとローカル保存の場合で示します。**",
        "numberedItems": [
          "uvでパッケージを入れます：`uv tool install memu-cli`。コマンドが見つからない場合は`uv tool update-shell`を実行し、ターミナルを開き直します。",
          "ローカルモードではOllamaをインストールし、`ollama pull nomic-embed-text`を実行します。",
          "設定を保存します：`memu-claude-code config --local --db \"~/.memu/memu.sqlite3\" --embed-provider openai --embed-model nomic-embed-text --embed-base-url \"http://localhost:11434/v1\" --embed-api-key \"ollama\"`",
          "`memu-claude-code install`を実行し、Claude Codeの新しいセッションを開きます。",
          "`memu-claude-code doctor`で接続を確認します。"
        ],
        "note": "ほかのエージェントでは`memu-codex`や`memu-cursor`のように接頭辞を替えます。手作業の代わりに、[memu.so/SKILL.md](https://memu.so/SKILL.md)を読んでmemUを入れるようエージェントに頼むこともできます。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": "**memU自体は軽いPythonツールで、必要なのはPython 3.11以降です（uvが自動で取得できます）。** ドキュメントには最小RAMもGPUの指定もありません。",
        "items": [
          "ローカルモードでは埋め込みサービスが加わります。ドキュメントの既定である[Ollamaのnomic-embed-text](https://ollama.com/library/nomic-embed-text)は約274 MBのダウンロードです。",
          "会話の処理はふだん使うエージェントが行うため、memUが手元のPCにチャットモデルを追加することはありません。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "ローカルモデル対応",
        "content": "**ローカルモードはOpenAI互換のエンドポイントを持つ埋め込みサービスで使え、[設定ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)の既定はOllamaです。** OpenAIとDoubaoも記載されています。後で埋め込みモデルを替えても、保存済みのベクトルは再計算されません。セッションの要約はエージェント自身のモデルが行うため、クラウド型エージェントにはその内容が渡ります。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "content": "**設定後はバックグラウンドで動きますが、自分で検索することもできます。**",
        "items": [
          "`memu-claude-code retrieve \"デプロイに関する決定\"`で記憶をテーマ検索します。",
          "「このプロジェクトではpnpmを使う」といったメモは記憶として保存され、後で別のエージェントからも参照できます。",
          "ビルド失敗の再現と直し方は、再利用できるMarkdownの手順（スキル）として保存されます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "items": [
          "**共有メモリ。** 一つのバックエンドを対応エージェント全体で使います。",
          "**読める出力。** 記憶とスキルは開いて編集できるMarkdownです。",
          "**ローカル埋め込み。** OpenAI互換の埋め込みAPIを持つサービスを指定でき、Ollamaも使えます。",
          "**アンインストールしてもデータは残る。** 削除を指示しない限りメモリは保持されます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "content": "**以下は公式ドキュメントに基づく注意点です。**",
        "items": [
          "Cloudからローカルに切り替えても記憶は移りません（[設定ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)）。先にバックアップしてください。",
          "1つのターミナルだけで設定した環境変数はバックグラウンド処理に届かないことがあります。設定は`~/.memu/config.toml`に書きます。",
          "インストール後は新しいセッションを開かないとフックが読み込まれません。",
          "毎回のセッションで記憶が増えるわけではありません。短い事実確認の質問は飛ばされることがあり、バックグラウンド処理には30分の待ち時間があります（[記憶化ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)）。",
          "`config.toml`はキーを平文で持つため、公開しないでください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルモードではデータベースはPCに残りますが、選んだ埋め込みサービスには対象のテキストが渡ります。** [設定ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)によると、完全なオフライン運用にはローカル埋め込みが必要です。設定ファイルには鍵が平文で保存されます。",
          "MemU CloudについてNEVAMIND AI PTE. LTD.の[プライバシーポリシー](https://memu.so/privacy)は、記憶の断片をVoyage AIなどのベクトル化サービスに送ること、検索要求を保存すること、バックアップや書き出しを保証しないことを述べています。また同梱設定ではテレメトリが有効で、コードのコメントによると送るのは件数で本文ではありません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**複数のエージェントを使い分け**、メモを一つにまとめたい開発者。",
          "**ローカル埋め込みを動かせて**、データベースを自分のディスクに置きたい方。",
          "**保存内容を確認したいチーム。** 出力は素のMarkdownです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Letta](/ja/power-local-llm/letta-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache 2.0",
            "主な違い": "長期記憶を持つエージェントを作るフレームワークで、後付け型ではない"
          },
          {
            "アプリ": "[Cognee](/ja/power-local-llm/cognee-review)",
            "対応環境": "Docker",
            "ライセンス": "Apache-2.0",
            "主な違い": "知識グラフを軸にした自己ホスト型のメモリエンジン"
          },
          {
            "アプリ": "[Memanto](/ja/power-local-llm/memanto-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "コーディングエージェント向けの記憶エージェント。ホスト型かDockerとOllamaのローカル運用"
          }
        ],
        "note": "ライセンス、ホスティング、データの流れは各プロジェクトのページで比較してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "memUは有料ですか？",
            "a": "[スタートガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)はCloudを埋め込みも含めて無料としており、コードはApache 2.0です。自分で選ぶ埋め込みやモデルの提供元は有料の場合があります。"
          },
          {
            "q": "クラウドからローカルに切り替えると記憶は移りますか？",
            "a": "移りません。[設定ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)は、バックエンドの切り替えで記憶は移行されないとしています。"
          },
          {
            "q": "テレメトリはどう止めますか？",
            "a": "MEMU_TELEMETRY=0かDO_NOT_TRACK=1を設定するか、設定ファイルのtelemetry欄でenabled = falseにします。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "memUは、エージェント間で読める記憶を共有したく、設定をいとわない開発者に向いています。機密案件ではローカル埋め込みを使うローカルモードを選び、利用イベントを送りたくなければテレメトリを止めてください。ポリシー自体も、パスワードや鍵を送らないよう求めています。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[memU公式サイト](https://memu.pro)",
          "[リポジトリとREADME](https://github.com/NevaMind-AI/memU)",
          "[設定リファレンス](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)",
          "[導入ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)",
          "[プライバシーポリシー（2026年9月20日施行）](https://memu.so/privacy)",
          "[イベント送信コード](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)",
          "[PyPIのmemu-cli](https://pypi.org/project/memu-cli/)",
          "[リリース一覧](https://github.com/NevaMind-AI/memU/releases)",
          "[memUの変更履歴](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)",
          "[記憶化ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)",
          "[Ollamaのnomic-embed-text](https://ollama.com/library/nomic-embed-text)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Letta レビュー](/ja/power-local-llm/letta-review) — 長期記憶を持つエージェント基盤",
          "[Cognee レビュー](/ja/power-local-llm/cognee-review) — グラフ型メモリエンジン",
          "[Memanto レビュー](/ja/power-local-llm/memanto-review) — コーディングエージェントの共有記憶",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ"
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
    "title": "memU Avaliação: memória única para agentes, nuvem ou local",
    "seoTitle": "memU Avaliação: memória única para agentes, nuvem ou local",
    "intro": "memU é uma ferramenta de memória com licença Apache 2.0, da [NevaMind-AI](https://memu.pro), que dá a agentes de código como Claude Code, Codex e Cursor uma memória compartilhada e legível, guardada no seu computador ou no MemU Cloud. Esta análise se baseia no site oficial, no repositório, na documentação e na política de privacidade.",
    "metaDescription": "Avaliação do memU: uma memória Markdown para Claude Code, Codex, Cursor e mais. No modo local basta um modelo de embeddings. Instalação e privacidade.",
    "twitterDescription": "Uma memória Markdown para sete agentes. No modo local basta um modelo de embeddings, sem outro modelo de chat. Instalação e privacidade.",
    "audience": "Desenvolvedores que querem que seus agentes lembrem entre sessões e precisam escolher entre armazenamento local e na nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "memU análise",
    "targetKeywords": [
      "memU análise",
      "memU memória para agentes",
      "instalar memU local",
      "memU privacidade nuvem",
      "memória para Claude Code",
      "memU Ollama",
      "memU telemetria"
    ],
    "current_models_mentioned": [
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O memU dá a sete agentes, entre eles Claude Code, Codex e Cursor, uma memória única em Markdown, e no modo local basta um pequeno modelo de embeddings, sem outro modelo de chat.** Seu agente decide o que lembrar, e o memU guarda e encontra. Para trabalho confidencial, escolha o modo local com um serviço de embeddings local.",
    "quickAnswerTop": {
      "pt": {
        "question": "O memU roda localmente?",
        "answer": "Sim. O [guia de configuração](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) descreve um modo local com banco SQLite ou Postgres e seu próprio serviço de embeddings, usando o Ollama como exemplo.",
        "bullets": [
          "O modo local precisa de um modelo de embeddings, por exemplo nomic-embed-text no Ollama.",
          "O instalador registra hooks ou um plugin no seu agente.",
          "A telemetria do cliente vem ligada e pode ser desligada."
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
        "label": "Antes de instalar o memU",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o memU?",
        "anchor": "what-is-memu"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o memU",
        "anchor": "setup-steps"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-model-support"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
            "text": "memU é uma ferramenta de código aberto que transforma o histórico do seu agente em memória e habilidades em Markdown, recuperáveis por outras sessões e agentes."
          },
          {
            "type": "plain-terms",
            "text": "Seu assistente esquece coisas entre sessões; o memU anota o que importa em arquivos de texto e devolve quando surge uma tarefa parecida."
          }
        ],
        "items": [
          "Uma memória compartilhada por Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy e pi.",
          "Armazenamento local: SQLite no seu computador ou seu próprio servidor Postgres. A nuvem é gratuita, mas, segundo a política de privacidade, não criptografa os dados em repouso.",
          "Versão: memu-cli 0.11.0 de 30 de dezembro de 2026; última atualização do código em 30 de dezembro de 2026.",
          "Licença: Apache 2.0; Python 3.11 ou superior."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta avaliação se baseia nas fontes listadas abaixo, lidas em 1º de janeiro de 2027. A PromptQuorum não testou o memU na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o memU",
        "content": "**Decida onde a memória vai ficar antes de colar a mensagem de instalação.**",
        "items": [
          "O que o início rápido não mostra: o [guia de primeiros passos](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) recomenda primeiro a nuvem, enquanto a [política de privacidade](https://memu.so/privacy) diz que lá conteúdo e chaves de API não são criptografados em repouso.",
          "Atenção: o instalador registra hooks ou um plugin no seu agente, no Claude Code em ~/.claude/settings.json, e a telemetria fica ligada até você definir MEMU_TELEMETRY=0 ([registro de mudanças](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)).",
          "Alternativas: [Letta](/pt/power-local-llm/letta-review), [Cognee](/pt/power-local-llm/cognee-review) ou [Memanto](/pt/power-local-llm/memanto-review), conforme você queira montar ou hospedar a memória."
        ]
      },
      "overview": {
        "id": "what-is-memu",
        "title": "O que é o memU?",
        "content": [
          "**O memU se conecta a um agente de desktop ou de código e guarda o que ele aprendeu entre as sessões.** Hooks ou um plugin iniciam uma tarefa em segundo plano, o próprio agente decide o que vale salvar, e o memU armazena e indexa o Markdown resultante. Segundo o README, o serviço de memória local não precisa de um modelo de chat separado.",
          "Isso traz algo que o início rápido não diz: se o agente que resume usa um modelo na nuvem, o conteúdo da sessão chega a esse provedor mesmo com a memória local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O memU é instalado como o pacote Python memu-cli; não há instalador de desktop.**"
        ],
        "columns": [
          "Item",
          "Detalhe"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhe": "`uv tool install memu-cli` e depois o comando do agente, por exemplo `memu-claude-code install`"
          },
          {
            "Item": "Site",
            "Detalhe": "[memu.pro](https://memu.pro)"
          },
          {
            "Item": "Código-fonte",
            "Detalhe": "[NevaMind-AI/memU](https://github.com/NevaMind-AI/memU), Apache 2.0"
          },
          {
            "Item": "Versão",
            "Detalhe": "memu-cli 0.11.0 no PyPI, 30 de dezembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhe": "30 de dezembro de 2026 (commit de código)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhe": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "O memu.pro também tem uma página de privacidade mais antiga com outro nome de empresa. Usamos aqui a política mais recente do memu.so, que afirma abranger o memu.pro."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Como instalar o memU",
        "content": "**Os passos do [guia de primeiros passos](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md), aqui para o Claude Code com armazenamento local.**",
        "numberedItems": [
          "Instale o pacote com uv: `uv tool install memu-cli`. Se o comando não for encontrado, execute `uv tool update-shell` e reabra o terminal.",
          "Para o modo local, instale o Ollama e execute `ollama pull nomic-embed-text`.",
          "Salve as configurações: `memu-claude-code config --local --db \"~/.memu/memu.sqlite3\" --embed-provider openai --embed-model nomic-embed-text --embed-base-url \"http://localhost:11434/v1\" --embed-api-key \"ollama\"`",
          "Execute `memu-claude-code install` e abra uma nova sessão do Claude Code.",
          "Verifique a conexão com `memu-claude-code doctor`."
        ],
        "note": "Para outro agente, troque o prefixo, por exemplo `memu-codex` ou `memu-cursor`. Você também pode pedir ao agente que leia [memu.so/SKILL.md](https://memu.so/SKILL.md) e instale o memU."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": "**O memU é uma ferramenta Python leve: exige Python 3.11 ou mais novo, que o uv pode baixar para você.** A documentação não informa RAM mínima nem GPU.",
        "items": [
          "O modo local acrescenta um serviço de embeddings. A opção padrão documentada, [nomic-embed-text no Ollama](https://ollama.com/library/nomic-embed-text), é um download de cerca de 274 MB.",
          "A conversa continua com o agente que você já usa, então o memU não coloca nenhum modelo de chat no seu computador."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Suporte a modelos locais",
        "content": "**O modo local funciona com qualquer serviço de embeddings com endpoint compatível com a OpenAI; o [guia de configuração](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) usa o Ollama como padrão.** Também documenta OpenAI e Doubao. Trocar depois o modelo de embeddings não recodifica os vetores salvos. Seu agente de código continua resumindo as sessões com o próprio modelo, então um agente na nuvem vê esse conteúdo."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": "**Depois da instalação, o memU trabalha em segundo plano, e você também pode consultá-lo.**",
        "items": [
          "`memu-claude-code retrieve \"decisões de deploy\"` procura um assunto na memória.",
          "Uma anotação como “usar pnpm neste projeto” fica na memória e pode ser encontrada depois por outro agente.",
          "O jeito de reproduzir e corrigir uma falha de build é salvo como skill, um procedimento Markdown reutilizável."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Memória compartilhada.** Um único backend atende todos os agentes suportados na máquina.",
          "**Saída legível.** Memória e habilidades são Markdown que você abre e edita.",
          "**Embeddings locais.** Vale qualquer serviço com endpoint compatível com OpenAI, inclusive o Ollama.",
          "**Desinstalar mantém os dados.** O armazenamento permanece a menos que você peça a exclusão."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": "**Estes pontos vêm da documentação oficial.**",
        "items": [
          "Passar da nuvem para o modo local não move suas memórias ([guia de configuração](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)). Faça backup antes.",
          "Variáveis definidas só em um terminal podem não chegar às tarefas em segundo plano; coloque as configurações em `~/.memu/config.toml`.",
          "Abra uma nova sessão depois de instalar, ou os hooks não serão carregados.",
          "Nem toda sessão gera uma memória: perguntas curtas sobre fatos podem ser ignoradas, e as execuções em segundo plano têm intervalo de 30 minutos ([guia de memorização](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)).",
          "Mantenha `config.toml` privado: as chaves ficam em texto puro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**No modo local o banco fica no seu computador, mas o serviço de embeddings escolhido recebe o texto processado.** O [guia de configuração](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) informa que operar totalmente offline exige embeddings locais. O arquivo de configuração guarda as chaves em texto puro.",
          "No MemU Cloud, a [política de privacidade](https://memu.so/privacy) da NEVAMIND AI PTE. LTD. informa que trechos são enviados à Voyage AI ou a outro serviço de vetorização, que as buscas são armazenadas e que não há promessa de backup ou exportação. A telemetria também vem ligada na configuração incluída; os comentários do código dizem que ela envia contagens, não o texto."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores que alternam entre agentes** e querem um só conjunto de notas.",
          "**Quem consegue rodar embeddings locais** e manter o banco no próprio disco.",
          "**Equipes que revisam o que é armazenado,** já que a saída é Markdown simples."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Letta](/pt/power-local-llm/letta-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache 2.0",
            "Principal diferença": "Framework para criar agentes com memória de longo prazo, não um acessório"
          },
          {
            "App": "[Cognee](/pt/power-local-llm/cognee-review)",
            "Plataformas": "Docker",
            "Licença": "Apache-2.0",
            "Principal diferença": "Motor de memória auto-hospedado baseado em grafo de conhecimento"
          },
          {
            "App": "[Memanto](/pt/power-local-llm/memanto-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Agente de memória para agentes de código, hospedado ou local com Docker e Ollama"
          }
        ],
        "note": "Compare licença, hospedagem e fluxo de dados na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O memU é pago?",
            "a": "O [guia de primeiros passos](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) informa que a nuvem é gratuita, embeddings incluídos, e o código é Apache 2.0. Seu próprio provedor de embeddings ou de modelos pode cobrar."
          },
          {
            "q": "Trocar da nuvem para o local migra as memórias?",
            "a": "Não. O [guia de configuração](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) diz que trocar de backend não migra a memória."
          },
          {
            "q": "Como desligo a telemetria?",
            "a": "Defina MEMU_TELEMETRY=0 ou DO_NOT_TRACK=1, ou coloque enabled = false no bloco de telemetria do arquivo de configuração."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O memU serve a desenvolvedores que querem agentes compartilhando uma memória legível e aceitam configurá-la. Em projetos confidenciais, use o modo local com embeddings locais e desligue a telemetria se não quiser enviar eventos. A própria política pede para não enviar senhas nem chaves."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do memU](https://memu.pro)",
          "[Repositório e README](https://github.com/NevaMind-AI/memU)",
          "[Referência de configuração](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)",
          "[Guia inicial](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)",
          "[Política de privacidade, em vigor desde 20 de setembro de 2026](https://memu.so/privacy)",
          "[Código de envio de eventos](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)",
          "[memu-cli no PyPI](https://pypi.org/project/memu-cli/)",
          "[Lista de versões](https://github.com/NevaMind-AI/memU/releases)",
          "[Registro de mudanças do memU](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)",
          "[Guia de memorização](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)",
          "[nomic-embed-text no Ollama](https://ollama.com/library/nomic-embed-text)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Letta análise](/pt/power-local-llm/letta-review) — framework de agentes com memória",
          "[Cognee análise](/pt/power-local-llm/cognee-review) — motor de memória em grafo",
          "[Memanto análise](/pt/power-local-llm/memanto-review) — memória compartilhada para agentes de código",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    "title": "مراجعة memU: ذاكرة واحدة لوكلائك، سحابية أو محلية",
    "seoTitle": "مراجعة memU: ذاكرة واحدة لوكلائك، سحابية أو محلية",
    "intro": "memU أداة ذاكرة برخصة Apache 2.0 من [NevaMind-AI](https://memu.pro)، تمنح وكلاء البرمجة مثل Claude Code وCodex وCursor ذاكرة مشتركة قابلة للقراءة، تُحفظ على جهازك أو في MemU Cloud. تستند هذه المراجعة إلى الموقع الرسمي والمستودع والتوثيق وسياسة الخصوصية.",
    "metaDescription": "مراجعة memU: ذاكرة Markdown مشتركة بين Claude Code وCodex وCursor وغيرها. الوضع المحلي يكفيه نموذج embeddings. خطوات الإعداد والخصوصية.",
    "twitterDescription": "ذاكرة Markdown واحدة لسبعة وكلاء. يكفي الوضعَ المحلي نموذج embeddings بلا نموذج محادثة إضافي. خطوات الإعداد والخصوصية.",
    "audience": "مطورون يريدون أن يتذكر وكلاؤهم بين الجلسات وعليهم الاختيار بين التخزين المحلي والسحابي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة memU",
    "targetKeywords": [
      "مراجعة memU",
      "ذاكرة الوكلاء memU",
      "تثبيت memU محلياً",
      "خصوصية سحابة memU",
      "ذاكرة Claude Code",
      "memU Ollama",
      "القياس عن بعد memU"
    ],
    "current_models_mentioned": [
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يمنح memU سبعة وكلاء، منها Claude Code وCodex وCursor، ذاكرة مشتركة بصيغة Markdown، ويكفيه في الوضع المحلي نموذج embeddings صغير دون نموذج محادثة إضافي.** وكيلك يقرر ما يتذكره، وmemU يخزنه ويسترجعه. للأعمال السرية اختر الوضع المحلي مع خدمة embeddings محلية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل memU محلياً؟",
        "answer": "نعم. يصف [دليل الإعداد](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) وضعاً محلياً بقاعدة SQLite أو Postgres وخدمة تضمين خاصة بك، مع Ollama مثالاً.",
        "bullets": [
          "الوضع المحلي يحتاج إلى نموذج embeddings، مثل nomic-embed-text على Ollama.",
          "يسجل المثبّت خطافات أو إضافة في وكيلك.",
          "القياس عن بُعد في العميل مفعّل افتراضياً ويمكن إيقافه."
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
        "label": "قبل تثبيت memU",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو memU؟",
        "anchor": "what-is-memu"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات إعداد memU",
        "anchor": "setup-steps"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-model-support"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "ميزات أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "memU أداة مفتوحة المصدر تحوّل سجل وكيل البرمجة إلى ذاكرة ومهارات بصيغة Markdown تستعيدها جلسات ووكلاء آخرون."
          },
          {
            "type": "plain-terms",
            "text": "ينسى مساعدك أموراً بين الجلسات، فيدوّن memU المفيد منها في ملفات نصية ويعيده إليه عند مهمة مشابهة."
          }
        ],
        "items": [
          "ذاكرة واحدة يتشاركها Codex وClaude Code وCursor وOpenClaw وHermes Agent وWorkBuddy وpi.",
          "التخزين المحلي: SQLite على حاسوبك أو خادم Postgres خاص بك. التخزين السحابي مجاني لكنه، وفق سياسة الخصوصية، غير مشفّر أثناء التخزين.",
          "الإصدار: memu-cli 0.11.0 بتاريخ 30 ديسمبر 2026؛ آخر تحديث للشيفرة في 30 ديسمبر 2026.",
          "الترخيص: Apache 2.0، ويتطلب Python 3.11 أو أحدث."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المدرجة أدناه، وقد قُرئت في 1 يناير 2027. لم تختبر PromptQuorum أداة memU عملياً."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت memU",
        "content": "**قرّر مكان الذاكرة قبل لصق رسالة التثبيت.**",
        "items": [
          "ما لا يظهره البدء السريع: [دليل البدء](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) يوصي بالسحابة أولاً، بينما تذكر [سياسة الخصوصية](https://memu.so/privacy) أن المحتوى ومفاتيح API فيها غير مشفّرة أثناء التخزين.",
          "انتبه: يسجل المثبّت خطافات أو إضافة في وكيلك، وفي Claude Code داخل ~/.claude/settings.json، ويبقى القياس عن بُعد مفعّلاً حتى تضبط MEMU_TELEMETRY=0 ([سجل التغييرات](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)).",
          "البدائل: [Letta](/ar/power-local-llm/letta-review) أو [Cognee](/ar/power-local-llm/cognee-review) أو [Memanto](/ar/power-local-llm/memanto-review)، بحسب الطريقة التي تريد بها بناء الذاكرة أو استضافتها."
        ]
      },
      "overview": {
        "id": "what-is-memu",
        "title": "ما هو memU؟",
        "content": [
          "**يتصل memU بوكيل مكتبي أو وكيل برمجة ويحفظ ما تعلمه بين الجلسات.** تشغّل الخطافات أو الإضافة مهمة في الخلفية، ويقرر وكيلك بنفسه ما يستحق الحفظ، ثم يخزن memU ملفات Markdown الناتجة ويفهرسها. وبحسب ملف README لا تحتاج خدمة الذاكرة المحلية إلى نموذج محادثة منفصل.",
          "ويترتب على ذلك أمر لا يذكره البدء السريع: إذا كان الوكيل الملخِّص يستخدم نموذجاً سحابياً، فإن محتوى الجلسة يصل إلى مزوّده حتى لو كانت الذاكرة محلية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت memU على هيئة حزمة Python باسم memu-cli، ولا يوجد مثبّت لسطح المكتب.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التثبيت",
            "التفاصيل": "`uv tool install memu-cli` ثم أمر الوكيل مثل `memu-claude-code install`"
          },
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[memu.pro](https://memu.pro)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[NevaMind-AI/memU](https://github.com/NevaMind-AI/memU)، رخصة Apache 2.0"
          },
          {
            "البند": "الإصدار",
            "التفاصيل": "memu-cli 0.11.0 على PyPI، 30 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "30 ديسمبر 2026 (إيداع شيفرة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "لدى memu.pro أيضاً صفحة خصوصية أقدم باسم شركة مختلف. تعتمد هذه المراجعة على السياسة الأحدث في memu.so التي تنص على أنها تشمل memu.pro."
      },
      "setup": {
        "id": "setup-steps",
        "title": "خطوات إعداد memU",
        "content": "**خطوات [دليل البدء](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)، معروضة هنا لـ Claude Code مع التخزين المحلي.**",
        "numberedItems": [
          "ثبّت الحزمة باستخدام uv:‏ `uv tool install memu-cli`. إذا لم يُعثر على الأمر فشغّل `uv tool update-shell` ثم أعد فتح الطرفية.",
          "للوضع المحلي ثبّت Ollama وشغّل `ollama pull nomic-embed-text`.",
          "احفظ الإعدادات: `memu-claude-code config --local --db \"~/.memu/memu.sqlite3\" --embed-provider openai --embed-model nomic-embed-text --embed-base-url \"http://localhost:11434/v1\" --embed-api-key \"ollama\"`",
          "شغّل `memu-claude-code install` ثم افتح جلسة Claude Code جديدة.",
          "تحقق من الاتصال باستخدام `memu-claude-code doctor`."
        ],
        "note": "مع وكيل آخر غيّر البادئة، مثل `memu-codex` أو `memu-cursor`. ويمكنك بدلاً من ذلك أن تطلب من وكيلك قراءة [memu.so/SKILL.md](https://memu.so/SKILL.md) وتثبيت memU."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": "**أداة memU خفيفة ومكتوبة بلغة Python: تحتاج إلى Python 3.11 أو أحدث، ويستطيع uv تنزيله لك.** لا تحدد الوثائق حداً أدنى للذاكرة ولا بطاقة رسومية.",
        "items": [
          "يضيف الوضع المحلي خدمة embeddings. الخيار الافتراضي الموثق، [nomic-embed-text على Ollama](https://ollama.com/library/nomic-embed-text)، تنزيل حجمه نحو 274 MB.",
          "تبقى المحادثة على عاتق الوكيل الذي تستخدمه أصلاً، فلا يضيف memU أي نموذج محادثة إلى جهازك."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "دعم النماذج المحلية",
        "content": "**يعمل الوضع المحلي مع أي خدمة embeddings ذات نقطة وصول متوافقة مع OpenAI، ويستخدم [دليل الإعداد](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) ‏Ollama افتراضياً.** ويوثق أيضاً OpenAI وDoubao. تغيير نموذج embeddings لاحقاً لا يعيد ترميز المتجهات المخزنة. ويظل وكيل البرمجة يلخص الجلسات بنموذجه، لذا يرى الوكيل السحابي ذلك المحتوى."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "content": "**بعد الإعداد يعمل memU في الخلفية، ويمكنك أيضاً الاستعلام منه بنفسك.**",
        "items": [
          "الأمر `memu-claude-code retrieve \"قرارات النشر\"` يبحث في الذاكرة عن موضوع.",
          "ملاحظة مثل «استخدم pnpm في هذا المشروع» تُحفظ في الذاكرة ويمكن لوكيل آخر العثور عليها لاحقاً.",
          "طريقة إعادة إنتاج فشل في البناء وإصلاحه تُحفظ كمهارة، أي إجراء Markdown قابل لإعادة الاستخدام."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات أكدتها المصادر",
        "items": [
          "**ذاكرة مشتركة.** خلفية واحدة تخدم جميع الوكلاء المدعومين على الجهاز.",
          "**مخرجات مقروءة.** الذاكرة والمهارات ملفات Markdown يمكنك فتحها وتعديلها.",
          "**تضمين محلي.** تصلح أي خدمة بواجهة متوافقة مع OpenAI، ومنها Ollama.",
          "**الإزالة تُبقي البيانات.** يظل المخزن ما لم تطلب حذفه."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": "**هذه النقاط مأخوذة من الوثائق الرسمية.**",
        "items": [
          "التحول من السحابة إلى الوضع المحلي لا ينقل ذكرياتك ([دليل الإعداد](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)). خذ نسخة احتياطية أولاً.",
          "المتغيرات المضبوطة في طرفية واحدة قد لا تصل إلى مهام الخلفية؛ ضع الإعدادات في `~/.memu/config.toml`.",
          "افتح جلسة جديدة بعد التثبيت وإلا فلن تُحمّل الخطافات.",
          "لا تنتج كل جلسة ذكرى جديدة: قد تُتجاوز الأسئلة القصيرة عن الحقائق، ولمهام الخلفية مهلة 30 دقيقة ([دليل الحفظ](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)).",
          "أبقِ ملف `config.toml` خاصاً: فالمفاتيح فيه نص صريح."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**في الوضع المحلي تبقى قاعدة البيانات على جهازك، لكن خدمة التضمين التي تختارها تستلم النص المعالَج.** يذكر [دليل الإعداد](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) أن العمل دون اتصال تماماً يتطلب تضميناً محلياً. ويحفظ ملف الإعداد مفاتيحك نصاً صريحاً.",
          "أما سحابة MemU فتقول [سياسة الخصوصية](https://memu.so/privacy) لشركة NEVAMIND AI PTE. LTD. إن مقاطع الذاكرة تُرسل إلى Voyage AI أو مزوّد تحويل متجهي آخر، وإن طلبات البحث تُخزن، ولا وعد بالنسخ الاحتياطي أو التصدير. كما أن القياس عن بُعد مفعّل في الإعداد المرفق، وتقول تعليقات الشيفرة إنه يرسل أعداداً لا نصوصاً."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مطورون يتنقلون بين الوكلاء** ويريدون مجموعة ملاحظات واحدة.",
          "**من يستطيع تشغيل تضمين محلي** وإبقاء القاعدة على قرصه.",
          "**فرق تراجع ما يُخزَّن،** لأن المخرجات Markdown بسيط."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Letta](/ar/power-local-llm/letta-review)",
            "المنصات": "macOS / Windows / Linux",
            "الترخيص": "Apache 2.0",
            "الفرق الرئيسي": "إطار لبناء وكلاء بذاكرة طويلة الأمد، لا إضافة لوكلاء البرمجة"
          },
          {
            "التطبيق": "[Cognee](/ar/power-local-llm/cognee-review)",
            "المنصات": "Docker",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "محرك ذاكرة مستضاف ذاتياً مبني على رسم معرفي"
          },
          {
            "التطبيق": "[Memanto](/ar/power-local-llm/memanto-review)",
            "المنصات": "macOS / Windows / Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "وكيل ذاكرة لوكلاء البرمجة، مستضاف أو محلي عبر Docker وOllama"
          }
        ],
        "note": "قارن الرخصة والاستضافة ومسار البيانات في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل memU مدفوع؟",
            "a": "يصف [دليل البدء](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) السحابة بأنها مجانية بما فيها embeddings، والشيفرة برخصة Apache 2.0. وقد يتقاضى مزود embeddings أو النموذج الذي تختاره رسوماً."
          },
          {
            "q": "هل ينقل التحول من السحابة إلى المحلي الذكريات؟",
            "a": "لا. يقول [دليل الإعداد](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) إن تغيير الخلفية لا يرحّل الذاكرة."
          },
          {
            "q": "كيف أوقف القياس عن بُعد؟",
            "a": "اضبط MEMU_TELEMETRY=0 أو DO_NOT_TRACK=1، أو اجعل enabled = false في قسم القياس بملف الإعداد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب memU المطورين الذين يريدون أن يتشارك وكلاؤهم ذاكرة مقروءة ولا يمانعون الإعداد. في المشاريع السرية استخدم الوضع المحلي بتضمين محلي، وأوقف القياس عن بُعد إن لم ترغب في إرسال أحداث. والسياسة نفسها تطلب عدم إرسال كلمات المرور أو المفاتيح."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع memU](https://memu.pro)",
          "[المستودع وملف README](https://github.com/NevaMind-AI/memU)",
          "[مرجع الإعداد](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)",
          "[دليل البدء](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)",
          "[سياسة الخصوصية السارية من 20 سبتمبر 2026](https://memu.so/privacy)",
          "[شيفرة إرسال الأحداث](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)",
          "[memu-cli على PyPI](https://pypi.org/project/memu-cli/)",
          "[قائمة الإصدارات](https://github.com/NevaMind-AI/memU/releases)",
          "[سجل تغييرات memU](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)",
          "[دليل الحفظ](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)",
          "[nomic-embed-text على Ollama](https://ollama.com/library/nomic-embed-text)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Letta مراجعة](/ar/power-local-llm/letta-review) — إطار وكلاء بذاكرة طويلة",
          "[Cognee مراجعة](/ar/power-local-llm/cognee-review) — محرك ذاكرة قائم على الرسوم",
          "[Memanto مراجعة](/ar/power-local-llm/memanto-review) — ذاكرة مشتركة لوكلاء البرمجة",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    "title": "memU 评测：多个编程代理共享一份记忆，云端或本地",
    "seoTitle": "memU 评测：多个编程代理共享一份记忆，云端或本地",
    "intro": "memU 是 [NevaMind-AI](https://memu.pro) 推出的 Apache 2.0 记忆工具，让 Claude Code、Codex、Cursor 等编程代理共享一份可读的记忆，可存放在本机或 MemU Cloud。本评测依据官网、代码仓库、文档和隐私政策撰写。",
    "metaDescription": "memU 评测：让 Claude Code、Codex、Cursor 等共享 Markdown 记忆。本地模式只需嵌入模型。含安装步骤、隐私与遥测说明。",
    "twitterDescription": "七个代理共享一份 Markdown 记忆。本地模式只需嵌入模型，无需额外的聊天模型。含安装与隐私说明。",
    "audience": "希望编程代理跨会话记住内容、需要在本地与云端存储之间做选择的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "memU 评测",
    "targetKeywords": [
      "memU 评测",
      "memU 记忆代理",
      "memU 本地部署",
      "memU 云端隐私",
      "Claude Code 记忆",
      "memU Ollama",
      "memU 遥测"
    ],
    "current_models_mentioned": [
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**memU 让 Claude Code、Codex、Cursor 等七个代理共享一份纯 Markdown 记忆；本地模式只需一个小型嵌入模型，无需额外的聊天模型。** 记什么由你的代理决定，memU 负责存储和检索。处理机密工作时，请选择使用本地嵌入服务的本地模式。",
    "quickAnswerTop": {
      "zh": {
        "question": "memU 能在本地运行吗？",
        "answer": "可以。[配置指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)描述了本地模式：使用 SQLite 或 Postgres 数据库和你自己的嵌入服务，并以 Ollama 为示例。",
        "bullets": [
          "本地模式需要嵌入模型，例如 Ollama 上的 nomic-embed-text。",
          "安装程序会在代理中注册钩子或插件。",
          "客户端遥测默认开启，可以关闭。"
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
        "label": "安装 memU 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "memU 是什么？",
        "anchor": "what-is-memu"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "memU 安装步骤",
        "anchor": "setup-steps"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-model-support"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "资料中确认的功能",
        "anchor": "key-features"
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
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类工具与替代方案",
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
            "text": "memU 是开源工具，把编程代理的会话历史整理成 Markdown 记忆和技能，供其他会话和代理调用。"
          },
          {
            "type": "plain-terms",
            "text": "助手换了会话就会忘事；memU 把有用的内容记进文本文件，遇到类似任务时再交给它。"
          }
        ],
        "items": [
          "Codex、Claude Code、Cursor、OpenClaw、Hermes Agent、WorkBuddy 和 pi 共享一份记忆。",
          "本地存储：本机 SQLite 或自建 Postgres 服务器。云端存储免费，但按隐私政策，静态数据不加密。",
          "版本：memu-cli 0.11.0（2026 年 12 月 30 日）；代码最后更新于 2026 年 12 月 30 日。",
          "许可证：Apache 2.0；需要 Python 3.11 或更高版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据下列来源撰写，读取日期为 2027 年 1 月 1 日。PromptQuorum 未对 memU 做实际上手测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 memU 之前",
        "content": "**在粘贴安装指令之前，先决定记忆存在哪里。**",
        "items": [
          "快速上手没有说明的一点：[入门指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)建议先用云端，而[隐私政策](https://memu.so/privacy)写明云端内容和 API 密钥静态存储时不加密。",
          "注意：安装程序会在代理中注册钩子或插件（Claude Code 写入 ~/.claude/settings.json），在设置 MEMU_TELEMETRY=0 之前遥测一直开启（[更新日志](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)）。",
          "替代方案：按你想如何搭建或托管记忆，可选 [Letta](/zh/power-local-llm/letta-review)、[Cognee](/zh/power-local-llm/cognee-review) 或 [Memanto](/zh/power-local-llm/memanto-review)。"
        ]
      },
      "overview": {
        "id": "what-is-memu",
        "title": "memU 是什么？",
        "content": [
          "**memU 连接桌面代理或编程代理，把它学到的东西跨会话保存下来。** 钩子或插件启动后台任务，由代理自己判断哪些值得保存，memU 再存储生成的 Markdown 并建立嵌入。README 称本地记忆服务不需要单独的聊天模型。",
          "快速上手没有点明的一点是：如果负责总结的代理使用云端模型，即使记忆存在本地，会话内容仍会到达该模型服务商。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**memU 以 Python 包 memu-cli 的形式安装，没有桌面安装程序。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "安装",
            "说明": "`uv tool install memu-cli`，再执行对应代理命令，如 `memu-claude-code install`"
          },
          {
            "项目": "官网",
            "说明": "[memu.pro](https://memu.pro)"
          },
          {
            "项目": "源代码",
            "说明": "[NevaMind-AI/memU](https://github.com/NevaMind-AI/memU)，Apache 2.0"
          },
          {
            "项目": "版本",
            "说明": "PyPI 上的 memu-cli 0.11.0，2026 年 12 月 30 日"
          },
          {
            "项目": "最近更新",
            "说明": "2026 年 12 月 30 日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "说明": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro 还有一个署名另一家公司的旧版隐私页面。本文采用 memu.so 上较新的政策，其中写明同样适用于 memu.pro。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "memU 安装步骤",
        "content": "**以下按[入门指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)，以 Claude Code 加本地存储为例。**",
        "numberedItems": [
          "用 uv 安装软件包：`uv tool install memu-cli`。如果找不到命令，运行 `uv tool update-shell` 后重新打开终端。",
          "本地模式需先安装 Ollama，并运行 `ollama pull nomic-embed-text`。",
          "保存设置：`memu-claude-code config --local --db \"~/.memu/memu.sqlite3\" --embed-provider openai --embed-model nomic-embed-text --embed-base-url \"http://localhost:11434/v1\" --embed-api-key \"ollama\"`",
          "运行 `memu-claude-code install`，然后打开新的 Claude Code 会话。",
          "用 `memu-claude-code doctor` 检查连接。"
        ],
        "note": "其他代理只需更换前缀，例如 `memu-codex` 或 `memu-cursor`。也可以让代理阅读 [memu.so/SKILL.md](https://memu.so/SKILL.md) 并代为安装。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": "**memU 本身是一个轻量的 Python 工具，需要 Python 3.11 或更高版本，uv 可以自动下载。** 文档未规定最低内存或显卡。",
        "items": [
          "本地模式还需要一个嵌入服务。文档默认的 [Ollama 上的 nomic-embed-text](https://ollama.com/library/nomic-embed-text) 下载约 274 MB。",
          "对话仍由你现有的代理完成，memU 不会在本机增加聊天模型。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "本地模型支持",
        "content": "**本地模式支持任何提供 OpenAI 兼容接口的嵌入服务，[配置指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)默认使用 Ollama。** 文档还列出了 OpenAI 和 Doubao。之后更换嵌入模型不会重新编码已存向量。会话摘要仍由编程代理用自己的模型完成，因此云端代理能看到这些内容。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": "**安装后 memU 在后台工作，你也可以自己查询。**",
        "items": [
          "`memu-claude-code retrieve \"部署相关的决定\"` 按主题检索记忆。",
          "“本项目使用 pnpm”这类备注会存为记忆，之后换一个代理也能找到。",
          "复现并修复构建失败的方法会存为技能，即可复用的 Markdown 流程。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料中确认的功能",
        "items": [
          "**共享记忆。** 同一后端服务本机上所有受支持的代理。",
          "**结果可读。** 记忆和技能是可打开、可编辑的 Markdown。",
          "**本地嵌入。** 任何兼容 OpenAI 嵌入接口的服务都可配置，包括 Ollama。",
          "**卸载保留数据。** 除非明确要求删除，记忆库会保留。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": "**以下几点来自官方文档。**",
        "items": [
          "从云端切换到本地不会迁移记忆（[配置指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)），请先备份。",
          "只在某个终端里导出的变量可能传不到后台任务，设置应写入 `~/.memu/config.toml`。",
          "安装后要打开新会话，否则钩子不会加载。",
          "并非每次会话都会产生记忆：简短的事实提问可能被跳过，后台任务有 30 分钟冷却时间（[记忆化指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)）。",
          "`config.toml` 以明文保存密钥，请勿公开。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**本地模式下数据库留在本机，但你选择的嵌入服务会收到被嵌入的文本。** [配置指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)指出，完全离线运行需要本地嵌入。配置文件中以明文保存密钥。",
          "对于 MemU Cloud，NEVAMIND AI PTE. LTD. 的[隐私政策](https://memu.so/privacy)写明：记忆片段会发送给 Voyage AI 或其他向量化服务商，检索请求会被保存，不承诺备份或导出。另外，随附配置中遥测为开启状态；代码注释称只发送计数，不含记忆文本。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**在多个代理之间切换**、希望共用一套笔记的开发者。",
          "**能运行本地嵌入**、愿意把数据库放在自己硬盘上的用户。",
          "**需要审查存储内容的团队**，因为输出就是普通 Markdown。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Letta](/zh/power-local-llm/letta-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache 2.0",
            "主要区别": "用于构建带长期记忆代理的框架，而非外挂组件"
          },
          {
            "应用": "[Cognee](/zh/power-local-llm/cognee-review)",
            "平台": "Docker",
            "许可证": "Apache-2.0",
            "主要区别": "以知识图谱为核心的自托管记忆引擎"
          },
          {
            "应用": "[Memanto](/zh/power-local-llm/memanto-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "面向编程代理的记忆代理，可托管或用 Docker 加 Ollama 本地部署"
          }
        ],
        "note": "许可证、托管方式和数据流向请在各项目页面对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "memU 收费吗？",
            "a": "[入门指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)称云端（含嵌入）免费，代码采用 Apache 2.0。你自选的嵌入或模型服务可能收费。"
          },
          {
            "q": "从云端切换到本地，记忆会迁移吗？",
            "a": "不会。[配置指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)说明切换后端不会迁移记忆。"
          },
          {
            "q": "怎样关闭遥测？",
            "a": "设置 MEMU_TELEMETRY=0 或 DO_NOT_TRACK=1，或在配置文件的 telemetry 段中设 enabled = false。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "memU 适合希望多个代理共享可读记忆、愿意动手配置的开发者。涉密项目请使用带本地嵌入的本地模式；不想发送使用事件就关闭遥测。其隐私政策本身也要求不要向云端提交密码或密钥。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[memU 官网](https://memu.pro)",
          "[代码仓库与 README](https://github.com/NevaMind-AI/memU)",
          "[配置参考](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)",
          "[入门指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)",
          "[隐私政策（2026年9月20日生效）](https://memu.so/privacy)",
          "[事件上报代码](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)",
          "[PyPI 上的 memu-cli](https://pypi.org/project/memu-cli/)",
          "[版本发布列表](https://github.com/NevaMind-AI/memU/releases)",
          "[memU 更新日志](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)",
          "[记忆化指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)",
          "[Ollama 上的 nomic-embed-text](https://ollama.com/library/nomic-embed-text)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Letta 评测](/zh/power-local-llm/letta-review) — 带长期记忆的代理框架",
          "[Cognee 评测](/zh/power-local-llm/cognee-review) — 图结构记忆引擎",
          "[Memanto 评测](/zh/power-local-llm/memanto-review) — 编程代理的共享记忆",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录"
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
    "title": "memU 리뷰: 여러 에이전트가 공유하는 메모리, 로컬도 지원",
    "seoTitle": "memU 리뷰: 여러 에이전트가 공유하는 메모리, 로컬도 지원",
    "intro": "memU는 [NevaMind-AI](https://memu.pro)의 Apache 2.0 라이선스 메모리 도구입니다. Claude Code, Codex, Cursor 같은 코딩 에이전트가 읽을 수 있는 공유 메모리를 쓰게 해 줍니다. 저장 위치는 내 컴퓨터 또는 MemU Cloud입니다. 공식 사이트, 저장소, 문서, 개인정보처리방침을 바탕으로 정리했습니다.",
    "metaDescription": "memU 리뷰: Claude Code, Codex, Cursor 등이 Markdown 메모리를 공유합니다. 로컬 모드는 임베딩 모델만 있으면 됩니다. 설치와 개인정보 안내.",
    "twitterDescription": "7개 에이전트가 쓰는 Markdown 메모리. 로컬 모드는 임베딩 모델만 필요하고 별도 채팅 모델은 필요 없습니다.",
    "audience": "에이전트가 세션이 바뀌어도 기억하길 원하고 로컬과 클라우드 저장 중에서 골라야 하는 개발자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "memU 리뷰",
    "targetKeywords": [
      "memU 리뷰",
      "memU 메모리 에이전트",
      "memU 로컬 설치",
      "memU 클라우드 개인정보",
      "Claude Code 메모리",
      "memU Ollama",
      "memU 텔레메트리"
    ],
    "current_models_mentioned": [
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**memU는 Claude Code, Codex, Cursor를 포함한 7개 에이전트에 Markdown 형식의 공용 메모리를 제공하며, 로컬 모드에서는 작은 임베딩 모델만 있으면 되고 별도의 채팅 모델은 필요 없습니다.** 무엇을 기억할지는 에이전트가 정하고, memU가 저장과 검색을 맡습니다. 기밀 작업에는 로컬 임베딩 서비스를 쓰는 로컬 모드를 선택하십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "memU는 로컬에서 실행됩니까?",
        "answer": "그렇습니다. [설정 안내서](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)에는 SQLite 또는 Postgres 데이터베이스와 직접 고른 임베딩 서비스를 쓰는 로컬 모드가 있으며 Ollama를 예로 듭니다.",
        "bullets": [
          "로컬 모드에는 임베딩 모델이 필요합니다(예: Ollama의 nomic-embed-text).",
          "설치 프로그램이 에이전트에 훅이나 플러그인을 등록합니다.",
          "클라이언트 원격 측정은 기본으로 켜져 있으며 끌 수 있습니다."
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
        "label": "memU 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "memU, 어떤 도구입니까?",
        "anchor": "what-is-memu"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "memU 설치 방법",
        "anchor": "setup-steps"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-model-support"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자료로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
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
        "label": "함께 읽기",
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
            "text": "memU는 코딩 에이전트의 작업 기록을 Markdown 메모리와 스킬로 바꿔 다른 세션과 에이전트가 불러 쓰게 하는 오픈소스 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "어시스턴트는 세션이 바뀌면 잊어버립니다. memU는 쓸 만한 내용을 텍스트 파일에 적어 두었다가 비슷한 작업에서 다시 건네줍니다."
          }
        ],
        "items": [
          "Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy, pi가 하나의 메모리를 공유합니다.",
          "로컬 저장: 내 컴퓨터의 SQLite 또는 직접 운영하는 Postgres 서버. 클라우드는 무료이지만 개인정보 처리방침에 따르면 저장 데이터가 암호화되지 않습니다.",
          "버전: memu-cli 0.11.0(2026년 12월 30일). 마지막 코드 업데이트는 2026년 12월 30일입니다.",
          "라이선스: Apache 2.0, Python 3.11 이상."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 아래 출처(2027년 1월 1일 확인)를 바탕으로 합니다. PromptQuorum은 memU를 직접 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "memU 설치 전에 확인할 것",
        "content": "**설치 메시지를 붙여 넣기 전에 메모리를 어디에 둘지 정하십시오.**",
        "items": [
          "빠른 시작에서 보이지 않는 점: [시작 가이드](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)는 Cloud를 먼저 권하지만, [개인정보 처리방침](https://memu.so/privacy)에는 Cloud의 콘텐츠와 API 키가 저장 시 암호화되지 않는다고 적혀 있습니다.",
          "주의: 설치 프로그램은 에이전트에 훅이나 플러그인을 등록하며(Claude Code는 ~/.claude/settings.json), MEMU_TELEMETRY=0을 설정하기 전까지 원격 측정이 켜져 있습니다([변경 기록](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)).",
          "대안: 메모리를 어떻게 구성하고 호스팅할지에 따라 [Letta](/ko/power-local-llm/letta-review), [Cognee](/ko/power-local-llm/cognee-review), [Memanto](/ko/power-local-llm/memanto-review)를 고를 수 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-memu",
        "title": "memU, 어떤 도구입니까?",
        "content": [
          "**memU는 데스크톱 또는 코딩 에이전트에 연결되어, 세션이 바뀌어도 배운 내용을 유지합니다.** 훅이나 플러그인이 백그라운드 작업을 시작하고, 무엇을 저장할지는 에이전트가 직접 판단하며, memU가 결과 Markdown을 저장하고 임베딩합니다. README에 따르면 로컬 메모리 서비스에는 별도의 채팅 모델이 필요 없습니다.",
          "빠른 시작에 나오지 않는 점이 있습니다. 요약하는 에이전트가 클라우드 모델을 쓰면, 메모리를 로컬에 두어도 세션 내용은 해당 제공업체에 전달됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**memU는 Python 패키지 memu-cli로 설치하며 데스크톱 설치 프로그램은 없습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "`uv tool install memu-cli` 후 에이전트별 명령, 예: `memu-claude-code install`"
          },
          {
            "항목": "공식 웹사이트",
            "내용": "[memu.pro](https://memu.pro)"
          },
          {
            "항목": "소스 코드",
            "내용": "[NevaMind-AI/memU](https://github.com/NevaMind-AI/memU), Apache 2.0"
          },
          {
            "항목": "버전",
            "내용": "PyPI의 memu-cli 0.11.0, 2026년 12월 30일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 30일(코드 커밋)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro에는 다른 회사명의 이전 개인정보 페이지도 있습니다. 이 글은 memu.pro에도 적용된다고 명시한 memu.so의 최신 방침을 따랐습니다."
      },
      "setup": {
        "id": "setup-steps",
        "title": "memU 설치 방법",
        "content": "**[시작 가이드](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)의 단계를 Claude Code와 로컬 저장 기준으로 정리했습니다.**",
        "numberedItems": [
          "uv로 패키지를 설치합니다: `uv tool install memu-cli`. 명령을 찾을 수 없으면 `uv tool update-shell`을 실행하고 터미널을 다시 엽니다.",
          "로컬 모드는 Ollama를 설치한 뒤 `ollama pull nomic-embed-text`를 실행합니다.",
          "설정을 저장합니다: `memu-claude-code config --local --db \"~/.memu/memu.sqlite3\" --embed-provider openai --embed-model nomic-embed-text --embed-base-url \"http://localhost:11434/v1\" --embed-api-key \"ollama\"`",
          "`memu-claude-code install`을 실행한 뒤 새 Claude Code 세션을 엽니다.",
          "`memu-claude-code doctor`로 연결을 확인합니다."
        ],
        "note": "다른 에이전트는 `memu-codex`, `memu-cursor`처럼 접두어만 바꾸면 됩니다. 직접 하는 대신 에이전트에게 [memu.so/SKILL.md](https://memu.so/SKILL.md)를 읽고 memU를 설치해 달라고 할 수도 있습니다."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": "**memU 자체는 가벼운 Python 도구로, Python 3.11 이상이면 되고 uv가 알아서 내려받을 수 있습니다.** 문서에는 최소 RAM이나 GPU 조건이 없습니다.",
        "items": [
          "로컬 모드에는 임베딩 서비스가 추가로 필요합니다. 문서의 기본값인 [Ollama의 nomic-embed-text](https://ollama.com/library/nomic-embed-text)는 약 274 MB를 내려받습니다.",
          "대화 처리는 이미 쓰는 에이전트가 맡으므로 memU가 컴퓨터에 채팅 모델을 추가하지 않습니다."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "로컬 모델 지원",
        "content": "**로컬 모드는 OpenAI 호환 엔드포인트가 있는 임베딩 서비스와 함께 쓸 수 있으며, [설정 가이드](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)의 기본값은 Ollama입니다.** OpenAI와 Doubao도 안내되어 있습니다. 나중에 임베딩 모델을 바꿔도 저장된 벡터는 다시 인코딩되지 않습니다. 세션 요약은 코딩 에이전트의 모델이 하므로 클라우드 에이전트는 그 내용을 보게 됩니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "content": "**설치 후 memU는 백그라운드에서 동작하며, 직접 검색할 수도 있습니다.**",
        "items": [
          "`memu-claude-code retrieve \"배포 관련 결정\"`으로 주제를 검색합니다.",
          "‘이 프로젝트에서는 pnpm 사용’ 같은 메모는 메모리에 저장되어 나중에 다른 에이전트도 찾을 수 있습니다.",
          "빌드 실패를 재현하고 고치는 방법은 재사용 가능한 Markdown 절차인 스킬로 저장됩니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인한 기능",
        "items": [
          "**공유 메모리.** 하나의 백엔드를 지원 에이전트 전체가 함께 씁니다.",
          "**읽을 수 있는 결과.** 메모리와 스킬은 열어 고칠 수 있는 Markdown입니다.",
          "**로컬 임베딩.** Ollama를 포함해 OpenAI 호환 임베딩 API를 지정할 수 있습니다.",
          "**삭제해도 데이터 유지.** 지우라고 하지 않으면 저장소는 남습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": "**다음 항목은 공식 문서에 근거합니다.**",
        "items": [
          "Cloud에서 로컬로 바꿔도 메모리는 옮겨지지 않습니다([설정 가이드](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)). 먼저 백업하십시오.",
          "한 터미널에서만 지정한 환경 변수는 백그라운드 작업에 전달되지 않을 수 있으니 `~/.memu/config.toml`에 적으십시오.",
          "설치 후 새 세션을 열어야 훅이 로드됩니다.",
          "모든 세션이 새 메모리를 만들지는 않습니다. 짧은 사실 질문은 건너뛸 수 있고, 백그라운드 실행에는 30분 대기 시간이 있습니다([메모리 저장 가이드](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)).",
          "`config.toml`에는 키가 평문으로 들어 있으니 공개하지 마십시오."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**로컬 모드에서는 데이터베이스가 컴퓨터에 남지만, 선택한 임베딩 서비스는 처리할 텍스트를 받습니다.** [설정 안내서](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)에 따르면 완전한 오프라인 사용에는 로컬 임베딩이 필요합니다. 설정 파일에는 키가 평문으로 저장됩니다.",
          "MemU Cloud에 대해 NEVAMIND AI PTE. LTD.의 [개인정보처리방침](https://memu.so/privacy)은 메모리 조각이 Voyage AI 등 벡터화 업체로 전송되고, 검색 요청이 저장되며, 백업이나 내보내기를 약속하지 않는다고 밝힙니다. 또한 기본 설정에서 텔레메트리가 켜져 있으며, 코드 주석에 따르면 개수만 보내고 내용은 보내지 않습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**여러 에이전트를 번갈아 쓰며** 노트를 하나로 모으려는 개발자.",
          "**로컬 임베딩을 돌릴 수 있고** 데이터베이스를 자기 디스크에 두려는 사용자.",
          "**저장 내용을 검토하는 팀.** 결과물이 단순한 Markdown입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Letta](/ko/power-local-llm/letta-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache 2.0",
            "주요 차이": "장기 기억 에이전트를 만드는 프레임워크이며 덧붙이는 도구가 아님"
          },
          {
            "앱": "[Cognee](/ko/power-local-llm/cognee-review)",
            "플랫폼": "Docker",
            "라이선스": "Apache-2.0",
            "주요 차이": "지식 그래프 기반의 자체 호스팅 메모리 엔진"
          },
          {
            "앱": "[Memanto](/ko/power-local-llm/memanto-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "코딩 에이전트용 메모리 에이전트, 호스팅 또는 Docker와 Ollama 로컬 구성"
          }
        ],
        "note": "라이선스, 호스팅 방식, 데이터 흐름은 각 프로젝트 페이지에서 비교하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "memU는 유료입니까?",
            "a": "[시작 가이드](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)는 Cloud를 임베딩까지 무료라고 설명하며, 코드는 Apache 2.0입니다. 직접 고른 임베딩·모델 제공업체는 요금을 받을 수 있습니다."
          },
          {
            "q": "클라우드에서 로컬로 바꾸면 기억이 옮겨집니까?",
            "a": "아닙니다. [설정 안내서](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)는 백엔드를 바꿔도 메모리가 이전되지 않는다고 설명합니다."
          },
          {
            "q": "텔레메트리는 어떻게 끕니까?",
            "a": "MEMU_TELEMETRY=0 또는 DO_NOT_TRACK=1을 설정하거나 설정 파일의 telemetry 항목에서 enabled = false로 바꿉니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "memU는 에이전트끼리 읽을 수 있는 기억을 공유하고 싶고 설정을 마다하지 않는 개발자에게 맞습니다. 기밀 프로젝트에는 로컬 임베딩을 쓰는 로컬 모드를 고르고, 사용 이벤트를 보내기 싫다면 텔레메트리를 끄십시오. 방침 자체도 비밀번호나 키를 보내지 말라고 안내합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[memU 웹사이트](https://memu.pro)",
          "[저장소와 README](https://github.com/NevaMind-AI/memU)",
          "[설정 레퍼런스](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)",
          "[시작 안내서](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)",
          "[개인정보처리방침(2026년 9월 20일 시행)](https://memu.so/privacy)",
          "[이벤트 전송 코드](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)",
          "[PyPI의 memu-cli](https://pypi.org/project/memu-cli/)",
          "[릴리스 목록](https://github.com/NevaMind-AI/memU/releases)",
          "[memU 변경 기록](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/changelog.md)",
          "[메모리 저장 가이드](https://github.com/NevaMind-AI/memU/blob/main/docs/site/hosts/memorize.md)",
          "[Ollama의 nomic-embed-text](https://ollama.com/library/nomic-embed-text)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Letta 리뷰](/ko/power-local-llm/letta-review) — 장기 기억 에이전트 프레임워크",
          "[Cognee 리뷰](/ko/power-local-llm/cognee-review) — 그래프 기반 메모리 엔진",
          "[Memanto 리뷰](/ko/power-local-llm/memanto-review) — 코딩 에이전트 공유 메모리",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  }
}
