// Mercury CLI Review: open-source terminal coding agent with 85 model providers and a built-in local engine
// Slug: mercury-cli-review
// Facts read 2026-12-22 from mercury-cli.ai (home page, docs: local models, providers and sign-in, permission modes, quickstart, notes, llms.txt) and github.com/Whq02/MercuryCLI (README, LICENSE.md Apache-2.0, NOTICE, TRADEMARKS, SECURITY, CONTRIBUTING, GitHub API, releases v1.1.10 to v1.1.7, npm mercury-tech-cli 1.1.10). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release v1.1.10 on 2026-12-17, newest commit on main the same day). HQ flag UNSET: single developer ("Waleed Al Qusous, trading as Mercury CLI"), no privacy policy, imprint, address or governing law found; ask Hans. Repository created 2026-09-04, so the review says plainly that the project is young. Star count not typed (tile only).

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
    "heroImage": "/images/mercury-cli-review-hero-en.webp",
    "title": "Mercury CLI Review: Open-Source Terminal Coding Agent with 85 Model Providers and a Built-In Local Engine",
    "seoTitle": "Mercury CLI Review: Open-Source Terminal Coding Agent",
    "intro": "Mercury CLI is an open-source terminal coding agent that reads and edits files, runs shell commands and steps through tests in a debugger, using a model you choose. According to its website it works with 85 providers through your own sign-in or key, or with models on your own machine through a built-in llama.cpp engine, Ollama, LM Studio and vLLM. It is Apache-2.0 licensed and free; the model provider you pick sets the cost. This review covers the licence, the local-model path, the permission modes and the limits.",
    "metaDescription": "Mercury CLI is a free Apache-2.0 terminal coding agent: 85 model providers or local models via a built-in llama.cpp engine, Ollama and LM Studio. Install, permissions and limits checked.",
    "twitterDescription": "Mercury CLI review: free open-source terminal coding agent for macOS, Linux and Windows with cloud providers or local models. Sources checked, not hands-on tested.",
    "audience": "Developers who want a terminal coding agent they can point at a cloud provider or a local model, and who need the licence, install, permission and data-flow facts first.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury cli review",
    "targetKeywords": [
      "mercury cli review",
      "mercury cli terminal coding agent",
      "open source terminal coding agent local models",
      "mercury cli ollama",
      "mercury-tech-cli"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury CLI is a free, Apache-2.0 open-source coding agent for the terminal (macOS, Linux and Windows) that edits files, runs commands and debugs tests with a model you choose: one of 85 providers through your own sign-in or key, or a model on your own machine through a built-in llama.cpp engine or a server such as Ollama.** According to its website you need no Mercury account, and the project is developed by one author, Waleed Al Qusous, whose repository was created on 4 September 2026. It is a hybrid tool: with a cloud provider, what the agent sends to the model goes to that provider, and with a local model it stays on your machine. This review rests on the website, the repository and its documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Mercury CLI run with a local model?",
        "answer": "Yes, according to its documentation. Mercury has a local engine of its own, a llama.cpp server that it installs, starts and serves on 127.0.0.1 only, and it also works with model servers you already run, such as Ollama, LM Studio, vLLM and llama.cpp. According to the documentation, fetching the engine and pulling a model file ask you first.",
        "bullets": [
          "Open source under Apache-2.0 and free; you pay only the model provider you choose, or nothing for a local model.",
          "Runs on macOS, Linux and Windows (x64 and arm64) and installs with curl, PowerShell, npm, bun, Homebrew or mise.",
          "Latest release read: v1.1.10, published on 17 December 2026."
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
        "label": "Get Mercury CLI",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-mercury-cli"
      },
      {
        "label": "Editions and AI",
        "anchor": "models-providers-and-local-engine"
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
            "text": "Mercury CLI is a free open-source terminal coding agent that works with cloud model providers or with local models on your own machine."
          },
          {
            "type": "plain-terms",
            "text": "You run mercury in a project folder, sign in to a provider or pick a local model, and describe the task. The agent reads and edits files, runs commands and can step through failing tests in a debugger; the permission mode decides what it may do without asking."
          }
        ],
        "items": [
          "Apache-2.0 open-source terminal agent for macOS, Linux and Windows; free, no Mercury account, one developer, repository created in September 2026.",
          "Models from 85 providers through your own sign-ins or keys, plus local models through a built-in llama.cpp engine, Ollama, LM Studio, vLLM or a server you connect.",
          "Features listed by the project include a debugger, language servers, structural search and edit, parallel sessions in git worktrees, memory, scheduling, voice dictation and MCP support.",
          "It runs commands as you: permission modes range from asking before each edit to a Sovereign mode without prompts, and the documentation tells you to check its edits and commands."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Mercury CLI",
        "content": [
          "**Install Mercury CLI with one command, then run mercury in a project folder.** The website lists a curl script for macOS and Linux, a PowerShell script for Windows, and npm (the mercury-tech-cli package), bun, Homebrew and mise. According to the README the release archives bring their own Node and ripgrep, so git is the only separate requirement."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[mercury-cli.ai](https://mercury-cli.ai)"
          },
          {
            "Item": "Install guide",
            "Link": "[Install guide](https://mercury-cli.ai/docs/install-and-update/)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://mercury-cli.ai/docs/)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/Whq02/MercuryCLI)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/Whq02/MercuryCLI/releases)"
          }
        ],
        "note": "The repository is licensed under the Apache License 2.0 and the SDKs carry the same licence; the Mercury name and logos fall under a separate trademark policy. The website says Mercury is free and has no subscription."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Mercury CLI"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Mercury CLI": "v1.1.10"
          },
          {
            "Attribute": "Released",
            "Mercury CLI": "17 December 2026"
          },
          {
            "Attribute": "Last updated",
            "Mercury CLI": "Latest release 17 December 2026"
          },
          {
            "Attribute": "Licence",
            "Mercury CLI": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Mercury CLI": "macOS, Linux, Windows (x64, arm64)"
          },
          {
            "Attribute": "Price",
            "Mercury CLI": "Free (you pay your model provider)"
          },
          {
            "Attribute": "Maker",
            "Mercury CLI": "Waleed Al Qusous"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mercury-cli",
        "title": "What Mercury CLI Does",
        "content": [
          "**Mercury CLI is a terminal agent that reads and edits files in your git repository, runs shell commands and checks the results.** According to its website and README it can set breakpoints and read values in a debugger, search and rewrite code by syntax, use language servers for definitions and types, run several agents at once in separate git worktrees, keep pinned rules and project memory, and wake a session on a schedule.",
          "It also lists a keyless web search, on-device Whisper dictation, computer use, MCP support, SDKs in TypeScript and Python, and bridges for editors such as VS Code."
        ]
      },
      "details": {
        "id": "models-providers-and-local-engine",
        "title": "Models, Providers and Local Engine",
        "content": [
          "**Mercury CLI is a hybrid tool: it keeps many provider sign-ins at once and can also run models on your machine.** The local engine is a llama.cpp server that Mercury starts on 127.0.0.1 only, using the GPU where llama.cpp finds one and the CPU otherwise; its model rows are GGUF files kept in your Hugging Face cache, and a download asks first.",
          "PromptQuorum did not install Mercury CLI or run any model with it."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Cloud providers",
            "What the project says": "85 providers with your own sign-in or key (OpenAI, Anthropic, Google, DeepSeek and others)"
          },
          {
            "Item": "Built-in local engine",
            "What the project says": "llama.cpp server on 127.0.0.1; GGUF models from the Hugging Face cache"
          },
          {
            "Item": "Local servers",
            "What the project says": "Ollama, LM Studio, vLLM and llama.cpp found on common loopback ports"
          },
          {
            "Item": "Rented GPUs",
            "What the project says": "Runpod, Vast.ai, Lambda and others through the /llmhost command"
          },
          {
            "Item": "Account",
            "What the project says": "No Mercury account; you log in to each provider yourself"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Where your code goes depends on the model you pick: with a cloud provider, what the agent sends to the model goes to that provider under its terms; with a local model it stays on your machine.** The documentation describes the local path, a server bound to 127.0.0.1, and what a local model is sent."
        ],
        "items": [
          "The README says the install addresses count script requests by source and UTC day without keeping an IP address, user-agent string or cookie; it does not say whether the app itself sends usage data, and PromptQuorum found no separate privacy policy.",
          "With a remote model server or rented compute that you connect through the /llmhost command, requests go to the address you give; if it belongs to someone else, their terms apply.",
          "The web search tool can use provider-native search, Brave or Tavily keys, public APIs, SearXNG or DuckDuckGo, so search queries can leave your machine; the quickstart warns that files the agent reads can carry instructions for the model.",
          "Permission modes run from asking before each edit to Sovereign, which runs without permission prompts; the quickstart reminds you to check the agent's edits and commands.",
          "The repository takes issues but not pull requests, and only the latest release is supported, according to its contributing and security files.",
          "The project names no company, address or governing law; the copyright line reads \"Waleed Al Qusous, trading as Mercury CLI\". The code is open, so the data flow can be checked in the source, but PromptQuorum did not inspect it or the network traffic."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury CLI vs. Alternatives",
        "content": [
          "These terminal coding agents are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Mercury CLI",
            "Pick it when": "You want an open-source terminal agent with a built-in local engine and 85 providers",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[OpenCode](/power-local-llm/opencode-review)",
            "Pick it when": "You want an open-source terminal-first coding agent that supports 75+ model providers",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Aider](/power-local-llm/aider-review)",
            "Pick it when": "You want an open-source terminal coding tool that works with local and cloud models",
            "Price": "Free; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Mercury CLI free?",
            "a": "Yes, according to the website: it is open source under Apache-2.0 and has no subscription. You pay the model provider you choose, or nothing if the model runs on your own machine."
          },
          {
            "q": "Does Mercury CLI work with Ollama?",
            "a": "Yes, according to the documentation: it looks for Ollama, LM Studio, vLLM and llama.cpp servers on their usual loopback ports, and /localsetup can connect to a running server or set up Ollama. You can change where it looks or switch the search off with an environment variable."
          },
          {
            "q": "Is Mercury CLI safe to run on my code?",
            "a": "It runs shell commands and edits files as you, and its documentation describes permission modes from asking before each edit to a Sovereign mode without prompts. Whether that is acceptable for your code depends on your own security requirements; this is not security advice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Mercury CLI suits developers who want an open-source terminal coding agent that can use either a cloud provider or a model on their own machine, and who are comfortable relying on a young project from a single developer.",
          "The reservations: the repository was created on 4 September 2026 and has one author, the project takes no pull requests, no company or privacy policy is named, only the latest release is supported, a cloud provider sees what the agent sends, Sovereign mode runs without prompts, and it was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Mercury CLI website](https://mercury-cli.ai) — product description, install lines and FAQ.",
          "[GitHub repository and README](https://github.com/Whq02/MercuryCLI) — licence, features, install notes and trademark policy.",
          "[Local models documentation](https://mercury-cli.ai/docs/local-models/) — built-in engine, Ollama, LM Studio and vLLM support.",
          "[Providers and sign-in documentation](https://mercury-cli.ai/docs/providers-and-sign-in/) — 85 providers and sign-in methods.",
          "[Permission modes documentation](https://mercury-cli.ai/docs/permission-modes/) — what the agent may do without asking.",
          "[GitHub releases](https://github.com/Whq02/MercuryCLI/releases) — version v1.1.10 and its release date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenCode review](/power-local-llm/opencode-review) — another open-source terminal coding agent.",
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
    "heroImage": "/images/mercury-cli-review-hero-de.webp",
    "title": "Mercury CLI im Test: Open-Source-Coding-Agent fürs Terminal mit 85 Modellanbietern und eingebauter lokaler Engine",
    "seoTitle": "Mercury CLI im Test: Open-Source-Coding-Agent fürs Terminal",
    "intro": "Mercury CLI ist ein Open-Source-Coding-Agent fürs Terminal, der Dateien liest und ändert, Shell-Befehle ausführt und Tests im Debugger durchgeht, mit einem Modell Ihrer Wahl. Laut Website arbeitet er mit 85 Anbietern über Ihre eigene Anmeldung oder Ihren Schlüssel oder mit Modellen auf Ihrem eigenen Rechner über eine eingebaute llama.cpp-Engine, Ollama, LM Studio und vLLM. Er steht unter Apache-2.0 und ist kostenlos; die Kosten bestimmt der gewählte Modellanbieter. Der Test behandelt Lizenz, den Weg zu lokalen Modellen, die Berechtigungsmodi und die Grenzen.",
    "metaDescription": "Mercury CLI ist ein kostenloser Apache-2.0-Coding-Agent fürs Terminal: 85 Modellanbieter oder lokale Modelle über eine eingebaute llama.cpp-Engine, Ollama und LM Studio. Installation, Berechtigungen und Grenzen geprüft.",
    "twitterDescription": "Mercury CLI im Test: kostenloser Open-Source-Coding-Agent fürs Terminal für macOS, Linux und Windows mit Cloud-Anbietern oder lokalen Modellen. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Entwickler, die einen Terminal-Coding-Agenten auf einen Cloud-Anbieter oder ein lokales Modell richten wollen und zuerst Lizenz, Installation, Berechtigungen und Datenfluss kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury cli review",
    "targetKeywords": [
      "mercury cli test",
      "mercury cli terminal coding agent",
      "open source terminal coding agent lokale modelle",
      "mercury cli ollama",
      "mercury-tech-cli"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury CLI ist ein kostenloser Open-Source-Coding-Agent fürs Terminal (macOS, Linux und Windows) unter Apache-2.0, der Dateien bearbeitet, Befehle ausführt und Tests debuggt, mit einem Modell Ihrer Wahl: einem von 85 Anbietern über Ihre eigene Anmeldung oder Ihren Schlüssel oder einem Modell auf Ihrem eigenen Rechner über eine eingebaute llama.cpp-Engine oder einen Server wie Ollama.** Laut Website brauchen Sie kein Mercury-Konto, und das Projekt wird von einem Autor entwickelt, Waleed Al Qusous, dessen Repository am 4. September 2026 angelegt wurde. Es ist ein Hybrid-Werkzeug: Mit einem Cloud-Anbieter geht, was der Agent an das Modell sendet, an diesen Anbieter, mit einem lokalen Modell bleibt es auf Ihrem Rechner. Der Test beruht auf Website, Repository und Dokumentation, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Mercury CLI mit einem lokalen Modell laufen?",
        "answer": "Ja, laut Dokumentation. Mercury hat eine eigene lokale Engine, einen llama.cpp-Server, den es installiert, startet und nur auf 127.0.0.1 bereitstellt, und es arbeitet auch mit Modell-Servern, die Sie schon betreiben, etwa Ollama, LM Studio, vLLM und llama.cpp. Laut Dokumentation fragen das Laden der Engine und eines Modells zuerst bei Ihnen nach.",
        "bullets": [
          "Open Source unter Apache-2.0 und kostenlos; Sie zahlen nur den gewählten Modellanbieter, bei einem lokalen Modell nichts.",
          "Läuft unter macOS, Linux und Windows (x64 und arm64) und wird mit curl, PowerShell, npm, bun, Homebrew oder mise installiert.",
          "Zuletzt gelesene Version: v1.1.10 vom 17. Dezember 2026."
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
        "label": "Mercury CLI holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-mercury-cli"
      },
      {
        "label": "Editionen und KI",
        "anchor": "models-providers-and-local-engine"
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
            "text": "Mercury CLI ist ein kostenloser Open-Source-Coding-Agent fürs Terminal, der mit Cloud-Modellanbietern oder mit lokalen Modellen auf Ihrem eigenen Rechner arbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten mercury in einem Projektordner, melden sich bei einem Anbieter an oder wählen ein lokales Modell und beschreiben die Aufgabe. Der Agent liest und ändert Dateien, führt Befehle aus und kann fehlschlagende Tests im Debugger durchgehen; der Berechtigungsmodus bestimmt, was er ohne Nachfrage tun darf."
          }
        ],
        "items": [
          "Open-Source-Terminal-Agent unter Apache-2.0 für macOS, Linux und Windows; kostenlos, kein Mercury-Konto, ein Entwickler, Repository im September 2026 angelegt.",
          "Modelle von 85 Anbietern über Ihre eigenen Anmeldungen oder Schlüssel sowie lokale Modelle über eine eingebaute llama.cpp-Engine, Ollama, LM Studio, vLLM oder einen verbundenen Server.",
          "Zu den vom Projekt genannten Funktionen gehören Debugger, Language Server, strukturelle Suche und Bearbeitung, parallele Sitzungen in Git-Worktrees, Gedächtnis, Zeitplanung, Sprachdiktat und MCP-Unterstützung.",
          "Er führt Befehle in Ihrem Namen aus: Die Berechtigungsmodi reichen von Nachfrage vor jeder Änderung bis zu einem Sovereign-Modus ohne Abfragen, und die Dokumentation rät, seine Änderungen und Befehle zu prüfen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Mercury CLI bekommen",
        "content": [
          "**Installieren Sie Mercury CLI mit einem Befehl und starten Sie dann mercury in einem Projektordner.** Die Website nennt ein curl-Skript für macOS und Linux, ein PowerShell-Skript für Windows sowie npm (das Paket mercury-tech-cli), bun, Homebrew und mise. Laut README bringen die Release-Archive ihr eigenes Node und ripgrep mit, sodass nur git separat nötig ist."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[mercury-cli.ai](https://mercury-cli.ai)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Installationsanleitung](https://mercury-cli.ai/docs/install-and-update/)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://mercury-cli.ai/docs/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/Whq02/MercuryCLI)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/Whq02/MercuryCLI/releases)"
          }
        ],
        "note": "Das Repository steht unter der Apache License 2.0, die SDKs tragen dieselbe Lizenz; der Name Mercury und die Logos fallen unter eine eigene Markenrichtlinie. Die Website sagt, Mercury sei kostenlos und ohne Abo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Mercury CLI"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Mercury CLI": "v1.1.10"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Mercury CLI": "17. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Mercury CLI": "Letzte Version 17. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Mercury CLI": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Mercury CLI": "macOS, Linux, Windows (x64, arm64)"
          },
          {
            "Merkmal": "Preis",
            "Mercury CLI": "Kostenlos (Sie zahlen Ihren Modellanbieter)"
          },
          {
            "Merkmal": "Entwickler",
            "Mercury CLI": "Waleed Al Qusous"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mercury-cli",
        "title": "Was Mercury CLI macht",
        "content": [
          "**Mercury CLI ist ein Terminal-Agent, der Dateien in Ihrem Git-Repository liest und ändert, Shell-Befehle ausführt und die Ergebnisse prüft.** Laut Website und README kann er Haltepunkte setzen und Werte im Debugger lesen, Code nach Syntax suchen und umschreiben, Language Server für Definitionen und Typen nutzen, mehrere Agenten gleichzeitig in getrennten Git-Worktrees laufen lassen, angeheftete Regeln und Projektgedächtnis führen und eine Sitzung nach Zeitplan wecken.",
          "Außerdem nennt er eine schlüssellose Websuche, Whisper-Diktat auf dem Gerät, Computersteuerung, MCP-Unterstützung, SDKs für TypeScript und Python sowie Brücken zu Editoren wie VS Code."
        ]
      },
      "details": {
        "id": "models-providers-and-local-engine",
        "title": "Modelle, Anbieter und lokale Engine",
        "content": [
          "**Mercury CLI ist ein Hybrid-Werkzeug: Es hält viele Anbieter-Anmeldungen gleichzeitig und kann auch Modelle auf Ihrem Rechner ausführen.** Die lokale Engine ist ein llama.cpp-Server, den Mercury nur auf 127.0.0.1 startet, mit der GPU, wo llama.cpp eine findet, sonst mit der CPU; die Modellzeilen sind GGUF-Dateien in Ihrem Hugging-Face-Cache, und ein Download fragt zuerst nach.",
          "PromptQuorum hat Mercury CLI nicht installiert und kein Modell damit betrieben."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "Cloud-Anbieter",
            "Laut Projekt": "85 Anbieter mit eigener Anmeldung oder eigenem Schlüssel (OpenAI, Anthropic, Google, DeepSeek und andere)"
          },
          {
            "Punkt": "Eingebaute lokale Engine",
            "Laut Projekt": "llama.cpp-Server auf 127.0.0.1; GGUF-Modelle aus dem Hugging-Face-Cache"
          },
          {
            "Punkt": "Lokale Server",
            "Laut Projekt": "Ollama, LM Studio, vLLM und llama.cpp auf üblichen Loopback-Ports gefunden"
          },
          {
            "Punkt": "Gemietete GPUs",
            "Laut Projekt": "Runpod, Vast.ai, Lambda und andere über den Befehl /llmhost"
          },
          {
            "Punkt": "Konto",
            "Laut Projekt": "Kein Mercury-Konto; Sie melden sich bei jedem Anbieter selbst an"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Wohin Ihr Code geht, hängt vom gewählten Modell ab: Bei einem Cloud-Anbieter geht, was der Agent an das Modell sendet, nach dessen Bedingungen an diesen Anbieter; bei einem lokalen Modell bleibt es auf Ihrem Rechner.** Die Dokumentation beschreibt den lokalen Weg, einen an 127.0.0.1 gebundenen Server, und was ein lokales Modell erhält."
        ],
        "items": [
          "Laut README zählen die Installationsadressen Skript-Anfragen nach Quelle und UTC-Tag, ohne IP-Adresse, User-Agent oder Cookie zu speichern; ob die App selbst Nutzungsdaten sendet, steht dort nicht, und PromptQuorum fand keine eigene Datenschutzerklärung.",
          "Bei einem entfernten Modell-Server oder gemieteter Rechenleistung, die Sie über den Befehl /llmhost verbinden, gehen Anfragen an die angegebene Adresse; gehört sie einem anderen, gelten dessen Bedingungen.",
          "Das Websuche-Werkzeug kann anbieternative Suche, Brave- oder Tavily-Schlüssel, öffentliche APIs, SearXNG oder DuckDuckGo nutzen, sodass Suchanfragen Ihren Rechner verlassen können; die Schnellstartseite warnt, dass vom Agenten gelesene Dateien Anweisungen für das Modell enthalten können.",
          "Die Berechtigungsmodi reichen von Nachfrage vor jeder Änderung bis zu Sovereign, das ohne Berechtigungsabfragen läuft; die Schnellstartseite erinnert daran, die Änderungen und Befehle des Agenten zu prüfen.",
          "Das Repository nimmt Issues, aber keine Pull Requests an, und nur die neueste Version wird unterstützt, laut Beitrags- und Sicherheitsdatei.",
          "Das Projekt nennt weder Firma, Adresse noch anwendbares Recht; die Urheberzeile lautet „Waleed Al Qusous, trading as Mercury CLI“. Der Code ist offen, sodass sich der Datenfluss im Quelltext prüfen lässt, doch PromptQuorum hat ihn und den Netzwerkverkehr nicht untersucht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury CLI im Vergleich",
        "content": [
          "Diese Terminal-Coding-Agenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Mercury CLI",
            "Wählen, wenn": "Sie wollen einen Open-Source-Terminal-Agenten mit eingebauter lokaler Engine und 85 Anbietern",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Wählen, wenn": "Sie wollen einen Open-Source-Coding-Agenten mit Terminal-Fokus und über 75 Modellanbietern",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Tool": "[Aider](/de/power-local-llm/aider-review)",
            "Wählen, wenn": "Sie wollen ein Open-Source-Coding-Werkzeug fürs Terminal, das mit lokalen und Cloud-Modellen arbeitet",
            "Preis": "Kostenlos; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Mercury CLI kostenlos?",
            "a": "Ja, laut Website: Es ist Open Source unter Apache-2.0 und hat kein Abo. Sie zahlen den gewählten Modellanbieter oder nichts, wenn das Modell auf Ihrem eigenen Rechner läuft."
          },
          {
            "q": "Funktioniert Mercury CLI mit Ollama?",
            "a": "Ja, laut Dokumentation: Es sucht auf den üblichen Loopback-Ports nach Ollama-, LM-Studio-, vLLM- und llama.cpp-Servern, und /localsetup kann einen laufenden Server verbinden oder Ollama einrichten. Wo es sucht, lässt sich per Umgebungsvariable ändern, die Suche auch abschalten."
          },
          {
            "q": "Ist es sicher, Mercury CLI auf meinem Code auszuführen?",
            "a": "Es führt Shell-Befehle aus und ändert Dateien in Ihrem Namen, und seine Dokumentation beschreibt Berechtigungsmodi von Nachfrage vor jeder Änderung bis zu einem Sovereign-Modus ohne Abfragen. Ob das für Ihren Code akzeptabel ist, hängt von Ihren eigenen Sicherheitsanforderungen ab; dies ist keine Sicherheitsberatung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Mercury CLI eignet sich für Entwickler, die einen Open-Source-Coding-Agenten fürs Terminal wollen, der einen Cloud-Anbieter oder ein Modell auf dem eigenen Rechner nutzen kann, und die sich auf ein junges Projekt eines einzelnen Entwicklers stützen wollen.",
          "Die Vorbehalte: Das Repository wurde am 4. September 2026 angelegt und hat einen Autor, das Projekt nimmt keine Pull Requests an, weder Firma noch Datenschutzerklärung werden genannt, nur die neueste Version wird unterstützt, ein Cloud-Anbieter sieht, was der Agent sendet, der Sovereign-Modus läuft ohne Abfragen, und es wurde nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Mercury-CLI-Website](https://mercury-cli.ai) — Produktbeschreibung, Installationszeilen und FAQ.",
          "[GitHub-Repository und README](https://github.com/Whq02/MercuryCLI) — Lizenz, Funktionen, Installationshinweise und Markenrichtlinie.",
          "[Dokumentation zu lokalen Modellen](https://mercury-cli.ai/docs/local-models/) — eingebaute Engine sowie Unterstützung für Ollama, LM Studio und vLLM.",
          "[Dokumentation zu Anbietern und Anmeldung](https://mercury-cli.ai/docs/providers-and-sign-in/) — 85 Anbieter und Anmeldearten.",
          "[Dokumentation zu Berechtigungsmodi](https://mercury-cli.ai/docs/permission-modes/) — was der Agent ohne Nachfrage tun darf.",
          "[GitHub-Releases](https://github.com/Whq02/MercuryCLI/releases) — Version v1.1.10 und ihr Veröffentlichungsdatum."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenCode-Test](/de/power-local-llm/opencode-review) — ein weiterer Open-Source-Coding-Agent fürs Terminal.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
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
    "heroImage": "/images/mercury-cli-review-hero-es.webp",
    "title": "Reseña de Mercury CLI: agente de programación de código abierto para la terminal con 85 proveedores de modelos y motor local integrado",
    "seoTitle": "Reseña de Mercury CLI: agente de programación para la terminal",
    "intro": "Mercury CLI es un agente de programación de código abierto para la terminal que lee y edita archivos, ejecuta comandos de shell y recorre pruebas en un depurador, con el modelo que elijas. Según su web funciona con 85 proveedores mediante tu propio inicio de sesión o clave, o con modelos en tu propio equipo mediante un motor llama.cpp integrado, Ollama, LM Studio y vLLM. Tiene licencia Apache-2.0 y es gratis; el coste lo marca el proveedor de modelos que elijas. Esta reseña cubre la licencia, el camino hacia modelos locales, los modos de permisos y los límites.",
    "metaDescription": "Mercury CLI es un agente de programación gratuito Apache-2.0 para la terminal: 85 proveedores de modelos o modelos locales con motor llama.cpp integrado, Ollama y LM Studio. Instalación, permisos y límites revisados.",
    "twitterDescription": "Reseña de Mercury CLI: agente de programación gratuito y de código abierto para la terminal en macOS, Linux y Windows, con proveedores en la nube o modelos locales. Fuentes revisadas, sin prueba práctica.",
    "audience": "Desarrolladores que quieren un agente de programación en la terminal que puedan apuntar a un proveedor en la nube o a un modelo local, y que necesitan primero los datos de licencia, instalación, permisos y flujo de datos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury cli review",
    "targetKeywords": [
      "reseña mercury cli",
      "mercury cli agente de programación terminal",
      "agente de programación terminal código abierto modelos locales",
      "mercury cli ollama",
      "mercury-tech-cli"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury CLI es un agente de programación gratuito y de código abierto (Apache-2.0) para la terminal (macOS, Linux y Windows) que edita archivos, ejecuta comandos y depura pruebas con el modelo que elijas: uno de 85 proveedores con tu propio inicio de sesión o clave, o un modelo en tu propio equipo mediante un motor llama.cpp integrado o un servidor como Ollama.** Según su web no necesitas cuenta de Mercury, y el proyecto lo desarrolla un solo autor, Waleed Al Qusous, cuyo repositorio se creó el 4 de septiembre de 2026. Es una herramienta híbrida: con un proveedor en la nube, lo que el agente envía al modelo va a ese proveedor, y con un modelo local se queda en tu equipo. Esta reseña se basa en la web, el repositorio y su documentación, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Mercury CLI funcionar con un modelo local?",
        "answer": "Sí, según su documentación. Mercury tiene un motor local propio, un servidor llama.cpp que instala, inicia y sirve solo en 127.0.0.1, y también funciona con servidores de modelos que ya ejecutes, como Ollama, LM Studio, vLLM y llama.cpp. Según la documentación, descargar el motor y un archivo de modelo pregunta antes.",
        "bullets": [
          "Código abierto bajo Apache-2.0 y gratis; solo pagas al proveedor de modelos que elijas, o nada con un modelo local.",
          "Funciona en macOS, Linux y Windows (x64 y arm64) y se instala con curl, PowerShell, npm, bun, Homebrew o mise.",
          "Última versión leída: v1.1.10, publicada el 17 de diciembre de 2026."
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
        "label": "Obtener Mercury CLI",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-mercury-cli"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "models-providers-and-local-engine"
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
            "text": "Mercury CLI es un agente de programación gratuito y de código abierto para la terminal que funciona con proveedores de modelos en la nube o con modelos locales en tu propio equipo."
          },
          {
            "type": "plain-terms",
            "text": "Ejecutas mercury en la carpeta de un proyecto, inicias sesión en un proveedor o eliges un modelo local y describes la tarea. El agente lee y edita archivos, ejecuta comandos y puede recorrer en un depurador las pruebas que fallan; el modo de permisos decide qué puede hacer sin preguntar."
          }
        ],
        "items": [
          "Agente de terminal de código abierto Apache-2.0 para macOS, Linux y Windows; gratis, sin cuenta de Mercury, un solo desarrollador, repositorio creado en septiembre de 2026.",
          "Modelos de 85 proveedores con tus propios inicios de sesión o claves, y modelos locales mediante un motor llama.cpp integrado, Ollama, LM Studio, vLLM o un servidor que conectes.",
          "Entre las funciones que lista el proyecto hay depurador, servidores de lenguaje, búsqueda y edición estructural, sesiones paralelas en worktrees de git, memoria, programación de tareas, dictado por voz y compatibilidad con MCP.",
          "Ejecuta comandos en tu nombre: los modos de permisos van de preguntar antes de cada edición a un modo Sovereign sin avisos, y la documentación te dice que revises sus ediciones y comandos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Mercury CLI",
        "content": [
          "**Instala Mercury CLI con un solo comando y ejecuta mercury en la carpeta de un proyecto.** La web lista un script curl para macOS y Linux, un script de PowerShell para Windows, y npm (el paquete mercury-tech-cli), bun, Homebrew y mise. Según el README, los archivos de versión incluyen su propio Node y ripgrep, así que solo git es un requisito aparte."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[mercury-cli.ai](https://mercury-cli.ai)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Guía de instalación](https://mercury-cli.ai/docs/install-and-update/)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://mercury-cli.ai/docs/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/Whq02/MercuryCLI)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/Whq02/MercuryCLI/releases)"
          }
        ],
        "note": "El repositorio tiene licencia Apache License 2.0 y los SDK llevan la misma licencia; el nombre Mercury y los logotipos se rigen por una política de marcas aparte. La web dice que Mercury es gratis y sin suscripción."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Mercury CLI"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Mercury CLI": "v1.1.10"
          },
          {
            "Atributo": "Publicada",
            "Mercury CLI": "17 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Mercury CLI": "Última versión 17 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Mercury CLI": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Mercury CLI": "macOS, Linux, Windows (x64, arm64)"
          },
          {
            "Atributo": "Precio",
            "Mercury CLI": "Gratis (pagas a tu proveedor de modelos)"
          },
          {
            "Atributo": "Autor",
            "Mercury CLI": "Waleed Al Qusous"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mercury-cli",
        "title": "Qué hace Mercury CLI",
        "content": [
          "**Mercury CLI es un agente de terminal que lee y edita archivos de tu repositorio git, ejecuta comandos de shell y comprueba los resultados.** Según su web y su README puede poner puntos de interrupción y leer valores en un depurador, buscar y reescribir código por sintaxis, usar servidores de lenguaje para definiciones y tipos, ejecutar varios agentes a la vez en worktrees de git separados, guardar reglas fijadas y memoria del proyecto, y despertar una sesión según un horario.",
          "También lista búsqueda web sin clave, dictado Whisper en el dispositivo, control del ordenador, compatibilidad con MCP, SDK en TypeScript y Python, además de puentes para editores como VS Code."
        ]
      },
      "details": {
        "id": "models-providers-and-local-engine",
        "title": "Modelos, proveedores y motor local",
        "content": [
          "**Mercury CLI es una herramienta híbrida: mantiene muchos inicios de sesión de proveedores a la vez y también puede ejecutar modelos en tu equipo.** El motor local es un servidor llama.cpp que Mercury inicia solo en 127.0.0.1, con la GPU donde llama.cpp la encuentra y con la CPU en caso contrario; sus modelos son archivos GGUF guardados en tu caché de Hugging Face, y una descarga pregunta antes.",
          "PromptQuorum no instaló Mercury CLI ni ejecutó ningún modelo con él."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Proveedores en la nube",
            "Qué dice el proyecto": "85 proveedores con tu propio inicio de sesión o clave (OpenAI, Anthropic, Google, DeepSeek y otros)"
          },
          {
            "Elemento": "Motor local integrado",
            "Qué dice el proyecto": "Servidor llama.cpp en 127.0.0.1; modelos GGUF de la caché de Hugging Face"
          },
          {
            "Elemento": "Servidores locales",
            "Qué dice el proyecto": "Ollama, LM Studio, vLLM y llama.cpp detectados en puertos loopback habituales"
          },
          {
            "Elemento": "GPU alquiladas",
            "Qué dice el proyecto": "Runpod, Vast.ai, Lambda y otras con el comando /llmhost"
          },
          {
            "Elemento": "Cuenta",
            "Qué dice el proyecto": "Sin cuenta de Mercury; inicias sesión tú mismo en cada proveedor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Adónde va tu código depende del modelo que elijas: con un proveedor en la nube, lo que el agente envía al modelo va a ese proveedor según sus términos; con un modelo local se queda en tu equipo.** La documentación describe el camino local, un servidor ligado a 127.0.0.1, y lo que recibe un modelo local."
        ],
        "items": [
          "El README dice que las direcciones de instalación cuentan las solicitudes de script por origen y día UTC sin guardar dirección IP, agente de usuario ni cookie; no dice si la propia app envía datos de uso, y PromptQuorum no encontró una política de privacidad aparte.",
          "Con un servidor de modelos remoto o cómputo alquilado que conectes con el comando /llmhost, las solicitudes van a la dirección que indiques; si pertenece a otra persona, se aplican sus términos.",
          "La herramienta de búsqueda web puede usar la búsqueda nativa del proveedor, claves de Brave o Tavily, API públicas, SearXNG o DuckDuckGo, así que las consultas pueden salir de tu equipo; la guía de inicio avisa de que los archivos que lee el agente pueden llevar instrucciones para el modelo.",
          "Los modos de permisos van de preguntar antes de cada edición a Sovereign, que funciona sin avisos de permisos; la guía de inicio recuerda revisar las ediciones y comandos del agente.",
          "El repositorio acepta issues pero no pull requests, y solo se da soporte a la última versión, según sus archivos de contribución y seguridad.",
          "El proyecto no nombra empresa, dirección ni ley aplicable; la línea de copyright dice «Waleed Al Qusous, trading as Mercury CLI». El código es abierto, así que el flujo de datos puede comprobarse en el código fuente, pero PromptQuorum no lo inspeccionó ni el tráfico de red."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury CLI frente a las alternativas",
        "content": [
          "Estos agentes de programación para la terminal también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Mercury CLI",
            "Elígela cuando": "Quieres un agente de terminal de código abierto con motor local integrado y 85 proveedores",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Elígela cuando": "Quieres un agente de programación de código abierto centrado en la terminal con más de 75 proveedores de modelos",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Aider](/es/power-local-llm/aider-review)",
            "Elígela cuando": "Quieres una herramienta de programación de código abierto para la terminal que funcione con modelos locales y en la nube",
            "Precio": "Gratis; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Mercury CLI es gratis?",
            "a": "Sí, según la web: es de código abierto bajo Apache-2.0 y no tiene suscripción. Pagas al proveedor de modelos que elijas, o nada si el modelo se ejecuta en tu propio equipo."
          },
          {
            "q": "¿Mercury CLI funciona con Ollama?",
            "a": "Sí, según la documentación: busca servidores Ollama, LM Studio, vLLM y llama.cpp en sus puertos loopback habituales, y /localsetup puede conectar con un servidor en marcha o configurar Ollama. Puedes cambiar dónde busca o desactivar la búsqueda con una variable de entorno."
          },
          {
            "q": "¿Es seguro ejecutar Mercury CLI sobre mi código?",
            "a": "Ejecuta comandos de shell y edita archivos en tu nombre, y su documentación describe modos de permisos que van de preguntar antes de cada edición a un modo Sovereign sin avisos. Que eso sea aceptable para tu código depende de tus propios requisitos de seguridad; esto no es asesoramiento de seguridad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Mercury CLI encaja con desarrolladores que quieren un agente de programación de código abierto para la terminal que pueda usar un proveedor en la nube o un modelo en su propio equipo, y que se sienten cómodos confiando en un proyecto joven de un solo desarrollador.",
          "Las reservas: el repositorio se creó el 4 de septiembre de 2026 y tiene un solo autor, el proyecto no acepta pull requests, no nombra empresa ni política de privacidad, solo se da soporte a la última versión, un proveedor en la nube ve lo que envía el agente, el modo Sovereign funciona sin avisos y no se probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Mercury CLI](https://mercury-cli.ai) — descripción del producto, líneas de instalación y preguntas frecuentes.",
          "[Repositorio de GitHub y README](https://github.com/Whq02/MercuryCLI) — licencia, funciones, notas de instalación y política de marcas.",
          "[Documentación de modelos locales](https://mercury-cli.ai/docs/local-models/) — motor integrado y compatibilidad con Ollama, LM Studio y vLLM.",
          "[Documentación de proveedores e inicio de sesión](https://mercury-cli.ai/docs/providers-and-sign-in/) — 85 proveedores y métodos de inicio de sesión.",
          "[Documentación de modos de permisos](https://mercury-cli.ai/docs/permission-modes/) — qué puede hacer el agente sin preguntar.",
          "[Versiones de GitHub](https://github.com/Whq02/MercuryCLI/releases) — versión v1.1.10 y su fecha de publicación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review) — otro agente de programación de código abierto para la terminal.",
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
    "heroImage": "/images/mercury-cli-review-hero-fr.webp",
    "title": "Test de Mercury CLI : agent de code open source pour le terminal avec 85 fournisseurs de modèles et moteur local intégré",
    "seoTitle": "Test de Mercury CLI : agent de code open source pour terminal",
    "intro": "Mercury CLI est un agent de code open source pour le terminal qui lit et modifie des fichiers, exécute des commandes shell et parcourt les tests dans un débogueur, avec le modèle de votre choix. Selon son site, il fonctionne avec 85 fournisseurs via votre propre connexion ou clé, ou avec des modèles sur votre propre machine via un moteur llama.cpp intégré, Ollama, LM Studio et vLLM. Il est sous licence Apache-2.0 et gratuit ; le coût dépend du fournisseur de modèles choisi. Ce test couvre la licence, la voie vers les modèles locaux, les modes d’autorisation et les limites.",
    "metaDescription": "Mercury CLI est un agent de code gratuit Apache-2.0 pour le terminal : 85 fournisseurs de modèles ou modèles locaux via un moteur llama.cpp intégré, Ollama et LM Studio. Installation, autorisations et limites vérifiées.",
    "twitterDescription": "Test de Mercury CLI : agent de code open source gratuit pour le terminal sous macOS, Linux et Windows, avec fournisseurs cloud ou modèles locaux. Sources vérifiées, non testé en pratique.",
    "audience": "Développeurs qui veulent un agent de code en terminal à brancher sur un fournisseur cloud ou un modèle local, et qui ont d’abord besoin des faits sur la licence, l’installation, les autorisations et le flux de données.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury cli review",
    "targetKeywords": [
      "test mercury cli",
      "mercury cli agent de code terminal",
      "agent de code terminal open source modèles locaux",
      "mercury cli ollama",
      "mercury-tech-cli"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury CLI est un agent de code open source gratuit (Apache-2.0) pour le terminal (macOS, Linux et Windows) qui modifie des fichiers, exécute des commandes et débogue des tests avec le modèle de votre choix : l’un des 85 fournisseurs via votre propre connexion ou clé, ou un modèle sur votre propre machine via un moteur llama.cpp intégré ou un serveur comme Ollama.** Selon son site, aucun compte Mercury n’est nécessaire, et le projet est développé par un seul auteur, Waleed Al Qusous, dont le dépôt a été créé le 4 septembre 2026. C’est un outil hybride : avec un fournisseur cloud, ce que l’agent envoie au modèle va chez ce fournisseur, et avec un modèle local cela reste sur votre machine. Ce test repose sur le site, le dépôt et sa documentation, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Mercury CLI peut-il fonctionner avec un modèle local ?",
        "answer": "Oui, selon sa documentation. Mercury a son propre moteur local, un serveur llama.cpp qu’il installe, démarre et sert uniquement sur 127.0.0.1, et il fonctionne aussi avec des serveurs de modèles que vous exécutez déjà, comme Ollama, LM Studio, vLLM et llama.cpp. Selon la documentation, le téléchargement du moteur et d’un fichier de modèle demande d’abord confirmation.",
        "bullets": [
          "Open source sous Apache-2.0 et gratuit ; vous ne payez que le fournisseur de modèles choisi, ou rien pour un modèle local.",
          "Fonctionne sous macOS, Linux et Windows (x64 et arm64) et s’installe avec curl, PowerShell, npm, bun, Homebrew ou mise.",
          "Dernière version lue : v1.1.10, publiée le 17 décembre 2026."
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
        "label": "Obtenir Mercury CLI",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-mercury-cli"
      },
      {
        "label": "Éditions et IA",
        "anchor": "models-providers-and-local-engine"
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
            "text": "Mercury CLI est un agent de code open source gratuit pour le terminal qui fonctionne avec des fournisseurs de modèles cloud ou avec des modèles locaux sur votre propre machine."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez mercury dans le dossier d’un projet, vous vous connectez à un fournisseur ou choisissez un modèle local, puis décrivez la tâche. L’agent lit et modifie des fichiers, exécute des commandes et peut parcourir dans un débogueur les tests en échec ; le mode d’autorisation décide de ce qu’il peut faire sans demander."
          }
        ],
        "items": [
          "Agent de terminal open source Apache-2.0 pour macOS, Linux et Windows ; gratuit, sans compte Mercury, un seul développeur, dépôt créé en septembre 2026.",
          "Modèles de 85 fournisseurs via vos propres connexions ou clés, plus modèles locaux via un moteur llama.cpp intégré, Ollama, LM Studio, vLLM ou un serveur que vous connectez.",
          "Parmi les fonctions citées par le projet : débogueur, serveurs de langage, recherche et édition structurelles, sessions parallèles dans des worktrees git, mémoire, planification, dictée vocale et prise en charge de MCP.",
          "Il exécute des commandes en votre nom : les modes d’autorisation vont de la demande avant chaque modification à un mode Sovereign sans invites, et la documentation invite à vérifier ses modifications et ses commandes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Mercury CLI",
        "content": [
          "**Installez Mercury CLI avec une seule commande, puis lancez mercury dans le dossier d’un projet.** Le site indique un script curl pour macOS et Linux, un script PowerShell pour Windows, ainsi que npm (le paquet mercury-tech-cli), bun, Homebrew et mise. Selon le README, les archives de version embarquent leur propre Node et ripgrep, si bien que seul git est à installer séparément."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[mercury-cli.ai](https://mercury-cli.ai)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Guide d’installation](https://mercury-cli.ai/docs/install-and-update/)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://mercury-cli.ai/docs/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/Whq02/MercuryCLI)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/Whq02/MercuryCLI/releases)"
          }
        ],
        "note": "Le dépôt est sous licence Apache License 2.0 et les SDK portent la même licence ; le nom Mercury et les logos relèvent d’une politique de marque distincte. Le site indique que Mercury est gratuit et sans abonnement."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Mercury CLI"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Mercury CLI": "v1.1.10"
          },
          {
            "Critère": "Publiée le",
            "Mercury CLI": "17 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "Mercury CLI": "Dernière version 17 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Mercury CLI": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "Mercury CLI": "macOS, Linux, Windows (x64, arm64)"
          },
          {
            "Critère": "Prix",
            "Mercury CLI": "Gratuit (vous payez votre fournisseur de modèles)"
          },
          {
            "Critère": "Auteur",
            "Mercury CLI": "Waleed Al Qusous"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mercury-cli",
        "title": "Ce que fait Mercury CLI",
        "content": [
          "**Mercury CLI est un agent de terminal qui lit et modifie les fichiers de votre dépôt git, exécute des commandes shell et vérifie les résultats.** Selon son site et son README, il peut poser des points d’arrêt et lire des valeurs dans un débogueur, chercher et réécrire du code par syntaxe, utiliser des serveurs de langage pour les définitions et les types, lancer plusieurs agents à la fois dans des worktrees git séparés, conserver des règles épinglées et une mémoire de projet, et réveiller une session selon un calendrier.",
          "Il cite aussi une recherche web sans clé, la dictée Whisper sur l’appareil, le contrôle de l’ordinateur, la prise en charge de MCP, des SDK TypeScript et Python, ainsi que des passerelles vers des éditeurs comme VS Code."
        ]
      },
      "details": {
        "id": "models-providers-and-local-engine",
        "title": "Modèles, fournisseurs et moteur local",
        "content": [
          "**Mercury CLI est un outil hybride : il garde de nombreuses connexions de fournisseurs à la fois et peut aussi exécuter des modèles sur votre machine.** Le moteur local est un serveur llama.cpp que Mercury démarre uniquement sur 127.0.0.1, avec le GPU là où llama.cpp en trouve un et le CPU sinon ; ses modèles sont des fichiers GGUF conservés dans votre cache Hugging Face, et un téléchargement demande d’abord confirmation.",
          "PromptQuorum n’a pas installé Mercury CLI ni exécuté de modèle avec lui."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Fournisseurs cloud",
            "Selon le projet": "85 fournisseurs avec votre propre connexion ou clé (OpenAI, Anthropic, Google, DeepSeek et d’autres)"
          },
          {
            "Élément": "Moteur local intégré",
            "Selon le projet": "Serveur llama.cpp sur 127.0.0.1 ; modèles GGUF du cache Hugging Face"
          },
          {
            "Élément": "Serveurs locaux",
            "Selon le projet": "Ollama, LM Studio, vLLM et llama.cpp détectés sur les ports loopback courants"
          },
          {
            "Élément": "GPU loués",
            "Selon le projet": "Runpod, Vast.ai, Lambda et d’autres via la commande /llmhost"
          },
          {
            "Élément": "Compte",
            "Selon le projet": "Aucun compte Mercury ; vous vous connectez vous-même à chaque fournisseur"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La destination de votre code dépend du modèle choisi : avec un fournisseur cloud, ce que l’agent envoie au modèle va chez ce fournisseur selon ses conditions ; avec un modèle local, cela reste sur votre machine.** La documentation décrit la voie locale, un serveur lié à 127.0.0.1, et ce qu’un modèle local reçoit."
        ],
        "items": [
          "Le README indique que les adresses d’installation comptent les requêtes de script par source et par jour UTC sans conserver d’adresse IP, de user-agent ni de cookie ; il ne dit pas si l’appli elle-même envoie des données d’usage, et PromptQuorum n’a trouvé aucune politique de confidentialité distincte.",
          "Avec un serveur de modèles distant ou une puissance louée que vous connectez via la commande /llmhost, les requêtes vont à l’adresse indiquée ; si elle appartient à un tiers, ses conditions s’appliquent.",
          "L’outil de recherche web peut utiliser la recherche native du fournisseur, des clés Brave ou Tavily, des API publiques, SearXNG ou DuckDuckGo, si bien que les requêtes peuvent quitter votre machine ; le guide de démarrage prévient que les fichiers lus par l’agent peuvent contenir des instructions pour le modèle.",
          "Les modes d’autorisation vont de la demande avant chaque modification à Sovereign, qui fonctionne sans invites d’autorisation ; le guide de démarrage rappelle de vérifier les modifications et les commandes de l’agent.",
          "Le dépôt accepte les issues mais pas les pull requests, et seule la dernière version est prise en charge, selon ses fichiers de contribution et de sécurité.",
          "Le projet ne cite ni société, ni adresse, ni droit applicable ; la mention de copyright indique « Waleed Al Qusous, trading as Mercury CLI ». Le code est ouvert, donc le flux de données peut être vérifié dans les sources, mais PromptQuorum ne les a pas examinées ni le trafic réseau."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury CLI face aux alternatives",
        "content": [
          "Ces agents de code pour terminal figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Mercury CLI",
            "À choisir si": "Vous voulez un agent de terminal open source avec moteur local intégré et 85 fournisseurs",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "À choisir si": "Vous voulez un agent de code open source axé sur le terminal, compatible avec plus de 75 fournisseurs de modèles",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Aider](/fr/power-local-llm/aider-review)",
            "À choisir si": "Vous voulez un outil de code open source pour le terminal qui fonctionne avec des modèles locaux et cloud",
            "Prix": "Gratuit ; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Mercury CLI est-il gratuit ?",
            "a": "Oui, selon le site : il est open source sous Apache-2.0 et sans abonnement. Vous payez le fournisseur de modèles choisi, ou rien si le modèle tourne sur votre propre machine."
          },
          {
            "q": "Mercury CLI fonctionne-t-il avec Ollama ?",
            "a": "Oui, selon la documentation : il cherche des serveurs Ollama, LM Studio, vLLM et llama.cpp sur leurs ports loopback habituels, et /localsetup peut se connecter à un serveur en marche ou configurer Ollama. Vous pouvez changer l’endroit où il cherche ou désactiver la recherche avec une variable d’environnement."
          },
          {
            "q": "Est-il sûr d’exécuter Mercury CLI sur mon code ?",
            "a": "Il exécute des commandes shell et modifie des fichiers en votre nom, et sa documentation décrit des modes d’autorisation allant de la demande avant chaque modification à un mode Sovereign sans invites. Savoir si c’est acceptable pour votre code dépend de vos propres exigences de sécurité ; ceci ne constitue pas un conseil de sécurité."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Mercury CLI convient aux développeurs qui veulent un agent de code open source pour le terminal capable d’utiliser un fournisseur cloud ou un modèle sur leur propre machine, et qui acceptent de s’appuyer sur un jeune projet d’un seul développeur.",
          "Les réserves : le dépôt a été créé le 4 septembre 2026 et n’a qu’un auteur, le projet n’accepte pas de pull requests, aucune société ni politique de confidentialité n’est citée, seule la dernière version est prise en charge, un fournisseur cloud voit ce que l’agent envoie, le mode Sovereign fonctionne sans invites, et il n’a pas été testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Mercury CLI](https://mercury-cli.ai) — description du produit, lignes d’installation et FAQ.",
          "[Dépôt GitHub et README](https://github.com/Whq02/MercuryCLI) — licence, fonctions, notes d’installation et politique de marque.",
          "[Documentation des modèles locaux](https://mercury-cli.ai/docs/local-models/) — moteur intégré et prise en charge d’Ollama, LM Studio et vLLM.",
          "[Documentation des fournisseurs et de la connexion](https://mercury-cli.ai/docs/providers-and-sign-in/) — 85 fournisseurs et modes de connexion.",
          "[Documentation des modes d’autorisation](https://mercury-cli.ai/docs/permission-modes/) — ce que l’agent peut faire sans demander.",
          "[Versions GitHub](https://github.com/Whq02/MercuryCLI/releases) — version v1.1.10 et sa date de publication."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’OpenCode](/fr/power-local-llm/opencode-review) — un autre agent de code open source pour le terminal.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/mercury-cli-review-hero-ja.webp",
    "title": "Mercury CLIレビュー：85のモデルプロバイダーと内蔵ローカルエンジンを備えたオープンソースのターミナル用コーディングエージェント",
    "seoTitle": "Mercury CLIレビュー：オープンソースのターミナル用コーディングエージェント",
    "intro": "Mercury CLIは、選んだモデルを使ってファイルの読み書き、シェルコマンドの実行、デバッガーでのテストのステップ実行を行う、オープンソースのターミナル用コーディングエージェントです。公式サイトによると、自分のサインインやキーで85のプロバイダーに接続するか、内蔵のllama.cppエンジン、Ollama、LM Studio、vLLMで自分のマシン上のモデルを使えます。ライセンスはApache-2.0で無料で、費用は選んだモデルプロバイダーで決まります。このレビューでは、ライセンス、ローカルモデルの使い方、権限モード、制約を扱います。",
    "metaDescription": "Mercury CLIは無料のApache-2.0ターミナル用コーディングエージェント。85のモデルプロバイダー、または内蔵llama.cppエンジン、Ollama、LM Studioのローカルモデルに対応。インストール、権限、制約を確認しました。",
    "twitterDescription": "Mercury CLIレビュー：macOS、Linux、Windows向けの無料オープンソースのターミナル用コーディングエージェント。クラウドプロバイダーもローカルモデルも利用可能。情報源を確認済みで、実機テストは行っていません。",
    "audience": "クラウドプロバイダーでもローカルモデルでも使えるターミナル用コーディングエージェントを探している開発者で、まずライセンス、インストール、権限、データの流れを知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury cli review",
    "targetKeywords": [
      "mercury cli レビュー",
      "mercury cli ターミナル コーディングエージェント",
      "オープンソース ターミナル コーディングエージェント ローカルモデル",
      "mercury cli ollama",
      "mercury-tech-cli"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury CLIは、macOS、Linux、Windowsのターミナルで動く無料のApache-2.0オープンソースのコーディングエージェントで、選んだモデル（自分のサインインやキーで使える85のプロバイダーの1つ、または内蔵のllama.cppエンジンやOllamaなどのサーバー経由で自分のマシン上のモデル）でファイルの編集、コマンドの実行、テストのデバッグを行います。** 公式サイトによるとMercuryのアカウントは不要で、プロジェクトは1人の作者Waleed Al Qusous氏が開発しており、リポジトリは2026年9月4日に作成されました。ハイブリッドなツールで、クラウドプロバイダーではエージェントがモデルに送る内容がそのプロバイダーに渡り、ローカルモデルでは自分のマシンにとどまります。このレビューはサイト、リポジトリ、ドキュメントに基づき、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Mercury CLIはローカルモデルで動きますか？",
        "answer": "はい。ドキュメントによると、Mercuryには独自のローカルエンジンがあり、インストール、起動を行い、127.0.0.1のみで提供するllama.cppサーバーです。すでに動かしているOllama、LM Studio、vLLM、llama.cppなどのモデルサーバーとも連携します。ドキュメントによると、エンジンの取得とモデルファイルのダウンロードの前に確認が入ります。",
        "bullets": [
          "Apache-2.0のオープンソースで無料です。支払うのは選んだモデルプロバイダーだけで、ローカルモデルなら不要です。",
          "macOS、Linux、Windows（x64とarm64）で動作し、curl、PowerShell、npm、bun、Homebrew、miseでインストールできます。",
          "確認した最新リリース：v1.1.10（2026年12月17日公開）。"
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
        "label": "Mercury CLIの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-mercury-cli"
      },
      {
        "label": "エディションとAI",
        "anchor": "models-providers-and-local-engine"
      },
      {
        "label": "プライバシーと制約",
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
            "text": "Mercury CLIは、クラウドのモデルプロバイダーでも自分のマシン上のローカルモデルでも使える、無料のオープンソースのターミナル用コーディングエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "プロジェクトのフォルダーでmercuryを起動し、プロバイダーにサインインするかローカルモデルを選んで、作業を伝えます。エージェントはファイルを読み書きし、コマンドを実行し、失敗するテストをデバッガーでステップ実行できます。確認なしで何を行えるかは権限モードで決まります。"
          }
        ],
        "items": [
          "macOS、Linux、Windows向けのApache-2.0オープンソースのターミナルエージェント。無料で、Mercuryのアカウントは不要、開発者は1人、リポジトリは2026年9月の作成です。",
          "自分のサインインやキーで85のプロバイダーのモデルを使えるほか、内蔵llama.cppエンジン、Ollama、LM Studio、vLLM、接続したサーバー経由でローカルモデルも使えます。",
          "プロジェクトが挙げる機能には、デバッガー、言語サーバー、構造的な検索と編集、gitワークツリーでの並列セッション、メモリ、スケジュール、音声入力、MCP対応があります。",
          "あなたの名前でコマンドを実行します。権限モードは編集ごとに確認するものから、確認なしのSovereignモードまであり、ドキュメントは編集とコマンドを確認するよう促しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Mercury CLIを入手する",
        "content": [
          "**Mercury CLIは1つのコマンドでインストールし、プロジェクトのフォルダーでmercuryを起動します。** サイトにはmacOSとLinux向けのcurlスクリプト、Windows向けのPowerShellスクリプト、npm（mercury-tech-cliパッケージ）、bun、Homebrew、miseが載っています。READMEによると、リリースアーカイブにはNodeとripgrepが同梱されており、別途必要なのはgitだけです。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[mercury-cli.ai](https://mercury-cli.ai)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[インストールガイド](https://mercury-cli.ai/docs/install-and-update/)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://mercury-cli.ai/docs/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/Whq02/MercuryCLI)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/Whq02/MercuryCLI/releases)"
          }
        ],
        "note": "リポジトリはApache License 2.0でライセンスされ、SDKも同じライセンスです。Mercuryの名称とロゴは別の商標ポリシーの対象です。サイトは、Mercuryは無料でサブスクリプションはないとしています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Mercury CLI"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Mercury CLI": "v1.1.10"
          },
          {
            "項目": "公開日",
            "Mercury CLI": "2026年12月17日"
          },
          {
            "項目": "最終更新",
            "Mercury CLI": "最新リリース 2026年12月17日"
          },
          {
            "項目": "ライセンス",
            "Mercury CLI": "Apache-2.0"
          },
          {
            "項目": "プラットフォーム",
            "Mercury CLI": "macOS、Linux、Windows（x64、arm64）"
          },
          {
            "項目": "価格",
            "Mercury CLI": "無料（モデルプロバイダーの費用は別）"
          },
          {
            "項目": "作者",
            "Mercury CLI": "Waleed Al Qusous"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mercury-cli",
        "title": "Mercury CLIでできること",
        "content": [
          "**Mercury CLIは、gitリポジトリ内のファイルを読み書きし、シェルコマンドを実行して結果を確認するターミナルエージェントです。** 公式サイトとREADMEによると、デバッガーでブレークポイントを設定して値を読み取り、構文でコードを検索して書き換え、言語サーバーで定義や型を調べ、別々のgitワークツリーで複数のエージェントを同時に動かし、固定したルールとプロジェクトメモリを保持し、スケジュールでセッションを起こせます。",
          "ほかにも、キー不要のWeb検索、端末内のWhisper音声入力、コンピューター操作、MCP対応、TypeScriptとPythonのSDK、VS Codeなどのエディター連携が挙げられています。"
        ]
      },
      "details": {
        "id": "models-providers-and-local-engine",
        "title": "モデル、プロバイダー、ローカルエンジン",
        "content": [
          "**Mercury CLIはハイブリッドなツールで、多数のプロバイダーのサインインを同時に保持し、自分のマシン上でモデルを動かすこともできます。** ローカルエンジンは、Mercuryが127.0.0.1のみで起動するllama.cppサーバーで、llama.cppがGPUを見つけた場合はGPU、なければCPUを使います。モデルはHugging Faceキャッシュに保存されるGGUFファイルで、ダウンロードの前に確認が入ります。",
          "PromptQuorumはMercury CLIをインストールせず、それでモデルを実行してもいません。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "クラウドプロバイダー",
            "プロジェクトの説明": "自分のサインインまたはキーで85のプロバイダー（OpenAI、Anthropic、Google、DeepSeekなど）"
          },
          {
            "項目": "内蔵ローカルエンジン",
            "プロジェクトの説明": "127.0.0.1のllama.cppサーバー、Hugging FaceキャッシュのGGUFモデル"
          },
          {
            "項目": "ローカルサーバー",
            "プロジェクトの説明": "一般的なループバックポートでOllama、LM Studio、vLLM、llama.cppを検出"
          },
          {
            "項目": "レンタルGPU",
            "プロジェクトの説明": "/llmhostコマンドでRunpod、Vast.ai、Lambdaなど"
          },
          {
            "項目": "アカウント",
            "プロジェクトの説明": "Mercuryのアカウントは不要で、各プロバイダーには自分でログイン"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**コードの送信先は選んだモデルによって変わります。クラウドプロバイダーではエージェントがモデルに送る内容がそのプロバイダーの規約のもとで渡り、ローカルモデルでは自分のマシンにとどまります。** ドキュメントは、127.0.0.1に束縛されたサーバーというローカルの経路と、ローカルモデルに送られる内容を説明しています。"
        ],
        "items": [
          "READMEによると、インストール用アドレスはスクリプトのリクエスト数を取得元とUTC日ごとに数えるだけで、IPアドレス、User-Agent、Cookieは保持しません。アプリ自体が利用データを送るかどうかは書かれておらず、PromptQuorumは別のプライバシーポリシーを見つけられませんでした。",
          "/llmhostコマンドで接続するリモートのモデルサーバーやレンタルの計算資源では、リクエストは指定したアドレスに送られ、他者のものであればその規約が適用されます。",
          "Web検索ツールは、プロバイダー標準の検索、BraveやTavilyのキー、公開API、SearXNG、DuckDuckGoを使えるため、検索クエリがマシンの外に出ることがあります。クイックスタートは、エージェントが読むファイルにモデル向けの指示が含まれ得ると注意しています。",
          "権限モードは編集ごとの確認から、権限の確認なしで動くSovereignまであります。クイックスタートはエージェントの編集とコマンドを確認するよう促しています。",
          "コントリビューションとセキュリティのファイルによると、リポジトリはIssueを受け付けますがプルリクエストは受け付けず、サポートされるのは最新リリースのみです。",
          "プロジェクトは会社、住所、準拠法を記載しておらず、著作権表示は「Waleed Al Qusous, trading as Mercury CLI」です。コードは公開されているためデータの流れはソースで確認できますが、PromptQuorumはソースもネットワーク通信も検査していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury CLIと代替ツールの比較",
        "content": [
          "次のターミナル用コーディングエージェントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Mercury CLI",
            "こんなときに": "内蔵ローカルエンジンと85のプロバイダーを備えたオープンソースのターミナルエージェントが欲しい",
            "価格": "無料、Apache-2.0"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "こんなときに": "75以上のモデルプロバイダーに対応するターミナル中心のオープンソースのコーディングエージェントが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Aider](/ja/power-local-llm/aider-review)",
            "こんなときに": "ローカルモデルとクラウドモデルの両方で使えるオープンソースのターミナル用コーディングツールが欲しい",
            "価格": "無料、Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Mercury CLIは無料ですか？",
            "a": "はい。サイトによると、Apache-2.0のオープンソースでサブスクリプションはありません。支払うのは選んだモデルプロバイダーだけで、モデルが自分のマシンで動くなら不要です。"
          },
          {
            "q": "Mercury CLIはOllamaと使えますか？",
            "a": "はい。ドキュメントによると、一般的なループバックポートでOllama、LM Studio、vLLM、llama.cppのサーバーを探し、/localsetupで稼働中のサーバーに接続したりOllamaを設定したりできます。探す場所の変更や検索の停止は環境変数で行えます。"
          },
          {
            "q": "自分のコードでMercury CLIを動かしても安全ですか？",
            "a": "あなたの名前でシェルコマンドを実行し、ファイルを編集します。ドキュメントは、編集ごとに確認するものから確認なしのSovereignモードまでの権限モードを説明しています。それが自分のコードで許容できるかは、ご自身のセキュリティ要件によります。これはセキュリティに関する助言ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Mercury CLIは、クラウドプロバイダーでも自分のマシン上のモデルでも使えるオープンソースのターミナル用コーディングエージェントが欲しく、1人の開発者による新しいプロジェクトに頼ることを受け入れられる開発者に向いています。",
          "留意点：リポジトリは2026年9月4日に作成されて作者は1人であること、プルリクエストを受け付けないこと、会社やプライバシーポリシーの記載がないこと、サポートは最新リリースのみであること、クラウドプロバイダーにはエージェントが送る内容が見えること、Sovereignモードは確認なしで動くこと、そして実機テストを行っていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Mercury CLIのサイト](https://mercury-cli.ai) — 製品の説明、インストールコマンド、FAQ。",
          "[GitHubリポジトリとREADME](https://github.com/Whq02/MercuryCLI) — ライセンス、機能、インストールの注記、商標ポリシー。",
          "[ローカルモデルのドキュメント](https://mercury-cli.ai/docs/local-models/) — 内蔵エンジンとOllama、LM Studio、vLLMへの対応。",
          "[プロバイダーとサインインのドキュメント](https://mercury-cli.ai/docs/providers-and-sign-in/) — 85のプロバイダーとサインイン方法。",
          "[権限モードのドキュメント](https://mercury-cli.ai/docs/permission-modes/) — 確認なしでエージェントが行えること。",
          "[GitHubのリリース](https://github.com/Whq02/MercuryCLI/releases) — バージョンv1.1.10とその公開日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — もう1つのオープンソースのターミナル用コーディングエージェント。",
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
    "heroImage": "/images/mercury-cli-review-hero-zh.webp",
    "title": "Mercury CLI 评测：支持 85 个模型提供商并内置本地引擎的开源终端编程智能体",
    "seoTitle": "Mercury CLI 评测：开源终端编程智能体",
    "intro": "Mercury CLI 是一款开源的终端编程智能体，用您选择的模型读取和编辑文件、运行 shell 命令，并在调试器中逐步执行测试。据其官网，它可通过您自己的登录或密钥使用 85 个提供商，也可通过内置的 llama.cpp 引擎、Ollama、LM Studio 和 vLLM 使用您自己机器上的模型。它采用 Apache-2.0 许可且免费，费用由您选择的模型提供商决定。本评测涵盖许可、本地模型的使用方式、权限模式和局限。",
    "metaDescription": "Mercury CLI 是免费的 Apache-2.0 终端编程智能体：支持 85 个模型提供商，或通过内置 llama.cpp 引擎、Ollama 和 LM Studio 使用本地模型。已核查安装、权限与局限。",
    "twitterDescription": "Mercury CLI 评测：适用于 macOS、Linux 和 Windows 的免费开源终端编程智能体，可用云端提供商或本地模型。已核查来源，未实际上手测试。",
    "audience": "希望让终端编程智能体对接云端提供商或本地模型的开发者，需要先了解许可、安装、权限和数据流事实。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury cli review",
    "targetKeywords": [
      "mercury cli 评测",
      "mercury cli 终端编程智能体",
      "开源终端编程智能体 本地模型",
      "mercury cli ollama",
      "mercury-tech-cli"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury CLI 是适用于终端（macOS、Linux 和 Windows）的免费 Apache-2.0 开源编程智能体，用您选择的模型编辑文件、运行命令并调试测试：可以是通过您自己的登录或密钥使用的 85 个提供商之一，也可以是通过内置 llama.cpp 引擎或 Ollama 等服务器运行在您自己机器上的模型。** 据其官网，无需 Mercury 账号，项目由一位作者 Waleed Al Qusous 开发，其仓库创建于 2026年9月4日。它是混合型工具：使用云端提供商时，智能体发送给模型的内容会交给该提供商，使用本地模型时则留在您的机器上。本评测基于官网、代码仓库及其文档，而非实际上手测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Mercury CLI 可以配合本地模型运行吗？",
        "answer": "可以，据其文档。Mercury 有自己的本地引擎，即由它安装、启动并仅在 127.0.0.1 上提供服务的 llama.cpp 服务器，也能配合您已在运行的模型服务器，如 Ollama、LM Studio、vLLM 和 llama.cpp。据文档，获取引擎和拉取模型文件之前会先询问您。",
        "bullets": [
          "基于 Apache-2.0 开源且免费；只需向您选择的模型提供商付费，本地模型则无需付费。",
          "可在 macOS、Linux 和 Windows（x64 和 arm64）上运行，可用 curl、PowerShell、npm、bun、Homebrew 或 mise 安装。",
          "已读取的最新版本：v1.1.10，发布于2026年12月17日。"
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
        "label": "获取 Mercury CLI",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-mercury-cli"
      },
      {
        "label": "版本与 AI",
        "anchor": "models-providers-and-local-engine"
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
            "text": "Mercury CLI 是一款免费的开源终端编程智能体，可使用云端模型提供商，也可使用您自己机器上的本地模型。"
          },
          {
            "type": "plain-terms",
            "text": "您在项目文件夹中运行 mercury，登录某个提供商或选择本地模型，然后描述任务。智能体读取和编辑文件、运行命令，并能在调试器中逐步执行失败的测试；权限模式决定它无需询问就能做什么。"
          }
        ],
        "items": [
          "适用于 macOS、Linux 和 Windows 的 Apache-2.0 开源终端智能体；免费，无需 Mercury 账号，一位开发者，仓库创建于 2026年9月。",
          "可通过您自己的登录或密钥使用 85 个提供商的模型，也可通过内置 llama.cpp 引擎、Ollama、LM Studio、vLLM 或您连接的服务器使用本地模型。",
          "项目列出的功能包括调试器、语言服务器、结构化搜索与编辑、git 工作树中的并行会话、记忆、定时任务、语音听写和 MCP 支持。",
          "它以您的身份运行命令：权限模式从每次编辑前询问，到无提示的 Sovereign 模式，文档提醒您检查它的编辑和命令。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Mercury CLI",
        "content": [
          "**用一条命令安装 Mercury CLI，然后在项目文件夹中运行 mercury。** 官网列出了适用于 macOS 和 Linux 的 curl 脚本、适用于 Windows 的 PowerShell 脚本，以及 npm（mercury-tech-cli 包）、bun、Homebrew 和 mise。据 README，发布压缩包自带 Node 和 ripgrep，因此只需另外安装 git。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[mercury-cli.ai](https://mercury-cli.ai)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装指南](https://mercury-cli.ai/docs/install-and-update/)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://mercury-cli.ai/docs/)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/Whq02/MercuryCLI)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/Whq02/MercuryCLI/releases)"
          }
        ],
        "note": "该仓库采用 Apache License 2.0 许可，SDK 使用相同的许可；Mercury 名称和徽标适用单独的商标政策。官网称 Mercury 免费，没有订阅。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Mercury CLI"
        ],
        "rows": [
          {
            "项目": "版本",
            "Mercury CLI": "v1.1.10"
          },
          {
            "项目": "发布日期",
            "Mercury CLI": "2026年12月17日"
          },
          {
            "项目": "最近更新",
            "Mercury CLI": "最新版本 2026年12月17日"
          },
          {
            "项目": "许可证",
            "Mercury CLI": "Apache-2.0"
          },
          {
            "项目": "平台",
            "Mercury CLI": "macOS、Linux、Windows（x64、arm64）"
          },
          {
            "项目": "价格",
            "Mercury CLI": "免费（模型提供商费用另计）"
          },
          {
            "项目": "作者",
            "Mercury CLI": "Waleed Al Qusous"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mercury-cli",
        "title": "Mercury CLI 的功能",
        "content": [
          "**Mercury CLI 是一款终端智能体，读取和编辑您 git 仓库中的文件，运行 shell 命令并检查结果。** 据其官网和 README，它可以在调试器中设置断点并读取值，按语法搜索和改写代码，使用语言服务器查看定义和类型，在各自独立的 git 工作树中同时运行多个智能体，保存固定规则和项目记忆，并按计划唤醒会话。",
          "它还列出了无需密钥的网页搜索、设备端 Whisper 听写、电脑操作、MCP 支持、TypeScript 和 Python SDK以及面向 VS Code 等编辑器的桥接。"
        ]
      },
      "details": {
        "id": "models-providers-and-local-engine",
        "title": "模型、提供商与本地引擎",
        "content": [
          "**Mercury CLI 是混合型工具：它可同时保持多个提供商的登录，也能在您的机器上运行模型。** 本地引擎是 Mercury 仅在 127.0.0.1 上启动的 llama.cpp 服务器，llama.cpp 找到 GPU 时使用 GPU，否则使用 CPU；其模型行是保存在您 Hugging Face 缓存中的 GGUF 文件，下载前会先询问。",
          "PromptQuorum 没有安装 Mercury CLI，也没有用它运行任何模型。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "云端提供商",
            "项目的说法": "85 个提供商，使用您自己的登录或密钥（OpenAI、Anthropic、Google、DeepSeek 等）"
          },
          {
            "项目": "内置本地引擎",
            "项目的说法": "127.0.0.1 上的 llama.cpp 服务器；Hugging Face 缓存中的 GGUF 模型"
          },
          {
            "项目": "本地服务器",
            "项目的说法": "在常用回环端口上发现 Ollama、LM Studio、vLLM 和 llama.cpp"
          },
          {
            "项目": "租用 GPU",
            "项目的说法": "通过 /llmhost 命令使用 Runpod、Vast.ai、Lambda 等"
          },
          {
            "项目": "账号",
            "项目的说法": "无需 Mercury 账号；您自己登录各个提供商"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**您的代码去向取决于所选模型：使用云端提供商时，智能体发送给模型的内容会按其条款交给该提供商；使用本地模型时则留在您的机器上。** 文档说明了本地路径，即绑定在 127.0.0.1 的服务器，以及本地模型会收到什么。"
        ],
        "items": [
          "README 称安装地址按来源和 UTC 日期统计脚本请求，不保留 IP 地址、User-Agent 或 Cookie；它没有说明应用本身是否发送使用数据，PromptQuorum 也没有找到单独的隐私政策。",
          "通过 /llmhost 命令连接远程模型服务器或租用算力时，请求会发往您给出的地址；若该地址属于他人，则适用其条款。",
          "网页搜索工具可使用提供商原生搜索、Brave 或 Tavily 密钥、公共 API、SearXNG 或 DuckDuckGo，因此搜索查询可能离开您的机器；快速入门提醒，智能体读取的文件可能带有针对模型的指令。",
          "权限模式从每次编辑前询问，到无需权限提示的 Sovereign；快速入门提醒您检查智能体的编辑和命令。",
          "据其贡献和安全文件，该仓库接受 issue 但不接受 pull request，且只支持最新版本。",
          "项目没有写明公司、地址或适用法律；版权行为“Waleed Al Qusous, trading as Mercury CLI”。代码开放，数据流可在源码中核查，但 PromptQuorum 没有检查源码或网络流量。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury CLI 与替代方案对比",
        "content": [
          "以下终端编程智能体也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Mercury CLI",
            "适合选它的情况": "您想要一款带内置本地引擎和 85 个提供商的开源终端智能体",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "适合选它的情况": "您想要一款支持 75 个以上模型提供商、以终端为核心的开源编程智能体",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Aider](/zh/power-local-llm/aider-review)",
            "适合选它的情况": "您想要一款同时支持本地和云端模型的开源终端编程工具",
            "价格": "免费；Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Mercury CLI 免费吗？",
            "a": "免费，据官网：它基于 Apache-2.0 开源，没有订阅。您只需向所选模型提供商付费，模型运行在自己机器上则无需付费。"
          },
          {
            "q": "Mercury CLI 能配合 Ollama 使用吗？",
            "a": "可以，据文档：它会在常用回环端口上查找 Ollama、LM Studio、vLLM 和 llama.cpp 服务器，/localsetup 可连接正在运行的服务器或设置 Ollama。可以用环境变量更改查找位置或关闭查找。"
          },
          {
            "q": "在我的代码上运行 Mercury CLI 安全吗？",
            "a": "它以您的身份运行 shell 命令并编辑文件，其文档介绍了从每次编辑前询问到无提示的 Sovereign 模式的权限模式。这对您的代码是否可接受，取决于您自己的安全要求；这不构成安全建议。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Mercury CLI 适合想要一款既能使用云端提供商、也能使用自己机器上模型的开源终端编程智能体，并且愿意依赖单人开发的新项目的开发者。",
          "保留意见：仓库创建于 2026年9月4日，只有一位作者；项目不接受 pull request；没有写明公司或隐私政策；只支持最新版本；云端提供商能看到智能体发送的内容；Sovereign 模式无需提示即可运行；并且未经实际上手测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Mercury CLI 官网](https://mercury-cli.ai) — 产品介绍、安装命令和常见问题。",
          "[GitHub 仓库与 README](https://github.com/Whq02/MercuryCLI) — 许可、功能、安装说明和商标政策。",
          "[本地模型文档](https://mercury-cli.ai/docs/local-models/) — 内置引擎以及对 Ollama、LM Studio、vLLM 的支持。",
          "[提供商与登录文档](https://mercury-cli.ai/docs/providers-and-sign-in/) — 85 个提供商和登录方式。",
          "[权限模式文档](https://mercury-cli.ai/docs/permission-modes/) — 智能体无需询问即可执行的操作。",
          "[GitHub 发布页](https://github.com/Whq02/MercuryCLI/releases) — 版本 v1.1.10 及其发布日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenCode 评测](/zh/power-local-llm/opencode-review) — 另一款开源终端编程智能体。",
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
    "heroImage": "/images/mercury-cli-review-hero-pt.webp",
    "title": "Análise do Mercury CLI: agente de programação de código aberto para o terminal com 85 provedores de modelos e motor local integrado",
    "seoTitle": "Análise do Mercury CLI: agente de programação para o terminal",
    "intro": "O Mercury CLI é um agente de programação de código aberto para o terminal que lê e edita arquivos, executa comandos de shell e percorre testes em um depurador, com o modelo que você escolher. Segundo o site, ele funciona com 85 provedores pelo seu próprio login ou chave, ou com modelos na sua própria máquina por um motor llama.cpp integrado, Ollama, LM Studio e vLLM. Tem licença Apache-2.0 e é grátis; o custo é definido pelo provedor de modelos escolhido. Esta análise cobre a licença, o caminho para modelos locais, os modos de permissão e os limites.",
    "metaDescription": "O Mercury CLI é um agente de programação grátis Apache-2.0 para o terminal: 85 provedores de modelos ou modelos locais com motor llama.cpp integrado, Ollama e LM Studio. Instalação, permissões e limites verificados.",
    "twitterDescription": "Análise do Mercury CLI: agente de programação de código aberto e grátis para o terminal em macOS, Linux e Windows, com provedores na nuvem ou modelos locais. Fontes verificadas, sem teste prático.",
    "audience": "Desenvolvedores que querem um agente de programação no terminal que possam apontar para um provedor na nuvem ou um modelo local, e que precisam primeiro dos fatos de licença, instalação, permissões e fluxo de dados.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury cli review",
    "targetKeywords": [
      "análise mercury cli",
      "mercury cli agente de programação terminal",
      "agente de programação terminal código aberto modelos locais",
      "mercury cli ollama",
      "mercury-tech-cli"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Mercury CLI é um agente de programação grátis e de código aberto (Apache-2.0) para o terminal (macOS, Linux e Windows) que edita arquivos, executa comandos e depura testes com o modelo que você escolher: um de 85 provedores com seu próprio login ou chave, ou um modelo na sua própria máquina por um motor llama.cpp integrado ou um servidor como o Ollama.** Segundo o site, você não precisa de conta do Mercury, e o projeto é desenvolvido por um único autor, Waleed Al Qusous, cujo repositório foi criado em 4 de setembro de 2026. É uma ferramenta híbrida: com um provedor na nuvem, o que o agente envia ao modelo vai para esse provedor, e com um modelo local fica na sua máquina. Esta análise se baseia no site, no repositório e na documentação, não em um teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Mercury CLI pode rodar com um modelo local?",
        "answer": "Sim, segundo a documentação. O Mercury tem um motor local próprio, um servidor llama.cpp que ele instala, inicia e serve apenas em 127.0.0.1, e também funciona com servidores de modelos que você já executa, como Ollama, LM Studio, vLLM e llama.cpp. Segundo a documentação, baixar o motor e um arquivo de modelo pergunta antes.",
        "bullets": [
          "Código aberto sob Apache-2.0 e grátis; você paga apenas o provedor de modelos escolhido, ou nada com um modelo local.",
          "Roda em macOS, Linux e Windows (x64 e arm64) e é instalado com curl, PowerShell, npm, bun, Homebrew ou mise.",
          "Última versão lida: v1.1.10, publicada em 17 de dezembro de 2026."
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
        "label": "Obter o Mercury CLI",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-mercury-cli"
      },
      {
        "label": "Edições e IA",
        "anchor": "models-providers-and-local-engine"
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
            "text": "O Mercury CLI é um agente de programação grátis e de código aberto para o terminal que funciona com provedores de modelos na nuvem ou com modelos locais na sua própria máquina."
          },
          {
            "type": "plain-terms",
            "text": "Você executa mercury na pasta de um projeto, entra em um provedor ou escolhe um modelo local e descreve a tarefa. O agente lê e edita arquivos, executa comandos e pode percorrer em um depurador os testes que falham; o modo de permissão decide o que ele pode fazer sem perguntar."
          }
        ],
        "items": [
          "Agente de terminal de código aberto Apache-2.0 para macOS, Linux e Windows; grátis, sem conta do Mercury, um único desenvolvedor, repositório criado em setembro de 2026.",
          "Modelos de 85 provedores com seus próprios logins ou chaves, e modelos locais por um motor llama.cpp integrado, Ollama, LM Studio, vLLM ou um servidor que você conectar.",
          "Entre os recursos listados pelo projeto estão depurador, servidores de linguagem, busca e edição estrutural, sessões paralelas em worktrees do git, memória, agendamento, ditado por voz e suporte a MCP.",
          "Ele executa comandos em seu nome: os modos de permissão vão de perguntar antes de cada edição a um modo Sovereign sem avisos, e a documentação orienta a conferir suas edições e comandos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Mercury CLI",
        "content": [
          "**Instale o Mercury CLI com um único comando e execute mercury na pasta de um projeto.** O site lista um script curl para macOS e Linux, um script do PowerShell para Windows, além de npm (o pacote mercury-tech-cli), bun, Homebrew e mise. Segundo o README, os arquivos de versão trazem seu próprio Node e ripgrep, então apenas o git é um requisito separado."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[mercury-cli.ai](https://mercury-cli.ai)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Guia de instalação](https://mercury-cli.ai/docs/install-and-update/)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://mercury-cli.ai/docs/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/Whq02/MercuryCLI)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/Whq02/MercuryCLI/releases)"
          }
        ],
        "note": "O repositório tem licença Apache License 2.0 e os SDKs usam a mesma licença; o nome Mercury e os logotipos seguem uma política de marcas à parte. O site diz que o Mercury é grátis e sem assinatura."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Mercury CLI"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Mercury CLI": "v1.1.10"
          },
          {
            "Atributo": "Publicada em",
            "Mercury CLI": "17 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Mercury CLI": "Última versão 17 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Mercury CLI": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Mercury CLI": "macOS, Linux, Windows (x64, arm64)"
          },
          {
            "Atributo": "Preço",
            "Mercury CLI": "Grátis (você paga seu provedor de modelos)"
          },
          {
            "Atributo": "Autor",
            "Mercury CLI": "Waleed Al Qusous"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mercury-cli",
        "title": "O que o Mercury CLI faz",
        "content": [
          "**O Mercury CLI é um agente de terminal que lê e edita arquivos do seu repositório git, executa comandos de shell e confere os resultados.** Segundo o site e o README, ele pode definir pontos de interrupção e ler valores em um depurador, buscar e reescrever código por sintaxe, usar servidores de linguagem para definições e tipos, executar vários agentes ao mesmo tempo em worktrees do git separados, manter regras fixadas e memória do projeto e acordar uma sessão por agendamento.",
          "Ele também lista busca na web sem chave, ditado Whisper no dispositivo, controle do computador, suporte a MCP, SDKs em TypeScript e Python, além de pontes para editores como o VS Code."
        ]
      },
      "details": {
        "id": "models-providers-and-local-engine",
        "title": "Modelos, provedores e motor local",
        "content": [
          "**O Mercury CLI é uma ferramenta híbrida: mantém vários logins de provedores ao mesmo tempo e também pode executar modelos na sua máquina.** O motor local é um servidor llama.cpp que o Mercury inicia apenas em 127.0.0.1, com a GPU onde o llama.cpp encontrar uma e com a CPU caso contrário; seus modelos são arquivos GGUF guardados no seu cache do Hugging Face, e um download pergunta antes.",
          "A PromptQuorum não instalou o Mercury CLI nem executou nenhum modelo com ele."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Provedores na nuvem",
            "O que o projeto diz": "85 provedores com seu próprio login ou chave (OpenAI, Anthropic, Google, DeepSeek e outros)"
          },
          {
            "Item": "Motor local integrado",
            "O que o projeto diz": "Servidor llama.cpp em 127.0.0.1; modelos GGUF do cache do Hugging Face"
          },
          {
            "Item": "Servidores locais",
            "O que o projeto diz": "Ollama, LM Studio, vLLM e llama.cpp detectados em portas de loopback comuns"
          },
          {
            "Item": "GPUs alugadas",
            "O que o projeto diz": "Runpod, Vast.ai, Lambda e outras pelo comando /llmhost"
          },
          {
            "Item": "Conta",
            "O que o projeto diz": "Sem conta do Mercury; você faz login em cada provedor por conta própria"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Para onde vai o seu código depende do modelo escolhido: com um provedor na nuvem, o que o agente envia ao modelo vai para esse provedor sob seus termos; com um modelo local, fica na sua máquina.** A documentação descreve o caminho local, um servidor preso a 127.0.0.1, e o que um modelo local recebe."
        ],
        "items": [
          "O README diz que os endereços de instalação contam as solicitações de script por origem e dia UTC sem guardar endereço IP, user-agent nem cookie; ele não diz se o próprio app envia dados de uso, e a PromptQuorum não encontrou uma política de privacidade separada.",
          "Com um servidor de modelos remoto ou computação alugada que você conecta pelo comando /llmhost, as solicitações vão para o endereço informado; se ele pertencer a outra pessoa, valem os termos dela.",
          "A ferramenta de busca na web pode usar a busca nativa do provedor, chaves do Brave ou Tavily, APIs públicas, SearXNG ou DuckDuckGo, então as consultas podem sair da sua máquina; o guia de início avisa que arquivos lidos pelo agente podem conter instruções para o modelo.",
          "Os modos de permissão vão de perguntar antes de cada edição a Sovereign, que roda sem avisos de permissão; o guia de início lembra de conferir as edições e os comandos do agente.",
          "O repositório aceita issues, mas não pull requests, e só a versão mais recente tem suporte, segundo seus arquivos de contribuição e segurança.",
          "O projeto não cita empresa, endereço nem lei aplicável; a linha de copyright diz “Waleed Al Qusous, trading as Mercury CLI”. O código é aberto, então o fluxo de dados pode ser verificado no código-fonte, mas a PromptQuorum não o inspecionou nem o tráfego de rede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury CLI e as alternativas",
        "content": [
          "Estes agentes de programação para o terminal também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Mercury CLI",
            "Escolha quando": "Você quer um agente de terminal de código aberto com motor local integrado e 85 provedores",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Escolha quando": "Você quer um agente de programação de código aberto focado no terminal com mais de 75 provedores de modelos",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Aider](/pt/power-local-llm/aider-review)",
            "Escolha quando": "Você quer uma ferramenta de programação de código aberto para o terminal que funcione com modelos locais e na nuvem",
            "Preço": "Grátis; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Mercury CLI é grátis?",
            "a": "Sim, segundo o site: é de código aberto sob Apache-2.0 e não tem assinatura. Você paga o provedor de modelos escolhido, ou nada se o modelo rodar na sua própria máquina."
          },
          {
            "q": "O Mercury CLI funciona com o Ollama?",
            "a": "Sim, segundo a documentação: ele procura servidores Ollama, LM Studio, vLLM e llama.cpp nas portas de loopback habituais, e o /localsetup pode conectar a um servidor em execução ou configurar o Ollama. Você pode mudar onde ele procura ou desligar a busca com uma variável de ambiente."
          },
          {
            "q": "É seguro executar o Mercury CLI no meu código?",
            "a": "Ele executa comandos de shell e edita arquivos em seu nome, e sua documentação descreve modos de permissão que vão de perguntar antes de cada edição a um modo Sovereign sem avisos. Se isso é aceitável para o seu código depende dos seus próprios requisitos de segurança; isto não é aconselhamento de segurança."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Mercury CLI combina com desenvolvedores que querem um agente de programação de código aberto para o terminal que possa usar um provedor na nuvem ou um modelo na própria máquina, e que se sentem à vontade em depender de um projeto jovem de um único desenvolvedor.",
          "As ressalvas: o repositório foi criado em 4 de setembro de 2026 e tem um único autor, o projeto não aceita pull requests, não cita empresa nem política de privacidade, só a versão mais recente tem suporte, um provedor na nuvem vê o que o agente envia, o modo Sovereign roda sem avisos e ele não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Mercury CLI](https://mercury-cli.ai) — descrição do produto, linhas de instalação e perguntas frequentes.",
          "[Repositório do GitHub e README](https://github.com/Whq02/MercuryCLI) — licença, recursos, notas de instalação e política de marcas.",
          "[Documentação de modelos locais](https://mercury-cli.ai/docs/local-models/) — motor integrado e suporte a Ollama, LM Studio e vLLM.",
          "[Documentação de provedores e login](https://mercury-cli.ai/docs/providers-and-sign-in/) — 85 provedores e formas de login.",
          "[Documentação de modos de permissão](https://mercury-cli.ai/docs/permission-modes/) — o que o agente pode fazer sem perguntar.",
          "[Versões do GitHub](https://github.com/Whq02/MercuryCLI/releases) — versão v1.1.10 e sua data de publicação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review) — outro agente de programação de código aberto para o terminal.",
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
    "heroImage": "/images/mercury-cli-review-hero-ar.webp",
    "title": "مراجعة Mercury CLI: وكيل برمجة مفتوح المصدر للطرفية يدعم 85 مزوّد نماذج ومحركًا محليًا مدمجًا",
    "seoTitle": "مراجعة Mercury CLI: وكيل برمجة مفتوح المصدر للطرفية",
    "intro": "Mercury CLI وكيل برمجة مفتوح المصدر للطرفية يقرأ الملفات ويعدّلها وينفّذ أوامر shell ويتتبع الاختبارات في مصحّح الأخطاء، بنموذج تختاره. بحسب موقعه يعمل مع 85 مزوّدًا عبر تسجيل دخولك أو مفتاحك، أو مع نماذج على جهازك عبر محرك llama.cpp مدمج وOllama وLM Studio وvLLM. مرخّص بـ Apache-2.0 ومجاني، والتكلفة يحددها مزوّد النماذج الذي تختاره. تغطي هذه المراجعة الترخيص ومسار النماذج المحلية وأوضاع الأذونات والحدود.",
    "metaDescription": "Mercury CLI وكيل برمجة مجاني بترخيص Apache-2.0 للطرفية: 85 مزوّد نماذج أو نماذج محلية عبر محرك llama.cpp مدمج وOllama وLM Studio. تم فحص التثبيت والأذونات والحدود.",
    "twitterDescription": "مراجعة Mercury CLI: وكيل برمجة مجاني ومفتوح المصدر للطرفية على macOS وLinux وWindows مع مزوّدين سحابيين أو نماذج محلية. المصادر مفحوصة دون تجربة عملية.",
    "audience": "مطورون يريدون وكيل برمجة في الطرفية يوجّهونه إلى مزوّد سحابي أو نموذج محلي، ويحتاجون أولًا إلى حقائق الترخيص والتثبيت والأذونات وتدفق البيانات.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury cli review",
    "targetKeywords": [
      "مراجعة mercury cli",
      "mercury cli وكيل برمجة للطرفية",
      "وكيل برمجة مفتوح المصدر للطرفية نماذج محلية",
      "mercury cli ollama",
      "mercury-tech-cli"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury CLI وكيل برمجة مجاني ومفتوح المصدر (Apache-2.0) للطرفية (macOS وLinux وWindows) يعدّل الملفات وينفّذ الأوامر ويصحّح الاختبارات بنموذج تختاره: أحد 85 مزوّدًا عبر تسجيل دخولك أو مفتاحك، أو نموذج على جهازك عبر محرك llama.cpp مدمج أو خادم مثل Ollama.** بحسب موقعه لا تحتاج إلى حساب Mercury، ويطوّر المشروع مؤلف واحد هو Waleed Al Qusous أُنشئ مستودعه في 4 سبتمبر 2026. هو أداة هجينة: مع مزوّد سحابي يذهب ما يرسله الوكيل إلى النموذج إلى ذلك المزوّد، ومع نموذج محلي يبقى على جهازك. تستند هذه المراجعة إلى الموقع والمستودع ووثائقه لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن تشغيل Mercury CLI مع نموذج محلي؟",
        "answer": "نعم، بحسب وثائقه. لدى Mercury محرك محلي خاص به هو خادم llama.cpp يثبّته ويشغّله ويخدم عبر 127.0.0.1 فقط، ويعمل أيضًا مع خوادم النماذج التي تشغّلها بالفعل مثل Ollama وLM Studio وvLLM وllama.cpp. وبحسب الوثائق يسأل قبل تنزيل المحرك وملف النموذج.",
        "bullets": [
          "مفتوح المصدر بترخيص Apache-2.0 ومجاني؛ تدفع فقط لمزوّد النماذج الذي تختاره، ولا شيء مع نموذج محلي.",
          "يعمل على macOS وLinux وWindows (x64 وarm64) ويُثبَّت عبر curl أو PowerShell أو npm أو bun أو Homebrew أو mise.",
          "آخر إصدار تمت قراءته: v1.1.10، نُشر في 17 ديسمبر 2026."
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
        "label": "الحصول على Mercury CLI",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-mercury-cli"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "models-providers-and-local-engine"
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
            "text": "Mercury CLI وكيل برمجة مجاني ومفتوح المصدر للطرفية، يعمل مع مزوّدي نماذج سحابيين أو مع نماذج محلية على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل mercury في مجلد مشروع، وتسجّل الدخول إلى مزوّد أو تختار نموذجًا محليًا، ثم تصف المهمة. يقرأ الوكيل الملفات ويعدّلها وينفّذ الأوامر ويمكنه تتبع الاختبارات الفاشلة في مصحّح الأخطاء؛ ويحدد وضع الأذونات ما يجوز له فعله دون سؤال."
          }
        ],
        "items": [
          "وكيل طرفية مفتوح المصدر بترخيص Apache-2.0 لأنظمة macOS وLinux وWindows؛ مجاني، دون حساب Mercury، مطوّر واحد، المستودع أُنشئ في سبتمبر 2026.",
          "نماذج من 85 مزوّدًا عبر تسجيلات دخولك أو مفاتيحك، إضافة إلى نماذج محلية عبر محرك llama.cpp مدمج أو Ollama أو LM Studio أو vLLM أو خادم تربطه.",
          "من الميزات التي يذكرها المشروع: مصحّح أخطاء وخوادم لغة وبحث وتحرير بنيوي وجلسات متوازية في worktrees لـ git وذاكرة وجدولة وإملاء صوتي ودعم MCP.",
          "ينفّذ الأوامر باسمك: تتراوح أوضاع الأذونات بين السؤال قبل كل تعديل ووضع Sovereign دون مطالبات، وتنصحك الوثائق بمراجعة تعديلاته وأوامره."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Mercury CLI",
        "content": [
          "**ثبّت Mercury CLI بأمر واحد ثم شغّل mercury في مجلد مشروع.** يذكر الموقع سكربت curl لأنظمة macOS وLinux، وسكربت PowerShell لنظام Windows، إضافة إلى npm (حزمة mercury-tech-cli) وbun وHomebrew وmise. وبحسب README تحمل أرشيفات الإصدار Node وripgrep الخاصين بها، فلا يلزم بشكل منفصل سوى git."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[mercury-cli.ai](https://mercury-cli.ai)"
          },
          {
            "البند": "دليل التثبيت",
            "الرابط": "[دليل التثبيت](https://mercury-cli.ai/docs/install-and-update/)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://mercury-cli.ai/docs/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/Whq02/MercuryCLI)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/Whq02/MercuryCLI/releases)"
          }
        ],
        "note": "المستودع مرخّص بموجب Apache License 2.0 وحزم SDK بالترخيص نفسه؛ أما اسم Mercury وشعاراته فتخضع لسياسة علامات تجارية منفصلة. يقول الموقع إن Mercury مجاني وبلا اشتراك."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Mercury CLI"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Mercury CLI": "v1.1.10"
          },
          {
            "البند": "تاريخ النشر",
            "Mercury CLI": "17 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "Mercury CLI": "آخر إصدار 17 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Mercury CLI": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "Mercury CLI": "macOS وLinux وWindows (x64 وarm64)"
          },
          {
            "البند": "السعر",
            "Mercury CLI": "مجاني (تدفع لمزوّد النماذج)"
          },
          {
            "البند": "المطوّر",
            "Mercury CLI": "Waleed Al Qusous"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mercury-cli",
        "title": "ماذا يفعل Mercury CLI",
        "content": [
          "**Mercury CLI وكيل طرفية يقرأ الملفات في مستودع git الخاص بك ويعدّلها وينفّذ أوامر shell ويتحقق من النتائج.** بحسب موقعه وREADME يمكنه وضع نقاط توقف وقراءة القيم في مصحّح الأخطاء، والبحث عن الشيفرة وإعادة كتابتها حسب البنية النحوية، واستخدام خوادم اللغة للتعريفات والأنواع، وتشغيل عدة وكلاء معًا في worktrees منفصلة لـ git، والاحتفاظ بقواعد مثبّتة وذاكرة للمشروع، وإيقاظ جلسة وفق جدول.",
          "ويذكر أيضًا بحثًا في الويب دون مفتاح، وإملاء Whisper على الجهاز، والتحكم في الحاسوب، ودعم MCP، وSDK بلغتي TypeScript وPython، وجسورًا لمحررات مثل VS Code."
        ]
      },
      "details": {
        "id": "models-providers-and-local-engine",
        "title": "النماذج والمزوّدون والمحرك المحلي",
        "content": [
          "**Mercury CLI أداة هجينة: يحتفظ بعدد كبير من تسجيلات دخول المزوّدين معًا ويمكنه أيضًا تشغيل نماذج على جهازك.** المحرك المحلي خادم llama.cpp يشغّله Mercury على 127.0.0.1 فقط، بوحدة GPU إن وجدها llama.cpp وإلا بالمعالج؛ ونماذجه ملفات GGUF محفوظة في ذاكرة Hugging Face المؤقتة لديك، ويسأل قبل أي تنزيل.",
          "لم تثبّت PromptQuorum تطبيق Mercury CLI ولم تشغّل أي نموذج به."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "المزوّدون السحابيون",
            "ما يقوله المشروع": "85 مزوّدًا بتسجيل دخولك أو مفتاحك (OpenAI وAnthropic وGoogle وDeepSeek وغيرها)"
          },
          {
            "البند": "المحرك المحلي المدمج",
            "ما يقوله المشروع": "خادم llama.cpp على 127.0.0.1؛ نماذج GGUF من ذاكرة Hugging Face المؤقتة"
          },
          {
            "البند": "الخوادم المحلية",
            "ما يقوله المشروع": "يكتشف Ollama وLM Studio وvLLM وllama.cpp على منافذ loopback الشائعة"
          },
          {
            "البند": "وحدات GPU مستأجرة",
            "ما يقوله المشروع": "Runpod وVast.ai وLambda وغيرها عبر الأمر /llmhost"
          },
          {
            "البند": "الحساب",
            "ما يقوله المشروع": "لا حساب Mercury؛ تسجّل الدخول إلى كل مزوّد بنفسك"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**وجهة شيفرتك تعتمد على النموذج الذي تختاره: مع مزوّد سحابي يذهب ما يرسله الوكيل إلى النموذج إلى ذلك المزوّد بموجب شروطه؛ ومع نموذج محلي يبقى على جهازك.** تصف الوثائق المسار المحلي، أي خادمًا مرتبطًا بـ 127.0.0.1، وما يُرسَل إلى النموذج المحلي."
        ],
        "items": [
          "يقول README إن عناوين التثبيت تحصي طلبات السكربت حسب المصدر ويوم UTC دون الاحتفاظ بعنوان IP أو سلسلة user-agent أو ملف تعريف ارتباط؛ ولا يذكر إن كان التطبيق نفسه يرسل بيانات استخدام، ولم تجد PromptQuorum سياسة خصوصية منفصلة.",
          "مع خادم نماذج بعيد أو حوسبة مستأجرة تربطها عبر الأمر /llmhost، تذهب الطلبات إلى العنوان الذي تعطيه؛ وإن كان يخص شخصًا آخر فتسري شروطه.",
          "قد تستخدم أداة البحث في الويب البحث الأصلي للمزوّد أو مفاتيح Brave أو Tavily أو واجهات برمجة عامة أو SearXNG أو DuckDuckGo، فقد تغادر استعلامات البحث جهازك؛ وينبّه دليل البدء إلى أن الملفات التي يقرؤها الوكيل قد تحمل تعليمات موجهة للنموذج.",
          "تتراوح أوضاع الأذونات بين السؤال قبل كل تعديل ووضع Sovereign الذي يعمل دون مطالبات أذونات؛ ويذكّرك دليل البدء بمراجعة تعديلات الوكيل وأوامره.",
          "يقبل المستودع تقارير المشكلات لكنه لا يقبل طلبات الدمج، ولا يُدعَم إلا أحدث إصدار، بحسب ملفي المساهمة والأمان.",
          "لا يذكر المشروع شركة ولا عنوانًا ولا قانونًا واجب التطبيق؛ وسطر حقوق النشر نصه «Waleed Al Qusous, trading as Mercury CLI». الشيفرة مفتوحة فيمكن التحقق من تدفق البيانات في المصدر، لكن PromptQuorum لم تفحص المصدر ولا حركة الشبكة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury CLI مقابل البدائل",
        "content": [
          "هذه الوكلاء البرمجيون للطرفية موجودون أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Mercury CLI",
            "اختَرها عندما": "تريد وكيل طرفية مفتوح المصدر بمحرك محلي مدمج و85 مزوّدًا",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "اختَرها عندما": "تريد وكيل برمجة مفتوح المصدر يركّز على الطرفية ويدعم أكثر من 75 مزوّد نماذج",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Aider](/ar/power-local-llm/aider-review)",
            "اختَرها عندما": "تريد أداة برمجة مفتوحة المصدر للطرفية تعمل مع النماذج المحلية والسحابية",
            "السعر": "مجاني؛ Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Mercury CLI مجاني؟",
            "a": "نعم، بحسب الموقع: هو مفتوح المصدر بترخيص Apache-2.0 وبلا اشتراك. تدفع لمزوّد النماذج الذي تختاره، أو لا تدفع شيئًا إذا كان النموذج يعمل على جهازك."
          },
          {
            "q": "هل يعمل Mercury CLI مع Ollama؟",
            "a": "نعم، بحسب الوثائق: يبحث عن خوادم Ollama وLM Studio وvLLM وllama.cpp على منافذ loopback المعتادة، ويمكن للأمر /localsetup الاتصال بخادم يعمل أو إعداد Ollama. يمكنك تغيير مكان البحث أو إيقافه بمتغير بيئة."
          },
          {
            "q": "هل تشغيل Mercury CLI على شيفرتي آمن؟",
            "a": "ينفّذ أوامر shell ويعدّل الملفات باسمك، وتصف وثائقه أوضاع أذونات تتراوح بين السؤال قبل كل تعديل ووضع Sovereign دون مطالبات. وكون ذلك مقبولًا لشيفرتك يعتمد على متطلبات الأمان لديك؛ وهذا ليس استشارة أمنية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Mercury CLI المطورين الذين يريدون وكيل برمجة مفتوح المصدر للطرفية يستخدم مزوّدًا سحابيًا أو نموذجًا على جهازهم، ولا يمانعون الاعتماد على مشروع حديث من مطوّر واحد.",
          "التحفظات: المستودع أُنشئ في 4 سبتمبر 2026 وله مؤلف واحد، والمشروع لا يقبل طلبات الدمج، ولا يذكر شركة ولا سياسة خصوصية، ولا يُدعَم إلا أحدث إصدار، والمزوّد السحابي يرى ما يرسله الوكيل، ووضع Sovereign يعمل دون مطالبات، ولم يُجرَّب عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Mercury CLI](https://mercury-cli.ai) — وصف المنتج وأسطر التثبيت والأسئلة الشائعة.",
          "[مستودع GitHub وREADME](https://github.com/Whq02/MercuryCLI) — الترخيص والميزات وملاحظات التثبيت وسياسة العلامات التجارية.",
          "[وثائق النماذج المحلية](https://mercury-cli.ai/docs/local-models/) — المحرك المدمج ودعم Ollama وLM Studio وvLLM.",
          "[وثائق المزوّدين وتسجيل الدخول](https://mercury-cli.ai/docs/providers-and-sign-in/) — 85 مزوّدًا وطرق تسجيل الدخول.",
          "[وثائق أوضاع الأذونات](https://mercury-cli.ai/docs/permission-modes/) — ما يجوز للوكيل فعله دون سؤال.",
          "[إصدارات GitHub](https://github.com/Whq02/MercuryCLI/releases) — الإصدار v1.1.10 وتاريخ نشره."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة آخر مفتوح المصدر للطرفية.",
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
    "heroImage": "/images/mercury-cli-review-hero-ko.webp",
    "title": "Mercury CLI 리뷰: 85개 모델 제공업체와 내장 로컬 엔진을 갖춘 오픈소스 터미널 코딩 에이전트",
    "seoTitle": "Mercury CLI 리뷰: 오픈소스 터미널 코딩 에이전트",
    "intro": "Mercury CLI는 사용자가 고른 모델로 파일을 읽고 수정하고, 셸 명령을 실행하며, 디버거에서 테스트를 단계별로 확인하는 오픈소스 터미널 코딩 에이전트입니다. 웹사이트에 따르면 사용자의 로그인이나 키로 85개 제공업체와 연결하거나, 내장 llama.cpp 엔진, Ollama, LM Studio, vLLM으로 내 컴퓨터의 모델을 사용할 수 있습니다. Apache-2.0 라이선스이며 무료이고, 비용은 선택한 모델 제공업체가 정합니다. 이 리뷰는 라이선스, 로컬 모델 사용 방법, 권한 모드, 한계를 다룹니다.",
    "metaDescription": "Mercury CLI는 무료 Apache-2.0 터미널 코딩 에이전트입니다. 85개 모델 제공업체 또는 내장 llama.cpp 엔진, Ollama, LM Studio의 로컬 모델을 지원합니다. 설치, 권한, 한계를 확인했습니다.",
    "twitterDescription": "Mercury CLI 리뷰: macOS, Linux, Windows용 무료 오픈소스 터미널 코딩 에이전트로, 클라우드 제공업체와 로컬 모델을 모두 쓸 수 있습니다. 출처 확인 완료, 직접 테스트하지 않았습니다.",
    "audience": "터미널 코딩 에이전트를 클라우드 제공업체나 로컬 모델에 연결하려는 개발자로, 먼저 라이선스, 설치, 권한, 데이터 흐름에 관한 사실을 알아야 하는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury cli review",
    "targetKeywords": [
      "mercury cli 리뷰",
      "mercury cli 터미널 코딩 에이전트",
      "오픈소스 터미널 코딩 에이전트 로컬 모델",
      "mercury cli ollama",
      "mercury-tech-cli"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury CLI는 macOS, Linux, Windows 터미널에서 쓰는 무료 Apache-2.0 오픈소스 코딩 에이전트로, 사용자가 고른 모델(사용자의 로그인이나 키로 쓰는 85개 제공업체 중 하나, 또는 내장 llama.cpp 엔진이나 Ollama 같은 서버를 통한 내 컴퓨터의 모델)로 파일을 수정하고 명령을 실행하며 테스트를 디버깅합니다.** 웹사이트에 따르면 Mercury 계정은 필요 없고, 프로젝트는 작성자 한 명인 Waleed Al Qusous가 개발하며 저장소는 2026년 9월 4일에 만들어졌습니다. 하이브리드 도구여서, 클라우드 제공업체를 쓰면 에이전트가 모델에 보내는 내용이 그 제공업체로 가고, 로컬 모델을 쓰면 내 컴퓨터에 머뭅니다. 이 리뷰는 웹사이트, 저장소, 문서에 근거하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Mercury CLI는 로컬 모델로 실행할 수 있나요?",
        "answer": "네, 문서에 따르면 그렇습니다. Mercury에는 자체 로컬 엔진이 있는데, 설치하고 시작하며 127.0.0.1에서만 제공하는 llama.cpp 서버입니다. 이미 실행 중인 Ollama, LM Studio, vLLM, llama.cpp 같은 모델 서버와도 함께 작동합니다. 문서에 따르면 엔진을 가져오거나 모델 파일을 내려받기 전에 먼저 묻습니다.",
        "bullets": [
          "Apache-2.0 오픈소스이며 무료입니다. 선택한 모델 제공업체에만 비용을 내고, 로컬 모델은 무료입니다.",
          "macOS, Linux, Windows(x64와 arm64)에서 실행되며 curl, PowerShell, npm, bun, Homebrew, mise로 설치합니다.",
          "확인한 최신 릴리스: v1.1.10, 2026년 12월 17일 공개."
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
        "label": "Mercury CLI 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-mercury-cli"
      },
      {
        "label": "에디션과 AI",
        "anchor": "models-providers-and-local-engine"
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
            "text": "Mercury CLI는 클라우드 모델 제공업체나 내 컴퓨터의 로컬 모델과 함께 쓰는 무료 오픈소스 터미널 코딩 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "프로젝트 폴더에서 mercury를 실행하고, 제공업체에 로그인하거나 로컬 모델을 고른 뒤 작업을 설명합니다. 에이전트는 파일을 읽고 수정하고, 명령을 실행하며, 실패하는 테스트를 디버거에서 단계별로 확인할 수 있습니다. 묻지 않고 할 수 있는 일은 권한 모드가 정합니다."
          }
        ],
        "items": [
          "macOS, Linux, Windows용 Apache-2.0 오픈소스 터미널 에이전트로, 무료이고 Mercury 계정이 필요 없으며 개발자는 한 명이고 저장소는 2026년 9월에 만들어졌습니다.",
          "사용자의 로그인이나 키로 85개 제공업체의 모델을 쓰고, 내장 llama.cpp 엔진, Ollama, LM Studio, vLLM 또는 연결한 서버로 로컬 모델도 씁니다.",
          "프로젝트가 밝힌 기능에는 디버거, 언어 서버, 구조 기반 검색과 편집, git 워크트리의 병렬 세션, 메모리, 예약 실행, 음성 받아쓰기, MCP 지원이 있습니다.",
          "사용자 권한으로 명령을 실행합니다. 권한 모드는 편집마다 묻는 방식부터 묻지 않는 Sovereign 모드까지 있으며, 문서는 편집과 명령을 확인하라고 안내합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Mercury CLI 받기",
        "content": [
          "**명령어 하나로 Mercury CLI를 설치한 뒤 프로젝트 폴더에서 mercury를 실행하세요.** 웹사이트에는 macOS와 Linux용 curl 스크립트, Windows용 PowerShell 스크립트, npm(mercury-tech-cli 패키지), bun, Homebrew, mise가 안내되어 있습니다. README에 따르면 릴리스 아카이브에 Node와 ripgrep이 포함되어 있어 따로 필요한 것은 git뿐입니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[mercury-cli.ai](https://mercury-cli.ai)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[설치 가이드](https://mercury-cli.ai/docs/install-and-update/)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://mercury-cli.ai/docs/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/Whq02/MercuryCLI)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/Whq02/MercuryCLI/releases)"
          }
        ],
        "note": "저장소는 Apache License 2.0으로 라이선스되며 SDK도 같은 라이선스입니다. Mercury 이름과 로고는 별도의 상표 정책이 적용됩니다. 웹사이트는 Mercury가 무료이며 구독이 없다고 밝힙니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Mercury CLI"
        ],
        "rows": [
          {
            "항목": "버전",
            "Mercury CLI": "v1.1.10"
          },
          {
            "항목": "공개일",
            "Mercury CLI": "2026년 12월 17일"
          },
          {
            "항목": "최근 업데이트",
            "Mercury CLI": "최신 릴리스 2026년 12월 17일"
          },
          {
            "항목": "라이선스",
            "Mercury CLI": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Mercury CLI": "macOS, Linux, Windows(x64, arm64)"
          },
          {
            "항목": "가격",
            "Mercury CLI": "무료(모델 제공업체 비용은 별도)"
          },
          {
            "항목": "개발자",
            "Mercury CLI": "Waleed Al Qusous"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-mercury-cli",
        "title": "Mercury CLI가 하는 일",
        "content": [
          "**Mercury CLI는 git 저장소의 파일을 읽고 수정하고, 셸 명령을 실행하며, 결과를 확인하는 터미널 에이전트입니다.** 웹사이트와 README에 따르면 디버거에서 중단점을 설정해 값을 읽고, 구문으로 코드를 검색해 고쳐 쓰고, 언어 서버로 정의와 타입을 확인하고, 별도의 git 워크트리에서 여러 에이전트를 동시에 실행하며, 고정한 규칙과 프로젝트 메모리를 유지하고, 일정에 따라 세션을 깨울 수 있습니다.",
          "그 밖에 키가 필요 없는 웹 검색, 기기 내 Whisper 받아쓰기, 컴퓨터 제어, MCP 지원, TypeScript와 Python SDK, VS Code 같은 편집기 연동이 안내되어 있습니다."
        ]
      },
      "details": {
        "id": "models-providers-and-local-engine",
        "title": "모델, 제공업체, 로컬 엔진",
        "content": [
          "**Mercury CLI는 하이브리드 도구로, 여러 제공업체 로그인을 동시에 유지하면서 내 컴퓨터에서 모델을 실행할 수도 있습니다.** 로컬 엔진은 Mercury가 127.0.0.1에서만 시작하는 llama.cpp 서버로, llama.cpp가 GPU를 찾으면 GPU를, 아니면 CPU를 사용합니다. 모델은 Hugging Face 캐시에 저장되는 GGUF 파일이며 내려받기 전에 먼저 묻습니다.",
          "PromptQuorum은 Mercury CLI를 설치하지 않았고 그것으로 모델을 실행하지도 않았습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "클라우드 제공업체",
            "프로젝트의 설명": "사용자의 로그인이나 키로 85개 제공업체(OpenAI, Anthropic, Google, DeepSeek 등)"
          },
          {
            "항목": "내장 로컬 엔진",
            "프로젝트의 설명": "127.0.0.1의 llama.cpp 서버, Hugging Face 캐시의 GGUF 모델"
          },
          {
            "항목": "로컬 서버",
            "프로젝트의 설명": "일반적인 루프백 포트에서 Ollama, LM Studio, vLLM, llama.cpp 탐지"
          },
          {
            "항목": "임대 GPU",
            "프로젝트의 설명": "/llmhost 명령으로 Runpod, Vast.ai, Lambda 등"
          },
          {
            "항목": "계정",
            "프로젝트의 설명": "Mercury 계정은 필요 없으며 각 제공업체에는 직접 로그인"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**코드가 어디로 가는지는 고른 모델에 따라 다릅니다. 클라우드 제공업체에서는 에이전트가 모델에 보내는 내용이 그 제공업체의 약관에 따라 제공업체로 가고, 로컬 모델에서는 내 컴퓨터에 머뭅니다.** 문서는 127.0.0.1에 묶인 서버라는 로컬 경로와, 로컬 모델에 전달되는 내용을 설명합니다."
        ],
        "items": [
          "README에 따르면 설치 주소는 스크립트 요청을 출처와 UTC 날짜별로 세기만 하고 IP 주소, User-Agent, 쿠키는 보관하지 않습니다. 앱 자체가 사용 데이터를 보내는지는 적혀 있지 않으며, PromptQuorum은 별도의 개인정보처리방침을 찾지 못했습니다.",
          "/llmhost 명령으로 연결하는 원격 모델 서버나 임대 컴퓨팅에서는 요청이 지정한 주소로 가며, 그 주소가 타인의 것이라면 그쪽 약관이 적용됩니다.",
          "웹 검색 도구는 제공업체 기본 검색, Brave나 Tavily 키, 공개 API, SearXNG, DuckDuckGo를 쓸 수 있어 검색어가 내 컴퓨터 밖으로 나갈 수 있습니다. 빠른 시작은 에이전트가 읽는 파일에 모델을 향한 지시가 들어 있을 수 있다고 경고합니다.",
          "권한 모드는 편집마다 묻는 방식부터 권한 확인 없이 실행하는 Sovereign까지 있으며, 빠른 시작은 에이전트의 편집과 명령을 확인하라고 상기시킵니다.",
          "기여 및 보안 문서에 따르면 저장소는 이슈는 받지만 풀 리퀘스트는 받지 않으며, 최신 릴리스만 지원합니다.",
          "프로젝트는 회사, 주소, 준거법을 밝히지 않으며 저작권 표기는 “Waleed Al Qusous, trading as Mercury CLI”입니다. 코드가 공개되어 있어 데이터 흐름은 소스에서 확인할 수 있지만, PromptQuorum은 소스도 네트워크 트래픽도 검사하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury CLI와 대안 비교",
        "content": [
          "다음 터미널 코딩 에이전트도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Mercury CLI",
            "이럴 때 선택": "내장 로컬 엔진과 85개 제공업체를 갖춘 오픈소스 터미널 에이전트를 원할 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "이럴 때 선택": "75개 이상의 모델 제공업체를 지원하는 터미널 중심 오픈소스 코딩 에이전트를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Aider](/ko/power-local-llm/aider-review)",
            "이럴 때 선택": "로컬 모델과 클라우드 모델을 모두 쓰는 오픈소스 터미널 코딩 도구를 원할 때",
            "가격": "무료, Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Mercury CLI는 무료인가요?",
            "a": "네, 웹사이트에 따르면 Apache-2.0 오픈소스이며 구독이 없습니다. 선택한 모델 제공업체에만 비용을 내며, 모델이 내 컴퓨터에서 실행되면 비용이 없습니다."
          },
          {
            "q": "Mercury CLI는 Ollama와 함께 쓸 수 있나요?",
            "a": "네, 문서에 따르면 일반적인 루프백 포트에서 Ollama, LM Studio, vLLM, llama.cpp 서버를 찾고, /localsetup으로 실행 중인 서버에 연결하거나 Ollama를 설정할 수 있습니다. 찾는 위치는 환경 변수로 바꾸거나 검색을 끌 수 있습니다."
          },
          {
            "q": "내 코드에서 Mercury CLI를 실행해도 안전한가요?",
            "a": "사용자 권한으로 셸 명령을 실행하고 파일을 수정하며, 문서는 편집마다 묻는 방식부터 묻지 않는 Sovereign 모드까지의 권한 모드를 설명합니다. 그것이 내 코드에 허용되는지는 사용자 본인의 보안 요구 사항에 달려 있으며, 이는 보안 자문이 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Mercury CLI는 클라우드 제공업체든 내 컴퓨터의 모델이든 쓸 수 있는 오픈소스 터미널 코딩 에이전트를 원하며, 한 명의 개발자가 만든 새 프로젝트에 의존해도 괜찮은 개발자에게 어울립니다.",
          "유의할 점: 저장소는 2026년 9월 4일에 만들어졌고 작성자가 한 명이며, 풀 리퀘스트를 받지 않고, 회사나 개인정보처리방침이 명시되지 않고, 최신 릴리스만 지원하며, 클라우드 제공업체는 에이전트가 보내는 내용을 볼 수 있고, Sovereign 모드는 묻지 않고 실행되며, 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Mercury CLI 웹사이트](https://mercury-cli.ai) — 제품 설명, 설치 명령, FAQ.",
          "[GitHub 저장소와 README](https://github.com/Whq02/MercuryCLI) — 라이선스, 기능, 설치 참고, 상표 정책.",
          "[로컬 모델 문서](https://mercury-cli.ai/docs/local-models/) — 내장 엔진과 Ollama, LM Studio, vLLM 지원.",
          "[제공업체 및 로그인 문서](https://mercury-cli.ai/docs/providers-and-sign-in/) — 85개 제공업체와 로그인 방식.",
          "[권한 모드 문서](https://mercury-cli.ai/docs/permission-modes/) — 에이전트가 묻지 않고 할 수 있는 일.",
          "[GitHub 릴리스](https://github.com/Whq02/MercuryCLI/releases) — 버전 v1.1.10과 공개일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 또 다른 오픈소스 터미널 코딩 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
