// Smart Second Brain Review: free MIT Obsidian plugin with search, a topic graph and an agent that runs on local or cloud providers
// Slug: smart-second-brain-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE, manifest.json, releases 2.7.1-2.8.0 and the 2.8.1 betas, API), smartsecondbrain.dev (installation, providers, privacy model, trusted providers, FAQ) and the Obsidian community plugin list. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest commit 2026-12-16, release 2.8.0 on 2026-12-08). HQ flag unset (two individual authors, no company or country named).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/smart-second-brain-review-hero-en.webp",
    title: "Smart Second Brain Review: Obsidian Search Out of the Box",
    seoTitle: "Smart Second Brain Review: Obsidian Search Out of the Box",
    intro: "Smart Second Brain is a free, MIT-licensed Obsidian plugin that adds meaning-based search, a graph that groups notes into topics, and an AI agent that reads and edits your notes. It runs on Obsidian for desktop and mobile and can use local providers such as Ollama or cloud providers. This review covers providers, privacy filters and limits.",
    metaDescription: "Smart Second Brain adds search and a topic graph to Obsidian with no AI provider, plus an agent for Ollama, LM Studio or cloud models. Setup and privacy.",
    twitterDescription: "Smart Second Brain review: search and a topic graph with no AI provider, plus a chat agent for local or cloud models in Obsidian.",
    audience: "Obsidian users who want to search and chat with their vault, who want to keep notes on their own machine when possible, and who want to know what each setup sends out.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "smart second brain review",
    targetKeywords: [
      "smart second brain review",
      "smart second brain obsidian",
      "obsidian ai plugin ollama",
      "chat with obsidian vault locally",
      "obsidian knowledge graph plugin"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Smart Second Brain is a free Obsidian plugin whose search and Smart Graph work right away with no AI provider, according to its [README](https://github.com/s2b-dev/smart-second-brain#readme).** It is MIT-licensed, runs on desktop and mobile, and adds an agent once you connect a local provider such as Ollama or a cloud one.",
    quickAnswerTop: {
      en: {
        question: "Does Smart Second Brain send my notes to the cloud?",
        answer: "Only if you connect a cloud provider, and then only notes not marked private, according to the [project’s privacy page](https://smartsecondbrain.dev/privacy/model/), which says search and the graph run on your machine. Two agent tools can bypass that filter, and web search goes online.",
        bullets: [
          "MIT licence and free; the AI provider you connect may charge for its own use.",
          "Runs on Obsidian for Windows, macOS, Linux, iOS and Android.",
          "Latest release: 2.8.1, published on 23 December 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Smart Second Brain",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Smart Second Brain With Ollama",
        anchor: "setup"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-smart-second-brain"
      },
      {
        label: "Providers and Modes",
        anchor: "providers-and-modes"
      },
      {
        label: "What You Can Do With It",
        anchor: "usage"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Common Setup Mistakes",
        anchor: "common-mistakes"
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
            text: "Smart Second Brain is a free, MIT-licensed Obsidian plugin for searching, grouping and chatting with your notes."
          },
          {
            type: "plain-terms",
            text: "You install it from Obsidian's community plugins. Search and the graph work at once, and the agent starts working after you add an AI provider, which can be a local one on your own computer."
          }
        ],
        items: [
          "Licence: MIT; copyright held by the authors Leo310 and nicobrauchtgit, according to the LICENSE file.",
          "Search and the graph need no AI provider; meaning-based search needs an embedding model.",
          "Local providers: Ollama, oMLX and LM Studio; cloud providers include OpenAI, Anthropic and Gemini.",
          "Edits proposed by the agent wait in a review queue until you accept them.",
          "Latest release: 2.8.1, published on 23 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review rests on the repository, the project’s documentation and the release notes."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Smart Second Brain",
        content: [
          "**Install Smart Second Brain from Obsidian's community plugins and enable it.** The release assets are the plugin files (main.js, manifest.json, styles.css); beta builds can be installed through BRAT, and there is no separate installer."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            Item: "Install in Obsidian",
            Link: "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            Item: "Releases",
            Link: "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            Item: "Source code",
            Link: "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            Item: "Installation guide",
            Link: "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            Item: "Privacy model",
            Link: "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        note: "The manifest does not restrict the plugin to desktop. The installation guide says it runs on Obsidian 1.11.4 or newer on desktop and mobile, and that indexing a large vault is noticeably slower on a phone or tablet."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Smart Second Brain With Ollama",
        content: [
          "**You need Obsidian 1.11.4 or newer; for a fully local agent, also Ollama.** The project states no RAM or GPU minimum and calls the qwen3-embedding:0.6b model comfortable on a laptop ([providers guide](https://smartsecondbrain.dev/start/providers/))."
        ],
        numberedItems: [
          "In Obsidian, open Settings, Community plugins and turn off Restricted mode.",
          "Browse, search for Smart Second Brain, then install and enable it.",
          "Try Search notes and Open smart graph from the command palette; no provider is needed.",
          "Install Ollama and pull a chat and an embedding model: `ollama pull llama3.1 && ollama pull qwen3-embedding:0.6b`.",
          "In the plugin settings, add an Ollama provider (default address `http://localhost:11434`).",
          "Under Search, add an embedding index and wait for the first indexing run.",
          "Mark private notes or folders before you add any cloud provider."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Smart Second Brain"
        ],
        rows: [
          {
            Attribute: "Version",
            "Smart Second Brain": "2.8.1"
          },
          {
            Attribute: "Released",
            "Smart Second Brain": "23 December 2026"
          },
          {
            Attribute: "Last commit on main",
            "Smart Second Brain": "23 December 2026"
          },
          {
            Attribute: "Licence",
            "Smart Second Brain": "MIT"
          },
          {
            Attribute: "Platform",
            "Smart Second Brain": "Obsidian on Windows, macOS, Linux, iOS, Android"
          },
          {
            Attribute: "Price",
            "Smart Second Brain": "Free"
          },
          {
            Attribute: "Pre-releases",
            "Smart Second Brain": "Through BRAT"
          }
        ]
      },
      whatIs: {
        id: "what-is-smart-second-brain",
        title: "What Smart Second Brain Does",
        content: [
          "**Smart Second Brain combines search, a topic graph and an agent inside Obsidian.** Search mixes keyword matching with meaning, and the graph groups notes into topics from links, tags and text.",
          "The agent can read and write notes, draw charts and dashboards from them as widgets, and use skills, memory and MCP servers. Version 2.8.1 adds new ways to start a chat on mobile.",
          "The interface follows Obsidian's language setting in eleven languages; the FAQ says the translations are machine-written so far."
        ]
      },
      details: {
        id: "providers-and-modes",
        title: "Providers and Modes",
        content: [
          "**Smart Second Brain brings no model of its own; you add a provider, and several can be configured and switched per chat.** The providers page lists local and cloud options and says most services that speak the OpenAI API can be added."
        ],
        columns: [
          "Part",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Part: "Search",
            "What the project says": "Keyword search works at once; meaning-based search needs an embedding model",
            Limit: "Large vaults index slowly on phones"
          },
          {
            Part: "Smart Graph",
            "What the project says": "Groups notes into topics with no provider needed",
            Limit: "Quality depends on your vault"
          },
          {
            Part: "Agent",
            "What the project says": "Needs a chat provider; edits are staged for approval",
            Limit: "Quality depends on the model"
          },
          {
            Part: "Providers",
            "What the project says": "Local: Ollama, oMLX, LM Studio; cloud: OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            Limit: "Cloud ones default to untrusted"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "What You Can Do With It",
        items: [
          "**Find a note by meaning:** open Search notes and press Tab for semantic search once an embedding index exists.",
          "**See your topics:** the Smart Graph groups notes using links, tags and text.",
          "**Ask your vault:** the agent answers with links back to the notes it used.",
          "**Review edits:** changes proposed by the agent are shown as a diff and wait for your approval.",
          "**Build widgets:** charts and dashboards drawn from your notes."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**According to the project, search and the graph run on your machine; note content can leave it through a cloud chat or embedding provider you configure.**"
        ],
        items: [
          "Each note or folder can be private; the plugin blocks private notes from untrusted providers, and a vault can default to private or to public.",
          "Two routes bypass the privacy filter, per the [trusted providers page](https://smartsecondbrain.dev/privacy/trusted-providers/): plugin integrations you enable, and `execute_javascript`, on by default for agents using the explore-vault skill. With sensitive notes and a cloud provider, turn it off in the agent’s Tools menu.",
          "Local providers default to trusted and cloud providers to untrusted; a custom endpoint is untrusted until you mark it trusted.",
          "The README reports no telemetry and a daily update check against GitHub that sends nothing about you; the agent’s web tools and any MCP server you add are further connections.",
          "Earlier chat messages can contain private content; the plugin warns before such a chat switches to an untrusted provider.",
          "Note filenames count as content, so the docs advise marking whole folders private instead of single files.",
          "The authors are two individuals named in the LICENSE file."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Setup Mistakes",
        items: [
          "**Expecting chat without a model.** Search and the graph need none; the agent needs a chat model.",
          "**No embedding index.** Without one, search matches words, not meaning.",
          "**Using a custom local server and missing private notes.** A custom endpoint, such as llama.cpp, starts untrusted until you mark it trusted.",
          "**Adding a stdio MCP server.** The plugin connects to MCP servers over HTTP only.",
          "**Waiting on a dead endpoint.** Each request fails after 60 seconds; check that the server runs and the address is right."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Smart Second Brain vs. Alternatives",
        content: [
          "These Obsidian plugins are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Smart Second Brain",
            "Pick it when": "You want search, a topic graph and an agent that works with local models, on desktop and mobile",
            Price: "Free"
          },
          {
            Tool: "[Copilot for Obsidian](/power-local-llm/copilot-for-obsidian-review)",
            "Pick it when": "You want a chat plugin that connects to local models",
            Price: "Free"
          },
          {
            Tool: "[Smart Connections](/power-local-llm/smart-connections-review)",
            "Pick it when": "You want semantic search and related notes",
            Price: "Free"
          },
          {
            Tool: "[Note Companion](/power-local-llm/note-companion-review)",
            "Pick it when": "You want organizing and transcription through a cloud plan or your own server",
            Price: "Paid cloud plan; self-hosting free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Smart Second Brain free?",
            a: "The plugin is MIT-licensed and free. A cloud AI provider that you connect may bill you separately, while local providers such as Ollama use your own hardware."
          },
          {
            q: "Does it work without an AI provider?",
            a: "Search and the Smart Graph work with no provider, according to the README. The agent needs a chat provider, and meaning-based search needs an embedding model."
          },
          {
            q: "Does it work on Obsidian mobile?",
            a: "Yes. The manifest does not mark it desktop-only, and the installation guide describes search, the graph and agents on both. Indexing a large vault is slower on a phone."
          },
          {
            q: "Which local models does it use?",
            a: "Ollama, oMLX and LM Studio are the local providers listed. The FAQ suggests pairing a capable Ollama chat model with a strong embedding model such as qwen3-embedding:0.6b."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Smart Second Brain suits Obsidian users who want search, a topic graph and a note-aware agent for free, with local providers as an option.",
          "Keep in mind: agent quality depends on the model you connect, the translations are machine-written, and a phone indexes large vaults slowly."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, licence and manifest.",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — versions 2.7.1 to 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — plugin listing.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — local and cloud providers.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — what leaves your machine.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — limits and languages.",
          "[Trusted providers](https://smartsecondbrain.dev/privacy/trusted-providers/) — what the privacy filter blocks and what bypasses it.",
          "[Troubleshooting](https://smartsecondbrain.dev/help/troubleshooting/) — common problems.",
          "[Release 2.8.1](https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.1) — latest release, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local LLM Knowledge Retrieval Compared](/power-local-llm/local-llm-knowledge-retrieval-compared) — notes and document tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "Search and topic graph with no AI provider",
      fact: "Per the README, search and the Smart Graph work right away with no AI provider.",
      sourceUrl: "https://github.com/s2b-dev/smart-second-brain#readme",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/smart-second-brain-review-hero-de.webp",
    title: "Smart Second Brain Review: Obsidian-Suche ohne Einrichtung",
    seoTitle: "Smart Second Brain Review: Obsidian-Suche ohne Einrichtung",
    intro: "Smart Second Brain ist ein kostenloses Obsidian-Plugin unter MIT-Lizenz, das eine Suche nach Bedeutung, einen Graphen mit Themengruppen und einen KI-Agenten ergänzt, der Ihre Notizen liest und bearbeitet. Es läuft in Obsidian für Desktop und Mobilgeräte und kann lokale Anbieter wie Ollama oder Cloud-Anbieter nutzen. Der Test behandelt Anbieter, Datenschutzfilter und Grenzen.",
    metaDescription: "Smart Second Brain ergänzt Obsidian um Suche und Themengraph ohne KI-Anbieter, dazu ein Agent für Ollama, LM Studio oder Cloud. Setup und Datenschutz.",
    twitterDescription: "Smart Second Brain Review: Suche und Themengraph ohne KI-Anbieter, dazu ein Chat-Agent für lokale oder Cloud-Modelle in Obsidian.",
    audience: "Obsidian-Nutzer, die ihren Vault durchsuchen und mit ihm chatten möchten, Notizen nach Möglichkeit auf dem eigenen Rechner behalten wollen und wissen möchten, was jede Einrichtung nach außen sendet.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "smart second brain review",
    targetKeywords: [
      "smart second brain test",
      "smart second brain obsidian",
      "obsidian ki plugin ollama",
      "lokal mit obsidian vault chatten",
      "obsidian wissensgraph plugin"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Smart Second Brain ist ein kostenloses Obsidian-Plugin, dessen Suche und Smart Graph laut [README](https://github.com/s2b-dev/smart-second-brain#readme) sofort ohne KI-Anbieter funktionieren.** Es steht unter MIT-Lizenz, läuft auf Desktop und Mobilgerät und bringt einen Agenten mit, sobald Sie einen lokalen Anbieter wie Ollama oder einen Cloud-Anbieter verbinden.",
    quickAnswerTop: {
      de: {
        question: "Sendet Smart Second Brain meine Notizen in die Cloud?",
        answer: "Nur wenn Sie einen Cloud-Anbieter verbinden, und dann nur nicht privat markierte Notizen, laut [Datenschutzseite des Projekts](https://smartsecondbrain.dev/privacy/model/). Suche und Graph laufen demnach auf Ihrem Rechner. Zwei Agentenwerkzeuge können diesen Filter umgehen, und die Websuche geht online.",
        bullets: [
          "MIT-Lizenz und kostenlos; der verbundene KI-Anbieter kann seine eigene Nutzung berechnen.",
          "Läuft in Obsidian unter Windows, macOS, Linux, iOS und Android.",
          "Neueste Version: 2.8.1, veröffentlicht am 23. Dezember 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Smart Second Brain holen",
        anchor: "get-it"
      },
      {
        label: "Smart Second Brain mit Ollama einrichten",
        anchor: "setup"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-smart-second-brain"
      },
      {
        label: "Anbieter und Modi",
        anchor: "providers-and-modes"
      },
      {
        label: "Wofür Sie es nutzen können",
        anchor: "usage"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler bei der Einrichtung",
        anchor: "common-mistakes"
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
            text: "Smart Second Brain ist ein kostenloses Obsidian-Plugin unter MIT-Lizenz zum Suchen, Gruppieren und Chatten mit Ihren Notizen."
          },
          {
            type: "plain-terms",
            text: "Sie installieren es über die Community-Plugins von Obsidian. Suche und Graph funktionieren sofort, und der Agent arbeitet, sobald Sie einen KI-Anbieter hinzufügen, der auch lokal auf Ihrem Computer laufen kann."
          }
        ],
        items: [
          "Lizenz: MIT; das Urheberrecht liegt laut LICENSE-Datei bei den Autoren Leo310 und nicobrauchtgit.",
          "Suche und Graph brauchen keinen KI-Anbieter; die Suche nach Bedeutung braucht ein Embedding-Modell.",
          "Lokale Anbieter: Ollama, oMLX und LM Studio; Cloud-Anbieter sind unter anderem OpenAI, Anthropic und Gemini.",
          "Vom Agenten vorgeschlagene Änderungen warten in einer Prüfwarteschlange, bis Sie sie annehmen.",
          "Neueste Version: 2.8.1, veröffentlicht am 23. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension stützt sich auf das Repository, die Projektdokumentation und die Release-Notes."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Smart Second Brain bekommen",
        content: [
          "**Installieren Sie Smart Second Brain über die Community-Plugins von Obsidian und aktivieren Sie es.** Die Release-Dateien sind die Plugin-Dateien (main.js, manifest.json, styles.css); Beta-Builds lassen sich über BRAT installieren, einen separaten Installer gibt es nicht."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            Angebot: "In Obsidian installieren",
            Link: "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            Angebot: "Releases",
            Link: "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            Angebot: "Installationsanleitung",
            Link: "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            Angebot: "Datenschutzmodell",
            Link: "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        note: "Das Manifest beschränkt das Plugin nicht auf den Desktop. Laut Installationsanleitung läuft es mit Obsidian 1.11.4 oder neuer auf Desktop und Mobilgerät, und das Indexieren eines großen Vaults ist auf Handy oder Tablet spürbar langsamer."
      },
      setup: {
        id: "setup",
        title: "Smart Second Brain mit Ollama einrichten",
        content: [
          "**Sie brauchen Obsidian 1.11.4 oder neuer, für einen vollständig lokalen Agenten zusätzlich Ollama.** Das Projekt nennt keine Mindestwerte für RAM oder GPU und bezeichnet qwen3-embedding:0.6b als gut laptoptauglich ([Anbieter-Anleitung](https://smartsecondbrain.dev/start/providers/))."
        ],
        numberedItems: [
          "In Obsidian unter Einstellungen, Community-Plugins den eingeschränkten Modus ausschalten.",
          "Auf Durchsuchen klicken, Smart Second Brain suchen, installieren und aktivieren.",
          "Search notes und Open smart graph über die Befehlspalette testen; ein Anbieter ist nicht nötig.",
          "Ollama installieren und ein Chat- und ein Embedding-Modell laden: `ollama pull llama3.1 && ollama pull qwen3-embedding:0.6b`.",
          "In den Plugin-Einstellungen einen Ollama-Anbieter anlegen (Standardadresse `http://localhost:11434`).",
          "Unter Search einen Embedding-Index anlegen und den ersten Indexlauf abwarten.",
          "Private Notizen oder Ordner markieren, bevor Sie einen Cloud-Anbieter hinzufügen."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Smart Second Brain"
        ],
        rows: [
          {
            Merkmal: "Version",
            "Smart Second Brain": "2.8.1"
          },
          {
            Merkmal: "Veröffentlicht",
            "Smart Second Brain": "23. Dezember 2026"
          },
          {
            Merkmal: "Letzter Commit auf main",
            "Smart Second Brain": "23. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            "Smart Second Brain": "MIT"
          },
          {
            Merkmal: "Plattform",
            "Smart Second Brain": "Obsidian unter Windows, macOS, Linux, iOS, Android"
          },
          {
            Merkmal: "Preis",
            "Smart Second Brain": "Kostenlos"
          },
          {
            Merkmal: "Vorabversionen",
            "Smart Second Brain": "Über BRAT"
          }
        ]
      },
      whatIs: {
        id: "what-is-smart-second-brain",
        title: "Was Smart Second Brain kann",
        content: [
          "**Smart Second Brain verbindet Suche, Themengraph und Agent in Obsidian.** Die Suche kombiniert Stichwortabgleich mit Bedeutung, und der Graph gruppiert Notizen aus Links, Tags und Text zu Themen.",
          "Der Agent kann Notizen lesen und schreiben, daraus Diagramme und Dashboards als Widgets zeichnen und Skills, Gedächtnis und MCP-Server nutzen. Version 2.8.1 bringt neue Wege, auf dem Mobilgerät einen Chat zu starten.",
          "Die Oberfläche folgt der Sprache von Obsidian in elf Sprachen; laut FAQ sind die Übersetzungen bisher maschinell erstellt."
        ]
      },
      details: {
        id: "providers-and-modes",
        title: "Anbieter und Modi",
        content: [
          "**Smart Second Brain bringt kein eigenes Modell mit; Sie fügen einen Anbieter hinzu, und mehrere lassen sich einrichten und pro Chat wechseln.** Die Anbieterseite listet lokale und Cloud-Optionen und sagt, dass sich die meisten Dienste mit OpenAI-API ergänzen lassen."
        ],
        columns: [
          "Teil",
          "Laut Projekt",
          "Grenze"
        ],
        rows: [
          {
            Teil: "Suche",
            "Laut Projekt": "Stichwortsuche funktioniert sofort; die Suche nach Bedeutung braucht ein Embedding-Modell",
            Grenze: "Große Vaults werden am Handy langsam indexiert"
          },
          {
            Teil: "Smart Graph",
            "Laut Projekt": "Gruppiert Notizen zu Themen ohne Anbieter",
            Grenze: "Qualität hängt von Ihrem Vault ab"
          },
          {
            Teil: "Agent",
            "Laut Projekt": "Braucht einen Chat-Anbieter; Änderungen warten auf Freigabe",
            Grenze: "Qualität hängt vom Modell ab"
          },
          {
            Teil: "Anbieter",
            "Laut Projekt": "Lokal: Ollama, oMLX, LM Studio; Cloud: OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            Grenze: "Cloud-Anbieter gelten standardmäßig als nicht vertrauenswürdig"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Wofür Sie es nutzen können",
        items: [
          "**Notizen nach Bedeutung finden:** Search notes öffnen und mit Tab zur semantischen Suche wechseln, sobald ein Embedding-Index existiert.",
          "**Themen sehen:** Der Smart Graph gruppiert Notizen nach Links, Tags und Text.",
          "**Den Vault befragen:** Der Agent antwortet mit Links auf die genutzten Notizen.",
          "**Änderungen prüfen:** Vorschläge des Agenten erscheinen als Diff und warten auf Ihre Freigabe.",
          "**Widgets bauen:** Diagramme und Dashboards aus Ihren Notizen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Projekt laufen Suche und Graph auf Ihrem Rechner; Notizinhalte können ihn über einen von Ihnen eingerichteten Cloud-Anbieter für Chat oder Embeddings verlassen.**"
        ],
        items: [
          "Jede Notiz und jeder Ordner kann privat sein; das Plugin sperrt private Notizen für nicht vertrauenswürdige Anbieter, und ein Vault kann standardmäßig privat oder öffentlich sein.",
          "Zwei Wege umgehen den Privatfilter, laut [Seite zu vertrauenswürdigen Anbietern](https://smartsecondbrain.dev/privacy/trusted-providers/): aktivierte Plugin-Integrationen und `execute_javascript`, bei Agenten mit dem Skill explore-vault standardmäßig an. Bei sensiblen Notizen und Cloud-Anbieter schalten Sie es im Tools-Menü des Agenten aus.",
          "Lokale Anbieter gelten standardmäßig als vertrauenswürdig, Cloud-Anbieter als nicht vertrauenswürdig; ein eigener Endpunkt ist es nicht, bis Sie ihn als vertrauenswürdig markieren.",
          "Laut README gibt es keine Telemetrie und eine tägliche Update-Prüfung bei GitHub, die nichts über Sie sendet; die Web-Werkzeuge des Agenten und eigene MCP-Server sind weitere Verbindungen.",
          "Frühere Chatnachrichten können private Inhalte enthalten; das Plugin warnt, bevor ein solcher Chat zu einem nicht vertrauenswürdigen Anbieter wechselt.",
          "Dateinamen von Notizen gelten als Inhalt, deshalb rät die Dokumentation, ganze Ordner privat zu markieren statt einzelner Dateien.",
          "Die Autoren sind zwei Einzelpersonen aus der LICENSE-Datei."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler bei der Einrichtung",
        items: [
          "**Chat ohne Modell erwarten.** Suche und Graph brauchen keins, der Agent braucht ein Chat-Modell.",
          "**Kein Embedding-Index.** Ohne ihn findet die Suche Wörter, nicht Bedeutungen.",
          "**Eigenen lokalen Server nutzen und private Notizen vermissen.** Ein eigener Endpunkt, etwa llama.cpp, gilt als nicht vertrauenswürdig, bis Sie ihn markieren.",
          "**Einen stdio-MCP-Server eintragen.** Das Plugin verbindet sich mit MCP-Servern nur über HTTP.",
          "**Auf einen toten Endpunkt warten.** Jede Anfrage bricht nach 60 Sekunden ab; prüfen Sie, ob der Server läuft und die Adresse stimmt."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Smart Second Brain im Vergleich",
        content: [
          "Diese Obsidian-Plugins stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "Smart Second Brain",
            "Wählen, wenn": "Sie Suche, Themengraph und einen Agenten mit lokalen Modellen auf Desktop und Mobilgerät möchten",
            Preis: "Kostenlos"
          },
          {
            Tool: "[Copilot for Obsidian](/de/power-local-llm/copilot-for-obsidian-review)",
            "Wählen, wenn": "Sie ein Chat-Plugin für lokale Modelle möchten",
            Preis: "Kostenlos"
          },
          {
            Tool: "[Smart Connections](/de/power-local-llm/smart-connections-review)",
            "Wählen, wenn": "Sie semantische Suche und verwandte Notizen möchten",
            Preis: "Kostenlos"
          },
          {
            Tool: "[Note Companion](/de/power-local-llm/note-companion-review)",
            "Wählen, wenn": "Sie Ordnen und Transkription über Cloud-Tarif oder eigenen Server möchten",
            Preis: "Bezahlter Cloud-Tarif; Selbsthosting kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Smart Second Brain kostenlos?",
            a: "Das Plugin steht unter MIT-Lizenz und ist kostenlos. Ein Cloud-KI-Anbieter, den Sie verbinden, kann separat abrechnen, während lokale Anbieter wie Ollama Ihre eigene Hardware nutzen."
          },
          {
            q: "Funktioniert es ohne KI-Anbieter?",
            a: "Suche und Smart Graph funktionieren laut README ohne Anbieter. Der Agent braucht einen Chat-Anbieter, und die Suche nach Bedeutung braucht ein Embedding-Modell."
          },
          {
            q: "Läuft es in Obsidian mobil?",
            a: "Ja. Das Manifest kennzeichnet es nicht als Desktop-only, und die Installationsanleitung beschreibt Suche, Graph und Agenten auf beiden. Das Indexieren eines großen Vaults ist am Handy langsamer."
          },
          {
            q: "Welche lokalen Modelle nutzt es?",
            a: "Als lokale Anbieter sind Ollama, oMLX und LM Studio aufgeführt. Die FAQ empfiehlt, ein leistungsfähiges Ollama-Chatmodell mit einem starken Embedding-Modell wie qwen3-embedding:0.6b zu kombinieren."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Smart Second Brain eignet sich für Obsidian-Nutzer, die Suche, Themengraph und einen notizkundigen Agenten kostenlos wollen und lokale Anbieter als Option nutzen können.",
          "Zu beachten: Die Qualität des Agenten hängt vom verbundenen Modell ab, die Übersetzungen sind maschinell, und ein Handy indexiert große Vaults langsam."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, Lizenz und Manifest.",
          "[Releases](https://github.com/s2b-dev/smart-second-brain/releases) — Versionen 2.7.1 bis 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — Plugin-Eintrag.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — lokale und Cloud-Anbieter.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — was Ihren Rechner verlässt.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — Grenzen und Sprachen.",
          "[Vertrauenswürdige Anbieter](https://smartsecondbrain.dev/privacy/trusted-providers/) — was der Privatfilter sperrt und was ihn umgeht.",
          "[Fehlerbehebung](https://smartsecondbrain.dev/help/troubleshooting/) — häufige Probleme.",
          "[Release 2.8.1](https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.1) — neueste Version, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale KI-Wissenssuche im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared) — Notiz- und Dokumentenwerkzeuge nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/smart-second-brain-review-hero-es.webp",
    title: "Reseña de Smart Second Brain: busca en Obsidian ya",
    seoTitle: "Reseña de Smart Second Brain: busca en Obsidian ya",
    intro: "Smart Second Brain es un plugin gratuito de Obsidian con licencia MIT que añade búsqueda por significado, un grafo que agrupa las notas por temas y un agente de IA que lee y edita tus notas. Funciona en Obsidian de escritorio y móvil y puede usar proveedores locales como Ollama o proveedores en la nube. Esta reseña cubre proveedores, filtros de privacidad y límites.",
    metaDescription: "Smart Second Brain añade a Obsidian búsqueda y grafo de temas sin proveedor de IA, y un agente para Ollama, LM Studio o la nube. Instalación y privacidad.",
    twitterDescription: "Reseña de Smart Second Brain: búsqueda y grafo de temas sin proveedor de IA y un agente de chat local o en la nube en Obsidian.",
    audience: "Usuarios de Obsidian que quieren buscar y conversar con su bóveda, mantener las notas en su equipo cuando sea posible y saber qué envía cada configuración.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "smart second brain review",
    targetKeywords: [
      "reseña smart second brain",
      "smart second brain obsidian",
      "plugin ia obsidian ollama",
      "chatear con bóveda de obsidian en local",
      "plugin grafo de conocimiento obsidian"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Smart Second Brain es un plugin gratuito de Obsidian cuya búsqueda y Smart Graph funcionan al instante sin proveedor de IA, según su [README](https://github.com/s2b-dev/smart-second-brain#readme).** Tiene licencia MIT, funciona en escritorio y móvil y suma un agente cuando conectas un proveedor local como Ollama o uno en la nube.",
    quickAnswerTop: {
      es: {
        question: "¿Smart Second Brain envía mis notas a la nube?",
        answer: "Solo si conectas un proveedor en la nube, y entonces solo las notas no privadas, según la [página de privacidad del proyecto](https://smartsecondbrain.dev/privacy/model/), que indica que la búsqueda y el grafo se ejecutan en tu equipo. Dos herramientas del agente pueden saltarse ese filtro, y la búsqueda web sale a internet.",
        bullets: [
          "Licencia MIT y gratis; el proveedor de IA que conectes puede cobrar por su propio uso.",
          "Funciona en Obsidian para Windows, macOS, Linux, iOS y Android.",
          "Última versión: 2.8.1, publicada el 23 de diciembre de 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Smart Second Brain",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Smart Second Brain con Ollama",
        anchor: "setup"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-smart-second-brain"
      },
      {
        label: "Proveedores y modos",
        anchor: "providers-and-modes"
      },
      {
        label: "Qué puedes hacer con él",
        anchor: "usage"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Errores habituales de configuración",
        anchor: "common-mistakes"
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
            text: "Smart Second Brain es un plugin gratuito de Obsidian con licencia MIT para buscar, agrupar y conversar con tus notas."
          },
          {
            type: "plain-terms",
            text: "Lo instalas desde los plugins de la comunidad de Obsidian. La búsqueda y el grafo funcionan enseguida, y el agente empieza a trabajar cuando añades un proveedor de IA, que puede ser local en tu propio equipo."
          }
        ],
        items: [
          "Licencia: MIT; los derechos pertenecen a los autores Leo310 y nicobrauchtgit, según el archivo LICENSE.",
          "La búsqueda y el grafo no necesitan proveedor de IA; la búsqueda por significado necesita un modelo de embeddings.",
          "Proveedores locales: Ollama, oMLX y LM Studio; entre los proveedores en la nube están OpenAI, Anthropic y Gemini.",
          "Las ediciones que propone el agente esperan en una cola de revisión hasta que las aceptes.",
          "Última versión: 2.8.1, publicada el 23 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas propias: esta reseña se basa en el repositorio, la documentación del proyecto y las notas de versión."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Smart Second Brain",
        content: [
          "**Instala Smart Second Brain desde los plugins de la comunidad de Obsidian y actívalo.** Los archivos de la versión son los del plugin (main.js, manifest.json, styles.css); las versiones beta se instalan con BRAT y no hay un instalador aparte."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            Elemento: "Instalar en Obsidian",
            Enlace: "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            Elemento: "Guía de instalación",
            Enlace: "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            Elemento: "Modelo de privacidad",
            Enlace: "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        note: "El manifiesto no limita el plugin al escritorio. Según la guía de instalación, funciona con Obsidian 1.11.4 o posterior en escritorio y móvil, y indexar una bóveda grande es claramente más lento en un teléfono o tableta."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Smart Second Brain con Ollama",
        content: [
          "**Necesitas Obsidian 1.11.4 o superior y, para un agente totalmente local, Ollama.** El proyecto no fija un mínimo de RAM ni de GPU y considera qwen3-embedding:0.6b cómodo en un portátil ([guía de proveedores](https://smartsecondbrain.dev/start/providers/))."
        ],
        numberedItems: [
          "En Obsidian, abre Ajustes, Plugins de la comunidad y desactiva el modo restringido.",
          "Pulsa Explorar, busca Smart Second Brain, instálalo y actívalo.",
          "Prueba Search notes y Open smart graph desde la paleta de comandos; no hace falta proveedor.",
          "Instala Ollama y descarga un modelo de chat y otro de embeddings: `ollama pull llama3.1 && ollama pull qwen3-embedding:0.6b`.",
          "En los ajustes del plugin, añade un proveedor Ollama (dirección por defecto `http://localhost:11434`).",
          "En Search, crea un índice de embeddings y espera la primera indexación.",
          "Marca las notas o carpetas privadas antes de añadir un proveedor en la nube."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Smart Second Brain"
        ],
        rows: [
          {
            Atributo: "Versión",
            "Smart Second Brain": "2.8.1"
          },
          {
            Atributo: "Publicada",
            "Smart Second Brain": "23 de diciembre de 2026"
          },
          {
            Atributo: "Último commit en main",
            "Smart Second Brain": "23 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            "Smart Second Brain": "MIT"
          },
          {
            Atributo: "Plataforma",
            "Smart Second Brain": "Obsidian en Windows, macOS, Linux, iOS, Android"
          },
          {
            Atributo: "Precio",
            "Smart Second Brain": "Gratis"
          },
          {
            Atributo: "Versiones previas",
            "Smart Second Brain": "Mediante BRAT"
          }
        ]
      },
      whatIs: {
        id: "what-is-smart-second-brain",
        title: "Qué hace Smart Second Brain",
        content: [
          "**Smart Second Brain combina búsqueda, grafo de temas y agente dentro de Obsidian.** La búsqueda mezcla coincidencia de palabras clave con significado, y el grafo agrupa las notas en temas a partir de enlaces, etiquetas y texto.",
          "El agente puede leer y escribir notas, dibujar gráficos y paneles a partir de ellas como widgets y usar habilidades, memoria y servidores MCP. La versión 2.8.1 añade nuevas formas de abrir un chat en el móvil.",
          "La interfaz sigue el idioma de Obsidian en once idiomas; las preguntas frecuentes indican que las traducciones son por ahora automáticas."
        ]
      },
      details: {
        id: "providers-and-modes",
        title: "Proveedores y modos",
        content: [
          "**Smart Second Brain no trae modelo propio; añades un proveedor, y puedes configurar varios y cambiar entre ellos en cada chat.** La página de proveedores enumera opciones locales y en la nube y dice que se pueden añadir la mayoría de los servicios que hablan la API de OpenAI."
        ],
        columns: [
          "Parte",
          "Qué dice el proyecto",
          "Límite"
        ],
        rows: [
          {
            Parte: "Búsqueda",
            "Qué dice el proyecto": "La búsqueda por palabras clave funciona al instante; la búsqueda por significado necesita un modelo de embeddings",
            "Límite": "Las bóvedas grandes se indexan despacio en móvil"
          },
          {
            Parte: "Smart Graph",
            "Qué dice el proyecto": "Agrupa las notas en temas sin necesitar proveedor",
            "Límite": "La calidad depende de tu bóveda"
          },
          {
            Parte: "Agente",
            "Qué dice el proyecto": "Necesita un proveedor de chat; las ediciones esperan aprobación",
            "Límite": "La calidad depende del modelo"
          },
          {
            Parte: "Proveedores",
            "Qué dice el proyecto": "Locales: Ollama, oMLX, LM Studio; nube: OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            "Límite": "Los de la nube no son de confianza por defecto"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Qué puedes hacer con él",
        items: [
          "**Encontrar una nota por su sentido:** abre Search notes y pulsa Tab para la búsqueda semántica cuando exista un índice.",
          "**Ver tus temas:** el Smart Graph agrupa las notas por enlaces, etiquetas y texto.",
          "**Preguntar a tu bóveda:** el agente responde con enlaces a las notas usadas.",
          "**Revisar cambios:** las propuestas del agente aparecen como diff y esperan tu aprobación.",
          "**Crear widgets:** gráficos y paneles a partir de tus notas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según el proyecto, la búsqueda y el grafo se ejecutan en tu equipo; el contenido de las notas puede salir a través de un proveedor en la nube de chat o embeddings que configures.**"
        ],
        items: [
          "Cada nota o carpeta puede ser privada; el plugin bloquea las notas privadas para proveedores no de confianza, y una bóveda puede ser privada o pública por defecto.",
          "Dos vías evitan el filtro de privacidad, según la [página de proveedores de confianza](https://smartsecondbrain.dev/privacy/trusted-providers/): las integraciones de plugins que actives y `execute_javascript`, activo por defecto en los agentes con la habilidad explore-vault. Con notas sensibles y un proveedor en la nube, desactívalo en el menú Tools del agente.",
          "Los proveedores locales son de confianza por defecto y los de la nube no; un endpoint personalizado no lo es hasta que lo marques como de confianza.",
          "El README indica que no hay telemetría y que una comprobación diaria de actualizaciones en GitHub no envía nada sobre ti; las herramientas web del agente y los servidores MCP que añadas son otras conexiones.",
          "Los mensajes anteriores de un chat pueden contener contenido privado; el plugin avisa antes de que ese chat pase a un proveedor no de confianza.",
          "Los nombres de archivo de las notas cuentan como contenido, por eso la documentación aconseja marcar carpetas enteras como privadas en lugar de archivos sueltos.",
          "Los autores son dos personas que figuran en el archivo LICENSE."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales de configuración",
        items: [
          "**Esperar chat sin modelo.** La búsqueda y el grafo no lo necesitan; el agente sí necesita un modelo de chat.",
          "**Sin índice de embeddings.** Sin él, la búsqueda encuentra palabras, no significados.",
          "**Usar un servidor local propio y no ver notas privadas.** Un endpoint personalizado, como llama.cpp, no es de confianza hasta que lo marques.",
          "**Añadir un servidor MCP stdio.** El plugin solo se conecta a servidores MCP por HTTP.",
          "**Esperar a un endpoint caído.** Cada petición falla a los 60 segundos; comprueba que el servidor funciona y la dirección."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Smart Second Brain frente a alternativas",
        content: [
          "Estos plugins de Obsidian también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Smart Second Brain",
            "Elígela si": "Quieres búsqueda, grafo de temas y un agente con modelos locales, en escritorio y móvil",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Copilot for Obsidian](/es/power-local-llm/copilot-for-obsidian-review)",
            "Elígela si": "Quieres un plugin de chat para modelos locales",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Smart Connections](/es/power-local-llm/smart-connections-review)",
            "Elígela si": "Quieres búsqueda semántica y notas relacionadas",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Note Companion](/es/power-local-llm/note-companion-review)",
            "Elígela si": "Quieres organizar y transcribir con un plan en la nube o tu propio servidor",
            Precio: "Plan de pago en la nube; autoalojamiento gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Smart Second Brain es gratis?",
            a: "El plugin tiene licencia MIT y es gratis. Un proveedor de IA en la nube que conectes puede cobrar aparte, mientras que los proveedores locales como Ollama usan tu propio hardware."
          },
          {
            q: "¿Funciona sin proveedor de IA?",
            a: "La búsqueda y el Smart Graph funcionan sin proveedor, según el README. El agente necesita un proveedor de chat y la búsqueda por significado necesita un modelo de embeddings."
          },
          {
            q: "¿Funciona en Obsidian móvil?",
            a: "Sí. El manifiesto no lo marca como solo de escritorio y la guía de instalación describe búsqueda, grafo y agentes en ambos. Indexar una bóveda grande es más lento en un teléfono."
          },
          {
            q: "¿Qué modelos locales usa?",
            a: "Los proveedores locales indicados son Ollama, oMLX y LM Studio. Las preguntas frecuentes sugieren combinar un modelo de chat capaz de Ollama con un buen modelo de embeddings como qwen3-embedding:0.6b."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Smart Second Brain encaja con usuarios de Obsidian que quieren búsqueda, grafo de temas y un agente que conoce las notas, gratis y con proveedores locales como opción.",
          "A tener en cuenta: la calidad del agente depende del modelo que conectes, las traducciones son automáticas y un teléfono indexa despacio las bóvedas grandes."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, licencia y manifiesto.",
          "[Versiones](https://github.com/s2b-dev/smart-second-brain/releases) — versiones 2.7.1 a 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — ficha del plugin.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — proveedores locales y en la nube.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — qué sale de tu equipo.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — límites e idiomas.",
          "[Proveedores de confianza](https://smartsecondbrain.dev/privacy/trusted-providers/) — qué bloquea el filtro y qué lo evita.",
          "[Solución de problemas](https://smartsecondbrain.dev/help/troubleshooting/) — problemas habituales.",
          "[Versión 2.8.1](https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.1) — última versión, consultada el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Búsqueda de conocimiento con IA local: comparativa](/es/power-local-llm/local-llm-knowledge-retrieval-compared) — herramientas de notas y documentos lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/smart-second-brain-review-hero-fr.webp",
    title: "Avis Smart Second Brain : recherche Obsidian immédiate",
    seoTitle: "Avis Smart Second Brain : recherche Obsidian immédiate",
    intro: "Smart Second Brain est un plugin Obsidian gratuit sous licence MIT qui ajoute une recherche par le sens, un graphe regroupant les notes par thèmes et un agent d’IA qui lit et modifie vos notes. Il fonctionne dans Obsidian sur ordinateur et mobile et peut utiliser des fournisseurs locaux comme Ollama ou des fournisseurs cloud. Ce test couvre les fournisseurs, les filtres de confidentialité et les limites.",
    metaDescription: "Smart Second Brain ajoute à Obsidian recherche et graphe de thèmes sans fournisseur d’IA, plus un agent pour Ollama, LM Studio ou le cloud. Vie privée.",
    twitterDescription: "Avis Smart Second Brain : recherche et graphe de thèmes sans fournisseur d’IA, plus un agent de chat local ou cloud dans Obsidian.",
    audience: "Utilisateurs d’Obsidian qui veulent chercher dans leur coffre et dialoguer avec lui, garder leurs notes sur leur machine quand c’est possible et savoir ce que chaque configuration envoie.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "smart second brain review",
    targetKeywords: [
      "test smart second brain",
      "smart second brain obsidian",
      "plugin ia obsidian ollama",
      "dialoguer avec son coffre obsidian en local",
      "plugin graphe de connaissances obsidian"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Smart Second Brain est un plugin Obsidian gratuit dont la recherche et le Smart Graph fonctionnent tout de suite sans fournisseur d’IA, selon son [README](https://github.com/s2b-dev/smart-second-brain#readme).** Sous licence MIT, il tourne sur ordinateur et mobile et ajoute un agent dès que vous connectez un fournisseur local comme Ollama ou un service cloud.",
    quickAnswerTop: {
      fr: {
        question: "Smart Second Brain envoie-t-il mes notes dans le cloud ?",
        answer: "Seulement si vous connectez un fournisseur cloud, et alors uniquement les notes non privées, selon la [page confidentialité du projet](https://smartsecondbrain.dev/privacy/model/), pour qui la recherche et le graphe tournent sur votre machine. Deux outils de l’agent peuvent contourner ce filtre, et la recherche web va en ligne.",
        bullets: [
          "Licence MIT et gratuit ; le fournisseur d’IA connecté peut facturer sa propre utilisation.",
          "Fonctionne dans Obsidian sous Windows, macOS, Linux, iOS et Android.",
          "Dernière version : 2.8.1, publiée le 23 décembre 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Smart Second Brain",
        anchor: "get-it"
      },
      {
        label: "Configurer Smart Second Brain avec Ollama",
        anchor: "setup"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce qu’il fait",
        anchor: "what-is-smart-second-brain"
      },
      {
        label: "Fournisseurs et modes",
        anchor: "providers-and-modes"
      },
      {
        label: "Ce que vous pouvez en faire",
        anchor: "usage"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Erreurs de configuration fréquentes",
        anchor: "common-mistakes"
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
            text: "Smart Second Brain est un plugin Obsidian gratuit sous licence MIT pour chercher, regrouper et dialoguer avec vos notes."
          },
          {
            type: "plain-terms",
            text: "Vous l’installez depuis les plugins communautaires d’Obsidian. La recherche et le graphe fonctionnent tout de suite, et l’agent travaille dès que vous ajoutez un fournisseur d’IA, qui peut être local sur votre ordinateur."
          }
        ],
        items: [
          "Licence : MIT ; le copyright appartient aux auteurs Leo310 et nicobrauchtgit, d’après le fichier LICENSE.",
          "La recherche et le graphe n’exigent aucun fournisseur d’IA ; la recherche par le sens exige un modèle d’embeddings.",
          "Fournisseurs locaux : Ollama, oMLX et LM Studio ; parmi les fournisseurs cloud figurent OpenAI, Anthropic et Gemini.",
          "Les modifications proposées par l’agent attendent dans une file de relecture jusqu’à ce que vous les acceptiez.",
          "Dernière version : 2.8.1, publiée le 23 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet avis repose sur le dépôt, la documentation du projet et les notes de version."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Smart Second Brain",
        content: [
          "**Installez Smart Second Brain depuis les plugins communautaires d’Obsidian et activez-le.** Les fichiers de la version sont ceux du plugin (main.js, manifest.json, styles.css) ; les versions bêta s’installent via BRAT, et il n’existe pas d’installateur séparé."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            "Élément": "Installer dans Obsidian",
            Lien: "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            "Élément": "Versions",
            Lien: "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            "Élément": "Code source",
            Lien: "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            "Élément": "Guide d’installation",
            Lien: "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            "Élément": "Modèle de confidentialité",
            Lien: "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        note: "Le manifeste ne limite pas le plugin au bureau. Selon le guide d’installation, il fonctionne avec Obsidian 1.11.4 ou plus récent sur ordinateur et mobile, et l’indexation d’un grand coffre est nettement plus lente sur téléphone ou tablette."
      },
      setup: {
        id: "setup",
        title: "Configurer Smart Second Brain avec Ollama",
        content: [
          "**Il faut Obsidian 1.11.4 ou plus récent, et Ollama pour un agent entièrement local.** Le projet n’annonce aucun minimum de RAM ou de GPU et juge qwen3-embedding:0.6b confortable sur un portable ([guide des fournisseurs](https://smartsecondbrain.dev/start/providers/))."
        ],
        numberedItems: [
          "Dans Obsidian, ouvrez Paramètres, Modules complémentaires et désactivez le mode restreint.",
          "Parcourez, cherchez Smart Second Brain, installez-le et activez-le.",
          "Essayez Search notes et Open smart graph depuis la palette de commandes ; aucun fournisseur n’est requis.",
          "Installez Ollama et téléchargez un modèle de chat et un modèle d’embeddings : `ollama pull llama3.1 && ollama pull qwen3-embedding:0.6b`.",
          "Dans les réglages du plugin, ajoutez un fournisseur Ollama (adresse par défaut `http://localhost:11434`).",
          "Dans Search, ajoutez un index d’embeddings et attendez la première indexation.",
          "Marquez les notes ou dossiers privés avant d’ajouter un fournisseur cloud."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Smart Second Brain"
        ],
        rows: [
          {
            "Critère": "Version",
            "Smart Second Brain": "2.8.1"
          },
          {
            "Critère": "Publiée le",
            "Smart Second Brain": "23 décembre 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            "Smart Second Brain": "23 décembre 2026"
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
            "Critère": "Préversions",
            "Smart Second Brain": "Via BRAT"
          }
        ]
      },
      whatIs: {
        id: "what-is-smart-second-brain",
        title: "Ce que fait Smart Second Brain",
        content: [
          "**Smart Second Brain réunit recherche, graphe de thèmes et agent dans Obsidian.** La recherche combine correspondance de mots-clés et sens, et le graphe regroupe les notes en thèmes à partir des liens, des étiquettes et du texte.",
          "L’agent peut lire et écrire des notes, en tirer des graphiques et des tableaux de bord sous forme de widgets, et utiliser des compétences, une mémoire et des serveurs MCP. La version 2.8.1 ajoute de nouvelles façons de lancer un chat sur mobile.",
          "L’interface suit la langue d’Obsidian dans onze langues ; la FAQ indique que les traductions sont pour l’instant automatiques."
        ]
      },
      details: {
        id: "providers-and-modes",
        title: "Fournisseurs et modes",
        content: [
          "**Smart Second Brain n’apporte pas de modèle propre ; vous ajoutez un fournisseur, et plusieurs peuvent être configurés et changés à chaque conversation.** La page des fournisseurs liste des options locales et cloud et indique que la plupart des services compatibles avec l’API OpenAI peuvent être ajoutés."
        ],
        columns: [
          "Élément",
          "Ce que dit le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Recherche",
            "Ce que dit le projet": "La recherche par mots-clés fonctionne tout de suite ; la recherche par le sens exige un modèle d’embeddings",
            Limite: "Les gros coffres s’indexent lentement sur mobile"
          },
          {
            "Élément": "Smart Graph",
            "Ce que dit le projet": "Regroupe les notes en thèmes sans fournisseur",
            Limite: "La qualité dépend de votre coffre"
          },
          {
            "Élément": "Agent",
            "Ce que dit le projet": "Exige un fournisseur de chat ; les modifications attendent votre validation",
            Limite: "La qualité dépend du modèle"
          },
          {
            "Élément": "Fournisseurs",
            "Ce que dit le projet": "Locaux : Ollama, oMLX, LM Studio ; cloud : OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            Limite: "Les fournisseurs cloud sont non fiables par défaut"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Ce que vous pouvez en faire",
        items: [
          "**Retrouver une note par le sens :** ouvrez Search notes et appuyez sur Tab pour la recherche sémantique une fois l’index créé.",
          "**Voir vos thèmes :** le Smart Graph regroupe les notes selon les liens, les tags et le texte.",
          "**Interroger le coffre :** l’agent répond avec des liens vers les notes utilisées.",
          "**Relire les modifications :** les propositions de l’agent s’affichent en diff et attendent votre accord.",
          "**Créer des widgets :** graphiques et tableaux de bord tirés de vos notes."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon le projet, la recherche et le graphe tournent sur votre machine ; le contenu des notes peut en sortir via un fournisseur cloud de chat ou d’embeddings que vous configurez.**"
        ],
        items: [
          "Chaque note ou dossier peut être privé ; le plugin bloque les notes privées pour les fournisseurs non fiables, et un coffre peut être privé ou public par défaut.",
          "Deux voies contournent le filtre de confidentialité, selon la [page des fournisseurs fiables](https://smartsecondbrain.dev/privacy/trusted-providers/) : les intégrations de plugins activées et `execute_javascript`, actif par défaut pour les agents utilisant la compétence explore-vault. Avec des notes sensibles et un fournisseur cloud, désactivez-le dans le menu Tools de l’agent.",
          "Les fournisseurs locaux sont fiables par défaut et les fournisseurs cloud non ; un point d’accès personnalisé ne l’est pas tant que vous ne le marquez pas comme fiable.",
          "Le README annonce l’absence de télémétrie et une vérification quotidienne des mises à jour sur GitHub qui n’envoie rien sur vous ; les outils web de l’agent et les serveurs MCP ajoutés sont d’autres connexions.",
          "D’anciens messages de chat peuvent contenir du contenu privé ; le plugin avertit avant qu’un tel chat passe à un fournisseur non fiable.",
          "Les noms de fichiers comptent comme du contenu, c’est pourquoi la documentation conseille de marquer des dossiers entiers comme privés plutôt que des fichiers isolés.",
          "Les auteurs sont deux personnes citées dans le fichier LICENSE."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs de configuration fréquentes",
        items: [
          "**Attendre un chat sans modèle.** La recherche et le graphe s’en passent ; l’agent a besoin d’un modèle de chat.",
          "**Aucun index d’embeddings.** Sans lui, la recherche trouve des mots, pas du sens.",
          "**Serveur local personnalisé et notes privées absentes.** Un point d’accès personnalisé, par exemple llama.cpp, reste non fiable tant que vous ne le marquez pas.",
          "**Ajouter un serveur MCP stdio.** Le plugin ne se connecte aux serveurs MCP qu’en HTTP.",
          "**Attendre un point d’accès mort.** Chaque requête échoue après 60 secondes ; vérifiez que le serveur tourne et l’adresse."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Smart Second Brain face aux alternatives",
        content: [
          "Ces plugins Obsidian figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Smart Second Brain",
            "À choisir si": "Vous voulez recherche, graphe de thèmes et agent avec modèles locaux, sur ordinateur et mobile",
            Prix: "Gratuit"
          },
          {
            Outil: "[Copilot for Obsidian](/fr/power-local-llm/copilot-for-obsidian-review)",
            "À choisir si": "Vous voulez un plugin de chat pour modèles locaux",
            Prix: "Gratuit"
          },
          {
            Outil: "[Smart Connections](/fr/power-local-llm/smart-connections-review)",
            "À choisir si": "Vous voulez une recherche sémantique et des notes liées",
            Prix: "Gratuit"
          },
          {
            Outil: "[Note Companion](/fr/power-local-llm/note-companion-review)",
            "À choisir si": "Vous voulez ranger et transcrire via une offre cloud ou votre propre serveur",
            Prix: "Offre cloud payante ; auto-hébergement gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Smart Second Brain est-il gratuit ?",
            a: "Le plugin est sous licence MIT et gratuit. Un fournisseur d’IA cloud que vous connectez peut facturer séparément, alors que les fournisseurs locaux comme Ollama utilisent votre propre matériel."
          },
          {
            q: "Fonctionne-t-il sans fournisseur d’IA ?",
            a: "La recherche et le Smart Graph fonctionnent sans fournisseur, selon le README. L’agent exige un fournisseur de chat et la recherche par le sens exige un modèle d’embeddings."
          },
          {
            q: "Fonctionne-t-il sur Obsidian mobile ?",
            a: "Oui. Le manifeste ne le marque pas comme réservé au bureau, et le guide d’installation décrit recherche, graphe et agents sur les deux. L’indexation d’un grand coffre est plus lente sur téléphone."
          },
          {
            q: "Quels modèles locaux utilise-t-il ?",
            a: "Ollama, oMLX et LM Studio sont les fournisseurs locaux listés. La FAQ suggère d’associer un modèle de chat Ollama performant à un bon modèle d’embeddings comme qwen3-embedding:0.6b."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Smart Second Brain convient aux utilisateurs d’Obsidian qui veulent recherche, graphe de thèmes et agent connaissant les notes gratuitement, avec des fournisseurs locaux en option.",
          "À garder en tête : la qualité de l’agent dépend du modèle connecté, les traductions sont automatiques et un téléphone indexe lentement les gros coffres."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, licence et manifeste.",
          "[Versions](https://github.com/s2b-dev/smart-second-brain/releases) — versions 2.7.1 à 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — fiche du plugin.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — fournisseurs locaux et cloud.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — ce qui quitte votre machine.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — limites et langues.",
          "[Fournisseurs fiables](https://smartsecondbrain.dev/privacy/trusted-providers/) — ce que le filtre bloque et ce qui le contourne.",
          "[Dépannage](https://smartsecondbrain.dev/help/troubleshooting/) — problèmes courants.",
          "[Version 2.8.1](https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.1) — dernière version, consultée le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Recherche de connaissances en IA locale : comparatif](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) — outils de notes et de documents côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — davantage d’outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/smart-second-brain-review-hero-ja.webp",
    title: "Smart Second Brainレビュー：設定不要の検索",
    seoTitle: "Smart Second Brainレビュー：設定不要の検索",
    intro: "Smart Second Brain は MIT ライセンスの無料 Obsidian プラグインで、意味に基づく検索、ノートをトピックにまとめるグラフ、ノートを読み書きする AI エージェントを追加します。デスクトップとモバイルの Obsidian で動作し、Ollama などのローカル事業者もクラウド事業者も使えます。このレビューでは接続先、プライバシーフィルター、制限を扱います。",
    metaDescription: "Smart Second BrainはAIプロバイダーなしでObsidianに検索とトピックグラフを追加し、OllamaやLM Studio、クラウドのエージェントも使えます。導入と情報の扱いを解説。",
    twitterDescription: "Smart Second Brainレビュー：AIプロバイダーなしで使える検索とトピックグラフ、ローカルやクラウドのモデルで動くチャットエージェント。",
    audience: "Vault を検索したり Vault とチャットしたりしたい Obsidian ユーザーで、できるだけノートを自分のマシンに置いておきたく、各構成で何が外部に送られるかを知りたい方向けです。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "smart second brain review",
    targetKeywords: [
      "smart second brain レビュー",
      "smart second brain obsidian",
      "obsidian ai プラグイン ollama",
      "obsidian vault ローカル チャット",
      "obsidian ナレッジグラフ プラグイン"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Smart Second Brainは無料のObsidianプラグインで、[README](https://github.com/s2b-dev/smart-second-brain#readme)によると検索とSmart GraphはAIプロバイダーなしですぐに使えます。** MITライセンスで、デスクトップとモバイルで動き、Ollamaなどのローカルかクラウドのプロバイダーを接続するとエージェントが加わります。",
    quickAnswerTop: {
      ja: {
        question: "Smart Second Brain はノートをクラウドに送りますか？",
        answer: "クラウドの提供元を接続した場合だけで、渡るのは非公開でないノートのみです。[プロジェクトのプライバシーページ](https://smartsecondbrain.dev/privacy/model/)によると検索とグラフは手元で動きます。ただしエージェントの2つの機能はこの制限を回避でき、Web検索はインターネットに接続します。",
        bullets: [
          "MIT ライセンスで無料です。接続する AI 事業者は自社の利用分を課金する場合があります。",
          "Windows・macOS・Linux・iOS・Android の Obsidian で動作します。",
          "最新版：2.8.1（2026年12月23日公開）。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Smart Second Brainの入手",
        anchor: "get-it"
      },
      {
        label: "OllamaでSmart Second Brainを設定する手順",
        anchor: "setup"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-smart-second-brain"
      },
      {
        label: "接続先とモード",
        anchor: "providers-and-modes"
      },
      {
        label: "できること",
        anchor: "usage"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
      },
      {
        label: "設定でよくある間違い",
        anchor: "common-mistakes"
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
            text: "Smart Second Brain は、ノートの検索・グループ化・チャットができる MIT ライセンスの無料 Obsidian プラグインです。"
          },
          {
            type: "plain-terms",
            text: "Obsidian のコミュニティプラグインからインストールします。検索とグラフはすぐ使え、エージェントは AI 事業者を追加すると動作します。事業者は自分のコンピューター上のローカルなものでも構いません。"
          }
        ],
        items: [
          "ライセンス：MIT。LICENSE ファイルによると、著作権は作者の Leo310 と nicobrauchtgit が保有しています。",
          "検索とグラフに AI 事業者は不要です。意味に基づく検索には埋め込みモデルが必要です。",
          "ローカルの接続先は Ollama、oMLX、LM Studio。クラウドには OpenAI、Anthropic、Gemini などがあります。",
          "エージェントが提案した編集は、承認するまでレビューキューで待機します。",
          "最新版：2.8.1（2026年12月23日公開）。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では試していません。本レビューはリポジトリ、公式ドキュメント、リリースノートに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Smart Second Brain の入手",
        content: [
          "**Smart Second Brain は Obsidian のコミュニティプラグインからインストールして有効化します。** リリースのファイルはプラグイン本体（main.js、manifest.json、styles.css）です。ベータ版は BRAT 経由でインストールでき、別途インストーラーはありません。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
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
        note: "マニフェストはプラグインをデスクトップに限定していません。インストールガイドによると、Obsidian 1.11.4 以降のデスクトップとモバイルで動作し、大きな Vault のインデックス作成はスマートフォンやタブレットでは目に見えて遅くなります。"
      },
      setup: {
        id: "setup",
        title: "OllamaでSmart Second Brainを設定する手順",
        content: [
          "**Obsidian 1.11.4以降が必要で、完全ローカルのエージェントにはOllamaも使います。** RAMやGPUの最低要件は示されておらず、qwen3-embedding:0.6bはノートPCでも扱いやすいとされています（[プロバイダー案内](https://smartsecondbrain.dev/start/providers/)）。"
        ],
        numberedItems: [
          "Obsidianの設定からコミュニティプラグインを開き、制限モードを解除します。",
          "閲覧でSmart Second Brainを検索し、インストールして有効にします。",
          "コマンドパレットからSearch notesとOpen smart graphを試します。プロバイダーは不要です。",
          "Ollamaを入れ、チャット用と埋め込み用のモデルを取得します：`ollama pull llama3.1 && ollama pull qwen3-embedding:0.6b`。",
          "プラグイン設定でOllamaプロバイダーを追加します（既定のアドレスは`http://localhost:11434`）。",
          "Searchで埋め込みインデックスを追加し、初回の作成を待ちます。",
          "クラウドを追加する前に、非公開にするノートやフォルダを指定します。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Smart Second Brain"
        ],
        rows: [
          {
            "項目": "バージョン",
            "Smart Second Brain": "2.8.1"
          },
          {
            "項目": "公開日",
            "Smart Second Brain": "2026年12月23日"
          },
          {
            "項目": "main の最終コミット",
            "Smart Second Brain": "2026年12月23日"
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
            "Smart Second Brain": "BRAT経由"
          }
        ]
      },
      whatIs: {
        id: "what-is-smart-second-brain",
        title: "Smart Second Brain のできること",
        content: [
          "**Smart Second Brain は、Obsidian の中で検索、トピックグラフ、エージェントを組み合わせます。** 検索はキーワード一致と意味を組み合わせ、グラフはリンク・タグ・本文からノートをトピックにまとめます。",
          "エージェントはノートを読み書きし、そこからウィジェットとしてグラフやダッシュボードを描き、スキル、メモリ、MCPサーバーを使えます。バージョン2.8.1ではモバイルでチャットを始める方法が増えました。",
          "インターフェースは Obsidian の言語設定に従い、11 言語に対応します。FAQ によると、翻訳は今のところ機械翻訳です。"
        ]
      },
      details: {
        id: "providers-and-modes",
        title: "接続先とモード",
        content: [
          "**Smart Second Brain 自体はモデルを持たず、事業者を追加して使います。複数を設定して、チャットごとに切り替えられます。** 接続先ページにはローカルとクラウドの選択肢が並び、OpenAI API 互換のサービスの多くを追加できると書かれています。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "制限"
        ],
        rows: [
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
      usage: {
        id: "usage",
        title: "できること",
        items: [
          "**意味で探す：** インデックス作成後、Search notesでTabを押すと意味検索になります。",
          "**話題を俯瞰する：** Smart Graphはリンク、タグ、本文でノートをまとめます。",
          "**Vaultに質問する：** エージェントは使ったノートへのリンク付きで答えます。",
          "**編集を確認する：** 提案は差分表示され、承認するまで保存されません。",
          "**ウィジェットを作る：** ノートからグラフやダッシュボードを描きます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**プロジェクトによると検索とグラフは手元で動きます。ノートの内容は、設定したクラウドのチャットや埋め込みの提供元を通じて外に出ることがあります。**"
        ],
        items: [
          "ノートやフォルダごとに非公開にでき、プラグインは信頼しない事業者から非公開ノートを遮断します。Vault は既定を非公開にも公開にもできます。",
          "[信頼済みプロバイダーのページ](https://smartsecondbrain.dev/privacy/trusted-providers/)によると、非公開の制限を回避する経路が2つあります。有効にしたプラグイン連携と、explore-vaultスキルを使うエージェントで既定で有効な`execute_javascript`です。機密ノートとクラウドを併用する場合は、エージェントのToolsで無効にしてください。",
          "ローカルの事業者は既定で信頼され、クラウドの事業者は信頼されません。カスタムエンドポイントは、自分で信頼済みにするまで信頼されません。",
          "READMEによるとテレメトリはなく、GitHubへの毎日の更新確認は利用者の情報を送りません。エージェントのWebツールや追加したMCPサーバーは別の接続です。",
          "過去のチャットに非公開の内容が含まれる場合があり、信頼しない提供元に切り替える前にプラグインが警告します。",
          "ノートのファイル名も内容と見なされるため、ドキュメントは個別ファイルではなくフォルダ全体を非公開にするよう勧めています。",
          "作者はLICENSEファイルに記載された個人2名です。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "設定でよくある間違い",
        items: [
          "**モデルなしでチャットできると思う。** 検索とグラフは不要ですが、エージェントにはチャットモデルが必要です。",
          "**埋め込みインデックスがない。** ない場合は意味ではなく語句で検索されます。",
          "**自前のローカルサーバーで非公開ノートが見えない。** llama.cppなどのカスタムエンドポイントは、信頼済みにするまで信頼されません。",
          "**stdio形式のMCPサーバーを追加する。** 接続できるのはHTTPのMCPサーバーだけです。",
          "**応答のないエンドポイントを待つ。** 各要求は60秒で失敗します。サーバーの起動とアドレスを確認してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Smart Second Brain と代替ツールの比較",
        content: [
          "ディレクトリには次の Obsidian プラグインもあります。"
        ],
        columns: [
          "ツール",
          "こんなときに",
          "料金"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Smart Second Brain は無料ですか？",
            a: "プラグインは MIT ライセンスで無料です。接続するクラウドの AI 事業者は別途課金する場合があり、Ollama などのローカル事業者は自分のハードウェアを使います。"
          },
          {
            q: "AI 事業者なしでも使えますか？",
            a: "README によると、検索と Smart Graph は事業者なしで動作します。エージェントにはチャット用の事業者が、意味に基づく検索には埋め込みモデルが必要です。"
          },
          {
            q: "Obsidian のモバイル版でも動きますか？",
            a: "はい。マニフェストでデスクトップ専用とはされておらず、インストールガイドでも両方で検索・グラフ・エージェントが使えると説明されています。大きな Vault のインデックス作成はスマートフォンでは遅くなります。"
          },
          {
            q: "どのローカルモデルを使いますか？",
            a: "ローカルの接続先として Ollama、oMLX、LM Studio が挙げられています。FAQ は、高性能な Ollama のチャットモデルと qwen3-embedding:0.6b のような強力な埋め込みモデルの組み合わせを勧めています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Smart Second Brain は、検索・トピックグラフ・ノートを理解するエージェントを無料で使いたく、ローカルの事業者も選択肢に入れたい Obsidian ユーザーに向いています。",
          "留意点：エージェントの品質は接続するモデル次第で、翻訳は機械翻訳、大きなVaultはスマートフォンではインデックス作成が遅くなります。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README、ライセンス、マニフェスト。",
          "[リリース](https://github.com/s2b-dev/smart-second-brain/releases) — バージョン2.7.1から2.8.1。",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — プラグイン掲載ページ。",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — ローカルとクラウドの接続先。",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — マシンの外に出るもの。",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — 制限と対応言語。",
          "[信頼済みプロバイダー](https://smartsecondbrain.dev/privacy/trusted-providers/) — 制限される内容と回避経路。",
          "[トラブルシューティング](https://smartsecondbrain.dev/help/troubleshooting/) — よくある問題。",
          "[リリース2.8.1](https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.1) — 最新版（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカル AI ナレッジ検索ツール比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared) — ノート・文書ツールを並べて比較。",
          "[ローカル AI アプリディレクトリ](/ja/directory) — ほかのローカル AI ツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/smart-second-brain-review-hero-zh.webp",
    title: "Smart Second Brain 评测：开箱即用的搜索",
    seoTitle: "Smart Second Brain 评测：开箱即用的搜索",
    intro: "Smart Second Brain 是采用 MIT 许可证的免费 Obsidian 插件，提供基于语义的搜索、把笔记归入主题的图谱，以及能读写笔记的 AI 智能体。它可在桌面版和移动版 Obsidian 中运行，既能使用 Ollama 等本地服务商，也能使用云服务商。本评测涵盖服务商、隐私过滤和限制。",
    metaDescription: "Smart Second Brain 无需 AI 服务商即可为 Obsidian 添加搜索和主题图谱，并支持接入 Ollama、LM Studio 或云端模型的智能体。本文介绍安装步骤和隐私设置。",
    twitterDescription: "Smart Second Brain 评测：无需 AI 服务商即可使用搜索和主题图谱，另有支持本地或云端模型的聊天智能体。",
    audience: "想搜索笔记库并与之对话、尽量把笔记留在自己设备上，并想知道每种配置会发送什么内容的 Obsidian 用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "smart second brain review",
    targetKeywords: [
      "smart second brain 评测",
      "smart second brain obsidian",
      "obsidian ai 插件 ollama",
      "本地与 obsidian 笔记库聊天",
      "obsidian 知识图谱插件"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Smart Second Brain 是免费的 Obsidian 插件；据其 [README](https://github.com/s2b-dev/smart-second-brain#readme)，搜索和 Smart Graph 无需任何 AI 服务商即可使用。** 它采用 MIT 许可证，支持桌面端和移动端，接入 Ollama 等本地服务商或云服务商后即可使用智能体。",
    quickAnswerTop: {
      zh: {
        question: "Smart Second Brain 会把我的笔记发送到云端吗？",
        answer: "只有连接云服务商时才会，且只发送未标为私密的笔记。据[项目隐私页面](https://smartsecondbrain.dev/privacy/model/)，搜索和图谱在本机运行。但智能体有两项功能可绕过该过滤，网页搜索也会联网。",
        bullets: [
          "MIT 许可证，免费；你连接的 AI 服务商可能会对其自身用量收费。",
          "可在 Windows、macOS、Linux、iOS 和 Android 的 Obsidian 上运行。",
          "最新版本：2.8.1，发布于 2026年12月23日。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Smart Second Brain",
        anchor: "get-it"
      },
      {
        label: "用 Ollama 设置 Smart Second Brain",
        anchor: "setup"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-smart-second-brain"
      },
      {
        label: "服务商与模式",
        anchor: "providers-and-modes"
      },
      {
        label: "可以用它做什么",
        anchor: "usage"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "常见设置错误",
        anchor: "common-mistakes"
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
            text: "Smart Second Brain 是采用 MIT 许可证的免费 Obsidian 插件，用于搜索、分组并与笔记对话。"
          },
          {
            type: "plain-terms",
            text: "你通过 Obsidian 的社区插件安装它。搜索和图谱立即可用，添加 AI 服务商后智能体即可工作，服务商也可以是你自己电脑上的本地服务。"
          }
        ],
        items: [
          "许可证：MIT；根据 LICENSE 文件，版权归作者 Leo310 和 nicobrauchtgit 所有。",
          "搜索和图谱无需 AI 服务商；基于语义的搜索需要嵌入模型。",
          "本地服务商：Ollama、oMLX 和 LM Studio；云服务商包括 OpenAI、Anthropic 和 Gemini 等。",
          "智能体提出的修改会先进入审阅队列，等你接受后才生效。",
          "最新版本：2.8.1，发布于 2026年12月23日。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机测试：本评测依据代码仓库、项目文档和发布说明。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Smart Second Brain",
        content: [
          "**从 Obsidian 的社区插件安装 Smart Second Brain 并启用。** 发布文件是插件文件（main.js、manifest.json、styles.css）；测试版可通过 BRAT 安装，没有单独的安装程序。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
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
        note: "清单文件没有把插件限制为仅桌面端。安装指南称它可在 Obsidian 1.11.4 或更高版本的桌面和移动端运行，在手机或平板上为大型笔记库建立索引会明显更慢。"
      },
      setup: {
        id: "setup",
        title: "用 Ollama 设置 Smart Second Brain",
        content: [
          "**需要 Obsidian 1.11.4 或更高版本；完全本地的智能体还需要 Ollama。** 项目未给出内存或显卡的最低要求，并称 qwen3-embedding:0.6b 在笔记本上运行顺畅（[服务商指南](https://smartsecondbrain.dev/start/providers/)）。"
        ],
        numberedItems: [
          "在 Obsidian 设置中打开第三方插件，关闭限制模式。",
          "点击浏览，搜索 Smart Second Brain，安装并启用。",
          "在命令面板中试用 Search notes 和 Open smart graph，无需服务商。",
          "安装 Ollama，并拉取一个聊天模型和一个嵌入模型：`ollama pull llama3.1 && ollama pull qwen3-embedding:0.6b`。",
          "在插件设置中添加 Ollama 服务商（默认地址 `http://localhost:11434`）。",
          "在 Search 中添加嵌入索引，等待首次索引完成。",
          "添加云服务商之前，先标记私密笔记或文件夹。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Smart Second Brain"
        ],
        rows: [
          {
            "项目": "版本",
            "Smart Second Brain": "2.8.1"
          },
          {
            "项目": "发布日期",
            "Smart Second Brain": "2026年12月23日"
          },
          {
            "项目": "main 最近提交",
            "Smart Second Brain": "2026年12月23日"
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
            "项目": "预发布版",
            "Smart Second Brain": "通过 BRAT"
          }
        ]
      },
      whatIs: {
        id: "what-is-smart-second-brain",
        title: "Smart Second Brain 的功能",
        content: [
          "**Smart Second Brain 在 Obsidian 内整合了搜索、主题图谱和智能体。** 搜索结合关键词匹配与语义，图谱根据链接、标签和文本把笔记归入主题。",
          "智能体可以读写笔记，用笔记数据以小组件形式绘制图表和仪表盘，并可使用技能、记忆和 MCP 服务器。2.8.1 版增加了在手机上发起聊天的新方式。",
          "界面跟随 Obsidian 的语言设置，支持十一种语言；FAQ 称目前翻译为机器翻译。"
        ]
      },
      details: {
        id: "providers-and-modes",
        title: "服务商与模式",
        content: [
          "**Smart Second Brain 不自带模型；你需要添加服务商，可配置多个并在每次聊天时切换。** 服务商页面列出了本地和云端选项，并称大多数兼容 OpenAI API 的服务都可以添加。"
        ],
        columns: [
          "部分",
          "项目说明",
          "限制"
        ],
        rows: [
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
      usage: {
        id: "usage",
        title: "可以用它做什么",
        items: [
          "**按含义查找：** 建好嵌入索引后，在 Search notes 中按 Tab 切换为语义搜索。",
          "**查看主题：** Smart Graph 按链接、标签和正文归类笔记。",
          "**向笔记库提问：** 智能体回答时附上所用笔记的链接。",
          "**审阅修改：** 智能体的修改以差异形式显示，经你批准才写入。",
          "**制作小组件：** 用笔记生成图表和仪表盘。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据项目介绍，搜索和图谱在本机运行；笔记内容可能通过你配置的云端聊天或嵌入服务商离开设备。**"
        ],
        items: [
          "每条笔记或每个文件夹都可设为私密；插件会阻止私密笔记发给不受信任的服务商，笔记库默认可设为私密或公开。",
          "据[受信任服务商页面](https://smartsecondbrain.dev/privacy/trusted-providers/)，有两条途径可绕过隐私过滤：你启用的插件集成，以及 `execute_javascript`（使用 explore-vault 技能的智能体默认开启）。如有敏感笔记并使用云服务商，请在智能体的 Tools 中关闭它。",
          "本地服务商默认受信任，云服务商默认不受信任；自定义端点在你手动标记为受信任之前不受信任。",
          "README 称没有遥测，每天向 GitHub 检查更新时不发送任何用户信息；智能体的网页工具和你添加的 MCP 服务器是另外的连接。",
          "以前的聊天消息可能含有私密内容；在把这类聊天切换到不受信任的服务商前，插件会发出警告。",
          "笔记文件名也算内容，因此文档建议把整个文件夹标为私密，而不是单个文件。",
          "作者是 LICENSE 文件中列出的两位个人。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见设置错误",
        items: [
          "**以为没有模型也能聊天。** 搜索和图谱不需要模型，智能体需要聊天模型。",
          "**没有嵌入索引。** 没有索引时按词语而非含义搜索。",
          "**用自建本地服务器却读不到私密笔记。** llama.cpp 等自定义端点在标记前不受信任。",
          "**添加 stdio 类型的 MCP 服务器。** 插件只支持通过 HTTP 连接 MCP 服务器。",
          "**等待无响应的端点。** 每个请求 60 秒后失败；请确认服务器在运行、地址正确。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Smart Second Brain 与替代方案",
        content: [
          "目录中还有以下 Obsidian 插件。"
        ],
        columns: [
          "工具",
          "适合的情况",
          "价格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Smart Second Brain 免费吗？",
            a: "插件采用 MIT 许可证，免费。你连接的云端 AI 服务商可能另行收费，而 Ollama 等本地服务商使用你自己的硬件。"
          },
          {
            q: "没有 AI 服务商能用吗？",
            a: "据 README，搜索和 Smart Graph 无需服务商即可运行。智能体需要聊天服务商，基于语义的搜索需要嵌入模型。"
          },
          {
            q: "能在 Obsidian 移动版上运行吗？",
            a: "可以。清单文件没有标记为仅桌面端，安装指南也说明搜索、图谱和智能体在两端都可用。在手机上为大型笔记库建立索引较慢。"
          },
          {
            q: "它使用哪些本地模型？",
            a: "列出的本地服务商是 Ollama、oMLX 和 LM Studio。FAQ 建议把能力较强的 Ollama 聊天模型与 qwen3-embedding:0.6b 这样的强嵌入模型搭配使用。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Smart Second Brain 适合想免费使用搜索、主题图谱和了解笔记的智能体，并希望可选用本地服务商的 Obsidian 用户。",
          "需要注意：智能体质量取决于所接模型，翻译为机器翻译，手机为大型笔记库建立索引较慢。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README、许可证和清单。",
          "[发布记录](https://github.com/s2b-dev/smart-second-brain/releases) — 2.7.1 至 2.8.1 版。",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — 插件列表。",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — 本地和云端服务商。",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — 哪些内容会离开你的设备。",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — 限制和语言。",
          "[受信任的服务商](https://smartsecondbrain.dev/privacy/trusted-providers/) — 过滤拦截什么、什么可绕过。",
          "[故障排查](https://smartsecondbrain.dev/help/troubleshooting/) — 常见问题。",
          "[2.8.1 版发布页](https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.1) — 最新版本（查阅日期：2027年1月1日）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 AI 知识检索工具对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared) — 并排比较笔记和文档工具。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/smart-second-brain-review-hero-pt.webp",
    title: "Análise do Smart Second Brain: busca no Obsidian na hora",
    seoTitle: "Análise do Smart Second Brain: busca no Obsidian na hora",
    intro: "O Smart Second Brain é um plugin gratuito do Obsidian com licença MIT que adiciona busca por significado, um grafo que agrupa as notas em tópicos e um agente de IA que lê e edita suas notas. Funciona no Obsidian para desktop e celular e pode usar provedores locais como o Ollama ou provedores na nuvem. Esta análise cobre provedores, filtros de privacidade e limites.",
    metaDescription: "Smart Second Brain traz ao Obsidian busca e grafo de tópicos sem provedor de IA, e um agente para Ollama, LM Studio ou nuvem. Instalação e privacidade.",
    twitterDescription: "Análise do Smart Second Brain: busca e grafo de tópicos sem provedor de IA e um agente de chat local ou na nuvem no Obsidian.",
    audience: "Usuários do Obsidian que querem buscar e conversar com o cofre, manter as notas no próprio computador quando possível e saber o que cada configuração envia.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "smart second brain review",
    targetKeywords: [
      "análise smart second brain",
      "smart second brain obsidian",
      "plugin ia obsidian ollama",
      "conversar com cofre do obsidian localmente",
      "plugin grafo de conhecimento obsidian"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Smart Second Brain é um plugin gratuito do Obsidian cuja busca e Smart Graph funcionam na hora, sem provedor de IA, segundo o [README](https://github.com/s2b-dev/smart-second-brain#readme).** Tem licença MIT, roda no desktop e no celular e ganha um agente quando você conecta um provedor local como o Ollama ou um na nuvem.",
    quickAnswerTop: {
      pt: {
        question: "O Smart Second Brain envia minhas notas para a nuvem?",
        answer: "Só se você conectar um provedor na nuvem, e então apenas notas não privadas, segundo a [página de privacidade do projeto](https://smartsecondbrain.dev/privacy/model/), que informa que a busca e o grafo rodam no seu computador. Duas ferramentas do agente podem contornar esse filtro, e a busca na web vai para a internet.",
        bullets: [
          "Licença MIT e gratuito; o provedor de IA que você conectar pode cobrar pelo próprio uso.",
          "Funciona no Obsidian para Windows, macOS, Linux, iOS e Android.",
          "Versão mais recente: 2.8.1, publicada em 23 de dezembro de 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Smart Second Brain",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Smart Second Brain com o Ollama",
        anchor: "setup"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-smart-second-brain"
      },
      {
        label: "Provedores e modos",
        anchor: "providers-and-modes"
      },
      {
        label: "O que dá para fazer com ele",
        anchor: "usage"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Erros comuns de configuração",
        anchor: "common-mistakes"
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
            text: "O Smart Second Brain é um plugin gratuito do Obsidian com licença MIT para buscar, agrupar e conversar com suas notas."
          },
          {
            type: "plain-terms",
            text: "Você o instala pelos plugins da comunidade do Obsidian. A busca e o grafo funcionam de imediato, e o agente passa a trabalhar quando você adiciona um provedor de IA, que pode ser local, no seu próprio computador."
          }
        ],
        items: [
          "Licença: MIT; os direitos autorais pertencem aos autores Leo310 e nicobrauchtgit, segundo o arquivo LICENSE.",
          "A busca e o grafo não precisam de provedor de IA; a busca por significado precisa de um modelo de embeddings.",
          "Provedores locais: Ollama, oMLX e LM Studio; entre os provedores na nuvem estão OpenAI, Anthropic e Gemini.",
          "As edições propostas pelo agente ficam em uma fila de revisão até você aceitá-las.",
          "Versão mais recente: 2.8.1, publicada em 23 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste prático próprio: esta análise se baseia no repositório, na documentação do projeto e nas notas de versão."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Smart Second Brain",
        content: [
          "**Instale o Smart Second Brain pelos plugins da comunidade do Obsidian e ative-o.** Os arquivos da versão são os do plugin (main.js, manifest.json, styles.css); versões beta podem ser instaladas pelo BRAT, e não há instalador separado."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[smartsecondbrain.dev](https://smartsecondbrain.dev)"
          },
          {
            Item: "Instalar no Obsidian",
            Link: "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain)"
          },
          {
            Item: "Versões",
            Link: "[Smart Second Brain releases](https://github.com/s2b-dev/smart-second-brain/releases)"
          },
          {
            Item: "Código-fonte",
            Link: "[Smart Second Brain on GitHub](https://github.com/s2b-dev/smart-second-brain)"
          },
          {
            Item: "Guia de instalação",
            Link: "[Installation guide](https://smartsecondbrain.dev/start/installation/)"
          },
          {
            Item: "Modelo de privacidade",
            Link: "[Privacy model](https://smartsecondbrain.dev/privacy/model/)"
          }
        ],
        note: "O manifesto não restringe o plugin ao desktop. Segundo o guia de instalação, ele roda no Obsidian 1.11.4 ou mais recente, no desktop e no celular, e indexar um cofre grande é visivelmente mais lento em um celular ou tablet."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Smart Second Brain com o Ollama",
        content: [
          "**É preciso o Obsidian 1.11.4 ou mais novo e, para um agente totalmente local, o Ollama.** O projeto não informa mínimo de RAM ou GPU e considera o qwen3-embedding:0.6b confortável num notebook ([guia de provedores](https://smartsecondbrain.dev/start/providers/))."
        ],
        numberedItems: [
          "No Obsidian, abra Configurações, Plugins da comunidade e desative o modo restrito.",
          "Clique em Explorar, procure Smart Second Brain, instale e ative.",
          "Teste Search notes e Open smart graph pela paleta de comandos; não é preciso provedor.",
          "Instale o Ollama e baixe um modelo de chat e um de embeddings: `ollama pull llama3.1 && ollama pull qwen3-embedding:0.6b`.",
          "Nas configurações do plugin, adicione um provedor Ollama (endereço padrão `http://localhost:11434`).",
          "Em Search, crie um índice de embeddings e espere a primeira indexação.",
          "Marque notas ou pastas privadas antes de adicionar um provedor na nuvem."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Smart Second Brain"
        ],
        rows: [
          {
            Atributo: "Versão",
            "Smart Second Brain": "2.8.1"
          },
          {
            Atributo: "Publicada em",
            "Smart Second Brain": "23 de dezembro de 2026"
          },
          {
            Atributo: "Último commit na main",
            "Smart Second Brain": "23 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            "Smart Second Brain": "MIT"
          },
          {
            Atributo: "Plataforma",
            "Smart Second Brain": "Obsidian no Windows, macOS, Linux, iOS, Android"
          },
          {
            Atributo: "Preço",
            "Smart Second Brain": "Grátis"
          },
          {
            Atributo: "Pré-lançamentos",
            "Smart Second Brain": "Via BRAT"
          }
        ]
      },
      whatIs: {
        id: "what-is-smart-second-brain",
        title: "O que o Smart Second Brain faz",
        content: [
          "**O Smart Second Brain combina busca, grafo de tópicos e agente dentro do Obsidian.** A busca mistura correspondência de palavras-chave com significado, e o grafo agrupa as notas em tópicos a partir de links, tags e texto.",
          "O agente pode ler e escrever notas, desenhar gráficos e painéis a partir delas como widgets e usar habilidades, memória e servidores MCP. A versão 2.8.1 traz novas formas de iniciar um chat no celular.",
          "A interface segue o idioma do Obsidian em onze idiomas; o FAQ diz que, por ora, as traduções são automáticas."
        ]
      },
      details: {
        id: "providers-and-modes",
        title: "Provedores e modos",
        content: [
          "**O Smart Second Brain não traz modelo próprio; você adiciona um provedor, e vários podem ser configurados e trocados a cada chat.** A página de provedores lista opções locais e na nuvem e diz que a maioria dos serviços compatíveis com a API da OpenAI pode ser adicionada."
        ],
        columns: [
          "Parte",
          "O que o projeto diz",
          "Limite"
        ],
        rows: [
          {
            Parte: "Busca",
            "O que o projeto diz": "A busca por palavras-chave funciona de imediato; a busca por significado precisa de um modelo de embeddings",
            Limite: "Cofres grandes indexam devagar no celular"
          },
          {
            Parte: "Smart Graph",
            "O que o projeto diz": "Agrupa as notas em tópicos sem precisar de provedor",
            Limite: "A qualidade depende do seu cofre"
          },
          {
            Parte: "Agente",
            "O que o projeto diz": "Precisa de um provedor de chat; as edições aguardam aprovação",
            Limite: "A qualidade depende do modelo"
          },
          {
            Parte: "Provedores",
            "O que o projeto diz": "Locais: Ollama, oMLX, LM Studio; nuvem: OpenAI, Anthropic, Gemini, Mistral, OpenRouter",
            Limite: "Os da nuvem não são confiáveis por padrão"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "O que dá para fazer com ele",
        items: [
          "**Achar uma nota pelo sentido:** abra Search notes e aperte Tab para a busca semântica quando houver um índice.",
          "**Ver seus temas:** o Smart Graph agrupa notas por links, tags e texto.",
          "**Perguntar ao cofre:** o agente responde com links para as notas usadas.",
          "**Revisar edições:** as propostas do agente aparecem como diff e esperam sua aprovação.",
          "**Criar widgets:** gráficos e painéis a partir das notas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo o projeto, a busca e o grafo rodam no seu computador; o conteúdo das notas pode sair por um provedor na nuvem de chat ou embeddings que você configurar.**"
        ],
        items: [
          "Cada nota ou pasta pode ser privada; o plugin bloqueia notas privadas para provedores não confiáveis, e um cofre pode ser privado ou público por padrão.",
          "Dois caminhos contornam o filtro de privacidade, segundo a [página de provedores confiáveis](https://smartsecondbrain.dev/privacy/trusted-providers/): integrações de plugins que você ativar e `execute_javascript`, ligado por padrão nos agentes com a habilidade explore-vault. Com notas sensíveis e um provedor na nuvem, desligue-o no menu Tools do agente.",
          "Provedores locais são confiáveis por padrão e os da nuvem não; um endpoint personalizado não é confiável até você marcá-lo como tal.",
          "O README informa que não há telemetria e que uma verificação diária de atualização no GitHub não envia nada sobre você; as ferramentas web do agente e os servidores MCP que você adicionar são outras conexões.",
          "Mensagens antigas de um chat podem conter conteúdo privado; o plugin avisa antes de esse chat passar a um provedor não confiável.",
          "Nomes de arquivo das notas contam como conteúdo, por isso a documentação recomenda marcar pastas inteiras como privadas em vez de arquivos isolados.",
          "Os autores são duas pessoas citadas no arquivo LICENSE."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns de configuração",
        items: [
          "**Esperar chat sem modelo.** Busca e grafo não precisam; o agente precisa de um modelo de chat.",
          "**Sem índice de embeddings.** Sem ele, a busca acha palavras, não significados.",
          "**Usar servidor local próprio e não ver notas privadas.** Um endpoint personalizado, como llama.cpp, não é confiável até você marcá-lo.",
          "**Adicionar servidor MCP stdio.** O plugin só se conecta a servidores MCP por HTTP.",
          "**Esperar um endpoint fora do ar.** Cada requisição falha após 60 segundos; confira se o servidor roda e o endereço."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Smart Second Brain x alternativas",
        content: [
          "Estes plugins do Obsidian também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Smart Second Brain",
            "Escolha se": "Você quer busca, grafo de tópicos e um agente com modelos locais, no desktop e no celular",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Copilot for Obsidian](/pt/power-local-llm/copilot-for-obsidian-review)",
            "Escolha se": "Você quer um plugin de chat para modelos locais",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Smart Connections](/pt/power-local-llm/smart-connections-review)",
            "Escolha se": "Você quer busca semântica e notas relacionadas",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Note Companion](/pt/power-local-llm/note-companion-review)",
            "Escolha se": "Você quer organizar e transcrever com plano na nuvem ou servidor próprio",
            "Preço": "Plano pago na nuvem; autohospedagem grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Smart Second Brain é grátis?",
            a: "O plugin tem licença MIT e é gratuito. Um provedor de IA na nuvem que você conectar pode cobrar à parte, enquanto provedores locais como o Ollama usam o seu próprio hardware."
          },
          {
            q: "Funciona sem provedor de IA?",
            a: "A busca e o Smart Graph funcionam sem provedor, segundo o README. O agente precisa de um provedor de chat e a busca por significado precisa de um modelo de embeddings."
          },
          {
            q: "Funciona no Obsidian para celular?",
            a: "Sim. O manifesto não o marca como somente para desktop, e o guia de instalação descreve busca, grafo e agentes em ambos. Indexar um cofre grande é mais lento no celular."
          },
          {
            q: "Quais modelos locais ele usa?",
            a: "Os provedores locais listados são Ollama, oMLX e LM Studio. O FAQ sugere combinar um modelo de chat capaz do Ollama com um bom modelo de embeddings, como o qwen3-embedding:0.6b."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Smart Second Brain serve para usuários do Obsidian que querem busca, grafo de tópicos e um agente que conhece as notas, de graça e com provedores locais como opção.",
          "Vale saber: a qualidade do agente depende do modelo conectado, as traduções são automáticas e um celular indexa devagar cofres grandes."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, licença e manifesto.",
          "[Lançamentos](https://github.com/s2b-dev/smart-second-brain/releases) — versões 2.7.1 a 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — página do plugin.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — provedores locais e na nuvem.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — o que sai do seu computador.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — limites e idiomas.",
          "[Provedores confiáveis](https://smartsecondbrain.dev/privacy/trusted-providers/) — o que o filtro bloqueia e o que o contorna.",
          "[Solução de problemas](https://smartsecondbrain.dev/help/troubleshooting/) — problemas comuns.",
          "[Versão 2.8.1](https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.1) — versão mais recente, consultada em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Busca de conhecimento com IA local: comparativo](/pt/power-local-llm/local-llm-knowledge-retrieval-compared) — ferramentas de notas e documentos lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/smart-second-brain-review-hero-ar.webp",
    title: "مراجعة Smart Second Brain: بحث في Obsidian دون إعداد",
    seoTitle: "مراجعة Smart Second Brain: بحث في Obsidian دون إعداد",
    intro: "Smart Second Brain إضافة مجانية لـ Obsidian برخصة MIT تضيف بحثًا بالمعنى ورسمًا بيانيًا يجمّع الملاحظات في مواضيع ووكيل ذكاء اصطناعي يقرأ ملاحظاتك ويعدّلها. تعمل في Obsidian لسطح المكتب والجوال ويمكنها استخدام مزوّدين محليين مثل Ollama أو مزوّدي السحابة. تغطي المراجعة المزوّدين ومرشحات الخصوصية والحدود.",
    metaDescription: "تضيف Smart Second Brain إلى Obsidian بحثًا ورسمًا للمواضيع دون مزوّد ذكاء اصطناعي، مع وكيل يعمل مع Ollama أو LM Studio أو السحابة. التثبيت والخصوصية.",
    twitterDescription: "مراجعة Smart Second Brain: بحث ورسم للمواضيع دون مزوّد ذكاء اصطناعي، ووكيل دردشة محلي أو سحابي داخل Obsidian.",
    audience: "مستخدمو Obsidian الذين يريدون البحث في خزنتهم والدردشة معها، وإبقاء الملاحظات على أجهزتهم متى أمكن، ومعرفة ما يرسله كل إعداد.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "smart second brain review",
    targetKeywords: [
      "مراجعة smart second brain",
      "smart second brain obsidian",
      "إضافة ذكاء اصطناعي obsidian ollama",
      "الدردشة مع خزنة obsidian محليًا",
      "إضافة رسم المعرفة obsidian"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Smart Second Brain إضافة مجانية لـ Obsidian يعمل فيها البحث وSmart Graph فورًا دون مزوّد ذكاء اصطناعي، وفق [README](https://github.com/s2b-dev/smart-second-brain#readme).** وهي برخصة MIT وتعمل على سطح المكتب والجوال، ويُضاف الوكيل حين تربط مزوّدًا محليًا مثل Ollama أو سحابيًا.",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل Smart Second Brain ملاحظاتي إلى السحابة؟",
        answer: "فقط إذا ربطت مزوّدًا سحابيًا، وحينها الملاحظات غير الخاصة وحدها، وفق [صفحة الخصوصية للمشروع](https://smartsecondbrain.dev/privacy/model/) التي تقول إن البحث والرسم يعملان على جهازك. لكن أداتين للوكيل تستطيعان تجاوز هذا المرشح، والبحث على الويب يتصل بالإنترنت.",
        bullets: [
          "رخصة MIT ومجانية؛ وقد يحاسبك مزوّد الذكاء الاصطناعي الذي تربطه على استخدامه الخاص.",
          "يعمل في Obsidian على Windows وmacOS وLinux وiOS وAndroid.",
          "أحدث إصدار: 2.8.1، نُشر في 23 ديسمبر 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Smart Second Brain",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Smart Second Brain مع Ollama",
        anchor: "setup"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-smart-second-brain"
      },
      {
        label: "المزوّدون والأوضاع",
        anchor: "providers-and-modes"
      },
      {
        label: "ما يمكنك فعله بها",
        anchor: "usage"
      },
      {
        label: "الخصوصية والحدود",
        anchor: "privacy"
      },
      {
        label: "أخطاء إعداد شائعة",
        anchor: "common-mistakes"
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
            text: "Smart Second Brain إضافة مجانية لـ Obsidian برخصة MIT للبحث في ملاحظاتك وتجميعها والدردشة معها."
          },
          {
            type: "plain-terms",
            text: "تثبّتها من إضافات المجتمع في Obsidian. يعمل البحث والرسم فورًا، ويبدأ الوكيل العمل بعد إضافة مزوّد ذكاء اصطناعي، ويمكن أن يكون محليًا على حاسوبك."
          }
        ],
        items: [
          "الرخصة: MIT؛ وحقوق النشر للمؤلفَين Leo310 وnicobrauchtgit بحسب ملف LICENSE.",
          "لا يحتاج البحث والرسم إلى مزوّد ذكاء اصطناعي؛ أما البحث بالمعنى فيحتاج إلى نموذج تضمين.",
          "المزوّدون المحليون: Ollama وoMLX وLM Studio؛ ومن مزوّدي السحابة OpenAI وAnthropic وGemini.",
          "تنتظر التعديلات التي يقترحها الوكيل في طابور مراجعة إلى أن تقبلها.",
          "أحدث إصدار: 2.8.1، نُشر في 23 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبرها عمليًا: تستند هذه المراجعة إلى المستودع ووثائق المشروع وملاحظات الإصدار."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Smart Second Brain",
        content: [
          "**ثبّت Smart Second Brain من إضافات المجتمع في Obsidian ثم فعّله.** ملفات الإصدار هي ملفات الإضافة (main.js وmanifest.json وstyles.css)؛ ويمكن تثبيت النسخ التجريبية عبر BRAT، ولا يوجد مثبّت منفصل."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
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
        note: "لا يقيّد ملف البيان الإضافة بسطح المكتب. بحسب دليل التثبيت تعمل مع Obsidian 1.11.4 أو أحدث على سطح المكتب والجوال، وتكون فهرسة الخزنة الكبيرة أبطأ بوضوح على الهاتف أو اللوح."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Smart Second Brain مع Ollama",
        content: [
          "**تحتاج إلى Obsidian 1.11.4 أو أحدث، وإلى Ollama لوكيل محلي بالكامل.** لا يحدد المشروع حدًا أدنى للذاكرة أو المعالج الرسومي، ويصف qwen3-embedding:0.6b بأنه مريح على الحاسوب المحمول ([دليل المزوّدين](https://smartsecondbrain.dev/start/providers/))."
        ],
        numberedItems: [
          "في Obsidian افتح الإعدادات ثم إضافات المجتمع وأوقف الوضع المقيّد.",
          "اضغط تصفّح وابحث عن Smart Second Brain ثم ثبّتها وفعّلها.",
          "جرّب Search notes وOpen smart graph من لوحة الأوامر؛ لا يلزم مزوّد.",
          "ثبّت Ollama واسحب نموذج دردشة ونموذج تضمين: `ollama pull llama3.1 && ollama pull qwen3-embedding:0.6b`.",
          "في إعدادات الإضافة أضف مزوّد Ollama (العنوان الافتراضي `http://localhost:11434`).",
          "ضمن Search أضف فهرس تضمين وانتظر الفهرسة الأولى.",
          "حدّد الملاحظات أو المجلدات الخاصة قبل إضافة أي مزوّد سحابي."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Smart Second Brain"
        ],
        rows: [
          {
            "البند": "الإصدار",
            "Smart Second Brain": "2.8.1"
          },
          {
            "البند": "تاريخ النشر",
            "Smart Second Brain": "23 ديسمبر 2026"
          },
          {
            "البند": "آخر commit على main",
            "Smart Second Brain": "23 ديسمبر 2026"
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
            "البند": "الإصدارات التجريبية",
            "Smart Second Brain": "عبر BRAT"
          }
        ]
      },
      whatIs: {
        id: "what-is-smart-second-brain",
        title: "ما الذي يفعله Smart Second Brain",
        content: [
          "**يجمع Smart Second Brain البحث ورسم المواضيع والوكيل داخل Obsidian.** يمزج البحث بين مطابقة الكلمات والمعنى، ويجمّع الرسم الملاحظات في مواضيع انطلاقًا من الروابط والوسوم والنص.",
          "يستطيع الوكيل قراءة الملاحظات وكتابتها ورسم مخططات ولوحات منها على شكل أدوات مصغّرة، واستخدام المهارات والذاكرة وخوادم MCP. يضيف الإصدار 2.8.1 طرقًا جديدة لبدء الدردشة على الجوال.",
          "تتبع الواجهة لغة Obsidian بإحدى عشرة لغة؛ وتقول الأسئلة الشائعة إن الترجمات آلية حتى الآن."
        ]
      },
      details: {
        id: "providers-and-modes",
        title: "المزوّدون والأوضاع",
        content: [
          "**لا يأتي Smart Second Brain بنموذج خاص به؛ تضيف مزوّدًا، ويمكن إعداد عدة مزوّدين والتبديل بينهم لكل محادثة.** تسرد صفحة المزوّدين خيارات محلية وسحابية وتقول إن معظم الخدمات التي تدعم واجهة OpenAI يمكن إضافتها."
        ],
        columns: [
          "الجزء",
          "ما يقوله المشروع",
          "الحد"
        ],
        rows: [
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
      usage: {
        id: "usage",
        title: "ما يمكنك فعله بها",
        items: [
          "**البحث بالمعنى:** بعد إنشاء الفهرس افتح Search notes واضغط Tab للبحث الدلالي.",
          "**رؤية مواضيعك:** يجمع Smart Graph الملاحظات حسب الروابط والوسوم والنص.",
          "**اسأل خزنتك:** يجيب الوكيل مع روابط للملاحظات التي استخدمها.",
          "**مراجعة التعديلات:** تظهر اقتراحات الوكيل كفروقات وتنتظر موافقتك.",
          "**إنشاء أدوات مصغّرة:** مخططات ولوحات من ملاحظاتك."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**بحسب المشروع، يعمل البحث والرسم على جهازك؛ وقد يخرج محتوى الملاحظات عبر مزوّد سحابي للدردشة أو التضمين تُعدّه أنت.**"
        ],
        items: [
          "يمكن جعل كل ملاحظة أو مجلد خاصًا؛ وتمنع الإضافة المزوّدين غير الموثوقين من الوصول إلى الملاحظات الخاصة، ويمكن أن تكون الخزنة خاصة أو عامة افتراضيًا.",
          "يوجد طريقان يتجاوزان مرشح الخصوصية، وفق [صفحة المزوّدين الموثوقين](https://smartsecondbrain.dev/privacy/trusted-providers/): تكاملات الإضافات التي تفعّلها، و`execute_javascript` المفعّلة افتراضيًا للوكلاء الذين يستخدمون مهارة explore-vault. مع ملاحظات حساسة ومزوّد سحابي، عطّلها من قائمة Tools للوكيل.",
          "المزوّدون المحليون موثوقون افتراضيًا والسحابيون غير موثوقين؛ ونقطة النهاية المخصصة غير موثوقة حتى تحدّدها موثوقة بنفسك.",
          "يقول README إنه لا توجد قياسات عن بعد، وإن فحص التحديثات اليومي لدى GitHub لا يرسل شيئًا عنك؛ أما أدوات الويب للوكيل وخوادم MCP التي تضيفها فهي اتصالات أخرى.",
          "قد تحتوي رسائل سابقة في الدردشة على محتوى خاص؛ وتنبّهك الإضافة قبل تحويل تلك الدردشة إلى مزوّد غير موثوق.",
          "أسماء ملفات الملاحظات تُعدّ محتوى، لذلك تنصح الوثائق بجعل مجلدات كاملة خاصة بدل ملفات مفردة.",
          "المؤلفان شخصان مذكوران في ملف LICENSE."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء إعداد شائعة",
        items: [
          "**توقع الدردشة دون نموذج.** البحث والرسم لا يحتاجانه، أما الوكيل فيحتاج نموذج دردشة.",
          "**عدم وجود فهرس تضمين.** دونه يطابق البحث الكلمات لا المعاني.",
          "**خادم محلي مخصص لا يرى الملاحظات الخاصة.** نقطة النهاية المخصصة مثل llama.cpp غير موثوقة حتى تحدّدها.",
          "**إضافة خادم MCP من نوع stdio.** تتصل الإضافة بخوادم MCP عبر HTTP فقط.",
          "**انتظار نقطة نهاية متوقفة.** يفشل كل طلب بعد 60 ثانية؛ تأكد من تشغيل الخادم وصحة العنوان."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Smart Second Brain مقابل البدائل",
        content: [
          "توجد إضافات Obsidian التالية أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Smart Second Brain مجاني؟",
            a: "الإضافة برخصة MIT ومجانية. وقد يحاسبك مزوّد الذكاء الاصطناعي السحابي الذي تربطه على حدة، بينما يستخدم المزوّدون المحليون مثل Ollama عتادك أنت."
          },
          {
            q: "هل يعمل دون مزوّد ذكاء اصطناعي؟",
            a: "يعمل البحث وSmart Graph دون مزوّد بحسب README. ويحتاج الوكيل إلى مزوّد دردشة، ويحتاج البحث بالمعنى إلى نموذج تضمين."
          },
          {
            q: "هل يعمل في Obsidian على الجوال؟",
            a: "نعم. لا يحدد ملف البيان أنه لسطح المكتب فقط، ويصف دليل التثبيت البحث والرسم والوكلاء على الاثنين. وفهرسة خزنة كبيرة أبطأ على الهاتف."
          },
          {
            q: "ما النماذج المحلية التي يستخدمها؟",
            a: "المزوّدون المحليون المذكورون هم Ollama وoMLX وLM Studio. وتقترح الأسئلة الشائعة الجمع بين نموذج دردشة قوي في Ollama ونموذج تضمين قوي مثل qwen3-embedding:0.6b."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Smart Second Brain مستخدمي Obsidian الذين يريدون بحثًا ورسمًا للمواضيع ووكيلًا يعرف الملاحظات مجانًا، مع إمكانية استخدام مزوّدين محليين.",
          "للعلم: جودة الوكيل تعتمد على النموذج الذي تربطه، والترجمات آلية، والهاتف يفهرس الخزن الكبيرة ببطء."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README والرخصة وملف البيان.",
          "[الإصدارات](https://github.com/s2b-dev/smart-second-brain/releases) — من 2.7.1 إلى 2.8.1.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — صفحة الإضافة.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — المزوّدون المحليون والسحابيون.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — ما الذي يغادر جهازك.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — الحدود واللغات.",
          "[المزوّدون الموثوقون](https://smartsecondbrain.dev/privacy/trusted-providers/) — ما يحجبه المرشح وما يتجاوزه.",
          "[استكشاف الأخطاء](https://smartsecondbrain.dev/help/troubleshooting/) — المشكلات الشائعة.",
          "[الإصدار 2.8.1](https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.1) — أحدث إصدار، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة أدوات البحث المعرفي بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-knowledge-retrieval-compared) — أدوات الملاحظات والمستندات جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/smart-second-brain-review-hero-ko.webp",
    title: "Smart Second Brain 리뷰: 바로 쓰는 노트 검색",
    seoTitle: "Smart Second Brain 리뷰: 바로 쓰는 노트 검색",
    intro: "Smart Second Brain은 의미 기반 검색, 노트를 주제로 묶는 그래프, 노트를 읽고 편집하는 AI 에이전트를 더해 주는 MIT 라이선스의 무료 Obsidian 플러그인입니다. 데스크톱과 모바일 Obsidian에서 실행되며 Ollama 같은 로컬 제공자나 클라우드 제공자를 쓸 수 있습니다. 이 리뷰는 제공자, 개인정보 필터, 한계를 다룹니다.",
    metaDescription: "Smart Second Brain은 AI 제공자 없이 Obsidian에 검색과 주제 그래프를 더하고, Ollama, LM Studio, 클라우드 에이전트도 지원합니다. 설치 방법과 개인정보 설정.",
    twitterDescription: "Smart Second Brain 리뷰: AI 제공자 없이 쓰는 검색과 주제 그래프, 로컬 또는 클라우드 모델용 채팅 에이전트를 소개합니다.",
    audience: "보관함을 검색하고 대화하고 싶고, 가능하면 노트를 자기 컴퓨터에 두고 싶으며, 각 설정이 무엇을 외부로 보내는지 알고 싶은 Obsidian 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "smart second brain review",
    targetKeywords: [
      "smart second brain 리뷰",
      "smart second brain obsidian",
      "obsidian ai 플러그인 ollama",
      "obsidian 보관함 로컬 채팅",
      "obsidian 지식 그래프 플러그인"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Smart Second Brain은 무료 Obsidian 플러그인으로, [README](https://github.com/s2b-dev/smart-second-brain#readme)에 따르면 검색과 Smart Graph는 AI 제공자 없이 바로 작동합니다.** MIT 라이선스이며 데스크톱과 모바일에서 실행되고, Ollama 같은 로컬 제공자나 클라우드 제공자를 연결하면 에이전트를 쓸 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "Smart Second Brain은 내 노트를 클라우드로 보내나요?",
        answer: "클라우드 제공자를 연결한 경우에만, 그리고 비공개가 아닌 노트만 전송됩니다. [프로젝트의 개인정보 페이지](https://smartsecondbrain.dev/privacy/model/)에 따르면 검색과 그래프는 내 컴퓨터에서 실행됩니다. 다만 에이전트의 두 기능은 이 필터를 우회할 수 있고 웹 검색은 온라인에 접속합니다.",
        bullets: [
          "MIT 라이선스이며 무료입니다. 연결하는 AI 제공자는 자체 사용분을 청구할 수 있습니다.",
          "Windows, macOS, Linux, iOS, Android의 Obsidian에서 실행됩니다.",
          "최신 버전: 2.8.1(2026년 12월 23일 공개)."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Smart Second Brain 받기",
        anchor: "get-it"
      },
      {
        label: "Ollama로 Smart Second Brain 설정하기",
        anchor: "setup"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "기능",
        anchor: "what-is-smart-second-brain"
      },
      {
        label: "제공자와 모드",
        anchor: "providers-and-modes"
      },
      {
        label: "할 수 있는 일",
        anchor: "usage"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "자주 하는 설정 실수",
        anchor: "common-mistakes"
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
            text: "Smart Second Brain은 노트를 검색하고 묶고 대화할 수 있는 MIT 라이선스의 무료 Obsidian 플러그인입니다."
          },
          {
            type: "plain-terms",
            text: "Obsidian의 커뮤니티 플러그인에서 설치합니다. 검색과 그래프는 바로 작동하고, AI 제공자를 추가하면 에이전트가 작동하며 제공자는 내 컴퓨터의 로컬 제공자일 수도 있습니다."
          }
        ],
        items: [
          "라이선스: MIT. LICENSE 파일에 따르면 저작권은 작성자 Leo310과 nicobrauchtgit에 있습니다.",
          "검색과 그래프에는 AI 제공자가 필요 없고, 의미 기반 검색에는 임베딩 모델이 필요합니다.",
          "로컬 제공자는 Ollama, oMLX, LM Studio이고 클라우드 제공자에는 OpenAI, Anthropic, Gemini 등이 있습니다.",
          "에이전트가 제안한 편집은 수락할 때까지 검토 대기열에 남습니다.",
          "최신 버전: 2.8.1(2026년 12월 23일 공개)."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 이 리뷰는 저장소, 프로젝트 문서, 릴리스 노트를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Smart Second Brain 받기",
        content: [
          "**Obsidian의 커뮤니티 플러그인에서 Smart Second Brain을 설치하고 활성화합니다.** 릴리스 파일은 플러그인 파일(main.js, manifest.json, styles.css)이며 베타 빌드는 BRAT으로 설치할 수 있고 별도의 설치 프로그램은 없습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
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
        note: "매니페스트는 플러그인을 데스크톱으로 제한하지 않습니다. 설치 가이드에 따르면 Obsidian 1.11.4 이상의 데스크톱과 모바일에서 실행되며, 큰 보관함의 색인 작성은 휴대폰이나 태블릿에서 눈에 띄게 느립니다."
      },
      setup: {
        id: "setup",
        title: "Ollama로 Smart Second Brain 설정하기",
        content: [
          "**Obsidian 1.11.4 이상이 필요하며, 완전한 로컬 에이전트에는 Ollama도 필요합니다.** 프로젝트는 RAM이나 GPU 최소 사양을 제시하지 않으며 qwen3-embedding:0.6b는 노트북에서도 무난하다고 설명합니다([제공자 안내](https://smartsecondbrain.dev/start/providers/))."
        ],
        numberedItems: [
          "Obsidian 설정에서 커뮤니티 플러그인을 열고 제한 모드를 끕니다.",
          "탐색에서 Smart Second Brain을 찾아 설치하고 활성화합니다.",
          "명령 팔레트에서 Search notes와 Open smart graph를 써 봅니다. 제공자는 필요 없습니다.",
          "Ollama를 설치하고 채팅 모델과 임베딩 모델을 받습니다: `ollama pull llama3.1 && ollama pull qwen3-embedding:0.6b`.",
          "플러그인 설정에서 Ollama 제공자를 추가합니다(기본 주소 `http://localhost:11434`).",
          "Search에서 임베딩 색인을 추가하고 첫 색인이 끝날 때까지 기다립니다.",
          "클라우드 제공자를 추가하기 전에 비공개 노트나 폴더를 지정합니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Smart Second Brain"
        ],
        rows: [
          {
            "항목": "버전",
            "Smart Second Brain": "2.8.1"
          },
          {
            "항목": "공개일",
            "Smart Second Brain": "2026년 12월 23일"
          },
          {
            "항목": "main 마지막 커밋",
            "Smart Second Brain": "2026년 12월 23일"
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
            "항목": "사전 배포",
            "Smart Second Brain": "BRAT 사용"
          }
        ]
      },
      whatIs: {
        id: "what-is-smart-second-brain",
        title: "Smart Second Brain의 기능",
        content: [
          "**Smart Second Brain은 Obsidian 안에서 검색, 주제 그래프, 에이전트를 결합합니다.** 검색은 키워드 일치와 의미를 함께 쓰고, 그래프는 링크, 태그, 본문을 바탕으로 노트를 주제로 묶습니다.",
          "에이전트는 노트를 읽고 쓰며, 노트로 위젯 형태의 차트와 대시보드를 그리고, 스킬, 메모리, MCP 서버를 쓸 수 있습니다. 2.8.1 버전은 모바일에서 채팅을 시작하는 방법을 추가했습니다.",
          "인터페이스는 Obsidian의 언어 설정을 따르며 11개 언어를 지원합니다. FAQ에 따르면 번역은 아직 기계 번역입니다."
        ]
      },
      details: {
        id: "providers-and-modes",
        title: "제공자와 모드",
        content: [
          "**Smart Second Brain은 자체 모델을 포함하지 않으며 제공자를 추가해서 씁니다. 여러 제공자를 설정해 두고 채팅마다 바꿀 수 있습니다.** 제공자 페이지는 로컬과 클라우드 선택지를 나열하고 OpenAI API를 쓰는 대부분의 서비스를 추가할 수 있다고 설명합니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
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
      usage: {
        id: "usage",
        title: "할 수 있는 일",
        items: [
          "**뜻으로 찾기:** 색인을 만든 뒤 Search notes에서 Tab을 누르면 의미 검색이 됩니다.",
          "**주제 보기:** Smart Graph가 링크, 태그, 본문으로 노트를 묶습니다.",
          "**보관함에 질문:** 에이전트는 사용한 노트의 링크와 함께 답합니다.",
          "**수정 검토:** 에이전트의 제안은 차이로 표시되며 승인해야 반영됩니다.",
          "**위젯 만들기:** 노트로 차트와 대시보드를 그립니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**프로젝트에 따르면 검색과 그래프는 내 컴퓨터에서 실행됩니다. 노트 내용은 직접 설정한 클라우드 채팅 또는 임베딩 제공자를 통해 밖으로 나갈 수 있습니다.**"
        ],
        items: [
          "노트나 폴더별로 비공개로 지정할 수 있고 플러그인은 신뢰하지 않는 제공자에게서 비공개 노트를 차단하며, 보관함의 기본값을 비공개나 공개로 정할 수 있습니다.",
          "[신뢰 제공자 페이지](https://smartsecondbrain.dev/privacy/trusted-providers/)에 따르면 비공개 필터를 우회하는 경로가 두 가지입니다. 직접 켠 플러그인 연동과, explore-vault 스킬을 쓰는 에이전트에서 기본으로 켜지는 `execute_javascript`입니다. 민감한 노트와 클라우드 제공자를 함께 쓴다면 에이전트의 Tools에서 끄십시오.",
          "로컬 제공자는 기본적으로 신뢰하고 클라우드 제공자는 신뢰하지 않으며, 사용자 지정 엔드포인트는 직접 신뢰로 표시하기 전까지 신뢰하지 않습니다.",
          "README에 따르면 원격 측정은 없고, GitHub에 대한 하루 한 번의 업데이트 확인은 사용자 정보를 보내지 않습니다. 에이전트의 웹 도구와 추가한 MCP 서버는 별도의 연결입니다.",
          "이전 채팅 메시지에 비공개 내용이 있을 수 있으며, 그런 채팅을 신뢰하지 않는 제공자로 바꾸기 전에 플러그인이 경고합니다.",
          "노트 파일 이름도 내용으로 취급하므로 문서는 개별 파일보다 폴더 전체를 비공개로 지정하라고 권합니다.",
          "작성자는 LICENSE 파일에 나온 개인 두 명입니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 설정 실수",
        items: [
          "**모델 없이 채팅을 기대하기.** 검색과 그래프는 필요 없지만 에이전트에는 채팅 모델이 필요합니다.",
          "**임베딩 색인이 없음.** 색인이 없으면 뜻이 아니라 단어로 검색합니다.",
          "**자체 로컬 서버에서 비공개 노트가 안 보임.** llama.cpp 같은 사용자 지정 엔드포인트는 신뢰로 표시하기 전까지 신뢰하지 않습니다.",
          "**stdio 방식 MCP 서버 추가.** 플러그인은 HTTP MCP 서버에만 연결합니다.",
          "**응답 없는 엔드포인트 기다리기.** 요청은 60초 뒤 실패합니다. 서버 실행 여부와 주소를 확인하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Smart Second Brain과 대안 비교",
        content: [
          "디렉터리에는 다음 Obsidian 플러그인도 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Smart Second Brain은 무료인가요?",
            a: "플러그인은 MIT 라이선스이며 무료입니다. 연결하는 클라우드 AI 제공자는 따로 청구할 수 있고, Ollama 같은 로컬 제공자는 내 하드웨어를 씁니다."
          },
          {
            q: "AI 제공자 없이도 작동하나요?",
            a: "README에 따르면 검색과 Smart Graph는 제공자 없이 작동합니다. 에이전트에는 채팅 제공자가, 의미 기반 검색에는 임베딩 모델이 필요합니다."
          },
          {
            q: "Obsidian 모바일에서 작동하나요?",
            a: "네. 매니페스트에 데스크톱 전용으로 표시되어 있지 않으며 설치 가이드도 양쪽에서 검색, 그래프, 에이전트를 쓸 수 있다고 설명합니다. 큰 보관함의 색인은 휴대폰에서 더 느립니다."
          },
          {
            q: "어떤 로컬 모델을 쓰나요?",
            a: "로컬 제공자로 Ollama, oMLX, LM Studio가 나열되어 있습니다. FAQ는 성능 좋은 Ollama 채팅 모델과 qwen3-embedding:0.6b 같은 강한 임베딩 모델을 함께 쓰라고 제안합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Smart Second Brain은 검색, 주제 그래프, 노트를 아는 에이전트를 무료로 원하며 로컬 제공자를 선택지로 원하는 Obsidian 사용자에게 맞습니다.",
          "유의할 점: 에이전트 품질은 연결한 모델에 달려 있고, 번역은 기계 번역이며, 휴대폰에서는 큰 보관함의 색인이 느립니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/s2b-dev/smart-second-brain) — README, 라이선스, 매니페스트.",
          "[릴리스](https://github.com/s2b-dev/smart-second-brain/releases) — 2.7.1부터 2.8.1까지.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=smart-second-brain) — 플러그인 목록.",
          "[Providers](https://smartsecondbrain.dev/start/providers/) — 로컬 및 클라우드 제공자.",
          "[Privacy model](https://smartsecondbrain.dev/privacy/model/) — 내 컴퓨터를 떠나는 데이터.",
          "[FAQ](https://smartsecondbrain.dev/help/faq/) — 한계와 언어.",
          "[신뢰 제공자](https://smartsecondbrain.dev/privacy/trusted-providers/) — 필터가 막는 것과 우회하는 것.",
          "[문제 해결](https://smartsecondbrain.dev/help/troubleshooting/) — 자주 겪는 문제.",
          "[2.8.1 릴리스](https://github.com/s2b-dev/smart-second-brain/releases/tag/2.8.1) — 최신 버전(2027년 1월 1일 확인)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 AI 지식 검색 도구 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared) — 노트와 문서 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
