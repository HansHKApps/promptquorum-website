// Local by Base Compute Review: desktop app with a manager and AI agents running open models on your own Mac, Windows or Linux computer
// Slug: local-by-base-compute-review
// Facts read 2026-12-22 from basecompute.co/local (+ privacy statement, terms, contact) and github.com/basecompute/local-releases (README, release 0.2.1). Not hands-on tested, no network capture.
// Name "Local" is ambiguous: matched to the Base Compute app; owner to confirm. Stale-project warning is OFF (version 0.2.1 on 2026-12-17). HQ flag AU (contact page address).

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
    "heroImage": "/images/local-by-base-compute-review-hero-en.webp",
    "title": "Local by Base Compute Review: A Team of AI Agents Running Open Models on Your Computer",
    "seoTitle": "Local by Base Compute Review: Local AI Agents",
    "intro": "Local is a desktop app from Base Compute that gives you a manager and a team of AI agents for mail, calendar, research, slides and meetings. It runs open models on your own Mac, Windows or Linux computer. This review covers models, privacy limits, platforms and licensing.",
    "metaDescription": "Local by Base Compute runs a manager and AI agents with open models on your Mac, Windows or Linux computer. Web search and cloud models are optional. Platforms and privacy checked.",
    "twitterDescription": "Local by Base Compute review: AI agents for mail, calendar and research that run open models on your own computer. Sources checked, not hands-on tested.",
    "audience": "People who want AI agents for mail, calendar, research and meetings that run on their own computer, and who want to know which parts stay local, which features are Mac-only and what the app costs.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "local by base compute review",
    "targetKeywords": [
      "local by base compute review",
      "base compute local app",
      "local ai agents mac",
      "superfluid base compute",
      "local ai agents windows linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local by Base Compute is a desktop app with a manager and a team of AI agents that, according to the vendor, run open models on your own computer.** It runs on Mac, Windows and Linux, and the app itself is closed source. This review is based on the vendor's website and GitHub release notes, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Local by Base Compute run its AI models on my computer?",
        "answer": "According to the vendor, yes: it installs an inference server called Superfluid and picks a model that fits your memory. Web search goes through a third party and cloud models are optional, so some requests can leave the computer.",
        "bullets": [
          "No price is listed on the pages read; the vendor says there is no account and no per-token fee.",
          "Mac needs Apple silicon and macOS 14 or later; Windows x64 and Linux are supported from version 0.2.1.",
          "Latest version read: 0.2.1, released on 17 December 2026."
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
        "label": "Get Local by Base Compute",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-local-by-base-compute"
      },
      {
        "label": "AI and Limits",
        "anchor": "ai-and-limits"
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
            "text": "Local by Base Compute is a desktop app with a manager and a team of AI agents that run open models on your own computer, with web search and cloud models as optional extras."
          },
          {
            "type": "plain-terms",
            "text": "You chat with a manager, which hands bigger jobs to agents for mail, calendar, research, slides, meetings and code. Each agent asks before it acts, and the memory is stored on your computer."
          }
        ],
        "items": [
          "Cost: no price is listed on the pages read; the vendor says no account and no per-token fees.",
          "Models: open models served by Superfluid on your computer; optional cloud models with your own OpenAI, Anthropic or OpenRouter key.",
          "Platforms: Mac (Apple silicon), Windows x64 and Linux; some connectors are Mac-only.",
          "Closed source app; the inference server Superfluid and the engine baseRT are Apache-2.0.",
          "Latest version read: 0.2.1, released on 17 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Local by Base Compute",
        "content": [
          "**Download Local from the vendor website; the GitHub releases page lists the Mac disk image, the Windows installer and Linux AppImage and .deb packages.** The Windows installer is not code-signed yet, so Windows SmartScreen asks before it runs."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[basecompute.co/local](https://www.basecompute.co/local)"
          },
          {
            "Item": "Download",
            "Link": "[Local download](https://downloads.basecompute.co/local/latest)"
          },
          {
            "Item": "Releases",
            "Link": "[Local releases](https://github.com/basecompute/local-releases/releases)"
          },
          {
            "Item": "Privacy statement",
            "Link": "[Local privacy statement](https://www.basecompute.co/local/privacy-statement)"
          },
          {
            "Item": "Terms",
            "Link": "[Local terms of service](https://www.basecompute.co/local/terms-of-service)"
          }
        ],
        "note": "Several unrelated apps are also called Local. This review covers the app from Base Compute Pty. Ltd."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Local by Base Compute"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Local by Base Compute": "0.2.1"
          },
          {
            "Attribute": "Released",
            "Local by Base Compute": "17 December 2026"
          },
          {
            "Attribute": "Licence",
            "Local by Base Compute": "Closed source app; Superfluid and baseRT Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Local by Base Compute": "Mac (Apple silicon), Windows x64, Linux"
          },
          {
            "Attribute": "Price",
            "Local by Base Compute": "No price listed; no per-token fees"
          },
          {
            "Attribute": "Local models",
            "Local by Base Compute": "Open models via Superfluid"
          },
          {
            "Attribute": "Maker",
            "Local by Base Compute": "Base Compute Pty. Ltd., Australia"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-local-by-base-compute",
        "title": "What Local by Base Compute Does",
        "content": [
          "**Local works as a manager that chats with you and hands bigger jobs to a team of agents.** The site names agents for email, calendar, research with sources, slide decks, meeting notes, finance briefs and code in a folder you choose.",
          "**You decide per agent and per connected app whether it may read, may act, or must ask first.** According to the release notes, connectors cover Mail, Calendar, Notes and Reminders on a Mac, folders, the web, Outlook, Notion, Obsidian and Slack, plus Linear, GitHub and others through MCP.",
          "Agents can run on a schedule, and the memory is something you can view and edit. In Fleet Mode, one computer serves a large model that Local on your other machines can use."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**Local installs Superfluid, its own inference server, and recommends models that fit your computer’s memory.** The catalogue lists open models such as Qwen, Llama, Gemma, Mistral, Phi, DeepSeek and Whisper."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Local models",
            "What the project says": "Superfluid picks a model that fits your memory",
            "Limit": "Memory decides what fits"
          },
          {
            "Item": "Windows and Linux",
            "What the project says": "GGUF models via llama.cpp; baseRT on AMD Strix",
            "Limit": "Fewer connectors than on Mac"
          },
          {
            "Item": "Cloud models",
            "What the project says": "Your own OpenAI, Anthropic or OpenRouter key",
            "Limit": "Prompts leave the computer"
          },
          {
            "Item": "Web search",
            "What the project says": "Through Tavily; can be turned off",
            "Limit": "Queries leave the computer"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The vendor says chats, agents, documents and memory are stored on your computer, and that the privacy statement covers optional external processing.** PromptQuorum read the site, the privacy statement and the release notes on 22 December 2026 and did not inspect network traffic."
        ],
        "items": [
          "According to the privacy statement, web search queries go to Tavily, which may retain them; authorised Base Compute staff may have access, and processing may happen outside your country. Web search can be turned off in settings.",
          "Cloud models are optional: with your own key, prompts go to that provider. The site also lists a regional provider option that, according to the vendor, keeps inference inside a jurisdiction.",
          "Agents can read and act on connected apps such as mail and calendar when you allow it; the vendor says they ask before acting unless you set an app to always act.",
          "The pages read do not say whether the app sends usage or crash data to the vendor. The in-app analytics screen shows tokens, speed and estimated cost saved.",
          "The privacy statement names no country; the contact page gives a company address in Carlton, Victoria, Australia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Local by Base Compute vs. Alternatives",
        "content": [
          "These agent apps are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Local by Base Compute",
            "Pick it when": "You want a team of agents on a local model with a permission setting per app",
            "Price": "No price listed"
          },
          {
            "Tool": "[Turnstone](/power-local-llm/turnstone-review)",
            "Pick it when": "You want agents on your own AI plan, with Ollama as an option",
            "Price": "Free; Credits and Cloud optional"
          },
          {
            "Tool": "[Rowboat](/power-local-llm/rowboat-review)",
            "Pick it when": "You want an open-source AI coworker with a Markdown knowledge graph",
            "Price": "Free"
          },
          {
            "Tool": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Pick it when": "You want an orchestration framework for agent workflows",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Local by Base Compute free?",
            "a": "The pages read list no price. The vendor says there is no account and no per-token fee. Optional cloud models use your own provider key and are billed by that provider."
          },
          {
            "q": "Does Local work offline?",
            "a": "The vendor says yes: you need a connection to download the app and a model, and after that everything runs offline. Web search and cloud models need internet. PromptQuorum did not test this."
          },
          {
            "q": "Which computers does Local run on?",
            "a": "A Mac with Apple silicon on macOS 14 or later, Windows on x64 and Linux on x64 or arm64, according to the 17 December 2026 release notes. The Mac’s Mail, Calendar, Notes and Reminders connectors and meeting transcription on some computers are not available on Linux and Windows yet."
          },
          {
            "q": "Is Local open source?",
            "a": "The app is distributed from a releases-only GitHub repository without a licence file, so PromptQuorum lists it as closed source. Superfluid and baseRT, the inference server and engine, are published separately under Apache-2.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Local suits people who want a team of agents for mail, calendar, research and meetings that runs open models on their own Mac, Windows or Linux computer, and who like a read, ask or act setting per connected app.",
          "The reservations: the app is closed source, no price is listed, web search sends queries to a third party, the pages read do not cover other telemetry, the version is below 1.0, and PromptQuorum did not test any feature."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Local website](https://www.basecompute.co/local) — features, platforms, FAQ and model catalogue.",
          "[Release 0.2.1](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) — platforms, requirements and what is not on Linux and Windows yet.",
          "[Privacy statement](https://www.basecompute.co/local/privacy-statement) — web search and external processing.",
          "[Terms of service](https://www.basecompute.co/local/terms-of-service) — third-party web search.",
          "[Contact page](https://www.basecompute.co/contact) — company name and address.",
          "[Superfluid on GitHub](https://github.com/basecompute/superfluid) — inference server licence."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat and assistant apps side by side.",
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
    "heroImage": "/images/local-by-base-compute-review-hero-de.webp",
    "title": "Local by Base Compute Test: Ein Team aus KI-Agenten, das offene Modelle auf Ihrem Rechner ausführt",
    "seoTitle": "Local by Base Compute Test: Lokale KI-Agenten",
    "intro": "Local ist eine Desktop-App von Base Compute, die Ihnen einen Manager und ein Team aus KI-Agenten für E-Mail, Kalender, Recherche, Folien und Meetings gibt. Sie führt offene Modelle auf Ihrem eigenen Mac-, Windows- oder Linux-Rechner aus. Der Test behandelt Modelle, Datenschutzgrenzen, Plattformen und Lizenz.",
    "metaDescription": "Local by Base Compute betreibt einen Manager und KI-Agenten mit offenen Modellen auf Ihrem Mac-, Windows- oder Linux-Rechner. Websuche und Cloud-Modelle sind optional. Plattformen und Datenschutz geprüft.",
    "twitterDescription": "Local by Base Compute im Test: KI-Agenten für E-Mail, Kalender und Recherche, die offene Modelle auf Ihrem Rechner ausführen. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die KI-Agenten für E-Mail, Kalender, Recherche und Meetings auf dem eigenen Rechner nutzen wollen und wissen möchten, was lokal bleibt, welche Funktionen nur auf dem Mac laufen und was die App kostet.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "local by base compute review",
    "targetKeywords": [
      "local by base compute test",
      "base compute local app",
      "lokale ki agenten mac",
      "superfluid base compute",
      "lokale ki agenten windows linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local by Base Compute ist eine Desktop-App mit einem Manager und einem Team aus KI-Agenten, die laut Anbieter offene Modelle auf Ihrem eigenen Rechner ausführen.** Sie läuft auf Mac, Windows und Linux, und die App selbst ist nicht quelloffen. Der Test beruht auf der Website des Anbieters und den GitHub-Versionshinweisen, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Local by Base Compute seine KI-Modelle auf meinem Rechner aus?",
        "answer": "Laut Anbieter ja: Die App installiert einen Inferenzserver namens Superfluid und wählt ein Modell, das zu Ihrem Arbeitsspeicher passt. Die Websuche läuft über einen Drittanbieter, und Cloud-Modelle sind optional, sodass einzelne Anfragen den Rechner verlassen können.",
        "bullets": [
          "Auf den gelesenen Seiten ist kein Preis genannt; laut Anbieter gibt es kein Konto und keine Gebühr pro Token.",
          "Der Mac braucht Apple Silicon und macOS 14 oder neuer; Windows x64 und Linux werden ab Version 0.2.1 unterstützt.",
          "Gelesene aktuelle Version: 0.2.1, veröffentlicht am 17. Dezember 2026."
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
        "label": "Local by Base Compute holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-local-by-base-compute"
      },
      {
        "label": "KI und Grenzen",
        "anchor": "ai-and-limits"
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
            "text": "Local by Base Compute ist eine Desktop-App mit einem Manager und einem Team aus KI-Agenten, die offene Modelle auf Ihrem eigenen Rechner ausführen; Websuche und Cloud-Modelle sind optionale Zusätze."
          },
          {
            "type": "plain-terms",
            "text": "Sie chatten mit einem Manager, der größere Aufgaben an Agenten für E-Mail, Kalender, Recherche, Folien, Meetings und Code weitergibt. Jeder Agent fragt vor einer Aktion nach, und das Gedächtnis liegt auf Ihrem Rechner."
          }
        ],
        "items": [
          "Kosten: Auf den gelesenen Seiten ist kein Preis genannt; laut Anbieter gibt es kein Konto und keine Gebühr pro Token.",
          "Modelle: offene Modelle, die Superfluid auf Ihrem Rechner bereitstellt; optional Cloud-Modelle mit eigenem OpenAI-, Anthropic- oder OpenRouter-Schlüssel.",
          "Plattformen: Mac (Apple Silicon), Windows x64 und Linux; einzelne Konnektoren gibt es nur auf dem Mac.",
          "Die App ist nicht quelloffen; der Inferenzserver Superfluid und die Engine baseRT stehen unter Apache-2.0.",
          "Gelesene aktuelle Version: 0.2.1, veröffentlicht am 17. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Local by Base Compute bekommen",
        "content": [
          "**Laden Sie Local von der Website des Anbieters herunter; die GitHub-Release-Seite führt das Mac-Image, den Windows-Installer sowie Linux-Pakete als AppImage und .deb.** Der Windows-Installer ist noch nicht signiert, daher fragt Windows SmartScreen vor dem Start nach."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[basecompute.co/local](https://www.basecompute.co/local)"
          },
          {
            "Angebot": "Download",
            "Link": "[Local-Download](https://downloads.basecompute.co/local/latest)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Local-Releases](https://github.com/basecompute/local-releases/releases)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Local](https://www.basecompute.co/local/privacy-statement)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen von Local](https://www.basecompute.co/local/terms-of-service)"
          }
        ],
        "note": "Mehrere nicht verwandte Apps heißen ebenfalls Local. Dieser Test behandelt die App von Base Compute Pty. Ltd."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Local by Base Compute"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Local by Base Compute": "0.2.1"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Local by Base Compute": "17. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Local by Base Compute": "App nicht quelloffen; Superfluid und baseRT Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Local by Base Compute": "Mac (Apple Silicon), Windows x64, Linux"
          },
          {
            "Merkmal": "Preis",
            "Local by Base Compute": "Kein Preis genannt; keine Token-Gebühren"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Local by Base Compute": "Offene Modelle über Superfluid"
          },
          {
            "Merkmal": "Hersteller",
            "Local by Base Compute": "Base Compute Pty. Ltd., Australien"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-local-by-base-compute",
        "title": "Was Local by Base Compute kann",
        "content": [
          "**Local arbeitet als Manager, der mit Ihnen chattet und größere Aufgaben an ein Team aus Agenten weitergibt.** Die Website nennt Agenten für E-Mail, Kalender, Recherche mit Quellen, Foliensätze, Meeting-Notizen, Finanzberichte und Code in einem von Ihnen gewählten Ordner.",
          "**Sie legen pro Agent und pro verbundener App fest, ob er lesen darf, handeln darf oder erst fragen muss.** Laut Versionshinweisen decken Konnektoren Mail, Kalender, Notizen und Erinnerungen auf dem Mac, Ordner, das Web, Outlook, Notion, Obsidian und Slack ab, dazu Linear, GitHub und weitere über MCP.",
          "Agenten können nach Zeitplan laufen, und das Gedächtnis lässt sich ansehen und bearbeiten. Im Fleet Mode stellt ein Rechner ein großes Modell bereit, das Local auf Ihren anderen Geräten nutzen kann."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**Local installiert Superfluid, seinen eigenen Inferenzserver, und empfiehlt Modelle, die zum Arbeitsspeicher Ihres Rechners passen.** Der Katalog führt offene Modelle wie Qwen, Llama, Gemma, Mistral, Phi, DeepSeek und Whisper."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Lokale Modelle",
            "Laut Projekt": "Superfluid wählt ein Modell passend zum Speicher",
            "Grenze": "Der Speicher bestimmt, was passt"
          },
          {
            "Punkt": "Windows und Linux",
            "Laut Projekt": "GGUF-Modelle über llama.cpp; baseRT auf AMD Strix",
            "Grenze": "Weniger Konnektoren als auf dem Mac"
          },
          {
            "Punkt": "Cloud-Modelle",
            "Laut Projekt": "Eigener OpenAI-, Anthropic- oder OpenRouter-Schlüssel",
            "Grenze": "Prompts verlassen den Rechner"
          },
          {
            "Punkt": "Websuche",
            "Laut Projekt": "Über Tavily; abschaltbar",
            "Grenze": "Suchanfragen verlassen den Rechner"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Anbieter liegen Chats, Agenten, Dokumente und Gedächtnis auf Ihrem Rechner, und die Datenschutzerklärung behandelt die optionale externe Verarbeitung.** PromptQuorum hat die Website, die Datenschutzerklärung und die Versionshinweise am 22. Dezember 2026 gelesen und den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Laut Datenschutzerklärung gehen Suchanfragen der Websuche an Tavily, das sie speichern kann; befugte Mitarbeitende von Base Compute können Zugriff haben, und die Verarbeitung kann außerhalb Ihres Landes stattfinden. Die Websuche lässt sich in den Einstellungen abschalten.",
          "Cloud-Modelle sind optional: Mit eigenem Schlüssel gehen Prompts an den jeweiligen Anbieter. Die Website nennt zudem eine regionale Anbieter-Option, die laut Anbieter die Inferenz innerhalb einer Rechtsordnung hält.",
          "Agenten können verbundene Apps wie E-Mail und Kalender lesen und darin handeln, wenn Sie es erlauben; laut Anbieter fragen sie vor einer Aktion nach, sofern Sie eine App nicht auf „immer handeln“ stellen.",
          "Die gelesenen Seiten sagen nicht, ob die App Nutzungs- oder Absturzdaten an den Anbieter sendet. Die Analyse-Ansicht in der App zeigt Tokens, Tempo und geschätzte eingesparte Kosten.",
          "Die Datenschutzerklärung nennt kein Land; die Kontaktseite gibt eine Firmenadresse in Carlton, Victoria, Australien an."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Local by Base Compute im Vergleich",
        "content": [
          "Diese Agenten-Apps stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Local by Base Compute",
            "Wählen, wenn": "Sie wollen ein Team aus Agenten auf einem lokalen Modell mit Berechtigung pro App",
            "Preis": "Kein Preis genannt"
          },
          {
            "Tool": "[Turnstone](/de/power-local-llm/turnstone-review)",
            "Wählen, wenn": "Sie wollen Agenten mit eigenem KI-Abo und Ollama als Option",
            "Preis": "Kostenlos; Credits und Cloud optional"
          },
          {
            "Tool": "[Rowboat](/de/power-local-llm/rowboat-review)",
            "Wählen, wenn": "Sie wollen einen quelloffenen KI-Kollegen mit Markdown-Wissensgraph",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Wählen, wenn": "Sie wollen ein Orchestrierungs-Framework für Agenten-Workflows",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Local by Base Compute kostenlos?",
            "a": "Auf den gelesenen Seiten ist kein Preis genannt. Laut Anbieter gibt es kein Konto und keine Gebühr pro Token. Optionale Cloud-Modelle laufen mit Ihrem eigenen Anbieter-Schlüssel und werden von diesem Anbieter abgerechnet."
          },
          {
            "q": "Funktioniert Local offline?",
            "a": "Laut Anbieter ja: Für den Download der App und eines Modells brauchen Sie eine Verbindung, danach läuft alles offline. Websuche und Cloud-Modelle brauchen Internet. PromptQuorum hat das nicht getestet."
          },
          {
            "q": "Auf welchen Rechnern läuft Local?",
            "a": "Auf einem Mac mit Apple Silicon ab macOS 14, unter Windows auf x64 und unter Linux auf x64 oder arm64, laut Versionshinweisen vom 17. Dezember 2026. Die Konnektoren für Mail, Kalender, Notizen und Erinnerungen des Macs sowie die Meeting-Transkription auf manchen Rechnern gibt es unter Linux und Windows noch nicht."
          },
          {
            "q": "Ist Local quelloffen?",
            "a": "Die App wird aus einem GitHub-Repository nur für Releases ohne Lizenzdatei verteilt, daher führt PromptQuorum sie als nicht quelloffen. Superfluid und baseRT, Inferenzserver und Engine, sind separat unter Apache-2.0 veröffentlicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Local passt zu Menschen, die ein Team aus Agenten für E-Mail, Kalender, Recherche und Meetings wollen, das offene Modelle auf dem eigenen Mac-, Windows- oder Linux-Rechner ausführt, und die eine Einstellung „lesen, fragen oder handeln“ pro verbundener App schätzen.",
          "Die Vorbehalte: Die App ist nicht quelloffen, ein Preis ist nicht genannt, die Websuche sendet Anfragen an einen Drittanbieter, die gelesenen Seiten behandeln sonstige Telemetrie nicht, die Version liegt unter 1.0, und PromptQuorum hat keine Funktion getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Local-Website](https://www.basecompute.co/local) — Funktionen, Plattformen, FAQ und Modellkatalog.",
          "[Release 0.2.1](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) — Plattformen, Anforderungen und was unter Linux und Windows noch fehlt.",
          "[Datenschutzerklärung](https://www.basecompute.co/local/privacy-statement) — Websuche und externe Verarbeitung.",
          "[Nutzungsbedingungen](https://www.basecompute.co/local/terms-of-service) — Websuche über Drittanbieter.",
          "[Kontaktseite](https://www.basecompute.co/contact) — Firmenname und Adresse.",
          "[Superfluid auf GitHub](https://github.com/basecompute/superfluid) — Lizenz des Inferenzservers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat- und Assistenten-Apps nebeneinander.",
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
    "heroImage": "/images/local-by-base-compute-review-hero-es.webp",
    "title": "Reseña de Local by Base Compute: un equipo de agentes de IA que ejecuta modelos abiertos en tu equipo",
    "seoTitle": "Reseña de Local by Base Compute: agentes de IA locales",
    "intro": "Local es una app de escritorio de Base Compute que te da un gestor y un equipo de agentes de IA para correo, calendario, investigación, presentaciones y reuniones. Ejecuta modelos abiertos en tu propio Mac, Windows o Linux. Esta reseña cubre modelos, límites de privacidad, plataformas y licencia.",
    "metaDescription": "Local by Base Compute ejecuta un gestor y agentes de IA con modelos abiertos en tu Mac, Windows o Linux. La búsqueda web y los modelos en la nube son opcionales. Plataformas y privacidad revisadas.",
    "twitterDescription": "Reseña de Local by Base Compute: agentes de IA para correo, calendario e investigación que ejecutan modelos abiertos en tu equipo. Fuentes revisadas, sin prueba práctica.",
    "audience": "Personas que quieren agentes de IA para correo, calendario, investigación y reuniones que se ejecuten en su propio equipo, y que quieren saber qué se queda en local, qué funciones son solo para Mac y cuánto cuesta la app.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "local by base compute review",
    "targetKeywords": [
      "reseña local by base compute",
      "base compute local app",
      "agentes de ia locales mac",
      "superfluid base compute",
      "agentes de ia locales windows linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local by Base Compute es una app de escritorio con un gestor y un equipo de agentes de IA que, según el proveedor, ejecutan modelos abiertos en tu propio equipo.** Funciona en Mac, Windows y Linux, y la app es de código cerrado. Esta reseña se basa en el sitio del proveedor y en las notas de versión de GitHub, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Local by Base Compute ejecuta sus modelos de IA en mi equipo?",
        "answer": "Según el proveedor, sí: instala un servidor de inferencia llamado Superfluid y elige un modelo que cabe en tu memoria. La búsqueda web pasa por un tercero y los modelos en la nube son opcionales, así que algunas solicitudes pueden salir del equipo.",
        "bullets": [
          "En las páginas leídas no figura ningún precio; según el proveedor, no hay cuenta ni tarifa por token.",
          "El Mac necesita Apple silicon y macOS 14 o posterior; Windows x64 y Linux son compatibles desde la versión 0.2.1.",
          "Última versión leída: 0.2.1, publicada el 17 de diciembre de 2026."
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
        "label": "Obtener Local by Base Compute",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-local-by-base-compute"
      },
      {
        "label": "IA y límites",
        "anchor": "ai-and-limits"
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
            "text": "Local by Base Compute es una app de escritorio con un gestor y un equipo de agentes de IA que ejecutan modelos abiertos en tu propio equipo, con búsqueda web y modelos en la nube como extras opcionales."
          },
          {
            "type": "plain-terms",
            "text": "Chateas con un gestor, que pasa los trabajos más grandes a agentes para correo, calendario, investigación, presentaciones, reuniones y código. Cada agente pregunta antes de actuar, y la memoria se guarda en tu equipo."
          }
        ],
        "items": [
          "Coste: en las páginas leídas no figura ningún precio; según el proveedor, no hay cuenta ni tarifa por token.",
          "Modelos: modelos abiertos servidos por Superfluid en tu equipo; modelos en la nube opcionales con tu propia clave de OpenAI, Anthropic u OpenRouter.",
          "Plataformas: Mac (Apple silicon), Windows x64 y Linux; algunos conectores son solo para Mac.",
          "App de código cerrado; el servidor de inferencia Superfluid y el motor baseRT son Apache-2.0.",
          "Última versión leída: 0.2.1, publicada el 17 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Local by Base Compute",
        "content": [
          "**Descarga Local desde el sitio del proveedor; la página de versiones de GitHub lista la imagen de disco de Mac, el instalador de Windows y los paquetes AppImage y .deb de Linux.** El instalador de Windows aún no está firmado, así que Windows SmartScreen pregunta antes de ejecutarlo."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[basecompute.co/local](https://www.basecompute.co/local)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga de Local](https://downloads.basecompute.co/local/latest)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones de Local](https://github.com/basecompute/local-releases/releases)"
          },
          {
            "Elemento": "Declaración de privacidad",
            "Enlace": "[Declaración de privacidad de Local](https://www.basecompute.co/local/privacy-statement)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos del servicio de Local](https://www.basecompute.co/local/terms-of-service)"
          }
        ],
        "note": "Varias apps sin relación también se llaman Local. Esta reseña trata la app de Base Compute Pty. Ltd."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Local by Base Compute"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Local by Base Compute": "0.2.1"
          },
          {
            "Atributo": "Publicada",
            "Local by Base Compute": "17 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Local by Base Compute": "App de código cerrado; Superfluid y baseRT Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Local by Base Compute": "Mac (Apple silicon), Windows x64, Linux"
          },
          {
            "Atributo": "Precio",
            "Local by Base Compute": "Sin precio listado; sin tarifas por token"
          },
          {
            "Atributo": "Modelos locales",
            "Local by Base Compute": "Modelos abiertos vía Superfluid"
          },
          {
            "Atributo": "Creador",
            "Local by Base Compute": "Base Compute Pty. Ltd., Australia"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-local-by-base-compute",
        "title": "Qué hace Local by Base Compute",
        "content": [
          "**Local funciona como un gestor que chatea contigo y pasa los trabajos más grandes a un equipo de agentes.** El sitio menciona agentes para correo, calendario, investigación con fuentes, presentaciones, notas de reuniones, informes financieros y código en una carpeta que eliges.",
          "**Tú decides por agente y por app conectada si puede leer, puede actuar o debe preguntar antes.** Según las notas de versión, los conectores cubren Correo, Calendario, Notas y Recordatorios en un Mac, carpetas, la web, Outlook, Notion, Obsidian y Slack, además de Linear, GitHub y otros mediante MCP.",
          "Los agentes pueden ejecutarse con una programación, y la memoria se puede ver y editar. En el modo Fleet, un equipo sirve un modelo grande que Local puede usar desde tus otras máquinas."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**Local instala Superfluid, su propio servidor de inferencia, y recomienda modelos que caben en la memoria de tu equipo.** El catálogo incluye modelos abiertos como Qwen, Llama, Gemma, Mistral, Phi, DeepSeek y Whisper."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos locales",
            "Según el proyecto": "Superfluid elige un modelo según tu memoria",
            "Límite": "La memoria decide qué cabe"
          },
          {
            "Elemento": "Windows y Linux",
            "Según el proyecto": "Modelos GGUF con llama.cpp; baseRT en AMD Strix",
            "Límite": "Menos conectores que en Mac"
          },
          {
            "Elemento": "Modelos en la nube",
            "Según el proyecto": "Tu clave de OpenAI, Anthropic u OpenRouter",
            "Límite": "Los prompts salen del equipo"
          },
          {
            "Elemento": "Búsqueda web",
            "Según el proyecto": "Mediante Tavily; se puede desactivar",
            "Límite": "Las consultas salen del equipo"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proveedor, los chats, agentes, documentos y la memoria se guardan en tu equipo, y la declaración de privacidad trata el procesamiento externo opcional.** PromptQuorum leyó el sitio, la declaración de privacidad y las notas de versión el 22 de diciembre de 2026 y no inspeccionó el tráfico de red."
        ],
        "items": [
          "Según la declaración de privacidad, las consultas de búsqueda web van a Tavily, que puede conservarlas; el personal autorizado de Base Compute puede tener acceso, y el procesamiento puede ocurrir fuera de tu país. La búsqueda web se puede desactivar en los ajustes.",
          "Los modelos en la nube son opcionales: con tu propia clave, los prompts van a ese proveedor. El sitio también lista una opción de proveedor regional que, según el proveedor, mantiene la inferencia dentro de una jurisdicción.",
          "Los agentes pueden leer y actuar en apps conectadas como correo y calendario cuando lo permites; según el proveedor, preguntan antes de actuar salvo que pongas una app en «actuar siempre».",
          "Las páginas leídas no dicen si la app envía datos de uso o de fallos al proveedor. La pantalla de analítica de la app muestra tokens, velocidad y coste estimado ahorrado.",
          "La declaración de privacidad no nombra ningún país; la página de contacto da una dirección de empresa en Carlton, Victoria, Australia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Local by Base Compute frente a alternativas",
        "content": [
          "Estas apps de agentes también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Local by Base Compute",
            "Elígela cuando": "Quieres un equipo de agentes sobre un modelo local con permisos por app",
            "Precio": "Sin precio listado"
          },
          {
            "Herramienta": "[Turnstone](/es/power-local-llm/turnstone-review)",
            "Elígela cuando": "Quieres agentes con tu propio plan de IA y Ollama como opción",
            "Precio": "Gratis; créditos y nube opcionales"
          },
          {
            "Herramienta": "[Rowboat](/es/power-local-llm/rowboat-review)",
            "Elígela cuando": "Quieres un compañero de IA de código abierto con grafo de conocimiento en Markdown",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Elígela cuando": "Quieres un framework de orquestación para flujos de agentes",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Local by Base Compute es gratis?",
            "a": "Las páginas leídas no listan ningún precio. Según el proveedor, no hay cuenta ni tarifa por token. Los modelos en la nube opcionales usan tu propia clave del proveedor y los factura ese proveedor."
          },
          {
            "q": "¿Local funciona sin conexión?",
            "a": "Según el proveedor, sí: necesitas conexión para descargar la app y un modelo, y después todo se ejecuta sin conexión. La búsqueda web y los modelos en la nube necesitan internet. PromptQuorum no lo probó."
          },
          {
            "q": "¿En qué equipos funciona Local?",
            "a": "En un Mac con Apple silicon y macOS 14 o posterior, en Windows x64 y en Linux x64 o arm64, según las notas de versión del 17 de diciembre de 2026. Los conectores de Correo, Calendario, Notas y Recordatorios del Mac y la transcripción de reuniones en algunos equipos aún no están en Linux ni Windows."
          },
          {
            "q": "¿Local es de código abierto?",
            "a": "La app se distribuye desde un repositorio de GitHub solo de versiones y sin archivo de licencia, así que PromptQuorum la lista como de código cerrado. Superfluid y baseRT, el servidor de inferencia y el motor, se publican aparte bajo Apache-2.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Local encaja con quien quiere un equipo de agentes para correo, calendario, investigación y reuniones que ejecute modelos abiertos en su propio Mac, Windows o Linux, y valora un ajuste de leer, preguntar o actuar por app conectada.",
          "Las reservas: la app es de código cerrado, no se lista ningún precio, la búsqueda web envía consultas a un tercero, las páginas leídas no cubren otra telemetría, la versión es anterior a 1.0 y PromptQuorum no probó ninguna función."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Local](https://www.basecompute.co/local) — funciones, plataformas, preguntas frecuentes y catálogo de modelos.",
          "[Versión 0.2.1](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) — plataformas, requisitos y lo que aún falta en Linux y Windows.",
          "[Declaración de privacidad](https://www.basecompute.co/local/privacy-statement) — búsqueda web y procesamiento externo.",
          "[Términos del servicio](https://www.basecompute.co/local/terms-of-service) — búsqueda web de terceros.",
          "[Página de contacto](https://www.basecompute.co/contact) — nombre y dirección de la empresa.",
          "[Superfluid en GitHub](https://github.com/basecompute/superfluid) — licencia del servidor de inferencia."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Asistentes de chat de IA local comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat y asistentes una al lado de otra.",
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
    "heroImage": "/images/local-by-base-compute-review-hero-fr.webp",
    "title": "Test de Local by Base Compute : une équipe d’agents IA qui exécute des modèles ouverts sur votre ordinateur",
    "seoTitle": "Test de Local by Base Compute : agents IA locaux",
    "intro": "Local est une application de bureau de Base Compute qui vous donne un manager et une équipe d’agents IA pour le courrier, l’agenda, la recherche, les présentations et les réunions. Elle exécute des modèles ouverts sur votre propre ordinateur Mac, Windows ou Linux. Ce test couvre les modèles, les limites de confidentialité, les plateformes et la licence.",
    "metaDescription": "Local by Base Compute fait tourner un manager et des agents IA avec des modèles ouverts sur votre Mac, Windows ou Linux. Recherche web et modèles cloud facultatifs. Plateformes et confidentialité vérifiées.",
    "twitterDescription": "Test de Local by Base Compute : des agents IA pour le courrier, l’agenda et la recherche qui exécutent des modèles ouverts sur votre ordinateur. Sources vérifiées, sans test pratique.",
    "audience": "Les personnes qui veulent des agents IA pour le courrier, l’agenda, la recherche et les réunions sur leur propre ordinateur, et qui souhaitent savoir ce qui reste en local, quelles fonctions sont réservées au Mac et combien coûte l’application.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "local by base compute review",
    "targetKeywords": [
      "test local by base compute",
      "base compute local app",
      "agents ia locaux mac",
      "superfluid base compute",
      "agents ia locaux windows linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local by Base Compute est une application de bureau avec un manager et une équipe d’agents IA qui, selon l’éditeur, exécutent des modèles ouverts sur votre propre ordinateur.** Elle fonctionne sur Mac, Windows et Linux, et l’application est à code fermé. Ce test repose sur le site de l’éditeur et les notes de version GitHub, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Local by Base Compute exécute-t-elle ses modèles d’IA sur mon ordinateur ?",
        "answer": "Selon l’éditeur, oui : elle installe un serveur d’inférence appelé Superfluid et choisit un modèle adapté à votre mémoire. La recherche web passe par un tiers et les modèles cloud sont facultatifs, donc certaines requêtes peuvent quitter l’ordinateur.",
        "bullets": [
          "Aucun prix n’est indiqué sur les pages lues ; selon l’éditeur, il n’y a ni compte ni frais par jeton.",
          "Le Mac exige Apple silicon et macOS 14 ou ultérieur ; Windows x64 et Linux sont pris en charge depuis la version 0.2.1.",
          "Dernière version lue : 0.2.1, publiée le 17 décembre 2026."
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
        "label": "Obtenir Local by Base Compute",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-local-by-base-compute"
      },
      {
        "label": "IA et limites",
        "anchor": "ai-and-limits"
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
            "text": "Local by Base Compute est une application de bureau avec un manager et une équipe d’agents IA qui exécutent des modèles ouverts sur votre ordinateur, avec la recherche web et les modèles cloud en options."
          },
          {
            "type": "plain-terms",
            "text": "Vous discutez avec un manager, qui confie les tâches plus lourdes à des agents pour le courrier, l’agenda, la recherche, les présentations, les réunions et le code. Chaque agent demande avant d’agir, et la mémoire est stockée sur votre ordinateur."
          }
        ],
        "items": [
          "Coût : aucun prix n’est indiqué sur les pages lues ; selon l’éditeur, il n’y a ni compte ni frais par jeton.",
          "Modèles : modèles ouverts servis par Superfluid sur votre ordinateur ; modèles cloud facultatifs avec votre propre clé OpenAI, Anthropic ou OpenRouter.",
          "Plateformes : Mac (Apple silicon), Windows x64 et Linux ; certains connecteurs sont réservés au Mac.",
          "Application à code fermé ; le serveur d’inférence Superfluid et le moteur baseRT sont sous Apache-2.0.",
          "Dernière version lue : 0.2.1, publiée le 17 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Local by Base Compute",
        "content": [
          "**Téléchargez Local depuis le site de l’éditeur ; la page des versions GitHub liste l’image disque Mac, l’installateur Windows et les paquets Linux AppImage et .deb.** L’installateur Windows n’est pas encore signé, donc Windows SmartScreen demande confirmation avant de l’exécuter."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[basecompute.co/local](https://www.basecompute.co/local)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement de Local](https://downloads.basecompute.co/local/latest)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions de Local](https://github.com/basecompute/local-releases/releases)"
          },
          {
            "Élément": "Déclaration de confidentialité",
            "Lien": "[Déclaration de confidentialité de Local](https://www.basecompute.co/local/privacy-statement)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions d’utilisation de Local](https://www.basecompute.co/local/terms-of-service)"
          }
        ],
        "note": "Plusieurs applications sans rapport s’appellent aussi Local. Ce test porte sur l’application de Base Compute Pty. Ltd."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Local by Base Compute"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Local by Base Compute": "0.2.1"
          },
          {
            "Critère": "Publiée",
            "Local by Base Compute": "17 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Local by Base Compute": "Application à code fermé ; Superfluid et baseRT Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "Local by Base Compute": "Mac (Apple silicon), Windows x64, Linux"
          },
          {
            "Critère": "Prix",
            "Local by Base Compute": "Aucun prix indiqué ; pas de frais par jeton"
          },
          {
            "Critère": "Modèles locaux",
            "Local by Base Compute": "Modèles ouverts via Superfluid"
          },
          {
            "Critère": "Éditeur",
            "Local by Base Compute": "Base Compute Pty. Ltd., Australie"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-local-by-base-compute",
        "title": "Ce que fait Local by Base Compute",
        "content": [
          "**Local fonctionne comme un manager qui discute avec vous et confie les tâches plus lourdes à une équipe d’agents.** Le site cite des agents pour le courrier, l’agenda, la recherche avec sources, les présentations, les notes de réunion, les synthèses financières et le code dans un dossier de votre choix.",
          "**Vous décidez, par agent et par application connectée, s’il peut lire, peut agir ou doit demander d’abord.** Selon les notes de version, les connecteurs couvrent Mail, Calendrier, Notes et Rappels sur un Mac, des dossiers, le web, Outlook, Notion, Obsidian et Slack, plus Linear, GitHub et d’autres via MCP.",
          "Les agents peuvent s’exécuter selon un calendrier, et la mémoire peut être consultée et modifiée. En mode Fleet, un ordinateur sert un grand modèle que Local peut utiliser depuis vos autres machines."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**Local installe Superfluid, son propre serveur d’inférence, et recommande des modèles adaptés à la mémoire de votre ordinateur.** Le catalogue liste des modèles ouverts comme Qwen, Llama, Gemma, Mistral, Phi, DeepSeek et Whisper."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Superfluid choisit un modèle selon votre mémoire",
            "Limite": "La mémoire décide de ce qui tient"
          },
          {
            "Élément": "Windows et Linux",
            "Selon le projet": "Modèles GGUF via llama.cpp ; baseRT sur AMD Strix",
            "Limite": "Moins de connecteurs que sur Mac"
          },
          {
            "Élément": "Modèles cloud",
            "Selon le projet": "Votre clé OpenAI, Anthropic ou OpenRouter",
            "Limite": "Les prompts quittent l’ordinateur"
          },
          {
            "Élément": "Recherche web",
            "Selon le projet": "Via Tavily ; peut être désactivée",
            "Limite": "Les requêtes quittent l’ordinateur"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon l’éditeur, les conversations, agents, documents et la mémoire sont stockés sur votre ordinateur, et la déclaration de confidentialité traite du traitement externe facultatif.** PromptQuorum a lu le site, la déclaration de confidentialité et les notes de version le 22 décembre 2026 et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Selon la déclaration de confidentialité, les requêtes de recherche web vont à Tavily, qui peut les conserver ; le personnel autorisé de Base Compute peut y avoir accès, et le traitement peut avoir lieu hors de votre pays. La recherche web peut être désactivée dans les réglages.",
          "Les modèles cloud sont facultatifs : avec votre propre clé, les prompts vont à ce fournisseur. Le site liste aussi une option de fournisseur régional qui, selon l’éditeur, garde l’inférence au sein d’une juridiction.",
          "Les agents peuvent lire et agir dans des applications connectées comme le courrier et l’agenda lorsque vous l’autorisez ; selon l’éditeur, ils demandent avant d’agir, sauf si vous réglez une application sur « toujours agir ».",
          "Les pages lues ne disent pas si l’application envoie des données d’usage ou de plantage à l’éditeur. L’écran d’analyse de l’application affiche les jetons, la vitesse et le coût estimé économisé.",
          "La déclaration de confidentialité ne nomme aucun pays ; la page de contact donne une adresse d’entreprise à Carlton, Victoria, Australie."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Local by Base Compute face aux alternatives",
        "content": [
          "Ces applications d’agents figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Local by Base Compute",
            "À choisir si": "Vous voulez une équipe d’agents sur un modèle local avec des autorisations par application",
            "Prix": "Aucun prix indiqué"
          },
          {
            "Outil": "[Turnstone](/fr/power-local-llm/turnstone-review)",
            "À choisir si": "Vous voulez des agents avec votre propre abonnement IA et Ollama en option",
            "Prix": "Gratuit ; crédits et cloud facultatifs"
          },
          {
            "Outil": "[Rowboat](/fr/power-local-llm/rowboat-review)",
            "À choisir si": "Vous voulez un collègue IA open source avec un graphe de connaissances en Markdown",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "À choisir si": "Vous voulez un framework d’orchestration pour des workflows d’agents",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Local by Base Compute est-elle gratuite ?",
            "a": "Les pages lues n’indiquent aucun prix. Selon l’éditeur, il n’y a ni compte ni frais par jeton. Les modèles cloud facultatifs utilisent votre propre clé de fournisseur et sont facturés par celui-ci."
          },
          {
            "q": "Local fonctionne-t-elle hors ligne ?",
            "a": "Selon l’éditeur, oui : il faut une connexion pour télécharger l’application et un modèle, puis tout s’exécute hors ligne. La recherche web et les modèles cloud demandent internet. PromptQuorum ne l’a pas testé."
          },
          {
            "q": "Sur quels ordinateurs Local fonctionne-t-elle ?",
            "a": "Sur un Mac avec Apple silicon sous macOS 14 ou ultérieur, sous Windows en x64 et sous Linux en x64 ou arm64, selon les notes de version du 17 décembre 2026. Les connecteurs Mail, Calendrier, Notes et Rappels du Mac et la transcription des réunions sur certains ordinateurs ne sont pas encore disponibles sous Linux et Windows."
          },
          {
            "q": "Local est-elle open source ?",
            "a": "L’application est distribuée depuis un dépôt GitHub réservé aux versions, sans fichier de licence ; PromptQuorum la classe donc comme à code fermé. Superfluid et baseRT, le serveur d’inférence et le moteur, sont publiés séparément sous Apache-2.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Local convient aux personnes qui veulent une équipe d’agents pour le courrier, l’agenda, la recherche et les réunions qui exécute des modèles ouverts sur leur propre Mac, Windows ou Linux, et qui apprécient un réglage lire, demander ou agir par application connectée.",
          "Les réserves : l’application est à code fermé, aucun prix n’est indiqué, la recherche web envoie des requêtes à un tiers, les pages lues ne couvrent pas d’autre télémétrie, la version est inférieure à 1.0 et PromptQuorum n’a testé aucune fonction."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Local](https://www.basecompute.co/local) — fonctions, plateformes, FAQ et catalogue de modèles.",
          "[Version 0.2.1](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) — plateformes, configuration et ce qui manque encore sous Linux et Windows.",
          "[Déclaration de confidentialité](https://www.basecompute.co/local/privacy-statement) — recherche web et traitement externe.",
          "[Conditions d’utilisation](https://www.basecompute.co/local/terms-of-service) — recherche web par un tiers.",
          "[Page de contact](https://www.basecompute.co/contact) — nom et adresse de l’entreprise.",
          "[Superfluid sur GitHub](https://github.com/basecompute/superfluid) — licence du serveur d’inférence."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Assistants de chat IA locaux comparés](/fr/power-local-llm/local-llm-chat-assistants-compared) — applications de chat et d’assistants côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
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
    "heroImage": "/images/local-by-base-compute-review-hero-ja.webp",
    "title": "Local by Base Computeレビュー：オープンモデルを自分のPCで動かすAIエージェントチーム",
    "seoTitle": "Local by Base Computeレビュー：ローカルAIエージェント",
    "intro": "Localは、Base Computeが提供するデスクトップアプリで、メール、カレンダー、リサーチ、スライド、会議のためのマネージャーとAIエージェントのチームを使えます。オープンモデルを自分のMac、Windows、Linuxで実行します。本レビューでは、モデル、プライバシー上の制約、対応プラットフォーム、ライセンスを扱います。",
    "metaDescription": "Local by Base Computeは、マネージャーとAIエージェントをオープンモデルでMac、Windows、Linux上に動かします。Web検索とクラウドモデルは任意。対応環境とプライバシーを確認しました。",
    "twitterDescription": "Local by Base Computeレビュー：メール、カレンダー、リサーチ向けのAIエージェントがオープンモデルを自分のPCで実行。情報源は確認済みですが、実機テストはしていません。",
    "audience": "メール、カレンダー、リサーチ、会議向けのAIエージェントを自分のPC上で動かしたい方で、どこまでがローカルか、どの機能がMac専用か、費用はいくらかを知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "local by base compute review",
    "targetKeywords": [
      "local by base compute レビュー",
      "base compute local アプリ",
      "ローカル ai エージェント mac",
      "superfluid base compute",
      "ローカル ai エージェント windows linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local by Base Computeは、マネージャーとAIエージェントのチームを備えたデスクトップアプリで、提供元によればオープンモデルを自分のPC上で実行します。**Mac、Windows、Linuxで動作し、アプリ本体はソースコード非公開です。本レビューは提供元のサイトとGitHubのリリースノートに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Local by Base Computeは、AIモデルを自分のPCで実行しますか？",
        "answer": "提供元によれば、はい。Superfluidという推論サーバーをインストールし、メモリに合うモデルを選びます。Web検索は外部サービス経由で、クラウドモデルは任意のため、一部のリクエストはPCの外に出ることがあります。",
        "bullets": [
          "読んだページには価格の記載がなく、提供元はアカウント不要でトークンごとの料金はないとしています。",
          "MacにはApple siliconとmacOS 14以降が必要で、Windows x64とLinuxはバージョン0.2.1から対応します。",
          "確認した最新バージョン：0.2.1（2026年12月17日公開）。"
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
        "label": "Local by Base Computeの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-local-by-base-compute"
      },
      {
        "label": "AIと制約",
        "anchor": "ai-and-limits"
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
            "text": "Local by Base Computeは、マネージャーとAIエージェントのチームがオープンモデルを自分のPC上で実行するデスクトップアプリで、Web検索とクラウドモデルは任意の追加機能です。"
          },
          {
            "type": "plain-terms",
            "text": "マネージャーとチャットすると、大きな仕事はメール、カレンダー、リサーチ、スライド、会議、コードのエージェントに引き継がれます。各エージェントは実行前に確認を求め、メモリはPC上に保存されます。"
          }
        ],
        "items": [
          "費用：読んだページには価格の記載がなく、提供元はアカウント不要でトークンごとの料金はないとしています。",
          "モデル：自分のPC上でSuperfluidが提供するオープンモデル。任意で自分のOpenAI、Anthropic、OpenRouterのキーを使ったクラウドモデルも使えます。",
          "対応：Mac（Apple silicon）、Windows x64、Linux。一部のコネクタはMac専用です。",
          "アプリはソースコード非公開で、推論サーバーのSuperfluidとエンジンのbaseRTはApache-2.0です。",
          "確認した最新バージョン：0.2.1（2026年12月17日公開）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Local by Base Computeを入手する",
        "content": [
          "**Localは提供元のサイトからダウンロードできます。GitHubのリリースページには、Mac用ディスクイメージ、Windows用インストーラー、LinuxのAppImageと.debが載っています。**Windows用インストーラーはまだコード署名されておらず、実行前にWindows SmartScreenが確認を求めます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[basecompute.co/local](https://www.basecompute.co/local)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[Localのダウンロード](https://downloads.basecompute.co/local/latest)"
          },
          {
            "項目": "リリース",
            "リンク": "[Localのリリース](https://github.com/basecompute/local-releases/releases)"
          },
          {
            "項目": "プライバシーに関する声明",
            "リンク": "[Localのプライバシーに関する声明](https://www.basecompute.co/local/privacy-statement)"
          },
          {
            "項目": "利用規約",
            "リンク": "[Localの利用規約](https://www.basecompute.co/local/terms-of-service)"
          }
        ],
        "note": "Localという名前の無関係なアプリが他にもあります。本レビューはBase Compute Pty. Ltd.のアプリを扱います。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Local by Base Compute"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Local by Base Compute": "0.2.1"
          },
          {
            "項目": "公開日",
            "Local by Base Compute": "2026年12月17日"
          },
          {
            "項目": "ライセンス",
            "Local by Base Compute": "アプリは非公開。SuperfluidとbaseRTはApache-2.0"
          },
          {
            "項目": "対応",
            "Local by Base Compute": "Mac（Apple silicon）、Windows x64、Linux"
          },
          {
            "項目": "料金",
            "Local by Base Compute": "価格の記載なし。トークン課金なし"
          },
          {
            "項目": "ローカルモデル",
            "Local by Base Compute": "Superfluid経由のオープンモデル"
          },
          {
            "項目": "提供元",
            "Local by Base Compute": "Base Compute Pty. Ltd.（オーストラリア）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-local-by-base-compute",
        "title": "Local by Base Computeでできること",
        "content": [
          "**Localは、ユーザーとチャットし、大きな仕事をエージェントのチームに引き継ぐマネージャーとして動きます。**サイトには、メール、カレンダー、出典付きのリサーチ、スライド、会議メモ、財務ブリーフ、指定フォルダ内のコード向けのエージェントが挙げられています。",
          "**エージェントごと、接続したアプリごとに、読み取りのみ、実行可、事前確認のいずれかを選べます。**リリースノートによると、コネクタはMacのメール、カレンダー、メモ、リマインダー、フォルダ、Web、Outlook、Notion、Obsidian、Slack、さらにMCP経由のLinearやGitHubなどに対応します。",
          "エージェントはスケジュールで実行でき、メモリは確認・編集できます。Fleet Modeでは、1台のPCが大きなモデルを提供し、ほかのPCのLocalから利用できます。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**Localは独自の推論サーバーSuperfluidをインストールし、PCのメモリに合うモデルを推奨します。**カタログにはQwen、Llama、Gemma、Mistral、Phi、DeepSeek、Whisperなどのオープンモデルが載っています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "Superfluidがメモリに合うモデルを選択",
            "制約": "メモリで動くモデルが決まる"
          },
          {
            "項目": "WindowsとLinux",
            "プロジェクトの説明": "llama.cppのGGUFモデル、AMD StrixではbaseRT",
            "制約": "コネクタはMacより少ない"
          },
          {
            "項目": "クラウドモデル",
            "プロジェクトの説明": "自分のOpenAI・Anthropic・OpenRouterキー",
            "制約": "プロンプトはPCの外へ出る"
          },
          {
            "項目": "Web検索",
            "プロジェクトの説明": "Tavily経由。オフにできる",
            "制約": "検索クエリはPCの外へ出る"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**提供元によれば、チャット、エージェント、文書、メモリはPC上に保存され、プライバシーに関する声明は任意の外部処理について述べています。**PromptQuorumは2026年12月22日にサイト、プライバシーに関する声明、リリースノートを読みましたが、ネットワーク通信は調べていません。"
        ],
        "items": [
          "プライバシーに関する声明によると、Web検索のクエリはTavilyに送られ、保持されることがあります。Base Computeの権限を持つ担当者がアクセスできる場合があり、処理は居住国の外で行われることがあります。Web検索は設定でオフにできます。",
          "クラウドモデルは任意で、自分のキーを使うとプロンプトはそのプロバイダーに送られます。サイトには、提供元によれば推論を特定の法域内にとどめる地域プロバイダーの選択肢も挙げられています。",
          "エージェントは、許可すればメールやカレンダーなどの接続アプリを読み取り、操作できます。提供元によれば、アプリを「常に実行」に設定しない限り、実行前に確認を求めます。",
          "読んだページには、アプリが利用状況やクラッシュのデータを提供元に送るかどうかの記載がありません。アプリ内の分析画面には、トークン数、速度、節約できたと推定されるコストが表示されます。",
          "プライバシーに関する声明は国を明記していません。連絡先ページには、オーストラリア・ビクトリア州カールトンの会社住所が載っています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Local by Base Computeと他のツールの比較",
        "content": [
          "これらのエージェントアプリもディレクトリに掲載されています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Local by Base Compute",
            "こんなときに": "ローカルモデル上のエージェントチームを、アプリごとの権限設定で使いたい",
            "価格": "価格の記載なし"
          },
          {
            "ツール": "[Turnstone](/ja/power-local-llm/turnstone-review)",
            "こんなときに": "自分のAIプランで、Ollamaも選べるエージェントが欲しい",
            "価格": "無料（クレジットとクラウドは任意）"
          },
          {
            "ツール": "[Rowboat](/ja/power-local-llm/rowboat-review)",
            "こんなときに": "Markdownのナレッジグラフを持つオープンソースのAI同僚が欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "こんなときに": "エージェントワークフロー向けのオーケストレーション基盤が欲しい",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Local by Base Computeは無料ですか？",
            "a": "読んだページには価格の記載がありません。提供元はアカウント不要でトークンごとの料金はないとしています。任意のクラウドモデルは自分のプロバイダーのキーを使い、そのプロバイダーが課金します。"
          },
          {
            "q": "Localはオフラインで使えますか？",
            "a": "提供元によれば、アプリとモデルのダウンロードには接続が必要ですが、そのあとはすべてオフラインで動作します。Web検索とクラウドモデルにはインターネットが必要です。PromptQuorumは検証していません。"
          },
          {
            "q": "Localはどのコンピュータで動きますか？",
            "a": "2026年12月17日のリリースノートによると、macOS 14以降のApple silicon搭載Mac、x64のWindows、x64またはarm64のLinuxです。Macのメール、カレンダー、メモ、リマインダーのコネクタと、一部のPCでの会議の文字起こしは、LinuxとWindowsではまだ使えません。"
          },
          {
            "q": "Localはオープンソースですか？",
            "a": "アプリは、ライセンスファイルのないリリース専用のGitHubリポジトリから配布されているため、PromptQuorumはソースコード非公開として掲載しています。推論サーバーのSuperfluidとエンジンのbaseRTは、別途Apache-2.0で公開されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Localは、メール、カレンダー、リサーチ、会議向けのエージェントチームを、オープンモデルで自分のMac、Windows、Linux上に動かしたい方に向いています。接続アプリごとに「読み取り・確認・実行」を設定できる点を評価する方が対象です。",
          "留意点：アプリがソースコード非公開であること、価格の記載がないこと、Web検索のクエリが外部サービスに送られること、読んだページにそのほかのテレメトリの記載がないこと、バージョンが1.0未満であること、PromptQuorumがどの機能も検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Localのサイト](https://www.basecompute.co/local) — 機能、対応環境、FAQ、モデルカタログ。",
          "[リリース0.2.1](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) — 対応環境、動作要件、LinuxとWindowsでまだ使えない機能。",
          "[プライバシーに関する声明](https://www.basecompute.co/local/privacy-statement) — Web検索と外部処理。",
          "[利用規約](https://www.basecompute.co/local/terms-of-service) — 外部のWeb検索サービス。",
          "[連絡先ページ](https://www.basecompute.co/contact) — 会社名と住所。",
          "[GitHubのSuperfluid](https://github.com/basecompute/superfluid) — 推論サーバーのライセンス。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットとアシスタントのアプリを並べて比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/local-by-base-compute-review-hero-zh.webp",
    "title": "Local by Base Compute 评测：在你自己电脑上运行开放模型的 AI 智能体团队",
    "seoTitle": "Local by Base Compute 评测：本地 AI 智能体",
    "intro": "Local 是 Base Compute 推出的桌面应用，为你提供一个管理者和一组负责邮件、日历、调研、幻灯片和会议的 AI 智能体。它在你自己的 Mac、Windows 或 Linux 电脑上运行开放模型。本评测涵盖模型、隐私限制、平台和许可。",
    "metaDescription": "Local by Base Compute 用开放模型在你的 Mac、Windows 或 Linux 电脑上运行管理者和 AI 智能体。网页搜索和云端模型为可选。已核查平台与隐私。",
    "twitterDescription": "Local by Base Compute 评测：负责邮件、日历和调研的 AI 智能体，在你自己的电脑上运行开放模型。已核查来源，未做实机测试。",
    "audience": "想让负责邮件、日历、调研和会议的 AI 智能体在自己电脑上运行，并想知道哪些部分留在本地、哪些功能仅限 Mac、应用要不要花钱的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "local by base compute review",
    "targetKeywords": [
      "local by base compute 评测",
      "base compute local 应用",
      "本地 ai 智能体 mac",
      "superfluid base compute",
      "本地 ai 智能体 windows linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local by Base Compute 是带有一个管理者和一组 AI 智能体的桌面应用，据开发方称，它们在你自己的电脑上运行开放模型。**它支持 Mac、Windows 和 Linux，应用本身为闭源。本评测基于开发方的网站和 GitHub 更新说明，没有做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Local by Base Compute 会在我的电脑上运行 AI 模型吗？",
        "answer": "据开发方称会：它会安装名为 Superfluid 的推理服务器，并选择适合你内存的模型。网页搜索经由第三方，云端模型为可选，因此部分请求可能会离开电脑。",
        "bullets": [
          "所读页面没有标价；开发方称无需账号，也不按 token 收费。",
          "Mac 需要 Apple silicon 和 macOS 14 或更高版本；Windows x64 和 Linux 从 0.2.1 版起支持。",
          "已读取的最新版本：0.2.1，发布于 2026年12月17日。"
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
        "label": "获取 Local by Base Compute",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-local-by-base-compute"
      },
      {
        "label": "AI 与限制",
        "anchor": "ai-and-limits"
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
            "text": "Local by Base Compute 是带有一个管理者和一组 AI 智能体的桌面应用，智能体在你自己的电脑上运行开放模型，网页搜索和云端模型是可选的附加项。"
          },
          {
            "type": "plain-terms",
            "text": "你与管理者聊天，较大的任务会交给负责邮件、日历、调研、幻灯片、会议和代码的智能体。每个智能体在行动前都会先询问，记忆保存在你的电脑上。"
          }
        ],
        "items": [
          "费用：所读页面没有标价；开发方称无需账号，也不按 token 收费。",
          "模型：由 Superfluid 在你电脑上提供的开放模型；可选用你自己的 OpenAI、Anthropic 或 OpenRouter 密钥使用云端模型。",
          "平台：Mac（Apple silicon）、Windows x64 和 Linux；部分连接器仅限 Mac。",
          "应用为闭源；推理服务器 Superfluid 和引擎 baseRT 采用 Apache-2.0。",
          "已读取的最新版本：0.2.1，发布于 2026年12月17日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Local by Base Compute",
        "content": [
          "**可从开发方网站下载 Local；GitHub 发布页列出了 Mac 磁盘映像、Windows 安装程序，以及 Linux 的 AppImage 和 .deb 软件包。**Windows 安装程序尚未代码签名，因此运行前 Windows SmartScreen 会先询问。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[basecompute.co/local](https://www.basecompute.co/local)"
          },
          {
            "项目": "下载",
            "链接": "[Local 下载](https://downloads.basecompute.co/local/latest)"
          },
          {
            "项目": "发布版本",
            "链接": "[Local 发布页](https://github.com/basecompute/local-releases/releases)"
          },
          {
            "项目": "隐私声明",
            "链接": "[Local 隐私声明](https://www.basecompute.co/local/privacy-statement)"
          },
          {
            "项目": "服务条款",
            "链接": "[Local 服务条款](https://www.basecompute.co/local/terms-of-service)"
          }
        ],
        "note": "还有几款互不相关的应用也叫 Local。本评测针对 Base Compute Pty. Ltd. 的应用。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Local by Base Compute"
        ],
        "rows": [
          {
            "项目": "版本",
            "Local by Base Compute": "0.2.1"
          },
          {
            "项目": "发布日期",
            "Local by Base Compute": "2026年12月17日"
          },
          {
            "项目": "许可证",
            "Local by Base Compute": "应用闭源；Superfluid 和 baseRT 为 Apache-2.0"
          },
          {
            "项目": "平台",
            "Local by Base Compute": "Mac（Apple silicon）、Windows x64、Linux"
          },
          {
            "项目": "价格",
            "Local by Base Compute": "未标价；无 token 费用"
          },
          {
            "项目": "本地模型",
            "Local by Base Compute": "通过 Superfluid 运行的开放模型"
          },
          {
            "项目": "开发方",
            "Local by Base Compute": "Base Compute Pty. Ltd.（澳大利亚）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-local-by-base-compute",
        "title": "Local by Base Compute 能做什么",
        "content": [
          "**Local 充当管理者，与你聊天，并把较大的任务交给一组智能体。**网站列出了负责邮件、日历、带来源的调研、幻灯片、会议纪要、财经简报，以及在你指定文件夹中写代码的智能体。",
          "**你可以按智能体、按已连接的应用分别设置：仅可读取、可以执行，还是必须先询问。**据更新说明，连接器涵盖 Mac 上的邮件、日历、备忘录和提醒事项、文件夹、网页、Outlook、Notion、Obsidian 和 Slack，另有通过 MCP 接入的 Linear、GitHub 等。",
          "智能体可以按计划运行，记忆可以查看和编辑。在 Fleet Mode 下，一台电脑提供大模型，你其他电脑上的 Local 都可以使用。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**Local 会安装自己的推理服务器 Superfluid，并推荐适合你电脑内存的模型。**模型目录列出了 Qwen、Llama、Gemma、Mistral、Phi、DeepSeek 和 Whisper 等开放模型。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "本地模型",
            "项目方说明": "Superfluid 按内存选择模型",
            "限制": "内存决定能运行什么"
          },
          {
            "项目": "Windows 和 Linux",
            "项目方说明": "通过 llama.cpp 的 GGUF 模型；AMD Strix 上用 baseRT",
            "限制": "连接器比 Mac 少"
          },
          {
            "项目": "云端模型",
            "项目方说明": "你自己的 OpenAI、Anthropic 或 OpenRouter 密钥",
            "限制": "提示词会离开电脑"
          },
          {
            "项目": "网页搜索",
            "项目方说明": "经由 Tavily；可关闭",
            "限制": "搜索查询会离开电脑"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据开发方称，聊天、智能体、文档和记忆都保存在你的电脑上，隐私声明涉及的是可选的外部处理。**PromptQuorum 于 2026年12月22日 阅读了网站、隐私声明和更新说明，没有检查网络流量。"
        ],
        "items": [
          "据隐私声明，网页搜索的查询会发送给 Tavily，对方可能保留；Base Compute 的授权人员可能有权访问，处理也可能发生在你所在国家之外。网页搜索可在设置中关闭。",
          "云端模型为可选：使用你自己的密钥时，提示词会发送给该服务商。网站还列出一个区域服务商选项，据开发方称可使推理留在某个司法辖区内。",
          "经你允许，智能体可以读取并操作已连接的应用，如邮件和日历；据开发方称，除非你把某个应用设为“始终执行”，否则它们会先询问再行动。",
          "所读页面没有说明应用是否会向开发方发送使用数据或崩溃数据。应用内的分析界面显示 token 数、速度和估算节省的成本。",
          "隐私声明没有写明国家；联系页面给出了位于澳大利亚维多利亚州卡尔顿的公司地址。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Local by Base Compute 与其他工具对比",
        "content": [
          "以下智能体应用同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Local by Base Compute",
            "适合选它的情况": "想在本地模型上用一组智能体，并按应用设置权限",
            "价格": "未标价"
          },
          {
            "工具": "[Turnstone](/zh/power-local-llm/turnstone-review)",
            "适合选它的情况": "想用自己的 AI 订阅运行智能体，并可选 Ollama",
            "价格": "免费；积分和云端为可选"
          },
          {
            "工具": "[Rowboat](/zh/power-local-llm/rowboat-review)",
            "适合选它的情况": "想要带 Markdown 知识图谱的开源 AI 同事",
            "价格": "免费"
          },
          {
            "工具": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "适合选它的情况": "想要用于智能体工作流的编排框架",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Local by Base Compute 免费吗？",
            "a": "所读页面没有标价。开发方称无需账号，也不按 token 收费。可选的云端模型使用你自己的服务商密钥，由该服务商计费。"
          },
          {
            "q": "Local 可以离线使用吗？",
            "a": "据开发方称可以：下载应用和模型时需要联网，之后一切都离线运行。网页搜索和云端模型需要联网。PromptQuorum 没有测试这一点。"
          },
          {
            "q": "Local 可以在哪些电脑上运行？",
            "a": "据 2026年12月17日 的更新说明，可在 macOS 14 或更高版本、搭载 Apple silicon 的 Mac，x64 的 Windows，以及 x64 或 arm64 的 Linux 上运行。Mac 的邮件、日历、备忘录和提醒事项连接器，以及部分电脑上的会议转写，在 Linux 和 Windows 上暂时还没有。"
          },
          {
            "q": "Local 是开源的吗？",
            "a": "应用是从一个仅用于发布版本、没有许可证文件的 GitHub 仓库分发的，因此 PromptQuorum 将其列为闭源。推理服务器 Superfluid 和引擎 baseRT 另行以 Apache-2.0 发布。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Local 适合想让负责邮件、日历、调研和会议的智能体团队，用开放模型在自己 Mac、Windows 或 Linux 上运行，并喜欢按已连接应用设置“读取、询问或执行”的用户。",
          "保留意见：应用闭源；没有标价；网页搜索会把查询发送给第三方；所读页面没有涵盖其他遥测；版本低于 1.0；PromptQuorum 没有测试任何功能。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Local 网站](https://www.basecompute.co/local) — 功能、平台、常见问题和模型目录。",
          "[0.2.1 版发布说明](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) — 平台、系统要求，以及 Linux 和 Windows 上尚缺的功能。",
          "[隐私声明](https://www.basecompute.co/local/privacy-statement) — 网页搜索与外部处理。",
          "[服务条款](https://www.basecompute.co/local/terms-of-service) — 第三方网页搜索。",
          "[联系页面](https://www.basecompute.co/contact) — 公司名称和地址。",
          "[GitHub 上的 Superfluid](https://github.com/basecompute/superfluid) — 推理服务器的许可证。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天和助手应用并排对比。",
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
    "heroImage": "/images/local-by-base-compute-review-hero-pt.webp",
    "title": "Análise do Local by Base Compute: uma equipe de agentes de IA que executa modelos abertos no seu computador",
    "seoTitle": "Análise do Local by Base Compute: agentes de IA locais",
    "intro": "O Local é um app de desktop da Base Compute que dá a você um gerente e uma equipe de agentes de IA para e-mail, agenda, pesquisa, apresentações e reuniões. Ele executa modelos abertos no seu próprio Mac, Windows ou Linux. Esta análise cobre modelos, limites de privacidade, plataformas e licença.",
    "metaDescription": "O Local by Base Compute executa um gerente e agentes de IA com modelos abertos no seu Mac, Windows ou Linux. Busca na web e modelos na nuvem são opcionais. Plataformas e privacidade verificadas.",
    "twitterDescription": "Análise do Local by Base Compute: agentes de IA para e-mail, agenda e pesquisa que executam modelos abertos no seu computador. Fontes verificadas, sem teste prático.",
    "audience": "Pessoas que querem agentes de IA para e-mail, agenda, pesquisa e reuniões rodando no próprio computador e que querem saber o que fica local, quais recursos são só para Mac e quanto o app custa.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "local by base compute review",
    "targetKeywords": [
      "análise local by base compute",
      "base compute local app",
      "agentes de ia locais mac",
      "superfluid base compute",
      "agentes de ia locais windows linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Local by Base Compute é um app de desktop com um gerente e uma equipe de agentes de IA que, segundo o fornecedor, executam modelos abertos no seu próprio computador.** Ele roda em Mac, Windows e Linux, e o app em si é de código fechado. Esta análise se baseia no site do fornecedor e nas notas de versão do GitHub, não em um teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Local by Base Compute executa seus modelos de IA no meu computador?",
        "answer": "Segundo o fornecedor, sim: ele instala um servidor de inferência chamado Superfluid e escolhe um modelo que cabe na sua memória. A busca na web passa por um terceiro e os modelos na nuvem são opcionais, então algumas solicitações podem sair do computador.",
        "bullets": [
          "As páginas lidas não listam preço; segundo o fornecedor, não há conta nem tarifa por token.",
          "O Mac exige Apple silicon e macOS 14 ou superior; Windows x64 e Linux são compatíveis a partir da versão 0.2.1.",
          "Última versão lida: 0.2.1, lançada em 17 de dezembro de 2026."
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
        "label": "Obter o Local by Base Compute",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-local-by-base-compute"
      },
      {
        "label": "IA e limites",
        "anchor": "ai-and-limits"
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
            "text": "O Local by Base Compute é um app de desktop com um gerente e uma equipe de agentes de IA que executam modelos abertos no seu próprio computador, com busca na web e modelos na nuvem como extras opcionais."
          },
          {
            "type": "plain-terms",
            "text": "Você conversa com um gerente, que repassa os trabalhos maiores a agentes de e-mail, agenda, pesquisa, apresentações, reuniões e código. Cada agente pergunta antes de agir, e a memória fica guardada no seu computador."
          }
        ],
        "items": [
          "Custo: as páginas lidas não listam preço; segundo o fornecedor, não há conta nem tarifa por token.",
          "Modelos: modelos abertos servidos pelo Superfluid no seu computador; modelos na nuvem opcionais com sua própria chave da OpenAI, Anthropic ou OpenRouter.",
          "Plataformas: Mac (Apple silicon), Windows x64 e Linux; alguns conectores são só para Mac.",
          "App de código fechado; o servidor de inferência Superfluid e o mecanismo baseRT são Apache-2.0.",
          "Última versão lida: 0.2.1, lançada em 17 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Local by Base Compute",
        "content": [
          "**Baixe o Local no site do fornecedor; a página de versões do GitHub lista a imagem de disco do Mac, o instalador do Windows e os pacotes AppImage e .deb do Linux.** O instalador do Windows ainda não é assinado, então o Windows SmartScreen pergunta antes de executá-lo."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[basecompute.co/local](https://www.basecompute.co/local)"
          },
          {
            "Item": "Download",
            "Link": "[Download do Local](https://downloads.basecompute.co/local/latest)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões do Local](https://github.com/basecompute/local-releases/releases)"
          },
          {
            "Item": "Declaração de privacidade",
            "Link": "[Declaração de privacidade do Local](https://www.basecompute.co/local/privacy-statement)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos de serviço do Local](https://www.basecompute.co/local/terms-of-service)"
          }
        ],
        "note": "Vários apps sem relação também se chamam Local. Esta análise trata do app da Base Compute Pty. Ltd."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Local by Base Compute"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Local by Base Compute": "0.2.1"
          },
          {
            "Atributo": "Lançada",
            "Local by Base Compute": "17 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Local by Base Compute": "App de código fechado; Superfluid e baseRT Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Local by Base Compute": "Mac (Apple silicon), Windows x64, Linux"
          },
          {
            "Atributo": "Preço",
            "Local by Base Compute": "Sem preço listado; sem tarifa por token"
          },
          {
            "Atributo": "Modelos locais",
            "Local by Base Compute": "Modelos abertos via Superfluid"
          },
          {
            "Atributo": "Criador",
            "Local by Base Compute": "Base Compute Pty. Ltd., Austrália"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-local-by-base-compute",
        "title": "O que o Local by Base Compute faz",
        "content": [
          "**O Local funciona como um gerente que conversa com você e repassa os trabalhos maiores a uma equipe de agentes.** O site cita agentes para e-mail, agenda, pesquisa com fontes, apresentações, notas de reuniões, resumos financeiros e código em uma pasta que você escolhe.",
          "**Você decide, por agente e por app conectado, se ele pode ler, pode agir ou precisa perguntar antes.** Segundo as notas de versão, os conectores cobrem Mail, Calendário, Notas e Lembretes em um Mac, pastas, a web, Outlook, Notion, Obsidian e Slack, além de Linear, GitHub e outros via MCP.",
          "Os agentes podem rodar em um horário programado, e a memória pode ser vista e editada. No modo Fleet, um computador serve um modelo grande que o Local pode usar nas suas outras máquinas."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**O Local instala o Superfluid, seu próprio servidor de inferência, e recomenda modelos que cabem na memória do seu computador.** O catálogo lista modelos abertos como Qwen, Llama, Gemma, Mistral, Phi, DeepSeek e Whisper."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos locais",
            "Segundo o projeto": "O Superfluid escolhe um modelo conforme a memória",
            "Limite": "A memória decide o que cabe"
          },
          {
            "Item": "Windows e Linux",
            "Segundo o projeto": "Modelos GGUF via llama.cpp; baseRT em AMD Strix",
            "Limite": "Menos conectores que no Mac"
          },
          {
            "Item": "Modelos na nuvem",
            "Segundo o projeto": "Sua chave da OpenAI, Anthropic ou OpenRouter",
            "Limite": "Os prompts saem do computador"
          },
          {
            "Item": "Busca na web",
            "Segundo o projeto": "Via Tavily; pode ser desativada",
            "Limite": "As consultas saem do computador"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o fornecedor, conversas, agentes, documentos e memória ficam guardados no seu computador, e a declaração de privacidade trata do processamento externo opcional.** A PromptQuorum leu o site, a declaração de privacidade e as notas de versão em 22 de dezembro de 2026 e não inspecionou o tráfego de rede."
        ],
        "items": [
          "Segundo a declaração de privacidade, as consultas da busca na web vão para o Tavily, que pode retê-las; funcionários autorizados da Base Compute podem ter acesso, e o processamento pode ocorrer fora do seu país. A busca na web pode ser desativada nas configurações.",
          "Os modelos na nuvem são opcionais: com sua própria chave, os prompts vão para esse provedor. O site também lista uma opção de provedor regional que, segundo o fornecedor, mantém a inferência dentro de uma jurisdição.",
          "Os agentes podem ler e agir em apps conectados, como e-mail e agenda, quando você permite; segundo o fornecedor, eles perguntam antes de agir, a menos que você configure um app como «sempre agir».",
          "As páginas lidas não dizem se o app envia dados de uso ou de falhas ao fornecedor. A tela de análise do app mostra tokens, velocidade e custo estimado economizado.",
          "A declaração de privacidade não cita nenhum país; a página de contato traz um endereço da empresa em Carlton, Victoria, Austrália."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Local by Base Compute x alternativas",
        "content": [
          "Estes apps de agentes também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Local by Base Compute",
            "Escolha quando": "Você quer uma equipe de agentes sobre um modelo local com permissões por app",
            "Preço": "Sem preço listado"
          },
          {
            "Ferramenta": "[Turnstone](/pt/power-local-llm/turnstone-review)",
            "Escolha quando": "Você quer agentes com seu próprio plano de IA e Ollama como opção",
            "Preço": "Grátis; créditos e nuvem opcionais"
          },
          {
            "Ferramenta": "[Rowboat](/pt/power-local-llm/rowboat-review)",
            "Escolha quando": "Você quer um colega de IA de código aberto com grafo de conhecimento em Markdown",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Escolha quando": "Você quer um framework de orquestração para fluxos de agentes",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Local by Base Compute é gratuito?",
            "a": "As páginas lidas não listam preço. Segundo o fornecedor, não há conta nem tarifa por token. Os modelos na nuvem opcionais usam a sua própria chave do provedor e são cobrados por ele."
          },
          {
            "q": "O Local funciona offline?",
            "a": "Segundo o fornecedor, sim: é preciso conexão para baixar o app e um modelo, e depois tudo roda offline. A busca na web e os modelos na nuvem precisam de internet. A PromptQuorum não testou isso."
          },
          {
            "q": "Em quais computadores o Local roda?",
            "a": "Em um Mac com Apple silicon e macOS 14 ou superior, no Windows x64 e no Linux x64 ou arm64, segundo as notas de versão de 17 de dezembro de 2026. Os conectores de Mail, Calendário, Notas e Lembretes do Mac e a transcrição de reuniões em alguns computadores ainda não estão disponíveis no Linux e no Windows."
          },
          {
            "q": "O Local é de código aberto?",
            "a": "O app é distribuído a partir de um repositório do GitHub só de versões, sem arquivo de licença, por isso a PromptQuorum o lista como de código fechado. O Superfluid e o baseRT, servidor de inferência e mecanismo, são publicados separadamente sob Apache-2.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Local combina com quem quer uma equipe de agentes para e-mail, agenda, pesquisa e reuniões que execute modelos abertos no próprio Mac, Windows ou Linux e gosta de uma configuração de ler, perguntar ou agir por app conectado.",
          "As ressalvas: o app é de código fechado, nenhum preço é listado, a busca na web envia consultas a um terceiro, as páginas lidas não cobrem outra telemetria, a versão é anterior à 1.0 e a PromptQuorum não testou nenhum recurso."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Local](https://www.basecompute.co/local) — recursos, plataformas, perguntas frequentes e catálogo de modelos.",
          "[Versão 0.2.1](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) — plataformas, requisitos e o que ainda falta no Linux e no Windows.",
          "[Declaração de privacidade](https://www.basecompute.co/local/privacy-statement) — busca na web e processamento externo.",
          "[Termos de serviço](https://www.basecompute.co/local/terms-of-service) — busca na web de terceiros.",
          "[Página de contato](https://www.basecompute.co/contact) — nome e endereço da empresa.",
          "[Superfluid no GitHub](https://github.com/basecompute/superfluid) — licença do servidor de inferência."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Assistentes de chat de IA local comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat e assistentes lado a lado.",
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
    "heroImage": "/images/local-by-base-compute-review-hero-ar.webp",
    "title": "مراجعة Local by Base Compute: فريق وكلاء ذكاء اصطناعي يشغّل نماذج مفتوحة على حاسوبك",
    "seoTitle": "مراجعة Local by Base Compute: وكلاء ذكاء اصطناعي محليون",
    "intro": "Local تطبيق سطح مكتب من Base Compute يمنحك مديرًا وفريقًا من وكلاء الذكاء الاصطناعي للبريد والتقويم والبحث والعروض التقديمية والاجتماعات. يشغّل نماذج مفتوحة على حاسوبك الخاص بنظام Mac أو Windows أو Linux. تغطي هذه المراجعة النماذج وحدود الخصوصية والمنصات والترخيص.",
    "metaDescription": "يشغّل Local by Base Compute مديرًا ووكلاء ذكاء اصطناعي بنماذج مفتوحة على حاسوبك بنظام Mac أو Windows أو Linux. البحث في الويب والنماذج السحابية اختياريان. تم التحقق من المنصات والخصوصية.",
    "twitterDescription": "مراجعة Local by Base Compute: وكلاء ذكاء اصطناعي للبريد والتقويم والبحث يشغّلون نماذج مفتوحة على حاسوبك. تم التحقق من المصادر دون اختبار عملي.",
    "audience": "من يريدون وكلاء ذكاء اصطناعي للبريد والتقويم والبحث والاجتماعات يعملون على حاسوبهم الخاص، ويريدون معرفة ما يبقى محليًا وأي الميزات خاصة بنظام Mac وكم يكلّف التطبيق.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "local by base compute review",
    "targetKeywords": [
      "مراجعة local by base compute",
      "تطبيق base compute local",
      "وكلاء ذكاء اصطناعي محليون mac",
      "superfluid base compute",
      "وكلاء ذكاء اصطناعي محليون windows linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local by Base Compute تطبيق سطح مكتب بمدير وفريق من وكلاء الذكاء الاصطناعي، وتقول الجهة المطوّرة إنهم يشغّلون نماذج مفتوحة على حاسوبك الخاص.** يعمل على Mac وWindows وLinux، والتطبيق نفسه مغلق المصدر. تستند هذه المراجعة إلى موقع الجهة المطوّرة وملاحظات الإصدار على GitHub، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Local by Base Compute نماذج الذكاء الاصطناعي على حاسوبي؟",
        "answer": "بحسب الجهة المطوّرة، نعم: يثبّت خادم استدلال اسمه Superfluid ويختار نموذجًا يناسب ذاكرتك. يمر البحث في الويب عبر طرف ثالث والنماذج السحابية اختيارية، لذا قد تغادر بعض الطلبات الحاسوب.",
        "bullets": [
          "لا يُذكر سعر في الصفحات المقروءة؛ وتقول الجهة المطوّرة إنه لا يوجد حساب ولا رسوم لكل رمز.",
          "يحتاج Mac إلى Apple silicon وmacOS 14 أو أحدث؛ ويُدعم Windows x64 وLinux ابتداءً من الإصدار 0.2.1.",
          "آخر إصدار قُرئ: 0.2.1، صدر في 17 ديسمبر 2026."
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
        "label": "الحصول على Local by Base Compute",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-local-by-base-compute"
      },
      {
        "label": "الذكاء الاصطناعي والحدود",
        "anchor": "ai-and-limits"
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
            "text": "Local by Base Compute تطبيق سطح مكتب بمدير وفريق من وكلاء الذكاء الاصطناعي يشغّلون نماذج مفتوحة على حاسوبك، مع البحث في الويب والنماذج السحابية كإضافات اختيارية."
          },
          {
            "type": "plain-terms",
            "text": "تدردش مع مدير يحيل المهام الأكبر إلى وكلاء للبريد والتقويم والبحث والعروض التقديمية والاجتماعات والبرمجة. يسأل كل وكيل قبل أن يتصرف، وتُحفظ الذاكرة على حاسوبك."
          }
        ],
        "items": [
          "التكلفة: لا يُذكر سعر في الصفحات المقروءة؛ وتقول الجهة المطوّرة إنه لا يوجد حساب ولا رسوم لكل رمز.",
          "النماذج: نماذج مفتوحة يقدّمها Superfluid على حاسوبك؛ ونماذج سحابية اختيارية بمفتاحك الخاص من OpenAI أو Anthropic أو OpenRouter.",
          "المنصات: Mac (Apple silicon) وWindows x64 وLinux؛ وبعض الموصلات خاصة بنظام Mac.",
          "التطبيق مغلق المصدر؛ أما خادم الاستدلال Superfluid والمحرك baseRT فبترخيص Apache-2.0.",
          "آخر إصدار قُرئ: 0.2.1، صدر في 17 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Local by Base Compute",
        "content": [
          "**نزّل Local من موقع الجهة المطوّرة؛ وتعرض صفحة إصدارات GitHub صورة قرص Mac ومثبّت Windows وحزم Linux بصيغتي AppImage و.deb.** مثبّت Windows غير موقَّع رقميًا بعد، لذا يسأل Windows SmartScreen قبل تشغيله."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[basecompute.co/local](https://www.basecompute.co/local)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[تنزيل Local](https://downloads.basecompute.co/local/latest)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات Local](https://github.com/basecompute/local-releases/releases)"
          },
          {
            "البند": "بيان الخصوصية",
            "الرابط": "[بيان خصوصية Local](https://www.basecompute.co/local/privacy-statement)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط خدمة Local](https://www.basecompute.co/local/terms-of-service)"
          }
        ],
        "note": "هناك عدة تطبيقات لا علاقة بينها تحمل أيضًا اسم Local. تتناول هذه المراجعة تطبيق Base Compute Pty. Ltd."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Local by Base Compute"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Local by Base Compute": "0.2.1"
          },
          {
            "البند": "تاريخ الإصدار",
            "Local by Base Compute": "17 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Local by Base Compute": "التطبيق مغلق المصدر؛ Superfluid وbaseRT بترخيص Apache-2.0"
          },
          {
            "البند": "المنصة",
            "Local by Base Compute": "Mac (Apple silicon) وWindows x64 وLinux"
          },
          {
            "البند": "السعر",
            "Local by Base Compute": "لا سعر مذكور؛ بلا رسوم لكل رمز"
          },
          {
            "البند": "النماذج المحلية",
            "Local by Base Compute": "نماذج مفتوحة عبر Superfluid"
          },
          {
            "البند": "الجهة المطوّرة",
            "Local by Base Compute": "Base Compute Pty. Ltd. (أستراليا)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-local-by-base-compute",
        "title": "ما الذي يفعله Local by Base Compute",
        "content": [
          "**يعمل Local مديرًا يدردش معك ويحيل المهام الأكبر إلى فريق من الوكلاء.** يذكر الموقع وكلاء للبريد والتقويم والبحث مع المصادر والعروض التقديمية وملاحظات الاجتماعات والملخصات المالية والبرمجة في مجلد تختاره.",
          "**تحدد لكل وكيل ولكل تطبيق متصل هل يجوز له القراءة فقط، أو التنفيذ، أو أن يسأل أولًا.** بحسب ملاحظات الإصدار، تغطي الموصلات البريد والتقويم والملاحظات والتذكيرات على Mac والمجلدات والويب وOutlook وNotion وObsidian وSlack، إضافةً إلى Linear وGitHub وغيرها عبر MCP.",
          "يمكن تشغيل الوكلاء وفق جدول زمني، ويمكنك عرض الذاكرة وتعديلها. في وضع Fleet يقدّم حاسوب واحد نموذجًا كبيرًا يستطيع Local على أجهزتك الأخرى استخدامه."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**يثبّت Local خادم الاستدلال الخاص به Superfluid ويوصي بنماذج تناسب ذاكرة حاسوبك.** يعرض الفهرس نماذج مفتوحة مثل Qwen وLlama وGemma وMistral وPhi وDeepSeek وWhisper."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "النماذج المحلية",
            "ما يذكره المشروع": "يختار Superfluid نموذجًا بحسب الذاكرة",
            "الحد": "الذاكرة تحدد ما يناسب"
          },
          {
            "البند": "Windows وLinux",
            "ما يذكره المشروع": "نماذج GGUF عبر llama.cpp؛ وbaseRT على AMD Strix",
            "الحد": "موصلات أقل من Mac"
          },
          {
            "البند": "النماذج السحابية",
            "ما يذكره المشروع": "مفتاحك من OpenAI أو Anthropic أو OpenRouter",
            "الحد": "المطالبات تغادر الحاسوب"
          },
          {
            "البند": "البحث في الويب",
            "ما يذكره المشروع": "عبر Tavily؛ يمكن إيقافه",
            "الحد": "استعلامات البحث تغادر الحاسوب"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**تقول الجهة المطوّرة إن المحادثات والوكلاء والمستندات والذاكرة تُحفظ على حاسوبك، وإن بيان الخصوصية يتناول المعالجة الخارجية الاختيارية.** قرأت PromptQuorum الموقع وبيان الخصوصية وملاحظات الإصدار في 22 ديسمبر 2026 ولم تفحص حركة الشبكة."
        ],
        "items": [
          "بحسب بيان الخصوصية، تُرسل استعلامات البحث في الويب إلى Tavily التي قد تحتفظ بها؛ وقد يطّلع عليها موظفون مخوّلون في Base Compute، وقد تجري المعالجة خارج بلدك. يمكن إيقاف البحث في الويب من الإعدادات.",
          "النماذج السحابية اختيارية: بمفتاحك الخاص تذهب المطالبات إلى ذلك المزود. ويذكر الموقع أيضًا خيار مزود إقليمي يُبقي الاستدلال داخل نطاق قضائي، بحسب الجهة المطوّرة.",
          "يمكن للوكلاء القراءة والتصرف في التطبيقات المتصلة مثل البريد والتقويم إذا سمحت بذلك؛ وتقول الجهة المطوّرة إنهم يسألون قبل التصرف ما لم تضبط تطبيقًا على «التنفيذ دائمًا».",
          "لا تذكر الصفحات المقروءة ما إذا كان التطبيق يرسل بيانات الاستخدام أو الأعطال إلى الجهة المطوّرة. وتعرض شاشة التحليلات في التطبيق الرموز والسرعة والتكلفة المقدّرة التي تم توفيرها.",
          "لا يذكر بيان الخصوصية أي بلد؛ وتعطي صفحة الاتصال عنوان شركة في كارلتون بولاية فيكتوريا في أستراليا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Local by Base Compute مقابل البدائل",
        "content": [
          "هذه تطبيقات الوكلاء مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Local by Base Compute",
            "اختَرها عندما": "تريد فريق وكلاء على نموذج محلي مع أذونات لكل تطبيق",
            "السعر": "لا سعر مذكور"
          },
          {
            "الأداة": "[Turnstone](/ar/power-local-llm/turnstone-review)",
            "اختَرها عندما": "تريد وكلاء بخطة الذكاء الاصطناعي الخاصة بك مع Ollama كخيار",
            "السعر": "مجاني؛ الأرصدة والسحابة اختياريان"
          },
          {
            "الأداة": "[Rowboat](/ar/power-local-llm/rowboat-review)",
            "اختَرها عندما": "تريد زميل ذكاء اصطناعي مفتوح المصدر بمخطط معرفة بصيغة Markdown",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "اختَرها عندما": "تريد إطار تنسيق لمسارات عمل الوكلاء",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Local by Base Compute مجاني؟",
            "a": "لا تذكر الصفحات المقروءة سعرًا. وتقول الجهة المطوّرة إنه لا يوجد حساب ولا رسوم لكل رمز. تستخدم النماذج السحابية الاختيارية مفتاح المزود الخاص بك ويحاسبك عليها ذلك المزود."
          },
          {
            "q": "هل يعمل Local دون اتصال؟",
            "a": "تقول الجهة المطوّرة نعم: تحتاج إلى اتصال لتنزيل التطبيق ونموذج، وبعد ذلك يعمل كل شيء دون اتصال. يحتاج البحث في الويب والنماذج السحابية إلى الإنترنت. لم تختبر PromptQuorum ذلك."
          },
          {
            "q": "على أي حواسيب يعمل Local؟",
            "a": "على Mac بمعالج Apple silicon وmacOS 14 أو أحدث، وعلى Windows بمعمارية x64، وعلى Linux بمعمارية x64 أو arm64، بحسب ملاحظات إصدار 17 ديسمبر 2026. موصلات البريد والتقويم والملاحظات والتذكيرات على Mac ونسخ الاجتماعات على بعض الحواسيب غير متاحة بعد على Linux وWindows."
          },
          {
            "q": "هل Local مفتوح المصدر؟",
            "a": "يُوزَّع التطبيق من مستودع GitHub مخصص للإصدارات فقط وبلا ملف ترخيص، لذا تدرجه PromptQuorum مغلق المصدر. أما Superfluid وbaseRT، أي خادم الاستدلال والمحرك، فيُنشران منفصلين بترخيص Apache-2.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Local من يريدون فريق وكلاء للبريد والتقويم والبحث والاجتماعات يشغّل نماذج مفتوحة على Mac أو Windows أو Linux الخاص بهم، ويستحسنون إعداد «قراءة أو سؤال أو تنفيذ» لكل تطبيق متصل.",
          "التحفظات: التطبيق مغلق المصدر، ولا يُذكر سعر، والبحث في الويب يرسل الاستعلامات إلى طرف ثالث، ولا تتناول الصفحات المقروءة أي قياس عن بُعد آخر، والإصدار أقل من 1.0، ولم تختبر PromptQuorum أي ميزة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Local](https://www.basecompute.co/local) — الميزات والمنصات والأسئلة الشائعة وفهرس النماذج.",
          "[الإصدار 0.2.1](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) — المنصات والمتطلبات وما ينقص بعد على Linux وWindows.",
          "[بيان الخصوصية](https://www.basecompute.co/local/privacy-statement) — البحث في الويب والمعالجة الخارجية.",
          "[شروط الخدمة](https://www.basecompute.co/local/terms-of-service) — البحث في الويب عبر طرف ثالث.",
          "[صفحة الاتصال](https://www.basecompute.co/contact) — اسم الشركة وعنوانها.",
          "[Superfluid على GitHub](https://github.com/basecompute/superfluid) — ترخيص خادم الاستدلال."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة مساعدات الدردشة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات الدردشة والمساعدات جنبًا إلى جنب.",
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
    "heroImage": "/images/local-by-base-compute-review-hero-ko.webp",
    "title": "Local by Base Compute 리뷰: 오픈 모델을 내 컴퓨터에서 실행하는 AI 에이전트 팀",
    "seoTitle": "Local by Base Compute 리뷰: 로컬 AI 에이전트",
    "intro": "Local은 Base Compute가 만든 데스크톱 앱으로, 메일, 일정, 리서치, 슬라이드, 회의를 맡는 관리자와 AI 에이전트 팀을 제공합니다. 오픈 모델을 내 Mac, Windows, Linux 컴퓨터에서 실행합니다. 이 리뷰는 모델, 개인정보 한계, 플랫폼, 라이선스를 다룹니다.",
    "metaDescription": "Local by Base Compute는 관리자와 AI 에이전트를 오픈 모델로 Mac, Windows, Linux 컴퓨터에서 실행합니다. 웹 검색과 클라우드 모델은 선택 사항입니다. 플랫폼과 개인정보를 확인했습니다.",
    "twitterDescription": "Local by Base Compute 리뷰: 메일, 일정, 리서치용 AI 에이전트가 오픈 모델을 내 컴퓨터에서 실행합니다. 출처는 확인했지만 직접 테스트하지는 않았습니다.",
    "audience": "메일, 일정, 리서치, 회의용 AI 에이전트를 자기 컴퓨터에서 돌리고 싶고, 어느 부분이 로컬에 남는지, 어떤 기능이 Mac 전용인지, 비용이 얼마인지 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "local by base compute review",
    "targetKeywords": [
      "local by base compute 리뷰",
      "base compute local 앱",
      "로컬 ai 에이전트 mac",
      "superfluid base compute",
      "로컬 ai 에이전트 windows linux"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local by Base Compute는 관리자와 AI 에이전트 팀을 갖춘 데스크톱 앱으로, 제공사에 따르면 오픈 모델을 내 컴퓨터에서 실행합니다.** Mac, Windows, Linux에서 작동하며 앱 자체는 소스 비공개입니다. 이 리뷰는 제공사 웹사이트와 GitHub 릴리스 노트를 바탕으로 했으며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Local by Base Compute는 AI 모델을 내 컴퓨터에서 실행합니까?",
        "answer": "제공사에 따르면 그렇습니다. Superfluid라는 추론 서버를 설치하고 내 메모리에 맞는 모델을 고릅니다. 웹 검색은 제3자를 거치고 클라우드 모델은 선택 사항이므로 일부 요청은 컴퓨터 밖으로 나갈 수 있습니다.",
        "bullets": [
          "확인한 페이지에는 가격이 없으며, 제공사는 계정이 필요 없고 토큰당 요금도 없다고 밝힙니다.",
          "Mac은 Apple silicon과 macOS 14 이상이 필요하며, Windows x64와 Linux는 버전 0.2.1부터 지원합니다.",
          "확인한 최신 버전: 0.2.1(2026년 12월 17일 출시)."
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
        "label": "Local by Base Compute 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-local-by-base-compute"
      },
      {
        "label": "AI와 한계",
        "anchor": "ai-and-limits"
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
            "text": "Local by Base Compute는 관리자와 AI 에이전트 팀이 오픈 모델을 내 컴퓨터에서 실행하는 데스크톱 앱이며, 웹 검색과 클라우드 모델은 선택 사항입니다."
          },
          {
            "type": "plain-terms",
            "text": "관리자와 채팅하면 큰 작업은 메일, 일정, 리서치, 슬라이드, 회의, 코드를 맡은 에이전트에게 넘어갑니다. 각 에이전트는 실행 전에 먼저 묻고, 메모리는 내 컴퓨터에 저장됩니다."
          }
        ],
        "items": [
          "비용: 확인한 페이지에는 가격이 없으며, 제공사는 계정이 필요 없고 토큰당 요금도 없다고 밝힙니다.",
          "모델: Superfluid가 내 컴퓨터에서 제공하는 오픈 모델이며, 선택적으로 내 OpenAI, Anthropic, OpenRouter 키로 클라우드 모델을 쓸 수 있습니다.",
          "플랫폼: Mac(Apple silicon), Windows x64, Linux이며 일부 커넥터는 Mac 전용입니다.",
          "앱은 소스 비공개이고, 추론 서버 Superfluid와 엔진 baseRT는 Apache-2.0입니다.",
          "확인한 최신 버전: 0.2.1(2026년 12월 17일 출시)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Local by Base Compute 받기",
        "content": [
          "**Local은 제공사 웹사이트에서 내려받습니다. GitHub 릴리스 페이지에는 Mac 디스크 이미지, Windows 설치 프로그램, Linux용 AppImage와 .deb 패키지가 나와 있습니다.** Windows 설치 프로그램은 아직 코드 서명이 되어 있지 않아 실행 전에 Windows SmartScreen이 확인을 요청합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[basecompute.co/local](https://www.basecompute.co/local)"
          },
          {
            "항목": "다운로드",
            "링크": "[Local 다운로드](https://downloads.basecompute.co/local/latest)"
          },
          {
            "항목": "릴리스",
            "링크": "[Local 릴리스](https://github.com/basecompute/local-releases/releases)"
          },
          {
            "항목": "개인정보 성명",
            "링크": "[Local 개인정보 성명](https://www.basecompute.co/local/privacy-statement)"
          },
          {
            "항목": "이용약관",
            "링크": "[Local 이용약관](https://www.basecompute.co/local/terms-of-service)"
          }
        ],
        "note": "Local이라는 이름의 관련 없는 앱이 여러 개 있습니다. 이 리뷰는 Base Compute Pty. Ltd.의 앱을 다룹니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Local by Base Compute"
        ],
        "rows": [
          {
            "항목": "버전",
            "Local by Base Compute": "0.2.1"
          },
          {
            "항목": "출시일",
            "Local by Base Compute": "2026년 12월 17일"
          },
          {
            "항목": "라이선스",
            "Local by Base Compute": "앱은 소스 비공개, Superfluid·baseRT는 Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Local by Base Compute": "Mac(Apple silicon), Windows x64, Linux"
          },
          {
            "항목": "가격",
            "Local by Base Compute": "가격 미표기, 토큰 요금 없음"
          },
          {
            "항목": "로컬 모델",
            "Local by Base Compute": "Superfluid를 통한 오픈 모델"
          },
          {
            "항목": "제작사",
            "Local by Base Compute": "Base Compute Pty. Ltd.(호주)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-local-by-base-compute",
        "title": "Local by Base Compute가 하는 일",
        "content": [
          "**Local은 사용자와 채팅하면서 큰 작업을 에이전트 팀에게 넘기는 관리자로 동작합니다.** 사이트에는 메일, 일정, 출처가 붙는 리서치, 슬라이드, 회의록, 금융 브리핑, 지정한 폴더 안의 코드를 맡는 에이전트가 나와 있습니다.",
          "**에이전트마다, 연결한 앱마다 읽기만 할지, 실행할 수 있게 할지, 먼저 물어보게 할지 정할 수 있습니다.** 릴리스 노트에 따르면 커넥터는 Mac의 메일, 캘린더, 메모, 미리 알림, 폴더, 웹, Outlook, Notion, Obsidian, Slack과 MCP를 통한 Linear, GitHub 등을 지원합니다.",
          "에이전트는 일정에 따라 실행할 수 있고, 메모리는 확인하고 수정할 수 있습니다. Fleet Mode에서는 한 컴퓨터가 큰 모델을 제공하고 다른 컴퓨터의 Local이 이를 사용할 수 있습니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**Local은 자체 추론 서버인 Superfluid를 설치하고 컴퓨터 메모리에 맞는 모델을 추천합니다.** 카탈로그에는 Qwen, Llama, Gemma, Mistral, Phi, DeepSeek, Whisper 같은 오픈 모델이 나와 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "Superfluid가 메모리에 맞는 모델 선택",
            "한계": "메모리가 실행 가능 여부를 결정"
          },
          {
            "항목": "Windows와 Linux",
            "프로젝트 설명": "llama.cpp의 GGUF 모델, AMD Strix는 baseRT",
            "한계": "Mac보다 커넥터가 적음"
          },
          {
            "항목": "클라우드 모델",
            "프로젝트 설명": "내 OpenAI·Anthropic·OpenRouter 키",
            "한계": "프롬프트가 컴퓨터 밖으로 나감"
          },
          {
            "항목": "웹 검색",
            "프로젝트 설명": "Tavily 경유, 끌 수 있음",
            "한계": "검색어가 컴퓨터 밖으로 나감"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**제공사에 따르면 채팅, 에이전트, 문서, 메모리는 내 컴퓨터에 저장되며, 개인정보 성명은 선택 사항인 외부 처리를 다룹니다.** PromptQuorum은 2026년 12월 22일에 사이트, 개인정보 성명, 릴리스 노트를 읽었으며 네트워크 트래픽은 점검하지 않았습니다."
        ],
        "items": [
          "개인정보 성명에 따르면 웹 검색어는 Tavily로 전송되어 보관될 수 있고, Base Compute의 권한 있는 직원이 접근할 수 있으며, 처리는 거주 국가 밖에서 이루어질 수 있습니다. 웹 검색은 설정에서 끌 수 있습니다.",
          "클라우드 모델은 선택 사항이며, 내 키를 쓰면 프롬프트가 해당 제공업체로 전송됩니다. 사이트에는 제공사에 따르면 추론을 특정 관할권 안에 두는 지역 제공업체 옵션도 나와 있습니다.",
          "허용하면 에이전트가 메일과 캘린더 같은 연결된 앱을 읽고 조작할 수 있으며, 제공사에 따르면 앱을 “항상 실행”으로 설정하지 않는 한 실행 전에 먼저 묻습니다.",
          "확인한 페이지에는 앱이 사용 데이터나 충돌 데이터를 제공사에 보내는지 나와 있지 않습니다. 앱 안의 분석 화면에는 토큰 수, 속도, 절감한 것으로 추정되는 비용이 표시됩니다.",
          "개인정보 성명에는 국가가 나와 있지 않으며, 연락처 페이지에는 호주 빅토리아주 칼턴의 회사 주소가 나와 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Local by Base Compute와 대안 비교",
        "content": [
          "다음 에이전트 앱도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Local by Base Compute",
            "이럴 때 선택": "로컬 모델 위에서 앱별 권한을 둔 에이전트 팀을 원할 때",
            "가격": "가격 미표기"
          },
          {
            "도구": "[Turnstone](/ko/power-local-llm/turnstone-review)",
            "이럴 때 선택": "내 AI 요금제로 에이전트를 쓰고 Ollama도 선택하고 싶을 때",
            "가격": "무료, 크레딧·클라우드는 선택"
          },
          {
            "도구": "[Rowboat](/ko/power-local-llm/rowboat-review)",
            "이럴 때 선택": "Markdown 지식 그래프를 갖춘 오픈소스 AI 동료를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "이럴 때 선택": "에이전트 워크플로용 오케스트레이션 프레임워크를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Local by Base Compute는 무료입니까?",
            "a": "확인한 페이지에는 가격이 없습니다. 제공사는 계정이 필요 없고 토큰당 요금도 없다고 밝힙니다. 선택 사항인 클라우드 모델은 내 제공업체 키를 사용하며 해당 제공업체가 요금을 청구합니다."
          },
          {
            "q": "Local은 오프라인에서 작동합니까?",
            "a": "제공사에 따르면 그렇습니다. 앱과 모델을 내려받을 때만 연결이 필요하고 그 뒤에는 모두 오프라인으로 실행됩니다. 웹 검색과 클라우드 모델에는 인터넷이 필요합니다. PromptQuorum은 이를 테스트하지 않았습니다."
          },
          {
            "q": "Local은 어떤 컴퓨터에서 실행됩니까?",
            "a": "2026년 12월 17일 릴리스 노트에 따르면 macOS 14 이상의 Apple silicon Mac, x64 Windows, x64 또는 arm64 Linux에서 실행됩니다. Mac의 메일, 캘린더, 메모, 미리 알림 커넥터와 일부 컴퓨터에서의 회의 전사는 아직 Linux와 Windows에서 쓸 수 없습니다."
          },
          {
            "q": "Local은 오픈소스입니까?",
            "a": "앱은 라이선스 파일이 없는 릴리스 전용 GitHub 저장소에서 배포되므로 PromptQuorum은 소스 비공개로 분류합니다. 추론 서버 Superfluid와 엔진 baseRT는 별도로 Apache-2.0으로 공개되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Local은 메일, 일정, 리서치, 회의용 에이전트 팀이 오픈 모델을 내 Mac, Windows, Linux에서 실행하기를 원하고, 연결한 앱마다 읽기·확인·실행을 설정하는 방식이 마음에 드는 분께 맞습니다.",
          "유의할 점은 앱이 소스 비공개라는 것, 가격이 표기되어 있지 않다는 것, 웹 검색어가 제3자에게 전송된다는 것, 확인한 페이지가 다른 텔레메트리를 다루지 않는다는 것, 버전이 1.0 미만이라는 것, PromptQuorum이 어떤 기능도 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Local 웹사이트](https://www.basecompute.co/local) — 기능, 플랫폼, FAQ, 모델 카탈로그.",
          "[릴리스 0.2.1](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) — 플랫폼, 요구 사항, Linux와 Windows에 아직 없는 기능.",
          "[개인정보 성명](https://www.basecompute.co/local/privacy-statement) — 웹 검색과 외부 처리.",
          "[이용약관](https://www.basecompute.co/local/terms-of-service) — 제3자 웹 검색.",
          "[연락처 페이지](https://www.basecompute.co/contact) — 회사 이름과 주소.",
          "[GitHub의 Superfluid](https://github.com/basecompute/superfluid) — 추론 서버 라이선스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅·어시스턴트 앱 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
