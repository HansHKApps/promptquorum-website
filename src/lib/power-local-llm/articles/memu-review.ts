// memU review
// Slug: memu-review
// Sources read 2026-12-25 (no hands-on testing): https://memu.pro, https://github.com/NevaMind-AI/memU, https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md, https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md, https://memu.so/privacy, https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py, https://pypi.org/project/memu-cli/, https://github.com/NevaMind-AI/memU/releases
// No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://memu.pro",
    "nugget": {
      "angle": "cloud memory is not encrypted at rest",
      "fact": "The memU privacy policy (effective 20 September 2026) says MemU Cloud content, including memory and embeddings, is not encrypted at rest and complete API keys are stored in plaintext, while the getting-started guide recommends Cloud for a first setup.",
      "sourceUrl": "https://memu.so/privacy",
      "readDate": "2026-12-25"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "memU: Its Policy Says Cloud Data Is Not Encrypted",
    "seoTitle": "memU: Its Policy Says Cloud Data Is Not Encrypted",
    "intro": "memU is an Apache-2.0 memory tool from [NevaMind-AI](https://memu.pro) that gives coding agents such as Claude Code, Codex and Cursor a shared, readable memory. It can store that memory on your own computer or in MemU Cloud. This review is based on the official site, the repository, the documentation and the privacy policy.",
    "metaDescription": "memU review: memory for coding agents, local or cloud. Its privacy policy says Cloud content is not encrypted at rest. Setup, telemetry and limits.",
    "twitterDescription": "memU gives coding agents a shared memory. What its Cloud stores unencrypted, what stays local and how to switch telemetry off.",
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
    "leadAnswerBlock": "**memU is a command-line memory layer that lets several coding agents read and write the same Markdown memory.** **The documentation recommends MemU Cloud for a first setup, but the privacy policy says Cloud content is not encrypted at rest, so choose local mode for sensitive work.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can memU run locally?",
        "answer": "Yes. The [configuration guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) describes a local mode with a SQLite or Postgres database and your own embedding service, with Ollama as the documented example.",
        "bullets": [
          "Local mode needs an embedding model, for example nomic-embed-text on Ollama.",
          "Setup adds a scheduled task and edits the instruction file of your agent.",
          "Client telemetry ships switched on."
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
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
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
        "label": "Limits and What We Could Not Verify",
        "anchor": "limits"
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
          "Cloud storage: not encrypted at rest, according to the privacy policy.",
          "Local storage: SQLite on your computer or your own Postgres server.",
          "Hosts: Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy and pi.",
          "Version: memu-cli 0.10.0 on PyPI; last code update 21 December 2026.",
          "License: Apache-2.0; Python 3.11 or newer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested memU."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install memU",
        "content": "**Decide where memory lives before you paste the one-line install message.**",
        "items": [
          "What a quick start does not show: the [getting-started guide](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) recommends Cloud first, while the [privacy policy](https://memu.so/privacy) says Cloud content and API keys are not encrypted at rest.",
          "Known limit: the README lists the Codex VS Code extension on Linux as unable to memorize, and the chat modes of ChatGPT and Claude as unsupported.",
          "Be careful: setup patches files such as CLAUDE.md or AGENTS.md, and the [client code](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py) reports usage events unless you set MEMU_TELEMETRY=0.",
          "Alternatives: [Letta](/power-local-llm/letta-review), [Cognee](/power-local-llm/cognee-review) or [Memanto](/power-local-llm/memanto-review), depending on how you want to build or host memory.",
          "What this page adds: the storage, encryption and telemetry facts from three separate documents in one place."
        ],
        "note": "Read on 25 December 2026. PromptQuorum has not installed or tested memU."
      },
      "overview": {
        "id": "what-is-memu",
        "title": "What Is memU?",
        "content": [
          "**memU connects to a desktop or coding agent and keeps what it learned between sessions.** A scheduled bridging task cuts new session logs into small jobs, your agent itself decides what is worth saving, and memU stores and embeds the resulting Markdown. The README says its memory service makes no chat model calls of its own.",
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
            "Details": "memu-cli 0.10.0 on PyPI; GitHub also lists 3.0.0-beta.0 of 9 December 2026"
          },
          {
            "Item": "Last update",
            "Details": "21 December 2026 (code commit)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro also has an older privacy page under a different company name; this review uses the newer memu.so policy, which states that it covers memu.pro too."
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
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**No testing.** Retrieval quality and token savings were not measured here.",
          "**Offline use.** We did not trace network traffic in local mode.",
          "**Scheduled jobs.** The setup runs your agent in the background, which may use model quota.",
          "**Version numbering.** PyPI and GitHub show different newest versions, so check which one you install."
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
        "note": "Compare license, hosting and data flow on each project page; none of these was tested against memU."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does memU cost money?",
            "a": "The README describes the Cloud view as free and unlimited, and the code is Apache-2.0. Your own embedding or model provider may charge you."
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
          "[Release list](https://github.com/NevaMind-AI/memU/releases)"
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
      "@type": "TechArticle","author":authorRef(),
      "headline": "memU: Its Policy Says Cloud Data Is Not Encrypted",
      "description": "memU review: memory for coding agents, local or cloud. Its privacy policy says Cloud content is not encrypted at rest. Setup, telemetry and limits.",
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
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "memU: Cloud laut eigener Richtlinie unverschlüsselt",
    "seoTitle": "memU: Cloud laut eigener Richtlinie unverschlüsselt",
    "intro": "memU ist ein Speicherwerkzeug unter Apache 2.0 von [NevaMind-AI](https://memu.pro), das Coding-Agenten wie Claude Code, Codex und Cursor ein gemeinsames, lesbares Gedächtnis gibt. Es liegt wahlweise auf Ihrem Rechner oder in der MemU Cloud. Grundlage dieser Rezension sind Website, Repository, Dokumentation und Datenschutzerklärung.",
    "metaDescription": "memU-Rezension: Gedächtnis für Coding-Agenten, lokal oder in der Cloud. Laut Datenschutzerklärung ist der Cloud-Inhalt im Ruhezustand unverschlüsselt.",
    "twitterDescription": "memU gibt Coding-Agenten ein gemeinsames Gedächtnis. Was die Cloud unverschlüsselt speichert, was lokal bleibt und wie man Telemetrie abschaltet.",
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
    "leadAnswerBlock": "**memU ist eine Speicherschicht für die Kommandozeile, über die mehrere Coding-Agenten dasselbe Markdown-Gedächtnis lesen und schreiben.** **Die Dokumentation empfiehlt für den Einstieg die MemU Cloud, laut Datenschutzerklärung sind Cloud-Inhalte aber im Ruhezustand nicht verschlüsselt. Für Vertrauliches ist der lokale Modus die bessere Wahl.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft memU lokal?",
        "answer": "Ja. Die [Konfigurationsanleitung](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) beschreibt einen lokalen Modus mit SQLite- oder Postgres-Datenbank und eigenem Embedding-Dienst; als Beispiel dient Ollama.",
        "bullets": [
          "Der lokale Modus braucht ein Embedding-Modell, etwa nomic-embed-text in Ollama.",
          "Die Einrichtung legt eine geplante Aufgabe an und ändert die Anweisungsdatei Ihres Agenten.",
          "Die Client-Telemetrie ist ab Werk eingeschaltet."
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
        "label": "Von den Quellen belegte Funktionen",
        "anchor": "key-features"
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
        "label": "Grenzen und Ungeprüftes",
        "anchor": "limits"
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
          "Cloud-Speicher: laut Datenschutzerklärung im Ruhezustand unverschlüsselt.",
          "Lokaler Speicher: SQLite auf dem Rechner oder ein eigener Postgres-Server.",
          "Unterstützt: Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy und pi.",
          "Version: memu-cli 0.10.0 auf PyPI; letzte Code-Änderung am 21. Dezember 2026.",
          "Lizenz: Apache 2.0; Python 3.11 oder neuer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat memU nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie memU installieren",
        "content": "**Entscheiden Sie vor dem Einfügen der Installationsnachricht, wo das Gedächtnis liegen soll.**",
        "items": [
          "Was der Schnellstart nicht zeigt: Der [Einstiegsleitfaden](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) empfiehlt zuerst die Cloud, die [Datenschutzerklärung](https://memu.so/privacy) nennt Cloud-Inhalte und API-Schlüssel dagegen unverschlüsselt.",
          "Bekannte Grenze: Laut README kann die Codex-Erweiterung für VS Code unter Linux nichts speichern; die Chat-Modi von ChatGPT und Claude werden nicht unterstützt.",
          "Vorsicht: Die Einrichtung ändert Dateien wie CLAUDE.md oder AGENTS.md, und der [Client-Code](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py) meldet Nutzungsereignisse, solange MEMU_TELEMETRY nicht auf 0 steht.",
          "Alternativen: [Letta](/de/power-local-llm/letta-review), [Cognee](/de/power-local-llm/cognee-review) oder [Memanto](/de/power-local-llm/memanto-review), je nachdem, wie Sie Gedächtnis bauen oder hosten möchten.",
          "Was diese Seite ergänzt: Angaben zu Speicherort, Verschlüsselung und Telemetrie aus drei Dokumenten an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026. PromptQuorum hat memU nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-memu",
        "title": "Was ist memU?",
        "content": [
          "**memU verbindet sich mit einem Desktop- oder Coding-Agenten und bewahrt Gelerntes über Sitzungen hinweg auf.** Eine geplante Aufgabe zerlegt neue Sitzungsprotokolle in kleine Aufträge, Ihr Agent entscheidet selbst, was aufbewahrt wird, und memU speichert und indiziert das Markdown. Laut README ruft der Speicherdienst selbst kein Chatmodell auf.",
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
            "Angaben": "memu-cli 0.10.0 auf PyPI; GitHub führt auch 3.0.0-beta.0 vom 9. Dezember 2026"
          },
          {
            "Punkt": "Letztes Update",
            "Angaben": "21. Dezember 2026 (Code-Commit)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro hat zusätzlich eine ältere Datenschutzseite mit anderem Firmennamen. Diese Rezension stützt sich auf die neuere Erklärung auf memu.so, die ausdrücklich auch memu.pro abdeckt."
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
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Keine Tests.** Trefferqualität und Token-Ersparnis wurden hier nicht gemessen.",
          "**Offline-Betrieb.** Den Netzwerkverkehr im lokalen Modus haben wir nicht mitgeschnitten.",
          "**Hintergrundläufe.** Die geplante Aufgabe startet Ihren Agenten und kann Modellkontingent verbrauchen.",
          "**Versionsnummern.** PyPI und GitHub zeigen verschiedene neueste Stände; prüfen Sie, welchen Sie installieren."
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
        "note": "Vergleichen Sie Lizenz, Betrieb und Datenfluss auf den Projektseiten; keines wurde gegen memU getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kostet memU Geld?",
            "a": "Die README bezeichnet die Cloud-Ansicht als kostenlos und unbegrenzt, der Code steht unter Apache 2.0. Eigene Embedding- oder Modellanbieter können Kosten berechnen."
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
          "[Release-Liste](https://github.com/NevaMind-AI/memU/releases)"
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "memU: según su política, la nube no cifra en reposo",
    "seoTitle": "memU: según su política, la nube no cifra en reposo",
    "intro": "memU es una herramienta de memoria con licencia Apache 2.0, de [NevaMind-AI](https://memu.pro), que da a agentes de programación como Claude Code, Codex y Cursor una memoria compartida y legible. La guarda en tu equipo o en MemU Cloud. Este análisis se basa en la web oficial, el repositorio, la documentación y la política de privacidad.",
    "metaDescription": "memU, análisis: memoria para agentes de código, local o en la nube. Su política dice que la nube no cifra en reposo. Instalación, telemetría y límites.",
    "twitterDescription": "memU da memoria compartida a tus agentes de código. Qué guarda sin cifrar su nube, qué se queda en local y cómo apagar la telemetría.",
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
    "leadAnswerBlock": "**memU es una capa de memoria de línea de comandos con la que varios agentes de programación leen y escriben la misma memoria en Markdown.** **La documentación recomienda MemU Cloud para empezar, pero la política de privacidad dice que el contenido en la nube no está cifrado en reposo; para trabajo sensible, usa el modo local.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿memU funciona en local?",
        "answer": "Sí. La [guía de configuración](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) describe un modo local con base de datos SQLite o Postgres y tu propio servicio de embeddings, con Ollama como ejemplo.",
        "bullets": [
          "El modo local necesita un modelo de embeddings, por ejemplo nomic-embed-text en Ollama.",
          "La instalación añade una tarea programada y edita el archivo de instrucciones de tu agente.",
          "La telemetría del cliente viene activada."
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
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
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
        "label": "Límites y lo que no pudimos verificar",
        "anchor": "limits"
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
          "Nube: sin cifrado en reposo, según la política de privacidad.",
          "Local: SQLite en tu equipo o tu propio servidor Postgres.",
          "Agentes: Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy y pi.",
          "Versión: memu-cli 0.10.0 en PyPI; último cambio de código el 21 de diciembre de 2026.",
          "Licencia: Apache 2.0; Python 3.11 o posterior."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes que se citan abajo, consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado memU."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar memU",
        "content": "**Decide dónde vivirá la memoria antes de pegar el mensaje de instalación.**",
        "items": [
          "Lo que el inicio rápido no muestra: La [guía de inicio](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) recomienda la nube, mientras la [política de privacidad](https://memu.so/privacy) indica que el contenido y las claves de API no se cifran en reposo.",
          "Límite conocido: Según el README, la extensión Codex para VS Code en Linux no puede memorizar y los modos de chat de ChatGPT y Claude no son compatibles.",
          "Ten cuidado: La instalación modifica archivos como CLAUDE.md o AGENTS.md, y el [código del cliente](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py) envía eventos de uso salvo que definas MEMU_TELEMETRY=0.",
          "Alternativas: [Letta](/es/power-local-llm/letta-review), [Cognee](/es/power-local-llm/cognee-review) o [Memanto](/es/power-local-llm/memanto-review), según cómo quieras construir o alojar la memoria.",
          "Lo que aporta esta página: Los datos de almacenamiento, cifrado y telemetría de tres documentos reunidos en un solo sitio."
        ],
        "note": "Consultado el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado memU."
      },
      "overview": {
        "id": "what-is-memu",
        "title": "¿Qué es memU?",
        "content": [
          "**memU se conecta a un agente de escritorio o de programación y conserva lo aprendido entre sesiones.** Una tarea programada divide los nuevos registros de sesión en trabajos pequeños, tu propio agente decide qué guardar y memU almacena e indexa el Markdown. Según el README, su servicio de memoria no llama a ningún modelo de chat.",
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
            "Detalle": "memu-cli 0.10.0 en PyPI; GitHub también lista 3.0.0-beta.0 del 9 de diciembre de 2026"
          },
          {
            "Elemento": "Última actualización",
            "Detalle": "21 de diciembre de 2026 (commit de código)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalle": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro tiene además una página de privacidad más antigua con otro nombre de empresa. Aquí usamos la política más reciente de memu.so, que dice cubrir también memu.pro."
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
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Sin pruebas.** No medimos la calidad de recuperación ni el ahorro de tokens.",
          "**Sin conexión.** No capturamos el tráfico de red en modo local.",
          "**Tareas en segundo plano.** La tarea programada ejecuta tu agente y puede consumir cuota de modelo.",
          "**Versiones.** PyPI y GitHub muestran versiones más recientes distintas; comprueba cuál instalas."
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
        "note": "Compara licencia, alojamiento y flujo de datos en cada proyecto; ninguno se probó frente a memU."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿memU cuesta dinero?",
            "a": "El README describe la vista en la nube como gratuita e ilimitada y el código es Apache 2.0. Tu proveedor de embeddings o de modelos puede cobrarte."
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
          "[Lista de versiones](https://github.com/NevaMind-AI/memU/releases)"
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "memU : selon sa politique, le cloud n’est pas chiffré",
    "seoTitle": "memU : selon sa politique, le cloud n’est pas chiffré",
    "intro": "memU est un outil de mémoire sous licence Apache 2.0, de [NevaMind-AI](https://memu.pro), qui donne aux agents de code comme Claude Code, Codex et Cursor une mémoire partagée et lisible, stockée sur votre ordinateur ou dans MemU Cloud. Cette analyse repose sur le site officiel, le dépôt, la documentation et la politique de confidentialité.",
    "metaDescription": "memU, notre avis : mémoire pour agents de code, locale ou cloud. Selon sa politique, le cloud ne chiffre pas au repos. Installation, télémétrie, limites.",
    "twitterDescription": "memU offre une mémoire partagée aux agents de code. Ce que son cloud garde en clair, ce qui reste local et comment couper la télémétrie.",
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
    "leadAnswerBlock": "**memU est une couche de mémoire en ligne de commande : plusieurs agents de code y lisent et écrivent la même mémoire en Markdown.** **La documentation recommande MemU Cloud pour débuter, mais la politique de confidentialité indique que le contenu du cloud n’est pas chiffré au repos. Pour un travail sensible, choisissez le mode local.**",
    "quickAnswerTop": {
      "fr": {
        "question": "memU fonctionne-t-il en local ?",
        "answer": "Oui. Le [guide de configuration](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) décrit un mode local avec une base SQLite ou Postgres et votre propre service d’embeddings, Ollama servant d’exemple.",
        "bullets": [
          "Le mode local exige un modèle d’embeddings, par exemple nomic-embed-text dans Ollama.",
          "L’installation ajoute une tâche planifiée et modifie le fichier d’instructions de l’agent.",
          "La télémétrie du client est activée d’origine."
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
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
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
        "label": "Limites et points non vérifiés",
        "anchor": "limits"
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
          "Cloud : pas de chiffrement au repos, selon la politique de confidentialité.",
          "Local : SQLite sur votre machine ou votre propre serveur Postgres.",
          "Agents : Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy et pi.",
          "Version : memu-cli 0.10.0 sur PyPI ; dernière modification du code le 21 décembre 2026.",
          "Licence : Apache 2.0 ; Python 3.11 ou plus récent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette analyse repose sur les sources citées plus bas, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé memU."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer memU",
        "content": "**Choisissez l’emplacement de la mémoire avant de coller le message d’installation.**",
        "items": [
          "Ce que le démarrage rapide ne montre pas : Le [guide de démarrage](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) recommande le cloud, alors que la [politique de confidentialité](https://memu.so/privacy) indique que contenus et clés API n’y sont pas chiffrés au repos.",
          "Limite connue : Selon le README, l’extension Codex pour VS Code sous Linux ne peut pas mémoriser, et les modes chat de ChatGPT et Claude ne sont pas pris en charge.",
          "Prudence : L’installation modifie des fichiers comme CLAUDE.md ou AGENTS.md, et le [code client](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py) envoie des événements d’usage sauf si MEMU_TELEMETRY vaut 0.",
          "Alternatives : [Letta](/fr/power-local-llm/letta-review), [Cognee](/fr/power-local-llm/cognee-review) ou [Memanto](/fr/power-local-llm/memanto-review), selon votre façon de construire ou d’héberger la mémoire.",
          "Ce que cette page ajoute : Stockage, chiffrement et télémétrie issus de trois documents, réunis au même endroit."
        ],
        "note": "Lu le 25 décembre 2026. PromptQuorum n’a ni installé ni testé memU."
      },
      "overview": {
        "id": "what-is-memu",
        "title": "Qu’est-ce que memU ?",
        "content": [
          "**memU se branche sur un agent de bureau ou de code et conserve ce qu’il a appris.** Une tâche planifiée découpe les nouveaux journaux de session en petits travaux, votre agent décide lui-même quoi garder, puis memU stocke et indexe le Markdown. Selon le README, son service de mémoire n’appelle aucun modèle de conversation.",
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
            "Détail": "memu-cli 0.10.0 sur PyPI ; GitHub liste aussi 3.0.0-beta.0 du 9 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détail": "21 décembre 2026 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détail": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro possède aussi une page de confidentialité plus ancienne, sous un autre nom de société. Cette analyse s’appuie sur la politique plus récente de memu.so, qui dit couvrir également memu.pro."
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
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Aucun essai.** La qualité de rappel et l’économie de tokens n’ont pas été mesurées.",
          "**Hors ligne.** Nous n’avons pas capturé le trafic réseau en mode local.",
          "**Tâches en arrière-plan.** La tâche planifiée lance votre agent et peut consommer du quota.",
          "**Numéros de version.** PyPI et GitHub affichent des versions différentes ; vérifiez laquelle vous installez."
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
        "note": "Comparez licence, hébergement et flux de données sur chaque projet ; aucun n’a été testé face à memU."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "memU est-il payant ?",
            "a": "Le README présente la vue cloud comme gratuite et illimitée, et le code est sous Apache 2.0. Votre fournisseur d’embeddings ou de modèles peut facturer."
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
          "[Liste des versions](https://github.com/NevaMind-AI/memU/releases)"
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "memU：規約上、クラウドは保存時に暗号化されない",
    "seoTitle": "memU：規約上、クラウドは保存時に暗号化されない",
    "intro": "memUは[NevaMind-AI](https://memu.pro)のApache 2.0ライセンスのメモリツールです。Claude Code、Codex、Cursorなどのコーディングエージェントに、読める形の共有メモリを持たせます。保存先は自分のPCかMemU Cloudです。本記事は公式サイト、リポジトリ、ドキュメント、プライバシーポリシーに基づきます。",
    "metaDescription": "memUレビュー：コーディングエージェント向けのメモリで、ローカルかクラウドを選べます。ポリシーによると、クラウドの内容は保存時に暗号化されません。設定とテレメトリと制限を整理します。",
    "twitterDescription": "memUはエージェントに共有メモリを与えます。クラウドで暗号化されないもの、ローカルに残るもの、テレメトリの止め方を整理しました。",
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
    "leadAnswerBlock": "**memUはコマンドライン型のメモリ層で、複数のコーディングエージェントが同じMarkdownメモリを読み書きします。** **ドキュメントは最初の設定にMemU Cloudを勧めていますが、プライバシーポリシーによればクラウドの内容は保存時に暗号化されません。機密の作業にはローカルモードが適しています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "memUはローカルで動きますか？",
        "answer": "はい。[設定ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)には、SQLiteかPostgresのデータベースと自前の埋め込みサービスを使うローカルモードがあり、例としてOllamaが示されています。",
        "bullets": [
          "ローカルモードには埋め込みモデルが必要です（例：Ollamaのnomic-embed-text）。",
          "導入すると定期タスクが追加され、エージェントの指示ファイルが書き換わります。",
          "クライアントのテレメトリは初期状態で有効です。"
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
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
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
        "label": "制限と未確認の点",
        "anchor": "limits"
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
          "クラウド保存：ポリシーによると保存時の暗号化なし。",
          "ローカル保存：PC上のSQLiteか自分のPostgresサーバー。",
          "対応：Codex、Claude Code、Cursor、OpenClaw、Hermes Agent、WorkBuddy、pi。",
          "バージョン：PyPIはmemu-cli 0.10.0、最終コード更新は2026年12月21日。",
          "ライセンス：Apache 2.0、Python 3.11以上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は2026年12月25日に読んだ下記の情報源に基づきます。PromptQuorumはmemUをインストールも検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "memUをインストールする前に",
        "content": "**導入メッセージを貼る前に、記憶の保存先を決めてください。**",
        "items": [
          "クイックスタートでは分からない点：[導入ガイド](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)はまずクラウドを勧めますが、[プライバシーポリシー](https://memu.so/privacy)は内容とAPIキーが保存時に暗号化されないとしています。",
          "既知の制限：READMEによると、LinuxのVS Code版Codexは記憶の保存に非対応で、ChatGPTとClaudeのチャットモードも非対応です。",
          "注意点：導入時にCLAUDE.mdやAGENTS.mdが書き換わり、MEMU_TELEMETRY=0を指定しない限り[クライアントコード](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)が利用イベントを送ります。",
          "代替ツール：記憶の作り方や運用方法に応じて、[Letta](/ja/power-local-llm/letta-review)、[Cognee](/ja/power-local-llm/cognee-review)、[Memanto](/ja/power-local-llm/memanto-review)があります。",
          "このページで補う点：三つの文書に分かれた保存先・暗号化・テレメトリの情報をまとめました。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはmemUをインストールも検証もしていません。"
      },
      "overview": {
        "id": "what-is-memu",
        "title": "memUとは？",
        "content": [
          "**memUはデスクトップ型やコーディング型のエージェントにつなぎ、学んだことを次のセッションに残します。** 定期タスクが新しいセッションログを小さな作業に分け、何を残すかはエージェント自身が判断し、memUがMarkdownを保存して埋め込みます。READMEによれば、memUのメモリサービス自体はチャットモデルを呼びません。",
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
            "内容": "PyPIはmemu-cli 0.10.0、GitHubには2026年12月9日の3.0.0-beta.0もあります"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月21日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.proには別の会社名の古いプライバシーページもあります。本記事は、memu.proも対象と明記している新しいmemu.soのポリシーに基づきます。"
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
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限と未確認の点",
        "items": [
          "**未検証。** 検索精度やトークン削減は測定していません。",
          "**オフライン。** ローカルモードの通信は記録していません。",
          "**裏で動くタスク。** 定期タスクはエージェントを起動し、モデルの利用枠を使うことがあります。",
          "**バージョン表記。** PyPIとGitHubの最新版が異なるため、導入する版を確認してください。"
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
        "note": "ライセンス、運用形態、データの流れは各公式ページで比べてください。memUとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "memUは有料ですか？",
            "a": "READMEはクラウド閲覧を無料・無制限としており、コードはApache 2.0です。埋め込みやモデルの提供元は課金する場合があります。"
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
          "[リリース一覧](https://github.com/NevaMind-AI/memU/releases)"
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "memU: a política diz que a nuvem não é criptografada",
    "seoTitle": "memU: a política diz que a nuvem não é criptografada",
    "intro": "memU é uma ferramenta de memória com licença Apache 2.0, da [NevaMind-AI](https://memu.pro), que dá a agentes de código como Claude Code, Codex e Cursor uma memória compartilhada e legível, guardada no seu computador ou no MemU Cloud. Esta análise se baseia no site oficial, no repositório, na documentação e na política de privacidade.",
    "metaDescription": "memU, análise: memória para agentes de código, local ou na nuvem. A política diz que a nuvem não criptografa em repouso. Instalação e telemetria.",
    "twitterDescription": "memU dá memória compartilhada a agentes de código. O que a nuvem guarda sem criptografia, o que fica local e como desligar a telemetria.",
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
    "leadAnswerBlock": "**memU é uma camada de memória de linha de comando em que vários agentes de código leem e escrevem a mesma memória em Markdown.** **A documentação recomenda o MemU Cloud para começar, mas a política de privacidade diz que o conteúdo na nuvem não é criptografado em repouso. Para trabalho sensível, use o modo local.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O memU roda localmente?",
        "answer": "Sim. O [guia de configuração](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) descreve um modo local com banco SQLite ou Postgres e seu próprio serviço de embeddings, usando o Ollama como exemplo.",
        "bullets": [
          "O modo local precisa de um modelo de embeddings, por exemplo nomic-embed-text no Ollama.",
          "A instalação cria uma tarefa agendada e edita o arquivo de instruções do agente.",
          "A telemetria do cliente vem ligada."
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
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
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
        "label": "Limites e o que não verificamos",
        "anchor": "limits"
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
          "Nuvem: sem criptografia em repouso, segundo a política de privacidade.",
          "Local: SQLite no computador ou seu próprio servidor Postgres.",
          "Agentes: Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy e pi.",
          "Versão: memu-cli 0.10.0 no PyPI; última alteração de código em 21 de dezembro de 2026.",
          "Licença: Apache 2.0; Python 3.11 ou superior."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o memU."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o memU",
        "content": "**Decida onde a memória vai ficar antes de colar a mensagem de instalação.**",
        "items": [
          "O que o início rápido não mostra: O [guia inicial](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) recomenda a nuvem, mas a [política de privacidade](https://memu.so/privacy) diz que o conteúdo e as chaves de API não são criptografados em repouso.",
          "Limite conhecido: Segundo o README, a extensão Codex do VS Code no Linux não consegue memorizar e os modos de chat do ChatGPT e do Claude não são suportados.",
          "Tenha cuidado: A instalação altera arquivos como CLAUDE.md ou AGENTS.md, e o [código do cliente](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py) envia eventos de uso a menos que você defina MEMU_TELEMETRY=0.",
          "Alternativas: [Letta](/pt/power-local-llm/letta-review), [Cognee](/pt/power-local-llm/cognee-review) ou [Memanto](/pt/power-local-llm/memanto-review), conforme o modo como você quer construir ou hospedar a memória.",
          "O que esta página acrescenta: Dados de armazenamento, criptografia e telemetria de três documentos reunidos."
        ],
        "note": "Lido em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o memU."
      },
      "overview": {
        "id": "what-is-memu",
        "title": "O que é o memU?",
        "content": [
          "**O memU se conecta a um agente de desktop ou de código e guarda o que foi aprendido entre sessões.** Uma tarefa agendada divide os novos registros de sessão em trabalhos pequenos, o próprio agente decide o que salvar e o memU armazena e indexa o Markdown. Segundo o README, o serviço de memória não chama nenhum modelo de chat.",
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
            "Detalhe": "memu-cli 0.10.0 no PyPI; o GitHub também lista 3.0.0-beta.0 de 9 de dezembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhe": "21 de dezembro de 2026 (commit de código)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhe": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "O memu.pro também tem uma página de privacidade mais antiga com outro nome de empresa. Usamos aqui a política mais recente do memu.so, que afirma abranger o memu.pro."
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
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Sem testes.** Qualidade de recuperação e economia de tokens não foram medidas.",
          "**Offline.** Não capturamos o tráfego de rede no modo local.",
          "**Tarefas em segundo plano.** A tarefa agendada executa o agente e pode gastar cota de modelo.",
          "**Versões.** PyPI e GitHub mostram versões mais novas diferentes; confira qual você instala."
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
        "note": "Compare licença, hospedagem e fluxo de dados em cada projeto; nenhum foi testado contra o memU."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O memU é pago?",
            "a": "O README descreve a visualização na nuvem como gratuita e ilimitada e o código é Apache 2.0. Seu provedor de embeddings ou modelo pode cobrar."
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
          "[Lista de versões](https://github.com/NevaMind-AI/memU/releases)"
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "memU: سياستها تقول إن سحابتها غير مشفّرة عند التخزين",
    "seoTitle": "memU: سياستها تقول إن سحابتها غير مشفّرة عند التخزين",
    "intro": "memU أداة ذاكرة برخصة Apache 2.0 من [NevaMind-AI](https://memu.pro)، تمنح وكلاء البرمجة مثل Claude Code وCodex وCursor ذاكرة مشتركة قابلة للقراءة، تُحفظ على جهازك أو في MemU Cloud. تستند هذه المراجعة إلى الموقع الرسمي والمستودع والتوثيق وسياسة الخصوصية.",
    "metaDescription": "مراجعة memU: ذاكرة لوكلاء البرمجة محلياً أو سحابياً. تقول سياسة الخصوصية إن محتوى السحابة غير مشفّر أثناء التخزين. الإعداد والقياس عن بُعد والحدود.",
    "twitterDescription": "يمنح memU وكلاء البرمجة ذاكرة مشتركة. ما الذي تخزنه سحابته دون تشفير، وما يبقى محلياً، وكيف توقف القياس عن بُعد.",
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
    "leadAnswerBlock": "**memU طبقة ذاكرة تعمل من سطر الأوامر، يقرأ فيها عدة وكلاء برمجة الذاكرة نفسها بصيغة Markdown ويكتبون فيها.** **يوصي التوثيق بسحابة MemU للإعداد الأول، لكن سياسة الخصوصية تقول إن محتوى السحابة غير مشفّر أثناء التخزين، فاختر الوضع المحلي للأعمال الحساسة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل memU محلياً؟",
        "answer": "نعم. يصف [دليل الإعداد](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md) وضعاً محلياً بقاعدة SQLite أو Postgres وخدمة تضمين خاصة بك، مع Ollama مثالاً.",
        "bullets": [
          "يحتاج الوضع المحلي إلى نموذج تضمين مثل nomic-embed-text عبر Ollama.",
          "يضيف الإعداد مهمة مجدولة ويعدّل ملف تعليمات الوكيل.",
          "القياس عن بُعد في العميل مفعّل افتراضياً."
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
        "label": "ميزات أكدتها المصادر",
        "anchor": "key-features"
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
        "label": "الحدود وما لم نتحقق منه",
        "anchor": "limits"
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
          "السحابة: لا تشفير أثناء التخزين بحسب سياسة الخصوصية.",
          "المحلي: SQLite على جهازك أو خادم Postgres خاص بك.",
          "الوكلاء: Codex وClaude Code وCursor وOpenClaw وHermes Agent وWorkBuddy وpi.",
          "الإصدار: memu-cli 0.10.0 على PyPI، وآخر تعديل في الشيفرة 21 ديسمبر 2026.",
          "الترخيص: Apache 2.0، ويتطلب Python 3.11 أو أحدث."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المذكورة أدناه التي قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة memU ولم يختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت memU",
        "content": "**قرّر مكان الذاكرة قبل لصق رسالة التثبيت.**",
        "items": [
          "ما لا يظهره البدء السريع: يوصي [دليل البدء](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md) بالسحابة، بينما تقول [سياسة الخصوصية](https://memu.so/privacy) إن المحتوى ومفاتيح API غير مشفرة أثناء التخزين.",
          "حد معروف: بحسب README لا تستطيع إضافة Codex في VS Code على Linux الحفظ، ووضعا المحادثة في ChatGPT وClaude غير مدعومين.",
          "انتبه: يعدّل الإعداد ملفات مثل CLAUDE.md أو AGENTS.md، ويرسل [شيفرة العميل](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py) أحداث استخدام ما لم تضبط MEMU_TELEMETRY=0.",
          "البدائل: [Letta](/ar/power-local-llm/letta-review) أو [Cognee](/ar/power-local-llm/cognee-review) أو [Memanto](/ar/power-local-llm/memanto-review) بحسب طريقة بناء الذاكرة أو استضافتها.",
          "ما تضيفه هذه الصفحة: معلومات التخزين والتشفير والقياس عن بُعد من ثلاث وثائق في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة memU ولم يختبرها."
      },
      "overview": {
        "id": "what-is-memu",
        "title": "ما هو memU؟",
        "content": [
          "**يتصل memU بوكيل سطح مكتب أو وكيل برمجة ويحتفظ بما تعلّمه بين الجلسات.** تقسّم مهمة مجدولة سجلات الجلسات الجديدة إلى أعمال صغيرة، ويقرر الوكيل نفسه ما يستحق الحفظ، ثم يخزن memU ملفات Markdown ويفهرسها. وبحسب ملف README لا تستدعي خدمة الذاكرة أي نموذج محادثة.",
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
            "التفاصيل": "memu-cli 0.10.0 على PyPI، ويعرض GitHub أيضاً 3.0.0-beta.0 بتاريخ 9 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "21 ديسمبر 2026 (إيداع في الشيفرة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "لدى memu.pro أيضاً صفحة خصوصية أقدم باسم شركة مختلف. تعتمد هذه المراجعة على السياسة الأحدث في memu.so التي تنص على أنها تشمل memu.pro."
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
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتحقق منه",
        "items": [
          "**لا اختبارات.** لم نقس جودة الاسترجاع ولا توفير الرموز.",
          "**دون اتصال.** لم نرصد حركة الشبكة في الوضع المحلي.",
          "**مهام في الخلفية.** تشغّل المهمة المجدولة وكيلك وقد تستهلك حصة النموذج.",
          "**أرقام الإصدارات.** يعرض PyPI وGitHub أحدث إصدارين مختلفين، فتحقق مما تثبّته."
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
        "note": "قارن الترخيص والاستضافة وتدفق البيانات في صفحة كل مشروع؛ لم يُختبر أي منها مقابل memU."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل memU مدفوع؟",
            "a": "يصف README العرض السحابي بأنه مجاني وغير محدود، والشيفرة برخصة Apache 2.0. وقد يتقاضى مزوّد التضمين أو النموذج رسوماً."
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
          "[قائمة الإصدارات](https://github.com/NevaMind-AI/memU/releases)"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "memU 记忆工具：隐私政策称云端静态数据未加密",
    "seoTitle": "memU 记忆工具：隐私政策称云端静态数据未加密",
    "intro": "memU 是 [NevaMind-AI](https://memu.pro) 推出的 Apache 2.0 记忆工具，让 Claude Code、Codex、Cursor 等编程代理共享一份可读的记忆，可存放在本机或 MemU Cloud。本评测依据官网、代码仓库、文档和隐私政策撰写。",
    "metaDescription": "memU 评测：面向编程代理的记忆工具，可选本地或云端。隐私政策称云端内容静态存储时未加密。本文梳理安装方式、默认开启的遥测、数据流向与使用限制。",
    "twitterDescription": "memU 让编程代理共享记忆。云端哪些内容未加密、哪些留在本地、如何关闭遥测，本文一一说明。",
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
    "leadAnswerBlock": "**memU 是一个命令行记忆层，多个编程代理可读写同一份 Markdown 记忆。** **官方文档建议首次安装使用 MemU Cloud，但隐私政策写明云端内容在静态存储时未加密，处理敏感工作应选本地模式。**",
    "quickAnswerTop": {
      "zh": {
        "question": "memU 能在本地运行吗？",
        "answer": "可以。[配置指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)描述了本地模式：使用 SQLite 或 Postgres 数据库和你自己的嵌入服务，并以 Ollama 为示例。",
        "bullets": [
          "本地模式需要嵌入模型，例如 Ollama 中的 nomic-embed-text。",
          "安装会添加定时任务，并修改代理的指令文件。",
          "客户端遥测默认开启。"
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
        "label": "资料中确认的功能",
        "anchor": "key-features"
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
        "label": "局限与未能核实的内容",
        "anchor": "limits"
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
          "云端：据隐私政策，静态存储未加密。",
          "本地：本机 SQLite 或自己的 Postgres 服务器。",
          "支持：Codex、Claude Code、Cursor、OpenClaw、Hermes Agent、WorkBuddy、pi。",
          "版本：PyPI 上为 memu-cli 0.10.0；最近代码更新 2026年12月21日。",
          "许可证：Apache 2.0；需要 Python 3.11 或更高版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据文末列出的资料，查阅日期为2026年12月25日。PromptQuorum 没有安装或测试过 memU。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 memU 之前",
        "content": "**在粘贴安装指令之前，先决定记忆存在哪里。**",
        "items": [
          "快速上手没有告诉你的：[入门指南](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)推荐先用云端，而[隐私政策](https://memu.so/privacy)写明云端内容和 API 密钥静态存储未加密。",
          "已知限制：README 显示 Linux 上的 VS Code 版 Codex 无法写入记忆，ChatGPT 与 Claude 的聊天模式不受支持。",
          "请注意：安装会改写 CLAUDE.md、AGENTS.md 等文件；除非设置 MEMU_TELEMETRY=0，[客户端代码](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)会上报使用事件。",
          "替代方案：按记忆的构建与部署方式，可考虑 [Letta](/zh/power-local-llm/letta-review)、[Cognee](/zh/power-local-llm/cognee-review) 或 [Memanto](/zh/power-local-llm/memanto-review)。",
          "本页补充的内容：把分散在三份文档里的存储、加密与遥测信息汇总到一处。"
        ],
        "note": "查阅于2026年12月25日。PromptQuorum 没有安装或测试过 memU。"
      },
      "overview": {
        "id": "what-is-memu",
        "title": "memU 是什么？",
        "content": [
          "**memU 接入桌面或编程代理，把学到的内容保留到下一次会话。** 定时任务把新的会话日志切成小任务，由代理自己判断保存什么，memU 负责存储和建立嵌入索引。README 称其记忆服务本身不调用任何对话模型。",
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
            "说明": "PyPI 上为 memu-cli 0.10.0；GitHub 另列有 2026年12月9日 的 3.0.0-beta.0"
          },
          {
            "项目": "最近更新",
            "说明": "2026年12月21日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "说明": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro 还有一个署名另一家公司的旧版隐私页面。本文采用 memu.so 上较新的政策，其中写明同样适用于 memu.pro。"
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
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**未做测试。** 本文未测量检索质量和节省的 token。",
          "**离线情况。** 未抓取本地模式下的网络流量。",
          "**后台任务。** 定时任务会运行你的代理，可能消耗模型额度。",
          "**版本号。** PyPI 与 GitHub 显示的最新版本不同，安装前请确认。"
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
        "note": "请在各项目页面比较许可证、部署方式与数据流向；本文未将它们与 memU 做实测对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "memU 收费吗？",
            "a": "README 称云端查看免费且不限量，代码采用 Apache 2.0。你自选的嵌入或模型服务商可能收费。"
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
          "[版本发布列表](https://github.com/NevaMind-AI/memU/releases)"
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "memU: 방침상 클라우드는 저장 시 암호화하지 않음",
    "seoTitle": "memU: 방침상 클라우드는 저장 시 암호화하지 않음",
    "intro": "memU는 [NevaMind-AI](https://memu.pro)의 Apache 2.0 라이선스 메모리 도구입니다. Claude Code, Codex, Cursor 같은 코딩 에이전트가 읽을 수 있는 공유 메모리를 쓰게 해 줍니다. 저장 위치는 내 컴퓨터 또는 MemU Cloud입니다. 공식 사이트, 저장소, 문서, 개인정보처리방침을 바탕으로 정리했습니다.",
    "metaDescription": "memU 리뷰: 코딩 에이전트용 메모리로 로컬과 클라우드를 선택합니다. 방침에 따르면 클라우드 내용은 저장 시 암호화되지 않습니다. 설치와 텔레메트리, 한계를 정리합니다.",
    "twitterDescription": "memU는 코딩 에이전트에 공유 메모리를 제공합니다. 클라우드에서 암호화되지 않는 것과 텔레메트리 끄는 법을 정리했습니다.",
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
    "leadAnswerBlock": "**memU는 여러 코딩 에이전트가 같은 Markdown 메모리를 읽고 쓰는 명령줄 메모리 계층입니다.** **문서는 첫 설정에 MemU Cloud를 권하지만, 개인정보처리방침에는 클라우드 내용이 저장 시 암호화되지 않는다고 적혀 있습니다. 민감한 작업에는 로컬 모드를 선택하는 편이 낫습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "memU는 로컬에서 실행됩니까?",
        "answer": "그렇습니다. [설정 안내서](https://github.com/NevaMind-AI/memU/blob/main/docs/site/reference/configuration.md)에는 SQLite 또는 Postgres 데이터베이스와 직접 고른 임베딩 서비스를 쓰는 로컬 모드가 있으며 Ollama를 예로 듭니다.",
        "bullets": [
          "로컬 모드에는 임베딩 모델이 필요합니다. 예를 들면 Ollama의 nomic-embed-text입니다.",
          "설치하면 예약 작업이 추가되고 에이전트의 지시 파일이 수정됩니다.",
          "클라이언트 텔레메트리는 기본으로 켜져 있습니다."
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
        "label": "자료로 확인한 기능",
        "anchor": "key-features"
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
        "label": "한계와 확인하지 못한 내용",
        "anchor": "limits"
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
          "클라우드: 방침상 저장 시 암호화하지 않습니다.",
          "로컬: 내 컴퓨터의 SQLite 또는 자체 Postgres 서버.",
          "지원: Codex, Claude Code, Cursor, OpenClaw, Hermes Agent, WorkBuddy, pi.",
          "버전: PyPI의 memu-cli 0.10.0, 최근 코드 변경 2026년 12월 21일.",
          "라이선스: Apache 2.0, Python 3.11 이상."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 아래 출처를 바탕으로 합니다. PromptQuorum은 memU 도구를 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "memU 설치 전에 확인할 것",
        "content": "**설치 메시지를 붙여 넣기 전에 메모리를 어디에 둘지 정하십시오.**",
        "items": [
          "빠른 시작에서 보이지 않는 점: [시작 안내서](https://github.com/NevaMind-AI/memU/blob/main/docs/site/guide/getting-started.md)는 클라우드를 먼저 권하지만, [개인정보처리방침](https://memu.so/privacy)은 내용과 API 키가 저장 시 암호화되지 않는다고 밝힙니다.",
          "알려진 한계: README에 따르면 Linux의 VS Code용 Codex 확장은 저장이 되지 않고, ChatGPT와 Claude의 채팅 모드는 지원하지 않습니다.",
          "주의할 점: 설치 과정에서 CLAUDE.md나 AGENTS.md가 수정되며, MEMU_TELEMETRY=0을 지정하지 않으면 [클라이언트 코드](https://github.com/NevaMind-AI/memU/blob/main/src/memu/events.py)가 사용 이벤트를 보냅니다.",
          "대안: 메모리를 만들고 운영하는 방식에 따라 [Letta](/ko/power-local-llm/letta-review), [Cognee](/ko/power-local-llm/cognee-review), [Memanto](/ko/power-local-llm/memanto-review)가 있습니다.",
          "이 페이지가 더하는 것: 세 문서에 흩어진 저장, 암호화, 텔레메트리 정보를 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 memU 도구를 설치하거나 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-memu",
        "title": "memU, 어떤 도구입니까?",
        "content": [
          "**memU는 데스크톱 또는 코딩 에이전트에 연결해 배운 내용을 다음 세션까지 보관합니다.** 예약 작업이 새 세션 로그를 작은 작업으로 나누고, 무엇을 남길지는 에이전트가 직접 판단하며, memU가 Markdown을 저장하고 임베딩합니다. README에 따르면 메모리 서비스는 채팅 모델을 호출하지 않습니다.",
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
            "내용": "PyPI는 memu-cli 0.10.0, GitHub에는 2026년 12월 9일의 3.0.0-beta.0도 있습니다"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 21일 (코드 커밋)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[memu.so/privacy](https://memu.so/privacy)"
          }
        ],
        "note": "memu.pro에는 다른 회사명의 이전 개인정보 페이지도 있습니다. 이 글은 memu.pro에도 적용된다고 명시한 memu.so의 최신 방침을 따랐습니다."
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
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 내용",
        "items": [
          "**시험하지 않음.** 검색 품질과 토큰 절감은 측정하지 않았습니다.",
          "**오프라인.** 로컬 모드의 네트워크 통신은 수집하지 않았습니다.",
          "**백그라운드 작업.** 예약 작업이 에이전트를 실행해 모델 사용량이 늘 수 있습니다.",
          "**버전 표기.** PyPI와 GitHub의 최신 버전이 달라 설치 전에 확인해야 합니다."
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
        "note": "라이선스, 운영 방식, 데이터 흐름은 각 프로젝트 페이지에서 비교하십시오. memU와 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "memU는 유료입니까?",
            "a": "README는 클라우드 보기를 무료, 무제한이라고 설명하며 코드는 Apache 2.0입니다. 임베딩이나 모델 제공업체는 요금을 받을 수 있습니다."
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
          "[릴리스 목록](https://github.com/NevaMind-AI/memU/releases)"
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
  },
}
