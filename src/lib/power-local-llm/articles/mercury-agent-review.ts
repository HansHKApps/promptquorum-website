// Mercury Agent Review: open-source personal AI agent by Cosmic Stack (mercuryagent.sh), not the separate Mercury CLI project
// Slug: mercury-agent-review
// Facts read 2026-12-25: mercuryagent.sh (home, download, docs, privacy, cloud), github.com/cosmicstack-labs/mercury-agent (README, LICENSE MIT, CHANGELOG, SECURITY, release v1.5.7, issues 317 and 373-376, fix pull requests, plugins/captcha README). Not hands-on tested. No pictures (owner rule 2026-12-25).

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
    "originalSource": "https://mercuryagent.sh/",
    "nugget": {
      "angle": "open permission reports on chat channels",
      "fact": "Four reports about approvals on chat channels and sub-agents, opened on 23 December 2026 by one GitHub user (issues 373 to 376), were still open on 25 December 2026 and their fix pull requests were not merged.",
      "sourceUrl": "https://github.com/cosmicstack-labs/mercury-agent/issues/376",
      "readDate": "2026-12-25"
    },
    "title": "Mercury Agent Review: Check Chat-Channel Permissions First",
    "seoTitle": "Mercury Agent Review: Check Chat Permissions First",
    "intro": "[Mercury Agent](https://mercuryagent.sh/) is an MIT-licensed personal AI agent from Cosmic Stack that runs on your own computer and can be reached from a desktop app, the terminal and chat apps. It works with cloud providers or local models. Before you connect it to a shared chat, read the open reports about approvals below. This review is based on the website, repository and issue tracker; PromptQuorum has not installed or tested Mercury.",
    "metaDescription": "Mercury Agent is a free MIT AI agent for your own computer. Before adding it to shared chats, see four open permission reports, local models and limits.",
    "twitterDescription": "Mercury Agent review: MIT-licensed local agent, local or cloud models, and four open permission reports to check. Sources read, not tested.",
    "audience": "People who want an always-on agent on their own computer and need the permission, model and data facts first.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury agent review",
    "targetKeywords": [
      "mercury agent review",
      "mercury agent ollama",
      "mercury agent security",
      "mercury agent download",
      "mercury desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury Agent is a free, MIT-licensed AI agent that runs on your own computer and works with files, the shell, the web and chat apps.** The point to check first: on 25 December 2026, four reports about approvals on chat channels and sub-agents were still open in the project’s issue tracker. It is a hybrid tool: models can be local or from a cloud provider.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Mercury Agent run with a local model?",
        "answer": "Yes, according to the README: it lists Ollama, LM Studio, Rapid-MLX on Apple Silicon and OpenAI-compatible servers, next to cloud providers.",
        "bullets": [
          "MIT licence; Mercury Desktop for macOS, Windows and Linux plus a command-line runtime.",
          "Latest release read: v1.5.7, published on 24 December 2026.",
          "Desktop builds are not code-signed yet, according to the download page."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Mercury Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Mercury Agent",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Mercury Agent Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Use",
        "anchor": "models-and-local-use"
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
            "text": "Mercury Agent is an open-source agent on your own computer that uses local or cloud models and asks for approval depending on the permission mode."
          },
          {
            "type": "plain-terms",
            "text": "You install the desktop app or the command-line runtime, pick a model and give it tasks. It can read and change files and run commands, so the permission settings matter."
          }
        ],
        "items": [
          "Free and MIT-licensed; developer Cosmic Stack.",
          "Local models through Ollama, LM Studio, Rapid-MLX or an OpenAI-compatible server, or cloud providers with your own keys.",
          "Three permission modes: Auto, Ask Me and Allow All.",
          "Four open permission reports from one GitHub user, with fixes not yet merged when read."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Mercury Agent",
        "content": "**Read the open reports before you let other people message your Mercury.**",
        "items": [
          "Open reports: a GitHub user filed issues [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375) and [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376) on 23 December 2026. They say approvals can be bypassed by sub-agents, by Allow All set from Signal, by Signal group members and by channel members approving their own request.",
          "Status on 25 December 2026: the four issues were open and the fix pull requests were not merged. The 1.5.7 release notes do not name them. PromptQuorum has not reproduced them.",
          "Our suggestion until they are closed: do not share Mercury’s chat channels with people you would not give a shell on your machine.",
          "First launch: the [download page](https://mercuryagent.sh/download) says the desktop app is not code-signed, so macOS and Windows show a warning.",
          "Phone apps: the README says the iPhone and Android apps are not in the app stores yet and must be built from source."
        ],
        "note": "Read on 25 December 2026. Issue status can change; check the linked pages."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Mercury Agent",
        "content": [
          "**Download Mercury Desktop, or install the command-line runtime with one line.** The download page offers .dmg, .exe, .msi, AppImage, .deb and .rpm files. On a server you can use the script at mercuryagent.sh/install.sh or npm with Node.js 22 or newer."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://mercuryagent.sh)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://mercuryagent.sh/download)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://mercuryagent.sh/docs)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://mercuryagent.sh/privacy)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        "note": "Desktop needs macOS 11 or newer on Apple Silicon or Intel, Windows 10 or 11 on x64, or x64 Linux, according to the documentation and download page. No RAM requirement was found."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Mercury Agent"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Mercury Agent": "v1.5.7"
          },
          {
            "Attribute": "Last updated",
            "Mercury Agent": "24 December 2026 (release v1.5.7)"
          },
          {
            "Attribute": "Licence",
            "Mercury Agent": "MIT"
          },
          {
            "Attribute": "Platforms",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            "Attribute": "Price",
            "Mercury Agent": "Free; model costs depend on your provider"
          },
          {
            "Attribute": "Maker",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Mercury Agent Does",
        "content": [
          "**Mercury Agent carries out tasks on files, apps and accounts, not just chat.** The README lists files, shell, git, web access, Google Workspace, MCP servers, scheduled tasks, persistent bots and a local memory the project calls Second Brain.",
          "It is a different project from [Mercury CLI](/power-local-llm/mercury-cli-review), a terminal coding agent with a similar name."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**Mercury is hybrid: you choose where the model runs.** With a cloud provider, your prompts and the content the agent sends to the model go to that provider."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Local models",
            "What the project says": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), OpenAI-compatible servers"
          },
          {
            "Item": "Cloud models",
            "What the project says": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter and others"
          },
          {
            "Item": "Permission modes",
            "What the project says": "Auto (a reviewer model decides), Ask Me, Allow All"
          },
          {
            "Item": "Local storage",
            "What the project says": "Configuration, memory, chats and keys in ~/.mercury"
          },
          {
            "Item": "Optional hosting",
            "What the project says": "Mercury Cloud, a hosted service for remote access"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The maker says Mercury keeps your data on your machine and that the agent sends no telemetry.** We did not inspect network traffic to check this."
        ],
        "items": [
          "The [privacy policy](https://mercuryagent.sh/privacy) covers the phone and watch apps and says Cosmic Stack collects nothing; your AI provider processes what you send it.",
          "An optional [CAPTCHA plugin](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) can use vision models or paid solving services; its README says to use it within each site’s terms.",
          "An open [issue](https://github.com/cosmicstack-labs/mercury-agent/issues/317) asks for signed and notarised macOS builds.",
          "Built-in safeguards described by the project, such as a shell blocklist and injection checks, are maker claims that we have not tested."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury Agent vs. Alternatives",
        "content": [
          "These agent tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Mercury Agent",
            "Pick it when": "You want one agent reachable from desktop, terminal and chat apps",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a personal agent with persistent memory that improves its own skills",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Pick it when": "You want an orchestration framework for agent workflows",
            "Price": "Free; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Mercury Agent free?",
            "a": "The code is MIT-licensed and free. A cloud model provider bills you for usage; a local model does not."
          },
          {
            "q": "Is Mercury Agent safe?",
            "a": "It can run commands on your computer, and permission reports were open when read. Whether that risk is acceptable is your decision; this is not security advice."
          },
          {
            "q": "Is there a phone app?",
            "a": "There are native iPhone and Android remote apps in the repository, which you build from source for now."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Mercury Agent suits users who want a self-run agent with a desktop app and a choice of local or cloud models.",
          "The reservations: open permission reports on chat channels, unsigned desktop builds, and maker claims on safety and telemetry that PromptQuorum has not tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Mercury Agent website](https://mercuryagent.sh/) — product description and telemetry statement.",
          "[Download page](https://mercuryagent.sh/download) — installers and the code-signing note.",
          "[GitHub README](https://github.com/cosmicstack-labs/mercury-agent) — features, models and permission modes.",
          "[Release v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — version and date.",
          "[Issue tracker](https://github.com/cosmicstack-labs/mercury-agent/issues) — reports 317 and 373 to 376.",
          "[Privacy policy](https://mercuryagent.sh/privacy) — data handling of the phone apps."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Hermes Agent review](/power-local-llm/hermes-agent-review) — another self-hosted personal agent.",
          "[OpenClaw review](/power-local-llm/openclaw-review) — agent orchestration.",
          "[Local AI App Directory](/directory) — more local AI tools."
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
    "title": "Mercury Agent Review: Erst die Chat-Berechtigungen prüfen",
    "seoTitle": "Mercury Agent Review: Erst Chat-Berechtigungen prüfen",
    "intro": "[Mercury Agent](https://mercuryagent.sh/) ist ein persönlicher KI-Agent von Cosmic Stack unter MIT-Lizenz, der auf Ihrem eigenen Rechner läuft und über Desktop-App, Terminal und Chat-Apps erreichbar ist. Er arbeitet mit Cloud-Anbietern oder lokalen Modellen. Bevor Sie ihn an einen gemeinsamen Chat anschließen, lesen Sie die offenen Meldungen zu Freigaben. Grundlage sind Website, Repository und Issue-Tracker; PromptQuorum hat Mercury nicht installiert oder getestet.",
    "metaDescription": "Mercury Agent ist ein freier MIT-KI-Agent für den eigenen Rechner. Vor dem Einsatz in Gruppenchats: vier offene Meldungen zu Freigaben und die Grenzen.",
    "twitterDescription": "Mercury Agent Review: lokaler Agent unter MIT, lokale oder Cloud-Modelle und vier offene Meldungen zu Freigaben. Quellen gelesen, nicht getestet.",
    "audience": "Alle, die einen dauerhaft laufenden Agenten auf dem eigenen Rechner wollen und zuerst Berechtigungen, Modelle und Datenfluss kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury agent review",
    "targetKeywords": [
      "mercury agent review",
      "mercury agent ollama",
      "mercury agent sicherheit",
      "mercury agent download",
      "mercury desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury Agent ist ein kostenloser KI-Agent unter MIT-Lizenz, der auf Ihrem Rechner läuft und mit Dateien, Shell, Web und Chat-Apps arbeitet.** Zuerst zu prüfen: Am 25. Dezember 2026 waren im Issue-Tracker des Projekts vier Meldungen zu Freigaben in Chat-Kanälen und bei Unteragenten noch offen. Er ist ein Hybrid-Werkzeug: Modelle können lokal oder von einem Cloud-Anbieter kommen.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Mercury Agent mit einem lokalen Modell?",
        "answer": "Ja, laut README: Genannt werden Ollama, LM Studio, Rapid-MLX auf Apple Silicon und OpenAI-kompatible Server, neben Cloud-Anbietern.",
        "bullets": [
          "MIT-Lizenz; Mercury Desktop für macOS, Windows und Linux sowie eine Laufzeit für die Kommandozeile.",
          "Zuletzt gelesene Version: v1.5.7 vom 24. Dezember 2026.",
          "Die Desktop-Builds sind laut Download-Seite noch nicht code-signiert."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Mercury Agent installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Mercury Agent bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Mercury Agent macht",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Nutzung",
        "anchor": "models-and-local-use"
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
            "text": "Mercury Agent ist ein Open-Source-Agent auf Ihrem Rechner, der lokale oder Cloud-Modelle nutzt und je nach Berechtigungsmodus um Freigabe bittet."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die Desktop-App oder die Kommandozeilen-Laufzeit, wählen ein Modell und geben Aufgaben. Er kann Dateien lesen und ändern und Befehle ausführen, daher sind die Berechtigungen wichtig."
          }
        ],
        "items": [
          "Kostenlos und unter MIT-Lizenz; Entwickler ist Cosmic Stack.",
          "Lokale Modelle über Ollama, LM Studio, Rapid-MLX oder einen OpenAI-kompatiblen Server, oder Cloud-Anbieter mit eigenem Schlüssel.",
          "Drei Berechtigungsmodi: Auto, Ask Me und Allow All.",
          "Vier offene Meldungen eines GitHub-Nutzers zu Freigaben, Korrekturen beim Lesen noch nicht eingepflegt."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Mercury Agent installieren",
        "content": "**Lesen Sie die offenen Meldungen, bevor Sie andere Personen an Ihren Mercury schreiben lassen.**",
        "items": [
          "Offene Meldungen: Ein GitHub-Nutzer hat am 23. Dezember 2026 die Issues [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375) und [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376) eingereicht. Demnach lassen sich Freigaben umgehen: durch Unteragenten, durch ein über Signal gesetztes Allow All, durch Mitglieder einer Signal-Gruppe und durch Kanalmitglieder, die ihre eigene Anfrage bestätigen.",
          "Stand 25. Dezember 2026: Die vier Issues waren offen, die Pull Requests mit den Korrekturen nicht gemergt. Die Versionshinweise zu 1.5.7 nennen sie nicht. PromptQuorum hat sie nicht nachgestellt.",
          "Unser Rat, solange sie offen sind: Teilen Sie die Chat-Kanäle von Mercury nur mit Personen, denen Sie auch eine Shell auf Ihrem Rechner geben würden.",
          "Erster Start: Laut [Download-Seite](https://mercuryagent.sh/download) ist die Desktop-App nicht code-signiert, macOS und Windows zeigen daher eine Warnung.",
          "Smartphone-Apps: Laut README sind die iPhone- und Android-Apps noch nicht in den App-Stores und müssen aus dem Quellcode gebaut werden."
        ],
        "note": "Gelesen am 25. Dezember 2026. Der Status der Issues kann sich ändern; prüfen Sie die verlinkten Seiten."
      },
      "getIt": {
        "id": "get-it",
        "title": "Mercury Agent bekommen",
        "content": [
          "**Laden Sie Mercury Desktop herunter oder installieren Sie die Kommandozeilen-Laufzeit mit einer Zeile.** Die Download-Seite bietet .dmg-, .exe-, .msi-, AppImage-, .deb- und .rpm-Dateien. Auf einem Server nutzen Sie das Skript unter mercuryagent.sh/install.sh oder npm mit Node.js 22 oder neuer."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[Website](https://mercuryagent.sh)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download](https://mercuryagent.sh/download)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://mercuryagent.sh/docs)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://mercuryagent.sh/privacy)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        "note": "Desktop braucht laut Dokumentation und Download-Seite macOS 11 oder neuer auf Apple Silicon oder Intel, Windows 10 oder 11 auf x64 oder ein x64-Linux. Eine Angabe zum Arbeitsspeicher haben wir nicht gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Mercury Agent"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Mercury Agent": "v1.5.7"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Mercury Agent": "24. Dezember 2026 (Version v1.5.7)"
          },
          {
            "Merkmal": "Lizenz",
            "Mercury Agent": "MIT"
          },
          {
            "Merkmal": "Plattformen",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            "Merkmal": "Preis",
            "Mercury Agent": "Kostenlos; Modellkosten je nach Anbieter"
          },
          {
            "Merkmal": "Entwickler",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Mercury Agent macht",
        "content": [
          "**Mercury Agent erledigt Aufgaben an Dateien, Apps und Konten, nicht nur Chats.** Das README nennt Dateien, Shell, Git, Webzugriff, Google Workspace, MCP-Server, geplante Aufgaben, dauerhafte Bots und ein lokales Gedächtnis namens Second Brain.",
          "Er ist ein anderes Projekt als [Mercury CLI](/de/power-local-llm/mercury-cli-review), ein Terminal-Coding-Agent mit ähnlichem Namen."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**Mercury ist hybrid: Sie bestimmen, wo das Modell läuft.** Bei einem Cloud-Anbieter gehen Ihre Eingaben und die vom Agenten an das Modell gesendeten Inhalte an diesen Anbieter."
        ],
        "columns": [
          "Angebot",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Angebot": "Lokale Modelle",
            "Laut Projekt": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), OpenAI-kompatible Server"
          },
          {
            "Angebot": "Cloud-Modelle",
            "Laut Projekt": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter und weitere"
          },
          {
            "Angebot": "Berechtigungsmodi",
            "Laut Projekt": "Auto (ein Prüfmodell entscheidet), Ask Me, Allow All"
          },
          {
            "Angebot": "Lokale Speicherung",
            "Laut Projekt": "Konfiguration, Gedächtnis, Chats und Schlüssel in ~/.mercury"
          },
          {
            "Angebot": "Optionales Hosting",
            "Laut Projekt": "Mercury Cloud, ein gehosteter Dienst für den Fernzugriff"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Hersteller bleiben Ihre Daten auf Ihrem Rechner und der Agent sendet keine Telemetrie.** Den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Die [Datenschutzerklärung](https://mercuryagent.sh/privacy) betrifft die Apps für Smartphone und Uhr und sagt, Cosmic Stack erhebe nichts; Ihr KI-Anbieter verarbeitet, was Sie ihm senden.",
          "Ein optionales [CAPTCHA-Plugin](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) kann Bildmodelle oder kostenpflichtige Lösedienste nutzen; laut README soll es im Rahmen der Nutzungsbedingungen der jeweiligen Website verwendet werden.",
          "Ein offenes [Issue](https://github.com/cosmicstack-labs/mercury-agent/issues/317) fordert signierte und notarisierte macOS-Builds.",
          "Vom Projekt beschriebene Schutzmechanismen wie Shell-Sperrliste und Injection-Prüfungen sind Herstellerangaben, die wir nicht getestet haben."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury Agent im Vergleich mit Alternativen",
        "content": [
          "Diese Agenten-Werkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Mercury Agent",
            "Wählen, wenn": "Sie wollen einen Agenten, der per Desktop, Terminal und Chat-Apps erreichbar ist",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Wählen, wenn": "Sie wollen einen persönlichen Agenten mit dauerhaftem Gedächtnis, der seine Fähigkeiten selbst verbessert",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Wählen, wenn": "Sie wollen ein Orchestrierungs-Framework für Agenten-Abläufe",
            "Preis": "Kostenlos; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Mercury Agent kostenlos?",
            "a": "Der Code steht unter MIT-Lizenz und ist kostenlos. Ein Cloud-Modellanbieter rechnet die Nutzung ab, ein lokales Modell nicht."
          },
          {
            "q": "Ist Mercury Agent sicher?",
            "a": "Er kann Befehle auf Ihrem Rechner ausführen, und beim Lesen waren Meldungen zu Freigaben offen. Ob das Risiko vertretbar ist, entscheiden Sie; dies ist keine Sicherheitsberatung."
          },
          {
            "q": "Gibt es eine Smartphone-App?",
            "a": "Im Repository liegen native Fernsteuerungs-Apps für iPhone und Android, die Sie derzeit selbst bauen müssen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Mercury Agent passt zu Nutzern, die einen selbst betriebenen Agenten mit Desktop-App und Wahl zwischen lokalen und Cloud-Modellen wollen.",
          "Die Vorbehalte: offene Meldungen zu Freigaben in Chat-Kanälen, unsignierte Desktop-Builds und Herstellerangaben zu Sicherheit und Telemetrie, die PromptQuorum nicht getestet hat."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Mercury Agent](https://mercuryagent.sh/) — Produktbeschreibung und Aussage zur Telemetrie.",
          "[Download-Seite](https://mercuryagent.sh/download) — Installer und Hinweis zur Signatur.",
          "[README auf GitHub](https://github.com/cosmicstack-labs/mercury-agent) — Funktionen, Modelle und Berechtigungsmodi.",
          "[Version v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — Versionsnummer und Datum.",
          "[Issue-Tracker](https://github.com/cosmicstack-labs/mercury-agent/issues) — Meldungen 317 und 373 bis 376.",
          "[Datenschutzerklärung](https://mercuryagent.sh/privacy) — Datenverarbeitung der Smartphone-Apps."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Hermes Agent im Überblick](/de/power-local-llm/hermes-agent-review) — ein weiterer selbst gehosteter persönlicher Agent.",
          "[OpenClaw im Überblick](/de/power-local-llm/openclaw-review) — Orchestrierung von Agenten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "title": "Mercury Agent : vérifiez d’abord les autorisations du chat",
    "seoTitle": "Mercury Agent : vérifiez les autorisations du chat",
    "intro": "[Mercury Agent](https://mercuryagent.sh/) est un agent d’IA personnel de Cosmic Stack, sous licence MIT, qui tourne sur votre ordinateur et se pilote depuis une application de bureau, le terminal ou des messageries. Il fonctionne avec des fournisseurs cloud ou des modèles locaux. Avant de le relier à un chat partagé, lisez les signalements ouverts sur les autorisations. Cette fiche repose sur le site, le dépôt et le suivi des tickets ; PromptQuorum n’a ni installé ni testé Mercury.",
    "metaDescription": "Mercury Agent, agent d’IA gratuit sous MIT pour votre ordinateur. Avant un chat partagé : quatre signalements ouverts sur les autorisations et les limites.",
    "twitterDescription": "Mercury Agent : agent local sous MIT, modèles locaux ou cloud, et quatre signalements ouverts sur les autorisations. Sources lues, non testé.",
    "audience": "Les personnes qui veulent un agent permanent sur leur ordinateur et ont d’abord besoin des faits sur les autorisations, les modèles et les données.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury agent review",
    "targetKeywords": [
      "mercury agent avis",
      "mercury agent ollama",
      "mercury agent sécurité",
      "télécharger mercury agent",
      "mercury desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury Agent est un agent d’IA gratuit sous licence MIT qui tourne sur votre ordinateur et agit sur les fichiers, le shell, le web et les messageries.** Point à vérifier d’abord : au 25 décembre 2026, quatre signalements sur les autorisations dans les canaux de discussion et les sous-agents restaient ouverts. L’outil est hybride : le modèle peut être local ou chez un fournisseur cloud.",
    "quickAnswerTop": {
      "fr": {
        "question": "Mercury Agent fonctionne-t-il avec un modèle local ?",
        "answer": "Oui, selon le README : il cite Ollama, LM Studio, Rapid-MLX sur Apple Silicon et les serveurs compatibles OpenAI, en plus des fournisseurs cloud.",
        "bullets": [
          "Licence MIT ; Mercury Desktop pour macOS, Windows et Linux et un moteur en ligne de commande.",
          "Dernière version lue : v1.5.7, publiée le 24 décembre 2026.",
          "Les versions de bureau ne sont pas encore signées, selon la page de téléchargement."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Mercury Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Mercury Agent",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Mercury Agent",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et usage local",
        "anchor": "models-and-local-use"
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
        "label": "À lire aussi",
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
            "text": "Mercury Agent est un agent open source sur votre ordinateur, avec des modèles locaux ou cloud, qui demande une autorisation selon le mode choisi."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l’application de bureau ou la version en ligne de commande, choisissez un modèle et confiez des tâches. Il peut lire et modifier des fichiers et lancer des commandes : les autorisations comptent."
          }
        ],
        "items": [
          "Gratuit, sous licence MIT ; développé par Cosmic Stack.",
          "Modèles locaux via Ollama, LM Studio, Rapid-MLX ou un serveur compatible OpenAI, ou fournisseurs cloud avec vos clés.",
          "Trois modes d’autorisation : Auto, Ask Me et Allow All.",
          "Quatre signalements ouverts d’un utilisateur GitHub sur les autorisations, correctifs non fusionnés à la lecture."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Mercury Agent",
        "content": "**Lisez les signalements ouverts avant de laisser d’autres personnes écrire à votre Mercury.**",
        "items": [
          "Signalements ouverts : un utilisateur GitHub a déposé le 23 décembre 2026 les tickets [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375) et [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376). Selon eux, les autorisations peuvent être contournées par des sous-agents, par un Allow All activé depuis Signal, par des membres d’un groupe Signal et par des membres d’un canal approuvant leur propre demande.",
          "État au 25 décembre 2026 : les quatre tickets étaient ouverts et les correctifs proposés non fusionnés. Les notes de la version 1.5.7 ne les mentionnent pas. PromptQuorum ne les a pas reproduits.",
          "Notre conseil tant qu’ils sont ouverts : ne partagez les canaux de Mercury qu’avec des personnes à qui vous donneriez un accès shell à votre machine.",
          "Premier lancement : selon la [page de téléchargement](https://mercuryagent.sh/download), l’application de bureau n’est pas signée, macOS et Windows affichent donc un avertissement.",
          "Applications mobiles : selon le README, les applications iPhone et Android ne sont pas encore dans les boutiques et se compilent depuis les sources."
        ],
        "note": "Consulté le 25 décembre 2026. L’état des tickets peut changer ; vérifiez les pages liées."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Mercury Agent",
        "content": [
          "**Téléchargez Mercury Desktop, ou installez la version en ligne de commande en une ligne.** La page de téléchargement propose des fichiers .dmg, .exe, .msi, AppImage, .deb et .rpm. Sur un serveur, utilisez le script mercuryagent.sh/install.sh ou npm avec Node.js 22 ou plus récent."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://mercuryagent.sh)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement](https://mercuryagent.sh/download)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://mercuryagent.sh/docs)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://mercuryagent.sh/privacy)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        "note": "La version de bureau demande macOS 11 ou plus récent (Apple Silicon ou Intel), Windows 10 ou 11 en x64 ou un Linux x64, selon la documentation et la page de téléchargement. Aucune exigence de mémoire trouvée."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Mercury Agent"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Mercury Agent": "v1.5.7"
          },
          {
            "Critère": "Dernière mise à jour",
            "Mercury Agent": "24 décembre 2026 (version v1.5.7)"
          },
          {
            "Critère": "Licence",
            "Mercury Agent": "MIT"
          },
          {
            "Critère": "Plateformes",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            "Critère": "Prix",
            "Mercury Agent": "Gratuit ; coût des modèles selon le fournisseur"
          },
          {
            "Critère": "Éditeur",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Mercury Agent",
        "content": [
          "**Mercury Agent exécute des tâches sur des fichiers, des applications et des comptes, au-delà de la conversation.** Le README cite les fichiers, le shell, git, le web, Google Workspace, les serveurs MCP, les tâches planifiées, des bots permanents et une mémoire locale appelée Second Brain.",
          "C’est un projet distinct de [Mercury CLI](/fr/power-local-llm/mercury-cli-review), un agent de code en terminal au nom proche."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**Mercury est hybride : vous choisissez où tourne le modèle.** Avec un fournisseur cloud, vos demandes et les contenus envoyés au modèle par l’agent vont chez ce fournisseur."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), serveurs compatibles OpenAI"
          },
          {
            "Élément": "Modèles cloud",
            "Selon le projet": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter et d’autres"
          },
          {
            "Élément": "Modes d’autorisation",
            "Selon le projet": "Auto (un modèle relecteur décide), Ask Me, Allow All"
          },
          {
            "Élément": "Stockage local",
            "Selon le projet": "Configuration, mémoire, discussions et clés dans ~/.mercury"
          },
          {
            "Élément": "Hébergement facultatif",
            "Selon le projet": "Mercury Cloud, service hébergé pour l’accès à distance"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’éditeur indique que vos données restent sur votre machine et que l’agent n’envoie aucune télémétrie.** Nous n’avons pas inspecté le trafic réseau."
        ],
        "items": [
          "La [politique de confidentialité](https://mercuryagent.sh/privacy) couvre les applications pour téléphone et montre et dit que Cosmic Stack ne collecte rien ; votre fournisseur d’IA traite ce que vous lui envoyez.",
          "Un [greffon CAPTCHA](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) facultatif peut utiliser des modèles de vision ou des services de résolution payants ; son README demande de respecter les conditions de chaque site.",
          "Un [ticket ouvert](https://github.com/cosmicstack-labs/mercury-agent/issues/317) réclame des versions macOS signées et notariées.",
          "Les protections décrites par le projet, comme la liste de commandes bloquées et les contrôles d’injection, sont des affirmations de l’éditeur que nous n’avons pas testées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury Agent face aux alternatives",
        "content": [
          "Ces outils agents figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Mercury Agent",
            "À choisir si": "Vous voulez un agent accessible depuis le bureau, le terminal et les messageries",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent personnel à mémoire persistante qui améliore ses compétences",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "À choisir si": "Vous voulez un cadre d’orchestration de flux d’agents",
            "Prix": "Gratuit ; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Mercury Agent est-il gratuit ?",
            "a": "Le code est sous licence MIT et gratuit. Un fournisseur cloud facture l’usage ; un modèle local, non."
          },
          {
            "q": "Mercury Agent est-il sûr ?",
            "a": "Il peut lancer des commandes sur votre ordinateur et des signalements sur les autorisations étaient ouverts à la lecture. L’acceptation de ce risque vous revient ; ceci n’est pas un conseil de sécurité."
          },
          {
            "q": "Existe-t-il une application mobile ?",
            "a": "Le dépôt contient des applications de télécommande natives pour iPhone et Android, à compiler vous-même pour l’instant."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Mercury Agent convient à qui veut un agent auto-hébergé avec application de bureau et le choix entre modèles locaux ou cloud.",
          "Les réserves : signalements ouverts sur les autorisations des canaux, versions de bureau non signées et affirmations de l’éditeur sur la sécurité et la télémétrie que PromptQuorum n’a pas testées."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Mercury Agent](https://mercuryagent.sh/) — description et déclaration sur la télémétrie.",
          "[Page de téléchargement](https://mercuryagent.sh/download) — installateurs et note sur la signature.",
          "[README sur GitHub](https://github.com/cosmicstack-labs/mercury-agent) — fonctions, modèles et modes d’autorisation.",
          "[Version v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — numéro et date.",
          "[Suivi des tickets](https://github.com/cosmicstack-labs/mercury-agent/issues) — signalements 317 et 373 à 376.",
          "[Politique de confidentialité](https://mercuryagent.sh/privacy) — données des applications mobiles."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Fiche Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un autre agent personnel auto-hébergé.",
          "[Fiche OpenClaw](/fr/power-local-llm/openclaw-review) — orchestration d’agents.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "title": "Mercury Agent: revisa antes los permisos del chat",
    "seoTitle": "Mercury Agent: revisa antes los permisos del chat",
    "intro": "[Mercury Agent](https://mercuryagent.sh/) es un agente de IA personal de Cosmic Stack con licencia MIT que se ejecuta en tu propio ordenador y se maneja desde una app de escritorio, la terminal o apps de chat. Funciona con proveedores en la nube o con modelos locales. Antes de conectarlo a un chat compartido, lee los avisos abiertos sobre aprobaciones. Este análisis se basa en la web, el repositorio y el registro de incidencias; PromptQuorum no ha instalado ni probado Mercury.",
    "metaDescription": "Mercury Agent es un agente de IA gratuito (MIT) para tu ordenador. Antes de usarlo en chats compartidos: cuatro avisos abiertos sobre permisos y límites.",
    "twitterDescription": "Mercury Agent: agente local con licencia MIT, modelos locales o en la nube y cuatro avisos abiertos sobre permisos. Fuentes leídas, sin probar.",
    "audience": "Quien quiera un agente siempre activo en su ordenador y necesite antes los datos sobre permisos, modelos y privacidad.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury agent review",
    "targetKeywords": [
      "mercury agent análisis",
      "mercury agent ollama",
      "mercury agent seguridad",
      "descargar mercury agent",
      "mercury desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury Agent es un agente de IA gratuito con licencia MIT que se ejecuta en tu ordenador y trabaja con archivos, la shell, la web y apps de chat.** Lo primero que conviene revisar: el 25 de diciembre de 2026 seguían abiertos cuatro avisos sobre aprobaciones en canales de chat y subagentes. Es una herramienta híbrida: el modelo puede ser local o de un proveedor en la nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Mercury Agent con un modelo local?",
        "answer": "Sí, según el README: menciona Ollama, LM Studio, Rapid-MLX en Apple Silicon y servidores compatibles con OpenAI, además de proveedores en la nube.",
        "bullets": [
          "Licencia MIT; Mercury Desktop para macOS, Windows y Linux y un motor de línea de comandos.",
          "Última versión leída: v1.5.7, publicada el 24 de diciembre de 2026.",
          "Las versiones de escritorio aún no están firmadas, según la página de descarga."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Mercury Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "Conseguir Mercury Agent",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Mercury Agent",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y uso local",
        "anchor": "models-and-local-use"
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
            "text": "Mercury Agent es un agente de código abierto en tu ordenador que usa modelos locales o en la nube y pide aprobación según el modo de permisos."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la app de escritorio o la versión de línea de comandos, eliges un modelo y le encargas tareas. Puede leer y cambiar archivos y ejecutar comandos, así que los permisos importan."
          }
        ],
        "items": [
          "Gratuito y con licencia MIT; lo desarrolla Cosmic Stack.",
          "Modelos locales con Ollama, LM Studio, Rapid-MLX o un servidor compatible con OpenAI, o proveedores en la nube con tus claves.",
          "Tres modos de permisos: Auto, Ask Me y Allow All.",
          "Cuatro avisos abiertos de un usuario de GitHub sobre permisos, con correcciones sin fusionar al consultarlos."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Mercury Agent",
        "content": "**Lee los avisos abiertos antes de dejar que otras personas escriban a tu Mercury.**",
        "items": [
          "Avisos abiertos: un usuario de GitHub registró el 23 de diciembre de 2026 las incidencias [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375) y [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376). Según ellas, las aprobaciones pueden eludirse mediante subagentes, con un Allow All activado desde Signal, por miembros de un grupo de Signal y por miembros de un canal que aprueban su propia petición.",
          "Estado el 25 de diciembre de 2026: las cuatro incidencias seguían abiertas y las correcciones propuestas no estaban fusionadas. Las notas de la versión 1.5.7 no las mencionan. PromptQuorum no las ha reproducido.",
          "Nuestra recomendación mientras sigan abiertas: comparte los canales de Mercury solo con personas a las que darías una shell en tu equipo.",
          "Primer arranque: según la [página de descarga](https://mercuryagent.sh/download), la app de escritorio no está firmada, por lo que macOS y Windows muestran un aviso.",
          "Apps móviles: según el README, las apps de iPhone y Android aún no están en las tiendas y hay que compilarlas desde el código."
        ],
        "note": "Consultado el 25 de diciembre de 2026. El estado de las incidencias puede cambiar; revisa las páginas enlazadas."
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Mercury Agent",
        "content": [
          "**Descarga Mercury Desktop o instala la versión de línea de comandos con una sola línea.** La página de descarga ofrece archivos .dmg, .exe, .msi, AppImage, .deb y .rpm. En un servidor puedes usar el script mercuryagent.sh/install.sh o npm con Node.js 22 o posterior."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://mercuryagent.sh)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga](https://mercuryagent.sh/download)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://mercuryagent.sh/docs)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://mercuryagent.sh/privacy)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        "note": "La versión de escritorio requiere macOS 11 o posterior (Apple Silicon o Intel), Windows 10 u 11 en x64 o Linux x64, según la documentación y la página de descarga. No encontramos un requisito de memoria."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Mercury Agent"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Mercury Agent": "v1.5.7"
          },
          {
            "Atributo": "Última actualización",
            "Mercury Agent": "24 de diciembre de 2026 (versión v1.5.7)"
          },
          {
            "Atributo": "Licencia",
            "Mercury Agent": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Precio",
            "Mercury Agent": "Gratis; el coste del modelo depende del proveedor"
          },
          {
            "Atributo": "Desarrollador",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Mercury Agent",
        "content": [
          "**Mercury Agent realiza tareas sobre archivos, apps y cuentas, no solo conversa.** El README cita archivos, shell, git, acceso web, Google Workspace, servidores MCP, tareas programadas, bots permanentes y una memoria local llamada Second Brain.",
          "Es un proyecto distinto de [Mercury CLI](/es/power-local-llm/mercury-cli-review), un agente de programación de terminal con un nombre parecido."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**Mercury es híbrido: tú decides dónde se ejecuta el modelo.** Con un proveedor en la nube, tus peticiones y el contenido que el agente envía al modelo van a ese proveedor."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Modelos locales",
            "Según el proyecto": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), servidores compatibles con OpenAI"
          },
          {
            "Elemento": "Modelos en la nube",
            "Según el proyecto": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter y otros"
          },
          {
            "Elemento": "Modos de permisos",
            "Según el proyecto": "Auto (decide un modelo revisor), Ask Me, Allow All"
          },
          {
            "Elemento": "Almacenamiento local",
            "Según el proyecto": "Configuración, memoria, chats y claves en ~/.mercury"
          },
          {
            "Elemento": "Alojamiento opcional",
            "Según el proyecto": "Mercury Cloud, servicio alojado para acceso remoto"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El fabricante dice que tus datos se quedan en tu equipo y que el agente no envía telemetría.** No hemos inspeccionado el tráfico de red."
        ],
        "items": [
          "La [política de privacidad](https://mercuryagent.sh/privacy) cubre las apps de teléfono y reloj y dice que Cosmic Stack no recoge nada; tu proveedor de IA trata lo que le envías.",
          "Un [complemento CAPTCHA](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) opcional puede usar modelos de visión o servicios de resolución de pago; su README pide respetar las condiciones de cada sitio.",
          "Una [incidencia abierta](https://github.com/cosmicstack-labs/mercury-agent/issues/317) pide versiones para macOS firmadas y notarizadas.",
          "Las protecciones que describe el proyecto, como la lista de comandos bloqueados y los controles de inyección, son afirmaciones del fabricante que no hemos probado."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury Agent frente a las alternativas",
        "content": [
          "Estas herramientas de agentes también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Mercury Agent",
            "Elígela si": "Quieres un agente accesible desde escritorio, terminal y apps de chat",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente personal con memoria persistente que mejora sus habilidades",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Elígela si": "Quieres un marco de orquestación para flujos de agentes",
            "Precio": "Gratis; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Mercury Agent?",
            "a": "El código tiene licencia MIT y es gratuito. Un proveedor en la nube cobra el uso; un modelo local, no."
          },
          {
            "q": "¿Es seguro Mercury Agent?",
            "a": "Puede ejecutar comandos en tu equipo y había avisos abiertos sobre permisos al consultarlo. Tú decides si ese riesgo es aceptable; esto no es asesoramiento de seguridad."
          },
          {
            "q": "¿Hay app para el móvil?",
            "a": "El repositorio incluye apps nativas de control remoto para iPhone y Android que, por ahora, tienes que compilar tú."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Mercury Agent encaja con quien quiera un agente propio con app de escritorio y la opción de modelos locales o en la nube.",
          "Las reservas: avisos abiertos sobre permisos en los canales de chat, versiones de escritorio sin firmar y afirmaciones del fabricante sobre seguridad y telemetría que PromptQuorum no ha probado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Mercury Agent](https://mercuryagent.sh/) — descripción y declaración sobre telemetría.",
          "[Página de descarga](https://mercuryagent.sh/download) — instaladores y nota sobre la firma.",
          "[README en GitHub](https://github.com/cosmicstack-labs/mercury-agent) — funciones, modelos y modos de permisos.",
          "[Versión v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — número y fecha.",
          "[Registro de incidencias](https://github.com/cosmicstack-labs/mercury-agent/issues) — avisos 317 y 373 a 376.",
          "[Política de privacidad](https://mercuryagent.sh/privacy) — datos de las apps móviles."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Hermes Agent](/es/power-local-llm/hermes-agent-review) — otro agente personal autoalojado.",
          "[Análisis de OpenClaw](/es/power-local-llm/openclaw-review) — orquestación de agentes.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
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
    "title": "Mercury Agent: veja antes as permissões do chat",
    "seoTitle": "Mercury Agent: confira antes as permissões do chat",
    "intro": "O [Mercury Agent](https://mercuryagent.sh/) é um agente de IA pessoal da Cosmic Stack, com licença MIT, que roda no seu próprio computador e pode ser usado por um app de desktop, pelo terminal ou por apps de mensagem. Funciona com provedores em nuvem ou modelos locais. Antes de ligá-lo a um chat compartilhado, leia os relatos abertos sobre aprovações. Esta análise usa o site, o repositório e o registro de problemas; a PromptQuorum não instalou nem testou o Mercury.",
    "metaDescription": "Mercury Agent é um agente de IA gratuito (MIT) para o seu computador. Antes de usar em chats compartilhados: quatro relatos abertos sobre permissões.",
    "twitterDescription": "Mercury Agent: agente local com licença MIT, modelos locais ou em nuvem e quatro relatos abertos sobre permissões. Fontes lidas, sem teste.",
    "audience": "Quem quer um agente sempre ativo no próprio computador e precisa antes dos fatos sobre permissões, modelos e dados.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury agent review",
    "targetKeywords": [
      "mercury agent análise",
      "mercury agent ollama",
      "mercury agent segurança",
      "baixar mercury agent",
      "mercury desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Mercury Agent é um agente de IA gratuito com licença MIT que roda no seu computador e trabalha com arquivos, shell, web e apps de mensagem.** O primeiro ponto a conferir: em 25 de dezembro de 2026, quatro relatos sobre aprovações em canais de chat e subagentes continuavam abertos. É uma ferramenta híbrida: o modelo pode ser local ou de um provedor em nuvem.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Mercury Agent funciona com um modelo local?",
        "answer": "Sim, segundo o README: ele cita Ollama, LM Studio, Rapid-MLX em Apple Silicon e servidores compatíveis com OpenAI, além de provedores em nuvem.",
        "bullets": [
          "Licença MIT; Mercury Desktop para macOS, Windows e Linux e um runtime de linha de comando.",
          "Última versão lida: v1.5.7, publicada em 24 de dezembro de 2026.",
          "As versões de desktop ainda não são assinadas, segundo a página de download."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Mercury Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "Obter o Mercury Agent",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Mercury Agent faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e uso local",
        "anchor": "models-and-local-use"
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
        "label": "Leitura relacionada",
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
            "text": "O Mercury Agent é um agente de código aberto no seu computador que usa modelos locais ou em nuvem e pede aprovação conforme o modo de permissão."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o app de desktop ou a versão de linha de comando, escolhe um modelo e passa tarefas. Ele pode ler e alterar arquivos e executar comandos, então as permissões importam."
          }
        ],
        "items": [
          "Gratuito e com licença MIT; desenvolvido pela Cosmic Stack.",
          "Modelos locais via Ollama, LM Studio, Rapid-MLX ou servidor compatível com OpenAI, ou provedores em nuvem com suas chaves.",
          "Três modos de permissão: Auto, Ask Me e Allow All.",
          "Quatro relatos abertos de um usuário do GitHub sobre permissões, com correções ainda não integradas na leitura."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Mercury Agent",
        "content": "**Leia os relatos abertos antes de deixar outras pessoas enviarem mensagens ao seu Mercury.**",
        "items": [
          "Relatos abertos: um usuário do GitHub registrou em 23 de dezembro de 2026 os problemas [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375) e [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376). Segundo eles, as aprovações podem ser contornadas por subagentes, por um Allow All ativado pelo Signal, por membros de um grupo do Signal e por membros de um canal que aprovam o próprio pedido.",
          "Situação em 25 de dezembro de 2026: os quatro problemas estavam abertos e as correções propostas não tinham sido integradas. As notas da versão 1.5.7 não os citam. A PromptQuorum não os reproduziu.",
          "Nossa sugestão enquanto estiverem abertos: só compartilhe os canais do Mercury com quem você daria um shell na sua máquina.",
          "Primeira abertura: segundo a [página de download](https://mercuryagent.sh/download), o app de desktop não é assinado, então macOS e Windows mostram um aviso.",
          "Apps de celular: segundo o README, os apps para iPhone e Android ainda não estão nas lojas e precisam ser compilados a partir do código."
        ],
        "note": "Consultado em 25 de dezembro de 2026. O status dos problemas pode mudar; confira as páginas vinculadas."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Mercury Agent",
        "content": [
          "**Baixe o Mercury Desktop ou instale a versão de linha de comando com uma linha.** A página de download oferece arquivos .dmg, .exe, .msi, AppImage, .deb e .rpm. Em um servidor, use o script mercuryagent.sh/install.sh ou npm com Node.js 22 ou mais recente."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://mercuryagent.sh)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://mercuryagent.sh/download)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://mercuryagent.sh/docs)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://mercuryagent.sh/privacy)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        "note": "A versão de desktop exige macOS 11 ou mais recente (Apple Silicon ou Intel), Windows 10 ou 11 em x64 ou Linux x64, segundo a documentação e a página de download. Não encontramos requisito de memória."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Mercury Agent"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Mercury Agent": "v1.5.7"
          },
          {
            "Atributo": "Última atualização",
            "Mercury Agent": "24 de dezembro de 2026 (versão v1.5.7)"
          },
          {
            "Atributo": "Licença",
            "Mercury Agent": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            "Atributo": "Preço",
            "Mercury Agent": "Grátis; o custo do modelo depende do provedor"
          },
          {
            "Atributo": "Desenvolvedor",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Mercury Agent faz",
        "content": [
          "**O Mercury Agent executa tarefas em arquivos, apps e contas, não só conversa.** O README cita arquivos, shell, git, acesso à web, Google Workspace, servidores MCP, tarefas agendadas, bots permanentes e uma memória local chamada Second Brain.",
          "É um projeto diferente do [Mercury CLI](/pt/power-local-llm/mercury-cli-review), um agente de programação de terminal com nome parecido."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O Mercury é híbrido: você escolhe onde o modelo roda.** Com um provedor em nuvem, seus pedidos e o conteúdo que o agente envia ao modelo vão para esse provedor."
        ],
        "columns": [
          "Item",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Item": "Modelos locais",
            "Segundo o projeto": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), servidores compatíveis com OpenAI"
          },
          {
            "Item": "Modelos em nuvem",
            "Segundo o projeto": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter e outros"
          },
          {
            "Item": "Modos de permissão",
            "Segundo o projeto": "Auto (um modelo revisor decide), Ask Me, Allow All"
          },
          {
            "Item": "Armazenamento local",
            "Segundo o projeto": "Configuração, memória, conversas e chaves em ~/.mercury"
          },
          {
            "Item": "Hospedagem opcional",
            "Segundo o projeto": "Mercury Cloud, serviço hospedado para acesso remoto"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O fabricante diz que seus dados ficam na sua máquina e que o agente não envia telemetria.** Não inspecionamos o tráfego de rede."
        ],
        "items": [
          "A [política de privacidade](https://mercuryagent.sh/privacy) cobre os apps de celular e relógio e diz que a Cosmic Stack não coleta nada; seu provedor de IA processa o que você envia.",
          "Um [plugin de CAPTCHA](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) opcional pode usar modelos de visão ou serviços pagos de resolução; o README pede respeitar os termos de cada site.",
          "Um [problema aberto](https://github.com/cosmicstack-labs/mercury-agent/issues/317) pede versões para macOS assinadas e notarizadas.",
          "As proteções descritas pelo projeto, como a lista de comandos bloqueados e as checagens de injeção, são alegações do fabricante que não testamos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury Agent x alternativas",
        "content": [
          "Estas ferramentas de agentes também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Mercury Agent",
            "Escolha quando": "Você quer um agente acessível por desktop, terminal e apps de mensagem",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha quando": "Você quer um agente pessoal com memória persistente que melhora as próprias habilidades",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Escolha quando": "Você quer um framework de orquestração de fluxos de agentes",
            "Preço": "Grátis; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Mercury Agent é grátis?",
            "a": "O código tem licença MIT e é gratuito. Um provedor em nuvem cobra pelo uso; um modelo local, não."
          },
          {
            "q": "O Mercury Agent é seguro?",
            "a": "Ele pode executar comandos no seu computador e havia relatos abertos sobre permissões na leitura. Cabe a você decidir se o risco é aceitável; isto não é consultoria de segurança."
          },
          {
            "q": "Existe app para celular?",
            "a": "O repositório traz apps nativos de controle remoto para iPhone e Android, que por enquanto você mesmo precisa compilar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Mercury Agent combina com quem quer um agente próprio com app de desktop e a escolha entre modelos locais ou em nuvem.",
          "As ressalvas: relatos abertos sobre permissões nos canais de chat, versões de desktop sem assinatura e alegações do fabricante sobre segurança e telemetria que a PromptQuorum não testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Mercury Agent](https://mercuryagent.sh/) — descrição e declaração sobre telemetria.",
          "[Página de download](https://mercuryagent.sh/download) — instaladores e nota sobre assinatura.",
          "[README no GitHub](https://github.com/cosmicstack-labs/mercury-agent) — recursos, modelos e modos de permissão.",
          "[Versão v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — número e data.",
          "[Registro de problemas](https://github.com/cosmicstack-labs/mercury-agent/issues) — relatos 317 e 373 a 376.",
          "[Política de privacidade](https://mercuryagent.sh/privacy) — dados dos apps de celular."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — outro agente pessoal auto-hospedado.",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — orquestração de agentes.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "title": "Mercury Agent：まずチャットの権限を確認",
    "seoTitle": "Mercury Agent：まずチャットの権限を確認すべき理由",
    "intro": "[Mercury Agent](https://mercuryagent.sh/)は、Cosmic StackがMITライセンスで公開する個人向けAIエージェントです。自分のPC上で動き、デスクトップアプリ、ターミナル、チャットアプリから操作できます。クラウドの提供元でもローカルモデルでも使えます。共有チャットにつなぐ前に、承認に関する未解決の報告を確認してください。本ページは公式サイト、リポジトリ、課題一覧に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Mercury Agentは自分のPCで動く無料のMIT製AIエージェントです。共有チャットで使う前に、権限に関する未解決の報告4件とローカルモデル対応、制限を確認。",
    "twitterDescription": "Mercury Agent：MITライセンスのローカル型エージェント。ローカル／クラウドのモデルに対応し、権限に関する未解決報告4件あり。出典確認のみ、未テスト。",
    "audience": "自分のPCで常時動くエージェントを使いたく、まず権限・モデル・データの扱いを知りたい人。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury agent review",
    "targetKeywords": [
      "mercury agent レビュー",
      "mercury agent ollama",
      "mercury agent 安全性",
      "mercury agent ダウンロード",
      "mercury desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury Agentは、自分のPCで動き、ファイル、シェル、Web、チャットアプリを扱う無料のMITライセンス製AIエージェントです。**最初に確認したいのは、2026年12月25日時点で、チャット経路とサブエージェントの承認に関する報告4件が未解決だったことです。ローカルとクラウドの両方のモデルを使えるハイブリッド型です。",
    "quickAnswerTop": {
      "ja": {
        "question": "Mercury Agentはローカルモデルで動きますか？",
        "answer": "はい。READMEによると、クラウドの提供元に加え、Ollama、LM Studio、Apple Silicon向けのRapid-MLX、OpenAI互換サーバーに対応します。",
        "bullets": [
          "MITライセンス。macOS、Windows、Linux向けのMercury Desktopとコマンドライン版があります。",
          "確認した最新版は2026年12月24日公開のv1.5.7です。",
          "ダウンロードページによると、デスクトップ版はまだコード署名されていません。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Mercury Agentをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Mercury Agentの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Mercury Agentでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "評価",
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
            "text": "Mercury Agentは自分のPCで動くオープンソースのエージェントで、ローカルまたはクラウドのモデルを使い、権限モードに応じて承認を求めます。"
          },
          {
            "type": "plain-terms",
            "text": "デスクトップ版かコマンドライン版を入れ、モデルを選んで作業を頼みます。ファイルの読み書きやコマンド実行ができるため、権限設定が重要です。"
          }
        ],
        "items": [
          "無料でMITライセンス。開発元はCosmic Stackです。",
          "Ollama、LM Studio、Rapid-MLX、OpenAI互換サーバーのローカルモデル、または自分のキーを使うクラウド提供元。",
          "権限モードはAuto、Ask Me、Allow Allの3つです。",
          "GitHubの1利用者による権限の未解決報告が4件あり、確認時点で修正は未反映でした。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Mercury Agentをインストールする前に",
        "content": "**他の人があなたのMercuryにメッセージを送れるようにする前に、未解決の報告を読んでください。**",
        "items": [
          "未解決の報告：GitHubの利用者が2026年12月23日に課題[373](https://github.com/cosmicstack-labs/mercury-agent/issues/373)、[374](https://github.com/cosmicstack-labs/mercury-agent/issues/374)、[375](https://github.com/cosmicstack-labs/mercury-agent/issues/375)、[376](https://github.com/cosmicstack-labs/mercury-agent/issues/376)を投稿しました。サブエージェント経由、Signalで有効にしたAllow All、Signalグループの参加者、自分の要求を自分で承認するチャンネル参加者によって承認を回避できるという内容です。",
          "2026年12月25日時点の状態：4件は未解決で、修正のプルリクエストはマージされていませんでした。1.5.7のリリースノートに記載はありません。PromptQuorumは再現していません。",
          "解決するまでの当サイトの提案：自分のPCでシェルを使わせてもよい相手だけにMercuryのチャット経路を共有してください。",
          "初回起動：[ダウンロードページ](https://mercuryagent.sh/download)によるとデスクトップ版は未署名で、macOSとWindowsは警告を表示します。",
          "スマホアプリ：READMEによると、iPhone版とAndroid版はまだストアになく、ソースからビルドする必要があります。"
        ],
        "note": "2026年12月25日に確認しました。課題の状態は変わる可能性があるため、リンク先を確認してください。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Mercury Agentの入手方法",
        "content": [
          "**Mercury Desktopをダウンロードするか、1行のコマンドでコマンドライン版を導入します。**ダウンロードページには.dmg、.exe、.msi、AppImage、.deb、.rpmがあります。サーバーではmercuryagent.sh/install.shのスクリプトか、Node.js 22以降のnpmを使えます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://mercuryagent.sh)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://mercuryagent.sh/download)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://mercuryagent.sh/docs)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://mercuryagent.sh/privacy)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        "note": "ドキュメントとダウンロードページによると、デスクトップ版はmacOS 11以降（Apple SiliconまたはIntel）、x64のWindows 10／11、x64のLinuxが必要です。メモリ要件の記載は見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Mercury Agent"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Mercury Agent": "v1.5.7"
          },
          {
            "項目": "最終更新",
            "Mercury Agent": "2026年12月24日（v1.5.7公開）"
          },
          {
            "項目": "ライセンス",
            "Mercury Agent": "MIT"
          },
          {
            "項目": "対応環境",
            "Mercury Agent": "macOS、Windows、Linux"
          },
          {
            "項目": "価格",
            "Mercury Agent": "無料（モデル費用は提供元による）"
          },
          {
            "項目": "開発元",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Mercury Agentでできること",
        "content": [
          "**Mercury Agentは会話だけでなく、ファイル、アプリ、アカウントに対する作業を行います。**READMEには、ファイル、シェル、git、Web、Google Workspace、MCPサーバー、予約タスク、常駐ボット、Second Brainというローカル記憶が挙げられています。",
          "名前の似たターミナル用コーディングエージェント[Mercury CLI](/ja/power-local-llm/mercury-cli-review)とは別のプロジェクトです。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**Mercuryはハイブリッド型で、モデルの実行場所は利用者が選びます。**クラウド提供元を使う場合、依頼内容とエージェントがモデルに送る内容はその提供元に渡ります。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "Ollama、LM Studio、Rapid-MLX（Apple Silicon）、OpenAI互換サーバー"
          },
          {
            "項目": "クラウドモデル",
            "プロジェクトの説明": "Anthropic、OpenAI、Gemini、DeepSeek、Bedrock、OpenRouterなど"
          },
          {
            "項目": "権限モード",
            "プロジェクトの説明": "Auto（審査用モデルが判断）、Ask Me、Allow All"
          },
          {
            "項目": "ローカル保存",
            "プロジェクトの説明": "設定、記憶、会話、キーは~/.mercury"
          },
          {
            "項目": "任意のホスティング",
            "プロジェクトの説明": "遠隔アクセス用の提供型サービスMercury Cloud"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**開発元は、データは利用者のマシンに残り、エージェントはテレメトリーを送らないとしています。**通信内容は当サイトでは確認していません。"
        ],
        "items": [
          "[プライバシーポリシー](https://mercuryagent.sh/privacy)はスマホと時計のアプリが対象で、Cosmic Stackは何も収集しないとしています。送った内容はAI提供元が処理します。",
          "任意の[CAPTCHAプラグイン](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md)は画像対応モデルや有料の解読サービスを使えます。READMEは各サイトの規約の範囲で使うよう求めています。",
          "署名と公証済みのmacOS版を求める[課題](https://github.com/cosmicstack-labs/mercury-agent/issues/317)が未解決です。",
          "シェルの禁止リストやインジェクション対策などの保護機能は開発元の説明で、当サイトは検証していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury Agentと代替ツール",
        "content": [
          "次のエージェントツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Mercury Agent",
            "向いている場合": "デスクトップ、ターミナル、チャットから使える1つのエージェントが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "記憶が続き、スキルを自ら改善する個人用エージェントが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "向いている場合": "エージェントの処理を組み立てる基盤が欲しい",
            "価格": "無料、MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Mercury Agentは無料ですか？",
            "a": "コードはMITライセンスで無料です。クラウドの提供元は利用料を請求しますが、ローカルモデルではかかりません。"
          },
          {
            "q": "Mercury Agentは安全ですか？",
            "a": "PC上でコマンドを実行でき、確認時点で権限に関する報告が未解決でした。このリスクを許容できるかは利用者の判断で、本ページはセキュリティ助言ではありません。"
          },
          {
            "q": "スマホアプリはありますか？",
            "a": "リポジトリにiPhoneとAndroidのネイティブ遠隔操作アプリがあり、現状は自分でビルドします。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": [
          "Mercury Agentは、デスクトップアプリがあり、ローカルとクラウドのモデルを選べる自前運用のエージェントを求める人に向きます。",
          "懸念点は、チャット経路の権限に関する未解決報告、未署名のデスクトップ版、当サイトが検証していない安全性とテレメトリーに関する開発元の説明です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Mercury Agent公式サイト](https://mercuryagent.sh/) — 製品説明とテレメトリーの記載。",
          "[ダウンロードページ](https://mercuryagent.sh/download) — インストーラーと署名の注記。",
          "[GitHubのREADME](https://github.com/cosmicstack-labs/mercury-agent) — 機能、モデル、権限モード。",
          "[リリースv1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — 版と日付。",
          "[課題一覧](https://github.com/cosmicstack-labs/mercury-agent/issues) — 317番と373〜376番の報告。",
          "[プライバシーポリシー](https://mercuryagent.sh/privacy) — スマホアプリのデータの扱い。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Hermes Agentの紹介](/ja/power-local-llm/hermes-agent-review) — 別の自前運用型エージェント。",
          "[OpenClawの紹介](/ja/power-local-llm/openclaw-review) — エージェントのオーケストレーション。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "title": "Mercury Agent：使用前先检查聊天权限问题",
    "seoTitle": "Mercury Agent 评测：使用前先检查聊天权限",
    "intro": "[Mercury Agent](https://mercuryagent.sh/)是 Cosmic Stack 以 MIT 许可发布的个人 AI 智能体，运行在你自己的电脑上，可通过桌面应用、终端和聊天应用使用。它支持云端服务商或本地模型。在把它接入多人聊天之前，请先阅读下面尚未解决的审批问题。本页依据官网、代码仓库和问题跟踪页编写；PromptQuorum 未安装或测试过 Mercury。",
    "metaDescription": "Mercury Agent 是在自己电脑上运行的免费 MIT 开源 AI 智能体。接入多人聊天前，请先了解四个尚未解决的权限问题报告，以及本地模型支持和各项限制。",
    "twitterDescription": "Mercury Agent：MIT 许可的本地智能体，支持本地或云端模型，有四个未解决的权限问题报告。仅阅读资料，未实测。",
    "audience": "想在自己电脑上运行常驻智能体、需要先了解权限、模型和数据处理方式的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury agent review",
    "targetKeywords": [
      "mercury agent 评测",
      "mercury agent ollama",
      "mercury agent 安全",
      "mercury agent 下载",
      "mercury desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury Agent 是一款免费、MIT 许可的 AI 智能体，运行在你的电脑上，可处理文件、命令行、网页和聊天应用。**首先要注意：截至2026年12月25日，项目问题页中关于聊天渠道和子智能体审批的四个报告仍未关闭。它属于混合型工具：模型可以在本地，也可以来自云端服务商。",
    "quickAnswerTop": {
      "zh": {
        "question": "Mercury Agent 能用本地模型吗？",
        "answer": "可以。README 列出了 Ollama、LM Studio、Apple Silicon 上的 Rapid-MLX 以及兼容 OpenAI 的服务器，同时也支持云端服务商。",
        "bullets": [
          "MIT 许可；提供 macOS、Windows、Linux 版 Mercury Desktop 和命令行版本。",
          "读取到的最新版本为2026年12月24日发布的 v1.5.7。",
          "下载页说明桌面版尚未进行代码签名。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Mercury Agent 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Mercury Agent",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Mercury Agent 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代工具",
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
        "label": "延伸阅读",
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
            "text": "Mercury Agent 是运行在自己电脑上的开源智能体，使用本地或云端模型，并按权限模式请求批准。"
          },
          {
            "type": "plain-terms",
            "text": "安装桌面版或命令行版，选择模型后交给它任务。它能读写文件、执行命令，因此权限设置很重要。"
          }
        ],
        "items": [
          "免费、MIT 许可，开发方为 Cosmic Stack。",
          "通过 Ollama、LM Studio、Rapid-MLX 或兼容 OpenAI 的服务器使用本地模型，或用自己的密钥使用云端服务商。",
          "三种权限模式：Auto、Ask Me、Allow All。",
          "一名 GitHub 用户提交的四个权限问题尚未解决，读取时修复尚未合并。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Mercury Agent 之前",
        "content": "**在允许他人向你的 Mercury 发消息之前，请先阅读这些未解决的报告。**",
        "items": [
          "未解决的报告：一名 GitHub 用户于2026年12月23日提交了问题 [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373)、[374](https://github.com/cosmicstack-labs/mercury-agent/issues/374)、[375](https://github.com/cosmicstack-labs/mercury-agent/issues/375)和 [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376)。报告称审批可被以下方式绕过：子智能体、从 Signal 开启的 Allow All、Signal 群组成员，以及渠道成员批准自己的请求。",
          "2026年12月25日的状态：四个问题仍未关闭，修复用的拉取请求尚未合并。1.5.7 版本说明未提及。PromptQuorum 未进行复现。",
          "在问题解决前的建议：只与你愿意给予本机命令行权限的人共享 Mercury 的聊天渠道。",
          "首次启动：[下载页](https://mercuryagent.sh/download)说明桌面应用未签名，macOS 和 Windows 会弹出警告。",
          "手机应用：README 说明 iPhone 和 Android 应用尚未上架应用商店，需从源码构建。"
        ],
        "note": "读取于2026年12月25日。问题状态可能变化，请查看链接页面。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Mercury Agent",
        "content": [
          "**下载 Mercury Desktop，或用一行命令安装命令行版本。**下载页提供 .dmg、.exe、.msi、AppImage、.deb 和 .rpm 文件。服务器上可使用 mercuryagent.sh/install.sh 脚本，或在 Node.js 22 及以上用 npm 安装。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://mercuryagent.sh)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://mercuryagent.sh/download)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://mercuryagent.sh/docs)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://mercuryagent.sh/privacy)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "项目": "版本发布",
            "链接": "[版本发布](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        "note": "文档和下载页显示，桌面版需要 macOS 11 或更高（Apple Silicon 或 Intel）、x64 的 Windows 10/11 或 x64 Linux。未找到内存要求。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Mercury Agent"
        ],
        "rows": [
          {
            "属性": "版本",
            "Mercury Agent": "v1.5.7"
          },
          {
            "属性": "最后更新",
            "Mercury Agent": "2026年12月24日（发布 v1.5.7）"
          },
          {
            "属性": "许可证",
            "Mercury Agent": "MIT"
          },
          {
            "属性": "平台",
            "Mercury Agent": "macOS、Windows、Linux"
          },
          {
            "属性": "价格",
            "Mercury Agent": "免费；模型费用取决于服务商"
          },
          {
            "属性": "开发者",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Mercury Agent 能做什么",
        "content": [
          "**Mercury Agent 不只聊天，还能对文件、应用和账户执行任务。**README 列出了文件、命令行、git、网页访问、Google Workspace、MCP 服务器、定时任务、常驻机器人，以及名为 Second Brain 的本地记忆。",
          "它与名称相近的终端编程智能体 [Mercury CLI](/zh/power-local-llm/mercury-cli-review) 是两个不同项目。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**Mercury 是混合型：模型在哪里运行由你决定。**使用云端服务商时，你的请求以及智能体发给模型的内容会传给该服务商。"
        ],
        "columns": [
          "项目",
          "项目说明"
        ],
        "rows": [
          {
            "项目": "本地模型",
            "项目说明": "Ollama、LM Studio、Rapid-MLX（Apple Silicon）、兼容 OpenAI 的服务器"
          },
          {
            "项目": "云端模型",
            "项目说明": "Anthropic、OpenAI、Gemini、DeepSeek、Bedrock、OpenRouter 等"
          },
          {
            "项目": "权限模式",
            "项目说明": "Auto（由审查模型决定）、Ask Me、Allow All"
          },
          {
            "项目": "本地存储",
            "项目说明": "配置、记忆、聊天记录和密钥位于 ~/.mercury"
          },
          {
            "项目": "可选托管",
            "项目说明": "用于远程访问的托管服务 Mercury Cloud"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**开发方称数据保留在你的机器上，智能体不发送遥测数据。**我们未检查网络流量。"
        ],
        "items": [
          "[隐私政策](https://mercuryagent.sh/privacy)针对手机和手表应用，称 Cosmic Stack 不收集任何数据；你发送的内容由 AI 服务商处理。",
          "可选的 [CAPTCHA 插件](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md)可使用视觉模型或付费识别服务；其 README 要求在各网站条款允许范围内使用。",
          "一个[未关闭的问题](https://github.com/cosmicstack-labs/mercury-agent/issues/317)要求提供经签名和公证的 macOS 版本。",
          "项目描述的防护措施（如命令黑名单和注入检查）是开发方的说法，我们未做测试。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury Agent 与替代工具",
        "content": [
          "以下智能体工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Mercury Agent",
            "适合场景": "希望一个智能体同时支持桌面、终端和聊天应用",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "希望有长期记忆、能自我改进技能的个人智能体",
            "价格": "免费；MIT"
          },
          {
            "工具": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "适合场景": "需要编排智能体流程的框架",
            "价格": "免费；MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Mercury Agent 免费吗？",
            "a": "代码采用 MIT 许可，免费。云端服务商按使用量收费，本地模型则不收。"
          },
          {
            "q": "Mercury Agent 安全吗？",
            "a": "它可以在你的电脑上执行命令，读取时仍有权限问题报告未解决。是否接受这一风险由你决定；本文不构成安全建议。"
          },
          {
            "q": "有手机应用吗？",
            "a": "仓库中有 iPhone 和 Android 原生遥控应用，目前需要自行构建。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Mercury Agent 适合想要自行运行、带桌面应用、可选本地或云端模型的智能体用户。",
          "保留意见：聊天渠道权限问题尚未解决、桌面版未签名，以及 PromptQuorum 未测试过的安全与遥测声明。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Mercury Agent 官网](https://mercuryagent.sh/) — 产品介绍与遥测说明。",
          "[下载页](https://mercuryagent.sh/download) — 安装包与签名说明。",
          "[GitHub README](https://github.com/cosmicstack-labs/mercury-agent) — 功能、模型与权限模式。",
          "[v1.5.7 版本](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — 版本号与日期。",
          "[问题跟踪页](https://github.com/cosmicstack-labs/mercury-agent/issues) — 317 号及 373 至 376 号报告。",
          "[隐私政策](https://mercuryagent.sh/privacy) — 手机应用的数据处理。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Hermes Agent 介绍](/zh/power-local-llm/hermes-agent-review) — 另一款自托管个人智能体。",
          "[OpenClaw 介绍](/zh/power-local-llm/openclaw-review) — 智能体编排。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    "title": "Mercury Agent: تحقّق من أذونات الدردشة أولًا",
    "seoTitle": "مراجعة Mercury Agent: تحقّق من أذونات الدردشة أولًا",
    "intro": "[Mercury Agent](https://mercuryagent.sh/) وكيل ذكاء اصطناعي شخصي من Cosmic Stack برخصة MIT، يعمل على حاسوبك ويمكن استخدامه من تطبيق سطح المكتب أو الطرفية أو تطبيقات المراسلة. يعمل مع مزوّدين سحابيين أو نماذج محلية. قبل ربطه بمحادثة مشتركة، اقرأ البلاغات المفتوحة بشأن الموافقات. تستند هذه المراجعة إلى الموقع والمستودع وسجل المشكلات؛ ولم تثبّت PromptQuorum البرنامج أو تختبره.",
    "metaDescription": "Mercury Agent وكيل ذكاء اصطناعي مجاني برخصة MIT على حاسوبك. قبل المحادثات المشتركة: أربعة بلاغات مفتوحة حول الأذونات، ودعم النماذج المحلية والقيود.",
    "twitterDescription": "Mercury Agent: وكيل محلي برخصة MIT، نماذج محلية أو سحابية، وأربعة بلاغات مفتوحة حول الأذونات. قراءة للمصادر دون اختبار.",
    "audience": "من يريد وكيلًا يعمل باستمرار على حاسوبه ويحتاج أولًا إلى معرفة الأذونات والنماذج وتعامله مع البيانات.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury agent review",
    "targetKeywords": [
      "مراجعة mercury agent",
      "mercury agent ollama",
      "أمان mercury agent",
      "تنزيل mercury agent",
      "mercury desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury Agent وكيل ذكاء اصطناعي مجاني برخصة MIT يعمل على حاسوبك ويتعامل مع الملفات وسطر الأوامر والويب وتطبيقات المراسلة.** أول ما يجب التحقق منه: في 25 ديسمبر 2026 كانت أربعة بلاغات حول الموافقات في قنوات الدردشة والوكلاء الفرعيين ما زالت مفتوحة. وهو أداة هجينة: يمكن أن يكون النموذج محليًا أو لدى مزوّد سحابي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Mercury Agent مع نموذج محلي؟",
        "answer": "نعم، بحسب ملف README: يذكر Ollama وLM Studio وRapid-MLX على Apple Silicon والخوادم المتوافقة مع OpenAI، إضافة إلى المزوّدين السحابيين.",
        "bullets": [
          "رخصة MIT؛ تطبيق Mercury Desktop لأنظمة macOS وWindows وLinux مع نسخة لسطر الأوامر.",
          "أحدث إصدار قرأناه: v1.5.7، نُشر في 24 ديسمبر 2026.",
          "نسخ سطح المكتب غير موقّعة رقميًا بعد، بحسب صفحة التنزيل."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Mercury Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Mercury Agent",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Mercury Agent",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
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
        "label": "الحكم",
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
            "text": "Mercury Agent وكيل مفتوح المصدر على حاسوبك يستخدم نماذج محلية أو سحابية ويطلب الموافقة بحسب وضع الأذونات."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت تطبيق سطح المكتب أو نسخة سطر الأوامر وتختار نموذجًا وتكلّفه بالمهام. يستطيع قراءة الملفات وتعديلها وتنفيذ الأوامر، لذا فإن إعدادات الأذونات مهمة."
          }
        ],
        "items": [
          "مجاني وبرخصة MIT؛ تطوّره Cosmic Stack.",
          "نماذج محلية عبر Ollama أو LM Studio أو Rapid-MLX أو خادم متوافق مع OpenAI، أو مزوّدون سحابيون بمفاتيحك.",
          "ثلاثة أوضاع للأذونات: Auto وAsk Me وAllow All.",
          "أربعة بلاغات مفتوحة من أحد مستخدمي GitHub حول الأذونات، ولم تُدمج إصلاحاتها وقت القراءة."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Mercury Agent",
        "content": "**اقرأ البلاغات المفتوحة قبل أن تسمح لآخرين بمراسلة وكيلك.**",
        "items": [
          "بلاغات مفتوحة: سجّل أحد مستخدمي GitHub في 23 ديسمبر 2026 المشكلات [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373) و[374](https://github.com/cosmicstack-labs/mercury-agent/issues/374) و[375](https://github.com/cosmicstack-labs/mercury-agent/issues/375) و[376](https://github.com/cosmicstack-labs/mercury-agent/issues/376). وتقول إنه يمكن تجاوز الموافقات عبر الوكلاء الفرعيين، وعبر تفعيل Allow All من Signal، ومن أعضاء مجموعات Signal، ومن أعضاء قناة يوافقون على طلباتهم بأنفسهم.",
          "الحالة في 25 ديسمبر 2026: كانت المشكلات الأربع مفتوحة وطلبات الدمج الخاصة بإصلاحها غير مدمجة. ولا تذكرها ملاحظات الإصدار 1.5.7. لم تُعد PromptQuorum إنتاجها.",
          "اقتراحنا ما دامت مفتوحة: لا تشارك قنوات Mercury إلا مع من تقبل منحه سطر أوامر على جهازك.",
          "التشغيل الأول: تقول [صفحة التنزيل](https://mercuryagent.sh/download) إن تطبيق سطح المكتب غير موقّع رقميًا، لذا يعرض macOS وWindows تحذيرًا.",
          "تطبيقات الهاتف: بحسب README ليست تطبيقات iPhone وAndroid في المتاجر بعد ويجب بناؤها من الشيفرة المصدرية."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026. قد تتغير حالة المشكلات؛ راجع الصفحات المرتبطة."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Mercury Agent",
        "content": [
          "**نزّل Mercury Desktop أو ثبّت نسخة سطر الأوامر بسطر واحد.** تقدّم صفحة التنزيل ملفات ‎.dmg و‎.exe و‎.msi وAppImage و‎.deb و‎.rpm. وعلى الخادم يمكنك استخدام السكربت mercuryagent.sh/install.sh أو npm مع Node.js 22 أو أحدث."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://mercuryagent.sh)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[التنزيل](https://mercuryagent.sh/download)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://mercuryagent.sh/docs)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://mercuryagent.sh/privacy)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        "note": "تتطلب نسخة سطح المكتب macOS 11 أو أحدث (Apple Silicon أو Intel)، أو Windows 10 أو 11 بمعمارية x64، أو Linux x64، بحسب التوثيق وصفحة التنزيل. لم نجد متطلبًا للذاكرة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Mercury Agent"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Mercury Agent": "v1.5.7"
          },
          {
            "الخاصية": "آخر تحديث",
            "Mercury Agent": "24 ديسمبر 2026 (الإصدار v1.5.7)"
          },
          {
            "الخاصية": "الرخصة",
            "Mercury Agent": "MIT"
          },
          {
            "الخاصية": "المنصات",
            "Mercury Agent": "macOS وWindows وLinux"
          },
          {
            "الخاصية": "السعر",
            "Mercury Agent": "مجاني؛ تكلفة النموذج بحسب المزوّد"
          },
          {
            "الخاصية": "المطوّر",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Mercury Agent",
        "content": [
          "**لا يكتفي Mercury Agent بالمحادثة، بل ينفّذ مهام على الملفات والتطبيقات والحسابات.** يذكر README الملفات وسطر الأوامر وgit والويب وGoogle Workspace وخوادم MCP والمهام المجدولة والبوتات الدائمة وذاكرة محلية باسم Second Brain.",
          "وهو مشروع مختلف عن [Mercury CLI](/ar/power-local-llm/mercury-cli-review)، وكيل البرمجة في الطرفية ذي الاسم المشابه."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**Mercury أداة هجينة: أنت تختار أين يعمل النموذج.** عند استخدام مزوّد سحابي، تذهب طلباتك والمحتوى الذي يرسله الوكيل إلى النموذج إلى ذلك المزوّد."
        ],
        "columns": [
          "العنصر",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "العنصر": "النماذج المحلية",
            "ما يقوله المشروع": "Ollama وLM Studio وRapid-MLX (على Apple Silicon) وخوادم متوافقة مع OpenAI"
          },
          {
            "العنصر": "النماذج السحابية",
            "ما يقوله المشروع": "Anthropic وOpenAI وGemini وDeepSeek وBedrock وOpenRouter وغيرها"
          },
          {
            "العنصر": "أوضاع الأذونات",
            "ما يقوله المشروع": "Auto (يقرر نموذج مراجعة) وAsk Me وAllow All"
          },
          {
            "العنصر": "التخزين المحلي",
            "ما يقوله المشروع": "الإعدادات والذاكرة والمحادثات والمفاتيح في ‎~/.mercury"
          },
          {
            "العنصر": "استضافة اختيارية",
            "ما يقوله المشروع": "Mercury Cloud، خدمة مستضافة للوصول عن بُعد"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تقول الشركة إن بياناتك تبقى على جهازك وإن الوكيل لا يرسل بيانات قياس عن بُعد.** لم نفحص حركة الشبكة للتحقق من ذلك."
        ],
        "items": [
          "تغطي [سياسة الخصوصية](https://mercuryagent.sh/privacy) تطبيقات الهاتف والساعة وتقول إن Cosmic Stack لا تجمع شيئًا؛ ويعالج مزوّد الذكاء الاصطناعي ما ترسله إليه.",
          "يمكن لإضافة [CAPTCHA](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) الاختيارية استخدام نماذج رؤية أو خدمات حل مدفوعة؛ ويطلب README استخدامها ضمن شروط كل موقع.",
          "تطلب [مشكلة مفتوحة](https://github.com/cosmicstack-labs/mercury-agent/issues/317) نسخ macOS موقّعة وموثّقة من Apple.",
          "وسائل الحماية التي يصفها المشروع، مثل قائمة الأوامر المحظورة وفحوص حقن التعليمات، ادعاءات للمطوّر لم نختبرها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury Agent مقارنةً بالبدائل",
        "content": [
          "أدوات الوكلاء التالية مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Mercury Agent",
            "اختره عندما": "تريد وكيلًا واحدًا تصل إليه من سطح المكتب والطرفية وتطبيقات المراسلة",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اختره عندما": "تريد وكيلًا شخصيًا بذاكرة دائمة يطوّر مهاراته",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "اختره عندما": "تريد إطارًا لتنسيق سير عمل الوكلاء",
            "السعر": "مجاني؛ MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Mercury Agent مجاني؟",
            "a": "الشيفرة برخصة MIT ومجانية. يحاسبك المزوّد السحابي على الاستخدام، أما النموذج المحلي فلا."
          },
          {
            "q": "هل Mercury Agent آمن؟",
            "a": "يستطيع تنفيذ أوامر على حاسوبك، وكانت بلاغات حول الأذونات مفتوحة وقت القراءة. قبول هذا الخطر قرارك؛ وهذه ليست استشارة أمنية."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "يضم المستودع تطبيقات تحكم أصلية لـ iPhone وAndroid عليك بناؤها بنفسك حاليًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Mercury Agent من يريد وكيلًا يشغّله بنفسه مع تطبيق سطح مكتب وخيار بين النماذج المحلية والسحابية.",
          "التحفظات: بلاغات مفتوحة حول أذونات قنوات الدردشة، ونسخ سطح مكتب غير موقّعة، وادعاءات للمطوّر عن الأمان والقياس عن بُعد لم تختبرها PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Mercury Agent](https://mercuryagent.sh/) — وصف المنتج وبيان القياس عن بُعد.",
          "[صفحة التنزيل](https://mercuryagent.sh/download) — المثبّتات وملاحظة التوقيع.",
          "[ملف README على GitHub](https://github.com/cosmicstack-labs/mercury-agent) — الميزات والنماذج وأوضاع الأذونات.",
          "[الإصدار v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — رقم الإصدار وتاريخه.",
          "[سجل المشكلات](https://github.com/cosmicstack-labs/mercury-agent/issues) — البلاغ 317 والبلاغات 373 إلى 376.",
          "[سياسة الخصوصية](https://mercuryagent.sh/privacy) — بيانات تطبيقات الهاتف."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل شخصي آخر ذاتي الاستضافة.",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — تنسيق الوكلاء.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "title": "Mercury Agent: 채팅 권한부터 확인하세요",
    "seoTitle": "Mercury Agent 리뷰: 채팅 권한부터 확인하세요",
    "intro": "[Mercury Agent](https://mercuryagent.sh/)는 Cosmic Stack이 MIT 라이선스로 공개한 개인용 AI 에이전트입니다. 내 컴퓨터에서 실행되며 데스크톱 앱, 터미널, 메신저로 사용할 수 있습니다. 클라우드 제공업체나 로컬 모델과 함께 작동합니다. 공유 채팅에 연결하기 전에 승인 관련 미해결 보고를 확인해야 합니다. 이 글은 웹사이트, 저장소, 이슈 목록을 바탕으로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Mercury Agent는 내 컴퓨터에서 돌아가는 무료 MIT AI 에이전트입니다. 공유 채팅에 연결하기 전에 권한 관련 미해결 보고 4건과 로컬 모델, 한계를 확인하세요.",
    "twitterDescription": "Mercury Agent: MIT 로컬 에이전트, 로컬·클라우드 모델 지원, 권한 관련 미해결 보고 4건. 자료만 확인했고 테스트하지 않았습니다.",
    "audience": "내 컴퓨터에서 상시 동작하는 에이전트를 원하며 권한, 모델, 데이터 처리를 먼저 확인하려는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "mercury agent review",
    "targetKeywords": [
      "mercury agent 리뷰",
      "mercury agent ollama",
      "mercury agent 보안",
      "mercury agent 다운로드",
      "mercury desktop"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mercury Agent는 내 컴퓨터에서 실행되며 파일, 셸, 웹, 메신저를 다루는 무료 MIT 라이선스 AI 에이전트입니다.** 먼저 확인할 점은 2026년 12월 25일 기준으로 채팅 채널과 하위 에이전트의 승인 관련 보고 4건이 아직 열려 있었다는 것입니다. 모델을 로컬이나 클라우드에서 쓸 수 있는 하이브리드 도구입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Mercury Agent는 로컬 모델로 실행할 수 있나요?",
        "answer": "네. README에 따르면 클라우드 제공업체 외에 Ollama, LM Studio, Apple Silicon용 Rapid-MLX, OpenAI 호환 서버를 지원합니다.",
        "bullets": [
          "MIT 라이선스이며 macOS, Windows, Linux용 Mercury Desktop과 명령줄 런타임이 있습니다.",
          "확인한 최신 버전은 2026년 12월 24일에 공개된 v1.5.7입니다.",
          "다운로드 페이지에 따르면 데스크톱 빌드는 아직 코드 서명이 없습니다."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Mercury Agent 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Mercury Agent 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Mercury Agent의 기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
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
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Mercury Agent는 내 컴퓨터에서 실행되는 오픈소스 에이전트로, 로컬 또는 클라우드 모델을 쓰며 권한 모드에 따라 승인을 요청합니다."
          },
          {
            "type": "plain-terms",
            "text": "데스크톱 앱이나 명령줄 버전을 설치하고 모델을 골라 작업을 맡깁니다. 파일을 읽고 바꾸고 명령을 실행할 수 있으므로 권한 설정이 중요합니다."
          }
        ],
        "items": [
          "무료이며 MIT 라이선스, 개발사는 Cosmic Stack입니다.",
          "Ollama, LM Studio, Rapid-MLX, OpenAI 호환 서버의 로컬 모델 또는 본인 키를 쓰는 클라우드 제공업체.",
          "권한 모드는 Auto, Ask Me, Allow All 세 가지입니다.",
          "한 GitHub 사용자가 올린 권한 관련 미해결 보고 4건이 있으며 확인 시점에 수정은 반영되지 않았습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Mercury Agent 설치 전에",
        "content": "**다른 사람이 내 Mercury에 메시지를 보낼 수 있게 하기 전에 미해결 보고를 읽어 보세요.**",
        "items": [
          "미해결 보고: 한 GitHub 사용자가 2026년 12월 23일에 이슈 [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376)을 올렸습니다. 하위 에이전트, Signal에서 켠 Allow All, Signal 그룹 구성원, 자기 요청을 스스로 승인하는 채널 구성원을 통해 승인을 우회할 수 있다는 내용입니다.",
          "2026년 12월 25일 상태: 네 이슈 모두 열려 있었고 수정 풀 리퀘스트는 병합되지 않았습니다. 1.5.7 릴리스 노트에는 언급이 없습니다. PromptQuorum은 재현하지 않았습니다.",
          "해결 전까지의 권장 사항: 내 컴퓨터의 셸을 맡겨도 되는 사람에게만 Mercury 채팅 채널을 공유하세요.",
          "첫 실행: [다운로드 페이지](https://mercuryagent.sh/download)에 따르면 데스크톱 앱은 서명이 없어 macOS와 Windows가 경고를 표시합니다.",
          "휴대폰 앱: README에 따르면 iPhone·Android 앱은 아직 스토어에 없으며 소스에서 빌드해야 합니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 이슈 상태는 바뀔 수 있으니 링크를 확인하세요."
      },
      "getIt": {
        "id": "get-it",
        "title": "Mercury Agent 받기",
        "content": [
          "**Mercury Desktop을 내려받거나 한 줄 명령으로 명령줄 버전을 설치합니다.** 다운로드 페이지에서 .dmg, .exe, .msi, AppImage, .deb, .rpm 파일을 제공합니다. 서버에서는 mercuryagent.sh/install.sh 스크립트나 Node.js 22 이상의 npm을 쓸 수 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://mercuryagent.sh)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://mercuryagent.sh/download)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://mercuryagent.sh/docs)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://mercuryagent.sh/privacy)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        "note": "문서와 다운로드 페이지에 따르면 데스크톱은 macOS 11 이상(Apple Silicon 또는 Intel), x64의 Windows 10·11 또는 x64 Linux가 필요합니다. 메모리 요구 사항은 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Mercury Agent"
        ],
        "rows": [
          {
            "속성": "버전",
            "Mercury Agent": "v1.5.7"
          },
          {
            "속성": "마지막 업데이트",
            "Mercury Agent": "2026년 12월 24일 (v1.5.7 공개)"
          },
          {
            "속성": "라이선스",
            "Mercury Agent": "MIT"
          },
          {
            "속성": "플랫폼",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            "속성": "가격",
            "Mercury Agent": "무료. 모델 비용은 제공업체에 따름"
          },
          {
            "속성": "개발사",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Mercury Agent의 기능",
        "content": [
          "**Mercury Agent는 대화뿐 아니라 파일, 앱, 계정에 대한 작업을 수행합니다.** README에는 파일, 셸, git, 웹 접근, Google Workspace, MCP 서버, 예약 작업, 상주 봇, Second Brain이라는 로컬 메모리가 나옵니다.",
          "이름이 비슷한 터미널 코딩 에이전트 [Mercury CLI](/ko/power-local-llm/mercury-cli-review)와는 다른 프로젝트입니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**Mercury는 하이브리드 도구로, 모델을 어디에서 실행할지 사용자가 정합니다.** 클라우드 제공업체를 쓰면 요청과 에이전트가 모델에 보내는 내용이 해당 업체로 전달됩니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "Ollama, LM Studio, Rapid-MLX(Apple Silicon), OpenAI 호환 서버"
          },
          {
            "항목": "클라우드 모델",
            "프로젝트 설명": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter 등"
          },
          {
            "항목": "권한 모드",
            "프로젝트 설명": "Auto(검토 모델이 판단), Ask Me, Allow All"
          },
          {
            "항목": "로컬 저장",
            "프로젝트 설명": "설정, 메모리, 대화, 키는 ~/.mercury"
          },
          {
            "항목": "선택형 호스팅",
            "프로젝트 설명": "원격 접속용 호스팅 서비스 Mercury Cloud"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발사는 데이터가 내 기기에 남고 에이전트가 원격 측정을 보내지 않는다고 밝힙니다.** 네트워크 트래픽은 확인하지 않았습니다."
        ],
        "items": [
          "[개인정보 처리방침](https://mercuryagent.sh/privacy)은 휴대폰·워치 앱을 대상으로 하며 Cosmic Stack은 아무것도 수집하지 않는다고 적고 있습니다. 보낸 내용은 AI 제공업체가 처리합니다.",
          "선택형 [CAPTCHA 플러그인](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md)은 비전 모델이나 유료 해독 서비스를 쓸 수 있으며, README는 각 사이트 약관 안에서 사용하라고 합니다.",
          "서명·공증된 macOS 빌드를 요청하는 [이슈](https://github.com/cosmicstack-labs/mercury-agent/issues/317)가 열려 있습니다.",
          "셸 차단 목록이나 인젝션 검사 같은 보호 기능은 개발사의 설명이며 테스트하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mercury Agent와 대안 비교",
        "content": [
          "다음 에이전트 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Mercury Agent",
            "이럴 때 선택": "데스크톱, 터미널, 메신저에서 하나의 에이전트를 쓰고 싶을 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "지속 메모리를 갖고 스스로 기술을 개선하는 개인 에이전트를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "이럴 때 선택": "에이전트 워크플로를 조율하는 프레임워크를 원할 때",
            "가격": "무료, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Mercury Agent는 무료인가요?",
            "a": "코드는 MIT 라이선스로 무료입니다. 클라우드 제공업체는 사용료를 청구하고 로컬 모델은 그렇지 않습니다."
          },
          {
            "q": "Mercury Agent는 안전한가요?",
            "a": "컴퓨터에서 명령을 실행할 수 있고 확인 시점에 권한 관련 보고가 열려 있었습니다. 이 위험을 감수할지는 사용자의 판단이며, 이 글은 보안 자문이 아닙니다."
          },
          {
            "q": "휴대폰 앱이 있나요?",
            "a": "저장소에 iPhone·Android용 네이티브 원격 앱이 있으며 지금은 직접 빌드해야 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Mercury Agent는 데스크톱 앱이 있고 로컬·클라우드 모델을 고를 수 있는 직접 운영형 에이전트를 원하는 사용자에게 맞습니다.",
          "유의점은 채팅 채널 권한의 미해결 보고, 서명 없는 데스크톱 빌드, 그리고 테스트하지 않은 안전·원격 측정 관련 개발사 설명입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Mercury Agent 웹사이트](https://mercuryagent.sh/) — 제품 설명과 원격 측정 안내.",
          "[다운로드 페이지](https://mercuryagent.sh/download) — 설치 파일과 서명 안내.",
          "[GitHub README](https://github.com/cosmicstack-labs/mercury-agent) — 기능, 모델, 권한 모드.",
          "[v1.5.7 릴리스](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — 버전과 날짜.",
          "[이슈 목록](https://github.com/cosmicstack-labs/mercury-agent/issues) — 317번과 373~376번 보고.",
          "[개인정보 처리방침](https://mercuryagent.sh/privacy) — 휴대폰 앱의 데이터 처리."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review) — 다른 자체 호스팅 개인 에이전트.",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 에이전트 오케스트레이션.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
