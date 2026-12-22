// Smart Second Brain Review: free MIT Obsidian plugin with search, a topic graph and an agent that runs on local or cloud providers
// Slug: smart-second-brain-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE, manifest.json, releases 2.7.1-2.8.0 and the 2.8.1 betas, API), smartsecondbrain.dev (installation, providers, privacy model, trusted providers, FAQ) and the Obsidian community plugin list. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest commit 2026-12-16, release 2.8.0 on 2026-12-08). HQ flag unset (two individual authors, no company or country named).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smart-second-brain-review-hero-en.webp",
    "title": "Smart Second Brain Review: Free Obsidian Plugin With Search, Topic Graph and a Local or Cloud AI Agent",
    "seoTitle": "Smart Second Brain Review: Obsidian Plugin, MIT, Local or Cloud",
    "intro": "Smart Second Brain is a free, MIT-licensed Obsidian plugin that adds meaning-based search, a graph that groups notes into topics, and an AI agent that reads and edits your notes. It runs on Obsidian for desktop and mobile and can use local providers such as Ollama or cloud providers. This review covers providers, privacy filters and limits.",
    "metaDescription": "Smart Second Brain is a free MIT-licensed Obsidian plugin with search, a topic graph and an agent that works with Ollama, LM Studio or cloud models, on desktop and mobile. Sources checked.",
    "twitterDescription": "Smart Second Brain review: free Obsidian plugin for note search, a topic graph and a chat agent with local or cloud models. Sources checked, not hands-on tested.",
    "audience": "Obsidian users who want to search and chat with their vault, who want to keep notes on their own machine when possible, and who want to know what each setup sends out.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smart second brain review",
    "targetKeywords": [
      "smart second brain review",
      "smart second brain obsidian",
      "obsidian ai plugin ollama",
      "chat with obsidian vault locally",
      "obsidian knowledge graph plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Smart Second Brain is a free Obsidian plugin that adds search, a topic graph and an AI agent for your notes, on desktop and mobile.** It is MIT-licensed, and the agent runs on a provider you choose, local or cloud. This review is based on the repository, the project's documentation and the release notes, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Smart Second Brain send my notes to the cloud?",
        "answer": "Only if you connect a cloud provider and the notes are not marked private, according to the project's privacy page, which also says that search and the graph run on your machine and that a local provider such as Ollama sends nothing out.",
        "bullets": [
          "MIT licence and free; the AI provider you connect may charge for its own use.",
          "Runs on Obsidian for Windows, macOS, Linux, iOS and Android.",
          "Latest stable release read: 2.8.0, published on 8 December 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Smart Second Brain",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-smart-second-brain"
      },
      {
        "label": "Providers and Modes",
        "anchor": "providers-and-modes"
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
            "text": "Smart Second Brain is a free, MIT-licensed Obsidian plugin for searching, grouping and chatting with your notes."
          },
          {
            "type": "plain-terms",
            "text": "You install it from Obsidian's community plugins. Search and the graph work at once, and the agent starts working after you add an AI provider, which can be a local one on your own computer."
          }
        ],
        "items": [
          "Licence: MIT; copyright held by the authors Leo310 and nicobrauchtgit, according to the LICENSE file.",
          "Search and the graph need no AI provider; meaning-based search needs an embedding model.",
          "Local providers: Ollama, oMLX and LM Studio; cloud providers include OpenAI, Anthropic and Gemini.",
          "Edits proposed by the agent wait in a review queue until you accept them.",
          "Latest stable release read: 2.8.0, published on 8 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Smart Second Brain",
        "content": [
          "**Install Smart Second Brain from Obsidian's community plugins and enable it.** The release assets are the plugin files (main.js, manifest.json, styles.css); beta builds can be installed through BRAT, and there is no separate installer."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "Item": "Install in Obsidian",
            "Link": "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "Item": "Releases",
            "Link": "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "Item": "Privacy model",
            "Link": "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        "note": "The manifest does not restrict the plugin to desktop. The installation guide says it runs on Obsidian 1.11.4 or newer on desktop and mobile, and that indexing a large vault is noticeably slower on a phone or tablet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Smart Second Brain"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Smart Second Brain": "2.8.0"
          },
          {
            "Attribute": "Released",
            "Smart Second Brain": "8 December 2026"
          },
          {
            "Attribute": "Last commit on main",
            "Smart Second Brain": "16 December 2026"
          },
          {
            "Attribute": "Licence",
            "Smart Second Brain": "MIT"
          },
          {
            "Attribute": "Platform",
            "Smart Second Brain": "Obsidian on Windows, macOS, Linux, iOS, Android"
          },
          {
            "Attribute": "Price",
            "Smart Second Brain": "Free"
          },
          {
            "Attribute": "Pre-release",
            "Smart Second Brain": "2.8.1 betas via BRAT"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smart-second-brain",
        "title": "What Smart Second Brain Does",
        "content": [
          "**Smart Second Brain combines search, a topic graph and an agent inside Obsidian.** Search mixes keyword matching with meaning, and the graph groups notes into topics from links, tags and text.",
          "The agent can read and write notes, draw charts and dashboards from them as widgets, and use skills, memory and MCP servers. The latest commit lets the model pass an objective to the Keenable web search.",
          "The interface follows Obsidian's language setting in eleven languages; the FAQ says the translations are machine-written so far."
        ]
      },
      "details": {
        "id": "providers-and-modes",
        "title": "Providers and Modes",
        "content": [
          "**Smart Second Brain brings no model of its own; you add a provider, and several can be configured and switched per chat.** The providers page lists local and cloud options and says most services that speak the OpenAI API can be added."
        ],
        "columns": [
          "Part",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Part": "Search",
            "What the project says": "Keyword search works at once; meaning-based search needs an embedding model",
            "Limit": "Large vaults index slowly on phones"
          },
          {
            "Part": "Smart Graph",
            "What the project says": "Groups notes into topics with no provider needed",
            "Limit": "Quality depends on your vault"
          },
          {
            "Part": "Agent",
            "What the project says": "Needs a chat provider; edits are staged for approval",
            "Limit": "Quality depends on the model"
          },
          {
            "Part": "Providers",
            "What the project says": "Local: Ollama, oMLX, LM Studio; cloud: OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            "Limit": "Cloud ones default to untrusted"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, search and the graph run entirely on your machine, and only the agent can send note content out, and only to a cloud provider you configured.** PromptQuorum read the privacy pages and did not inspect network traffic."
        ],
        "items": [
          "Each note or folder can be private; the plugin blocks private notes from untrusted providers, and a vault can default to private or to public.",
          "Local providers default to trusted and cloud providers to untrusted; a custom endpoint is untrusted until you mark it trusted.",
          "The README says there is no telemetry; the only other request is a daily update check against GitHub that sends no vault data.",
          "Note filenames count as content, so the docs advise marking whole folders private instead of single files.",
          "Authors are two individuals named in the LICENSE file; no company or country is stated on the pages read."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Smart Second Brain vs. Alternatives",
        "content": [
          "These Obsidian plugins are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Smart Second Brain",
            "Pick it when": "You want search, a topic graph and an agent that works with local models, on desktop and mobile",
            "Price": "Free"
          },
          {
            "Tool": "[Copilot for Obsidian](/power-local-llm/copilot-for-obsidian-review)",
            "Pick it when": "You want a chat plugin that connects to local models",
            "Price": "Free"
          },
          {
            "Tool": "[Smart Connections](/power-local-llm/smart-connections-review)",
            "Pick it when": "You want semantic search and related notes",
            "Price": "Free"
          },
          {
            "Tool": "[Note Companion](/power-local-llm/note-companion-review)",
            "Pick it when": "You want organizing and transcription through a cloud plan or your own server",
            "Price": "Paid cloud plan; self-hosting free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Smart Second Brain free?",
            "a": "The plugin is MIT-licensed and free. A cloud AI provider that you connect may bill you separately, while local providers such as Ollama use your own hardware."
          },
          {
            "q": "Does it work without an AI provider?",
            "a": "Search and the Smart Graph work with no provider, according to the README. The agent needs a chat provider, and meaning-based search needs an embedding model."
          },
          {
            "q": "Does it work on Obsidian mobile?",
            "a": "Yes. The manifest does not mark it desktop-only, and the installation guide describes search, the graph and agents on both. Indexing a large vault is slower on a phone."
          },
          {
            "q": "Which local models does it use?",
            "a": "Ollama, oMLX and LM Studio are the local providers listed. The FAQ suggests pairing a capable Ollama chat model with a strong embedding model such as qwen3-embedding:0.6b."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Smart Second Brain suits Obsidian users who want search, a topic graph and a note-aware agent for free, with local providers as an option.",
          "The reservations: the agent's quality depends on the model you connect, the translations are machine-written, a phone indexes large vaults slowly, and the authors' location is not stated."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, licence and manifest.",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — versions 2.7.1 to 2.8.0 and the 2.8.1 betas.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — plugin listing.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — local and cloud providers.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — what leaves your machine.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — limits and languages."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Knowledge Retrieval Compared](/power-local-llm/local-llm-knowledge-retrieval-compared) — notes and document tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smart-second-brain-review-hero-de.webp",
    "title": "Smart Second Brain Test: Kostenloses Obsidian-Plugin mit Suche, Themengraph und lokalem oder Cloud-KI-Agenten",
    "seoTitle": "Smart Second Brain Test: Obsidian-Plugin, MIT, lokal oder Cloud",
    "intro": "Smart Second Brain ist ein kostenloses Obsidian-Plugin unter MIT-Lizenz, das eine Suche nach Bedeutung, einen Graphen mit Themengruppen und einen KI-Agenten ergänzt, der Ihre Notizen liest und bearbeitet. Es läuft in Obsidian für Desktop und Mobilgeräte und kann lokale Anbieter wie Ollama oder Cloud-Anbieter nutzen. Der Test behandelt Anbieter, Datenschutzfilter und Grenzen.",
    "metaDescription": "Smart Second Brain ist ein kostenloses Obsidian-Plugin unter MIT-Lizenz mit Suche, Themengraph und einem Agenten für Ollama, LM Studio oder Cloud-Modelle, auf Desktop und Mobilgerät. Quellen geprüft.",
    "twitterDescription": "Smart Second Brain im Test: kostenloses Obsidian-Plugin für Notizsuche, Themengraph und einen Chat-Agenten mit lokalen oder Cloud-Modellen. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Obsidian-Nutzer, die ihren Vault durchsuchen und mit ihm chatten möchten, Notizen nach Möglichkeit auf dem eigenen Rechner behalten wollen und wissen möchten, was jede Einrichtung nach außen sendet.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smart second brain review",
    "targetKeywords": [
      "smart second brain test",
      "smart second brain obsidian",
      "obsidian ki plugin ollama",
      "lokal mit obsidian vault chatten",
      "obsidian wissensgraph plugin"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Smart Second Brain ist ein kostenloses Obsidian-Plugin, das Suche, einen Themengraphen und einen KI-Agenten für Ihre Notizen ergänzt, auf Desktop und Mobilgerät.** Es steht unter MIT-Lizenz, und der Agent läuft auf einem Anbieter Ihrer Wahl, lokal oder in der Cloud. Der Test beruht auf Repository, Dokumentation des Projekts und Release-Notes, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Smart Second Brain meine Notizen in die Cloud?",
        "answer": "Laut Datenschutzseite des Projekts nur, wenn Sie einen Cloud-Anbieter verbinden und die Notizen nicht als privat markiert sind. Dieselbe Seite sagt, dass Suche und Graph auf Ihrem Rechner laufen und ein lokaler Anbieter wie Ollama nichts nach außen sendet.",
        "bullets": [
          "MIT-Lizenz und kostenlos; der verbundene KI-Anbieter kann seine eigene Nutzung berechnen.",
          "Läuft in Obsidian unter Windows, macOS, Linux, iOS und Android.",
          "Gelesene aktuelle stabile Version: 2.8.0, veröffentlicht am 8. Dezember 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Smart Second Brain holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-smart-second-brain"
      },
      {
        "label": "Anbieter und Modi",
        "anchor": "providers-and-modes"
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
            "text": "Smart Second Brain ist ein kostenloses Obsidian-Plugin unter MIT-Lizenz zum Suchen, Gruppieren und Chatten mit Ihren Notizen."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren es über die Community-Plugins von Obsidian. Suche und Graph funktionieren sofort, und der Agent arbeitet, sobald Sie einen KI-Anbieter hinzufügen, der auch lokal auf Ihrem Computer laufen kann."
          }
        ],
        "items": [
          "Lizenz: MIT; das Urheberrecht liegt laut LICENSE-Datei bei den Autoren Leo310 und nicobrauchtgit.",
          "Suche und Graph brauchen keinen KI-Anbieter; die Suche nach Bedeutung braucht ein Embedding-Modell.",
          "Lokale Anbieter: Ollama, oMLX und LM Studio; Cloud-Anbieter sind unter anderem OpenAI, Anthropic und Gemini.",
          "Vom Agenten vorgeschlagene Änderungen warten in einer Prüfwarteschlange, bis Sie sie annehmen.",
          "Gelesene aktuelle stabile Version: 2.8.0, veröffentlicht am 8. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Smart Second Brain bekommen",
        "content": [
          "**Installieren Sie Smart Second Brain über die Community-Plugins von Obsidian und aktivieren Sie es.** Die Release-Dateien sind die Plugin-Dateien (main.js, manifest.json, styles.css); Beta-Builds lassen sich über BRAT installieren, einen separaten Installer gibt es nicht."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "Angebot": "In Obsidian installieren",
            "Link": "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "Angebot": "Datenschutzmodell",
            "Link": "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        "note": "Das Manifest beschränkt das Plugin nicht auf den Desktop. Laut Installationsanleitung läuft es mit Obsidian 1.11.4 oder neuer auf Desktop und Mobilgerät, und das Indexieren eines großen Vaults ist auf Handy oder Tablet spürbar langsamer."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Smart Second Brain"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Smart Second Brain": "2.8.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Smart Second Brain": "8. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "Smart Second Brain": "16. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Smart Second Brain": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "Smart Second Brain": "Obsidian unter Windows, macOS, Linux, iOS, Android"
          },
          {
            "Merkmal": "Preis",
            "Smart Second Brain": "Kostenlos"
          },
          {
            "Merkmal": "Vorabversion",
            "Smart Second Brain": "2.8.1-Betas über BRAT"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smart-second-brain",
        "title": "Was Smart Second Brain kann",
        "content": [
          "**Smart Second Brain verbindet Suche, Themengraph und Agent in Obsidian.** Die Suche kombiniert Stichwortabgleich mit Bedeutung, und der Graph gruppiert Notizen aus Links, Tags und Text zu Themen.",
          "Der Agent kann Notizen lesen und schreiben, daraus Diagramme und Dashboards als Widgets zeichnen und Skills, Gedächtnis und MCP-Server nutzen. Der jüngste Commit lässt das Modell der Websuche Keenable ein Ziel mitgeben.",
          "Die Oberfläche folgt der Sprache von Obsidian in elf Sprachen; laut FAQ sind die Übersetzungen bisher maschinell erstellt."
        ]
      },
      "details": {
        "id": "providers-and-modes",
        "title": "Anbieter und Modi",
        "content": [
          "**Smart Second Brain bringt kein eigenes Modell mit; Sie fügen einen Anbieter hinzu, und mehrere lassen sich einrichten und pro Chat wechseln.** Die Anbieterseite listet lokale und Cloud-Optionen und sagt, dass sich die meisten Dienste mit OpenAI-API ergänzen lassen."
        ],
        "columns": [
          "Teil",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Teil": "Suche",
            "Laut Projekt": "Stichwortsuche funktioniert sofort; die Suche nach Bedeutung braucht ein Embedding-Modell",
            "Grenze": "Große Vaults werden am Handy langsam indexiert"
          },
          {
            "Teil": "Smart Graph",
            "Laut Projekt": "Gruppiert Notizen zu Themen ohne Anbieter",
            "Grenze": "Qualität hängt von Ihrem Vault ab"
          },
          {
            "Teil": "Agent",
            "Laut Projekt": "Braucht einen Chat-Anbieter; Änderungen warten auf Freigabe",
            "Grenze": "Qualität hängt vom Modell ab"
          },
          {
            "Teil": "Anbieter",
            "Laut Projekt": "Lokal: Ollama, oMLX, LM Studio; Cloud: OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            "Grenze": "Cloud-Anbieter gelten standardmäßig als nicht vertrauenswürdig"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt laufen Suche und Graph vollständig auf Ihrem Rechner, und nur der Agent kann Notizinhalte nach außen senden, und zwar nur an einen von Ihnen eingerichteten Cloud-Anbieter.** PromptQuorum hat die Datenschutzseiten gelesen und den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Jede Notiz und jeder Ordner kann privat sein; das Plugin sperrt private Notizen für nicht vertrauenswürdige Anbieter, und ein Vault kann standardmäßig privat oder öffentlich sein.",
          "Lokale Anbieter gelten standardmäßig als vertrauenswürdig, Cloud-Anbieter als nicht vertrauenswürdig; ein eigener Endpunkt ist es nicht, bis Sie ihn als vertrauenswürdig markieren.",
          "Laut README gibt es keine Telemetrie; die einzige weitere Anfrage ist eine tägliche Update-Prüfung bei GitHub, die keine Vault-Daten sendet.",
          "Dateinamen von Notizen gelten als Inhalt, deshalb rät die Dokumentation, ganze Ordner privat zu markieren statt einzelner Dateien.",
          "Die Autoren sind zwei Einzelpersonen aus der LICENSE-Datei; auf den gelesenen Seiten sind weder Firma noch Land genannt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Smart Second Brain im Vergleich",
        "content": [
          "Diese Obsidian-Plugins stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Smart Second Brain",
            "Wählen, wenn": "Sie Suche, Themengraph und einen Agenten mit lokalen Modellen auf Desktop und Mobilgerät möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Copilot for Obsidian](/de/power-local-llm/copilot-for-obsidian-review)",
            "Wählen, wenn": "Sie ein Chat-Plugin für lokale Modelle möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Smart Connections](/de/power-local-llm/smart-connections-review)",
            "Wählen, wenn": "Sie semantische Suche und verwandte Notizen möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Note Companion](/de/power-local-llm/note-companion-review)",
            "Wählen, wenn": "Sie Ordnen und Transkription über Cloud-Tarif oder eigenen Server möchten",
            "Preis": "Bezahlter Cloud-Tarif; Selbsthosting kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Smart Second Brain kostenlos?",
            "a": "Das Plugin steht unter MIT-Lizenz und ist kostenlos. Ein Cloud-KI-Anbieter, den Sie verbinden, kann separat abrechnen, während lokale Anbieter wie Ollama Ihre eigene Hardware nutzen."
          },
          {
            "q": "Funktioniert es ohne KI-Anbieter?",
            "a": "Suche und Smart Graph funktionieren laut README ohne Anbieter. Der Agent braucht einen Chat-Anbieter, und die Suche nach Bedeutung braucht ein Embedding-Modell."
          },
          {
            "q": "Läuft es in Obsidian mobil?",
            "a": "Ja. Das Manifest kennzeichnet es nicht als Desktop-only, und die Installationsanleitung beschreibt Suche, Graph und Agenten auf beiden. Das Indexieren eines großen Vaults ist am Handy langsamer."
          },
          {
            "q": "Welche lokalen Modelle nutzt es?",
            "a": "Als lokale Anbieter sind Ollama, oMLX und LM Studio aufgeführt. Die FAQ empfiehlt, ein leistungsfähiges Ollama-Chatmodell mit einem starken Embedding-Modell wie qwen3-embedding:0.6b zu kombinieren."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Smart Second Brain eignet sich für Obsidian-Nutzer, die Suche, Themengraph und einen notizkundigen Agenten kostenlos wollen und lokale Anbieter als Option nutzen können.",
          "Die Vorbehalte: Die Qualität des Agenten hängt vom verbundenen Modell ab, die Übersetzungen sind maschinell, ein Handy indexiert große Vaults langsam, und der Standort der Autoren ist nicht angegeben."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, Lizenz und Manifest.",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — Versionen 2.7.1 bis 2.8.0 und die 2.8.1-Betas.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — Plugin-Eintrag.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — lokale und Cloud-Anbieter.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — was Ihren Rechner verlässt.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — Grenzen und Sprachen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI-Wissenssuche im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared) — Notiz- und Dokumentenwerkzeuge nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smart-second-brain-review-hero-es.webp",
    "title": "Reseña de Smart Second Brain: plugin gratuito de Obsidian con búsqueda, grafo de temas y agente de IA local o en la nube",
    "seoTitle": "Reseña de Smart Second Brain: plugin de Obsidian, MIT, local o nube",
    "intro": "Smart Second Brain es un plugin gratuito de Obsidian con licencia MIT que añade búsqueda por significado, un grafo que agrupa las notas por temas y un agente de IA que lee y edita tus notas. Funciona en Obsidian de escritorio y móvil y puede usar proveedores locales como Ollama o proveedores en la nube. Esta reseña cubre proveedores, filtros de privacidad y límites.",
    "metaDescription": "Smart Second Brain es un plugin gratuito de Obsidian con licencia MIT, con búsqueda, grafo de temas y un agente que funciona con Ollama, LM Studio o modelos en la nube, en escritorio y móvil. Fuentes revisadas.",
    "twitterDescription": "Reseña de Smart Second Brain: plugin gratuito de Obsidian para buscar notas, grafo de temas y agente de chat con modelos locales o en la nube. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de Obsidian que quieren buscar y conversar con su bóveda, mantener las notas en su equipo cuando sea posible y saber qué envía cada configuración.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smart second brain review",
    "targetKeywords": [
      "reseña smart second brain",
      "smart second brain obsidian",
      "plugin ia obsidian ollama",
      "chatear con bóveda de obsidian en local",
      "plugin grafo de conocimiento obsidian"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Smart Second Brain es un plugin gratuito de Obsidian que añade búsqueda, un grafo de temas y un agente de IA para tus notas, en escritorio y móvil.** Tiene licencia MIT y el agente funciona con un proveedor que eliges, local o en la nube. Esta reseña se basa en el repositorio, la documentación del proyecto y las notas de versión, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Smart Second Brain envía mis notas a la nube?",
        "answer": "Según la página de privacidad del proyecto, solo si conectas un proveedor en la nube y las notas no están marcadas como privadas. Esa misma página dice que la búsqueda y el grafo se ejecutan en tu equipo y que un proveedor local como Ollama no envía nada fuera.",
        "bullets": [
          "Licencia MIT y gratis; el proveedor de IA que conectes puede cobrar por su propio uso.",
          "Funciona en Obsidian para Windows, macOS, Linux, iOS y Android.",
          "Última versión estable leída: 2.8.0, publicada el 8 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Smart Second Brain",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-smart-second-brain"
      },
      {
        "label": "Proveedores y modos",
        "anchor": "providers-and-modes"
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
            "text": "Smart Second Brain es un plugin gratuito de Obsidian con licencia MIT para buscar, agrupar y conversar con tus notas."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas desde los plugins de la comunidad de Obsidian. La búsqueda y el grafo funcionan enseguida, y el agente empieza a trabajar cuando añades un proveedor de IA, que puede ser local en tu propio equipo."
          }
        ],
        "items": [
          "Licencia: MIT; los derechos pertenecen a los autores Leo310 y nicobrauchtgit, según el archivo LICENSE.",
          "La búsqueda y el grafo no necesitan proveedor de IA; la búsqueda por significado necesita un modelo de embeddings.",
          "Proveedores locales: Ollama, oMLX y LM Studio; entre los proveedores en la nube están OpenAI, Anthropic y Gemini.",
          "Las ediciones que propone el agente esperan en una cola de revisión hasta que las aceptes.",
          "Última versión estable leída: 2.8.0, publicada el 8 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Smart Second Brain",
        "content": [
          "**Instala Smart Second Brain desde los plugins de la comunidad de Obsidian y actívalo.** Los archivos de la versión son los del plugin (main.js, manifest.json, styles.css); las versiones beta se instalan con BRAT y no hay un instalador aparte."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "Elemento": "Instalar en Obsidian",
            "Enlace": "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "Elemento": "Modelo de privacidad",
            "Enlace": "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        "note": "El manifiesto no limita el plugin al escritorio. Según la guía de instalación, funciona con Obsidian 1.11.4 o posterior en escritorio y móvil, y indexar una bóveda grande es claramente más lento en un teléfono o tableta."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Smart Second Brain"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Smart Second Brain": "2.8.0"
          },
          {
            "Atributo": "Publicada",
            "Smart Second Brain": "8 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit en main",
            "Smart Second Brain": "16 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Smart Second Brain": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Smart Second Brain": "Obsidian en Windows, macOS, Linux, iOS, Android"
          },
          {
            "Atributo": "Precio",
            "Smart Second Brain": "Gratis"
          },
          {
            "Atributo": "Versión previa",
            "Smart Second Brain": "Betas 2.8.1 con BRAT"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smart-second-brain",
        "title": "Qué hace Smart Second Brain",
        "content": [
          "**Smart Second Brain combina búsqueda, grafo de temas y agente dentro de Obsidian.** La búsqueda mezcla coincidencia de palabras clave con significado, y el grafo agrupa las notas en temas a partir de enlaces, etiquetas y texto.",
          "El agente puede leer y escribir notas, dibujar gráficos y paneles a partir de ellas como widgets y usar habilidades, memoria y servidores MCP. El último commit permite que el modelo pase un objetivo a la búsqueda web Keenable.",
          "La interfaz sigue el idioma de Obsidian en once idiomas; las preguntas frecuentes indican que las traducciones son por ahora automáticas."
        ]
      },
      "details": {
        "id": "providers-and-modes",
        "title": "Proveedores y modos",
        "content": [
          "**Smart Second Brain no trae modelo propio; añades un proveedor, y puedes configurar varios y cambiar entre ellos en cada chat.** La página de proveedores enumera opciones locales y en la nube y dice que se pueden añadir la mayoría de los servicios que hablan la API de OpenAI."
        ],
        "columns": [
          "Parte",
          "Qué dice el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Parte": "Búsqueda",
            "Qué dice el proyecto": "La búsqueda por palabras clave funciona al instante; la búsqueda por significado necesita un modelo de embeddings",
            "Límite": "Las bóvedas grandes se indexan despacio en móvil"
          },
          {
            "Parte": "Smart Graph",
            "Qué dice el proyecto": "Agrupa las notas en temas sin necesitar proveedor",
            "Límite": "La calidad depende de tu bóveda"
          },
          {
            "Parte": "Agente",
            "Qué dice el proyecto": "Necesita un proveedor de chat; las ediciones esperan aprobación",
            "Límite": "La calidad depende del modelo"
          },
          {
            "Parte": "Proveedores",
            "Qué dice el proyecto": "Locales: Ollama, oMLX, LM Studio; nube: OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            "Límite": "Los de la nube no son de confianza por defecto"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, la búsqueda y el grafo se ejecutan por completo en tu equipo, y solo el agente puede enviar contenido de las notas al exterior, y solo a un proveedor en la nube que hayas configurado.** PromptQuorum leyó las páginas de privacidad y no inspeccionó el tráfico de red."
        ],
        "items": [
          "Cada nota o carpeta puede ser privada; el plugin bloquea las notas privadas para proveedores no de confianza, y una bóveda puede ser privada o pública por defecto.",
          "Los proveedores locales son de confianza por defecto y los de la nube no; un endpoint personalizado no lo es hasta que lo marques como de confianza.",
          "El README dice que no hay telemetría; la única otra solicitud es una comprobación diaria de actualizaciones en GitHub que no envía datos de la bóveda.",
          "Los nombres de archivo de las notas cuentan como contenido, por eso la documentación aconseja marcar carpetas enteras como privadas en lugar de archivos sueltos.",
          "Los autores son dos personas que figuran en el archivo LICENSE; las páginas leídas no indican empresa ni país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Smart Second Brain frente a alternativas",
        "content": [
          "Estos plugins de Obsidian también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Smart Second Brain",
            "Elígela si": "Quieres búsqueda, grafo de temas y un agente con modelos locales, en escritorio y móvil",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Copilot for Obsidian](/es/power-local-llm/copilot-for-obsidian-review)",
            "Elígela si": "Quieres un plugin de chat para modelos locales",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Smart Connections](/es/power-local-llm/smart-connections-review)",
            "Elígela si": "Quieres búsqueda semántica y notas relacionadas",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Note Companion](/es/power-local-llm/note-companion-review)",
            "Elígela si": "Quieres organizar y transcribir con un plan en la nube o tu propio servidor",
            "Precio": "Plan de pago en la nube; autoalojamiento gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Smart Second Brain es gratis?",
            "a": "El plugin tiene licencia MIT y es gratis. Un proveedor de IA en la nube que conectes puede cobrar aparte, mientras que los proveedores locales como Ollama usan tu propio hardware."
          },
          {
            "q": "¿Funciona sin proveedor de IA?",
            "a": "La búsqueda y el Smart Graph funcionan sin proveedor, según el README. El agente necesita un proveedor de chat y la búsqueda por significado necesita un modelo de embeddings."
          },
          {
            "q": "¿Funciona en Obsidian móvil?",
            "a": "Sí. El manifiesto no lo marca como solo de escritorio y la guía de instalación describe búsqueda, grafo y agentes en ambos. Indexar una bóveda grande es más lento en un teléfono."
          },
          {
            "q": "¿Qué modelos locales usa?",
            "a": "Los proveedores locales indicados son Ollama, oMLX y LM Studio. Las preguntas frecuentes sugieren combinar un modelo de chat capaz de Ollama con un buen modelo de embeddings como qwen3-embedding:0.6b."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Smart Second Brain encaja con usuarios de Obsidian que quieren búsqueda, grafo de temas y un agente que conoce las notas, gratis y con proveedores locales como opción.",
          "Las reservas: la calidad del agente depende del modelo que conectes, las traducciones son automáticas, un teléfono indexa despacio las bóvedas grandes y no se indica dónde están los autores."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, licencia y manifiesto.",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — versiones 2.7.1 a 2.8.0 y las betas 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — ficha del plugin.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — proveedores locales y en la nube.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — qué sale de tu equipo.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — límites e idiomas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Búsqueda de conocimiento con IA local: comparativa](/es/power-local-llm/local-llm-knowledge-retrieval-compared) — herramientas de notas y documentos lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smart-second-brain-review-hero-fr.webp",
    "title": "Test de Smart Second Brain : plugin Obsidian gratuit avec recherche, graphe de thèmes et agent d’IA local ou cloud",
    "seoTitle": "Test de Smart Second Brain : plugin Obsidian, MIT, local ou cloud",
    "intro": "Smart Second Brain est un plugin Obsidian gratuit sous licence MIT qui ajoute une recherche par le sens, un graphe regroupant les notes par thèmes et un agent d’IA qui lit et modifie vos notes. Il fonctionne dans Obsidian sur ordinateur et mobile et peut utiliser des fournisseurs locaux comme Ollama ou des fournisseurs cloud. Ce test couvre les fournisseurs, les filtres de confidentialité et les limites.",
    "metaDescription": "Smart Second Brain est un plugin Obsidian gratuit sous licence MIT avec recherche, graphe de thèmes et un agent compatible Ollama, LM Studio ou modèles cloud, sur ordinateur et mobile. Sources vérifiées.",
    "twitterDescription": "Test de Smart Second Brain : plugin Obsidian gratuit pour chercher dans les notes, graphe de thèmes et agent de chat avec modèles locaux ou cloud. Sources vérifiées, sans test pratique.",
    "audience": "Utilisateurs d’Obsidian qui veulent chercher dans leur coffre et dialoguer avec lui, garder leurs notes sur leur machine quand c’est possible et savoir ce que chaque configuration envoie.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smart second brain review",
    "targetKeywords": [
      "test smart second brain",
      "smart second brain obsidian",
      "plugin ia obsidian ollama",
      "dialoguer avec son coffre obsidian en local",
      "plugin graphe de connaissances obsidian"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Smart Second Brain est un plugin Obsidian gratuit qui ajoute recherche, graphe de thèmes et agent d’IA à vos notes, sur ordinateur et mobile.** Il est sous licence MIT, et l’agent fonctionne avec un fournisseur de votre choix, local ou cloud. Ce test s’appuie sur le dépôt, la documentation du projet et les notes de version, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Smart Second Brain envoie-t-il mes notes dans le cloud ?",
        "answer": "Selon la page de confidentialité du projet, seulement si vous connectez un fournisseur cloud et que les notes ne sont pas marquées comme privées. La même page indique que la recherche et le graphe tournent sur votre machine et qu’un fournisseur local comme Ollama n’envoie rien à l’extérieur.",
        "bullets": [
          "Licence MIT et gratuit ; le fournisseur d’IA connecté peut facturer sa propre utilisation.",
          "Fonctionne dans Obsidian sous Windows, macOS, Linux, iOS et Android.",
          "Dernière version stable lue : 2.8.0, publiée le 8 décembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Smart Second Brain",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-smart-second-brain"
      },
      {
        "label": "Fournisseurs et modes",
        "anchor": "providers-and-modes"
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
            "text": "Smart Second Brain est un plugin Obsidian gratuit sous licence MIT pour chercher, regrouper et dialoguer avec vos notes."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez depuis les plugins communautaires d’Obsidian. La recherche et le graphe fonctionnent tout de suite, et l’agent travaille dès que vous ajoutez un fournisseur d’IA, qui peut être local sur votre ordinateur."
          }
        ],
        "items": [
          "Licence : MIT ; le copyright appartient aux auteurs Leo310 et nicobrauchtgit, d’après le fichier LICENSE.",
          "La recherche et le graphe n’exigent aucun fournisseur d’IA ; la recherche par le sens exige un modèle d’embeddings.",
          "Fournisseurs locaux : Ollama, oMLX et LM Studio ; parmi les fournisseurs cloud figurent OpenAI, Anthropic et Gemini.",
          "Les modifications proposées par l’agent attendent dans une file de relecture jusqu’à ce que vous les acceptiez.",
          "Dernière version stable lue : 2.8.0, publiée le 8 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Smart Second Brain",
        "content": [
          "**Installez Smart Second Brain depuis les plugins communautaires d’Obsidian et activez-le.** Les fichiers de la version sont ceux du plugin (main.js, manifest.json, styles.css) ; les versions bêta s’installent via BRAT, et il n’existe pas d’installateur séparé."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "Élément": "Installer dans Obsidian",
            "Lien": "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "Élément": "Modèle de confidentialité",
            "Lien": "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        "note": "Le manifeste ne limite pas le plugin au bureau. Selon le guide d’installation, il fonctionne avec Obsidian 1.11.4 ou plus récent sur ordinateur et mobile, et l’indexation d’un grand coffre est nettement plus lente sur téléphone ou tablette."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Smart Second Brain"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Smart Second Brain": "2.8.0"
          },
          {
            "Critère": "Publiée le",
            "Smart Second Brain": "8 décembre 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            "Smart Second Brain": "16 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Smart Second Brain": "MIT"
          },
          {
            "Critère": "Plateforme",
            "Smart Second Brain": "Obsidian sous Windows, macOS, Linux, iOS, Android"
          },
          {
            "Critère": "Prix",
            "Smart Second Brain": "Gratuit"
          },
          {
            "Critère": "Préversion",
            "Smart Second Brain": "Bêtas 2.8.1 via BRAT"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smart-second-brain",
        "title": "Ce que fait Smart Second Brain",
        "content": [
          "**Smart Second Brain réunit recherche, graphe de thèmes et agent dans Obsidian.** La recherche combine correspondance de mots-clés et sens, et le graphe regroupe les notes en thèmes à partir des liens, des étiquettes et du texte.",
          "L’agent peut lire et écrire des notes, en tirer des graphiques et des tableaux de bord sous forme de widgets, et utiliser des compétences, une mémoire et des serveurs MCP. Le dernier commit permet au modèle de transmettre un objectif à la recherche web Keenable.",
          "L’interface suit la langue d’Obsidian dans onze langues ; la FAQ indique que les traductions sont pour l’instant automatiques."
        ]
      },
      "details": {
        "id": "providers-and-modes",
        "title": "Fournisseurs et modes",
        "content": [
          "**Smart Second Brain n’apporte pas de modèle propre ; vous ajoutez un fournisseur, et plusieurs peuvent être configurés et changés à chaque conversation.** La page des fournisseurs liste des options locales et cloud et indique que la plupart des services compatibles avec l’API OpenAI peuvent être ajoutés."
        ],
        "columns": [
          "Élément",
          "Ce que dit le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Recherche",
            "Ce que dit le projet": "La recherche par mots-clés fonctionne tout de suite ; la recherche par le sens exige un modèle d’embeddings",
            "Limite": "Les gros coffres s’indexent lentement sur mobile"
          },
          {
            "Élément": "Smart Graph",
            "Ce que dit le projet": "Regroupe les notes en thèmes sans fournisseur",
            "Limite": "La qualité dépend de votre coffre"
          },
          {
            "Élément": "Agent",
            "Ce que dit le projet": "Exige un fournisseur de chat ; les modifications attendent votre validation",
            "Limite": "La qualité dépend du modèle"
          },
          {
            "Élément": "Fournisseurs",
            "Ce que dit le projet": "Locaux : Ollama, oMLX, LM Studio ; cloud : OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            "Limite": "Les fournisseurs cloud sont non fiables par défaut"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, la recherche et le graphe tournent entièrement sur votre machine, et seul l’agent peut envoyer du contenu de notes à l’extérieur, uniquement vers un fournisseur cloud que vous avez configuré.** PromptQuorum a lu les pages de confidentialité et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Chaque note ou dossier peut être privé ; le plugin bloque les notes privées pour les fournisseurs non fiables, et un coffre peut être privé ou public par défaut.",
          "Les fournisseurs locaux sont fiables par défaut et les fournisseurs cloud non ; un point d’accès personnalisé ne l’est pas tant que vous ne le marquez pas comme fiable.",
          "Le README indique l’absence de télémétrie ; la seule autre requête est une vérification quotidienne des mises à jour auprès de GitHub, qui n’envoie aucune donnée du coffre.",
          "Les noms de fichiers comptent comme du contenu, c’est pourquoi la documentation conseille de marquer des dossiers entiers comme privés plutôt que des fichiers isolés.",
          "Les auteurs sont deux personnes citées dans le fichier LICENSE ; les pages lues ne mentionnent ni société ni pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Smart Second Brain face aux alternatives",
        "content": [
          "Ces plugins Obsidian figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Smart Second Brain",
            "À choisir si": "Vous voulez recherche, graphe de thèmes et agent avec modèles locaux, sur ordinateur et mobile",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Copilot for Obsidian](/fr/power-local-llm/copilot-for-obsidian-review)",
            "À choisir si": "Vous voulez un plugin de chat pour modèles locaux",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Smart Connections](/fr/power-local-llm/smart-connections-review)",
            "À choisir si": "Vous voulez une recherche sémantique et des notes liées",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Note Companion](/fr/power-local-llm/note-companion-review)",
            "À choisir si": "Vous voulez ranger et transcrire via une offre cloud ou votre propre serveur",
            "Prix": "Offre cloud payante ; auto-hébergement gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Smart Second Brain est-il gratuit ?",
            "a": "Le plugin est sous licence MIT et gratuit. Un fournisseur d’IA cloud que vous connectez peut facturer séparément, alors que les fournisseurs locaux comme Ollama utilisent votre propre matériel."
          },
          {
            "q": "Fonctionne-t-il sans fournisseur d’IA ?",
            "a": "La recherche et le Smart Graph fonctionnent sans fournisseur, selon le README. L’agent exige un fournisseur de chat et la recherche par le sens exige un modèle d’embeddings."
          },
          {
            "q": "Fonctionne-t-il sur Obsidian mobile ?",
            "a": "Oui. Le manifeste ne le marque pas comme réservé au bureau, et le guide d’installation décrit recherche, graphe et agents sur les deux. L’indexation d’un grand coffre est plus lente sur téléphone."
          },
          {
            "q": "Quels modèles locaux utilise-t-il ?",
            "a": "Ollama, oMLX et LM Studio sont les fournisseurs locaux listés. La FAQ suggère d’associer un modèle de chat Ollama performant à un bon modèle d’embeddings comme qwen3-embedding:0.6b."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Smart Second Brain convient aux utilisateurs d’Obsidian qui veulent recherche, graphe de thèmes et agent connaissant les notes gratuitement, avec des fournisseurs locaux en option.",
          "Les réserves : la qualité de l’agent dépend du modèle connecté, les traductions sont automatiques, un téléphone indexe lentement les gros coffres et la localisation des auteurs n’est pas indiquée."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, licence et manifeste.",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — versions 2.7.1 à 2.8.0 et bêtas 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — fiche du plugin.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — fournisseurs locaux et cloud.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — ce qui quitte votre machine.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — limites et langues."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Recherche de connaissances en IA locale : comparatif](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) — outils de notes et de documents côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — davantage d’outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smart-second-brain-review-hero-ja.webp",
    "title": "Smart Second Brain レビュー：検索・トピックグラフ・ローカルまたはクラウドの AI エージェントを備えた無料 Obsidian プラグイン",
    "seoTitle": "Smart Second Brain レビュー：Obsidian、MIT、ローカル/クラウド",
    "intro": "Smart Second Brain は MIT ライセンスの無料 Obsidian プラグインで、意味に基づく検索、ノートをトピックにまとめるグラフ、ノートを読み書きする AI エージェントを追加します。デスクトップとモバイルの Obsidian で動作し、Ollama などのローカル事業者もクラウド事業者も使えます。このレビューでは接続先、プライバシーフィルター、制限を扱います。",
    "metaDescription": "Smart Second Brain は、検索・トピックグラフ・エージェントを備えた MIT ライセンスの無料 Obsidian プラグインです。Ollama、LM Studio、クラウドモデルに対応し、デスクトップとモバイルで動きます。出典確認済みです。",
    "twitterDescription": "Smart Second Brain レビュー：ノート検索、トピックグラフ、ローカルまたはクラウドモデルのチャットエージェントを備えた無料 Obsidian プラグイン。出典確認済み、実機での検証は行っていません。",
    "audience": "Vault を検索したり Vault とチャットしたりしたい Obsidian ユーザーで、できるだけノートを自分のマシンに置いておきたく、各構成で何が外部に送られるかを知りたい方向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smart second brain review",
    "targetKeywords": [
      "smart second brain レビュー",
      "smart second brain obsidian",
      "obsidian ai プラグイン ollama",
      "obsidian vault ローカル チャット",
      "obsidian ナレッジグラフ プラグイン"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Smart Second Brain は、ノートに検索、トピックグラフ、AI エージェントを加える無料の Obsidian プラグインで、デスクトップとモバイルで使えます。** MIT ライセンスで、エージェントは選んだローカルまたはクラウドの事業者を使って動作します。このレビューはリポジトリ、プロジェクトのドキュメント、リリースノートに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Smart Second Brain はノートをクラウドに送りますか？",
        "answer": "プロジェクトのプライバシーページによると、クラウドの事業者を接続し、かつノートが非公開に設定されていない場合に限られます。同ページによると、検索とグラフは自分のマシンで動作し、Ollama などのローカル事業者を使えば外部には何も送られません。",
        "bullets": [
          "MIT ライセンスで無料です。接続する AI 事業者は自社の利用分を課金する場合があります。",
          "Windows・macOS・Linux・iOS・Android の Obsidian で動作します。",
          "確認した最新の安定版：2.8.0（2026年12月8日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Smart Second Brainの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-smart-second-brain"
      },
      {
        "label": "接続先とモード",
        "anchor": "providers-and-modes"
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
            "text": "Smart Second Brain は、ノートの検索・グループ化・チャットができる MIT ライセンスの無料 Obsidian プラグインです。"
          },
          {
            "type": "plain-terms",
            "text": "Obsidian のコミュニティプラグインからインストールします。検索とグラフはすぐ使え、エージェントは AI 事業者を追加すると動作します。事業者は自分のコンピューター上のローカルなものでも構いません。"
          }
        ],
        "items": [
          "ライセンス：MIT。LICENSE ファイルによると、著作権は作者の Leo310 と nicobrauchtgit が保有しています。",
          "検索とグラフに AI 事業者は不要です。意味に基づく検索には埋め込みモデルが必要です。",
          "ローカルの接続先は Ollama、oMLX、LM Studio。クラウドには OpenAI、Anthropic、Gemini などがあります。",
          "エージェントが提案した編集は、承認するまでレビューキューで待機します。",
          "確認した最新の安定版：2.8.0（2026年12月8日公開）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Smart Second Brain の入手",
        "content": [
          "**Smart Second Brain は Obsidian のコミュニティプラグインからインストールして有効化します。** リリースのファイルはプラグイン本体（main.js、manifest.json、styles.css）です。ベータ版は BRAT 経由でインストールでき、別途インストーラーはありません。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "項目": "Obsidian にインストール",
            "リンク": "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "項目": "リリース",
            "リンク": "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "項目": "プライバシーモデル",
            "リンク": "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        "note": "マニフェストはプラグインをデスクトップに限定していません。インストールガイドによると、Obsidian 1.11.4 以降のデスクトップとモバイルで動作し、大きな Vault のインデックス作成はスマートフォンやタブレットでは目に見えて遅くなります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Smart Second Brain"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Smart Second Brain": "2.8.0"
          },
          {
            "項目": "公開日",
            "Smart Second Brain": "2026年12月8日"
          },
          {
            "項目": "main の最終コミット",
            "Smart Second Brain": "2026年12月16日"
          },
          {
            "項目": "ライセンス",
            "Smart Second Brain": "MIT"
          },
          {
            "項目": "対応環境",
            "Smart Second Brain": "Windows・macOS・Linux・iOS・Android の Obsidian"
          },
          {
            "項目": "料金",
            "Smart Second Brain": "無料"
          },
          {
            "項目": "プレリリース",
            "Smart Second Brain": "BRAT 経由の 2.8.1 ベータ版"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smart-second-brain",
        "title": "Smart Second Brain のできること",
        "content": [
          "**Smart Second Brain は、Obsidian の中で検索、トピックグラフ、エージェントを組み合わせます。** 検索はキーワード一致と意味を組み合わせ、グラフはリンク・タグ・本文からノートをトピックにまとめます。",
          "エージェントはノートを読み書きし、そこからウィジェットとしてグラフやダッシュボードを描き、スキル、メモリ、MCP サーバーを使えます。最新のコミットでは、モデルが Keenable の Web 検索に目的を渡せるようになりました。",
          "インターフェースは Obsidian の言語設定に従い、11 言語に対応します。FAQ によると、翻訳は今のところ機械翻訳です。"
        ]
      },
      "details": {
        "id": "providers-and-modes",
        "title": "接続先とモード",
        "content": [
          "**Smart Second Brain 自体はモデルを持たず、事業者を追加して使います。複数を設定して、チャットごとに切り替えられます。** 接続先ページにはローカルとクラウドの選択肢が並び、OpenAI API 互換のサービスの多くを追加できると書かれています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制限"
        ],
        "rows": [
          {
            "項目": "検索",
            "プロジェクトの説明": "キーワード検索はすぐ使え、意味に基づく検索には埋め込みモデルが必要",
            "制限": "大きな Vault はスマートフォンでインデックス作成が遅い"
          },
          {
            "項目": "Smart Graph",
            "プロジェクトの説明": "事業者なしでノートをトピックにまとめる",
            "制限": "品質は Vault の内容次第"
          },
          {
            "項目": "エージェント",
            "プロジェクトの説明": "チャット用の事業者が必要。編集は承認待ちになる",
            "制限": "品質はモデル次第"
          },
          {
            "項目": "接続先",
            "プロジェクトの説明": "ローカル：Ollama・oMLX・LM Studio、クラウド：OpenAI・Anthropic・Gemini・Mistral・OpenRouter",
            "制限": "クラウドは既定で信頼しない扱い"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトによると、検索とグラフは完全に自分のマシン上で動作し、ノートの内容を外部へ送れるのはエージェントだけで、しかも設定したクラウド事業者に対してのみです。** PromptQuorum はプライバシーのページを読みましたが、ネットワーク通信の検査は行っていません。"
        ],
        "items": [
          "ノートやフォルダごとに非公開にでき、プラグインは信頼しない事業者から非公開ノートを遮断します。Vault は既定を非公開にも公開にもできます。",
          "ローカルの事業者は既定で信頼され、クラウドの事業者は信頼されません。カスタムエンドポイントは、自分で信頼済みにするまで信頼されません。",
          "README によるとテレメトリはなく、ほかの通信は GitHub への毎日の更新確認だけで、Vault のデータは送られません。",
          "ノートのファイル名も内容と見なされるため、ドキュメントは個別ファイルではなくフォルダ全体を非公開にするよう勧めています。",
          "作者は LICENSE ファイルに記載された個人 2 名で、読んだページには会社名も国も記載されていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Smart Second Brain と代替ツールの比較",
        "content": [
          "ディレクトリには次の Obsidian プラグインもあります。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Smart Second Brain",
            "こんなときに": "デスクトップとモバイルで、検索・トピックグラフ・ローカルモデル対応のエージェントがほしいとき",
            "料金": "無料"
          },
          {
            "ツール": "[Copilot for Obsidian](/ja/power-local-llm/copilot-for-obsidian-review)",
            "こんなときに": "ローカルモデル向けのチャットプラグインがほしいとき",
            "料金": "無料"
          },
          {
            "ツール": "[Smart Connections](/ja/power-local-llm/smart-connections-review)",
            "こんなときに": "セマンティック検索と関連ノートがほしいとき",
            "料金": "無料"
          },
          {
            "ツール": "[Note Companion](/ja/power-local-llm/note-companion-review)",
            "こんなときに": "クラウドプランか自分のサーバーで整理と文字起こしをしたいとき",
            "料金": "クラウドは有料、セルフホスト無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Smart Second Brain は無料ですか？",
            "a": "プラグインは MIT ライセンスで無料です。接続するクラウドの AI 事業者は別途課金する場合があり、Ollama などのローカル事業者は自分のハードウェアを使います。"
          },
          {
            "q": "AI 事業者なしでも使えますか？",
            "a": "README によると、検索と Smart Graph は事業者なしで動作します。エージェントにはチャット用の事業者が、意味に基づく検索には埋め込みモデルが必要です。"
          },
          {
            "q": "Obsidian のモバイル版でも動きますか？",
            "a": "はい。マニフェストでデスクトップ専用とはされておらず、インストールガイドでも両方で検索・グラフ・エージェントが使えると説明されています。大きな Vault のインデックス作成はスマートフォンでは遅くなります。"
          },
          {
            "q": "どのローカルモデルを使いますか？",
            "a": "ローカルの接続先として Ollama、oMLX、LM Studio が挙げられています。FAQ は、高性能な Ollama のチャットモデルと qwen3-embedding:0.6b のような強力な埋め込みモデルの組み合わせを勧めています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Smart Second Brain は、検索・トピックグラフ・ノートを理解するエージェントを無料で使いたく、ローカルの事業者も選択肢に入れたい Obsidian ユーザーに向いています。",
          "留意点は、エージェントの品質が接続するモデル次第であること、翻訳が機械翻訳であること、大きな Vault はスマートフォンではインデックス作成が遅いこと、作者の所在地が明記されていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README、ライセンス、マニフェスト。",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — バージョン 2.7.1 から 2.8.0 と 2.8.1 ベータ版。",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — プラグイン掲載ページ。",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — ローカルとクラウドの接続先。",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — マシンの外に出るもの。",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — 制限と対応言語。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル AI ナレッジ検索ツール比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared) — ノート・文書ツールを並べて比較。",
          "[ローカル AI アプリディレクトリ](/ja/directory) — ほかのローカル AI ツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smart-second-brain-review-hero-zh.webp",
    "title": "Smart Second Brain 评测：带搜索、主题图谱和本地或云端 AI 智能体的免费 Obsidian 插件",
    "seoTitle": "Smart Second Brain 评测：Obsidian 插件，MIT，本地或云端",
    "intro": "Smart Second Brain 是采用 MIT 许可证的免费 Obsidian 插件，提供基于语义的搜索、把笔记归入主题的图谱，以及能读写笔记的 AI 智能体。它可在桌面版和移动版 Obsidian 中运行，既能使用 Ollama 等本地服务商，也能使用云服务商。本评测涵盖服务商、隐私过滤和限制。",
    "metaDescription": "Smart Second Brain 是采用 MIT 许可证的免费 Obsidian 插件，含搜索、主题图谱和可配合 Ollama、LM Studio 或云端模型的智能体，支持桌面和移动端。已核对来源。",
    "twitterDescription": "Smart Second Brain 评测：免费 Obsidian 插件，提供笔记搜索、主题图谱和可用本地或云端模型的聊天智能体。已核对来源，未实际测试。",
    "audience": "想搜索笔记库并与之对话、尽量把笔记留在自己设备上，并想知道每种配置会发送什么内容的 Obsidian 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smart second brain review",
    "targetKeywords": [
      "smart second brain 评测",
      "smart second brain obsidian",
      "obsidian ai 插件 ollama",
      "本地与 obsidian 笔记库聊天",
      "obsidian 知识图谱插件"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Smart Second Brain 是为笔记增加搜索、主题图谱和 AI 智能体的免费 Obsidian 插件，桌面和移动端均可使用。** 它采用 MIT 许可证，智能体运行在你选择的本地或云端服务商上。本评测基于代码仓库、项目文档和发布说明，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Smart Second Brain 会把我的笔记发送到云端吗？",
        "answer": "据项目的隐私页面，只有在你连接云服务商且笔记未标为私密时才会。该页面还称，搜索和图谱在本机运行，使用 Ollama 等本地服务商则不会向外发送任何内容。",
        "bullets": [
          "MIT 许可证，免费；你连接的 AI 服务商可能会对其自身用量收费。",
          "可在 Windows、macOS、Linux、iOS 和 Android 的 Obsidian 上运行。",
          "已阅读的最新稳定版：2.8.0，发布于 2026年12月8日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Smart Second Brain",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-smart-second-brain"
      },
      {
        "label": "服务商与模式",
        "anchor": "providers-and-modes"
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
            "text": "Smart Second Brain 是采用 MIT 许可证的免费 Obsidian 插件，用于搜索、分组并与笔记对话。"
          },
          {
            "type": "plain-terms",
            "text": "你通过 Obsidian 的社区插件安装它。搜索和图谱立即可用，添加 AI 服务商后智能体即可工作，服务商也可以是你自己电脑上的本地服务。"
          }
        ],
        "items": [
          "许可证：MIT；根据 LICENSE 文件，版权归作者 Leo310 和 nicobrauchtgit 所有。",
          "搜索和图谱无需 AI 服务商；基于语义的搜索需要嵌入模型。",
          "本地服务商：Ollama、oMLX 和 LM Studio；云服务商包括 OpenAI、Anthropic 和 Gemini 等。",
          "智能体提出的修改会先进入审阅队列，等你接受后才生效。",
          "已阅读的最新稳定版：2.8.0，发布于 2026年12月8日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Smart Second Brain",
        "content": [
          "**从 Obsidian 的社区插件安装 Smart Second Brain 并启用。** 发布文件是插件文件（main.js、manifest.json、styles.css）；测试版可通过 BRAT 安装，没有单独的安装程序。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "项目": "在 Obsidian 中安装",
            "链接": "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "项目": "发布页",
            "链接": "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "项目": "安装指南",
            "链接": "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "项目": "隐私模型",
            "链接": "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        "note": "清单文件没有把插件限制为仅桌面端。安装指南称它可在 Obsidian 1.11.4 或更高版本的桌面和移动端运行，在手机或平板上为大型笔记库建立索引会明显更慢。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Smart Second Brain"
        ],
        "rows": [
          {
            "项目": "版本",
            "Smart Second Brain": "2.8.0"
          },
          {
            "项目": "发布日期",
            "Smart Second Brain": "2026年12月8日"
          },
          {
            "项目": "main 最近提交",
            "Smart Second Brain": "2026年12月16日"
          },
          {
            "项目": "许可证",
            "Smart Second Brain": "MIT"
          },
          {
            "项目": "平台",
            "Smart Second Brain": "Windows、macOS、Linux、iOS、Android 上的 Obsidian"
          },
          {
            "项目": "价格",
            "Smart Second Brain": "免费"
          },
          {
            "项目": "预发布",
            "Smart Second Brain": "通过 BRAT 的 2.8.1 测试版"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smart-second-brain",
        "title": "Smart Second Brain 的功能",
        "content": [
          "**Smart Second Brain 在 Obsidian 内整合了搜索、主题图谱和智能体。** 搜索结合关键词匹配与语义，图谱根据链接、标签和文本把笔记归入主题。",
          "智能体可以读写笔记，用笔记数据以小组件形式绘制图表和仪表盘，并可使用技能、记忆和 MCP 服务器。最新提交让模型可以向 Keenable 网页搜索传入目标。",
          "界面跟随 Obsidian 的语言设置，支持十一种语言；FAQ 称目前翻译为机器翻译。"
        ]
      },
      "details": {
        "id": "providers-and-modes",
        "title": "服务商与模式",
        "content": [
          "**Smart Second Brain 不自带模型；你需要添加服务商，可配置多个并在每次聊天时切换。** 服务商页面列出了本地和云端选项，并称大多数兼容 OpenAI API 的服务都可以添加。"
        ],
        "columns": [
          "部分",
          "项目说明",
          "限制"
        ],
        "rows": [
          {
            "部分": "搜索",
            "项目说明": "关键词搜索立即可用；基于语义的搜索需要嵌入模型",
            "限制": "大型笔记库在手机上索引较慢"
          },
          {
            "部分": "Smart Graph",
            "项目说明": "无需服务商即可把笔记归入主题",
            "限制": "质量取决于你的笔记库"
          },
          {
            "部分": "智能体",
            "项目说明": "需要聊天服务商；修改需经批准",
            "限制": "质量取决于模型"
          },
          {
            "部分": "服务商",
            "项目说明": "本地：Ollama、oMLX、LM Studio；云端：OpenAI、Anthropic、Gemini、Mistral、OpenRouter",
            "限制": "云端服务商默认不受信任"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目介绍，搜索和图谱完全在你的设备上运行，只有智能体可能把笔记内容发送出去，而且只会发给你配置的云服务商。** PromptQuorum 阅读了隐私页面，没有检查网络流量。"
        ],
        "items": [
          "每条笔记或每个文件夹都可设为私密；插件会阻止私密笔记发给不受信任的服务商，笔记库默认可设为私密或公开。",
          "本地服务商默认受信任，云服务商默认不受信任；自定义端点在你手动标记为受信任之前不受信任。",
          "README 称没有遥测；唯一的其他请求是每天向 GitHub 检查更新，不发送笔记库数据。",
          "笔记文件名也算内容，因此文档建议把整个文件夹标为私密，而不是单个文件。",
          "作者是 LICENSE 文件中列出的两位个人；所读页面未说明公司或国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Smart Second Brain 与替代方案",
        "content": [
          "目录中还有以下 Obsidian 插件。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Smart Second Brain",
            "适合的情况": "想在桌面和移动端使用搜索、主题图谱和支持本地模型的智能体",
            "价格": "免费"
          },
          {
            "工具": "[Copilot for Obsidian](/zh/power-local-llm/copilot-for-obsidian-review)",
            "适合的情况": "想要连接本地模型的聊天插件",
            "价格": "免费"
          },
          {
            "工具": "[Smart Connections](/zh/power-local-llm/smart-connections-review)",
            "适合的情况": "想要语义搜索和相关笔记",
            "价格": "免费"
          },
          {
            "工具": "[Note Companion](/zh/power-local-llm/note-companion-review)",
            "适合的情况": "想通过云套餐或自建服务器进行整理和转录",
            "价格": "云端付费；自托管免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Smart Second Brain 免费吗？",
            "a": "插件采用 MIT 许可证，免费。你连接的云端 AI 服务商可能另行收费，而 Ollama 等本地服务商使用你自己的硬件。"
          },
          {
            "q": "没有 AI 服务商能用吗？",
            "a": "据 README，搜索和 Smart Graph 无需服务商即可运行。智能体需要聊天服务商，基于语义的搜索需要嵌入模型。"
          },
          {
            "q": "能在 Obsidian 移动版上运行吗？",
            "a": "可以。清单文件没有标记为仅桌面端，安装指南也说明搜索、图谱和智能体在两端都可用。在手机上为大型笔记库建立索引较慢。"
          },
          {
            "q": "它使用哪些本地模型？",
            "a": "列出的本地服务商是 Ollama、oMLX 和 LM Studio。FAQ 建议把能力较强的 Ollama 聊天模型与 qwen3-embedding:0.6b 这样的强嵌入模型搭配使用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Smart Second Brain 适合想免费使用搜索、主题图谱和了解笔记的智能体，并希望可选用本地服务商的 Obsidian 用户。",
          "需要注意：智能体的质量取决于你连接的模型，翻译为机器翻译，手机为大型笔记库建立索引较慢，作者所在地未说明。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README、许可证和清单。",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — 版本 2.7.1 至 2.8.0 以及 2.8.1 测试版。",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — 插件列表。",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — 本地和云端服务商。",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — 哪些内容会离开你的设备。",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — 限制和语言。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 知识检索工具对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared) — 并排比较笔记和文档工具。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smart-second-brain-review-hero-pt.webp",
    "title": "Análise do Smart Second Brain: plugin gratuito do Obsidian com busca, grafo de tópicos e agente de IA local ou na nuvem",
    "seoTitle": "Análise do Smart Second Brain: plugin do Obsidian, MIT, local ou nuvem",
    "intro": "O Smart Second Brain é um plugin gratuito do Obsidian com licença MIT que adiciona busca por significado, um grafo que agrupa as notas em tópicos e um agente de IA que lê e edita suas notas. Funciona no Obsidian para desktop e celular e pode usar provedores locais como o Ollama ou provedores na nuvem. Esta análise cobre provedores, filtros de privacidade e limites.",
    "metaDescription": "O Smart Second Brain é um plugin gratuito do Obsidian com licença MIT, com busca, grafo de tópicos e um agente que funciona com Ollama, LM Studio ou modelos na nuvem, no desktop e no celular. Fontes verificadas.",
    "twitterDescription": "Análise do Smart Second Brain: plugin gratuito do Obsidian para buscar notas, grafo de tópicos e agente de chat com modelos locais ou na nuvem. Fontes verificadas, sem teste prático.",
    "audience": "Usuários do Obsidian que querem buscar e conversar com o cofre, manter as notas no próprio computador quando possível e saber o que cada configuração envia.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smart second brain review",
    "targetKeywords": [
      "análise smart second brain",
      "smart second brain obsidian",
      "plugin ia obsidian ollama",
      "conversar com cofre do obsidian localmente",
      "plugin grafo de conhecimento obsidian"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Smart Second Brain é um plugin gratuito do Obsidian que adiciona busca, grafo de tópicos e agente de IA às suas notas, no desktop e no celular.** Tem licença MIT, e o agente roda em um provedor de sua escolha, local ou na nuvem. Esta análise se baseia no repositório, na documentação do projeto e nas notas de versão, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Smart Second Brain envia minhas notas para a nuvem?",
        "answer": "Segundo a página de privacidade do projeto, só se você conectar um provedor na nuvem e as notas não estiverem marcadas como privadas. A mesma página diz que a busca e o grafo rodam no seu computador e que um provedor local como o Ollama não envia nada para fora.",
        "bullets": [
          "Licença MIT e gratuito; o provedor de IA que você conectar pode cobrar pelo próprio uso.",
          "Funciona no Obsidian para Windows, macOS, Linux, iOS e Android.",
          "Última versão estável lida: 2.8.0, publicada em 8 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Smart Second Brain",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-smart-second-brain"
      },
      {
        "label": "Provedores e modos",
        "anchor": "providers-and-modes"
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
            "text": "O Smart Second Brain é um plugin gratuito do Obsidian com licença MIT para buscar, agrupar e conversar com suas notas."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala pelos plugins da comunidade do Obsidian. A busca e o grafo funcionam de imediato, e o agente passa a trabalhar quando você adiciona um provedor de IA, que pode ser local, no seu próprio computador."
          }
        ],
        "items": [
          "Licença: MIT; os direitos autorais pertencem aos autores Leo310 e nicobrauchtgit, segundo o arquivo LICENSE.",
          "A busca e o grafo não precisam de provedor de IA; a busca por significado precisa de um modelo de embeddings.",
          "Provedores locais: Ollama, oMLX e LM Studio; entre os provedores na nuvem estão OpenAI, Anthropic e Gemini.",
          "As edições propostas pelo agente ficam em uma fila de revisão até você aceitá-las.",
          "Última versão estável lida: 2.8.0, publicada em 8 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Smart Second Brain",
        "content": [
          "**Instale o Smart Second Brain pelos plugins da comunidade do Obsidian e ative-o.** Os arquivos da versão são os do plugin (main.js, manifest.json, styles.css); versões beta podem ser instaladas pelo BRAT, e não há instalador separado."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "Item": "Instalar no Obsidian",
            "Link": "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "Item": "Versões",
            "Link": "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "Item": "Modelo de privacidade",
            "Link": "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        "note": "O manifesto não restringe o plugin ao desktop. Segundo o guia de instalação, ele roda no Obsidian 1.11.4 ou mais recente, no desktop e no celular, e indexar um cofre grande é visivelmente mais lento em um celular ou tablet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Smart Second Brain"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Smart Second Brain": "2.8.0"
          },
          {
            "Atributo": "Publicada em",
            "Smart Second Brain": "8 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit na main",
            "Smart Second Brain": "16 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Smart Second Brain": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Smart Second Brain": "Obsidian no Windows, macOS, Linux, iOS, Android"
          },
          {
            "Atributo": "Preço",
            "Smart Second Brain": "Grátis"
          },
          {
            "Atributo": "Pré-lançamento",
            "Smart Second Brain": "Betas 2.8.1 pelo BRAT"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smart-second-brain",
        "title": "O que o Smart Second Brain faz",
        "content": [
          "**O Smart Second Brain combina busca, grafo de tópicos e agente dentro do Obsidian.** A busca mistura correspondência de palavras-chave com significado, e o grafo agrupa as notas em tópicos a partir de links, tags e texto.",
          "O agente pode ler e escrever notas, desenhar gráficos e painéis a partir delas como widgets e usar habilidades, memória e servidores MCP. O commit mais recente permite que o modelo passe um objetivo para a busca na web Keenable.",
          "A interface segue o idioma do Obsidian em onze idiomas; o FAQ diz que, por ora, as traduções são automáticas."
        ]
      },
      "details": {
        "id": "providers-and-modes",
        "title": "Provedores e modos",
        "content": [
          "**O Smart Second Brain não traz modelo próprio; você adiciona um provedor, e vários podem ser configurados e trocados a cada chat.** A página de provedores lista opções locais e na nuvem e diz que a maioria dos serviços compatíveis com a API da OpenAI pode ser adicionada."
        ],
        "columns": [
          "Parte",
          "O que o projeto diz",
          "Limite"
        ],
        "rows": [
          {
            "Parte": "Busca",
            "O que o projeto diz": "A busca por palavras-chave funciona de imediato; a busca por significado precisa de um modelo de embeddings",
            "Limite": "Cofres grandes indexam devagar no celular"
          },
          {
            "Parte": "Smart Graph",
            "O que o projeto diz": "Agrupa as notas em tópicos sem precisar de provedor",
            "Limite": "A qualidade depende do seu cofre"
          },
          {
            "Parte": "Agente",
            "O que o projeto diz": "Precisa de um provedor de chat; as edições aguardam aprovação",
            "Limite": "A qualidade depende do modelo"
          },
          {
            "Parte": "Provedores",
            "O que o projeto diz": "Locais: Ollama, oMLX, LM Studio; nuvem: OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            "Limite": "Os da nuvem não são confiáveis por padrão"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, a busca e o grafo rodam inteiramente no seu computador, e só o agente pode enviar conteúdo das notas para fora, e apenas a um provedor na nuvem que você configurou.** A PromptQuorum leu as páginas de privacidade e não inspecionou o tráfego de rede."
        ],
        "items": [
          "Cada nota ou pasta pode ser privada; o plugin bloqueia notas privadas para provedores não confiáveis, e um cofre pode ser privado ou público por padrão.",
          "Provedores locais são confiáveis por padrão e os da nuvem não; um endpoint personalizado não é confiável até você marcá-lo como tal.",
          "O README diz que não há telemetria; a única outra requisição é uma verificação diária de atualização no GitHub, que não envia dados do cofre.",
          "Nomes de arquivo das notas contam como conteúdo, por isso a documentação recomenda marcar pastas inteiras como privadas em vez de arquivos isolados.",
          "Os autores são duas pessoas citadas no arquivo LICENSE; as páginas lidas não informam empresa nem país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Smart Second Brain x alternativas",
        "content": [
          "Estes plugins do Obsidian também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Smart Second Brain",
            "Escolha se": "Você quer busca, grafo de tópicos e um agente com modelos locais, no desktop e no celular",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Copilot for Obsidian](/pt/power-local-llm/copilot-for-obsidian-review)",
            "Escolha se": "Você quer um plugin de chat para modelos locais",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Smart Connections](/pt/power-local-llm/smart-connections-review)",
            "Escolha se": "Você quer busca semântica e notas relacionadas",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Note Companion](/pt/power-local-llm/note-companion-review)",
            "Escolha se": "Você quer organizar e transcrever com plano na nuvem ou servidor próprio",
            "Preço": "Plano pago na nuvem; autohospedagem grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Smart Second Brain é grátis?",
            "a": "O plugin tem licença MIT e é gratuito. Um provedor de IA na nuvem que você conectar pode cobrar à parte, enquanto provedores locais como o Ollama usam o seu próprio hardware."
          },
          {
            "q": "Funciona sem provedor de IA?",
            "a": "A busca e o Smart Graph funcionam sem provedor, segundo o README. O agente precisa de um provedor de chat e a busca por significado precisa de um modelo de embeddings."
          },
          {
            "q": "Funciona no Obsidian para celular?",
            "a": "Sim. O manifesto não o marca como somente para desktop, e o guia de instalação descreve busca, grafo e agentes em ambos. Indexar um cofre grande é mais lento no celular."
          },
          {
            "q": "Quais modelos locais ele usa?",
            "a": "Os provedores locais listados são Ollama, oMLX e LM Studio. O FAQ sugere combinar um modelo de chat capaz do Ollama com um bom modelo de embeddings, como o qwen3-embedding:0.6b."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Smart Second Brain serve para usuários do Obsidian que querem busca, grafo de tópicos e um agente que conhece as notas, de graça e com provedores locais como opção.",
          "As ressalvas: a qualidade do agente depende do modelo conectado, as traduções são automáticas, um celular indexa devagar cofres grandes e o local dos autores não é informado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, licença e manifesto.",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — versões 2.7.1 a 2.8.0 e betas 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — página do plugin.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — provedores locais e na nuvem.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — o que sai do seu computador.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — limites e idiomas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Busca de conhecimento com IA local: comparativo](/pt/power-local-llm/local-llm-knowledge-retrieval-compared) — ferramentas de notas e documentos lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smart-second-brain-review-hero-ar.webp",
    "title": "مراجعة Smart Second Brain: إضافة Obsidian مجانية للبحث ورسم المواضيع ووكيل ذكاء اصطناعي محلي أو سحابي",
    "seoTitle": "مراجعة Smart Second Brain: إضافة Obsidian، MIT، محلي أو سحابي",
    "intro": "Smart Second Brain إضافة مجانية لـ Obsidian برخصة MIT تضيف بحثًا بالمعنى ورسمًا بيانيًا يجمّع الملاحظات في مواضيع ووكيل ذكاء اصطناعي يقرأ ملاحظاتك ويعدّلها. تعمل في Obsidian لسطح المكتب والجوال ويمكنها استخدام مزوّدين محليين مثل Ollama أو مزوّدي السحابة. تغطي المراجعة المزوّدين ومرشحات الخصوصية والحدود.",
    "metaDescription": "Smart Second Brain إضافة مجانية لـ Obsidian برخصة MIT فيها بحث ورسم للمواضيع ووكيل يعمل مع Ollama أو LM Studio أو نماذج سحابية، على سطح المكتب والجوال. المصادر مراجعة.",
    "twitterDescription": "مراجعة Smart Second Brain: إضافة مجانية لـ Obsidian للبحث في الملاحظات ورسم المواضيع ووكيل دردشة بنماذج محلية أو سحابية. المصادر مراجعة دون اختبار عملي.",
    "audience": "مستخدمو Obsidian الذين يريدون البحث في خزنتهم والدردشة معها، وإبقاء الملاحظات على أجهزتهم متى أمكن، ومعرفة ما يرسله كل إعداد.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smart second brain review",
    "targetKeywords": [
      "مراجعة smart second brain",
      "smart second brain obsidian",
      "إضافة ذكاء اصطناعي obsidian ollama",
      "الدردشة مع خزنة obsidian محليًا",
      "إضافة رسم المعرفة obsidian"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Smart Second Brain إضافة مجانية لـ Obsidian تضيف البحث ورسم المواضيع ووكيل ذكاء اصطناعي لملاحظاتك، على سطح المكتب والجوال.** وهي برخصة MIT، ويعمل الوكيل على مزوّد تختاره، محلي أو سحابي. تستند المراجعة إلى المستودع ووثائق المشروع وملاحظات الإصدار، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Smart Second Brain ملاحظاتي إلى السحابة؟",
        "answer": "بحسب صفحة الخصوصية في المشروع، فقط إذا ربطت مزوّدًا سحابيًا ولم تكن الملاحظات معلَّمة بأنها خاصة. وتقول الصفحة نفسها إن البحث والرسم يعملان على جهازك وإن مزوّدًا محليًا مثل Ollama لا يرسل شيئًا إلى الخارج.",
        "bullets": [
          "رخصة MIT ومجانية؛ وقد يحاسبك مزوّد الذكاء الاصطناعي الذي تربطه على استخدامه الخاص.",
          "يعمل في Obsidian على Windows وmacOS وLinux وiOS وAndroid.",
          "آخر إصدار مستقر تمت قراءته: 2.8.0، نُشر في 8 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Smart Second Brain",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-smart-second-brain"
      },
      {
        "label": "المزوّدون والأوضاع",
        "anchor": "providers-and-modes"
      },
      {
        "label": "الخصوصية والحدود",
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
            "text": "Smart Second Brain إضافة مجانية لـ Obsidian برخصة MIT للبحث في ملاحظاتك وتجميعها والدردشة معها."
          },
          {
            "type": "plain-terms",
            "text": "تثبّتها من إضافات المجتمع في Obsidian. يعمل البحث والرسم فورًا، ويبدأ الوكيل العمل بعد إضافة مزوّد ذكاء اصطناعي، ويمكن أن يكون محليًا على حاسوبك."
          }
        ],
        "items": [
          "الرخصة: MIT؛ وحقوق النشر للمؤلفَين Leo310 وnicobrauchtgit بحسب ملف LICENSE.",
          "لا يحتاج البحث والرسم إلى مزوّد ذكاء اصطناعي؛ أما البحث بالمعنى فيحتاج إلى نموذج تضمين.",
          "المزوّدون المحليون: Ollama وoMLX وLM Studio؛ ومن مزوّدي السحابة OpenAI وAnthropic وGemini.",
          "تنتظر التعديلات التي يقترحها الوكيل في طابور مراجعة إلى أن تقبلها.",
          "آخر إصدار مستقر تمت قراءته: 2.8.0، نُشر في 8 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Smart Second Brain",
        "content": [
          "**ثبّت Smart Second Brain من إضافات المجتمع في Obsidian ثم فعّله.** ملفات الإصدار هي ملفات الإضافة (main.js وmanifest.json وstyles.css)؛ ويمكن تثبيت النسخ التجريبية عبر BRAT، ولا يوجد مثبّت منفصل."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "البند": "التثبيت في Obsidian",
            "الرابط": "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "البند": "دليل التثبيت",
            "الرابط": "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "البند": "نموذج الخصوصية",
            "الرابط": "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        "note": "لا يقيّد ملف البيان الإضافة بسطح المكتب. بحسب دليل التثبيت تعمل مع Obsidian 1.11.4 أو أحدث على سطح المكتب والجوال، وتكون فهرسة الخزنة الكبيرة أبطأ بوضوح على الهاتف أو اللوح."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Smart Second Brain"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Smart Second Brain": "2.8.0"
          },
          {
            "البند": "تاريخ النشر",
            "Smart Second Brain": "8 ديسمبر 2026"
          },
          {
            "البند": "آخر commit على main",
            "Smart Second Brain": "16 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Smart Second Brain": "MIT"
          },
          {
            "البند": "المنصة",
            "Smart Second Brain": "Obsidian على Windows وmacOS وLinux وiOS وAndroid"
          },
          {
            "البند": "السعر",
            "Smart Second Brain": "مجاني"
          },
          {
            "البند": "إصدار تجريبي",
            "Smart Second Brain": "نسخ 2.8.1 التجريبية عبر BRAT"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smart-second-brain",
        "title": "ما الذي يفعله Smart Second Brain",
        "content": [
          "**يجمع Smart Second Brain البحث ورسم المواضيع والوكيل داخل Obsidian.** يمزج البحث بين مطابقة الكلمات والمعنى، ويجمّع الرسم الملاحظات في مواضيع انطلاقًا من الروابط والوسوم والنص.",
          "يستطيع الوكيل قراءة الملاحظات وكتابتها ورسم مخططات ولوحات منها على شكل أدوات مصغّرة، واستخدام المهارات والذاكرة وخوادم MCP. ويتيح آخر commit للنموذج تمرير هدف إلى بحث الويب Keenable.",
          "تتبع الواجهة لغة Obsidian بإحدى عشرة لغة؛ وتقول الأسئلة الشائعة إن الترجمات آلية حتى الآن."
        ]
      },
      "details": {
        "id": "providers-and-modes",
        "title": "المزوّدون والأوضاع",
        "content": [
          "**لا يأتي Smart Second Brain بنموذج خاص به؛ تضيف مزوّدًا، ويمكن إعداد عدة مزوّدين والتبديل بينهم لكل محادثة.** تسرد صفحة المزوّدين خيارات محلية وسحابية وتقول إن معظم الخدمات التي تدعم واجهة OpenAI يمكن إضافتها."
        ],
        "columns": [
          "الجزء",
          "ما يقوله المشروع",
          "الحد"
        ],
        "rows": [
          {
            "الجزء": "البحث",
            "ما يقوله المشروع": "البحث بالكلمات يعمل فورًا؛ والبحث بالمعنى يحتاج إلى نموذج تضمين",
            "الحد": "الخزن الكبيرة تُفهرس ببطء على الهاتف"
          },
          {
            "الجزء": "Smart Graph",
            "ما يقوله المشروع": "يجمّع الملاحظات في مواضيع دون مزوّد",
            "الحد": "الجودة تعتمد على خزنتك"
          },
          {
            "الجزء": "الوكيل",
            "ما يقوله المشروع": "يحتاج إلى مزوّد دردشة؛ والتعديلات تنتظر الموافقة",
            "الحد": "الجودة تعتمد على النموذج"
          },
          {
            "الجزء": "المزوّدون",
            "ما يقوله المشروع": "محلي: Ollama وoMLX وLM Studio؛ سحابي: OpenAI وAnthropic وGemini وMistral وOpenRouter",
            "الحد": "السحابيون غير موثوقين افتراضيًا"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المشروع، يعمل البحث والرسم بالكامل على جهازك، والوكيل وحده يمكنه إرسال محتوى الملاحظات إلى الخارج، ولمزوّد سحابي أعددته فقط.** قرأت PromptQuorum صفحات الخصوصية ولم تفحص حركة الشبكة."
        ],
        "items": [
          "يمكن جعل كل ملاحظة أو مجلد خاصًا؛ وتمنع الإضافة المزوّدين غير الموثوقين من الوصول إلى الملاحظات الخاصة، ويمكن أن تكون الخزنة خاصة أو عامة افتراضيًا.",
          "المزوّدون المحليون موثوقون افتراضيًا والسحابيون غير موثوقين؛ ونقطة النهاية المخصصة غير موثوقة حتى تحدّدها موثوقة بنفسك.",
          "يقول README إنه لا توجد قياسات عن بعد؛ والطلب الآخر الوحيد فحص يومي للتحديثات لدى GitHub لا يرسل بيانات الخزنة.",
          "أسماء ملفات الملاحظات تُعدّ محتوى، لذلك تنصح الوثائق بجعل مجلدات كاملة خاصة بدل ملفات مفردة.",
          "المؤلفان شخصان مذكوران في ملف LICENSE؛ ولا تذكر الصفحات التي قُرئت شركة ولا بلدًا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Smart Second Brain مقابل البدائل",
        "content": [
          "توجد إضافات Obsidian التالية أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Smart Second Brain",
            "اخترها عندما": "تريد بحثًا ورسمًا للمواضيع ووكيلًا بنماذج محلية، على سطح المكتب والجوال",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Copilot for Obsidian](/ar/power-local-llm/copilot-for-obsidian-review)",
            "اخترها عندما": "تريد إضافة دردشة للنماذج المحلية",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Smart Connections](/ar/power-local-llm/smart-connections-review)",
            "اخترها عندما": "تريد بحثًا دلاليًا وملاحظات ذات صلة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Note Companion](/ar/power-local-llm/note-companion-review)",
            "اخترها عندما": "تريد التنظيم والنسخ النصي عبر خطة سحابية أو خادمك الخاص",
            "السعر": "خطة سحابية مدفوعة؛ الاستضافة الذاتية مجانية"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Smart Second Brain مجاني؟",
            "a": "الإضافة برخصة MIT ومجانية. وقد يحاسبك مزوّد الذكاء الاصطناعي السحابي الذي تربطه على حدة، بينما يستخدم المزوّدون المحليون مثل Ollama عتادك أنت."
          },
          {
            "q": "هل يعمل دون مزوّد ذكاء اصطناعي؟",
            "a": "يعمل البحث وSmart Graph دون مزوّد بحسب README. ويحتاج الوكيل إلى مزوّد دردشة، ويحتاج البحث بالمعنى إلى نموذج تضمين."
          },
          {
            "q": "هل يعمل في Obsidian على الجوال؟",
            "a": "نعم. لا يحدد ملف البيان أنه لسطح المكتب فقط، ويصف دليل التثبيت البحث والرسم والوكلاء على الاثنين. وفهرسة خزنة كبيرة أبطأ على الهاتف."
          },
          {
            "q": "ما النماذج المحلية التي يستخدمها؟",
            "a": "المزوّدون المحليون المذكورون هم Ollama وoMLX وLM Studio. وتقترح الأسئلة الشائعة الجمع بين نموذج دردشة قوي في Ollama ونموذج تضمين قوي مثل qwen3-embedding:0.6b."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Smart Second Brain مستخدمي Obsidian الذين يريدون بحثًا ورسمًا للمواضيع ووكيلًا يعرف الملاحظات مجانًا، مع إمكانية استخدام مزوّدين محليين.",
          "التحفظات: جودة الوكيل تعتمد على النموذج الذي تربطه، والترجمات آلية، والهاتف يفهرس الخزن الكبيرة ببطء، ولم يُذكر موقع المؤلفين."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README والرخصة وملف البيان.",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — الإصدارات 2.7.1 إلى 2.8.0 والنسخ التجريبية 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — صفحة الإضافة.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — المزوّدون المحليون والسحابيون.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — ما الذي يغادر جهازك.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — الحدود واللغات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات البحث المعرفي بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-knowledge-retrieval-compared) — أدوات الملاحظات والمستندات جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/smart-second-brain-review-hero-ko.webp",
    "title": "Smart Second Brain 리뷰: 검색, 주제 그래프, 로컬 또는 클라우드 AI 에이전트를 갖춘 무료 Obsidian 플러그인",
    "seoTitle": "Smart Second Brain 리뷰: Obsidian 플러그인, MIT, 로컬/클라우드",
    "intro": "Smart Second Brain은 의미 기반 검색, 노트를 주제로 묶는 그래프, 노트를 읽고 편집하는 AI 에이전트를 더해 주는 MIT 라이선스의 무료 Obsidian 플러그인입니다. 데스크톱과 모바일 Obsidian에서 실행되며 Ollama 같은 로컬 제공자나 클라우드 제공자를 쓸 수 있습니다. 이 리뷰는 제공자, 개인정보 필터, 한계를 다룹니다.",
    "metaDescription": "Smart Second Brain은 검색, 주제 그래프, 에이전트를 갖춘 MIT 라이선스 무료 Obsidian 플러그인으로 Ollama, LM Studio, 클라우드 모델과 함께 데스크톱과 모바일에서 쓸 수 있습니다. 출처 확인 완료.",
    "twitterDescription": "Smart Second Brain 리뷰: 노트 검색, 주제 그래프, 로컬 또는 클라우드 모델 채팅 에이전트를 갖춘 무료 Obsidian 플러그인. 출처 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "보관함을 검색하고 대화하고 싶고, 가능하면 노트를 자기 컴퓨터에 두고 싶으며, 각 설정이 무엇을 외부로 보내는지 알고 싶은 Obsidian 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "smart second brain review",
    "targetKeywords": [
      "smart second brain 리뷰",
      "smart second brain obsidian",
      "obsidian ai 플러그인 ollama",
      "obsidian 보관함 로컬 채팅",
      "obsidian 지식 그래프 플러그인"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Smart Second Brain은 노트에 검색, 주제 그래프, AI 에이전트를 더해 주는 무료 Obsidian 플러그인으로 데스크톱과 모바일에서 쓸 수 있습니다.** MIT 라이선스이며 에이전트는 직접 고른 로컬 또는 클라우드 제공자에서 실행됩니다. 이 리뷰는 저장소, 프로젝트 문서, 릴리스 노트를 바탕으로 했으며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Smart Second Brain은 내 노트를 클라우드로 보내나요?",
        "answer": "프로젝트의 개인정보 페이지에 따르면 클라우드 제공자를 연결했고 노트가 비공개로 표시되지 않은 경우에만 보냅니다. 같은 페이지는 검색과 그래프가 내 컴퓨터에서 실행되고 Ollama 같은 로컬 제공자는 아무것도 외부로 보내지 않는다고 설명합니다.",
        "bullets": [
          "MIT 라이선스이며 무료입니다. 연결하는 AI 제공자는 자체 사용분을 청구할 수 있습니다.",
          "Windows, macOS, Linux, iOS, Android의 Obsidian에서 실행됩니다.",
          "확인한 최신 안정 버전: 2.8.0(2026년 12월 8일 공개)."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Smart Second Brain 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is-smart-second-brain"
      },
      {
        "label": "제공자와 모드",
        "anchor": "providers-and-modes"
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
            "text": "Smart Second Brain은 노트를 검색하고 묶고 대화할 수 있는 MIT 라이선스의 무료 Obsidian 플러그인입니다."
          },
          {
            "type": "plain-terms",
            "text": "Obsidian의 커뮤니티 플러그인에서 설치합니다. 검색과 그래프는 바로 작동하고, AI 제공자를 추가하면 에이전트가 작동하며 제공자는 내 컴퓨터의 로컬 제공자일 수도 있습니다."
          }
        ],
        "items": [
          "라이선스: MIT. LICENSE 파일에 따르면 저작권은 작성자 Leo310과 nicobrauchtgit에 있습니다.",
          "검색과 그래프에는 AI 제공자가 필요 없고, 의미 기반 검색에는 임베딩 모델이 필요합니다.",
          "로컬 제공자는 Ollama, oMLX, LM Studio이고 클라우드 제공자에는 OpenAI, Anthropic, Gemini 등이 있습니다.",
          "에이전트가 제안한 편집은 수락할 때까지 검토 대기열에 남습니다.",
          "확인한 최신 안정 버전: 2.8.0(2026년 12월 8일 공개)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Smart Second Brain 받기",
        "content": [
          "**Obsidian의 커뮤니티 플러그인에서 Smart Second Brain을 설치하고 활성화합니다.** 릴리스 파일은 플러그인 파일(main.js, manifest.json, styles.css)이며 베타 빌드는 BRAT으로 설치할 수 있고 별도의 설치 프로그램은 없습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "항목": "Obsidian에서 설치",
            "링크": "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "항목": "릴리스",
            "링크": "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "항목": "개인정보 모델",
            "링크": "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        "note": "매니페스트는 플러그인을 데스크톱으로 제한하지 않습니다. 설치 가이드에 따르면 Obsidian 1.11.4 이상의 데스크톱과 모바일에서 실행되며, 큰 보관함의 색인 작성은 휴대폰이나 태블릿에서 눈에 띄게 느립니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Smart Second Brain"
        ],
        "rows": [
          {
            "항목": "버전",
            "Smart Second Brain": "2.8.0"
          },
          {
            "항목": "공개일",
            "Smart Second Brain": "2026년 12월 8일"
          },
          {
            "항목": "main 마지막 커밋",
            "Smart Second Brain": "2026년 12월 16일"
          },
          {
            "항목": "라이선스",
            "Smart Second Brain": "MIT"
          },
          {
            "항목": "플랫폼",
            "Smart Second Brain": "Windows, macOS, Linux, iOS, Android의 Obsidian"
          },
          {
            "항목": "가격",
            "Smart Second Brain": "무료"
          },
          {
            "항목": "사전 릴리스",
            "Smart Second Brain": "BRAT을 통한 2.8.1 베타"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-smart-second-brain",
        "title": "Smart Second Brain의 기능",
        "content": [
          "**Smart Second Brain은 Obsidian 안에서 검색, 주제 그래프, 에이전트를 결합합니다.** 검색은 키워드 일치와 의미를 함께 쓰고, 그래프는 링크, 태그, 본문을 바탕으로 노트를 주제로 묶습니다.",
          "에이전트는 노트를 읽고 쓰며, 노트로 위젯 형태의 차트와 대시보드를 그리고, 스킬, 메모리, MCP 서버를 쓸 수 있습니다. 최근 커밋은 모델이 Keenable 웹 검색에 목표를 전달할 수 있게 했습니다.",
          "인터페이스는 Obsidian의 언어 설정을 따르며 11개 언어를 지원합니다. FAQ에 따르면 번역은 아직 기계 번역입니다."
        ]
      },
      "details": {
        "id": "providers-and-modes",
        "title": "제공자와 모드",
        "content": [
          "**Smart Second Brain은 자체 모델을 포함하지 않으며 제공자를 추가해서 씁니다. 여러 제공자를 설정해 두고 채팅마다 바꿀 수 있습니다.** 제공자 페이지는 로컬과 클라우드 선택지를 나열하고 OpenAI API를 쓰는 대부분의 서비스를 추가할 수 있다고 설명합니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "검색",
            "프로젝트 설명": "키워드 검색은 바로 작동하며 의미 기반 검색에는 임베딩 모델이 필요",
            "한계": "큰 보관함은 휴대폰에서 색인이 느림"
          },
          {
            "항목": "Smart Graph",
            "프로젝트 설명": "제공자 없이 노트를 주제로 묶음",
            "한계": "품질은 보관함 내용에 달림"
          },
          {
            "항목": "에이전트",
            "프로젝트 설명": "채팅 제공자가 필요하며 편집은 승인을 기다림",
            "한계": "품질은 모델에 달림"
          },
          {
            "항목": "제공자",
            "프로젝트 설명": "로컬: Ollama, oMLX, LM Studio, 클라우드: OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            "한계": "클라우드는 기본적으로 신뢰하지 않음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 검색과 그래프는 전적으로 내 컴퓨터에서 실행되며, 노트 내용을 외부로 보낼 수 있는 것은 에이전트뿐이고 그것도 내가 설정한 클라우드 제공자에게만 보냅니다.** PromptQuorum은 개인정보 페이지를 읽었으며 네트워크 트래픽은 검사하지 않았습니다."
        ],
        "items": [
          "노트나 폴더별로 비공개로 지정할 수 있고 플러그인은 신뢰하지 않는 제공자에게서 비공개 노트를 차단하며, 보관함의 기본값을 비공개나 공개로 정할 수 있습니다.",
          "로컬 제공자는 기본적으로 신뢰하고 클라우드 제공자는 신뢰하지 않으며, 사용자 지정 엔드포인트는 직접 신뢰로 표시하기 전까지 신뢰하지 않습니다.",
          "README에 따르면 원격 측정은 없고, 다른 요청은 GitHub에 대한 하루 한 번의 업데이트 확인뿐이며 보관함 데이터는 보내지 않습니다.",
          "노트 파일 이름도 내용으로 취급하므로 문서는 개별 파일보다 폴더 전체를 비공개로 지정하라고 권합니다.",
          "작성자는 LICENSE 파일에 나온 개인 두 명이며 읽은 페이지에는 회사나 국가가 나와 있지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Smart Second Brain과 대안 비교",
        "content": [
          "디렉터리에는 다음 Obsidian 플러그인도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Smart Second Brain",
            "이럴 때 선택": "데스크톱과 모바일에서 검색, 주제 그래프, 로컬 모델 지원 에이전트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Copilot for Obsidian](/ko/power-local-llm/copilot-for-obsidian-review)",
            "이럴 때 선택": "로컬 모델용 채팅 플러그인을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Smart Connections](/ko/power-local-llm/smart-connections-review)",
            "이럴 때 선택": "의미 기반 검색과 관련 노트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Note Companion](/ko/power-local-llm/note-companion-review)",
            "이럴 때 선택": "클라우드 요금제나 직접 운영하는 서버로 정리와 전사를 하고 싶을 때",
            "가격": "클라우드는 유료, 셀프 호스팅 무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Smart Second Brain은 무료인가요?",
            "a": "플러그인은 MIT 라이선스이며 무료입니다. 연결하는 클라우드 AI 제공자는 따로 청구할 수 있고, Ollama 같은 로컬 제공자는 내 하드웨어를 씁니다."
          },
          {
            "q": "AI 제공자 없이도 작동하나요?",
            "a": "README에 따르면 검색과 Smart Graph는 제공자 없이 작동합니다. 에이전트에는 채팅 제공자가, 의미 기반 검색에는 임베딩 모델이 필요합니다."
          },
          {
            "q": "Obsidian 모바일에서 작동하나요?",
            "a": "네. 매니페스트에 데스크톱 전용으로 표시되어 있지 않으며 설치 가이드도 양쪽에서 검색, 그래프, 에이전트를 쓸 수 있다고 설명합니다. 큰 보관함의 색인은 휴대폰에서 더 느립니다."
          },
          {
            "q": "어떤 로컬 모델을 쓰나요?",
            "a": "로컬 제공자로 Ollama, oMLX, LM Studio가 나열되어 있습니다. FAQ는 성능 좋은 Ollama 채팅 모델과 qwen3-embedding:0.6b 같은 강한 임베딩 모델을 함께 쓰라고 제안합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Smart Second Brain은 검색, 주제 그래프, 노트를 아는 에이전트를 무료로 원하며 로컬 제공자를 선택지로 원하는 Obsidian 사용자에게 맞습니다.",
          "유의할 점은 에이전트의 품질이 연결한 모델에 달려 있고, 번역이 기계 번역이며, 휴대폰에서는 큰 보관함의 색인이 느리고, 작성자의 소재지가 밝혀져 있지 않다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, 라이선스, 매니페스트.",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — 버전 2.7.1~2.8.0과 2.8.1 베타.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — 플러그인 목록.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — 로컬 및 클라우드 제공자.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — 내 컴퓨터를 떠나는 데이터.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — 한계와 언어."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 지식 검색 도구 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared) — 노트와 문서 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
