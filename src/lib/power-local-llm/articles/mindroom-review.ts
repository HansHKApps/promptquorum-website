// MindRoom Review: AI agents that live in Matrix chat rooms
// Slug: mindroom-review
// Sources (all read 2026-12-25, no hands-on testing): mindroom.chat, github.com/mindroom-ai/mindroom (README, release v2026.12.696 of
// 2026-12-25), docs.mindroom.chat (macOS app, privacy, terms, security posture). HQ: no country named on any page -> no flag.
// No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "MindRoom Quick Start Relays Your Chats via Its Server",
    "seoTitle": "MindRoom Quick Start Relays Your Chats via Its Server",
    "intro": "MindRoom is an open-source system that puts AI agents into Matrix chat rooms, with its own chat apps, described on its [website](https://mindroom.chat). The version reviewed is 2026.12.696, and its last update was on 25 December 2026. This review is based on the website, the repository and the documentation, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "MindRoom review: open-source AI agents in Matrix chat rooms. Which parts run on your computer, what the hosted server relays and how to self-host.",
    "twitterDescription": "MindRoom review: in the quick start your agents run locally, but a hosted Matrix server carries the chat messages.",
    "audience": "People who want to talk to their own agents from chat apps and care where the messages go.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "originalSource": "https://mindroom.chat/",
    "nugget": {
      "angle": "quick start relays chats through the hosted Matrix server",
      "fact": "In the quick start and the macOS app the agents run on your computer, while the hosted mindroom.chat Matrix server relays their chat messages.",
      "sourceUrl": "https://docs.mindroom.chat/installation/macos-app/",
      "readDate": "2026-12-25"
    },
    "primaryTerm": "MindRoom Review",
    "targetKeywords": [
      "MindRoom review",
      "mindroom agents",
      "mindroom matrix",
      "mindroom local model",
      "mindroom self-host",
      "mindroom privacy",
      "mindroom app"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Qwen 3.8"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MindRoom runs AI agents that you message like contacts, on Matrix and through bridges to other chat services.** **With the quick start they run on your computer, but your messages travel through the hosted mindroom.chat server.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does MindRoom keep everything on my computer?",
        "answer": "No, not in the quick start. The documentation says agents run on your Mac while the hosted mindroom.chat Matrix server relays their messages. Self-hosting the server is the documented alternative.",
        "bullets": [
          "Cloud or local models, including Ollama and llama.cpp.",
          "macOS app for Apple silicon, or one `uvx` command.",
          "Apache-2.0; one hosting folder is under BSL 1.1."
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
        "label": "Before You Install MindRoom",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is MindRoom?",
        "anchor": "what-is"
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
        "label": "Data Flow and Permissions",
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
            "text": "MindRoom is an open-source runtime in which each AI agent is a user on the Matrix chat network, with memory and tools."
          },
          {
            "type": "plain-terms",
            "text": "You chat with assistants in a messenger, and they can remember things, search your documents and act with the tools you allow."
          }
        ],
        "items": [
          "Quick start and macOS app use the hosted Matrix server for message relay.",
          "End-to-end encryption on Matrix is opt-in, according to the project.",
          "Version 2026.12.696, last update 25 December 2026.",
          "Releases appear very often, sometimes several in a day."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install MindRoom",
        "content": "**Decide first whether the hosted chat server is acceptable to you, and turn on end-to-end encryption if it is.**",
        "items": [
          "Not said up front: in unencrypted rooms the server operator can read message text, according to the [privacy policy](https://docs.mindroom.chat/privacy/).",
          "Encryption: end-to-end encryption protects message bodies but not metadata, and it is opt-in.",
          "Tools: the [security documentation](https://docs.mindroom.chat/architecture/security-posture/) calls a worker container the only security boundary between an agent and the MindRoom runtime.",
          "Model logins: a subscription login such as Codex is offered; check that provider's terms first. The same applies to chat bridges: check each service's terms.",
          "Alternatives: [Moltis](/power-local-llm/moltis-review), [QwenPaw](/power-local-llm/qwenpaw-review) or [OpenAgent](/power-local-llm/openagent-review)."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested MindRoom."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is MindRoom?",
        "content": [
          "**Every MindRoom agent is a user account on Matrix, an open chat standard.** You talk to it in MindRoom Chat or another Matrix client, and bridges bring the same agents to Slack, Telegram, WhatsApp and Discord.",
          "Agents and teams can share rooms with other people. The [project](https://github.com/mindroom-ai/mindroom) lists memory, voice messages and calls, a web dashboard and an OpenAI-compatible API."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "itemHeadings": true,
        "content": [
          "**Use the Homebrew cask on an Apple silicon Mac, or the `uvx` command on other computers.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS app",
            "How to get it": "`brew install --cask mindroom-ai/tap/mindroom` (Apple silicon, macOS 14+)"
          },
          {
            "Option": "Command line",
            "How to get it": "`uvx mindroom run` (needs uv and a model)"
          },
          {
            "Option": "Full self-host",
            "How to get it": "[mindroom-stack](https://github.com/mindroom-ai/mindroom-stack) with Docker Compose"
          },
          {
            "Option": "Chat clients",
            "How to get it": "[App Store](https://apps.apple.com/us/app/mindroom-ai/id6760272172) / [Google Play](https://play.google.com/store/apps/details?id=com.mindroom_ai.app&hl=en) / [web](https://chat.mindroom.chat)"
          },
          {
            "Option": "Website",
            "How to get it": "[mindroom.chat](https://mindroom.chat)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[docs.mindroom.chat/privacy](https://docs.mindroom.chat/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[mindroom-ai/mindroom](https://github.com/mindroom-ai/mindroom)"
          },
          {
            "Option": "Price and licence",
            "How to get it": "Free, Apache-2.0 (saas-platform folder: BSL 1.1)"
          },
          {
            "Option": "Last update",
            "How to get it": "25 December 2026 (version 2026.12.696)"
          }
        ],
        "note": "Version reviewed: 2026.12.696. The phone apps are chat clients; the agents run on the computer or server you set up."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**The project describes these capabilities.**"
        ],
        "items": [
          "**Tools:** more than a hundred integrations plus MCP servers, with one-tap approval for the actions you choose.",
          "**Memory:** people, preferences and context are stored on your disk and carried across conversations.",
          "**Voice:** voice messages are transcribed and agents can join voice calls.",
          "**Sandbox:** code can run in separate worker containers; the website says this is on by default only in the hosted service.",
          "**Deployment:** from one laptop to Kubernetes with Helm charts."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**Chat content and model requests are separate paths.** Messages go through the Matrix server you use; the text an agent processes goes to the model provider you pick, or stays on the machine with a local model.",
          "The macOS app offers built-in local models by memory size, from Qwen 3.5 2B on 8 to 15 GB up to Qwen 3.8 27B from 32 GB, with an 8,192-token local context."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "We did not inspect network traffic or verify the encryption."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Runs on",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Moltis](/power-local-llm/moltis-review)",
            "Runs on": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Single-binary agent server with its own web interface; the project calls it alpha"
          },
          {
            "App": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Runs on": "macOS, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Personal assistant with a built-in local runtime"
          },
          {
            "App": "[OpenAgent](/power-local-llm/openagent-review)",
            "Runs on": "macOS, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Single binary with a web interface and document knowledge base"
          }
        ],
        "note": "Check current platforms and prices on each page; none was tested against MindRoom."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need the hosted server?",
            "a": "No. The project documents a full self-hosted stack with its own Matrix server and chat app, using Docker Compose."
          },
          {
            "q": "Can the agents run without a cloud model?",
            "a": "Yes. The documentation lists Ollama, llama.cpp and other OpenAI-compatible endpoints, and the macOS app can download a local model."
          },
          {
            "q": "Do the phone apps run a model?",
            "a": "No. They are clients for chatting with agents that run elsewhere."
          },
          {
            "q": "What happens to my config on local model setup?",
            "a": "The macOS app saves a backup of the YAML file and rewrites the active one without its comments."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MindRoom suits people who like the idea of agents as chat contacts and are ready to decide about the server and encryption. If you only want a private assistant on one computer, a simpler local web interface is less to set up."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[mindroom.chat](https://mindroom.chat) — product overview, approvals and encryption statement",
          "[mindroom-ai/mindroom README](https://github.com/mindroom-ai/mindroom) — install paths, features and integrations",
          "[Docs: macOS app](https://docs.mindroom.chat/installation/macos-app/) — local models, requirements and the hosted relay",
          "[Privacy policy](https://docs.mindroom.chat/privacy/) — what a homeserver operator can read",
          "[Docs: security posture](https://docs.mindroom.chat/architecture/security-posture/) — where the security boundary lies",
          "[v2026.12.696](https://github.com/mindroom-ai/mindroom/releases/tag/v2026.12.696) — release published on 25 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Moltis Review](/power-local-llm/moltis-review) — agent server with web interface.",
          "[QwenPaw Review](/power-local-llm/qwenpaw-review) — personal assistant with memory.",
          "[OpenAgent Review](/power-local-llm/openagent-review) — self-hosted assistant in one binary.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "MindRoom-Schnellstart leitet Chats über eigenen Server",
    "seoTitle": "MindRoom-Schnellstart leitet Chats über eigenen Server",
    "intro": "MindRoom ist ein quelloffenes System, das KI-Agenten in Matrix-Chaträume setzt und eigene Chat-Apps mitbringt, beschrieben auf der [Website](https://mindroom.chat). Besprochen wird Version 2026.12.696, das letzte Update stammt vom 25. Dezember 2026. Grundlage sind Website, Repository und Dokumentation, gelesen am 25. Dezember 2026; PromptQuorum hat MindRoom weder installiert noch getestet.",
    "metaDescription": "MindRoom Review: quelloffene KI-Agenten in Matrix-Chats. Was auf Ihrem Rechner läuft, was der gehostete Server weiterleitet und wie Selbsthosting geht.",
    "twitterDescription": "MindRoom Review: Im Schnellstart laufen die Agenten lokal, die Chatnachrichten gehen aber über einen gehosteten Matrix-Server.",
    "audience": "Menschen, die eigene Agenten per Chat-App ansprechen wollen und wissen möchten, wohin die Nachrichten gehen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MindRoom Review",
    "targetKeywords": [
      "mindroom review",
      "mindroom agenten",
      "mindroom matrix",
      "mindroom lokales modell",
      "mindroom selbst hosten",
      "mindroom datenschutz",
      "mindroom app"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Qwen 3.8"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MindRoom betreibt KI-Agenten, die Sie wie Kontakte anschreiben, auf Matrix und über Brücken auch in anderen Chatdiensten.** **Im Schnellstart laufen sie auf Ihrem Rechner, Ihre Nachrichten gehen jedoch über den gehosteten Server mindroom.chat.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt bei MindRoom alles auf meinem Rechner?",
        "answer": "Im Schnellstart nicht. Laut Dokumentation laufen die Agenten auf Ihrem Mac, während der gehostete Matrix-Server mindroom.chat ihre Nachrichten weiterleitet. Den Server selbst zu hosten ist die dokumentierte Alternative.",
        "bullets": [
          "Cloud- oder lokale Modelle, darunter Ollama und llama.cpp.",
          "macOS-App für Apple Silicon oder ein `uvx`-Befehl.",
          "Apache-2.0; ein Ordner für das Hosting steht unter BSL 1.1."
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
        "label": "Bevor Sie MindRoom installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist MindRoom?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Was die Software kann",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Berechtigungen",
        "anchor": "privacy"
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
            "text": "MindRoom ist eine quelloffene Laufzeitumgebung, in der jeder KI-Agent ein Nutzer im Matrix-Chatnetz ist, mit Gedächtnis und Werkzeugen."
          },
          {
            "type": "plain-terms",
            "text": "Sie chatten in einem Messenger mit Assistenten, die sich Dinge merken, Ihre Dokumente durchsuchen und mit den erlaubten Werkzeugen handeln."
          }
        ],
        "items": [
          "Schnellstart und macOS-App nutzen den gehosteten Matrix-Server für die Weiterleitung.",
          "Ende-zu-Ende-Verschlüsselung auf Matrix ist laut Projekt optional.",
          "Version 2026.12.696, letztes Update 25. Dezember 2026.",
          "Versionen erscheinen sehr häufig, teils mehrere am Tag."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie MindRoom installieren",
        "content": "**Klären Sie zuerst, ob der gehostete Chatserver für Sie in Frage kommt, und aktivieren Sie dann die Ende-zu-Ende-Verschlüsselung.**",
        "items": [
          "Nicht auf den ersten Blick sichtbar: In unverschlüsselten Räumen kann der Serverbetreiber laut [Datenschutzerklärung](https://docs.mindroom.chat/privacy/) den Nachrichtentext lesen.",
          "Verschlüsselung: Ende-zu-Ende schützt den Nachrichteninhalt, nicht die Metadaten, und muss aktiviert werden.",
          "Werkzeuge: Die [Sicherheitsdokumentation](https://docs.mindroom.chat/architecture/security-posture/) nennt einen Worker-Container die einzige Sicherheitsgrenze zwischen Agent und MindRoom-Laufzeit.",
          "Modellzugang: Angeboten wird auch die Anmeldung mit einem Abo wie Codex; prüfen Sie vorher die Bedingungen des Anbieters. Das gilt auch für Chat-Brücken: Prüfen Sie die Bedingungen jedes Dienstes.",
          "Alternativen: [Moltis](/de/power-local-llm/moltis-review), [QwenPaw](/de/power-local-llm/qwenpaw-review) oder [OpenAgent](/de/power-local-llm/openagent-review)."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat MindRoom nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist MindRoom?",
        "content": [
          "**Jeder MindRoom-Agent ist ein Benutzerkonto auf Matrix, einem offenen Chatstandard.** Sie sprechen ihn in MindRoom Chat oder einem anderen Matrix-Client an; Brücken bringen dieselben Agenten zu Slack, Telegram, WhatsApp und Discord.",
          "Agenten und Teams können Räume mit anderen Menschen teilen. Das [Projekt](https://github.com/mindroom-ai/mindroom) nennt Gedächtnis, Sprachnachrichten und Anrufe, ein Web-Dashboard und eine OpenAI-kompatible API."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "itemHeadings": true,
        "content": [
          "**Auf einem Mac mit Apple Silicon nutzen Sie den Homebrew-Cask, auf anderen Rechnern den `uvx`-Befehl.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS-App",
            "So bekommen Sie es": "`brew install --cask mindroom-ai/tap/mindroom` (Apple Silicon, ab macOS 14)"
          },
          {
            "Option": "Kommandozeile",
            "So bekommen Sie es": "`uvx mindroom run` (braucht uv und ein Modell)"
          },
          {
            "Option": "Alles selbst hosten",
            "So bekommen Sie es": "[mindroom-stack](https://github.com/mindroom-ai/mindroom-stack) mit Docker Compose"
          },
          {
            "Option": "Chat-Clients",
            "So bekommen Sie es": "[App Store](https://apps.apple.com/de/app/mindroom-ai/id6760272172) / [Google Play](https://play.google.com/store/apps/details?id=com.mindroom_ai.app&hl=de) / [web](https://chat.mindroom.chat)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[mindroom.chat](https://mindroom.chat)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "[docs.mindroom.chat/privacy](https://docs.mindroom.chat/privacy/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[mindroom-ai/mindroom](https://github.com/mindroom-ai/mindroom)"
          },
          {
            "Option": "Preis und Lizenz",
            "So bekommen Sie es": "Kostenlos, Apache-2.0 (Ordner saas-platform: BSL 1.1)"
          },
          {
            "Option": "Letztes Update",
            "So bekommen Sie es": "25. Dezember 2026 (Version 2026.12.696)"
          }
        ],
        "note": "Besprochene Version: 2026.12.696. Die Handy-Apps sind Chat-Clients; die Agenten laufen auf dem Rechner oder Server, den Sie einrichten."
      },
      "features": {
        "id": "key-features",
        "title": "Was die Software kann",
        "content": [
          "**Das Projekt beschreibt diese Fähigkeiten.**"
        ],
        "items": [
          "**Werkzeuge:** über hundert Integrationen plus MCP-Server, mit Freigabe per Tipp für die von Ihnen gewählten Aktionen.",
          "**Gedächtnis:** Personen, Vorlieben und Zusammenhänge werden auf Ihrer Festplatte gespeichert und über Gespräche hinweg genutzt.",
          "**Sprache:** Sprachnachrichten werden transkribiert, Agenten können an Sprachanrufen teilnehmen.",
          "**Sandbox:** Code kann in getrennten Worker-Containern laufen; laut Website ist das nur im gehosteten Dienst voreingestellt.",
          "**Betrieb:** vom einzelnen Laptop bis Kubernetes mit Helm-Charts."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Chatinhalte und Modellanfragen sind getrennte Wege.** Nachrichten laufen über den genutzten Matrix-Server; der verarbeitete Text geht an den gewählten Modellanbieter oder bleibt bei einem lokalen Modell auf dem Rechner.",
          "Die macOS-App bietet eingebaute lokale Modelle nach Speichergröße an, von Qwen 3.5 2B bei 8 bis 15 GB bis Qwen 3.8 27B ab 32 GB, mit 8.192 Token Kontext lokal."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Wir haben weder den Netzwerkverkehr untersucht noch die Verschlüsselung geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Läuft auf",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Moltis](/de/power-local-llm/moltis-review)",
            "Läuft auf": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Agenten-Server als einzelne Datei mit Weboberfläche; laut Projekt Alpha"
          },
          {
            "App": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Läuft auf": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Persönlicher Assistent mit eingebauter lokaler Laufzeit"
          },
          {
            "App": "[OpenAgent](/de/power-local-llm/openagent-review)",
            "Läuft auf": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Einzelne Programmdatei mit Weboberfläche und Dokumenten-Wissensbasis"
          }
        ],
        "note": "Prüfen Sie aktuelle Plattformen und Preise auf den jeweiligen Seiten; keine wurde gegen MindRoom getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich den gehosteten Server?",
            "a": "Nein. Das Projekt dokumentiert einen vollständig selbst gehosteten Stack mit eigenem Matrix-Server und Chat-App über Docker Compose."
          },
          {
            "q": "Laufen die Agenten ohne Cloud-Modell?",
            "a": "Ja. Die Dokumentation nennt Ollama, llama.cpp und andere OpenAI-kompatible Endpunkte, und die macOS-App kann ein lokales Modell laden."
          },
          {
            "q": "Rechnen die Handy-Apps selbst?",
            "a": "Nein. Sie sind Clients zum Chatten mit Agenten, die anderswo laufen."
          },
          {
            "q": "Was passiert beim Einrichten des lokalen Modells mit meiner Konfiguration?",
            "a": "Die macOS-App sichert die YAML-Datei und schreibt die aktive Fassung ohne Kommentare neu."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "MindRoom passt zu Menschen, denen Agenten als Chatkontakte gefallen und die über Server und Verschlüsselung entscheiden wollen. Wer nur einen privaten Assistenten auf einem Rechner sucht, richtet mit einer einfachen lokalen Weboberfläche weniger ein."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[mindroom.chat](https://mindroom.chat) — Produktüberblick, Freigaben und Aussage zur Verschlüsselung",
          "[mindroom-ai/mindroom README](https://github.com/mindroom-ai/mindroom) — Installationswege, Funktionen und Integrationen",
          "[Docs: macOS app](https://docs.mindroom.chat/installation/macos-app/) — lokale Modelle, Anforderungen und gehosteter Relay-Server",
          "[Privacy policy](https://docs.mindroom.chat/privacy/) — was ein Homeserver-Betreiber lesen kann",
          "[Docs: security posture](https://docs.mindroom.chat/architecture/security-posture/) — wo die Sicherheitsgrenze liegt",
          "[v2026.12.696](https://github.com/mindroom-ai/mindroom/releases/tag/v2026.12.696) — Version vom 25. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Moltis Review](/de/power-local-llm/moltis-review) — Agenten-Server mit Weboberfläche.",
          "[QwenPaw Review](/de/power-local-llm/qwenpaw-review) — persönlicher Assistent mit Gedächtnis.",
          "[OpenAgent Review](/de/power-local-llm/openagent-review) — selbst gehosteter Assistent in einer Datei.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "MindRoom : le démarrage rapide passe par son serveur",
    "seoTitle": "MindRoom : le démarrage rapide passe par son serveur",
    "intro": "MindRoom est un système open source qui place des agents d'IA dans des salons de discussion Matrix, avec ses propres applications, présenté sur son [site](https://mindroom.chat). La version examinée est la 2026.12.696, dont la dernière mise à jour date du 25 décembre 2026. Cet avis repose sur le site, le dépôt et la documentation, consultés le 25 décembre 2026 ; PromptQuorum ne l'a ni installé ni testé.",
    "metaDescription": "Avis MindRoom : agents d'IA open source dans des salons Matrix. Ce qui tourne chez vous, ce que le serveur hébergé relaie et comment tout héberger.",
    "twitterDescription": "Avis MindRoom : avec le démarrage rapide, les agents tournent chez vous mais un serveur Matrix hébergé transporte les messages.",
    "audience": "Ceux qui veulent parler à leurs propres agents depuis une messagerie et savoir où vont les messages.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis MindRoom",
    "targetKeywords": [
      "avis mindroom",
      "mindroom agents",
      "mindroom matrix",
      "mindroom modèle local",
      "héberger mindroom",
      "mindroom confidentialité",
      "application mindroom"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Qwen 3.8"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MindRoom fait tourner des agents d'IA que vous contactez comme des personnes, sur Matrix et via des passerelles vers d'autres messageries.** **Avec le démarrage rapide ils tournent chez vous, mais vos messages passent par le serveur hébergé mindroom.chat.**",
    "quickAnswerTop": {
      "fr": {
        "question": "MindRoom garde-t-il tout sur mon ordinateur ?",
        "answer": "Pas avec le démarrage rapide. La documentation indique que les agents tournent sur votre Mac tandis que le serveur Matrix hébergé mindroom.chat relaie leurs messages. Héberger soi-même le serveur est l'alternative documentée.",
        "bullets": [
          "Modèles cloud ou locaux, dont Ollama et llama.cpp.",
          "Application macOS pour Apple Silicon ou une commande `uvx`.",
          "Apache-2.0 ; un dossier d'hébergement est sous BSL 1.1."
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
        "label": "Avant d'installer MindRoom",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que MindRoom ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l'obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce que fait l'outil",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et autorisations",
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
            "text": "MindRoom est un environnement open source où chaque agent d'IA est un utilisateur du réseau Matrix, avec mémoire et outils."
          },
          {
            "type": "plain-terms",
            "text": "Vous discutez dans une messagerie avec des assistants qui mémorisent, cherchent dans vos documents et agissent avec les outils autorisés."
          }
        ],
        "items": [
          "Le démarrage rapide et l'app macOS passent par le serveur Matrix hébergé.",
          "Selon le projet, le chiffrement de bout en bout sur Matrix est optionnel.",
          "Version 2026.12.696, dernière mise à jour le 25 décembre 2026.",
          "Les versions paraissent très souvent, parfois plusieurs par jour."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer MindRoom",
        "content": "**Décidez d'abord si le serveur de discussion hébergé vous convient, puis activez le chiffrement de bout en bout.**",
        "items": [
          "Non dit d'emblée : selon la [politique de confidentialité](https://docs.mindroom.chat/privacy/), l'opérateur du serveur peut lire le texte des salons non chiffrés.",
          "Chiffrement : de bout en bout, il protège le contenu mais pas les métadonnées, et il faut l'activer.",
          "Outils : la [documentation de sécurité](https://docs.mindroom.chat/architecture/security-posture/) désigne un conteneur worker comme seule frontière entre un agent et le moteur MindRoom.",
          "Accès aux modèles : une connexion par abonnement comme Codex est proposée ; vérifiez d'abord les conditions du fournisseur. Il en va de même des passerelles : vérifiez les conditions de chaque service.",
          "Alternatives : [Moltis](/fr/power-local-llm/moltis-review), [QwenPaw](/fr/power-local-llm/qwenpaw-review) ou [OpenAgent](/fr/power-local-llm/openagent-review)."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé MindRoom."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que MindRoom ?",
        "content": [
          "**Chaque agent MindRoom est un compte utilisateur sur Matrix, un standard de messagerie ouvert.** Vous lui parlez dans MindRoom Chat ou un autre client Matrix, et des passerelles l'amènent sur Slack, Telegram, WhatsApp et Discord.",
          "Agents et équipes peuvent partager des salons avec d'autres personnes. Le [projet](https://github.com/mindroom-ai/mindroom) cite la mémoire, les messages et appels vocaux, un tableau de bord web et une API compatible OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l'obtenir",
        "itemHeadings": true,
        "content": [
          "**Sur un Mac Apple Silicon, utilisez le cask Homebrew ; ailleurs, la commande `uvx`.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Application macOS",
            "Comment l'obtenir": "`brew install --cask mindroom-ai/tap/mindroom` (Apple Silicon, macOS 14+)"
          },
          {
            "Option": "Ligne de commande",
            "Comment l'obtenir": "`uvx mindroom run` (nécessite uv et un modèle)"
          },
          {
            "Option": "Tout auto-héberger",
            "Comment l'obtenir": "[mindroom-stack](https://github.com/mindroom-ai/mindroom-stack) avec Docker Compose"
          },
          {
            "Option": "Clients de discussion",
            "Comment l'obtenir": "[App Store](https://apps.apple.com/fr/app/mindroom-ai/id6760272172) / [Google Play](https://play.google.com/store/apps/details?id=com.mindroom_ai.app&hl=fr) / [web](https://chat.mindroom.chat)"
          },
          {
            "Option": "Site officiel",
            "Comment l'obtenir": "[mindroom.chat](https://mindroom.chat)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l'obtenir": "[docs.mindroom.chat/privacy](https://docs.mindroom.chat/privacy/)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[mindroom-ai/mindroom](https://github.com/mindroom-ai/mindroom)"
          },
          {
            "Option": "Prix et licence",
            "Comment l'obtenir": "Gratuit, Apache-2.0 (dossier saas-platform : BSL 1.1)"
          },
          {
            "Option": "Dernière mise à jour",
            "Comment l'obtenir": "25 décembre 2026 (version 2026.12.696)"
          }
        ],
        "note": "Version examinée : 2026.12.696. Les applications mobiles sont des clients ; les agents tournent sur l'ordinateur ou le serveur que vous configurez."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l'outil",
        "content": [
          "**Le projet décrit ces capacités.**"
        ],
        "items": [
          "**Outils :** plus d'une centaine d'intégrations et des serveurs MCP, avec approbation d'un geste pour les actions choisies.",
          "**Mémoire :** personnes, préférences et contexte sont stockés sur votre disque et repris d'une conversation à l'autre.",
          "**Voix :** les messages vocaux sont transcrits et les agents peuvent rejoindre des appels.",
          "**Isolation :** le code peut tourner dans des conteneurs séparés ; le site précise que c'est par défaut seulement dans le service hébergé.",
          "**Déploiement :** d'un portable à Kubernetes avec des charts Helm."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**Les messages et les requêtes au modèle suivent deux chemins.** Les messages passent par le serveur Matrix utilisé ; le texte traité va au fournisseur choisi, ou reste sur la machine avec un modèle local.",
          "L'app macOS propose des modèles locaux selon la mémoire, de Qwen 3.5 2B avec 8 à 15 Go à Qwen 3.8 27B dès 32 Go, avec un contexte local de 8 192 tokens."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nous n'avons ni inspecté le trafic réseau ni vérifié le chiffrement."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Fonctionne sur",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[Moltis](/fr/power-local-llm/moltis-review)",
            "Fonctionne sur": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Serveur d'agents en un seul binaire avec interface web ; le projet le dit en alpha"
          },
          {
            "App": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "Fonctionne sur": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Assistant personnel avec moteur local intégré"
          },
          {
            "App": "[OpenAgent](/fr/power-local-llm/openagent-review)",
            "Fonctionne sur": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Binaire unique avec interface web et base documentaire"
          }
        ],
        "note": "Vérifiez les plateformes et les prix actuels sur chaque page ; aucune n'a été testée face à MindRoom."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Le serveur hébergé est-il obligatoire ?",
            "a": "Non. Le projet documente une pile entièrement auto-hébergée, avec son serveur Matrix et son application, via Docker Compose."
          },
          {
            "q": "Les agents fonctionnent-ils sans modèle cloud ?",
            "a": "Oui. La documentation cite Ollama, llama.cpp et d'autres points compatibles OpenAI, et l'app macOS peut télécharger un modèle local."
          },
          {
            "q": "Les apps mobiles exécutent-elles un modèle ?",
            "a": "Non. Ce sont des clients pour discuter avec des agents qui tournent ailleurs."
          },
          {
            "q": "Que devient ma configuration avec un modèle local ?",
            "a": "L'app macOS sauvegarde le fichier YAML et réécrit le fichier actif sans ses commentaires."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MindRoom convient à qui aime l'idée d'agents comme contacts et veut trancher la question du serveur et du chiffrement. Pour un assistant privé sur une seule machine, une simple interface web locale demande moins de réglages."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[mindroom.chat](https://mindroom.chat) — présentation, approbations et chiffrement",
          "[mindroom-ai/mindroom README](https://github.com/mindroom-ai/mindroom) — installation, fonctions et intégrations",
          "[Docs: macOS app](https://docs.mindroom.chat/installation/macos-app/) — modèles locaux, prérequis et relais hébergé",
          "[Privacy policy](https://docs.mindroom.chat/privacy/) — ce qu'un opérateur de serveur peut lire",
          "[Docs: security posture](https://docs.mindroom.chat/architecture/security-posture/) — où se situe la frontière de sécurité",
          "[v2026.12.696](https://github.com/mindroom-ai/mindroom/releases/tag/v2026.12.696) — version publiée le 25 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Moltis](/fr/power-local-llm/moltis-review) — serveur d'agents avec interface web.",
          "[Avis QwenPaw](/fr/power-local-llm/qwenpaw-review) — assistant personnel avec mémoire.",
          "[Avis OpenAgent](/fr/power-local-llm/openagent-review) — assistant auto-hébergé en un binaire.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale."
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
    "title": "MindRoom: el inicio rápido pasa por su servidor propio",
    "seoTitle": "MindRoom: el inicio rápido pasa por su servidor propio",
    "intro": "MindRoom es un sistema de código abierto que coloca agentes de IA en salas de chat de Matrix, con sus propias apps, descrito en su [sitio](https://mindroom.chat). La versión reseñada es la 2026.12.696 y su última actualización es del 25 de diciembre de 2026. La reseña se basa en el sitio, el repositorio y la documentación, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Reseña de MindRoom: agentes de IA abiertos en salas Matrix. Qué corre en tu equipo, qué retransmite el servidor alojado y cómo alojarlo todo tú.",
    "twitterDescription": "Reseña de MindRoom: con el inicio rápido los agentes corren en tu equipo, pero un servidor Matrix alojado lleva los mensajes.",
    "audience": "Quienes quieren hablar con sus agentes desde una mensajería y saber adónde van los mensajes.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de MindRoom",
    "targetKeywords": [
      "reseña mindroom",
      "mindroom agentes",
      "mindroom matrix",
      "mindroom modelo local",
      "alojar mindroom",
      "mindroom privacidad",
      "app mindroom"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Qwen 3.8"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MindRoom ejecuta agentes de IA a los que escribes como a contactos, en Matrix y mediante puentes en otros chats.** **Con el inicio rápido corren en tu equipo, pero tus mensajes pasan por el servidor alojado mindroom.chat.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se queda todo en mi equipo con MindRoom?",
        "answer": "Con el inicio rápido, no. La documentación indica que los agentes corren en tu Mac mientras el servidor Matrix alojado mindroom.chat retransmite sus mensajes. Alojar el servidor por tu cuenta es la alternativa documentada.",
        "bullets": [
          "Modelos en la nube o locales, incluidos Ollama y llama.cpp.",
          "App para macOS en Apple Silicon o una orden `uvx`.",
          "Apache-2.0; una carpeta de alojamiento está bajo BSL 1.1."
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
        "label": "Antes de instalar MindRoom",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es MindRoom?",
        "anchor": "what-is"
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
        "label": "Flujo de datos y permisos",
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
            "text": "MindRoom es un entorno de código abierto donde cada agente de IA es un usuario de la red Matrix, con memoria y herramientas."
          },
          {
            "type": "plain-terms",
            "text": "Chateas en una mensajería con asistentes que recuerdan, buscan en tus documentos y actúan con las herramientas que permitas."
          }
        ],
        "items": [
          "El inicio rápido y la app de macOS usan el servidor Matrix alojado.",
          "Según el proyecto, el cifrado de extremo a extremo en Matrix es opcional.",
          "Versión 2026.12.696, última actualización el 25 de diciembre de 2026.",
          "Salen versiones muy a menudo, a veces varias en un día."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar MindRoom",
        "content": "**Decide primero si aceptas el servidor de chat alojado y, si es así, activa el cifrado de extremo a extremo.**",
        "items": [
          "Lo que no se ve de entrada: según la [política de privacidad](https://docs.mindroom.chat/privacy/), el operador del servidor puede leer el texto de las salas sin cifrar.",
          "Cifrado: de extremo a extremo protege el contenido, no los metadatos, y hay que activarlo.",
          "Herramientas: la [documentación de seguridad](https://docs.mindroom.chat/architecture/security-posture/) describe un contenedor worker como la única frontera entre un agente y el motor de MindRoom.",
          "Acceso a modelos: se ofrece iniciar sesión con una suscripción como Codex; revisa antes las condiciones del proveedor. Lo mismo vale para los puentes de chat: revisa las condiciones de cada servicio.",
          "Alternativas: [Moltis](/es/power-local-llm/moltis-review), [QwenPaw](/es/power-local-llm/qwenpaw-review) u [OpenAgent](/es/power-local-llm/openagent-review)."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado MindRoom."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es MindRoom?",
        "content": [
          "**Cada agente de MindRoom es una cuenta de usuario en Matrix, un estándar de chat abierto.** Le hablas en MindRoom Chat u otro cliente Matrix, y los puentes lo llevan a Slack, Telegram, WhatsApp y Discord.",
          "Agentes y equipos pueden compartir salas con otras personas. El [proyecto](https://github.com/mindroom-ai/mindroom) enumera memoria, mensajes y llamadas de voz, un panel web y una API compatible con OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "itemHeadings": true,
        "content": [
          "**En un Mac con Apple Silicon usa el cask de Homebrew; en otros equipos, la orden `uvx`.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "App de macOS",
            "Cómo obtenerlo": "`brew install --cask mindroom-ai/tap/mindroom` (Apple Silicon, macOS 14+)"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo obtenerlo": "`uvx mindroom run` (requiere uv y un modelo)"
          },
          {
            "Opción": "Alojar todo",
            "Cómo obtenerlo": "[mindroom-stack](https://github.com/mindroom-ai/mindroom-stack) con Docker Compose"
          },
          {
            "Opción": "Clientes de chat",
            "Cómo obtenerlo": "[App Store](https://apps.apple.com/es/app/mindroom-ai/id6760272172) / [Google Play](https://play.google.com/store/apps/details?id=com.mindroom_ai.app&hl=es) / [web](https://chat.mindroom.chat)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[mindroom.chat](https://mindroom.chat)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[docs.mindroom.chat/privacy](https://docs.mindroom.chat/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[mindroom-ai/mindroom](https://github.com/mindroom-ai/mindroom)"
          },
          {
            "Opción": "Precio y licencia",
            "Cómo obtenerlo": "Gratis, Apache-2.0 (carpeta saas-platform: BSL 1.1)"
          },
          {
            "Opción": "Última actualización",
            "Cómo obtenerlo": "25 de diciembre de 2026 (versión 2026.12.696)"
          }
        ],
        "note": "Versión reseñada: 2026.12.696. Las apps móviles son clientes de chat; los agentes corren en el equipo o servidor que configures."
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**El proyecto describe estas capacidades.**"
        ],
        "items": [
          "**Herramientas:** más de cien integraciones y servidores MCP, con aprobación de un toque para las acciones que elijas.",
          "**Memoria:** personas, preferencias y contexto se guardan en tu disco y se conservan entre conversaciones.",
          "**Voz:** los mensajes de voz se transcriben y los agentes pueden unirse a llamadas.",
          "**Aislamiento:** el código puede correr en contenedores aparte; la web indica que solo en el servicio alojado viene activado.",
          "**Despliegue:** desde un portátil hasta Kubernetes con charts de Helm."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**Los mensajes y las peticiones al modelo siguen rutas distintas.** Los mensajes pasan por el servidor Matrix que uses; el texto procesado va al proveedor elegido o se queda en el equipo con un modelo local.",
          "La app de macOS ofrece modelos locales según la memoria, desde Qwen 3.5 2B con 8 a 15 GB hasta Qwen 3.8 27B desde 32 GB, con 8.192 tokens de contexto local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No inspeccionamos el tráfico de red ni verificamos el cifrado."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Funciona en",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Moltis](/es/power-local-llm/moltis-review)",
            "Funciona en": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Servidor de agentes en un solo binario con interfaz web; el proyecto lo da por alfa"
          },
          {
            "App": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Funciona en": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Asistente personal con motor local integrado"
          },
          {
            "App": "[OpenAgent](/es/power-local-llm/openagent-review)",
            "Funciona en": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Binario único con interfaz web y base documental"
          }
        ],
        "note": "Comprueba las plataformas y precios actuales en cada página; ninguna se ha probado frente a MindRoom."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito el servidor alojado?",
            "a": "No. El proyecto documenta una pila totalmente autoalojada con su propio servidor Matrix y app de chat mediante Docker Compose."
          },
          {
            "q": "¿Funcionan los agentes sin un modelo en la nube?",
            "a": "Sí. La documentación cita Ollama, llama.cpp y otros puntos compatibles con OpenAI, y la app de macOS puede descargar un modelo local."
          },
          {
            "q": "¿Ejecutan un modelo las apps del móvil?",
            "a": "No. Son clientes para chatear con agentes que corren en otro sitio."
          },
          {
            "q": "¿Qué pasa con mi configuración al preparar un modelo local?",
            "a": "La app de macOS guarda una copia del YAML y reescribe el archivo activo sin sus comentarios."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "MindRoom encaja con quien quiere agentes como contactos de chat y está dispuesto a decidir sobre servidor y cifrado. Si solo buscas un asistente privado en un equipo, una interfaz web local sencilla pide menos ajustes."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[mindroom.chat](https://mindroom.chat) — resumen del producto, aprobaciones y cifrado",
          "[mindroom-ai/mindroom README](https://github.com/mindroom-ai/mindroom) — instalación, funciones e integraciones",
          "[Docs: macOS app](https://docs.mindroom.chat/installation/macos-app/) — modelos locales, requisitos y relé alojado",
          "[Privacy policy](https://docs.mindroom.chat/privacy/) — qué puede leer el operador del servidor",
          "[Docs: security posture](https://docs.mindroom.chat/architecture/security-posture/) — dónde está la frontera de seguridad",
          "[v2026.12.696](https://github.com/mindroom-ai/mindroom/releases/tag/v2026.12.696) — versión publicada el 25 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Moltis](/es/power-local-llm/moltis-review) — servidor de agentes con interfaz web.",
          "[Reseña de QwenPaw](/es/power-local-llm/qwenpaw-review) — asistente personal con memoria.",
          "[Reseña de OpenAgent](/es/power-local-llm/openagent-review) — asistente autoalojado en un binario.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "MindRoom: o início rápido passa pelo servidor próprio",
    "seoTitle": "MindRoom: o início rápido passa pelo servidor próprio",
    "intro": "O MindRoom é um sistema de código aberto que coloca agentes de IA em salas de chat do Matrix, com apps próprios, descrito no [site](https://mindroom.chat). A versão analisada é a 2026.12.696, e a última atualização foi em 25 de dezembro de 2026. A análise se baseia no site, no repositório e na documentação, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.",
    "metaDescription": "Análise do MindRoom: agentes de IA abertos em salas Matrix. O que roda no seu computador, o que o servidor hospedado repassa e como hospedar tudo.",
    "twitterDescription": "Análise do MindRoom: no início rápido os agentes rodam no seu computador, mas um servidor Matrix hospedado leva as mensagens.",
    "audience": "Quem quer conversar com seus agentes por um mensageiro e saber para onde vão as mensagens.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do MindRoom",
    "targetKeywords": [
      "mindroom análise",
      "mindroom agentes",
      "mindroom matrix",
      "mindroom modelo local",
      "hospedar mindroom",
      "mindroom privacidade",
      "app mindroom"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Qwen 3.8"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O MindRoom roda agentes de IA que você chama como contatos, no Matrix e, por pontes, em outros chats.** **No início rápido eles rodam no seu computador, mas suas mensagens passam pelo servidor hospedado mindroom.chat.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Com o MindRoom tudo fica no meu computador?",
        "answer": "No início rápido, não. A documentação diz que os agentes rodam no seu Mac enquanto o servidor Matrix hospedado mindroom.chat repassa as mensagens. Hospedar o servidor por conta própria é a alternativa documentada.",
        "bullets": [
          "Modelos em nuvem ou locais, incluindo Ollama e llama.cpp.",
          "App para macOS em Apple Silicon ou um comando `uvx`.",
          "Apache-2.0; uma pasta de hospedagem está sob BSL 1.1."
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
        "label": "Antes de instalar o MindRoom",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o MindRoom?",
        "anchor": "what-is"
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
        "label": "Fluxo de dados e permissões",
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
            "text": "O MindRoom é um ambiente de código aberto em que cada agente de IA é um usuário da rede Matrix, com memória e ferramentas."
          },
          {
            "type": "plain-terms",
            "text": "Você conversa num mensageiro com assistentes que lembram, pesquisam seus documentos e agem com as ferramentas permitidas."
          }
        ],
        "items": [
          "Início rápido e app do macOS usam o servidor Matrix hospedado.",
          "Segundo o projeto, a criptografia de ponta a ponta no Matrix é opcional.",
          "Versão 2026.12.696, última atualização em 25 de dezembro de 2026.",
          "Saem versões com muita frequência, às vezes várias no mesmo dia."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o MindRoom",
        "content": "**Decida primeiro se o servidor de chat hospedado serve para você e, se servir, ative a criptografia de ponta a ponta.**",
        "items": [
          "O que não aparece de cara: segundo a [política de privacidade](https://docs.mindroom.chat/privacy/), o operador do servidor pode ler o texto de salas sem criptografia.",
          "Criptografia: a de ponta a ponta protege o conteúdo, não os metadados, e precisa ser ativada.",
          "Ferramentas: a [documentação de segurança](https://docs.mindroom.chat/architecture/security-posture/) aponta um contêiner worker como o único limite entre um agente e o motor do MindRoom.",
          "Acesso a modelos: há login com assinatura como o Codex; confira antes os termos do provedor. O mesmo vale para as pontes de chat: confira os termos de cada serviço.",
          "Alternativas: [Moltis](/pt/power-local-llm/moltis-review), [QwenPaw](/pt/power-local-llm/qwenpaw-review) ou [OpenAgent](/pt/power-local-llm/openagent-review)."
        ],
        "note": "Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o MindRoom."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o MindRoom?",
        "content": [
          "**Cada agente do MindRoom é uma conta de usuário no Matrix, um padrão de chat aberto.** Você fala com ele no MindRoom Chat ou em outro cliente Matrix, e pontes o levam ao Slack, Telegram, WhatsApp e Discord.",
          "Agentes e equipes podem dividir salas com outras pessoas. O [projeto](https://github.com/mindroom-ai/mindroom) lista memória, mensagens e chamadas de voz, um painel web e uma API compatível com OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "itemHeadings": true,
        "content": [
          "**Num Mac com Apple Silicon use o cask do Homebrew; em outros computadores, o comando `uvx`.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "App do macOS",
            "Como obter": "`brew install --cask mindroom-ai/tap/mindroom` (Apple Silicon, macOS 14+)"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "`uvx mindroom run` (exige uv e um modelo)"
          },
          {
            "Opção": "Hospedar tudo",
            "Como obter": "[mindroom-stack](https://github.com/mindroom-ai/mindroom-stack) com Docker Compose"
          },
          {
            "Opção": "Clientes de chat",
            "Como obter": "[App Store](https://apps.apple.com/br/app/mindroom-ai/id6760272172) / [Google Play](https://play.google.com/store/apps/details?id=com.mindroom_ai.app&hl=pt-BR) / [web](https://chat.mindroom.chat)"
          },
          {
            "Opção": "Site oficial",
            "Como obter": "[mindroom.chat](https://mindroom.chat)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[docs.mindroom.chat/privacy](https://docs.mindroom.chat/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[mindroom-ai/mindroom](https://github.com/mindroom-ai/mindroom)"
          },
          {
            "Opção": "Preço e licença",
            "Como obter": "Grátis, Apache-2.0 (pasta saas-platform: BSL 1.1)"
          },
          {
            "Opção": "Última atualização",
            "Como obter": "25 de dezembro de 2026 (versão 2026.12.696)"
          }
        ],
        "note": "Versão analisada: 2026.12.696. Os apps de celular são clientes de chat; os agentes rodam no computador ou servidor que você configurar."
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**O projeto descreve estas capacidades.**"
        ],
        "items": [
          "**Ferramentas:** mais de cem integrações e servidores MCP, com aprovação em um toque para as ações que você escolher.",
          "**Memória:** pessoas, preferências e contexto ficam no seu disco e seguem entre conversas.",
          "**Voz:** mensagens de voz são transcritas e os agentes podem entrar em chamadas.",
          "**Isolamento:** o código pode rodar em contêineres separados; o site diz que só no serviço hospedado isso vem ligado.",
          "**Implantação:** de um notebook ao Kubernetes com charts Helm."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**Mensagens e pedidos ao modelo seguem caminhos diferentes.** As mensagens passam pelo servidor Matrix usado; o texto processado vai ao provedor escolhido ou fica no computador com um modelo local.",
          "O app do macOS oferece modelos locais conforme a memória, do Qwen 3.5 2B com 8 a 15 GB ao Qwen 3.8 27B a partir de 32 GB, com 8.192 tokens de contexto local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não inspecionamos o tráfego de rede nem verificamos a criptografia."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Roda em",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Moltis](/pt/power-local-llm/moltis-review)",
            "Roda em": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Servidor de agentes em um só binário com interface web; o projeto o chama de alfa"
          },
          {
            "App": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Roda em": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Assistente pessoal com motor local embutido"
          },
          {
            "App": "[OpenAgent](/pt/power-local-llm/openagent-review)",
            "Roda em": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Binário único com interface web e base de documentos"
          }
        ],
        "note": "Confira plataformas e preços atuais em cada página; nenhuma foi testada contra o MindRoom."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso do servidor hospedado?",
            "a": "Não. O projeto documenta uma pilha totalmente auto-hospedada, com servidor Matrix e app de chat próprios, via Docker Compose."
          },
          {
            "q": "Os agentes funcionam sem modelo em nuvem?",
            "a": "Sim. A documentação cita Ollama, llama.cpp e outros endpoints compatíveis com OpenAI, e o app do macOS pode baixar um modelo local."
          },
          {
            "q": "Os apps de celular rodam um modelo?",
            "a": "Não. São clientes para conversar com agentes que rodam em outro lugar."
          },
          {
            "q": "O que acontece com minha configuração ao preparar um modelo local?",
            "a": "O app do macOS guarda uma cópia do YAML e reescreve o arquivo ativo sem os comentários."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O MindRoom serve a quem quer agentes como contatos de chat e topa decidir sobre servidor e criptografia. Se você só quer um assistente privado num computador, uma interface web local simples exige menos ajustes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[mindroom.chat](https://mindroom.chat) — visão do produto, aprovações e criptografia",
          "[mindroom-ai/mindroom README](https://github.com/mindroom-ai/mindroom) — instalação, funções e integrações",
          "[Docs: macOS app](https://docs.mindroom.chat/installation/macos-app/) — modelos locais, requisitos e retransmissor hospedado",
          "[Privacy policy](https://docs.mindroom.chat/privacy/) — o que o operador do servidor consegue ler",
          "[Docs: security posture](https://docs.mindroom.chat/architecture/security-posture/) — onde fica o limite de segurança",
          "[v2026.12.696](https://github.com/mindroom-ai/mindroom/releases/tag/v2026.12.696) — versão publicada em 25 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Moltis](/pt/power-local-llm/moltis-review) — servidor de agentes com interface web.",
          "[Análise do QwenPaw](/pt/power-local-llm/qwenpaw-review) — assistente pessoal com memória.",
          "[Análise do OpenAgent](/pt/power-local-llm/openagent-review) — assistente auto-hospedado em um binário.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "MindRoomの簡易導入は自社サーバー経由で会話",
    "seoTitle": "MindRoomの簡易導入は自社サーバー経由で会話",
    "intro": "MindRoomは、AIエージェントをMatrixのチャットルームに参加させるオープンソースのシステムで、独自のチャットアプリもあります（[公式サイト](https://mindroom.chat)）。対象バージョンは2026.12.696、最終更新は2026年12月25日です。本稿は公式サイト、リポジトリ、ドキュメントを2026年12月25日に確認した内容に基づき、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "MindRoomレビュー。Matrixのチャットで使うオープンソースAIエージェント。手元で動く部分、ホスト型サーバーが中継する内容、全体のセルフホスト方法を解説します。",
    "twitterDescription": "MindRoomの簡易導入ではエージェントは手元で動きますが、メッセージはホスト型Matrixサーバーを通ります。",
    "audience": "チャットアプリから自分のエージェントと話したい人で、メッセージの行き先が気になる人。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MindRoomレビュー",
    "targetKeywords": [
      "MindRoom レビュー",
      "MindRoom エージェント",
      "MindRoom Matrix",
      "MindRoom ローカルモデル",
      "MindRoom セルフホスト",
      "MindRoom プライバシー",
      "MindRoom アプリ"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Qwen 3.8"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MindRoomは、連絡先のようにメッセージを送れるAIエージェントをMatrix上で動かし、ブリッジで他のチャットにもつなぎます。** **簡易導入ではエージェントは手元で動きますが、メッセージはホスト型のmindroom.chatサーバーを経由します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "MindRoomはすべて手元に残りますか。",
        "answer": "簡易導入では残りません。ドキュメントによると、エージェントはMacで動き、ホスト型のMatrixサーバーmindroom.chatがメッセージを中継します。サーバーを自分で運用する方法も用意されています。",
        "bullets": [
          "Ollamaやllama.cppを含むローカルモデルとクラウドに対応。",
          "Apple Silicon向けmacOSアプリ、または`uvx`コマンド1つ。",
          "Apache-2.0。ホスティング用フォルダーの1つはBSL 1.1です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "MindRoomを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "MindRoomとは",
        "anchor": "what-is"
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
        "label": "データの流れと権限",
        "anchor": "privacy"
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "MindRoomは、各AIエージェントがMatrixのユーザーとして記憶とツールを持つオープンソースの実行環境です。"
          },
          {
            "type": "plain-terms",
            "text": "メッセージアプリでアシスタントと話すと、内容を覚え、文書を検索し、許可したツールで作業します。"
          }
        ],
        "items": [
          "簡易導入とmacOSアプリは中継にホスト型Matrixサーバーを使います。",
          "Matrixのエンドツーエンド暗号化は任意だとプロジェクトは説明しています。",
          "2026.12.696、最終更新は2026年12月25日です。",
          "リリースは非常に頻繁で、1日に複数出ることもあります。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MindRoomを導入する前に",
        "content": "**まずホスト型チャットサーバーを許容できるかを決め、使う場合はエンドツーエンド暗号化を有効にしてください。**",
        "items": [
          "見落としやすい点：[プライバシーポリシー](https://docs.mindroom.chat/privacy/)によると、暗号化されていないルームの本文はサーバー運営者が読めます。",
          "暗号化：エンドツーエンドは本文を守りますがメタデータは守りません。有効化が必要です。",
          "ツール：[セキュリティ文書](https://docs.mindroom.chat/architecture/security-posture/)は、ワーカーコンテナがエージェントとMindRoom本体の間の唯一のセキュリティ境界だとしています。",
          "モデルの認証：Codexのようなサブスクリプションでのログインも使えます。事前に各社の規約を確認してください。チャットのブリッジも同様で、各サービスの規約を確認してください。",
          "代替：[Moltis](/ja/power-local-llm/moltis-review)、[QwenPaw](/ja/power-local-llm/qwenpaw-review)、[OpenAgent](/ja/power-local-llm/openagent-review)。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはMindRoomをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is",
        "title": "MindRoomとは",
        "content": [
          "**MindRoomのエージェントはそれぞれ、オープンなチャット規格Matrixのユーザーアカウントです。** MindRoom ChatなどのMatrixクライアントで話し、ブリッジでSlack、Telegram、WhatsApp、Discordにも出せます。",
          "エージェントやチームは他の人とルームを共有できます。[プロジェクト](https://github.com/mindroom-ai/mindroom)は記憶、音声メッセージと通話、Webダッシュボード、OpenAI互換APIを挙げています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "itemHeadings": true,
        "content": [
          "**Apple SiliconのMacではHomebrewのcask、それ以外では`uvx`コマンドを使います。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "macOSアプリ",
            "入手先・内容": "`brew install --cask mindroom-ai/tap/mindroom`（Apple Silicon、macOS 14以降）"
          },
          {
            "項目": "コマンドライン",
            "入手先・内容": "`uvx mindroom run`（uvとモデルが必要）"
          },
          {
            "項目": "全部をセルフホスト",
            "入手先・内容": "Docker Composeで[mindroom-stack](https://github.com/mindroom-ai/mindroom-stack)"
          },
          {
            "項目": "チャットクライアント",
            "入手先・内容": "[App Store](https://apps.apple.com/jp/app/mindroom-ai/id6760272172) / [Google Play](https://play.google.com/store/apps/details?id=com.mindroom_ai.app&hl=ja) / [web](https://chat.mindroom.chat)"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[mindroom.chat](https://mindroom.chat)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・内容": "[docs.mindroom.chat/privacy](https://docs.mindroom.chat/privacy/)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[mindroom-ai/mindroom](https://github.com/mindroom-ai/mindroom)"
          },
          {
            "項目": "価格とライセンス",
            "入手先・内容": "無料（Apache-2.0、saas-platformフォルダーはBSL 1.1）"
          },
          {
            "項目": "最終更新",
            "入手先・内容": "2026年12月25日（バージョン2026.12.696）"
          }
        ],
        "note": "対象バージョン：2026.12.696。スマホアプリはチャット用クライアントで、エージェントは自分で用意したPCやサーバーで動きます。"
      },
      "features": {
        "id": "key-features",
        "title": "できること",
        "content": [
          "**プロジェクトは次の機能を説明しています。**"
        ],
        "items": [
          "**ツール：** 百を超える連携とMCPサーバー。指定した操作はワンタップで承認します。",
          "**記憶：** 人物、好み、文脈を手元のディスクに保存し、会話をまたいで使います。",
          "**音声：** 音声メッセージを文字起こしし、エージェントは通話にも参加できます。",
          "**サンドボックス：** コードは別のワーカーコンテナで実行できます。公式サイトは、初期設定で有効なのはホスト版だけだとしています。",
          "**配置：** ノートPC1台からHelmチャートによるKubernetesまで。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**チャット内容とモデルへの要求は別の経路です。** メッセージは利用するMatrixサーバーを通り、処理するテキストは選んだ事業者に送られるか、ローカルモデルなら手元に残ります。",
          "macOSアプリはメモリ量に応じたローカルモデルを用意します。8〜15 GBはQwen 3.5 2B、32 GB以上はQwen 3.8 27Bで、ローカルの文脈長は8,192トークンです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "通信内容の調査や暗号化の検証はしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Moltis](/ja/power-local-llm/moltis-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "Web画面を持つ単一バイナリのエージェントサーバー。プロジェクトはアルファ版としています"
          },
          {
            "アプリ": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格・ライセンス": "無料 / Apache-2.0",
            "主な違い": "ローカル実行環境を内蔵した個人向けアシスタント"
          },
          {
            "アプリ": "[OpenAgent](/ja/power-local-llm/openagent-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格・ライセンス": "無料 / Apache-2.0",
            "主な違い": "Web画面と文書ナレッジベースを持つ単一バイナリ"
          }
        ],
        "note": "最新の対応環境と価格は各ページでご確認ください。MindRoomとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ホスト型サーバーは必須ですか。",
            "a": "いいえ。独自のMatrixサーバーとチャットアプリをDocker Composeで動かす完全セルフホスト構成が文書化されています。"
          },
          {
            "q": "クラウドモデルなしで動きますか。",
            "a": "はい。Ollama、llama.cppなどOpenAI互換の接続先が挙げられ、macOSアプリはローカルモデルをダウンロードできます。"
          },
          {
            "q": "スマホアプリはモデルを動かしますか。",
            "a": "いいえ。別の場所で動くエージェントと会話するためのクライアントです。"
          },
          {
            "q": "ローカルモデル設定で構成ファイルはどうなりますか。",
            "a": "macOSアプリはYAMLのバックアップを保存し、使用中のファイルをコメントなしで書き直します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "MindRoomは、エージェントをチャット相手として使いたく、サーバーと暗号化を自分で判断できる人に向きます。1台で使う個人用アシスタントだけなら、簡単なローカルWeb画面のほうが設定は少なく済みます。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[mindroom.chat](https://mindroom.chat) — 製品概要、承認機能、暗号化の説明",
          "[mindroom-ai/mindroom README](https://github.com/mindroom-ai/mindroom) — 導入方法、機能、連携",
          "[Docs: macOS app](https://docs.mindroom.chat/installation/macos-app/) — ローカルモデル、要件、ホスト型中継",
          "[Privacy policy](https://docs.mindroom.chat/privacy/) — サーバー運営者が読めるもの",
          "[Docs: security posture](https://docs.mindroom.chat/architecture/security-posture/) — セキュリティ境界の位置",
          "[v2026.12.696](https://github.com/mindroom-ai/mindroom/releases/tag/v2026.12.696) — 2026年12月25日公開の版"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Moltisレビュー](/ja/power-local-llm/moltis-review) — Web画面を持つエージェントサーバー。",
          "[QwenPawレビュー](/ja/power-local-llm/qwenpaw-review) — 記憶を持つ個人アシスタント。",
          "[OpenAgentレビュー](/ja/power-local-llm/openagent-review) — 単一ファイルのセルフホスト型アシスタント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。"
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
    "title": "MindRoom 快速安装的聊天消息经由官方服务器",
    "seoTitle": "MindRoom 快速安装的聊天消息经由官方服务器",
    "intro": "MindRoom 是一套开源系统，让 AI 智能体进入 Matrix 聊天室，并提供自家聊天应用，见其[官网](https://mindroom.chat)。本文针对 2026.12.696 版，最近一次更新为2026年12月25日。内容依据2026年12月25日查阅的官网、代码仓库和文档；PromptQuorum 未安装或测试过它。",
    "metaDescription": "MindRoom 评测介绍：在 Matrix 聊天中使用的开源 AI 智能体。了解哪些部分在本机运行、托管服务器转发什么内容，以及怎样把整套系统自行托管。",
    "twitterDescription": "MindRoom 快速安装后智能体在本机运行，但聊天消息经由托管的 Matrix 服务器。",
    "audience": "想在聊天软件里和自己的智能体对话、并关心消息去向的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MindRoom 评测介绍",
    "targetKeywords": [
      "MindRoom 评测",
      "MindRoom 智能体",
      "MindRoom Matrix",
      "MindRoom 本地模型",
      "MindRoom 自托管",
      "MindRoom 隐私",
      "MindRoom 应用"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Qwen 3.8"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MindRoom 运行可以像联系人一样发消息的 AI 智能体，基于 Matrix，并可桥接到其他聊天服务。** **按快速安装方式，它们在你的电脑上运行，但消息要经过托管的 mindroom.chat 服务器。**",
    "quickAnswerTop": {
      "zh": {
        "question": "用 MindRoom，数据都留在我的电脑上吗？",
        "answer": "快速安装方式下并非如此。文档说明智能体在你的 Mac 上运行，而托管的 Matrix 服务器 mindroom.chat 转发聊天消息。文档给出的替代做法是自行托管服务器。",
        "bullets": [
          "支持云端与本地模型，包括 Ollama 和 llama.cpp。",
          "Apple 芯片可用 macOS 应用，或一条 `uvx` 命令。",
          "Apache-2.0；其中一个托管目录为 BSL 1.1。"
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
        "label": "安装 MindRoom 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "MindRoom 是什么？",
        "anchor": "what-is"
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
        "label": "数据流向与权限",
        "anchor": "privacy"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "MindRoom 是开源运行环境，每个 AI 智能体都是 Matrix 网络中的用户，带记忆和工具。"
          },
          {
            "type": "plain-terms",
            "text": "你在聊天软件里和助手对话，它们能记住事情、检索你的文档，并用你允许的工具办事。"
          }
        ],
        "items": [
          "快速安装与 macOS 应用使用托管 Matrix 服务器转发消息。",
          "项目称 Matrix 端到端加密需要自行开启。",
          "版本 2026.12.696，最近更新为2026年12月25日。",
          "发版非常频繁，有时一天数个。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 MindRoom 之前",
        "content": "**请先决定能否接受托管聊天服务器，若接受，请开启端到端加密。**",
        "items": [
          "容易忽略的一点：按[隐私政策](https://docs.mindroom.chat/privacy/)，未加密房间的消息文本可被服务器运营者读取。",
          "加密：端到端加密保护消息内容而非元数据，且需要手动开启。",
          "工具：[安全文档](https://docs.mindroom.chat/architecture/security-posture/)称工作容器是智能体与 MindRoom 运行环境之间唯一的安全边界。",
          "模型登录：支持用 Codex 之类的订阅账号登录，使用前请查看该服务商条款。聊天桥接同理，请查看各服务的条款。",
          "替代方案：[Moltis](/zh/power-local-llm/moltis-review)、[QwenPaw](/zh/power-local-llm/qwenpaw-review) 或 [OpenAgent](/zh/power-local-llm/openagent-review)。"
        ],
        "note": "2026年12月25日查阅；PromptQuorum 未安装或测试过 MindRoom。"
      },
      "overview": {
        "id": "what-is",
        "title": "MindRoom 是什么？",
        "content": [
          "**每个 MindRoom 智能体都是开放聊天标准 Matrix 上的一个用户账户。** 可在 MindRoom Chat 或其他 Matrix 客户端中对话，桥接还能把它们带到 Slack、Telegram、WhatsApp 和 Discord。",
          "智能体和团队可与他人共享房间。[项目](https://github.com/mindroom-ai/mindroom)列出记忆、语音消息与通话、网页控制台以及兼容 OpenAI 的 API。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "itemHeadings": true,
        "content": [
          "**Apple 芯片的 Mac 用 Homebrew cask 安装，其他电脑用 `uvx` 命令。**"
        ],
        "columns": [
          "项目",
          "获取方式与说明"
        ],
        "rows": [
          {
            "项目": "macOS 应用",
            "获取方式与说明": "`brew install --cask mindroom-ai/tap/mindroom`（Apple 芯片，macOS 14 起）"
          },
          {
            "项目": "命令行",
            "获取方式与说明": "`uvx mindroom run`（需要 uv 和模型）"
          },
          {
            "项目": "整套自托管",
            "获取方式与说明": "用 Docker Compose 运行 [mindroom-stack](https://github.com/mindroom-ai/mindroom-stack)"
          },
          {
            "项目": "聊天客户端",
            "获取方式与说明": "[App Store](https://apps.apple.com/cn/app/mindroom-ai/id6760272172) / [Google Play](https://play.google.com/store/apps/details?id=com.mindroom_ai.app&hl=zh-CN) / [web](https://chat.mindroom.chat)"
          },
          {
            "项目": "官方网站",
            "获取方式与说明": "[mindroom.chat](https://mindroom.chat)"
          },
          {
            "项目": "隐私政策",
            "获取方式与说明": "[docs.mindroom.chat/privacy](https://docs.mindroom.chat/privacy/)"
          },
          {
            "项目": "源代码",
            "获取方式与说明": "[mindroom-ai/mindroom](https://github.com/mindroom-ai/mindroom)"
          },
          {
            "项目": "价格与许可证",
            "获取方式与说明": "免费（Apache-2.0；saas-platform 目录为 BSL 1.1）"
          },
          {
            "项目": "最近更新",
            "获取方式与说明": "2026年12月25日（版本 2026.12.696）"
          }
        ],
        "note": "本文版本：2026.12.696。手机应用只是聊天客户端，智能体运行在你配置的电脑或服务器上。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**项目介绍了以下能力。**"
        ],
        "items": [
          "**工具：** 一百多种集成和 MCP 服务器，你指定的操作可一键审批。",
          "**记忆：** 人物、偏好与上下文保存在本机磁盘，跨对话延续。",
          "**语音：** 语音消息会转写，智能体可加入语音通话。",
          "**沙箱：** 代码可在独立工作容器中运行；官网称默认开启仅限托管服务。",
          "**部署：** 从一台笔记本到用 Helm chart 部署 Kubernetes。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与权限",
        "content": [
          "**聊天内容与模型请求走不同路径。** 消息经过你使用的 Matrix 服务器；处理的文本发给所选模型服务商，使用本地模型则留在本机。",
          "macOS 应用按内存大小提供本地模型，8 到 15 GB 为 Qwen 3.5 2B，32 GB 以上为 Qwen 3.8 27B，本地上下文为 8,192 token。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "我们未检查网络流量，也未验证加密。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类产品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "运行平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Moltis](/zh/power-local-llm/moltis-review)",
            "运行平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "单一二进制的智能体服务器，带网页界面；项目称其为 alpha 版"
          },
          {
            "应用": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "运行平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "内置本地运行环境的个人助手"
          },
          {
            "应用": "[OpenAgent](/zh/power-local-llm/openagent-review)",
            "运行平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "带网页界面和文档知识库的单一二进制程序"
          }
        ],
        "note": "当前支持的平台和价格请以各页面为准；我们没有将它们与 MindRoom 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "必须使用托管服务器吗？",
            "a": "不必。项目提供用 Docker Compose 运行自有 Matrix 服务器和聊天应用的完全自托管方案。"
          },
          {
            "q": "没有云端模型能用吗？",
            "a": "可以。文档列出 Ollama、llama.cpp 及其他兼容 OpenAI 的接口，macOS 应用还能下载本地模型。"
          },
          {
            "q": "手机应用会运行模型吗？",
            "a": "不会。它们只是与运行在别处的智能体聊天的客户端。"
          },
          {
            "q": "设置本地模型时配置文件会怎样？",
            "a": "macOS 应用会备份 YAML 文件，并在不保留注释的情况下重写当前文件。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "MindRoom 适合喜欢把智能体当作聊天联系人、并愿意就服务器和加密做决定的人。若只想在一台电脑上用私人助手，简单的本地网页界面要设置的东西更少。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[mindroom.chat](https://mindroom.chat) — 产品概览、审批与加密说明",
          "[mindroom-ai/mindroom README](https://github.com/mindroom-ai/mindroom) — 安装方式、功能与集成",
          "[Docs: macOS app](https://docs.mindroom.chat/installation/macos-app/) — 本地模型、系统要求与托管中继",
          "[Privacy policy](https://docs.mindroom.chat/privacy/) — 服务器运营者能读到什么",
          "[Docs: security posture](https://docs.mindroom.chat/architecture/security-posture/) — 安全边界在哪里",
          "[v2026.12.696](https://github.com/mindroom-ai/mindroom/releases/tag/v2026.12.696) — 2026年12月25日发布的版本"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Moltis 评测介绍](/zh/power-local-llm/moltis-review) — 带网页界面的智能体服务器。",
          "[QwenPaw 评测介绍](/zh/power-local-llm/qwenpaw-review) — 带记忆的个人助手。",
          "[OpenAgent 评测介绍](/zh/power-local-llm/openagent-review) — 单文件自托管助手。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "MindRoom: البدء السريع يمرّر محادثاتك عبر خادمه الخاص",
    "seoTitle": "MindRoom: البدء السريع يمرّر محادثاتك عبر خادمه الخاص",
    "intro": "MindRoom نظام مفتوح المصدر يضع وكلاء الذكاء الاصطناعي في غرف محادثة Matrix وله تطبيقات محادثة خاصة، كما يصفه [موقعه](https://mindroom.chat). النسخة المعروضة 2026.12.696 وآخر تحديث لها في 25 ديسمبر 2026. تستند المراجعة إلى الموقع والمستودع والوثائق بعد قراءتها في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum البرنامج ولم تختبره.",
    "metaDescription": "مراجعة MindRoom: وكلاء مفتوحو المصدر في محادثات Matrix. ما يعمل على جهازك وما ينقله الخادم المستضاف وكيف تستضيف كل شيء.",
    "twitterDescription": "مراجعة MindRoom: في البدء السريع تعمل الوكلاء على جهازك، لكن خادم Matrix مستضافًا ينقل الرسائل.",
    "audience": "من يريدون مخاطبة وكلائهم من تطبيق محادثة ويهتمون بوجهة رسائلهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة MindRoom",
    "targetKeywords": [
      "مراجعة MindRoom",
      "وكلاء MindRoom",
      "MindRoom Matrix",
      "MindRoom نموذج محلي",
      "MindRoom استضافة ذاتية",
      "خصوصية MindRoom",
      "تطبيق MindRoom"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Qwen 3.8"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**يشغّل MindRoom وكلاء ذكاء اصطناعي تراسلهم كجهات اتصال على Matrix، ويصلهم بخدمات محادثة أخرى عبر جسور.** **في البدء السريع يعملون على جهازك، لكن رسائلك تمر عبر الخادم المستضاف mindroom.chat.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يبقى كل شيء على جهازي مع MindRoom؟",
        "answer": "ليس في البدء السريع. تقول الوثائق إن الوكلاء يعملون على جهاز Mac بينما ينقل خادم Matrix المستضاف mindroom.chat رسائلهم. والبديل الموثّق هو استضافة الخادم بنفسك.",
        "bullets": [
          "نماذج سحابية أو محلية، منها Ollama وllama.cpp.",
          "تطبيق macOS لمعالجات Apple أو أمر `uvx` واحد.",
          "ترخيص Apache-2.0، ومجلد استضافة واحد بترخيص BSL 1.1."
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
        "label": "قبل تثبيت MindRoom",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو MindRoom؟",
        "anchor": "what-is"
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
        "label": "تدفّق البيانات والصلاحيات",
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
            "text": "MindRoom بيئة تشغيل مفتوحة المصدر يكون فيها كل وكيل مستخدمًا على شبكة Matrix له ذاكرة وأدوات."
          },
          {
            "type": "plain-terms",
            "text": "تحادث مساعدين في تطبيق مراسلة يتذكرون ويبحثون في مستنداتك ويعملون بالأدوات التي تسمح بها."
          }
        ],
        "items": [
          "البدء السريع وتطبيق macOS يعتمدان على خادم Matrix المستضاف لنقل الرسائل.",
          "يقول المشروع إن التشفير من طرف إلى طرف على Matrix اختياري.",
          "النسخة 2026.12.696 وآخر تحديث في 25 ديسمبر 2026.",
          "تصدر النسخ بكثرة، وأحيانًا عدة نسخ في اليوم."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت MindRoom",
        "content": "**قرّر أولًا إن كان خادم المحادثة المستضاف مقبولًا لديك، ثم فعّل التشفير من طرف إلى طرف.**",
        "items": [
          "ما لا يظهر من البداية: بحسب [سياسة الخصوصية](https://docs.mindroom.chat/privacy/) يستطيع مشغّل الخادم قراءة نص الرسائل في الغرف غير المشفّرة.",
          "التشفير: من طرف إلى طرف يحمي المحتوى لا البيانات الوصفية، ويجب تفعيله.",
          "الأدوات: تصف [وثائق الأمان](https://docs.mindroom.chat/architecture/security-posture/) حاوية العامل بأنها حدّ الأمان الوحيد بين الوكيل وبيئة تشغيل MindRoom.",
          "تسجيل الدخول للنماذج: يتاح الدخول باشتراك مثل Codex؛ راجع شروط المزوّد أولًا. وينطبق ذلك على جسور المحادثة: راجع شروط كل خدمة.",
          "البدائل: [Moltis](/ar/power-local-llm/moltis-review) أو [QwenPaw](/ar/power-local-llm/qwenpaw-review) أو [OpenAgent](/ar/power-local-llm/openagent-review)."
        ],
        "note": "تمت القراءة في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق MindRoom ولم تختبره."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو MindRoom؟",
        "content": [
          "**كل وكيل في MindRoom حساب مستخدم على Matrix، وهو معيار محادثة مفتوح.** تخاطبه في MindRoom Chat أو أي عميل Matrix آخر، وتنقله الجسور إلى Slack وTelegram وWhatsApp وDiscord.",
          "يمكن للوكلاء والفرق مشاركة الغرف مع أشخاص آخرين. يذكر [المشروع](https://github.com/mindroom-ai/mindroom) الذاكرة والرسائل والمكالمات الصوتية ولوحة ويب وواجهة متوافقة مع OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "itemHeadings": true,
        "content": [
          "**على Mac بمعالج Apple استخدم حزمة Homebrew، وعلى غيره أمر `uvx`.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "تطبيق macOS",
            "كيفية الحصول عليه": "`brew install --cask mindroom-ai/tap/mindroom` (معالج Apple وmacOS 14 أو أحدث)"
          },
          {
            "الخيار": "سطر الأوامر",
            "كيفية الحصول عليه": "`uvx mindroom run` (يتطلب uv ونموذجًا)"
          },
          {
            "الخيار": "استضافة كاملة",
            "كيفية الحصول عليه": "[mindroom-stack](https://github.com/mindroom-ai/mindroom-stack) مع Docker Compose"
          },
          {
            "الخيار": "عملاء المحادثة",
            "كيفية الحصول عليه": "[App Store](https://apps.apple.com/sa/app/mindroom-ai/id6760272172) / [Google Play](https://play.google.com/store/apps/details?id=com.mindroom_ai.app&hl=ar) / [web](https://chat.mindroom.chat)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "كيفية الحصول عليه": "[mindroom.chat](https://mindroom.chat)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[docs.mindroom.chat/privacy](https://docs.mindroom.chat/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[mindroom-ai/mindroom](https://github.com/mindroom-ai/mindroom)"
          },
          {
            "الخيار": "السعر والترخيص",
            "كيفية الحصول عليه": "مجاني بترخيص Apache-2.0 (مجلد saas-platform: BSL 1.1)"
          },
          {
            "الخيار": "آخر تحديث",
            "كيفية الحصول عليه": "25 ديسمبر 2026 (النسخة 2026.12.696)"
          }
        ],
        "note": "النسخة المعروضة: 2026.12.696. تطبيقات الهاتف عملاء محادثة فقط، أما الوكلاء فيعملون على الحاسوب أو الخادم الذي تُعدّه."
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**يصف المشروع هذه القدرات.**"
        ],
        "items": [
          "**الأدوات:** أكثر من مئة تكامل إضافة إلى خوادم MCP، مع موافقة بلمسة على الأفعال التي تختارها.",
          "**الذاكرة:** يُحفظ الأشخاص والتفضيلات والسياق على قرصك وتُستعاد بين المحادثات.",
          "**الصوت:** تُفرَّغ الرسائل الصوتية ويمكن للوكلاء الانضمام إلى المكالمات.",
          "**العزل:** يمكن تشغيل الشيفرة في حاويات عمل منفصلة، ويقول الموقع إن ذلك مفعّل افتراضيًا في الخدمة المستضافة فقط.",
          "**النشر:** من حاسوب محمول واحد إلى Kubernetes عبر مخططات Helm."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفّق البيانات والصلاحيات",
        "content": [
          "**محتوى المحادثة وطلبات النموذج مساران منفصلان.** تمر الرسائل عبر خادم Matrix الذي تستخدمه، ويذهب النص المعالَج إلى مزوّد النموذج المختار أو يبقى على الجهاز مع نموذج محلي.",
          "يقدّم تطبيق macOS نماذج محلية بحسب حجم الذاكرة، من Qwen 3.5 2B لذاكرة 8 إلى 15 GB حتى Qwen 3.8 27B من 32 GB، بسياق محلي قدره 8,192 رمزًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نفحص حركة الشبكة ولم نتحقق من التشفير."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "يعمل على",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Moltis](/ar/power-local-llm/moltis-review)",
            "يعمل على": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "خادم وكلاء في ملف تنفيذي واحد بواجهة ويب، ويصفه المشروع بأنه نسخة ألفا"
          },
          {
            "التطبيق": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "يعمل على": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "مساعد شخصي ببيئة تشغيل محلية مدمجة"
          },
          {
            "التطبيق": "[OpenAgent](/ar/power-local-llm/openagent-review)",
            "يعمل على": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "ملف تنفيذي واحد بواجهة ويب وقاعدة معرفة من المستندات"
          }
        ],
        "note": "تحقّق من المنصات والأسعار الحالية في كل صفحة؛ لم يُختبر أيٌّ منها مقابل MindRoom."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج الخادم المستضاف؟",
            "a": "لا. يوثّق المشروع تشغيلًا ذاتيًا كاملًا بخادم Matrix وتطبيق محادثة خاصين عبر Docker Compose."
          },
          {
            "q": "هل يعمل الوكلاء دون نموذج سحابي؟",
            "a": "نعم. تذكر الوثائق Ollama وllama.cpp ونقاط وصول أخرى متوافقة مع OpenAI، ويمكن لتطبيق macOS تنزيل نموذج محلي."
          },
          {
            "q": "هل تشغّل تطبيقات الهاتف نموذجًا؟",
            "a": "لا. هي عملاء للتحادث مع وكلاء يعملون في مكان آخر."
          },
          {
            "q": "ماذا يحدث لإعداداتي عند تجهيز نموذج محلي؟",
            "a": "يحفظ تطبيق macOS نسخة من ملف YAML ثم يعيد كتابة الملف الفعّال دون تعليقاته."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب MindRoom من تعجبه فكرة الوكلاء بوصفهم جهات اتصال ويرغب في حسم أمر الخادم والتشفير. وإن أردت مساعدًا خاصًا على جهاز واحد فقط، فواجهة ويب محلية بسيطة تتطلب إعدادًا أقل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[mindroom.chat](https://mindroom.chat) — نظرة على المنتج والموافقات والتشفير",
          "[mindroom-ai/mindroom README](https://github.com/mindroom-ai/mindroom) — طرق التثبيت والميزات والتكاملات",
          "[Docs: macOS app](https://docs.mindroom.chat/installation/macos-app/) — النماذج المحلية والمتطلبات والمرحّل المستضاف",
          "[Privacy policy](https://docs.mindroom.chat/privacy/) — ما يمكن لمشغّل الخادم قراءته",
          "[Docs: security posture](https://docs.mindroom.chat/architecture/security-posture/) — أين يقع حدّ الأمان",
          "[v2026.12.696](https://github.com/mindroom-ai/mindroom/releases/tag/v2026.12.696) — إصدار 25 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Moltis](/ar/power-local-llm/moltis-review) — خادم وكلاء بواجهة ويب.",
          "[مراجعة QwenPaw](/ar/power-local-llm/qwenpaw-review) — مساعد شخصي بذاكرة.",
          "[مراجعة OpenAgent](/ar/power-local-llm/openagent-review) — مساعد مستضاف ذاتيًا في ملف واحد.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "MindRoom 빠른 시작은 자체 서버로 대화를 중계",
    "seoTitle": "MindRoom 빠른 시작은 자체 서버로 대화를 중계",
    "intro": "MindRoom은 AI 에이전트를 Matrix 채팅방에 참여시키는 오픈소스 시스템이며 자체 채팅 앱이 있습니다([공식 사이트](https://mindroom.chat)). 대상 버전은 2026.12.696이며 최근 업데이트는 2026년 12월 25일입니다. 2026년 12월 25일에 공식 사이트, 저장소, 문서를 확인해 작성했으며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "MindRoom 리뷰: Matrix 채팅에서 쓰는 오픈소스 AI 에이전트. 내 컴퓨터에서 도는 부분, 호스팅 서버가 중계하는 내용, 전체 셀프호스팅 방법을 정리했습니다.",
    "twitterDescription": "MindRoom 빠른 시작에서는 에이전트가 내 컴퓨터에서 돌지만 메시지는 호스팅 Matrix 서버를 거칩니다.",
    "audience": "채팅 앱에서 자신의 에이전트와 대화하고 싶고 메시지의 행방이 중요한 사람.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MindRoom 리뷰",
    "targetKeywords": [
      "MindRoom 리뷰",
      "MindRoom 에이전트",
      "MindRoom Matrix",
      "MindRoom 로컬 모델",
      "MindRoom 셀프호스팅",
      "MindRoom 개인정보",
      "MindRoom 앱"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Qwen 3.8"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac",
      "Linux PC"
    ],
    "leadAnswerBlock": "**MindRoom은 연락처처럼 메시지를 보낼 수 있는 AI 에이전트를 Matrix에서 실행하고, 브리지로 다른 채팅 서비스에도 연결합니다.** **빠른 시작에서는 에이전트가 내 컴퓨터에서 돌지만 메시지는 호스팅되는 mindroom.chat 서버를 거칩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "MindRoom은 모든 것을 내 컴퓨터에 둡니까?",
        "answer": "빠른 시작에서는 아닙니다. 문서에 따르면 에이전트는 Mac에서 실행되고, 호스팅되는 Matrix 서버 mindroom.chat이 메시지를 중계합니다. 서버를 직접 운영하는 방법이 대안으로 문서화되어 있습니다.",
        "bullets": [
          "Ollama, llama.cpp를 비롯한 로컬 모델과 클라우드를 지원합니다.",
          "Apple Silicon용 macOS 앱 또는 `uvx` 명령 하나.",
          "Apache-2.0이며 호스팅용 폴더 하나는 BSL 1.1입니다."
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
        "label": "MindRoom 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "MindRoom란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 권한",
        "anchor": "privacy"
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
            "text": "MindRoom은 각 AI 에이전트가 Matrix 네트워크의 사용자로서 기억과 도구를 갖는 오픈소스 실행 환경입니다."
          },
          {
            "type": "plain-terms",
            "text": "메신저에서 비서와 대화하면 기억하고, 문서를 검색하며, 허용한 도구로 작업합니다."
          }
        ],
        "items": [
          "빠른 시작과 macOS 앱은 호스팅 Matrix 서버로 메시지를 중계합니다.",
          "프로젝트에 따르면 Matrix 종단 간 암호화는 선택 사항입니다.",
          "버전 2026.12.696, 최근 업데이트는 2026년 12월 25일입니다.",
          "릴리스가 매우 잦아 하루에 여러 번 나오기도 합니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MindRoom 설치 전 확인 사항",
        "content": "**먼저 호스팅 채팅 서버를 받아들일 수 있는지 정하고, 사용한다면 종단 간 암호화를 켜십시오.**",
        "items": [
          "처음에는 잘 보이지 않는 점: [개인정보 처리방침](https://docs.mindroom.chat/privacy/)에 따르면 암호화되지 않은 방의 메시지 본문은 서버 운영자가 읽을 수 있습니다.",
          "암호화: 종단 간 암호화는 본문을 보호하지만 메타데이터는 보호하지 않으며 직접 켜야 합니다.",
          "도구: [보안 문서](https://docs.mindroom.chat/architecture/security-posture/)는 워커 컨테이너가 에이전트와 MindRoom 런타임 사이의 유일한 보안 경계라고 설명합니다.",
          "모델 로그인: Codex 같은 구독 로그인도 가능합니다. 먼저 해당 업체 약관을 확인하십시오. 채팅 브리지도 마찬가지이므로 각 서비스의 약관을 확인하십시오.",
          "대안: [Moltis](/ko/power-local-llm/moltis-review), [QwenPaw](/ko/power-local-llm/qwenpaw-review), [OpenAgent](/ko/power-local-llm/openagent-review)."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 MindRoom를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "MindRoom란?",
        "content": [
          "**MindRoom의 각 에이전트는 개방형 채팅 표준 Matrix의 사용자 계정입니다.** MindRoom Chat이나 다른 Matrix 클라이언트에서 대화하며, 브리지로 Slack, Telegram, WhatsApp, Discord에도 연결합니다.",
          "에이전트와 팀은 다른 사람과 방을 함께 쓸 수 있습니다. [프로젝트](https://github.com/mindroom-ai/mindroom)는 기억, 음성 메시지와 통화, 웹 대시보드, OpenAI 호환 API를 소개합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "itemHeadings": true,
        "content": [
          "**Apple Silicon Mac에서는 Homebrew cask를, 다른 컴퓨터에서는 `uvx` 명령을 씁니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳과 설명"
        ],
        "rows": [
          {
            "항목": "macOS 앱",
            "받는 곳과 설명": "`brew install --cask mindroom-ai/tap/mindroom`(Apple Silicon, macOS 14 이상)"
          },
          {
            "항목": "명령줄",
            "받는 곳과 설명": "`uvx mindroom run`(uv와 모델 필요)"
          },
          {
            "항목": "전체 셀프호스팅",
            "받는 곳과 설명": "Docker Compose로 [mindroom-stack](https://github.com/mindroom-ai/mindroom-stack) 실행"
          },
          {
            "항목": "채팅 클라이언트",
            "받는 곳과 설명": "[App Store](https://apps.apple.com/kr/app/mindroom-ai/id6760272172) / [Google Play](https://play.google.com/store/apps/details?id=com.mindroom_ai.app&hl=ko) / [web](https://chat.mindroom.chat)"
          },
          {
            "항목": "공식 웹사이트",
            "받는 곳과 설명": "[mindroom.chat](https://mindroom.chat)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 곳과 설명": "[docs.mindroom.chat/privacy](https://docs.mindroom.chat/privacy/)"
          },
          {
            "항목": "소스 코드",
            "받는 곳과 설명": "[mindroom-ai/mindroom](https://github.com/mindroom-ai/mindroom)"
          },
          {
            "항목": "가격 및 라이선스",
            "받는 곳과 설명": "무료(Apache-2.0, saas-platform 폴더는 BSL 1.1)"
          },
          {
            "항목": "최근 업데이트",
            "받는 곳과 설명": "2026년 12월 25일(버전 2026.12.696)"
          }
        ],
        "note": "대상 버전: 2026.12.696. 휴대전화 앱은 채팅 클라이언트이며 에이전트는 직접 준비한 컴퓨터나 서버에서 실행됩니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**프로젝트가 설명하는 기능은 다음과 같습니다.**"
        ],
        "items": [
          "**도구:** 백 개가 넘는 연동과 MCP 서버를 쓰며, 지정한 동작은 한 번의 탭으로 승인합니다.",
          "**기억:** 사람, 취향, 맥락을 내 디스크에 저장해 대화 사이에 이어 갑니다.",
          "**음성:** 음성 메시지를 받아쓰고 에이전트가 음성 통화에 참여합니다.",
          "**샌드박스:** 코드를 별도의 워커 컨테이너에서 실행할 수 있으며, 공식 사이트는 기본으로 켜진 것은 호스팅 서비스뿐이라고 밝힙니다.",
          "**배포:** 노트북 한 대부터 Helm 차트를 이용한 Kubernetes까지."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**채팅 내용과 모델 요청은 경로가 다릅니다.** 메시지는 사용하는 Matrix 서버를 거치고, 처리할 텍스트는 선택한 모델 업체로 가거나 로컬 모델이면 컴퓨터에 남습니다.",
          "macOS 앱은 메모리 크기에 따라 로컬 모델을 제공합니다. 8~15 GB는 Qwen 3.5 2B, 32 GB 이상은 Qwen 3.8 27B이며 로컬 컨텍스트는 8,192 토큰입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "네트워크 트래픽을 조사하거나 암호화를 검증하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "실행 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Moltis](/ko/power-local-llm/moltis-review)",
            "실행 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "웹 화면을 갖춘 단일 바이너리 에이전트 서버. 프로젝트는 알파라고 밝힙니다"
          },
          {
            "앱": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "실행 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "로컬 실행 환경을 내장한 개인 비서"
          },
          {
            "앱": "[OpenAgent](/ko/power-local-llm/openagent-review)",
            "실행 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "웹 화면과 문서 지식 베이스를 갖춘 단일 바이너리"
          }
        ],
        "note": "최신 지원 플랫폼과 가격은 각 페이지에서 확인하십시오. MindRoom와 비교 테스트를 하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "호스팅 서버가 꼭 필요합니까?",
            "a": "아닙니다. 자체 Matrix 서버와 채팅 앱을 Docker Compose로 운영하는 완전 셀프호스팅 구성이 문서화되어 있습니다."
          },
          {
            "q": "클라우드 모델 없이도 동작합니까?",
            "a": "그렇습니다. Ollama, llama.cpp 등 OpenAI 호환 엔드포인트가 안내되며 macOS 앱은 로컬 모델을 내려받을 수 있습니다."
          },
          {
            "q": "휴대전화 앱이 모델을 실행합니까?",
            "a": "아닙니다. 다른 곳에서 실행되는 에이전트와 대화하는 클라이언트입니다."
          },
          {
            "q": "로컬 모델을 설정하면 구성 파일은 어떻게 됩니까?",
            "a": "macOS 앱이 YAML 파일을 백업하고 주석 없이 사용 중인 파일을 다시 씁니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "MindRoom은 에이전트를 채팅 상대로 두고 싶고 서버와 암호화를 직접 결정할 사람에게 맞습니다. 컴퓨터 한 대에서 쓸 개인 비서만 원한다면 간단한 로컬 웹 화면이 설정할 것이 적습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[mindroom.chat](https://mindroom.chat) — 제품 개요, 승인 기능, 암호화 설명",
          "[mindroom-ai/mindroom README](https://github.com/mindroom-ai/mindroom) — 설치 경로, 기능, 연동",
          "[Docs: macOS app](https://docs.mindroom.chat/installation/macos-app/) — 로컬 모델, 요구 사항, 호스팅 중계",
          "[Privacy policy](https://docs.mindroom.chat/privacy/) — 홈서버 운영자가 읽을 수 있는 것",
          "[Docs: security posture](https://docs.mindroom.chat/architecture/security-posture/) — 보안 경계의 위치",
          "[v2026.12.696](https://github.com/mindroom-ai/mindroom/releases/tag/v2026.12.696) — 2026년 12월 25일 배포 버전"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Moltis 리뷰](/ko/power-local-llm/moltis-review) — 웹 화면을 갖춘 에이전트 서버.",
          "[QwenPaw 리뷰](/ko/power-local-llm/qwenpaw-review) — 기억을 갖춘 개인 비서.",
          "[OpenAgent 리뷰](/ko/power-local-llm/openagent-review) — 단일 파일 셀프호스팅 비서.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
