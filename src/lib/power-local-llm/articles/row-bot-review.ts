// Row-Bot Review: local-first open-source desktop AI assistant (formerly Thoth)
// Slug: row-bot-review
// Facts read 2026-12-22 from the siddsachar/row-bot repository (README, LICENSE, GitHub API, releases v5.5.1), row-bot.ai (home, docs, privacy and safety page, contact). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-22, release v5.5.1 2026-12-16).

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
    "heroImage": "/images/row-bot-review-hero-en.webp",
    "title": "Row-Bot Review: Local-First AI Assistant",
    "seoTitle": "Row-Bot Review: Local-First Desktop AI Assistant (Thoth)",
    "intro": "Row-Bot, formerly Thoth, is a free, open-source desktop AI assistant that keeps conversations, memory and workflows on your computer and can think with local or hosted models. This review covers downloads, models, privacy and alternatives.",
    "metaDescription": "Row-Bot is an open-source local-first AI assistant for Windows, macOS and Linux that works with Ollama, LM Studio or cloud keys. Downloads, privacy.",
    "twitterDescription": "Row-Bot review: open-source local-first AI assistant, formerly Thoth, with local or cloud models. Sources checked, not hands-on tested.",
    "audience": "People who want an open-source AI assistant with memory, workflows and approvals on their own computer, and who may pair it with a local model server such as Ollama.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "row-bot review",
    "targetKeywords": [
      "row-bot review",
      "thoth ai assistant",
      "row-bot ollama",
      "local-first ai assistant",
      "open source ai assistant desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Row-Bot is a free, open-source desktop AI assistant that keeps conversations, memory and workflows on your computer.** It can think with a local model server such as Ollama or with a hosted model through your own plan or key. This review is based on the repository, documentation and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Row-Bot run AI models locally?",
        "answer": "It can. Row-Bot works with Ollama, LM Studio, vLLM or llama.cpp, or downloads a model sized for your graphics card. Hosted models are optional and need your own plan or key.",
        "bullets": [
          "Source code is Apache-2.0 and the software is free to use.",
          "Installers exist for Windows, macOS on Apple silicon and Linux.",
          "Per the README, its only own telemetry is install statistics, on by default and switchable off."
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
        "label": "Get Row-Bot",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-row-bot"
      },
      {
        "label": "Models and Providers",
        "anchor": "models-and-providers"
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
            "text": "Row-Bot is a desktop assistant that remembers, runs workflows and asks before risky actions."
          },
          {
            "type": "plain-terms",
            "text": "You talk to it in conversations; it keeps a local knowledge graph, works in folders you give it and pauses for your approval."
          }
        ],
        "items": [
          "Conversations, memory and settings live in a data folder on your computer, according to the project.",
          "Models can be local (Ollama, LM Studio, vLLM, llama.cpp), a hosted plan or your own API key.",
          "The README lists workflows, designs, code folders, voice, channels such as Telegram and Slack, and connectors for apps.",
          "According to the README, risky actions wait for approval and an activity log lists every action.",
          "The maker is an individual developer; the project was called Thoth before Row-Bot."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Row-Bot",
        "content": [
          "**Download the Windows installer or the macOS DMG from GitHub Releases, or use the one-line Linux installer.** A Docker image and a hosted option on Railway also exist."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[row-bot.ai](https://row-bot.ai)"
          },
          {
            "Item": "Desktop download",
            "Link": "[Row-Bot releases](https://github.com/siddsachar/row-bot/releases/latest)"
          },
          {
            "Item": "In your browser",
            "Link": "[Row-Bot in your browser](https://row-bot.ai/docs/getting-started/in-your-browser)"
          },
          {
            "Item": "Docker",
            "Link": "[Docker and VPS operations](https://row-bot.ai/docs/operations/docker)"
          },
          {
            "Item": "Source code",
            "Link": "[row-bot on GitHub](https://github.com/siddsachar/row-bot)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://row-bot.ai/docs/)"
          },
          {
            "Item": "Privacy",
            "Link": "[Privacy and safety](https://row-bot.ai/docs/privacy-safety/)"
          }
        ],
        "note": "Windows 10/11 64-bit (installer, about 420 MB); macOS 14 or newer on Apple silicon (DMG, about 640 MB); Linux x86_64 (tarball, about 810 MB). A local model server is optional."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Row-Bot"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Row-Bot": "5.5.1 (released 16 December 2026)"
          },
          {
            "Attribute": "Last updated",
            "Row-Bot": "22 December 2026"
          },
          {
            "Attribute": "Licence",
            "Row-Bot": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Row-Bot": "Windows, macOS (Apple silicon), Linux, Docker, browser"
          },
          {
            "Attribute": "AI",
            "Row-Bot": "Local servers (Ollama, LM Studio, vLLM, llama.cpp) or hosted plans and API keys"
          },
          {
            "Attribute": "Price",
            "Row-Bot": "Free; Railway hosting is billed by Railway"
          },
          {
            "Attribute": "Maker",
            "Row-Bot": "Individual developer (siddsachar on GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-row-bot",
        "title": "What Row-Bot Does",
        "content": [
          "**Row-Bot is a desktop assistant for doing real work with models, memory and tools.** The README says it keeps what matters in a local knowledge graph and works in the files, code folders, designs, workflows and channels you give it.",
          "It lists delegated agents and goals, workflows that run on a schedule or a webhook, design panels for decks and documents, code folders with Git and an optional Docker sandbox, and a video studio.",
          "It also lists connectors for services such as GitHub, Notion, Linear or Stripe, MCP support, Computer Use on Windows and macOS as an opt-in beta, and channels such as Telegram, WhatsApp, Discord, Slack and SMS.",
          "The README names Whisper and Kokoro for speech on your own computer, and cloud speech with your own keys. The README says risky actions wait for approval and an activity log lists each action."
        ]
      },
      "details": {
        "id": "models-and-providers",
        "title": "Models and Providers: Local or Hosted",
        "content": [
          "**On first launch Row-Bot asks how it should think: with a model on this computer, with a subscription, with an API key or with free OpenRouter models.** The choice becomes the default model.",
          "The README names Ollama, LM Studio, vLLM and llama.cpp as local servers, and a model Row-Bot downloads to fit your graphics card. PromptQuorum did not test any of them."
        ],
        "columns": [
          "Setting",
          "What the docs say"
        ],
        "rows": [
          {
            "Setting": "Local models",
            "What the docs say": "Ollama, LM Studio, vLLM, llama.cpp, or a model Row-Bot downloads"
          },
          {
            "Setting": "Hosted plans",
            "What the docs say": "ChatGPT, Claude or Grok plan"
          },
          {
            "Setting": "API keys",
            "What the docs say": "Provider API key or your own compatible endpoint"
          },
          {
            "Setting": "Free option",
            "What the docs say": "OpenRouter free models; some free hosts may keep or train on prompts"
          },
          {
            "Setting": "Speech",
            "What the docs say": "Whisper, a streaming model and Kokoro on this computer; or cloud speech"
          },
          {
            "Setting": "Secrets",
            "What the docs say": "Stored in the Windows, macOS or Linux credential store"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Row-Bot is described as local-first, which the docs say does not mean every feature is offline.** PromptQuorum did not inspect network traffic."
        ],
        "items": [
          "The README says conversations, memory and settings stay on your machine and provider calls go only to the provider or endpoint you choose.",
          "The README says its only first-party telemetry is install statistics: once a day a random ID, the version and the system. It is on by default and can be switched off in Settings.",
          "The privacy page says hosted models, web search, browser actions, account tools, channels, MCP servers, plugins and cloud speech can send data out when you use them.",
          "The app checks GitHub about once a day for updates and downloads changed files unless you turn that off.",
          "No company address or privacy policy naming a country was found, so no headquarters country is shown."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Row-Bot vs. Alternatives",
        "content": [
          "These personal assistants are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Row-Bot",
            "Pick it when": "You want a local-first assistant with memory, workflows and approvals",
            "Price": "Free"
          },
          {
            "Tool": "[Rowboat](/power-local-llm/rowboat-review)",
            "Pick it when": "You want an AI coworker that keeps a Markdown knowledge graph",
            "Price": "Free"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving personal agent with persistent memory",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What is the difference between Row-Bot and Thoth?",
            "a": "The README says Row-Bot was formerly called Thoth. Users of early builds should first run a migration-capable earlier release before upgrading."
          },
          {
            "q": "Is Row-Bot open source?",
            "a": "Yes. The repository is under Apache-2.0, and the website says it is free and open source with no account."
          },
          {
            "q": "Can I run it in a browser?",
            "a": "Yes. The README describes a Row-Bot on Railway, which Railway bills directly, usually $5 to $10 a month, or any host that runs the container image."
          },
          {
            "q": "Does it update itself?",
            "a": "The README says an installed Row-Bot checks GitHub about once a day, downloads changed files and offers a restart. Background checks can be turned off."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Row-Bot suits people who want an open-source assistant that keeps memory and workflows on their own computer and can use Ollama or another local server.",
          "The reservations: it is a large, fast-moving project from one maintainer, install statistics are on by default and PromptQuorum did not test it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/siddsachar/row-bot) — README and licence.",
          "[Releases](https://github.com/siddsachar/row-bot/releases) — version 5.5.1 and installers.",
          "[row-bot.ai](https://row-bot.ai) — product site.",
          "[Privacy and safety](https://row-bot.ai/docs/privacy-safety/) — external calls.",
          "[Documentation](https://row-bot.ai/docs/) — setup and models."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Rowboat Review](/power-local-llm/rowboat-review) — another open-source AI coworker.",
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
    "heroImage": "/images/row-bot-review-hero-de.webp",
    "title": "Row-Bot im Test: Lokaler KI-Assistent",
    "seoTitle": "Row-Bot im Test: Lokaler Desktop-KI-Assistent (Thoth)",
    "intro": "Row-Bot, früher Thoth, ist ein kostenloser, quelloffener Desktop-KI-Assistent, der Gespräche, Gedächtnis und Workflows auf Ihrem Computer hält und mit lokalen oder gehosteten Modellen arbeiten kann. Der Test behandelt Downloads, Modelle, Datenschutz und Alternativen.",
    "metaDescription": "Row-Bot ist ein quelloffener lokaler KI-Assistent für Windows, macOS und Linux mit Ollama, LM Studio oder Cloud-Schlüsseln. Downloads, Datenschutz.",
    "twitterDescription": "Row-Bot im Test: quelloffener lokaler KI-Assistent, früher Thoth, mit lokalen oder Cloud-Modellen. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die einen quelloffenen KI-Assistenten mit Gedächtnis, Workflows und Freigaben auf dem eigenen Computer möchten und ihn mit einem lokalen Modellserver wie Ollama kombinieren können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "row-bot review",
    "targetKeywords": [
      "row-bot test",
      "thoth ki-assistent",
      "row-bot ollama",
      "lokaler ki-assistent",
      "open source ki-assistent desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Row-Bot ist ein kostenloser, quelloffener Desktop-KI-Assistent, der Gespräche, Gedächtnis und Workflows auf Ihrem Computer hält.** Er kann mit einem lokalen Modellserver wie Ollama oder mit einem gehosteten Modell über Ihr eigenes Abo oder Ihren Schlüssel arbeiten. Der Test beruht auf Repository, Dokumentation und Website, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Row-Bot KI-Modelle lokal aus?",
        "answer": "Das ist möglich. Row-Bot arbeitet mit Ollama, LM Studio, vLLM oder llama.cpp oder lädt ein zu Ihrer Grafikkarte passendes Modell herunter. Gehostete Modelle sind optional und brauchen Ihr eigenes Abo oder Ihren Schlüssel.",
        "bullets": [
          "Der Quellcode steht unter Apache-2.0, die Software ist kostenlos nutzbar.",
          "Es gibt Installer für Windows, macOS auf Apple Silicon und Linux.",
          "Laut README ist die einzige eigene Telemetrie eine Installationsstatistik, standardmäßig an und abschaltbar."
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
        "label": "Row-Bot holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-row-bot"
      },
      {
        "label": "Modelle und Anbieter",
        "anchor": "models-and-providers"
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
            "text": "Row-Bot ist ein Desktop-Assistent, der sich erinnert, Workflows ausführt und vor riskanten Aktionen nachfragt."
          },
          {
            "type": "plain-terms",
            "text": "Sie sprechen in Unterhaltungen mit ihm; er führt einen lokalen Wissensgraphen, arbeitet in Ordnern, die Sie freigeben, und wartet auf Ihre Zustimmung."
          }
        ],
        "items": [
          "Unterhaltungen, Gedächtnis und Einstellungen liegen laut Projekt in einem Datenordner auf Ihrem Computer.",
          "Modelle können lokal sein (Ollama, LM Studio, vLLM, llama.cpp), ein gehostetes Abo oder Ihr eigener API-Schlüssel.",
          "Das README nennt Workflows, Designs, Code-Ordner, Sprache, Kanäle wie Telegram und Slack sowie Anbindungen an Apps.",
          "Laut README warten riskante Aktionen auf Freigabe, und ein Aktivitätsprotokoll listet jede Aktion.",
          "Der Entwickler ist eine Einzelperson; das Projekt hieß vor Row-Bot Thoth."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Row-Bot herunterladen",
        "content": [
          "**Laden Sie den Windows-Installer oder das macOS-DMG von GitHub Releases herunter oder nutzen Sie den Ein-Zeilen-Installer für Linux.** Außerdem gibt es ein Docker-Image und eine gehostete Variante auf Railway."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[row-bot.ai](https://row-bot.ai)"
          },
          {
            "Angebot": "Desktop-Download",
            "Link": "[Row-Bot-Releases](https://github.com/siddsachar/row-bot/releases/latest)"
          },
          {
            "Angebot": "Im Browser",
            "Link": "[Row-Bot im Browser](https://row-bot.ai/docs/getting-started/in-your-browser)"
          },
          {
            "Angebot": "Docker",
            "Link": "[Docker- und VPS-Betrieb](https://row-bot.ai/docs/operations/docker)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[row-bot auf GitHub](https://github.com/siddsachar/row-bot)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://row-bot.ai/docs/)"
          },
          {
            "Angebot": "Datenschutz",
            "Link": "[Datenschutz und Sicherheit](https://row-bot.ai/docs/privacy-safety/)"
          }
        ],
        "note": "Windows 10/11 64 Bit (Installer, rund 420 MB); macOS 14 oder neuer auf Apple Silicon (DMG, rund 640 MB); Linux x86_64 (Tarball, rund 810 MB). Ein lokaler Modellserver ist optional."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Row-Bot"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Row-Bot": "5.5.1 (veröffentlicht am 16. Dezember 2026)"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Row-Bot": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Row-Bot": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Row-Bot": "Windows, macOS (Apple Silicon), Linux, Docker, Browser"
          },
          {
            "Merkmal": "KI",
            "Row-Bot": "Lokale Server (Ollama, LM Studio, vLLM, llama.cpp) oder gehostete Abos und API-Schlüssel"
          },
          {
            "Merkmal": "Preis",
            "Row-Bot": "Kostenlos; das Hosting bei Railway rechnet Railway ab"
          },
          {
            "Merkmal": "Entwickler",
            "Row-Bot": "Einzelperson (siddsachar auf GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-row-bot",
        "title": "Was Row-Bot leistet",
        "content": [
          "**Row-Bot ist ein Desktop-Assistent, der mit Modellen, Gedächtnis und Werkzeugen echte Arbeit erledigen soll.** Laut README hält er Wichtiges in einem lokalen Wissensgraphen und arbeitet in den Dateien, Code-Ordnern, Designs, Workflows und Kanälen, die Sie ihm geben.",
          "Aufgeführt sind delegierte Agenten und Ziele, Workflows nach Zeitplan oder per Webhook, Design-Bereiche für Präsentationen und Dokumente, Code-Ordner mit Git und optionaler Docker-Sandbox sowie ein Videostudio.",
          "Außerdem nennt das README Anbindungen an Dienste wie GitHub, Notion, Linear oder Stripe, MCP-Unterstützung, Computer Use unter Windows und macOS als optionale Betaversion sowie Kanäle wie Telegram, WhatsApp, Discord, Slack und SMS.",
          "Für Sprache nennt das README Whisper und Kokoro auf dem eigenen Computer sowie Cloud-Sprache mit eigenen Schlüsseln. Laut README warten riskante Aktionen auf Freigabe, und ein Aktivitätsprotokoll listet jede Aktion."
        ]
      },
      "details": {
        "id": "models-and-providers",
        "title": "Modelle und Anbieter: lokal oder gehostet",
        "content": [
          "**Beim ersten Start fragt Row-Bot, womit es denken soll: mit einem Modell auf diesem Computer, mit einem Abo, mit einem API-Schlüssel oder mit kostenlosen OpenRouter-Modellen.** Die Wahl wird zum Standardmodell.",
          "Das README nennt Ollama, LM Studio, vLLM und llama.cpp als lokale Server sowie ein Modell, das Row-Bot passend zur Grafikkarte herunterlädt. PromptQuorum hat keines davon getestet."
        ],
        "columns": [
          "Einstellung",
          "Was die Doku sagt"
        ],
        "rows": [
          {
            "Einstellung": "Lokale Modelle",
            "Was die Doku sagt": "Ollama, LM Studio, vLLM, llama.cpp oder ein von Row-Bot geladenes Modell"
          },
          {
            "Einstellung": "Gehostete Abos",
            "Was die Doku sagt": "ChatGPT-, Claude- oder Grok-Abo"
          },
          {
            "Einstellung": "API-Schlüssel",
            "Was die Doku sagt": "API-Schlüssel eines Anbieters oder ein eigener kompatibler Endpunkt"
          },
          {
            "Einstellung": "Kostenlose Option",
            "Was die Doku sagt": "Kostenlose OpenRouter-Modelle; manche kostenlosen Hosts speichern oder trainieren eventuell mit Prompts"
          },
          {
            "Einstellung": "Sprache",
            "Was die Doku sagt": "Whisper, ein Streaming-Modell und Kokoro auf diesem Computer; oder Cloud-Sprache"
          },
          {
            "Einstellung": "Zugangsdaten",
            "Was die Doku sagt": "Im Anmeldedaten-Speicher von Windows, macOS oder Linux abgelegt"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Row-Bot wird als Local-First beschrieben, was laut Doku nicht heißt, dass jede Funktion offline läuft.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Laut README bleiben Unterhaltungen, Gedächtnis und Einstellungen auf Ihrem Rechner, und Anfragen gehen nur an den Anbieter oder Endpunkt, den Sie wählen.",
          "Laut README ist die einzige eigene Telemetrie eine Installationsstatistik: einmal täglich eine Zufalls-ID, die Version und das System. Sie ist standardmäßig an und lässt sich in den Einstellungen abschalten.",
          "Die Datenschutzseite sagt, dass gehostete Modelle, Websuche, Browser-Aktionen, Konto-Werkzeuge, Kanäle, MCP-Server, Plugins und Cloud-Sprache bei Nutzung Daten nach außen senden können.",
          "Die App fragt etwa einmal täglich bei GitHub nach Updates und lädt geänderte Dateien herunter, sofern Sie das nicht abschalten.",
          "Es wurde keine Firmenadresse und keine Datenschutzerklärung mit Länderangabe gefunden, daher wird kein Sitzland angezeigt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Row-Bot im Vergleich",
        "content": [
          "Diese persönlichen Assistenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Geeignet, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Row-Bot",
            "Geeignet, wenn": "Sie einen lokalen Assistenten mit Gedächtnis, Workflows und Freigaben wollen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Rowboat](/de/power-local-llm/rowboat-review)",
            "Geeignet, wenn": "Sie einen KI-Kollegen mit Markdown-Wissensgraph möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Geeignet, wenn": "Sie einen selbstlernenden persönlichen Agenten mit dauerhaftem Gedächtnis möchten",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Was ist der Unterschied zwischen Row-Bot und Thoth?",
            "a": "Laut README hieß Row-Bot früher Thoth. Wer frühe Versionen nutzt, soll vor dem Upgrade zuerst eine frühere Version mit Migrationsfunktion ausführen."
          },
          {
            "q": "Ist Row-Bot quelloffen?",
            "a": "Ja. Das Repository steht unter Apache-2.0, und die Website nennt es kostenlos und quelloffen, ohne Konto."
          },
          {
            "q": "Kann ich es im Browser nutzen?",
            "a": "Ja. Das README beschreibt ein Row-Bot auf Railway, das Railway direkt abrechnet, meist 5 bis 10 US-Dollar im Monat, oder jeden Host, der das Container-Image ausführt."
          },
          {
            "q": "Aktualisiert es sich selbst?",
            "a": "Laut README prüft ein installiertes Row-Bot etwa einmal täglich GitHub, lädt geänderte Dateien herunter und bietet einen Neustart an. Die Hintergrundprüfung lässt sich abschalten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Row-Bot eignet sich für Menschen, die einen quelloffenen Assistenten mit Gedächtnis und Workflows auf dem eigenen Computer möchten und Ollama oder einen anderen lokalen Server nutzen können.",
          "Die Vorbehalte: Es ist ein großes, schnell wachsendes Projekt eines einzelnen Entwicklers, die Installationsstatistik ist standardmäßig aktiv, und PromptQuorum hat es nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/siddsachar/row-bot) — README und Lizenz.",
          "[Releases](https://github.com/siddsachar/row-bot/releases) — Version 5.5.1 und Installer.",
          "[row-bot.ai](https://row-bot.ai) — Produktwebsite.",
          "[Datenschutz und Sicherheit](https://row-bot.ai/docs/privacy-safety/) — externe Aufrufe.",
          "[Dokumentation](https://row-bot.ai/docs/) — Einrichtung und Modelle."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Rowboat im Test](/de/power-local-llm/rowboat-review) — ein weiterer quelloffener KI-Kollege.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr lokale KI-Tools."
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
    "heroImage": "/images/row-bot-review-hero-es.webp",
    "title": "Row-Bot: asistente de IA local primero",
    "seoTitle": "Row-Bot: asistente de IA de escritorio con enfoque local",
    "intro": "Row-Bot, antes Thoth, es un asistente de IA de escritorio gratuito y de código abierto que guarda conversaciones, memoria y flujos de trabajo en tu ordenador y puede usar modelos locales o alojados. Esta reseña cubre descargas, modelos, privacidad y alternativas.",
    "metaDescription": "Row-Bot es un asistente de IA de código abierto y local para Windows, macOS y Linux con Ollama, LM Studio o claves en la nube. Descargas y privacidad.",
    "twitterDescription": "Reseña de Row-Bot: asistente de IA de código abierto con enfoque local, antes Thoth, con modelos locales o en la nube. Fuentes revisadas, sin prueba práctica.",
    "audience": "Personas que quieren un asistente de IA de código abierto con memoria, flujos de trabajo y aprobaciones en su propio ordenador, y que pueden combinarlo con un servidor de modelos local como Ollama.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "row-bot review",
    "targetKeywords": [
      "reseña row-bot",
      "thoth asistente ia",
      "row-bot ollama",
      "asistente ia local",
      "asistente ia código abierto escritorio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Row-Bot es un asistente de IA de escritorio gratuito y de código abierto que guarda conversaciones, memoria y flujos de trabajo en tu ordenador.** Puede pensar con un servidor de modelos local como Ollama o con un modelo alojado mediante tu propio plan o clave. Esta reseña se basa en el repositorio, la documentación y el sitio web, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Row-Bot ejecuta modelos de IA en local?",
        "answer": "Puede hacerlo. Row-Bot funciona con Ollama, LM Studio, vLLM o llama.cpp, o descarga un modelo adecuado para tu tarjeta gráfica. Los modelos alojados son opcionales y requieren tu propio plan o clave.",
        "bullets": [
          "El código fuente es Apache-2.0 y el software es gratuito.",
          "Hay instaladores para Windows, macOS con Apple silicon y Linux.",
          "Según el README, su única telemetría propia son estadísticas de instalación, activadas por defecto y desactivables."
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
        "label": "Obtener Row-Bot",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-row-bot"
      },
      {
        "label": "Modelos y proveedores",
        "anchor": "models-and-providers"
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
            "text": "Row-Bot es un asistente de escritorio que recuerda, ejecuta flujos de trabajo y pregunta antes de acciones arriesgadas."
          },
          {
            "type": "plain-terms",
            "text": "Hablas con él en conversaciones; mantiene un grafo de conocimiento local, trabaja en las carpetas que le das y espera tu aprobación."
          }
        ],
        "items": [
          "Según el proyecto, las conversaciones, la memoria y los ajustes están en una carpeta de datos de tu ordenador.",
          "Los modelos pueden ser locales (Ollama, LM Studio, vLLM, llama.cpp), un plan alojado o tu propia clave de API.",
          "El README enumera flujos de trabajo, diseños, carpetas de código, voz, canales como Telegram y Slack, y conectores a aplicaciones.",
          "Según el README, las acciones arriesgadas esperan aprobación y un registro de actividad lista cada acción.",
          "El autor es un desarrollador individual; el proyecto se llamaba Thoth antes de Row-Bot."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Row-Bot",
        "content": [
          "**Descarga el instalador de Windows o el DMG de macOS desde GitHub Releases, o usa el instalador de una línea para Linux.** También existen una imagen de Docker y una opción alojada en Railway."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[row-bot.ai](https://row-bot.ai)"
          },
          {
            "Elemento": "Descarga de escritorio",
            "Enlace": "[Versiones de Row-Bot](https://github.com/siddsachar/row-bot/releases/latest)"
          },
          {
            "Elemento": "En el navegador",
            "Enlace": "[Row-Bot en el navegador](https://row-bot.ai/docs/getting-started/in-your-browser)"
          },
          {
            "Elemento": "Docker",
            "Enlace": "[Operación con Docker y VPS](https://row-bot.ai/docs/operations/docker)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[row-bot en GitHub](https://github.com/siddsachar/row-bot)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://row-bot.ai/docs/)"
          },
          {
            "Elemento": "Privacidad",
            "Enlace": "[Privacidad y seguridad](https://row-bot.ai/docs/privacy-safety/)"
          }
        ],
        "note": "Windows 10/11 de 64 bits (instalador, unos 420 MB); macOS 14 o posterior con Apple silicon (DMG, unos 640 MB); Linux x86_64 (tarball, unos 810 MB). Un servidor de modelos local es opcional."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Row-Bot"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Row-Bot": "5.5.1 (publicada el 16 de diciembre de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "Row-Bot": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Row-Bot": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Row-Bot": "Windows, macOS (Apple silicon), Linux, Docker, navegador"
          },
          {
            "Atributo": "IA",
            "Row-Bot": "Servidores locales (Ollama, LM Studio, vLLM, llama.cpp) o planes alojados y claves de API"
          },
          {
            "Atributo": "Precio",
            "Row-Bot": "Gratis; el alojamiento en Railway lo factura Railway"
          },
          {
            "Atributo": "Autor",
            "Row-Bot": "Desarrollador individual (siddsachar en GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-row-bot",
        "title": "Qué hace Row-Bot",
        "content": [
          "**Row-Bot es un asistente de escritorio para hacer trabajo real con modelos, memoria y herramientas.** Según el README, guarda lo importante en un grafo de conocimiento local y trabaja en los archivos, carpetas de código, diseños, flujos de trabajo y canales que le des.",
          "Enumera agentes delegados y objetivos, flujos de trabajo programados o por webhook, paneles de diseño para presentaciones y documentos, carpetas de código con Git y un sandbox de Docker opcional, y un estudio de vídeo.",
          "También enumera conectores a servicios como GitHub, Notion, Linear o Stripe, compatibilidad con MCP, Computer Use en Windows y macOS como beta opcional, y canales como Telegram, WhatsApp, Discord, Slack y SMS.",
          "Para la voz, el README nombra Whisper y Kokoro en tu propio ordenador, y voz en la nube con tus propias claves. Según el README, las acciones arriesgadas esperan aprobación y un registro de actividad lista cada acción."
        ]
      },
      "details": {
        "id": "models-and-providers",
        "title": "Modelos y proveedores: locales o alojados",
        "content": [
          "**En el primer arranque Row-Bot pregunta cómo debe pensar: con un modelo en este ordenador, con una suscripción, con una clave de API o con modelos gratuitos de OpenRouter.** La elección se convierte en el modelo predeterminado.",
          "El README nombra Ollama, LM Studio, vLLM y llama.cpp como servidores locales, y un modelo que Row-Bot descarga según tu tarjeta gráfica. PromptQuorum no probó ninguno."
        ],
        "columns": [
          "Ajuste",
          "Qué dice la documentación"
        ],
        "rows": [
          {
            "Ajuste": "Modelos locales",
            "Qué dice la documentación": "Ollama, LM Studio, vLLM, llama.cpp o un modelo que descarga Row-Bot"
          },
          {
            "Ajuste": "Planes alojados",
            "Qué dice la documentación": "Plan de ChatGPT, Claude o Grok"
          },
          {
            "Ajuste": "Claves de API",
            "Qué dice la documentación": "Clave de API de un proveedor o tu propio endpoint compatible"
          },
          {
            "Ajuste": "Opción gratuita",
            "Qué dice la documentación": "Modelos gratuitos de OpenRouter; algunos hosts gratuitos pueden conservar o entrenar con los prompts"
          },
          {
            "Ajuste": "Voz",
            "Qué dice la documentación": "Whisper, un modelo en streaming y Kokoro en este ordenador; o voz en la nube"
          },
          {
            "Ajuste": "Secretos",
            "Qué dice la documentación": "Se guardan en el almacén de credenciales de Windows, macOS o Linux"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Row-Bot se describe como local primero, algo que según la documentación no significa que cada función funcione sin conexión.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "El README dice que las conversaciones, la memoria y los ajustes permanecen en tu máquina y que las llamadas solo van al proveedor o endpoint que elijas.",
          "El README dice que su única telemetría propia son estadísticas de instalación: una vez al día un ID aleatorio, la versión y el sistema. Está activada por defecto y se puede desactivar en los ajustes.",
          "La página de privacidad dice que los modelos alojados, la búsqueda web, las acciones del navegador, las herramientas de cuentas, los canales, los servidores MCP, los plugins y la voz en la nube pueden enviar datos al exterior cuando los usas.",
          "La aplicación consulta GitHub aproximadamente una vez al día para buscar actualizaciones y descarga los archivos modificados, salvo que lo desactives.",
          "No se encontró una dirección de empresa ni una política de privacidad que nombre un país, por lo que no se muestra país de sede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Row-Bot frente a alternativas",
        "content": [
          "Estos asistentes personales también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Row-Bot",
            "Elígela cuando": "Quieres un asistente local primero con memoria, flujos de trabajo y aprobaciones",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Rowboat](/es/power-local-llm/rowboat-review)",
            "Elígela cuando": "Quieres un compañero de IA con grafo de conocimiento en Markdown",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela cuando": "Quieres un agente personal que aprende solo, con memoria persistente",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué diferencia hay entre Row-Bot y Thoth?",
            "a": "Según el README, Row-Bot se llamaba antes Thoth. Quien use versiones tempranas debe ejecutar primero una versión anterior con migración antes de actualizar."
          },
          {
            "q": "¿Row-Bot es de código abierto?",
            "a": "Sí. El repositorio es Apache-2.0 y el sitio web lo describe como gratuito y de código abierto, sin cuenta."
          },
          {
            "q": "¿Puedo usarlo en el navegador?",
            "a": "Sí. El README describe un Row-Bot en Railway, que Railway factura directamente, normalmente entre 5 y 10 USD al mes, o cualquier host que ejecute la imagen de contenedor."
          },
          {
            "q": "¿Se actualiza solo?",
            "a": "Según el README, un Row-Bot instalado consulta GitHub aproximadamente una vez al día, descarga los archivos modificados y ofrece reiniciar. Las comprobaciones en segundo plano se pueden desactivar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Row-Bot encaja con quienes quieren un asistente de código abierto que guarde memoria y flujos de trabajo en su propio ordenador y pueda usar Ollama u otro servidor local.",
          "Las reservas: es un proyecto grande y de cambios rápidos de un solo desarrollador, las estadísticas de instalación están activadas por defecto y PromptQuorum no lo probó."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/siddsachar/row-bot) — README y licencia.",
          "[Releases](https://github.com/siddsachar/row-bot/releases) — versión 5.5.1 e instaladores.",
          "[row-bot.ai](https://row-bot.ai) — sitio del producto.",
          "[Privacidad y seguridad](https://row-bot.ai/docs/privacy-safety/) — llamadas externas.",
          "[Documentación](https://row-bot.ai/docs/) — configuración y modelos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Rowboat](/es/power-local-llm/rowboat-review) — otro compañero de IA de código abierto.",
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
    "heroImage": "/images/row-bot-review-hero-fr.webp",
    "title": "Row-Bot : assistant IA local d’abord",
    "seoTitle": "Row-Bot : assistant IA de bureau open source et local",
    "intro": "Row-Bot, anciennement Thoth, est un assistant IA de bureau gratuit et open source qui garde conversations, mémoire et workflows sur votre ordinateur et peut utiliser des modèles locaux ou hébergés. Ce test couvre téléchargements, modèles, confidentialité et alternatives.",
    "metaDescription": "Row-Bot est un assistant IA open source local pour Windows, macOS et Linux, avec Ollama, LM Studio ou clés cloud. Téléchargements, confidentialité.",
    "twitterDescription": "Test de Row-Bot : assistant IA open source local d’abord, anciennement Thoth, avec modèles locaux ou cloud. Sources vérifiées, sans test pratique.",
    "audience": "Personnes qui veulent un assistant IA open source avec mémoire, workflows et validations sur leur propre ordinateur, et qui peuvent l’associer à un serveur de modèles local comme Ollama.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "row-bot review",
    "targetKeywords": [
      "test row-bot",
      "thoth assistant ia",
      "row-bot ollama",
      "assistant ia local",
      "assistant ia open source bureau"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Row-Bot est un assistant IA de bureau gratuit et open source qui garde conversations, mémoire et workflows sur votre ordinateur.** Il peut raisonner avec un serveur de modèles local comme Ollama ou avec un modèle hébergé via votre propre abonnement ou clé. Ce test repose sur le dépôt, la documentation et le site, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Row-Bot exécute-t-il des modèles d’IA en local ?",
        "answer": "C’est possible. Row-Bot fonctionne avec Ollama, LM Studio, vLLM ou llama.cpp, ou télécharge un modèle adapté à votre carte graphique. Les modèles hébergés sont facultatifs et demandent votre propre abonnement ou clé.",
        "bullets": [
          "Le code source est sous Apache-2.0 et le logiciel est gratuit.",
          "Des installateurs existent pour Windows, macOS sur Apple silicon et Linux.",
          "Selon le README, sa seule télémétrie propre est une statistique d’installation, activée par défaut et désactivable."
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
        "label": "Obtenir Row-Bot",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-row-bot"
      },
      {
        "label": "Modèles et fournisseurs",
        "anchor": "models-and-providers"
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
            "text": "Row-Bot est un assistant de bureau qui se souvient, exécute des workflows et demande avant les actions risquées."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui parlez dans des conversations ; il tient un graphe de connaissances local, travaille dans les dossiers que vous lui confiez et attend votre accord."
          }
        ],
        "items": [
          "Selon le projet, conversations, mémoire et réglages sont stockés dans un dossier de données sur votre ordinateur.",
          "Les modèles peuvent être locaux (Ollama, LM Studio, vLLM, llama.cpp), un abonnement hébergé ou votre propre clé d’API.",
          "Le README cite workflows, designs, dossiers de code, voix, canaux comme Telegram et Slack, et connecteurs d’applications.",
          "Selon le README, les actions risquées attendent une validation et un journal d’activité liste chaque action.",
          "L’auteur est un développeur indépendant ; le projet s’appelait Thoth avant Row-Bot."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Row-Bot",
        "content": [
          "**Téléchargez l’installateur Windows ou le DMG macOS depuis GitHub Releases, ou utilisez l’installateur Linux en une ligne.** Une image Docker et une option hébergée sur Railway existent aussi."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[row-bot.ai](https://row-bot.ai)"
          },
          {
            "Élément": "Téléchargement bureau",
            "Lien": "[Versions de Row-Bot](https://github.com/siddsachar/row-bot/releases/latest)"
          },
          {
            "Élément": "Dans le navigateur",
            "Lien": "[Row-Bot dans le navigateur](https://row-bot.ai/docs/getting-started/in-your-browser)"
          },
          {
            "Élément": "Docker",
            "Lien": "[Exploitation Docker et VPS](https://row-bot.ai/docs/operations/docker)"
          },
          {
            "Élément": "Code source",
            "Lien": "[row-bot sur GitHub](https://github.com/siddsachar/row-bot)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://row-bot.ai/docs/)"
          },
          {
            "Élément": "Confidentialité",
            "Lien": "[Confidentialité et sécurité](https://row-bot.ai/docs/privacy-safety/)"
          }
        ],
        "note": "Windows 10/11 64 bits (installateur, environ 420 Mo) ; macOS 14 ou plus récent sur Apple silicon (DMG, environ 640 Mo) ; Linux x86_64 (archive, environ 810 Mo). Un serveur de modèles local est facultatif."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Row-Bot"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Row-Bot": "5.5.1 (publiée le 16 décembre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "Row-Bot": "22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Row-Bot": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "Row-Bot": "Windows, macOS (Apple silicon), Linux, Docker, navigateur"
          },
          {
            "Critère": "IA",
            "Row-Bot": "Serveurs locaux (Ollama, LM Studio, vLLM, llama.cpp) ou abonnements hébergés et clés d’API"
          },
          {
            "Critère": "Prix",
            "Row-Bot": "Gratuit ; l’hébergement Railway est facturé par Railway"
          },
          {
            "Critère": "Auteur",
            "Row-Bot": "Développeur indépendant (siddsachar sur GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-row-bot",
        "title": "Ce que fait Row-Bot",
        "content": [
          "**Row-Bot est un assistant de bureau pour travailler concrètement avec des modèles, de la mémoire et des outils.** Selon le README, il garde l’essentiel dans un graphe de connaissances local et travaille dans les fichiers, dossiers de code, designs, workflows et canaux que vous lui donnez.",
          "Il cite des agents délégués et des objectifs, des workflows planifiés ou déclenchés par webhook, des panneaux de design pour présentations et documents, des dossiers de code avec Git et un bac à sable Docker facultatif, et un studio vidéo.",
          "Il cite aussi des connecteurs vers GitHub, Notion, Linear ou Stripe, la prise en charge de MCP, Computer Use sous Windows et macOS en bêta facultative, et des canaux comme Telegram, WhatsApp, Discord, Slack et SMS.",
          "Pour la voix, le README nomme Whisper et Kokoro sur votre ordinateur, et la voix cloud avec vos propres clés. Selon le README, les actions risquées attendent une validation et un journal d’activité liste chaque action."
        ]
      },
      "details": {
        "id": "models-and-providers",
        "title": "Modèles et fournisseurs : local ou hébergé",
        "content": [
          "**Au premier lancement, Row-Bot demande comment il doit raisonner : avec un modèle sur cet ordinateur, avec un abonnement, avec une clé d’API ou avec les modèles gratuits d’OpenRouter.** Le choix devient le modèle par défaut.",
          "Le README nomme Ollama, LM Studio, vLLM et llama.cpp comme serveurs locaux, ainsi qu’un modèle que Row-Bot télécharge selon votre carte graphique. PromptQuorum n’en a testé aucun."
        ],
        "columns": [
          "Réglage",
          "Ce que dit la doc"
        ],
        "rows": [
          {
            "Réglage": "Modèles locaux",
            "Ce que dit la doc": "Ollama, LM Studio, vLLM, llama.cpp ou un modèle téléchargé par Row-Bot"
          },
          {
            "Réglage": "Abonnements hébergés",
            "Ce que dit la doc": "Abonnement ChatGPT, Claude ou Grok"
          },
          {
            "Réglage": "Clés d’API",
            "Ce que dit la doc": "Clé d’API d’un fournisseur ou votre propre point d’accès compatible"
          },
          {
            "Réglage": "Option gratuite",
            "Ce que dit la doc": "Modèles gratuits d’OpenRouter ; certains hébergeurs gratuits peuvent conserver ou entraîner sur les prompts"
          },
          {
            "Réglage": "Voix",
            "Ce que dit la doc": "Whisper, un modèle en continu et Kokoro sur cet ordinateur ; ou voix cloud"
          },
          {
            "Réglage": "Secrets",
            "Ce que dit la doc": "Stockés dans le coffre d’identifiants de Windows, macOS ou Linux"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Row-Bot est décrit comme local d’abord, ce qui ne veut pas dire, selon la doc, que chaque fonction marche hors ligne.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Le README indique que conversations, mémoire et réglages restent sur votre machine et que les appels ne vont qu’au fournisseur ou point d’accès que vous choisissez.",
          "Le README indique que sa seule télémétrie propre est une statistique d’installation : une fois par jour, un identifiant aléatoire, la version et le système. Elle est activée par défaut et peut être désactivée dans les réglages.",
          "La page de confidentialité indique que modèles hébergés, recherche web, actions du navigateur, outils de comptes, canaux, serveurs MCP, plugins et voix cloud peuvent envoyer des données à l’extérieur quand vous les utilisez.",
          "L’application interroge GitHub environ une fois par jour pour les mises à jour et télécharge les fichiers modifiés, sauf si vous le désactivez.",
          "Aucune adresse d’entreprise ni politique de confidentialité nommant un pays n’a été trouvée ; aucun pays de siège n’est donc affiché."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Row-Bot face aux alternatives",
        "content": [
          "Ces assistants personnels figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Row-Bot",
            "À choisir si": "Vous voulez un assistant local d’abord avec mémoire, workflows et validations",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Rowboat](/fr/power-local-llm/rowboat-review)",
            "À choisir si": "Vous voulez un collègue IA avec graphe de connaissances en Markdown",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent personnel qui s’améliore seul, avec mémoire persistante",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelle différence entre Row-Bot et Thoth ?",
            "a": "Selon le README, Row-Bot s’appelait Thoth. Les utilisateurs de versions anciennes doivent d’abord lancer une version antérieure capable de migration avant de mettre à jour."
          },
          {
            "q": "Row-Bot est-il open source ?",
            "a": "Oui. Le dépôt est sous Apache-2.0 et le site le présente comme gratuit et open source, sans compte."
          },
          {
            "q": "Puis-je l’utiliser dans un navigateur ?",
            "a": "Oui. Le README décrit un Row-Bot sur Railway, que Railway facture directement, en général 5 à 10 USD par mois, ou tout hébergeur qui exécute l’image de conteneur."
          },
          {
            "q": "Se met-il à jour seul ?",
            "a": "Selon le README, un Row-Bot installé interroge GitHub environ une fois par jour, télécharge les fichiers modifiés et propose un redémarrage. Les vérifications en arrière-plan peuvent être désactivées."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Row-Bot convient à ceux qui veulent un assistant open source gardant mémoire et workflows sur leur ordinateur et pouvant utiliser Ollama ou un autre serveur local.",
          "Les réserves : projet vaste et en évolution rapide porté par un seul développeur, statistiques d’installation activées par défaut, et PromptQuorum ne l’a pas testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/siddsachar/row-bot) — README et licence.",
          "[Releases](https://github.com/siddsachar/row-bot/releases) — version 5.5.1 et installateurs.",
          "[row-bot.ai](https://row-bot.ai) — site du produit.",
          "[Confidentialité et sécurité](https://row-bot.ai/docs/privacy-safety/) — appels externes.",
          "[Documentation](https://row-bot.ai/docs/) — installation et modèles."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Rowboat](/fr/power-local-llm/rowboat-review) — un autre collègue IA open source.",
          "[Annuaire des apps d’IA locale](/fr/directory) — plus d’outils d’IA locale."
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
    "heroImage": "/images/row-bot-review-hero-ja.webp",
    "title": "Row-Botレビュー：ローカルファーストのAIアシスタント",
    "seoTitle": "Row-Botレビュー：ローカル重視のデスクトップAIアシスタント",
    "intro": "Row-Bot（旧Thoth）は、会話・記憶・ワークフローを自分のコンピュータに保存し、ローカルまたはホスト型のモデルで動かせる無料のオープンソースのデスクトップAIアシスタントです。このレビューではダウンロード、モデル、プライバシー、代替ツールを扱います。",
    "metaDescription": "Row-BotはWindows・macOS・Linux向けのオープンソースAIアシスタント。OllamaやLM Studio、クラウドキーに対応。ダウンロード、プライバシー、モデルを解説。",
    "twitterDescription": "Row-Botレビュー：旧ThothのオープンソースのローカルファーストなAIアシスタント。ローカルまたはクラウドのモデルに対応。情報源を確認、実機テストなし。",
    "audience": "自分のコンピュータで記憶・ワークフロー・承認を備えたオープンソースのAIアシスタントを使いたく、Ollamaなどのローカルモデルサーバーと組み合わせられる方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "row-bot review",
    "targetKeywords": [
      "row-bot レビュー",
      "thoth aiアシスタント",
      "row-bot ollama",
      "ローカルファースト aiアシスタント",
      "オープンソース aiアシスタント デスクトップ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Row-Botは、会話・記憶・ワークフローを自分のコンピュータに保存する、無料のオープンソースのデスクトップAIアシスタントです。** Ollamaなどのローカルモデルサーバー、または自分のプランやキーによるホスト型モデルで動かせます。このレビューはリポジトリ、ドキュメント、公式サイトに基づいており、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Row-BotはAIモデルをローカルで実行しますか？",
        "answer": "実行できます。Row-BotはOllama、LM Studio、vLLM、llama.cppに対応し、グラフィックスカードに合うモデルを自分でダウンロードすることもできます。ホスト型モデルは任意で、自分のプランまたはキーが必要です。",
        "bullets": [
          "ソースコードはApache-2.0で、ソフトウェアは無料です。",
          "Windows、Apple silicon搭載のmacOS、Linux向けのインストーラーがあります。",
          "READMEによると、自社のテレメトリーはインストール統計のみで、初期設定はオン、無効にできます。"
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
        "label": "Row-Botの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-row-bot"
      },
      {
        "label": "モデルとプロバイダー",
        "anchor": "models-and-providers"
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
            "text": "Row-Botは、記憶し、ワークフローを実行し、リスクのある操作の前に確認するデスクトップアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "会話形式で指示すると、ローカルのナレッジグラフを保持し、許可したフォルダで作業し、承認を待ちます。"
          }
        ],
        "items": [
          "プロジェクトによると、会話・記憶・設定は自分のコンピュータのデータフォルダに保存されます。",
          "モデルはローカル（Ollama、LM Studio、vLLM、llama.cpp）、ホスト型プラン、自分のAPIキーから選べます。",
          "READMEにはワークフロー、デザイン、コードフォルダ、音声、TelegramやSlackなどのチャンネル、アプリ連携が挙げられています。",
          "READMEによると、リスクのある操作は承認を待ち、アクティビティログにすべての操作が記録されます。",
          "作者は個人開発者で、Row-Botになる前の名称はThothでした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Row-Botを入手する",
        "content": [
          "**GitHub ReleasesからWindowsインストーラーまたはmacOSのDMGをダウンロードするか、Linux向けのワンライナーを使います。** DockerイメージとRailwayでのホスト型の選択肢もあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[row-bot.ai](https://row-bot.ai)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[Row-Botのリリース](https://github.com/siddsachar/row-bot/releases/latest)"
          },
          {
            "項目": "ブラウザ版",
            "リンク": "[ブラウザで使うRow-Bot](https://row-bot.ai/docs/getting-started/in-your-browser)"
          },
          {
            "項目": "Docker",
            "リンク": "[DockerとVPSの運用](https://row-bot.ai/docs/operations/docker)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのrow-bot](https://github.com/siddsachar/row-bot)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://row-bot.ai/docs/)"
          },
          {
            "項目": "プライバシー",
            "リンク": "[プライバシーと安全性](https://row-bot.ai/docs/privacy-safety/)"
          }
        ],
        "note": "Windows 10/11 64ビット（インストーラー、約420 MB）、Apple silicon搭載のmacOS 14以降（DMG、約640 MB）、Linux x86_64（tarball、約810 MB）。ローカルモデルサーバーは任意です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Row-Bot"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Row-Bot": "5.5.1（2026年12月16日公開）"
          },
          {
            "項目": "最終更新",
            "Row-Bot": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "Row-Bot": "Apache-2.0"
          },
          {
            "項目": "プラットフォーム",
            "Row-Bot": "Windows、macOS（Apple silicon）、Linux、Docker、ブラウザ"
          },
          {
            "項目": "AI",
            "Row-Bot": "ローカルサーバー（Ollama、LM Studio、vLLM、llama.cpp）、またはホスト型プランとAPIキー"
          },
          {
            "項目": "価格",
            "Row-Bot": "無料。Railwayでのホスティング費用はRailwayが請求"
          },
          {
            "項目": "作者",
            "Row-Bot": "個人開発者（GitHubのsiddsachar）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-row-bot",
        "title": "Row-Botの機能",
        "content": [
          "**Row-Botは、モデル・記憶・ツールを使って実際の作業を進めるデスクトップアシスタントです。** READMEによると、重要な情報をローカルのナレッジグラフに保存し、渡されたファイル、コードフォルダ、デザイン、ワークフロー、チャンネルで作業します。",
          "委任されたエージェントと目標、スケジュールやWebhookで動くワークフロー、プレゼン資料や文書用のデザインパネル、Gitと任意のDockerサンドボックスを備えたコードフォルダ、ビデオスタジオが挙げられています。",
          "GitHub、Notion、Linear、Stripeなどのサービス連携、MCP対応、WindowsとmacOSでの任意のベータ版Computer Use、Telegram、WhatsApp、Discord、Slack、SMSなどのチャンネルも挙げられています。",
          "音声については、自分のコンピュータ上のWhisperとKokoro、および自分のキーによるクラウド音声がREADMEに記載されています。READMEによると、リスクのある操作は承認を待ち、アクティビティログにすべて記録されます。"
        ]
      },
      "details": {
        "id": "models-and-providers",
        "title": "モデルとプロバイダー：ローカルまたはホスト型",
        "content": [
          "**初回起動時に、このコンピュータ上のモデル、サブスクリプション、APIキー、OpenRouterの無料モデルのどれで動かすかを尋ねられます。** 選んだものが既定のモデルになります。",
          "READMEにはローカルサーバーとしてOllama、LM Studio、vLLM、llama.cpp、さらにグラフィックスカードに合わせてRow-Botがダウンロードするモデルが挙げられています。PromptQuorumはいずれも試していません。"
        ],
        "columns": [
          "設定",
          "ドキュメントの記載"
        ],
        "rows": [
          {
            "設定": "ローカルモデル",
            "ドキュメントの記載": "Ollama、LM Studio、vLLM、llama.cpp、またはRow-Botがダウンロードするモデル"
          },
          {
            "設定": "ホスト型プラン",
            "ドキュメントの記載": "ChatGPT、Claude、Grokのプラン"
          },
          {
            "設定": "APIキー",
            "ドキュメントの記載": "プロバイダーのAPIキーまたは互換エンドポイント"
          },
          {
            "設定": "無料の選択肢",
            "ドキュメントの記載": "OpenRouterの無料モデル。無料ホストによってはプロンプトを保持・学習に使う場合があります"
          },
          {
            "設定": "音声",
            "ドキュメントの記載": "このコンピュータ上のWhisper、ストリーミングモデル、Kokoro。またはクラウド音声"
          },
          {
            "設定": "シークレット",
            "ドキュメントの記載": "Windows、macOS、Linuxの資格情報ストアに保存"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**Row-Botはローカルファーストと説明されていますが、ドキュメントによれば、すべての機能がオフラインで動くわけではありません。** PromptQuorumはネットワーク通信を検査していません。"
        ],
        "items": [
          "READMEによると、会話・記憶・設定はお使いのマシンに残り、呼び出しは選んだプロバイダーまたはエンドポイントにのみ送られます。",
          "READMEによると、自社のテレメトリーはインストール統計のみで、1日1回、ランダムなID、バージョン、システム情報を送ります。初期設定はオンで、設定から無効にできます。",
          "プライバシーのページによると、ホスト型モデル、Web検索、ブラウザ操作、アカウントツール、チャンネル、MCPサーバー、プラグイン、クラウド音声は、使用時にデータを外部へ送る場合があります。",
          "アプリは1日に約1回GitHubで更新を確認し、無効にしない限り変更ファイルをダウンロードします。",
          "会社の住所や国名を示すプライバシーポリシーは見つからなかったため、本社所在国は表示していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Row-Botと代替ツール",
        "content": [
          "次のパーソナルアシスタントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Row-Bot",
            "選ぶ場面": "記憶・ワークフロー・承認を備えたローカルファーストのアシスタントが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Rowboat](/ja/power-local-llm/rowboat-review)",
            "選ぶ場面": "Markdownのナレッジグラフを持つAI同僚が欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "選ぶ場面": "自己改善型で永続的な記憶を持つパーソナルエージェントが欲しい",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Row-BotとThothの違いは何ですか？",
            "a": "READMEによると、Row-Botは以前Thothと呼ばれていました。初期のビルドを使っている場合は、アップグレード前に移行に対応した以前のリリースを一度実行する必要があります。"
          },
          {
            "q": "Row-Botはオープンソースですか？",
            "a": "はい。リポジトリはApache-2.0で、公式サイトでも無料・オープンソース・アカウント不要とされています。"
          },
          {
            "q": "ブラウザで使えますか？",
            "a": "はい。READMEにはRailway上のRow-Botが説明されており、費用はRailwayが直接請求し、通常は月5〜10ドルです。コンテナイメージを実行できるホストでも使えます。"
          },
          {
            "q": "自動で更新されますか？",
            "a": "READMEによると、インストール済みのRow-Botは1日に約1回GitHubを確認し、変更ファイルをダウンロードして再起動を促します。バックグラウンド確認は無効にできます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Row-Botは、記憶とワークフローを自分のコンピュータに置き、Ollamaなどのローカルサーバーを使えるオープンソースのアシスタントを求める方に向いています。",
          "留意点：1人の開発者による大規模で変化の速いプロジェクトであること、インストール統計が初期設定でオンであること、PromptQuorumが実機テストをしていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/siddsachar/row-bot) — READMEとライセンス。",
          "[Releases](https://github.com/siddsachar/row-bot/releases) — バージョン5.5.1とインストーラー。",
          "[row-bot.ai](https://row-bot.ai) — 製品サイト。",
          "[プライバシーと安全性](https://row-bot.ai/docs/privacy-safety/) — 外部通信。",
          "[ドキュメント](https://row-bot.ai/docs/) — セットアップとモデル。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Rowboatレビュー](/ja/power-local-llm/rowboat-review) — 別のオープンソースAI同僚。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/row-bot-review-hero-zh.webp",
    "title": "Row-Bot 评测：本地优先的 AI 助手",
    "seoTitle": "Row-Bot 评测：本地优先的开源桌面 AI 助手（原 Thoth）",
    "intro": "Row-Bot（前身为 Thoth）是一款免费开源的桌面 AI 助手，把对话、记忆和工作流保存在你的电脑上，可使用本地或托管模型。本文评测涵盖下载、模型、隐私和替代方案。",
    "metaDescription": "Row-Bot 是适用于 Windows、macOS 和 Linux 的开源本地优先 AI 助手，支持 Ollama、LM Studio 或云端密钥。下载、隐私与模型一览。",
    "twitterDescription": "Row-Bot 评测：前身为 Thoth 的开源本地优先 AI 助手，可用本地或云端模型。已核对来源，未做实际测试。",
    "audience": "希望在自己电脑上使用带记忆、工作流和审批的开源 AI 助手，并可搭配 Ollama 等本地模型服务器的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "row-bot review",
    "targetKeywords": [
      "row-bot 评测",
      "thoth ai 助手",
      "row-bot ollama",
      "本地优先 ai 助手",
      "开源 ai 助手 桌面"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Row-Bot 是一款免费开源的桌面 AI 助手，把对话、记忆和工作流保存在你的电脑上。** 它可以使用 Ollama 等本地模型服务器，也可以通过你自己的订阅或密钥使用托管模型。本文基于代码仓库、文档和官网，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Row-Bot 会在本地运行 AI 模型吗？",
        "answer": "可以。Row-Bot 支持 Ollama、LM Studio、vLLM 或 llama.cpp，也可以下载与你的显卡相匹配的模型。托管模型是可选项，需要你自己的订阅或密钥。",
        "bullets": [
          "源代码为 Apache-2.0，软件可免费使用。",
          "提供 Windows、Apple silicon 版 macOS 和 Linux 的安装包。",
          "据 README，其唯一的自有遥测是安装统计，默认开启，可以关闭。"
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
        "label": "获取 Row-Bot",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-row-bot"
      },
      {
        "label": "模型与服务商",
        "anchor": "models-and-providers"
      },
      {
        "label": "隐私与局限",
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
            "text": "Row-Bot 是一款能记住信息、运行工作流并在高风险操作前征求确认的桌面助手。"
          },
          {
            "type": "plain-terms",
            "text": "你通过对话向它下达任务；它维护本地知识图谱，在你授权的文件夹中工作，并等待你的批准。"
          }
        ],
        "items": [
          "据项目介绍，对话、记忆和设置保存在你电脑上的数据文件夹中。",
          "模型可以是本地的（Ollama、LM Studio、vLLM、llama.cpp）、托管订阅，或你自己的 API 密钥。",
          "README 列出了工作流、设计、代码文件夹、语音、Telegram 和 Slack 等渠道，以及应用连接器。",
          "据 README，高风险操作需等待批准，活动日志会列出每一项操作。",
          "作者是个人开发者；项目在更名为 Row-Bot 之前叫 Thoth。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Row-Bot",
        "content": [
          "**从 GitHub Releases 下载 Windows 安装程序或 macOS 的 DMG，或使用 Linux 的一行命令安装器。** 另有 Docker 镜像和 Railway 上的托管方式。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[row-bot.ai](https://row-bot.ai)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[Row-Bot 发布页](https://github.com/siddsachar/row-bot/releases/latest)"
          },
          {
            "项目": "浏览器使用",
            "链接": "[在浏览器中使用 Row-Bot](https://row-bot.ai/docs/getting-started/in-your-browser)"
          },
          {
            "项目": "Docker",
            "链接": "[Docker 与 VPS 运维](https://row-bot.ai/docs/operations/docker)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 row-bot](https://github.com/siddsachar/row-bot)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://row-bot.ai/docs/)"
          },
          {
            "项目": "隐私",
            "链接": "[隐私与安全](https://row-bot.ai/docs/privacy-safety/)"
          }
        ],
        "note": "Windows 10/11 64 位（安装程序，约 420 MB）；Apple silicon 上的 macOS 14 或更高版本（DMG，约 640 MB）；Linux x86_64（压缩包，约 810 MB）。本地模型服务器为可选。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Row-Bot"
        ],
        "rows": [
          {
            "项目": "版本",
            "Row-Bot": "5.5.1（2026年12月16日发布）"
          },
          {
            "项目": "最近更新",
            "Row-Bot": "2026年12月22日"
          },
          {
            "项目": "许可证",
            "Row-Bot": "Apache-2.0"
          },
          {
            "项目": "平台",
            "Row-Bot": "Windows、macOS（Apple silicon）、Linux、Docker、浏览器"
          },
          {
            "项目": "AI",
            "Row-Bot": "本地服务器（Ollama、LM Studio、vLLM、llama.cpp）或托管订阅与 API 密钥"
          },
          {
            "项目": "价格",
            "Row-Bot": "免费；Railway 托管费用由 Railway 收取"
          },
          {
            "项目": "作者",
            "Row-Bot": "个人开发者（GitHub 上的 siddsachar）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-row-bot",
        "title": "Row-Bot 的功能",
        "content": [
          "**Row-Bot 是一款借助模型、记忆和工具完成实际工作的桌面助手。** 据 README，它把重要信息保存在本地知识图谱中，并在你提供的文件、代码文件夹、设计、工作流和渠道中工作。",
          "README 列出了委派的智能体与目标、按计划或 Webhook 运行的工作流、用于演示文稿和文档的设计面板、带 Git 和可选 Docker 沙箱的代码文件夹，以及视频工作室。",
          "README 还列出了 GitHub、Notion、Linear 或 Stripe 等服务的连接器、MCP 支持、Windows 和 macOS 上作为可选测试版的 Computer Use，以及 Telegram、WhatsApp、Discord、Slack 和短信等渠道。",
          "语音方面，README 提到可在你自己的电脑上使用 Whisper 和 Kokoro，也可用你自己的密钥使用云端语音。据 README，高风险操作需等待批准，活动日志会列出每一项操作。"
        ]
      },
      "details": {
        "id": "models-and-providers",
        "title": "模型与服务商：本地或托管",
        "content": [
          "**首次启动时，Row-Bot 会询问用什么来思考：本机模型、订阅、API 密钥，还是 OpenRouter 免费模型。** 你的选择会成为默认模型。",
          "README 将 Ollama、LM Studio、vLLM 和 llama.cpp 列为本地服务器，并提到 Row-Bot 会按你的显卡下载合适的模型。PromptQuorum 未测试其中任何一种。"
        ],
        "columns": [
          "设置",
          "文档说明"
        ],
        "rows": [
          {
            "设置": "本地模型",
            "文档说明": "Ollama、LM Studio、vLLM、llama.cpp，或 Row-Bot 下载的模型"
          },
          {
            "设置": "托管订阅",
            "文档说明": "ChatGPT、Claude 或 Grok 订阅"
          },
          {
            "设置": "API 密钥",
            "文档说明": "服务商的 API 密钥，或你自己的兼容端点"
          },
          {
            "设置": "免费选项",
            "文档说明": "OpenRouter 免费模型；部分免费托管方可能保留或使用提示词训练"
          },
          {
            "设置": "语音",
            "文档说明": "本机上的 Whisper、流式模型和 Kokoro；或云端语音"
          },
          {
            "设置": "密钥凭据",
            "文档说明": "保存在 Windows、macOS 或 Linux 的凭据存储中"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与局限",
        "content": [
          "**Row-Bot 被描述为本地优先，但文档指出这并不意味着每项功能都能离线使用。** PromptQuorum 未检查其网络流量。"
        ],
        "items": [
          "README 称对话、记忆和设置保留在你的电脑上，调用只发往你选择的服务商或端点。",
          "README 称其唯一的自有遥测是安装统计：每天一次，包含随机 ID、版本和系统。默认开启，可在设置中关闭。",
          "隐私页面指出，托管模型、网络搜索、浏览器操作、账户工具、渠道、MCP 服务器、插件和云端语音在使用时可能向外发送数据。",
          "应用约每天向 GitHub 检查一次更新，并下载变更的文件，除非你将其关闭。",
          "未找到公司地址或指明国家的隐私政策，因此不显示总部所在国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Row-Bot 与替代方案",
        "content": [
          "以下个人助手也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Row-Bot",
            "适合场景": "想要带记忆、工作流和审批的本地优先助手",
            "价格": "免费"
          },
          {
            "工具": "[Rowboat](/zh/power-local-llm/rowboat-review)",
            "适合场景": "想要以 Markdown 知识图谱工作的 AI 同事",
            "价格": "免费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "想要能自我改进、具备持久记忆的个人智能体",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Row-Bot 与 Thoth 有什么区别？",
            "a": "据 README，Row-Bot 以前叫 Thoth。使用早期版本的用户应先运行支持迁移的旧版本，再升级。"
          },
          {
            "q": "Row-Bot 是开源的吗？",
            "a": "是。仓库采用 Apache-2.0，官网称其免费、开源且无需账户。"
          },
          {
            "q": "可以在浏览器中使用吗？",
            "a": "可以。README 介绍了运行在 Railway 上的 Row-Bot，费用由 Railway 直接收取，通常每月 5 至 10 美元；也可使用任何能运行容器镜像的主机。"
          },
          {
            "q": "它会自动更新吗？",
            "a": "据 README，已安装的 Row-Bot 约每天检查一次 GitHub，下载变更的文件并提示重启。后台检查可以关闭。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Row-Bot 适合想把记忆和工作流放在自己电脑上、并可使用 Ollama 或其他本地服务器的开源助手用户。",
          "需要留意：这是由一位开发者维护的大型快速迭代项目，安装统计默认开启，且 PromptQuorum 未对其做过测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/siddsachar/row-bot) — README 与许可证。",
          "[Releases](https://github.com/siddsachar/row-bot/releases) — 5.5.1 版本与安装包。",
          "[row-bot.ai](https://row-bot.ai) — 产品官网。",
          "[隐私与安全](https://row-bot.ai/docs/privacy-safety/) — 外部调用。",
          "[文档](https://row-bot.ai/docs/) — 设置与模型。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Rowboat 评测](/zh/power-local-llm/rowboat-review) — 另一款开源 AI 同事。",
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
    "heroImage": "/images/row-bot-review-hero-pt.webp",
    "title": "Row-Bot: assistente de IA local primeiro",
    "seoTitle": "Row-Bot: assistente de IA de desktop com foco local",
    "intro": "Row-Bot, antes Thoth, é um assistente de IA de desktop gratuito e de código aberto que guarda conversas, memória e fluxos de trabalho no seu computador e pode usar modelos locais ou hospedados. Esta análise cobre downloads, modelos, privacidade e alternativas.",
    "metaDescription": "Row-Bot é um assistente de IA de código aberto e local para Windows, macOS e Linux, com Ollama, LM Studio ou chaves na nuvem. Downloads e privacidade.",
    "twitterDescription": "Análise do Row-Bot: assistente de IA de código aberto com foco local, antes Thoth, com modelos locais ou na nuvem. Fontes verificadas, sem teste prático.",
    "audience": "Pessoas que querem um assistente de IA de código aberto com memória, fluxos de trabalho e aprovações no próprio computador e que podem combiná-lo com um servidor de modelos local como o Ollama.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "row-bot review",
    "targetKeywords": [
      "análise row-bot",
      "thoth assistente ia",
      "row-bot ollama",
      "assistente de ia local",
      "assistente de ia código aberto desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Row-Bot é um assistente de IA de desktop gratuito e de código aberto que guarda conversas, memória e fluxos de trabalho no seu computador.** Ele pode pensar com um servidor de modelos local, como o Ollama, ou com um modelo hospedado por meio do seu próprio plano ou chave. Esta análise se baseia no repositório, na documentação e no site, não em um teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Row-Bot executa modelos de IA localmente?",
        "answer": "Pode executar. O Row-Bot funciona com Ollama, LM Studio, vLLM ou llama.cpp, ou baixa um modelo adequado à sua placa de vídeo. Modelos hospedados são opcionais e exigem seu próprio plano ou chave.",
        "bullets": [
          "O código-fonte é Apache-2.0 e o software é gratuito.",
          "Há instaladores para Windows, macOS em Apple silicon e Linux.",
          "Segundo o README, sua única telemetria própria são estatísticas de instalação, ativadas por padrão e desativáveis."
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
        "label": "Obter o Row-Bot",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-row-bot"
      },
      {
        "label": "Modelos e provedores",
        "anchor": "models-and-providers"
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
            "text": "O Row-Bot é um assistente de desktop que lembra, executa fluxos de trabalho e pergunta antes de ações arriscadas."
          },
          {
            "type": "plain-terms",
            "text": "Você conversa com ele; ele mantém um grafo de conhecimento local, trabalha nas pastas que você der e aguarda a sua aprovação."
          }
        ],
        "items": [
          "Segundo o projeto, conversas, memória e configurações ficam em uma pasta de dados no seu computador.",
          "Os modelos podem ser locais (Ollama, LM Studio, vLLM, llama.cpp), um plano hospedado ou sua própria chave de API.",
          "O README lista fluxos de trabalho, designs, pastas de código, voz, canais como Telegram e Slack e conectores de aplicativos.",
          "Segundo o README, ações arriscadas aguardam aprovação e um registro de atividades lista cada ação.",
          "O autor é um desenvolvedor individual; o projeto se chamava Thoth antes de Row-Bot."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Row-Bot",
        "content": [
          "**Baixe o instalador do Windows ou o DMG do macOS no GitHub Releases, ou use o instalador de uma linha para Linux.** Também existem uma imagem Docker e uma opção hospedada no Railway."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[row-bot.ai](https://row-bot.ai)"
          },
          {
            "Item": "Download para desktop",
            "Link": "[Versões do Row-Bot](https://github.com/siddsachar/row-bot/releases/latest)"
          },
          {
            "Item": "No navegador",
            "Link": "[Row-Bot no navegador](https://row-bot.ai/docs/getting-started/in-your-browser)"
          },
          {
            "Item": "Docker",
            "Link": "[Operação com Docker e VPS](https://row-bot.ai/docs/operations/docker)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[row-bot no GitHub](https://github.com/siddsachar/row-bot)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://row-bot.ai/docs/)"
          },
          {
            "Item": "Privacidade",
            "Link": "[Privacidade e segurança](https://row-bot.ai/docs/privacy-safety/)"
          }
        ],
        "note": "Windows 10/11 de 64 bits (instalador, cerca de 420 MB); macOS 14 ou superior em Apple silicon (DMG, cerca de 640 MB); Linux x86_64 (tarball, cerca de 810 MB). Um servidor de modelos local é opcional."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Row-Bot"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Row-Bot": "5.5.1 (lançada em 16 de dezembro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "Row-Bot": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Row-Bot": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Row-Bot": "Windows, macOS (Apple silicon), Linux, Docker, navegador"
          },
          {
            "Atributo": "IA",
            "Row-Bot": "Servidores locais (Ollama, LM Studio, vLLM, llama.cpp) ou planos hospedados e chaves de API"
          },
          {
            "Atributo": "Preço",
            "Row-Bot": "Gratuito; a hospedagem no Railway é cobrada pelo Railway"
          },
          {
            "Atributo": "Autor",
            "Row-Bot": "Desenvolvedor individual (siddsachar no GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-row-bot",
        "title": "O que o Row-Bot faz",
        "content": [
          "**O Row-Bot é um assistente de desktop para fazer trabalho real com modelos, memória e ferramentas.** Segundo o README, ele guarda o que importa em um grafo de conhecimento local e trabalha nos arquivos, pastas de código, designs, fluxos de trabalho e canais que você der a ele.",
          "O README lista agentes delegados e metas, fluxos de trabalho agendados ou por webhook, painéis de design para apresentações e documentos, pastas de código com Git e sandbox Docker opcional, e um estúdio de vídeo.",
          "Também lista conectores para serviços como GitHub, Notion, Linear ou Stripe, suporte a MCP, Computer Use no Windows e macOS como beta opcional, e canais como Telegram, WhatsApp, Discord, Slack e SMS.",
          "Para voz, o README cita Whisper e Kokoro no seu próprio computador e voz na nuvem com suas chaves. Segundo o README, ações arriscadas aguardam aprovação e um registro de atividades lista cada ação."
        ]
      },
      "details": {
        "id": "models-and-providers",
        "title": "Modelos e provedores: locais ou hospedados",
        "content": [
          "**Na primeira execução o Row-Bot pergunta como deve pensar: com um modelo neste computador, com uma assinatura, com uma chave de API ou com modelos gratuitos do OpenRouter.** A escolha vira o modelo padrão.",
          "O README cita Ollama, LM Studio, vLLM e llama.cpp como servidores locais, além de um modelo que o Row-Bot baixa conforme sua placa de vídeo. O PromptQuorum não testou nenhum deles."
        ],
        "columns": [
          "Configuração",
          "O que a documentação diz"
        ],
        "rows": [
          {
            "Configuração": "Modelos locais",
            "O que a documentação diz": "Ollama, LM Studio, vLLM, llama.cpp ou um modelo baixado pelo Row-Bot"
          },
          {
            "Configuração": "Planos hospedados",
            "O que a documentação diz": "Plano do ChatGPT, Claude ou Grok"
          },
          {
            "Configuração": "Chaves de API",
            "O que a documentação diz": "Chave de API de um provedor ou seu próprio endpoint compatível"
          },
          {
            "Configuração": "Opção gratuita",
            "O que a documentação diz": "Modelos gratuitos do OpenRouter; alguns hosts gratuitos podem guardar ou treinar com os prompts"
          },
          {
            "Configuração": "Voz",
            "O que a documentação diz": "Whisper, um modelo de streaming e Kokoro neste computador; ou voz na nuvem"
          },
          {
            "Configuração": "Segredos",
            "O que a documentação diz": "Guardados no armazenamento de credenciais do Windows, macOS ou Linux"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O Row-Bot é descrito como local primeiro, o que, segundo a documentação, não significa que todo recurso funcione offline.** O PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "O README diz que conversas, memória e configurações ficam na sua máquina e que as chamadas vão apenas ao provedor ou endpoint que você escolher.",
          "O README diz que sua única telemetria própria são estatísticas de instalação: uma vez por dia, um ID aleatório, a versão e o sistema. Vem ativada por padrão e pode ser desligada nas configurações.",
          "A página de privacidade diz que modelos hospedados, busca na web, ações do navegador, ferramentas de contas, canais, servidores MCP, plugins e voz na nuvem podem enviar dados para fora quando usados.",
          "O aplicativo consulta o GitHub cerca de uma vez por dia em busca de atualizações e baixa os arquivos alterados, a menos que você desative.",
          "Não foi encontrado endereço de empresa nem política de privacidade que cite um país, por isso nenhum país de sede é exibido."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Row-Bot e alternativas",
        "content": [
          "Estes assistentes pessoais também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Row-Bot",
            "Escolha quando": "Você quer um assistente local primeiro com memória, fluxos de trabalho e aprovações",
            "Preço": "Gratuito"
          },
          {
            "Ferramenta": "[Rowboat](/pt/power-local-llm/rowboat-review)",
            "Escolha quando": "Você quer um colega de IA com grafo de conhecimento em Markdown",
            "Preço": "Gratuito"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha quando": "Você quer um agente pessoal que aprende sozinho, com memória persistente",
            "Preço": "Gratuito"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual a diferença entre Row-Bot e Thoth?",
            "a": "Segundo o README, o Row-Bot se chamava Thoth. Quem usa versões antigas deve primeiro executar uma versão anterior com migração antes de atualizar."
          },
          {
            "q": "O Row-Bot é de código aberto?",
            "a": "Sim. O repositório é Apache-2.0 e o site o descreve como gratuito e de código aberto, sem conta."
          },
          {
            "q": "Posso usá-lo no navegador?",
            "a": "Sim. O README descreve um Row-Bot no Railway, que o Railway cobra diretamente, em geral de 5 a 10 dólares por mês, ou qualquer host que execute a imagem de contêiner."
          },
          {
            "q": "Ele se atualiza sozinho?",
            "a": "Segundo o README, um Row-Bot instalado consulta o GitHub cerca de uma vez por dia, baixa os arquivos alterados e oferece reiniciar. As verificações em segundo plano podem ser desligadas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Row-Bot serve para quem quer um assistente de código aberto que guarde memória e fluxos de trabalho no próprio computador e possa usar o Ollama ou outro servidor local.",
          "As ressalvas: é um projeto grande e de mudanças rápidas de um único desenvolvedor, as estatísticas de instalação vêm ativadas e o PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/siddsachar/row-bot) — README e licença.",
          "[Releases](https://github.com/siddsachar/row-bot/releases) — versão 5.5.1 e instaladores.",
          "[row-bot.ai](https://row-bot.ai) — site do produto.",
          "[Privacidade e segurança](https://row-bot.ai/docs/privacy-safety/) — chamadas externas.",
          "[Documentação](https://row-bot.ai/docs/) — configuração e modelos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Rowboat](/pt/power-local-llm/rowboat-review) — outro colega de IA de código aberto.",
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
    "heroImage": "/images/row-bot-review-hero-ar.webp",
    "title": "مراجعة Row-Bot: مساعد ذكاء اصطناعي محلي أولًا",
    "seoTitle": "مراجعة Row-Bot: مساعد ذكاء اصطناعي مكتبي محلي",
    "intro": "Row-Bot، المعروف سابقًا باسم Thoth، مساعد ذكاء اصطناعي مكتبي مجاني ومفتوح المصدر يحفظ المحادثات والذاكرة وسير العمل على حاسوبك ويمكنه استخدام نماذج محلية أو مستضافة. تغطي المراجعة التنزيل والنماذج والخصوصية والبدائل.",
    "metaDescription": "Row-Bot مساعد ذكاء اصطناعي مفتوح المصدر محلي أولًا لأنظمة Windows وmacOS وLinux يعمل مع Ollama أو LM Studio أو مفاتيح سحابية. التنزيل والخصوصية والنماذج.",
    "twitterDescription": "مراجعة Row-Bot: مساعد ذكاء اصطناعي مفتوح المصدر محلي أولًا، سابقًا Thoth، بنماذج محلية أو سحابية. المصادر مراجعة ودون اختبار عملي.",
    "audience": "من يريدون مساعد ذكاء اصطناعي مفتوح المصدر بذاكرة وسير عمل وموافقات على حاسوبهم، ويمكنهم ربطه بخادم نماذج محلي مثل Ollama.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "row-bot review",
    "targetKeywords": [
      "مراجعة row-bot",
      "thoth مساعد ذكاء اصطناعي",
      "row-bot ollama",
      "مساعد ذكاء اصطناعي محلي",
      "مساعد ذكاء اصطناعي مفتوح المصدر مكتبي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Row-Bot مساعد ذكاء اصطناعي مكتبي مجاني ومفتوح المصدر يحفظ المحادثات والذاكرة وسير العمل على حاسوبك.** يمكنه التفكير بخادم نماذج محلي مثل Ollama أو بنموذج مستضاف عبر اشتراكك أو مفتاحك الخاص. تستند المراجعة إلى المستودع والتوثيق والموقع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Row-Bot نماذج الذكاء الاصطناعي محليًا؟",
        "answer": "يمكنه ذلك. يعمل Row-Bot مع Ollama أو LM Studio أو vLLM أو llama.cpp، أو ينزّل نموذجًا يناسب بطاقة الرسوميات. النماذج المستضافة اختيارية وتحتاج اشتراكك أو مفتاحك.",
        "bullets": [
          "الشيفرة المصدرية بترخيص Apache-2.0 والبرنامج مجاني.",
          "تتوفر مثبّتات لنظام Windows وmacOS على Apple silicon وLinux.",
          "بحسب README، قياسه الوحيد الخاص به هو إحصاءات التثبيت، وهي مفعّلة افتراضيًا ويمكن إيقافها."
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
        "label": "الحصول على Row-Bot",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-row-bot"
      },
      {
        "label": "النماذج والمزوّدون",
        "anchor": "models-and-providers"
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
            "text": "Row-Bot مساعد مكتبي يتذكر وينفّذ سير العمل ويسأل قبل الإجراءات الخطرة."
          },
          {
            "type": "plain-terms",
            "text": "تتحدث معه في محادثات؛ فيحتفظ برسم معرفي محلي ويعمل في المجلدات التي تمنحها له وينتظر موافقتك."
          }
        ],
        "items": [
          "بحسب المشروع، تُحفظ المحادثات والذاكرة والإعدادات في مجلد بيانات على حاسوبك.",
          "يمكن أن تكون النماذج محلية (Ollama وLM Studio وvLLM وllama.cpp) أو اشتراكًا مستضافًا أو مفتاح API خاصًا بك.",
          "يذكر ملف README سير العمل والتصاميم ومجلدات الشيفرة والصوت وقنوات مثل Telegram وSlack وموصّلات التطبيقات.",
          "بحسب README، تنتظر الإجراءات الخطرة الموافقة، ويسرد سجل النشاط كل إجراء.",
          "المطوّر فرد؛ وكان المشروع يسمى Thoth قبل Row-Bot."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Row-Bot",
        "content": [
          "**نزّل مثبّت Windows أو ملف DMG لنظام macOS من GitHub Releases، أو استخدم مثبّت Linux بسطر واحد.** وتوجد أيضًا صورة Docker وخيار مستضاف على Railway."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[row-bot.ai](https://row-bot.ai)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[إصدارات Row-Bot](https://github.com/siddsachar/row-bot/releases/latest)"
          },
          {
            "البند": "في المتصفح",
            "الرابط": "[Row-Bot في المتصفح](https://row-bot.ai/docs/getting-started/in-your-browser)"
          },
          {
            "البند": "Docker",
            "الرابط": "[تشغيل Docker وVPS](https://row-bot.ai/docs/operations/docker)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[row-bot على GitHub](https://github.com/siddsachar/row-bot)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://row-bot.ai/docs/)"
          },
          {
            "البند": "الخصوصية",
            "الرابط": "[الخصوصية والأمان](https://row-bot.ai/docs/privacy-safety/)"
          }
        ],
        "note": "Windows 10/11 بنظام 64 بت (مثبّت، نحو 420 MB)؛ macOS 14 أو أحدث على Apple silicon (DMG، نحو 640 MB)؛ Linux x86_64 (أرشيف tarball، نحو 810 MB). خادم النماذج المحلي اختياري."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Row-Bot"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Row-Bot": "5.5.1 (صدر في 16 ديسمبر 2026)"
          },
          {
            "البند": "آخر تحديث",
            "Row-Bot": "22 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Row-Bot": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "Row-Bot": "Windows وmacOS (Apple silicon) وLinux وDocker والمتصفح"
          },
          {
            "البند": "الذكاء الاصطناعي",
            "Row-Bot": "خوادم محلية (Ollama وLM Studio وvLLM وllama.cpp) أو اشتراكات مستضافة ومفاتيح API"
          },
          {
            "البند": "السعر",
            "Row-Bot": "مجاني؛ تحاسب Railway على الاستضافة لديها"
          },
          {
            "البند": "المطوّر",
            "Row-Bot": "فرد (siddsachar على GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-row-bot",
        "title": "ماذا يفعل Row-Bot",
        "content": [
          "**Row-Bot مساعد مكتبي لإنجاز عمل حقيقي بالنماذج والذاكرة والأدوات.** بحسب README، يحتفظ بما يهم في رسم معرفي محلي ويعمل في الملفات ومجلدات الشيفرة والتصاميم وسير العمل والقنوات التي تمنحها له.",
          "يذكر الملف وكلاء مفوَّضين وأهدافًا، وسير عمل مجدولًا أو عبر webhook، ولوحات تصميم للعروض والمستندات، ومجلدات شيفرة مع Git وصندوق Docker اختياري، واستوديو فيديو.",
          "ويذكر أيضًا موصّلات لخدمات مثل GitHub وNotion وLinear وStripe، ودعم MCP، وComputer Use على Windows وmacOS كإصدار تجريبي اختياري، وقنوات مثل Telegram وWhatsApp وDiscord وSlack والرسائل القصيرة.",
          "وللصوت يذكر README نموذجي Whisper وKokoro على حاسوبك، وصوتًا سحابيًا بمفاتيحك. بحسب README، تنتظر الإجراءات الخطرة الموافقة، ويسرد سجل النشاط كل إجراء."
        ]
      },
      "details": {
        "id": "models-and-providers",
        "title": "النماذج والمزوّدون: محلية أو مستضافة",
        "content": [
          "**عند أول تشغيل يسأل Row-Bot بماذا يفكر: بنموذج على هذا الحاسوب أو باشتراك أو بمفتاح API أو بنماذج OpenRouter المجانية.** ويصبح اختيارك النموذج الافتراضي.",
          "يذكر README كلًّا من Ollama وLM Studio وvLLM وllama.cpp كخوادم محلية، ونموذجًا ينزّله Row-Bot ليناسب بطاقة الرسوميات. لم تختبر PromptQuorum أيًّا منها."
        ],
        "columns": [
          "الإعداد",
          "ما تقوله الوثائق"
        ],
        "rows": [
          {
            "الإعداد": "النماذج المحلية",
            "ما تقوله الوثائق": "Ollama أو LM Studio أو vLLM أو llama.cpp أو نموذج ينزّله Row-Bot"
          },
          {
            "الإعداد": "الاشتراكات المستضافة",
            "ما تقوله الوثائق": "اشتراك ChatGPT أو Claude أو Grok"
          },
          {
            "الإعداد": "مفاتيح API",
            "ما تقوله الوثائق": "مفتاح API لدى مزوّد أو نقطة نهاية متوافقة خاصة بك"
          },
          {
            "الإعداد": "الخيار المجاني",
            "ما تقوله الوثائق": "نماذج OpenRouter المجانية؛ قد تحتفظ بعض الاستضافات المجانية بالمطالبات أو تدرّب بها"
          },
          {
            "الإعداد": "الصوت",
            "ما تقوله الوثائق": "Whisper ونموذج بث وKokoro على هذا الحاسوب؛ أو صوت سحابي"
          },
          {
            "الإعداد": "الأسرار",
            "ما تقوله الوثائق": "تُحفظ في مخزن بيانات الاعتماد في Windows أو macOS أو Linux"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يوصف Row-Bot بأنه محلي أولًا، ولا يعني ذلك بحسب الوثائق أن كل ميزة تعمل دون اتصال.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يقول README إن المحادثات والذاكرة والإعدادات تبقى على جهازك وإن الطلبات تذهب فقط إلى المزوّد أو نقطة النهاية التي تختارها.",
          "يقول README إن القياس الوحيد الخاص به هو إحصاءات التثبيت: مرة يوميًا معرّف عشوائي والإصدار والنظام. وهي مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات.",
          "تقول صفحة الخصوصية إن النماذج المستضافة والبحث في الويب وإجراءات المتصفح وأدوات الحسابات والقنوات وخوادم MCP والإضافات والصوت السحابي قد ترسل بيانات إلى الخارج عند استخدامها.",
          "يتحقق التطبيق من GitHub نحو مرة يوميًا بحثًا عن تحديثات وينزّل الملفات المتغيّرة ما لم توقف ذلك.",
          "لم يُعثر على عنوان شركة ولا سياسة خصوصية تذكر دولة، لذلك لا تُعرض دولة المقر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Row-Bot مقابل البدائل",
        "content": [
          "هذه المساعدات الشخصية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Row-Bot",
            "اختره عندما": "تريد مساعدًا محليًا أولًا بذاكرة وسير عمل وموافقات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Rowboat](/ar/power-local-llm/rowboat-review)",
            "اختره عندما": "تريد زميل ذكاء اصطناعي برسم معرفي بصيغة Markdown",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اختره عندما": "تريد وكيلًا شخصيًا ذاتي التحسين بذاكرة دائمة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما الفرق بين Row-Bot وThoth؟",
            "a": "بحسب README، كان Row-Bot يسمى Thoth. على مستخدمي الإصدارات المبكرة تشغيل إصدار سابق يدعم الترحيل أولًا قبل الترقية."
          },
          {
            "q": "هل Row-Bot مفتوح المصدر؟",
            "a": "نعم. المستودع بترخيص Apache-2.0، ويصفه الموقع بأنه مجاني ومفتوح المصدر دون حساب."
          },
          {
            "q": "هل يمكنني استخدامه في المتصفح؟",
            "a": "نعم. يصف README نسخة Row-Bot على Railway، وتحاسبك عليها Railway مباشرة، عادةً بين 5 و10 دولارات شهريًا، أو أي مضيف يشغّل صورة الحاوية."
          },
          {
            "q": "هل يحدّث نفسه؟",
            "a": "بحسب README، يتحقق Row-Bot المثبّت من GitHub نحو مرة يوميًا وينزّل الملفات المتغيّرة ويعرض إعادة التشغيل. يمكن إيقاف الفحص في الخلفية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Row-Bot من يريد مساعدًا مفتوح المصدر يحتفظ بالذاكرة وسير العمل على حاسوبه ويمكنه استخدام Ollama أو خادم محلي آخر.",
          "التحفظات: مشروع كبير سريع التغيّر يطوّره مطوّر واحد، وإحصاءات التثبيت مفعّلة افتراضيًا، ولم تختبره PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/siddsachar/row-bot) — README والترخيص.",
          "[Releases](https://github.com/siddsachar/row-bot/releases) — الإصدار 5.5.1 والمثبّتات.",
          "[row-bot.ai](https://row-bot.ai) — موقع المنتج.",
          "[الخصوصية والأمان](https://row-bot.ai/docs/privacy-safety/) — الاتصالات الخارجية.",
          "[التوثيق](https://row-bot.ai/docs/) — الإعداد والنماذج."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Rowboat](/ar/power-local-llm/rowboat-review) — زميل ذكاء اصطناعي مفتوح المصدر آخر.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/row-bot-review-hero-ko.webp",
    "title": "Row-Bot 리뷰: 로컬 우선 AI 어시스턴트",
    "seoTitle": "Row-Bot 리뷰: 로컬 우선 데스크톱 AI 어시스턴트",
    "intro": "Row-Bot(구 Thoth)은 대화, 기억, 워크플로를 내 컴퓨터에 보관하고 로컬 또는 호스팅 모델로 쓸 수 있는 무료 오픈소스 데스크톱 AI 어시스턴트입니다. 이 리뷰는 다운로드, 모델, 개인정보 보호, 대안을 다룹니다.",
    "metaDescription": "Row-Bot은 Windows·macOS·Linux용 오픈소스 로컬 우선 AI 어시스턴트로 Ollama, LM Studio, 클라우드 키와 함께 씁니다. 다운로드, 개인정보, 모델을 정리했습니다.",
    "twitterDescription": "Row-Bot 리뷰: 구 Thoth인 오픈소스 로컬 우선 AI 어시스턴트. 로컬 또는 클라우드 모델 사용. 출처 확인, 직접 테스트하지 않았습니다.",
    "audience": "내 컴퓨터에서 기억, 워크플로, 승인 기능을 갖춘 오픈소스 AI 어시스턴트를 쓰고 싶고, Ollama 같은 로컬 모델 서버와 함께 쓸 수 있는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "row-bot review",
    "targetKeywords": [
      "row-bot 리뷰",
      "thoth ai 어시스턴트",
      "row-bot ollama",
      "로컬 우선 ai 어시스턴트",
      "오픈소스 ai 어시스턴트 데스크톱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Row-Bot은 대화, 기억, 워크플로를 내 컴퓨터에 보관하는 무료 오픈소스 데스크톱 AI 어시스턴트입니다.** Ollama 같은 로컬 모델 서버 또는 내 구독이나 키로 쓰는 호스팅 모델로 동작할 수 있습니다. 이 리뷰는 저장소, 문서, 웹사이트를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Row-Bot은 AI 모델을 로컬에서 실행하나요?",
        "answer": "실행할 수 있습니다. Row-Bot은 Ollama, LM Studio, vLLM, llama.cpp와 함께 쓰거나 그래픽카드에 맞는 모델을 내려받습니다. 호스팅 모델은 선택 사항이며 내 구독이나 키가 필요합니다.",
        "bullets": [
          "소스 코드는 Apache-2.0이며 소프트웨어는 무료입니다.",
          "Windows, Apple silicon의 macOS, Linux용 설치 파일이 있습니다.",
          "README에 따르면 자체 텔레메트리는 설치 통계뿐이며 기본으로 켜져 있고 끌 수 있습니다."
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
        "label": "Row-Bot 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-row-bot"
      },
      {
        "label": "모델과 제공업체",
        "anchor": "models-and-providers"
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
            "text": "Row-Bot은 기억하고, 워크플로를 실행하며, 위험한 작업 전에 확인을 구하는 데스크톱 어시스턴트입니다."
          },
          {
            "type": "plain-terms",
            "text": "대화로 지시하면 로컬 지식 그래프를 유지하고, 허용한 폴더에서 작업하며, 승인을 기다립니다."
          }
        ],
        "items": [
          "프로젝트에 따르면 대화, 기억, 설정은 내 컴퓨터의 데이터 폴더에 저장됩니다.",
          "모델은 로컬(Ollama, LM Studio, vLLM, llama.cpp), 호스팅 구독, 내 API 키 중에서 고를 수 있습니다.",
          "README에는 워크플로, 디자인, 코드 폴더, 음성, Telegram·Slack 같은 채널, 앱 커넥터가 나옵니다.",
          "README에 따르면 위험한 작업은 승인을 기다리며 활동 로그에 모든 작업이 기록됩니다.",
          "개발자는 개인이며, 프로젝트는 Row-Bot 이전에 Thoth라는 이름이었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Row-Bot 받기",
        "content": [
          "**GitHub Releases에서 Windows 설치 파일이나 macOS DMG를 내려받거나 Linux용 한 줄 설치 명령을 사용합니다.** Docker 이미지와 Railway 호스팅 옵션도 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[row-bot.ai](https://row-bot.ai)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[Row-Bot 릴리스](https://github.com/siddsachar/row-bot/releases/latest)"
          },
          {
            "항목": "브라우저에서 사용",
            "링크": "[브라우저에서 쓰는 Row-Bot](https://row-bot.ai/docs/getting-started/in-your-browser)"
          },
          {
            "항목": "Docker",
            "링크": "[Docker 및 VPS 운영](https://row-bot.ai/docs/operations/docker)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 row-bot](https://github.com/siddsachar/row-bot)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://row-bot.ai/docs/)"
          },
          {
            "항목": "개인정보",
            "링크": "[개인정보 및 안전](https://row-bot.ai/docs/privacy-safety/)"
          }
        ],
        "note": "Windows 10/11 64비트(설치 파일, 약 420 MB), Apple silicon의 macOS 14 이상(DMG, 약 640 MB), Linux x86_64(tarball, 약 810 MB). 로컬 모델 서버는 선택 사항입니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Row-Bot"
        ],
        "rows": [
          {
            "항목": "버전",
            "Row-Bot": "5.5.1(2026년 12월 16일 출시)"
          },
          {
            "항목": "최근 업데이트",
            "Row-Bot": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "Row-Bot": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Row-Bot": "Windows, macOS(Apple silicon), Linux, Docker, 브라우저"
          },
          {
            "항목": "AI",
            "Row-Bot": "로컬 서버(Ollama, LM Studio, vLLM, llama.cpp) 또는 호스팅 구독과 API 키"
          },
          {
            "항목": "가격",
            "Row-Bot": "무료. Railway 호스팅 비용은 Railway가 청구"
          },
          {
            "항목": "개발자",
            "Row-Bot": "개인 개발자(GitHub의 siddsachar)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-row-bot",
        "title": "Row-Bot이 하는 일",
        "content": [
          "**Row-Bot은 모델, 기억, 도구로 실제 작업을 처리하는 데스크톱 어시스턴트입니다.** README에 따르면 중요한 내용을 로컬 지식 그래프에 보관하고, 사용자가 건넨 파일, 코드 폴더, 디자인, 워크플로, 채널에서 작업합니다.",
          "위임된 에이전트와 목표, 일정이나 웹훅으로 실행되는 워크플로, 발표 자료와 문서용 디자인 패널, Git과 선택형 Docker 샌드박스를 갖춘 코드 폴더, 비디오 스튜디오가 나열되어 있습니다.",
          "GitHub, Notion, Linear, Stripe 같은 서비스 커넥터, MCP 지원, Windows와 macOS의 선택형 베타 Computer Use, Telegram, WhatsApp, Discord, Slack, SMS 채널도 나열되어 있습니다.",
          "음성은 내 컴퓨터의 Whisper와 Kokoro, 그리고 내 키로 쓰는 클라우드 음성이 README에 언급됩니다. README에 따르면 위험한 작업은 승인을 기다리며 활동 로그에 모두 기록됩니다."
        ]
      },
      "details": {
        "id": "models-and-providers",
        "title": "모델과 제공업체: 로컬 또는 호스팅",
        "content": [
          "**처음 실행하면 이 컴퓨터의 모델, 구독, API 키, OpenRouter 무료 모델 중 무엇으로 동작할지 묻습니다.** 선택한 것이 기본 모델이 됩니다.",
          "README는 로컬 서버로 Ollama, LM Studio, vLLM, llama.cpp를, 그리고 그래픽카드에 맞춰 Row-Bot이 내려받는 모델을 언급합니다. PromptQuorum은 이 중 어느 것도 테스트하지 않았습니다."
        ],
        "columns": [
          "설정",
          "문서의 설명"
        ],
        "rows": [
          {
            "설정": "로컬 모델",
            "문서의 설명": "Ollama, LM Studio, vLLM, llama.cpp 또는 Row-Bot이 내려받는 모델"
          },
          {
            "설정": "호스팅 구독",
            "문서의 설명": "ChatGPT, Claude, Grok 구독"
          },
          {
            "설정": "API 키",
            "문서의 설명": "제공업체 API 키 또는 호환되는 자체 엔드포인트"
          },
          {
            "설정": "무료 옵션",
            "문서의 설명": "OpenRouter 무료 모델. 일부 무료 호스트는 프롬프트를 보관하거나 학습에 쓸 수 있음"
          },
          {
            "설정": "음성",
            "문서의 설명": "이 컴퓨터의 Whisper, 스트리밍 모델, Kokoro. 또는 클라우드 음성"
          },
          {
            "설정": "비밀 정보",
            "문서의 설명": "Windows, macOS, Linux의 자격 증명 저장소에 보관"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**Row-Bot은 로컬 우선으로 설명되지만, 문서에 따르면 모든 기능이 오프라인으로 동작한다는 뜻은 아닙니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "README에 따르면 대화, 기억, 설정은 내 기기에 남고 호출은 내가 고른 제공업체나 엔드포인트로만 전송됩니다.",
          "README에 따르면 자체 텔레메트리는 설치 통계뿐이며, 하루 한 번 임의의 ID, 버전, 시스템 정보를 보냅니다. 기본으로 켜져 있고 설정에서 끌 수 있습니다.",
          "개인정보 페이지에 따르면 호스팅 모델, 웹 검색, 브라우저 동작, 계정 도구, 채널, MCP 서버, 플러그인, 클라우드 음성은 사용할 때 데이터를 외부로 보낼 수 있습니다.",
          "앱은 하루 한 번쯤 GitHub에서 업데이트를 확인하고, 끄지 않는 한 변경된 파일을 내려받습니다.",
          "회사 주소나 국가를 명시한 개인정보 처리방침을 찾지 못해 본사 국가는 표시하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Row-Bot과 대안",
        "content": [
          "다음 개인 비서형 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Row-Bot",
            "이럴 때 선택": "기억, 워크플로, 승인을 갖춘 로컬 우선 어시스턴트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Rowboat](/ko/power-local-llm/rowboat-review)",
            "이럴 때 선택": "Markdown 지식 그래프를 쓰는 AI 동료를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "스스로 개선하며 영구 기억을 갖춘 개인 에이전트를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Row-Bot과 Thoth는 어떻게 다른가요?",
            "a": "README에 따르면 Row-Bot은 예전에 Thoth라고 불렸습니다. 초기 빌드를 쓰는 사용자는 업그레이드 전에 마이그레이션을 지원하는 이전 릴리스를 먼저 실행해야 합니다."
          },
          {
            "q": "Row-Bot은 오픈소스인가요?",
            "a": "네. 저장소는 Apache-2.0이며 웹사이트도 무료, 오픈소스, 계정 불필요라고 설명합니다."
          },
          {
            "q": "브라우저에서 쓸 수 있나요?",
            "a": "네. README는 Railway에서 돌리는 Row-Bot을 설명하며, 비용은 Railway가 직접 청구하고 보통 월 5~10달러입니다. 컨테이너 이미지를 실행하는 호스트면 어디든 가능합니다."
          },
          {
            "q": "스스로 업데이트되나요?",
            "a": "README에 따르면 설치된 Row-Bot은 하루 한 번쯤 GitHub를 확인하고 변경된 파일을 내려받은 뒤 재시작을 안내합니다. 백그라운드 확인은 끌 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Row-Bot은 기억과 워크플로를 내 컴퓨터에 두고 Ollama 같은 로컬 서버를 쓸 수 있는 오픈소스 어시스턴트를 원하는 분께 맞습니다.",
          "유의할 점: 한 명의 개발자가 빠르게 키우는 큰 프로젝트이고, 설치 통계가 기본으로 켜져 있으며, PromptQuorum이 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/siddsachar/row-bot) — README와 라이선스.",
          "[Releases](https://github.com/siddsachar/row-bot/releases) — 5.5.1 버전과 설치 파일.",
          "[row-bot.ai](https://row-bot.ai) — 제품 사이트.",
          "[개인정보 및 안전](https://row-bot.ai/docs/privacy-safety/) — 외부 호출.",
          "[문서](https://row-bot.ai/docs/) — 설정과 모델."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Rowboat 리뷰](/ko/power-local-llm/rowboat-review) — 또 다른 오픈소스 AI 동료.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
