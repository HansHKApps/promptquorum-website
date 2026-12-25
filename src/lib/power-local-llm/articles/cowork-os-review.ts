// CoWork OS Review (open-source desktop AI agent, MIT)
// Slug: cowork-os-review
// Companion to: openwork-review, eigent-review, goose-review, openclaw-review
// Sources (all read 2026-12-25, no hands-on testing): coworkosapp.com (home, privacy-policy, terms-of-service, Ollama and privacy guides; robots.txt allows ClaudeBot),
// github.com/CoWork-OS/CoWork-OS (README, docs: providers, macos/windows installation, what-you-own, releases, commits, issues). No founder badge. Free app: no prices to localise.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://coworkosapp.com/",
    "nugget": {
      "angle": "builds not notarized or code signed",
      "fact": "CoWork OS release builds are not notarized by Apple or code signed for Windows, so a browser download triggers Gatekeeper or SmartScreen.",
      "sourceUrl": "https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md",
      "readDate": "2026-12-25"
    },
    "title": "CoWork OS Review: Builds Are Not Notarized or Signed",
    "seoTitle": "CoWork OS Review: Builds Are Not Notarized or Signed",
    "intro": "CoWork OS is a free, MIT-licensed desktop AI agent for macOS and Windows that works with files, documents, a browser and scheduled jobs, using a local model or a cloud provider. The [project’s website](https://coworkosapp.com/) leads with approvals; this review also covers how the app is shipped. The latest release is 0.5.66 of 23 December 2026, and the main branch had commits on 25 December 2026. PromptQuorum has read the site, documentation and policy but has not installed or tested CoWork OS.",
    "metaDescription": "CoWork OS review: a free MIT desktop AI agent for Ollama and cloud models. Unsigned installers, approval rules, data flow and what a local setup needs.",
    "twitterDescription": "CoWork OS is a free desktop AI agent that can run on Ollama. Its installers are not notarized or code signed; here is what that means.",
    "audience": "Mac and Windows users who want a desktop AI agent with approvals and need to know how it is distributed and what leaves the computer.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CoWork OS review",
    "targetKeywords": [
      "cowork os review",
      "cowork os",
      "cowork os download",
      "cowork os ollama",
      "open source claude cowork alternative",
      "cowork os safe",
      "local ai agent desktop app"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**CoWork OS is a free desktop AI agent that can run on local models through Ollama.** **Its release builds are not notarized by Apple or code signed for Windows, so a downloaded installer triggers a system warning.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is CoWork OS safe to download?",
        "answer": "We have not audited it. The project states that its builds are not notarized or code signed, and it documents how to verify a download and how to use a terminal installer instead.",
        "bullets": [
          "Free and MIT-licensed; model providers may charge for usage.",
          "Desktop apps for Apple Silicon (macOS 13 or later) and Windows 10/11.",
          "Local models through Ollama, MLX, LM Studio or llama.cpp.",
          "Release 0.5.66, dated 23 December 2026."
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
        "label": "Before You Install CoWork OS",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is CoWork OS?",
        "anchor": "what-is-cowork-os"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Requirements and Limits",
        "anchor": "requirements"
      },
      {
        "label": "Data Flow and Privacy",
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
            "text": "CoWork OS is a desktop app in which an AI model plans a task, uses your files and tools, and asks before actions that leave your workspace."
          },
          {
            "type": "plain-terms",
            "text": "You describe a result, such as a spreadsheet from a folder of invoices, and watch the agent build it step by step."
          }
        ],
        "items": [
          "Maintenance: release 0.5.66 and commits on 25 December 2026, so no stale-project warning applies.",
          "Models: local servers or your own cloud accounts; first-run setup offers both.",
          "Control: the default “Ask for approval” profile pauses before sending, network access, credentials or files outside the workspace, per the README.",
          "Privacy: usage reporting is off by default; a daily update check runs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the official site, documentation and policy, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked CoWork OS."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install CoWork OS",
        "content": "**Check how you want to install it before you download anything.**",
        "items": [
          "The home page mentions an extra step for the Mac DMG; the reason is in the docs. The [macOS guide](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) says builds are ad hoc signed and not notarized; the [Windows guide](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) says installers are not code signed.",
          "The project recommends its terminal installer, which verifies a published checksum and avoids the warning. It runs a script fetched from the web, so read it first if that matters to you.",
          "Platforms: no published Intel Mac or Linux desktop build; those systems use the npm package or the headless server.",
          "Local is a choice, not automatic: setup also offers cloud routes. Pick a [local provider](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) if prompts must stay on your machine.",
          "Alternatives: [OpenWork](/power-local-llm/openwork-review), [Eigent](/power-local-llm/eigent-review) or [Goose](/power-local-llm/goose-review)."
        ]
      },
      "overview": {
        "id": "what-is-cowork-os",
        "title": "What Is CoWork OS?",
        "content": [
          "**CoWork OS turns a request into a finished file or action on your computer.** You pick a model and a workspace folder, and the timeline shows each file read, command and edit.",
          "The project lists documents, spreadsheets, a visible browser, an email inbox, scheduled bots and messaging channels such as Telegram and Slack. “Cowork” is an Anthropic product name; the project states it is independent and not affiliated with Anthropic."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**CoWork OS is a free download from the website or GitHub releases.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Details": "Terminal installer or .dmg, Apple Silicon, macOS 13 or later"
          },
          {
            "Item": "Windows",
            "Details": "PowerShell installer or .exe, Windows 10/11"
          },
          {
            "Item": "Linux",
            "Details": "npm package or packaged headless server; no desktop build"
          },
          {
            "Item": "Website",
            "Details": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "Item": "Source code",
            "Details": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            "Item": "Privacy policy",
            "Details": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        "note": "Release 0.5.66 of 23 December 2026. The npm route needs Node.js 24."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These functions come from the project’s own pages; none has been tested here.**"
        ],
        "items": [
          "**Files and documents:** spreadsheets, decks, web pages and PDFs open beside the chat for editing.",
          "**Approvals:** access profiles decide which actions wait for you.",
          "**Memory:** kept as markdown notes in a local folder you can read, edit or delete.",
          "**Scheduled bots** that report to Telegram, Slack, Discord and other channels.",
          "**Import** from Hermes Agent, OpenClaw, Claude Code and Cursor setups."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": [
          "**The hardware you need depends on the local model you choose.**"
        ],
        "items": [
          "The project publishes no minimum RAM figure for local models on the pages read.",
          "CoWork asks Ollama for a 32,768-token context by default, which raises memory use compared with a short chat context.",
          "The project’s Ollama guide says small models find tool-heavy tasks harder.",
          "Downloading the app and models needs a connection; web search and cloud services need one while running."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Files, tasks, history and memory are stored on your computer, per the [privacy guide](https://coworkosapp.com/guides/ai-agent-privacy/).** With a cloud model, the prompts and context go to the provider you chose; with a local model they are not sent to a model provider.",
          "The app checks for updates daily and sends its version, platform, architecture and surface. An optional usage-count stream, CoWork Pulse, is off until you opt in. Connected services and tools receive what a task sends to them."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These statements are the project’s declarations. PromptQuorum has not inspected the app’s network traffic or audited its sandbox."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[OpenWork](/power-local-llm/openwork-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / see review",
            "Key difference": "Desktop agent app built around your own keys or a local server"
          },
          {
            "App": "[Eigent](/power-local-llm/eigent-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / see review",
            "Key difference": "Desktop app for multiple cooperating agents"
          },
          {
            "App": "[Goose](/power-local-llm/goose-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Desktop and command-line agent for developers"
          }
        ],
        "note": "Check each app’s current license and terms; none was tested against CoWork OS."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can CoWork OS work offline?",
            "a": "The project says tasks can run offline with Ollama once the app and models are installed. Web search and connected services still need the internet."
          },
          {
            "q": "Does it cost anything?",
            "a": "The app is free. Cloud providers bill their own usage or require an eligible plan."
          },
          {
            "q": "Can I bring over another agent setup?",
            "a": "The project documents an import from Hermes Agent and OpenClaw that shows what it would copy before writing anything."
          },
          {
            "q": "Is there a Linux desktop app?",
            "a": "Not in the releases we read. Linux users get the command line or a self-hosted server, and a desktop build is requested in an open issue."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "CoWork OS offers a lot in one free app: an agent with visible steps, approval profiles and local-model support. The trade-off is distribution: without Apple notarization or a Windows code signature, you have to decide whether to trust the project’s checksum and source. It suits users comfortable with that who want to keep models local; managed or locked-down computers may refuse the installer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[CoWork OS website](https://coworkosapp.com/), read 25 December 2026.",
          "[README and release 0.5.66](https://github.com/CoWork-OS/CoWork-OS), read 25 December 2026.",
          "[macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) and [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) installation guides, read 25 December 2026.",
          "[Privacy policy](https://coworkosapp.com/privacy-policy/), dated 6 September 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenWork Review](/power-local-llm/openwork-review) — desktop agent app.",
          "[Eigent Review](/power-local-llm/eigent-review) — multi-agent desktop app.",
          "[Goose Review](/power-local-llm/goose-review) — open-source agent.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "CoWork OS Review: Builds Are Not Notarized or Signed",
      "description": "CoWork OS review: a free MIT desktop AI agent for Ollama and cloud models. Unsigned installers, approval rules, data flow and what a local setup needs.",
      "url": "https://www.promptquorum.com/power-local-llm/cowork-os-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a desktop AI agent that can use local models"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "CoWork OS"
        },
        {
          "@type": "Thing",
          "name": "AI agent"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cowork-os-review"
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
          "name": "CoWork OS Review",
          "item": "https://www.promptquorum.com/power-local-llm/cowork-os-review"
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
    "title": "CoWork OS Review: Builds weder notarisiert noch signiert",
    "seoTitle": "CoWork OS Review: Builds weder notarisiert noch signiert",
    "intro": "CoWork OS ist ein kostenloser Desktop-KI-Agent unter MIT-Lizenz für macOS und Windows, der mit Dateien, Dokumenten, Browser und geplanten Aufgaben arbeitet, mit lokalem Modell oder Cloud-Anbieter. Die [Projektwebsite](https://coworkosapp.com/) stellt Freigaben in den Vordergrund; diese Review behandelt auch die Auslieferung. Das neueste Release ist 0.5.66 vom 23. Dezember 2026, im Hauptzweig gab es Commits am 25. Dezember 2026. PromptQuorum hat Website, Dokumentation und Richtlinie gelesen, CoWork OS aber weder installiert noch getestet.",
    "metaDescription": "CoWork OS Review: kostenloser MIT-Desktop-Agent für Ollama und Cloud-Modelle. Unsignierte Installer, Freigaben, Datenfluss und was lokal nötig ist.",
    "twitterDescription": "CoWork OS ist ein kostenloser Desktop-KI-Agent, der auch mit Ollama läuft. Die Installer sind weder notarisiert noch signiert.",
    "audience": "Für Mac- und Windows-Nutzer, die einen Desktop-Agenten mit Freigaben suchen und wissen müssen, wie er verteilt wird und was den Rechner verlässt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CoWork OS Review",
    "targetKeywords": [
      "cowork os review",
      "cowork os deutsch",
      "cowork os download",
      "cowork os ollama",
      "claude cowork alternative open source",
      "cowork os sicher",
      "lokaler ki agent"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**CoWork OS ist ein kostenloser Desktop-Agent, der über Ollama mit lokalen Modellen laufen kann.** **Die Releases sind weder von Apple notarisiert noch für Windows signiert, deshalb warnt das System bei heruntergeladenen Installern.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist der Download von CoWork OS sicher?",
        "answer": "Wir haben ihn nicht geprüft. Laut Projekt sind die Builds weder notarisiert noch signiert; dokumentiert sind eine Prüfsummenkontrolle und ein Installer für das Terminal.",
        "bullets": [
          "Kostenlos, MIT-Lizenz; Modellanbieter können Nutzung berechnen.",
          "Desktop-Apps für Apple Silicon (ab macOS 13) und Windows 10/11.",
          "Lokale Modelle über Ollama, MLX, LM Studio oder llama.cpp.",
          "Release 0.5.66 vom 23. Dezember 2026."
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
        "label": "Vor der Installation von CoWork OS",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist CoWork OS?",
        "anchor": "what-is-cowork-os"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Voraussetzungen und Grenzen",
        "anchor": "requirements"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "CoWork OS ist eine Desktop-App, in der ein KI-Modell eine Aufgabe plant, Ihre Dateien und Werkzeuge nutzt und vor Schritten nach außen nachfragt."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben ein Ergebnis, etwa eine Tabelle aus einem Ordner voller Rechnungen, und sehen dem Agenten beim Erstellen zu."
          }
        ],
        "items": [
          "Wartung: Release 0.5.66 und Commits am 25. Dezember 2026, daher kein Hinweis auf ein verwaistes Projekt.",
          "Modelle: lokale Server oder eigene Cloud-Konten; die Ersteinrichtung bietet beides.",
          "Kontrolle: Das Standardprofil „Ask for approval“ hält laut README vor Versand, Netzwerkzugriff, Zugangsdaten und Dateien außerhalb des Arbeitsbereichs an.",
          "Datenschutz: Nutzungsberichte sind standardmäßig aus; eine tägliche Update-Prüfung läuft."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die offizielle Website, die Dokumentation und die Richtlinie, gelesen am 25. Dezember 2026. PromptQuorum hat CoWork OS weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von CoWork OS",
        "content": "**Entscheiden Sie vor dem Download, wie Sie installieren wollen.**",
        "items": [
          "Die Startseite nennt nur einen Zusatzschritt beim Mac-DMG, der Grund steht in der Doku: Laut [macOS-Anleitung](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) sind die Builds ad hoc signiert und nicht notarisiert; laut [Windows-Anleitung](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) sind die Installer nicht signiert.",
          "Das Projekt empfiehlt seinen Terminal-Installer, der eine veröffentlichte Prüfsumme kontrolliert und die Warnung vermeidet. Er führt ein Skript aus dem Netz aus, lesen Sie es bei Bedarf vorher.",
          "Plattformen: kein veröffentlichter Desktop-Build für Intel-Macs oder Linux; dort dienen das npm-Paket oder der Headless-Server.",
          "Lokal ist eine Entscheidung: Die Einrichtung bietet auch Cloud-Wege. Wählen Sie einen [lokalen Anbieter](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md), wenn Prompts auf dem Rechner bleiben müssen.",
          "Alternativen: [OpenWork](/de/power-local-llm/openwork-review), [Eigent](/de/power-local-llm/eigent-review) oder [Goose](/de/power-local-llm/goose-review)."
        ]
      },
      "overview": {
        "id": "what-is-cowork-os",
        "title": "Was ist CoWork OS?",
        "content": [
          "**CoWork OS macht aus einer Anfrage eine fertige Datei oder Aktion auf Ihrem Rechner.** Sie wählen Modell und Arbeitsordner, die Zeitleiste zeigt jedes Lesen, jeden Befehl und jede Änderung.",
          "Das Projekt nennt Dokumente, Tabellen, einen sichtbaren Browser, ein E-Mail-Postfach, geplante Bots und Kanäle wie Telegram und Slack. „Cowork“ ist ein Produktname von Anthropic; laut Projekt ist es unabhängig und nicht mit Anthropic verbunden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**CoWork OS ist ein kostenloser Download von der Website oder den GitHub-Releases.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "macOS",
            "Details": "Terminal-Installer oder .dmg, Apple Silicon, ab macOS 13"
          },
          {
            "Punkt": "Windows",
            "Details": "PowerShell-Installer oder .exe, Windows 10/11"
          },
          {
            "Punkt": "Linux",
            "Details": "npm-Paket oder Headless-Server; kein Desktop-Build"
          },
          {
            "Punkt": "Website",
            "Details": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            "Punkt": "Datenschutz",
            "Details": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        "note": "Release 0.5.66 vom 23. Dezember 2026. Der npm-Weg braucht Node.js 24."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Funktionen stammen von den Seiten des Projekts; keine wurde hier getestet.**"
        ],
        "items": [
          "**Dateien und Dokumente:** Tabellen, Präsentationen, Webseiten und PDFs öffnen sich editierbar neben dem Chat.",
          "**Freigaben:** Zugriffsprofile legen fest, welche Aktionen auf Sie warten.",
          "**Gedächtnis:** Markdown-Notizen in einem lokalen Ordner zum Lesen, Ändern und Löschen.",
          "**Geplante Bots** mit Meldungen an Telegram, Slack, Discord und weitere Kanäle.",
          "**Import** aus Hermes Agent, OpenClaw, Claude Code und Cursor."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen und Grenzen",
        "content": [
          "**Die nötige Hardware hängt vom gewählten lokalen Modell ab.**"
        ],
        "items": [
          "Auf den gelesenen Seiten steht keine Mindestangabe zum Arbeitsspeicher für lokale Modelle.",
          "CoWork fordert von Ollama standardmäßig einen Kontext von 32.768 Tokens an, was mehr Speicher braucht als ein kurzer Chat-Kontext.",
          "Laut Ollama-Anleitung des Projekts tun sich kleine Modelle mit werkzeugreichen Aufgaben schwerer.",
          "App und Modelle müssen heruntergeladen werden; Websuche und Cloud-Dienste brauchen im Betrieb eine Verbindung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Dateien, Aufgaben, Verlauf und Gedächtnis liegen laut [Datenschutz-Leitfaden](https://coworkosapp.com/guides/ai-agent-privacy/) auf Ihrem Rechner.** Bei einem Cloud-Modell gehen Prompts und Kontext an den gewählten Anbieter; bei einem lokalen Modell werden sie an keinen Modellanbieter gesendet.",
          "Die App prüft täglich auf Updates und sendet Version, Plattform, Architektur und Oberfläche. Die optionale Nutzungszählung CoWork Pulse ist bis zur Zustimmung aus. Verbundene Dienste und Werkzeuge erhalten, was eine Aufgabe ihnen schickt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts. PromptQuorum hat weder den Netzwerkverkehr untersucht noch die Sandbox geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[OpenWork](/de/power-local-llm/openwork-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / siehe Review",
            "Wichtigster Unterschied": "Desktop-Agent mit eigenen Schlüsseln oder lokalem Server"
          },
          {
            "App": "[Eigent](/de/power-local-llm/eigent-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / siehe Review",
            "Wichtigster Unterschied": "Desktop-App für mehrere zusammenarbeitende Agenten"
          },
          {
            "App": "[Goose](/de/power-local-llm/goose-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Agent für Desktop und Kommandozeile, für Entwickler"
          }
        ],
        "note": "Prüfen Sie Lizenz und Bedingungen jeder App; keine wurde gegen CoWork OS getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Funktioniert CoWork OS offline?",
            "a": "Laut Projekt laufen Aufgaben mit Ollama offline, sobald App und Modelle installiert sind. Websuche und verbundene Dienste brauchen weiter das Internet."
          },
          {
            "q": "Kostet es etwas?",
            "a": "Die App ist kostenlos. Cloud-Anbieter rechnen die Nutzung selbst ab oder verlangen einen passenden Tarif."
          },
          {
            "q": "Kann ich ein anderes Agenten-Setup übernehmen?",
            "a": "Dokumentiert ist ein Import aus Hermes Agent und OpenClaw, der vorab anzeigt, was kopiert würde."
          },
          {
            "q": "Gibt es eine Linux-Desktop-App?",
            "a": "Nicht in den gelesenen Releases. Unter Linux gibt es Kommandozeile oder Server; ein Desktop-Build wird in einem offenen Issue gewünscht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "CoWork OS bietet viel in einer kostenlosen App: sichtbare Schritte, Freigabeprofile und lokale Modelle. Der Haken ist die Auslieferung: Ohne Apple-Notarisierung und Windows-Signatur müssen Sie selbst entscheiden, ob Sie Prüfsumme und Quellcode des Projekts vertrauen. Es passt zu Nutzern, die damit umgehen können und lokal arbeiten wollen; verwaltete oder gesperrte Rechner können den Installer ablehnen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[CoWork-OS-Website](https://coworkosapp.com/), gelesen am 25. Dezember 2026.",
          "[README und Release 0.5.66](https://github.com/CoWork-OS/CoWork-OS), gelesen am 25. Dezember 2026.",
          "Installationsanleitungen für [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) und [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md), gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://coworkosapp.com/privacy-policy/), Stand 6. September 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenWork Review](/de/power-local-llm/openwork-review) — Desktop-Agent.",
          "[Eigent Review](/de/power-local-llm/eigent-review) — Desktop-App mit mehreren Agenten.",
          "[Goose Review](/de/power-local-llm/goose-review) — Open-Source-Agent.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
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
    "title": "CoWork OS Review : des installeurs non signés à vérifier",
    "seoTitle": "CoWork OS Review : des installeurs non signés à vérifier",
    "intro": "CoWork OS est un agent IA de bureau gratuit sous licence MIT pour macOS et Windows, qui travaille avec vos fichiers, documents, un navigateur et des tâches planifiées, avec un modèle local ou un fournisseur cloud. Le [site du projet](https://coworkosapp.com/) met en avant les autorisations ; cette revue examine aussi la distribution. La dernière version est la 0.5.66 du 23 décembre 2026 et la branche principale a reçu des commits le 25 décembre 2026. PromptQuorum a lu le site, la documentation et la politique, mais n’a ni installé ni testé CoWork OS.",
    "metaDescription": "CoWork OS en revue : agent IA de bureau gratuit (MIT) pour Ollama et le cloud. Installeurs non signés, autorisations, flux de données et prérequis.",
    "twitterDescription": "CoWork OS est un agent IA de bureau gratuit qui peut utiliser Ollama. Ses installeurs ne sont ni notarisés ni signés.",
    "audience": "Pour les utilisateurs Mac et Windows qui veulent un agent de bureau avec autorisations et savoir comment il est distribué et ce qui quitte l’ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CoWork OS avis",
    "targetKeywords": [
      "cowork os avis",
      "cowork os",
      "cowork os télécharger",
      "cowork os ollama",
      "alternative claude cowork open source",
      "cowork os sécurité",
      "agent ia local"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**CoWork OS est un agent de bureau gratuit qui peut utiliser des modèles locaux via Ollama.** **Ses versions ne sont ni notarisées par Apple ni signées pour Windows : un installeur téléchargé déclenche donc une alerte du système.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on télécharger CoWork OS sans risque ?",
        "answer": "Nous ne l’avons pas audité. Le projet indique que ses builds ne sont ni notarisés ni signés et documente la vérification de l’empreinte et un installeur en terminal.",
        "bullets": [
          "Gratuit, licence MIT ; les fournisseurs de modèles peuvent facturer l’usage.",
          "Applications pour Apple Silicon (macOS 13 ou plus) et Windows 10/11.",
          "Modèles locaux via Ollama, MLX, LM Studio ou llama.cpp.",
          "Version 0.5.66 du 23 décembre 2026."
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
        "label": "Avant d’installer CoWork OS",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que CoWork OS ?",
        "anchor": "what-is-cowork-os"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Configuration requise et limites",
        "anchor": "requirements"
      },
      {
        "label": "Flux de données et confidentialité",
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
            "text": "CoWork OS est une application de bureau où un modèle d’IA planifie une tâche, utilise vos fichiers et outils et demande avant toute action vers l’extérieur."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez un résultat, par exemple un tableur à partir d’un dossier de factures, et vous suivez l’agent étape par étape."
          }
        ],
        "items": [
          "Maintenance : version 0.5.66 et commits le 25 décembre 2026, aucun avertissement de projet abandonné.",
          "Modèles : serveurs locaux ou vos comptes cloud ; la première configuration propose les deux.",
          "Contrôle : selon le README, le profil par défaut « Ask for approval » s’arrête avant un envoi, un accès réseau, des identifiants ou des fichiers hors de l’espace de travail.",
          "Vie privée : rapports d’usage désactivés par défaut ; une vérification quotidienne des mises à jour a lieu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Revue fondée sur le site officiel, la documentation et la politique, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré CoWork OS."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer CoWork OS",
        "content": "**Choisissez votre mode d’installation avant de télécharger.**",
        "items": [
          "La page d’accueil mentionne une étape de plus pour le DMG, la raison figure dans la documentation : selon le [guide macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md), les builds sont signés ad hoc et non notarisés ; selon le [guide Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md), les installeurs ne sont pas signés.",
          "Le projet recommande son installeur en terminal, qui contrôle une empreinte publiée et évite l’alerte. Il exécute un script récupéré sur le web : lisez-le avant si cela compte pour vous.",
          "Plateformes : pas de build de bureau publié pour Mac Intel ni Linux ; on y utilise le paquet npm ou le serveur sans interface.",
          "Le local est un choix : la configuration propose aussi des voies cloud. Prenez un [fournisseur local](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) si les prompts doivent rester sur la machine.",
          "Alternatives : [OpenWork](/fr/power-local-llm/openwork-review), [Eigent](/fr/power-local-llm/eigent-review) ou [Goose](/fr/power-local-llm/goose-review)."
        ]
      },
      "overview": {
        "id": "what-is-cowork-os",
        "title": "Qu’est-ce que CoWork OS ?",
        "content": [
          "**CoWork OS transforme une demande en fichier ou action terminés sur votre ordinateur.** Vous choisissez un modèle et un dossier de travail ; la chronologie montre chaque lecture, commande et modification.",
          "Le projet cite documents, tableurs, navigateur visible, boîte e-mail, bots planifiés et canaux comme Telegram et Slack. « Cowork » est un nom de produit d’Anthropic ; le projet se déclare indépendant et non affilié."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**CoWork OS se télécharge gratuitement depuis le site ou les releases GitHub.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Détails": "Installeur en terminal ou .dmg, Apple Silicon, macOS 13 ou plus"
          },
          {
            "Élément": "Windows",
            "Détails": "Installeur PowerShell ou .exe, Windows 10/11"
          },
          {
            "Élément": "Linux",
            "Détails": "Paquet npm ou serveur sans interface ; pas de build de bureau"
          },
          {
            "Élément": "Site",
            "Détails": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        "note": "Version 0.5.66 du 23 décembre 2026. La voie npm exige Node.js 24."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent des pages du projet ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Fichiers et documents :** tableurs, présentations, pages web et PDF s’ouvrent à côté du chat pour être modifiés.",
          "**Autorisations :** des profils d’accès fixent les actions qui attendent votre accord.",
          "**Mémoire :** notes markdown dans un dossier local, lisibles, modifiables et supprimables.",
          "**Bots planifiés** qui écrivent sur Telegram, Slack, Discord et d’autres canaux.",
          "**Import** depuis Hermes Agent, OpenClaw, Claude Code et Cursor."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise et limites",
        "content": [
          "**Le matériel nécessaire dépend du modèle local choisi.**"
        ],
        "items": [
          "Les pages lues ne donnent aucune RAM minimale pour les modèles locaux.",
          "CoWork demande par défaut à Ollama un contexte de 32 768 tokens, ce qui consomme plus de mémoire qu’un contexte de chat court.",
          "Le guide Ollama du projet indique que les petits modèles peinent sur les tâches riches en outils.",
          "Le téléchargement de l’application et des modèles exige une connexion ; recherche web et services cloud aussi pendant l’usage."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Fichiers, tâches, historique et mémoire restent sur votre ordinateur selon le [guide de confidentialité](https://coworkosapp.com/guides/ai-agent-privacy/).** Avec un modèle cloud, prompts et contexte vont au fournisseur choisi ; avec un modèle local, ils ne sont pas envoyés à un fournisseur de modèle.",
          "L’application vérifie chaque jour les mises à jour et envoie version, plateforme, architecture et surface. Le comptage d’usage optionnel CoWork Pulse reste désactivé sans votre accord. Les services et outils connectés reçoivent ce qu’une tâche leur envoie."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a ni inspecté le trafic réseau ni audité le bac à sable."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[OpenWork](/fr/power-local-llm/openwork-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / voir la revue",
            "Différence principale": "Agent de bureau avec vos clés ou un serveur local"
          },
          {
            "Application": "[Eigent](/fr/power-local-llm/eigent-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / voir la revue",
            "Différence principale": "Application de bureau pour plusieurs agents coopérants"
          },
          {
            "Application": "[Goose](/fr/power-local-llm/goose-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Agent de bureau et de ligne de commande pour développeurs"
          }
        ],
        "note": "Vérifiez licence et conditions de chaque application ; aucune n’a été comparée par test à CoWork OS."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "CoWork OS fonctionne-t-il hors ligne ?",
            "a": "Selon le projet, les tâches tournent hors ligne avec Ollama une fois l’application et les modèles installés. La recherche web et les services connectés exigent Internet."
          },
          {
            "q": "Est-ce payant ?",
            "a": "L’application est gratuite. Les fournisseurs cloud facturent leur usage ou exigent un abonnement adapté."
          },
          {
            "q": "Puis-je reprendre un autre agent ?",
            "a": "Un import depuis Hermes Agent et OpenClaw est documenté ; il montre ce qu’il copierait avant d’écrire."
          },
          {
            "q": "Existe-t-il une application Linux de bureau ?",
            "a": "Pas dans les versions lues. Sous Linux, il y a la ligne de commande ou le serveur ; un build de bureau est demandé dans un ticket ouvert."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "CoWork OS réunit beaucoup dans une application gratuite : étapes visibles, profils d’autorisation et modèles locaux. La contrepartie est la distribution : sans notarisation Apple ni signature Windows, à vous de juger si vous faites confiance à l’empreinte et au code du projet. Il convient à ceux que cela ne gêne pas et qui veulent rester en local ; un poste géré ou verrouillé peut refuser l’installeur."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site CoWork OS](https://coworkosapp.com/), lu le 25 décembre 2026.",
          "[README et version 0.5.66](https://github.com/CoWork-OS/CoWork-OS), lus le 25 décembre 2026.",
          "Guides d’installation [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) et [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md), lus le 25 décembre 2026.",
          "[Politique de confidentialité](https://coworkosapp.com/privacy-policy/), datée du 6 septembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis OpenWork](/fr/power-local-llm/openwork-review) — agent de bureau.",
          "[Avis Eigent](/fr/power-local-llm/eigent-review) — application multi-agents.",
          "[Avis Goose](/fr/power-local-llm/goose-review) — agent open source.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — tous les outils d’IA locale."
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
    "title": "CoWork OS Review: instaladores sin firma ni notarización",
    "seoTitle": "CoWork OS Review: instaladores sin firma ni notarización",
    "intro": "CoWork OS es un agente de IA de escritorio gratuito con licencia MIT para macOS y Windows que trabaja con archivos, documentos, un navegador y tareas programadas, con un modelo local o un proveedor en la nube. La [web del proyecto](https://coworkosapp.com/) destaca los permisos; esta reseña también revisa cómo se distribuye. La última versión es la 0.5.66 del 23 de diciembre de 2026 y la rama principal recibió commits el 25 de diciembre de 2026. PromptQuorum ha leído la web, la documentación y la política, pero no ha instalado ni probado CoWork OS.",
    "metaDescription": "Reseña de CoWork OS: agente de IA de escritorio gratuito (MIT) para Ollama y la nube. Instaladores sin firma, permisos, flujo de datos y requisitos.",
    "twitterDescription": "CoWork OS es un agente de IA de escritorio gratuito que puede usar Ollama. Sus instaladores no están notarizados ni firmados.",
    "audience": "Para usuarios de Mac y Windows que quieren un agente de escritorio con permisos y saber cómo se distribuye y qué sale del equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CoWork OS review",
    "targetKeywords": [
      "cowork os review",
      "cowork os",
      "cowork os descargar",
      "cowork os ollama",
      "alternativa a claude cowork open source",
      "cowork os seguro",
      "agente de ia local"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**CoWork OS es un agente de escritorio gratuito que puede usar modelos locales con Ollama.** **Sus versiones no están notarizadas por Apple ni firmadas para Windows, así que un instalador descargado provoca un aviso del sistema.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es seguro descargar CoWork OS?",
        "answer": "No lo hemos auditado. El proyecto indica que sus builds no están notarizados ni firmados y documenta cómo comprobar la suma de verificación y un instalador por terminal.",
        "bullets": [
          "Gratis y con licencia MIT; los proveedores de modelos pueden cobrar el uso.",
          "Apps para Apple Silicon (macOS 13 o posterior) y Windows 10/11.",
          "Modelos locales con Ollama, MLX, LM Studio o llama.cpp.",
          "Versión 0.5.66 del 23 de diciembre de 2026."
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
        "label": "Antes de instalar CoWork OS",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es CoWork OS?",
        "anchor": "what-is-cowork-os"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones descritas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos y límites",
        "anchor": "requirements"
      },
      {
        "label": "Flujo de datos y privacidad",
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
            "text": "CoWork OS es una app de escritorio donde un modelo de IA planifica una tarea, usa tus archivos y herramientas y pregunta antes de actuar hacia fuera."
          },
          {
            "type": "plain-terms",
            "text": "Describes un resultado, como una hoja de cálculo a partir de una carpeta de facturas, y ves cómo el agente la construye paso a paso."
          }
        ],
        "items": [
          "Mantenimiento: versión 0.5.66 y commits el 25 de diciembre de 2026, sin aviso de proyecto abandonado.",
          "Modelos: servidores locales o tus cuentas en la nube; la configuración inicial ofrece ambos.",
          "Control: según el README, el perfil por defecto «Ask for approval» se detiene antes de enviar, usar la red o credenciales, o tocar archivos fuera del espacio de trabajo.",
          "Privacidad: los informes de uso están desactivados por defecto; hay una comprobación diaria de actualizaciones."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Reseña basada en la web oficial, la documentación y la política, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido CoWork OS."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar CoWork OS",
        "content": "**Decide cómo instalarlo antes de descargar nada.**",
        "items": [
          "La portada menciona un paso extra para el DMG; el motivo está en la documentación: la [guía de macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) dice que los builds llevan firma ad hoc y no están notarizados; la [guía de Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md), que los instaladores no están firmados.",
          "El proyecto recomienda su instalador por terminal, que comprueba una suma publicada y evita el aviso. Ejecuta un script descargado de la web: léelo antes si te importa.",
          "Plataformas: no hay build de escritorio publicado para Mac Intel ni Linux; allí se usa el paquete npm o el servidor sin interfaz.",
          "Lo local es una elección: la configuración también ofrece rutas en la nube. Elige un [proveedor local](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) si los prompts no deben salir del equipo.",
          "Alternativas: [OpenWork](/es/power-local-llm/openwork-review), [Eigent](/es/power-local-llm/eigent-review) o [Goose](/es/power-local-llm/goose-review)."
        ]
      },
      "overview": {
        "id": "what-is-cowork-os",
        "title": "¿Qué es CoWork OS?",
        "content": [
          "**CoWork OS convierte una petición en un archivo o una acción terminados en tu equipo.** Eliges modelo y carpeta de trabajo, y la cronología muestra cada lectura, comando y cambio.",
          "El proyecto menciona documentos, hojas de cálculo, navegador visible, bandeja de correo, bots programados y canales como Telegram y Slack. «Cowork» es un nombre de producto de Anthropic; el proyecto declara que es independiente y no está afiliado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**CoWork OS se descarga gratis desde la web o las releases de GitHub.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Detalles": "Instalador por terminal o .dmg, Apple Silicon, macOS 13 o posterior"
          },
          {
            "Elemento": "Windows",
            "Detalles": "Instalador de PowerShell o .exe, Windows 10/11"
          },
          {
            "Elemento": "Linux",
            "Detalles": "Paquete npm o servidor sin interfaz; sin build de escritorio"
          },
          {
            "Elemento": "Web",
            "Detalles": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        "note": "Versión 0.5.66 del 23 de diciembre de 2026. La vía npm requiere Node.js 24."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas por las fuentes",
        "content": [
          "**Estas funciones proceden de las páginas del proyecto; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Archivos y documentos:** hojas, presentaciones, páginas web y PDF se abren junto al chat para editarlos.",
          "**Permisos:** los perfiles de acceso deciden qué acciones esperan tu aprobación.",
          "**Memoria:** notas markdown en una carpeta local que puedes leer, editar o borrar.",
          "**Bots programados** que informan por Telegram, Slack, Discord y otros canales.",
          "**Importación** desde Hermes Agent, OpenClaw, Claude Code y Cursor."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": [
          "**El hardware necesario depende del modelo local que elijas.**"
        ],
        "items": [
          "Las páginas leídas no indican una RAM mínima para modelos locales.",
          "CoWork pide a Ollama por defecto un contexto de 32.768 tokens, que consume más memoria que un contexto de chat corto.",
          "La guía de Ollama del proyecto dice que a los modelos pequeños les cuestan más las tareas con muchas herramientas.",
          "Descargar la app y los modelos requiere conexión; la búsqueda web y los servicios en la nube también durante el uso."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Archivos, tareas, historial y memoria se guardan en tu equipo, según la [guía de privacidad](https://coworkosapp.com/guides/ai-agent-privacy/).** Con un modelo en la nube, los prompts y el contexto van al proveedor elegido; con un modelo local no se envían a ningún proveedor de modelos.",
          "La app busca actualizaciones a diario y envía versión, plataforma, arquitectura y superficie. El recuento opcional de uso CoWork Pulse está desactivado hasta que aceptes. Los servicios y herramientas conectados reciben lo que una tarea les envía."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el entorno aislado."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[OpenWork](/es/power-local-llm/openwork-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / ver reseña",
            "Diferencia principal": "Agente de escritorio con tus claves o un servidor local"
          },
          {
            "Aplicación": "[Eigent](/es/power-local-llm/eigent-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / ver reseña",
            "Diferencia principal": "App de escritorio para varios agentes que cooperan"
          },
          {
            "Aplicación": "[Goose](/es/power-local-llm/goose-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Agente de escritorio y línea de comandos para desarrolladores"
          }
        ],
        "note": "Comprueba la licencia y las condiciones de cada app; ninguna se ha probado frente a CoWork OS."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona CoWork OS sin conexión?",
            "a": "Según el proyecto, las tareas funcionan sin conexión con Ollama una vez instalados la app y los modelos. La búsqueda web y los servicios conectados necesitan Internet."
          },
          {
            "q": "¿Cuesta algo?",
            "a": "La app es gratuita. Los proveedores en la nube facturan su uso o exigen un plan válido."
          },
          {
            "q": "¿Puedo traer la configuración de otro agente?",
            "a": "Está documentada una importación desde Hermes Agent y OpenClaw que muestra lo que copiaría antes de escribir."
          },
          {
            "q": "¿Hay app de escritorio para Linux?",
            "a": "No en las versiones leídas. En Linux hay línea de comandos o servidor; una issue abierta pide un build de escritorio."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "CoWork OS reúne mucho en una app gratuita: pasos visibles, perfiles de permisos y modelos locales. La contrapartida es la distribución: sin notarización de Apple ni firma de Windows, te toca decidir si confías en la suma de verificación y el código del proyecto. Encaja con quien asume eso y quiere trabajar en local; un equipo gestionado o bloqueado puede rechazar el instalador."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de CoWork OS](https://coworkosapp.com/), leída el 25 de diciembre de 2026.",
          "[README y versión 0.5.66](https://github.com/CoWork-OS/CoWork-OS), leídos el 25 de diciembre de 2026.",
          "Guías de instalación para [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) y [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md), leídas el 25 de diciembre de 2026.",
          "[Política de privacidad](https://coworkosapp.com/privacy-policy/), fechada el 6 de septiembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de OpenWork](/es/power-local-llm/openwork-review) — agente de escritorio.",
          "[Reseña de Eigent](/es/power-local-llm/eigent-review) — app multiagente.",
          "[Reseña de Goose](/es/power-local-llm/goose-review) — agente de código abierto.",
          "[Directorio de software de LLM locales](/es/directory) — todas las herramientas de IA local."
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
    "title": "CoWork OS Review: instaladores sem assinatura digital",
    "seoTitle": "CoWork OS Review: instaladores sem assinatura digital",
    "intro": "O CoWork OS é um agente de IA para desktop, grátis e com licença MIT, para macOS e Windows, que trabalha com arquivos, documentos, navegador e tarefas agendadas, com modelo local ou provedor de nuvem. O [site do projeto](https://coworkosapp.com/) destaca as aprovações; esta análise também olha a distribuição. A versão mais recente é a 0.5.66, de 23 de dezembro de 2026, e o ramo principal recebeu commits em 25 de dezembro de 2026. A PromptQuorum leu o site, a documentação e a política, mas não instalou nem testou o CoWork OS.",
    "metaDescription": "Análise do CoWork OS: agente de IA para desktop grátis (MIT) com Ollama e nuvem. Instaladores sem assinatura, permissões, dados e o que é preciso.",
    "twitterDescription": "O CoWork OS é um agente de IA para desktop grátis que pode usar o Ollama. Os instaladores não são notarizados nem assinados.",
    "audience": "Para usuários de Mac e Windows que querem um agente de desktop com aprovações e saber como ele é distribuído e o que sai do computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CoWork OS review",
    "targetKeywords": [
      "cowork os review",
      "cowork os",
      "cowork os baixar",
      "cowork os ollama",
      "alternativa ao claude cowork open source",
      "cowork os é seguro",
      "agente de ia local"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O CoWork OS é um agente de desktop grátis que pode usar modelos locais pelo Ollama.** **As versões não são notarizadas pela Apple nem assinadas para Windows, então um instalador baixado gera um alerta do sistema.**",
    "quickAnswerTop": {
      "pt": {
        "question": "É seguro baixar o CoWork OS?",
        "answer": "Não fizemos auditoria. O projeto informa que os builds não são notarizados nem assinados e documenta a conferência do checksum e um instalador via terminal.",
        "bullets": [
          "Grátis, licença MIT; provedores de modelos podem cobrar pelo uso.",
          "Apps para Apple Silicon (macOS 13 ou mais recente) e Windows 10/11.",
          "Modelos locais com Ollama, MLX, LM Studio ou llama.cpp.",
          "Versão 0.5.66, de 23 de dezembro de 2026."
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
        "label": "Antes de instalar o CoWork OS",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o CoWork OS?",
        "anchor": "what-is-cowork-os"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos e limites",
        "anchor": "requirements"
      },
      {
        "label": "Fluxo de dados e privacidade",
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
            "text": "O CoWork OS é um app de desktop em que um modelo de IA planeja a tarefa, usa seus arquivos e ferramentas e pergunta antes de agir para fora."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve um resultado, como uma planilha a partir de uma pasta de faturas, e acompanha o agente montando tudo passo a passo."
          }
        ],
        "items": [
          "Manutenção: versão 0.5.66 e commits em 25 de dezembro de 2026, sem aviso de projeto parado.",
          "Modelos: servidores locais ou suas contas na nuvem; a configuração inicial oferece os dois.",
          "Controle: segundo o README, o perfil padrão “Ask for approval” para antes de envios, acesso à rede, credenciais ou arquivos fora do espaço de trabalho.",
          "Privacidade: relatórios de uso vêm desligados; há uma verificação diária de atualizações."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Análise baseada no site oficial, na documentação e na política, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o CoWork OS."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o CoWork OS",
        "content": "**Decida como instalar antes de baixar.**",
        "items": [
          "A página inicial cita um passo extra no DMG; o motivo está na documentação: o [guia do macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) diz que os builds têm assinatura ad hoc e não são notarizados; o [guia do Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md), que os instaladores não são assinados.",
          "O projeto recomenda o instalador via terminal, que confere um checksum publicado e evita o alerta. Ele executa um script baixado da web: leia antes se isso importar.",
          "Plataformas: não há build de desktop publicado para Mac Intel nem Linux; neles usa-se o pacote npm ou o servidor sem interface.",
          "Local é uma escolha: a configuração também oferece rotas na nuvem. Escolha um [provedor local](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) se os prompts não puderem sair do computador.",
          "Alternativas: [OpenWork](/pt/power-local-llm/openwork-review), [Eigent](/pt/power-local-llm/eigent-review) ou [Goose](/pt/power-local-llm/goose-review)."
        ]
      },
      "overview": {
        "id": "what-is-cowork-os",
        "title": "O que é o CoWork OS?",
        "content": [
          "**O CoWork OS transforma um pedido em um arquivo ou ação concluídos no seu computador.** Você escolhe modelo e pasta de trabalho, e a linha do tempo mostra cada leitura, comando e alteração.",
          "O projeto cita documentos, planilhas, navegador visível, caixa de e-mail, bots agendados e canais como Telegram e Slack. “Cowork” é um nome de produto da Anthropic; o projeto declara ser independente e sem vínculo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O CoWork OS é baixado de graça no site ou nas releases do GitHub.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Detalhes": "Instalador via terminal ou .dmg, Apple Silicon, macOS 13 ou mais recente"
          },
          {
            "Item": "Windows",
            "Detalhes": "Instalador PowerShell ou .exe, Windows 10/11"
          },
          {
            "Item": "Linux",
            "Detalhes": "Pacote npm ou servidor sem interface; sem build de desktop"
          },
          {
            "Item": "Site",
            "Detalhes": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        "note": "Versão 0.5.66, de 23 de dezembro de 2026. A via npm exige Node.js 24."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Esses recursos vêm das páginas do projeto; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Arquivos e documentos:** planilhas, apresentações, páginas web e PDFs abrem ao lado do chat para edição.",
          "**Aprovações:** perfis de acesso definem quais ações esperam por você.",
          "**Memória:** notas em markdown numa pasta local que você pode ler, editar ou apagar.",
          "**Bots agendados** que avisam por Telegram, Slack, Discord e outros canais.",
          "**Importação** de Hermes Agent, OpenClaw, Claude Code e Cursor."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": [
          "**O hardware necessário depende do modelo local escolhido.**"
        ],
        "items": [
          "As páginas lidas não informam RAM mínima para modelos locais.",
          "O CoWork pede ao Ollama, por padrão, um contexto de 32.768 tokens, o que usa mais memória que um contexto curto de chat.",
          "O guia de Ollama do projeto diz que modelos pequenos sofrem mais em tarefas com muitas ferramentas.",
          "Baixar o app e os modelos exige conexão; busca na web e serviços de nuvem também durante o uso."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Arquivos, tarefas, histórico e memória ficam no seu computador, segundo o [guia de privacidade](https://coworkosapp.com/guides/ai-agent-privacy/).** Com modelo na nuvem, prompts e contexto vão ao provedor escolhido; com modelo local, não são enviados a provedor de modelos.",
          "O app verifica atualizações diariamente e envia versão, plataforma, arquitetura e superfície. A contagem de uso opcional CoWork Pulse fica desligada até você aceitar. Serviços e ferramentas conectados recebem o que a tarefa envia a eles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto. A PromptQuorum não inspecionou o tráfego de rede nem auditou o sandbox."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[OpenWork](/pt/power-local-llm/openwork-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / ver análise",
            "Principal diferença": "Agente de desktop com suas chaves ou servidor local"
          },
          {
            "Aplicativo": "[Eigent](/pt/power-local-llm/eigent-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / ver análise",
            "Principal diferença": "App de desktop para vários agentes cooperando"
          },
          {
            "Aplicativo": "[Goose](/pt/power-local-llm/goose-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Agente de desktop e linha de comando para desenvolvedores"
          }
        ],
        "note": "Confira a licença e os termos de cada app; nenhum foi testado contra o CoWork OS."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O CoWork OS funciona offline?",
            "a": "Segundo o projeto, as tarefas rodam offline com Ollama depois de instalados o app e os modelos. Busca na web e serviços conectados precisam de internet."
          },
          {
            "q": "Custa alguma coisa?",
            "a": "O app é grátis. Provedores de nuvem cobram pelo uso ou exigem um plano compatível."
          },
          {
            "q": "Posso trazer a configuração de outro agente?",
            "a": "Há importação documentada do Hermes Agent e do OpenClaw, que mostra o que copiaria antes de gravar."
          },
          {
            "q": "Existe app de desktop para Linux?",
            "a": "Não nas versões lidas. No Linux há linha de comando ou servidor; uma issue aberta pede um build de desktop."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O CoWork OS reúne muita coisa em um app grátis: passos visíveis, perfis de permissão e modelos locais. O porém é a distribuição: sem notarização da Apple nem assinatura no Windows, cabe a você decidir se confia no checksum e no código do projeto. Serve para quem aceita isso e quer manter os modelos locais; computadores gerenciados ou bloqueados podem recusar o instalador."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do CoWork OS](https://coworkosapp.com/), lido em 25 de dezembro de 2026.",
          "[README e versão 0.5.66](https://github.com/CoWork-OS/CoWork-OS), lidos em 25 de dezembro de 2026.",
          "Guias de instalação para [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) e [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md), lidos em 25 de dezembro de 2026.",
          "[Política de privacidade](https://coworkosapp.com/privacy-policy/), de 6 de setembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do OpenWork](/pt/power-local-llm/openwork-review) — agente de desktop.",
          "[Análise do Eigent](/pt/power-local-llm/eigent-review) — app multiagente.",
          "[Análise do Goose](/pt/power-local-llm/goose-review) — agente de código aberto.",
          "[Diretório de software de LLM local](/pt/directory) — todas as ferramentas de IA local."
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
    "title": "CoWork OS Review：公証と署名のない配布ビルド",
    "seoTitle": "CoWork OS Review：公証と署名のない配布ビルド",
    "intro": "CoWork OSは、macOSとWindows向けの無料（MITライセンス）のデスクトップAIエージェントです。ファイルや文書、ブラウザー、定期タスクを、ローカルモデルまたはクラウド事業者のモデルで扱います。[公式サイト](https://coworkosapp.com/)は承認機能を前面に出していますが、本レビューでは配布方法も確認します。最新リリースは2026年12月23日の0.5.66で、メインブランチには2026年12月25日にもコミットがあります。PromptQuorumはサイト、ドキュメント、ポリシーを読みましたが、CoWork OSのインストールや試用はしていません。",
    "metaDescription": "CoWork OSレビュー。Ollamaやクラウドで使える無料のMITデスクトップAIエージェント。署名のないインストーラー、承認設定、データの流れ、必要な環境を解説します。",
    "twitterDescription": "CoWork OSはOllamaでも使える無料のデスクトップAIエージェントです。配布ビルドは公証もコード署名もされていません。",
    "audience": "承認機能のあるデスクトップAIエージェントを探し、配布方法と端末外に出るデータを知りたいMac・Windowsユーザー向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CoWork OS レビュー",
    "targetKeywords": [
      "cowork os レビュー",
      "cowork os",
      "cowork os ダウンロード",
      "cowork os ollama",
      "claude cowork 代替 オープンソース",
      "cowork os 安全性",
      "ローカルAI エージェント"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**CoWork OSは、Ollama経由でローカルモデルも使える無料のデスクトップエージェントです。** **配布ビルドはAppleの公証もWindowsのコード署名もないため、ダウンロードしたインストーラーではOSの警告が出ます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "CoWork OSのダウンロードは安全ですか。",
        "answer": "当サイトは監査していません。プロジェクトは公証と署名がないことを明記し、チェックサムの確認方法とターミナル版インストーラーを案内しています。",
        "bullets": [
          "無料でMITライセンス。モデル事業者の利用料は別の場合があります。",
          "Apple Silicon（macOS 13以降）とWindows 10/11向けアプリ。",
          "Ollama、MLX、LM Studio、llama.cppのローカルモデルに対応。",
          "2026年12月23日のリリース0.5.66。"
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
        "label": "CoWork OSをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "CoWork OSとは",
        "anchor": "what-is-cowork-os"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "動作要件と制限",
        "anchor": "requirements"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替アプリ",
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
            "text": "CoWork OSは、AIモデルが作業を計画し、ファイルやツールを使い、外部に出る操作の前に確認するデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "請求書フォルダーから表を作るなど成果物を伝えると、エージェントが手順ごとに作る様子を確認できます。"
          }
        ],
        "items": [
          "保守状況：リリース0.5.66と2026年12月25日のコミットがあり、停滞の警告は対象外です。",
          "モデル：ローカルサーバーまたは自分のクラウドアカウント。初期設定で両方を選べます。",
          "制御：READMEによると、既定の「Ask for approval」は送信、ネットワーク接続、認証情報、作業領域外のファイルの前で停止します。",
          "プライバシー：利用状況の送信は初期状態でオフ。更新確認は毎日行われます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは2026年12月25日に読んだ公式サイト、ドキュメント、ポリシーに基づきます。PromptQuorumはインストール、実行、計測をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CoWork OSをインストールする前に",
        "content": "**ダウンロードの前に、どの方法で入れるかを決めてください。**",
        "items": [
          "トップページはMacのDMGに追加手順があると触れるだけで、理由はドキュメントにあります。[macOSの手順](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md)ではビルドはアドホック署名で公証なし、[Windowsの手順](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md)ではインストーラーは未署名とされています。",
          "プロジェクトは公開チェックサムを照合し警告を避けるターミナル版を勧めています。Webから取得したスクリプトを実行するため、気になる場合は先に中身を確認してください。",
          "対応環境：Intel MacとLinux向けのデスクトップ版は公開されておらず、npmパッケージかヘッドレスサーバーを使います。",
          "ローカル利用は選択式です。初期設定にはクラウドの経路もあります。入力を端末内に留めたい場合は[ローカルのプロバイダー](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md)を選びます。",
          "代替：[OpenWork](/ja/power-local-llm/openwork-review)、[Eigent](/ja/power-local-llm/eigent-review)、[Goose](/ja/power-local-llm/goose-review)。"
        ]
      },
      "overview": {
        "id": "what-is-cowork-os",
        "title": "CoWork OSとは",
        "content": [
          "**CoWork OSは依頼を、端末上の完成したファイルや操作に変えます。** モデルと作業フォルダーを選ぶと、読み取り、コマンド、編集がタイムラインに表示されます。",
          "プロジェクトは文書、表計算、画面に見えるブラウザー、メール受信箱、定期実行ボット、TelegramやSlackなどの連絡手段を挙げています。「Cowork」はAnthropicの製品名で、本プロジェクトは独立しており無関係だと述べています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**CoWork OSは公式サイトまたはGitHubのリリースから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "macOS",
            "内容": "ターミナル版インストーラーか.dmg、Apple Silicon、macOS 13以降"
          },
          {
            "項目": "Windows",
            "内容": "PowerShell版インストーラーか.exe、Windows 10/11"
          },
          {
            "項目": "Linux",
            "内容": "npmパッケージかヘッドレスサーバー。デスクトップ版なし"
          },
          {
            "項目": "公式サイト",
            "内容": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS)、MIT"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        "note": "2026年12月23日のリリース0.5.66。npm版にはNode.js 24が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はプロジェクトの掲載内容で、当サイトでは試していません。**"
        ],
        "items": [
          "**ファイルと文書：**表、スライド、Webページ、PDFがチャット横で開き編集できます。",
          "**承認：**アクセスプロファイルで、確認を待つ操作が決まります。",
          "**記憶：**ローカルフォルダー内のMarkdownメモとして閲覧、編集、削除できます。",
          "**定期ボット：**TelegramやSlack、Discordなどに報告します。",
          "**取り込み：**Hermes Agent、OpenClaw、Claude Code、Cursorの設定を移せます。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件と制限",
        "content": [
          "**必要なハードウェアは、選ぶローカルモデルで変わります。**"
        ],
        "items": [
          "確認したページにローカルモデル用の最小RAMの記載はありません。",
          "CoWorkは既定でOllamaに32,768トークンのコンテキストを要求するため、短いチャットより多くのメモリを使います。",
          "公式のOllamaガイドは、小型モデルはツールを多く使う作業が苦手だとしています。",
          "アプリとモデルの取得には通信が必要で、Web検索やクラウドサービスは利用時にも必要です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーガイド](https://coworkosapp.com/guides/ai-agent-privacy/)によると、ファイル、タスク、履歴、記憶は端末に保存されます。** クラウドモデルでは入力と文脈が選んだ事業者に送られ、ローカルモデルではモデル事業者に送られません。",
          "アプリは毎日更新を確認し、バージョン、OS、アーキテクチャ、利用面を送ります。任意の利用集計CoWork Pulseは同意するまでオフです。接続したサービスやツールは、タスクが送る内容を受け取ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクト側の説明です。PromptQuorumは通信内容の調査もサンドボックスの監査もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[OpenWork](/ja/power-local-llm/openwork-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料 / レビュー参照",
            "主な違い": "自分のキーやローカルサーバーを使うデスクトップエージェント"
          },
          {
            "アプリ": "[Eigent](/ja/power-local-llm/eigent-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料 / レビュー参照",
            "主な違い": "複数エージェントを協調させるデスクトップアプリ"
          },
          {
            "アプリ": "[Goose](/ja/power-local-llm/goose-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "開発者向けのデスクトップ・CLIエージェント"
          }
        ],
        "note": "各アプリの最新ライセンスと条件を確認してください。CoWork OSとの比較試験はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "オフラインで使えますか。",
            "a": "プロジェクトによると、アプリとモデルを入れればOllamaでオフライン実行できます。Web検索や接続サービスには通信が必要です。"
          },
          {
            "q": "費用はかかりますか。",
            "a": "アプリは無料です。クラウド事業者は利用分を請求するか、対象プランを求める場合があります。"
          },
          {
            "q": "他のエージェントから移行できますか。",
            "a": "Hermes AgentとOpenClawからの取り込みが案内されており、書き込み前にコピー内容が表示されます。"
          },
          {
            "q": "Linuxのデスクトップ版はありますか。",
            "a": "確認したリリースにはありません。Linuxではコマンドラインかサーバーを使い、デスクトップ版は未解決のIssueで要望されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "CoWork OSは、手順の可視化、承認プロファイル、ローカルモデル対応を無料でまとめています。難点は配布方法で、公証と署名がないため、チェックサムとソースコードを信頼するかは利用者の判断になります。それを理解してローカルで使いたい人に向きます。管理された端末ではインストーラーが拒否されることがあります。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[CoWork OS公式サイト](https://coworkosapp.com/)（2026年12月25日確認）。",
          "[READMEとリリース0.5.66](https://github.com/CoWork-OS/CoWork-OS)（2026年12月25日確認）。",
          "[macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md)と[Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md)のインストール手順（2026年12月25日確認）。",
          "[プライバシーポリシー](https://coworkosapp.com/privacy-policy/)（2026年9月6日付）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenWorkレビュー](/ja/power-local-llm/openwork-review) — デスクトップエージェント。",
          "[Eigentレビュー](/ja/power-local-llm/eigent-review) — マルチエージェントアプリ。",
          "[Gooseレビュー](/ja/power-local-llm/goose-review) — オープンソースのエージェント。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの総覧。"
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
    "title": "CoWork OS Review：安装包未公证未签名",
    "seoTitle": "CoWork OS Review：安装包未公证未签名",
    "intro": "CoWork OS 是面向 macOS 和 Windows 的免费桌面 AI 智能体，采用 MIT 许可，可用本地模型或云端服务处理文件、文档、浏览器和定时任务。[项目官网](https://coworkosapp.com/)主打审批机制；本评测同时关注它的发布方式。最新版本为 2026年12月23日发布的 0.5.66，主分支在 2026年12月25日仍有提交。PromptQuorum 阅读了官网、文档和政策，但没有安装或测试 CoWork OS。",
    "metaDescription": "CoWork OS 评测：免费的 MIT 桌面 AI 智能体，支持 Ollama 与云端模型。梳理未签名安装包、审批规则、数据流向，以及本地运行需要什么。",
    "twitterDescription": "CoWork OS 是可用 Ollama 的免费桌面 AI 智能体，但安装包未经公证，也没有代码签名。",
    "audience": "适合想找带审批功能的桌面 AI 智能体、并关心其发布方式和数据去向的 Mac 与 Windows 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CoWork OS 评测",
    "targetKeywords": [
      "cowork os 评测",
      "cowork os",
      "cowork os 下载",
      "cowork os ollama",
      "claude cowork 开源替代",
      "cowork os 安全吗",
      "本地 AI 智能体"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**CoWork OS 是可以通过 Ollama 运行本地模型的免费桌面智能体。** **其发布版本未经 Apple 公证，也没有 Windows 代码签名，下载的安装包会触发系统警告。**",
    "quickAnswerTop": {
      "zh": {
        "question": "下载 CoWork OS 安全吗？",
        "answer": "我们没有做过审计。项目方说明安装包未公证、未签名，并提供了校验方法和终端安装方式。",
        "bullets": [
          "免费，MIT 许可；模型服务商可能按用量收费。",
          "提供 Apple Silicon（macOS 13 及以上）和 Windows 10/11 应用。",
          "本地模型支持 Ollama、MLX、LM Studio 或 llama.cpp。",
          "0.5.66 版本发布于 2026年12月23日。"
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
        "label": "安装 CoWork OS 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "CoWork OS 是什么？",
        "anchor": "what-is-cowork-os"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中记载的功能",
        "anchor": "key-features"
      },
      {
        "label": "运行要求与限制",
        "anchor": "requirements"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CoWork OS 是一款桌面应用，AI 模型在其中规划任务、使用你的文件和工具，并在对外操作前征求同意。"
          },
          {
            "type": "plain-terms",
            "text": "你描述想要的结果，例如根据一个发票文件夹生成表格，然后看着智能体一步步完成。"
          }
        ],
        "items": [
          "维护状态：有 0.5.66 版本和 2026年12月25日的提交，不适用停更警告。",
          "模型：本地服务器或你自己的云端账户，首次设置两者都提供。",
          "控制：README 称默认的“Ask for approval”配置会在发送、联网、使用凭据或访问工作区外文件前暂停。",
          "隐私：使用数据上报默认关闭；每天会检查一次更新。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据 2026年12月25日阅读的官网、文档和政策。PromptQuorum 没有安装、运行或实测 CoWork OS。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 CoWork OS 之前",
        "content": "**下载之前，先决定用哪种方式安装。**",
        "items": [
          "官网首页只提到 Mac 的 DMG 需要额外一步，原因写在文档里：[macOS 安装说明](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md)称版本仅做了临时签名、未公证；[Windows 安装说明](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md)称安装包没有代码签名。",
          "项目方推荐终端安装脚本，它会核对公开的校验值并避开警告。该方式会执行从网上下载的脚本，介意的话请先阅读。",
          "平台：未发布 Intel Mac 和 Linux 桌面版，这些系统使用 npm 包或无界面服务器版。",
          "本地运行需要自己选择：设置里也有云端选项。如果提示内容不能离开本机，请选[本地提供方](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md)。",
          "替代品：[OpenWork](/zh/power-local-llm/openwork-review)、[Eigent](/zh/power-local-llm/eigent-review) 或 [Goose](/zh/power-local-llm/goose-review)。"
        ]
      },
      "overview": {
        "id": "what-is-cowork-os",
        "title": "CoWork OS 是什么？",
        "content": [
          "**CoWork OS 把一个请求变成你电脑上完成好的文件或操作。** 选择模型和工作文件夹后，时间线会显示每次读取、命令和修改。",
          "项目列出了文档、表格、可见浏览器、邮件收件箱、定时机器人，以及 Telegram、Slack 等渠道。“Cowork”是 Anthropic 的产品名称，项目声明自己独立开发、与其无关联。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**CoWork OS 可从官网或 GitHub 发布页免费下载。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "macOS",
            "说明": "终端安装脚本或 .dmg，Apple Silicon，macOS 13 及以上"
          },
          {
            "项目": "Windows",
            "说明": "PowerShell 安装脚本或 .exe，Windows 10/11"
          },
          {
            "项目": "Linux",
            "说明": "npm 包或无界面服务器版，没有桌面版"
          },
          {
            "项目": "官网",
            "说明": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "项目": "源代码",
            "说明": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS)，MIT"
          },
          {
            "项目": "隐私政策",
            "说明": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        "note": "0.5.66 版本发布于 2026年12月23日。npm 方式需要 Node.js 24。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中记载的功能",
        "content": [
          "**以下功能来自项目页面，本站没有测试。**"
        ],
        "items": [
          "**文件与文档：**表格、演示文稿、网页和 PDF 在对话旁打开并可编辑。",
          "**审批：**访问配置决定哪些操作需要等你确认。",
          "**记忆：**以本地文件夹中的 Markdown 笔记保存，可读、可改、可删。",
          "**定时机器人：**可向 Telegram、Slack、Discord 等渠道汇报。",
          "**导入：**支持从 Hermes Agent、OpenClaw、Claude Code 和 Cursor 迁移。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求与限制",
        "content": [
          "**需要什么硬件取决于你选的本地模型。**"
        ],
        "items": [
          "所读页面没有给出本地模型的最低内存要求。",
          "CoWork 默认向 Ollama 请求 32,768 token 的上下文，比短对话占用更多内存。",
          "项目的 Ollama 指南称小模型处理大量调用工具的任务较吃力。",
          "下载应用和模型需要联网；网页搜索和云端服务在使用时也需要。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**根据[隐私指南](https://coworkosapp.com/guides/ai-agent-privacy/)，文件、任务、历史和记忆保存在你的电脑上。** 使用云端模型时，提示和上下文会发给所选服务商；使用本地模型时不会发给任何模型服务商。",
          "应用每天检查更新，会发送版本、平台、架构和使用入口。可选的用量统计 CoWork Pulse 未经同意保持关闭。已连接的服务和工具会收到任务发给它们的内容。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方的声明。PromptQuorum 没有分析其网络流量，也没有审计沙箱。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[OpenWork](/zh/power-local-llm/openwork-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可": "免费 / 见评测",
            "主要区别": "使用自有密钥或本地服务器的桌面智能体"
          },
          {
            "应用": "[Eigent](/zh/power-local-llm/eigent-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可": "免费 / 见评测",
            "主要区别": "多智能体协作的桌面应用"
          },
          {
            "应用": "[Goose](/zh/power-local-llm/goose-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可": "免费 / Apache 2.0",
            "主要区别": "面向开发者的桌面与命令行智能体"
          }
        ],
        "note": "请核对各应用当前的许可和条款；它们没有与 CoWork OS 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "CoWork OS 能离线使用吗？",
            "a": "项目称装好应用和模型后，用 Ollama 可离线执行任务。网页搜索和已连接服务仍需联网。"
          },
          {
            "q": "需要付费吗？",
            "a": "应用免费。云端服务商按其用量收费，或要求符合条件的订阅。"
          },
          {
            "q": "能迁移其他智能体的配置吗？",
            "a": "文档介绍了从 Hermes Agent 和 OpenClaw 导入，写入前会先显示将复制的内容。"
          },
          {
            "q": "有 Linux 桌面版吗？",
            "a": "所读版本中没有。Linux 上可用命令行或服务器版，桌面版在一个未关闭的 issue 中被请求。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "CoWork OS 在一个免费应用里提供了可见的执行步骤、审批配置和本地模型支持。代价在发布方式：没有 Apple 公证和 Windows 签名，是否信任项目的校验值和源码要由你判断。适合能接受这一点、希望模型留在本地的用户；受管控的电脑可能拒绝安装。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[CoWork OS 官网](https://coworkosapp.com/)，2026年12月25日查阅。",
          "[README 与 0.5.66 版本](https://github.com/CoWork-OS/CoWork-OS)，2026年12月25日查阅。",
          "[macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) 与 [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) 安装说明，2026年12月25日查阅。",
          "[隐私政策](https://coworkosapp.com/privacy-policy/)，日期为 2026年9月6日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[OpenWork 评测](/zh/power-local-llm/openwork-review) — 桌面智能体。",
          "[Eigent 评测](/zh/power-local-llm/eigent-review) — 多智能体桌面应用。",
          "[Goose 评测](/zh/power-local-llm/goose-review) — 开源智能体。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具总览。"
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
    "title": "مراجعة CoWork OS: نسخ بلا توثيق Apple ولا توقيع رقمي",
    "seoTitle": "مراجعة CoWork OS: نسخ بلا توثيق Apple ولا توقيع رقمي",
    "intro": "‏CoWork OS وكيل ذكاء اصطناعي مكتبي مجاني برخصة MIT لنظامي macOS وWindows، يعمل على الملفات والمستندات والمتصفح والمهام المجدولة بنموذج محلي أو بمزوّد سحابي. يركّز [موقع المشروع](https://coworkosapp.com/) على الموافقات، وتتناول هذه المراجعة أيضاً طريقة التوزيع. أحدث إصدار هو 0.5.66 بتاريخ 23 ديسمبر 2026، وفي الفرع الرئيسي تغييرات بتاريخ 25 ديسمبر 2026. قرأت PromptQuorum الموقع والوثائق والسياسة، لكنها لم تثبّت CoWork OS ولم تختبره.",
    "metaDescription": "مراجعة CoWork OS: وكيل ذكاء اصطناعي مكتبي مجاني برخصة MIT يعمل مع Ollama والسحابة. مثبّتات غير موقّعة وقواعد الموافقة وتدفق البيانات ومتطلباته.",
    "twitterDescription": "‏CoWork OS وكيل مكتبي مجاني يعمل أيضاً مع Ollama، لكن مثبّتاته غير موثّقة من Apple ولا موقّعة.",
    "audience": "لمستخدمي Mac وWindows الذين يريدون وكيلاً مكتبياً بموافقات ويحتاجون إلى معرفة طريقة توزيعه وما يغادر الحاسوب.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة CoWork OS",
    "targetKeywords": [
      "مراجعة cowork os",
      "cowork os",
      "تنزيل cowork os",
      "cowork os ollama",
      "بديل claude cowork مفتوح المصدر",
      "هل cowork os آمن",
      "وكيل ذكاء اصطناعي محلي"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**‏CoWork OS وكيل مكتبي مجاني يمكنه تشغيل نماذج محلية عبر Ollama.** **إصداراته غير موثّقة من Apple وغير موقّعة لنظام Windows، لذلك يظهر تحذير من النظام عند تشغيل المثبّت المنزَّل.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تنزيل CoWork OS آمن؟",
        "answer": "لم ندقّقه أمنياً. يذكر المشروع أن نسخه غير موثّقة ولا موقّعة، ويشرح كيفية التحقق من البصمة ويوفّر مثبّتاً عبر الطرفية.",
        "bullets": [
          "مجاني برخصة MIT، وقد يتقاضى مزوّدو النماذج مقابل الاستخدام.",
          "تطبيقان لأجهزة Apple Silicon (‏macOS 13 أو أحدث) وWindows 10/11.",
          "نماذج محلية عبر Ollama أو MLX أو LM Studio أو llama.cpp.",
          "الإصدار 0.5.66 بتاريخ 23 ديسمبر 2026."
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
        "label": "قبل تثبيت CoWork OS",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو CoWork OS؟",
        "anchor": "what-is-cowork-os"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "المتطلبات والقيود",
        "anchor": "requirements"
      },
      {
        "label": "تدفق البيانات والخصوصية",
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
            "text": "‏CoWork OS تطبيق مكتبي يخطط فيه نموذج ذكاء اصطناعي للمهمة ويستخدم ملفاتك وأدواتك ويستأذن قبل الأفعال الخارجية."
          },
          {
            "type": "plain-terms",
            "text": "تصف النتيجة المطلوبة، مثل جدول من مجلد فواتير، وتتابع الوكيل وهو ينجزها خطوة خطوة."
          }
        ],
        "items": [
          "الصيانة: الإصدار 0.5.66 وتغييرات بتاريخ 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "النماذج: خوادم محلية أو حساباتك السحابية، ويعرض الإعداد الأول الخيارين.",
          "التحكم: بحسب README يتوقف الوضع الافتراضي «Ask for approval» قبل الإرسال أو استخدام الشبكة أو بيانات الدخول أو الملفات خارج مساحة العمل.",
          "الخصوصية: تقارير الاستخدام معطلة افتراضياً، ويجري فحص يومي للتحديثات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المراجعة إلى الموقع الرسمي والوثائق والسياسة كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت CoWork OS",
        "content": "**قرّر طريقة التثبيت قبل أن تنزّل أي شيء.**",
        "items": [
          "تذكر الصفحة الرئيسية خطوة إضافية لملف DMG فقط، والسبب في الوثائق: يذكر [دليل macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) أن النسخ موقّعة توقيعاً مؤقتاً وغير موثّقة، ويذكر [دليل Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) أن المثبّتات غير موقّعة.",
          "يوصي المشروع بمثبّت الطرفية الذي يتحقق من بصمة منشورة ويتجنب التحذير. وهو يشغّل نصاً منزّلاً من الويب، فاقرأه أولاً إن كان ذلك يهمك.",
          "المنصات: لا توجد نسخة مكتبية منشورة لأجهزة Mac بمعالج Intel ولا لنظام Linux، وتُستخدم فيها حزمة npm أو الخادم دون واجهة.",
          "العمل المحلي خيار وليس تلقائياً، فالإعداد يعرض مسارات سحابية أيضاً. اختر [مزوّداً محلياً](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) إن وجب أن تبقى التعليمات على جهازك.",
          "البدائل: [OpenWork](/ar/power-local-llm/openwork-review) أو [Eigent](/ar/power-local-llm/eigent-review) أو [Goose](/ar/power-local-llm/goose-review)."
        ]
      },
      "overview": {
        "id": "what-is-cowork-os",
        "title": "ما هو CoWork OS؟",
        "content": [
          "**يحوّل CoWork OS الطلب إلى ملف أو إجراء منجز على حاسوبك.** تختار النموذج ومجلد العمل، ويعرض الخط الزمني كل قراءة وأمر وتعديل.",
          "يذكر المشروع المستندات والجداول ومتصفحاً ظاهراً وصندوق بريد وبوتات مجدولة وقنوات مثل Telegram وSlack. و«Cowork» اسم منتج لشركة Anthropic، ويصرّح المشروع بأنه مستقل ولا صلة له بها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يمكن تنزيل CoWork OS مجاناً من الموقع أو من إصدارات GitHub.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "macOS",
            "التفاصيل": "مثبّت طرفية أو ملف .dmg لأجهزة Apple Silicon، ‏macOS 13 أو أحدث"
          },
          {
            "البند": "Windows",
            "التفاصيل": "مثبّت PowerShell أو ملف .exe، ‏Windows 10/11"
          },
          {
            "البند": "Linux",
            "التفاصيل": "حزمة npm أو خادم دون واجهة، ولا نسخة مكتبية"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "البند": "الشفرة المصدرية",
            "التفاصيل": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS)، ‏MIT"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        "note": "الإصدار 0.5.66 بتاريخ 23 ديسمبر 2026. طريقة npm تتطلب Node.js 24."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه الميزات مأخوذة من صفحات المشروع، ولم نختبر أياً منها.**"
        ],
        "items": [
          "**الملفات والمستندات:** تُفتح الجداول والعروض وصفحات الويب وملفات PDF بجانب المحادثة للتعديل.",
          "**الموافقات:** تحدد ملفات الصلاحيات الأفعال التي تنتظر إذنك.",
          "**الذاكرة:** ملاحظات markdown في مجلد محلي يمكنك قراءتها وتعديلها وحذفها.",
          "**بوتات مجدولة** ترسل تقاريرها إلى Telegram وSlack وDiscord وغيرها.",
          "**الاستيراد** من إعدادات Hermes Agent وOpenClaw وClaude Code وCursor."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والقيود",
        "content": [
          "**يعتمد العتاد المطلوب على النموذج المحلي الذي تختاره.**"
        ],
        "items": [
          "لا تذكر الصفحات المقروءة حداً أدنى للذاكرة للنماذج المحلية.",
          "يطلب CoWork من Ollama افتراضياً سياقاً من 32768 رمزاً، ما يستهلك ذاكرة أكبر من سياق محادثة قصير.",
          "يذكر دليل Ollama الخاص بالمشروع أن النماذج الصغيرة تتعثر أكثر في المهام كثيرة الأدوات.",
          "يحتاج تنزيل التطبيق والنماذج إلى اتصال، وكذلك البحث في الويب والخدمات السحابية أثناء العمل."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب [دليل الخصوصية](https://coworkosapp.com/guides/ai-agent-privacy/) تُحفظ الملفات والمهام والسجل والذاكرة على حاسوبك.** مع النموذج السحابي تُرسل التعليمات والسياق إلى المزوّد المختار، ومع النموذج المحلي لا تُرسل إلى أي مزوّد نماذج.",
          "يفحص التطبيق التحديثات يومياً ويرسل الإصدار والمنصة والمعمارية وواجهة الاستخدام. أما إحصاء الاستخدام الاختياري CoWork Pulse فمعطل ما لم توافق. وتتلقى الخدمات والأدوات المتصلة ما ترسله إليها المهمة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع. لم تفحص PromptQuorum حركة الشبكة ولم تدقّق بيئة العزل."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[OpenWork](/ar/power-local-llm/openwork-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / راجع المراجعة",
            "الفرق الأساسي": "وكيل مكتبي بمفاتيحك أو بخادم محلي"
          },
          {
            "التطبيق": "[Eigent](/ar/power-local-llm/eigent-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / راجع المراجعة",
            "الفرق الأساسي": "تطبيق مكتبي لعدة وكلاء متعاونين"
          },
          {
            "التطبيق": "[Goose](/ar/power-local-llm/goose-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "وكيل مكتبي وسطر أوامر للمطورين"
          }
        ],
        "note": "تحقق من ترخيص كل تطبيق وشروطه؛ لم نقارن أياً منها اختبارياً مع CoWork OS."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل CoWork OS دون اتصال؟",
            "a": "يقول المشروع إن المهام تعمل دون اتصال مع Ollama بعد تثبيت التطبيق والنماذج. البحث في الويب والخدمات المتصلة تحتاج إلى الإنترنت."
          },
          {
            "q": "هل له تكلفة؟",
            "a": "التطبيق مجاني. يحاسب المزوّدون السحابيون على استخدامهم أو يشترطون خطة مؤهلة."
          },
          {
            "q": "هل يمكنني نقل إعداد وكيل آخر؟",
            "a": "يوثّق المشروع الاستيراد من Hermes Agent وOpenClaw مع عرض ما سيُنسخ قبل الكتابة."
          },
          {
            "q": "هل توجد نسخة مكتبية لنظام Linux؟",
            "a": "ليست في الإصدارات المقروءة. يتوفر على Linux سطر الأوامر أو الخادم، والنسخة المكتبية مطلوبة في تذكرة مفتوحة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يجمع CoWork OS الكثير في تطبيق مجاني: خطوات ظاهرة وملفات صلاحيات ونماذج محلية. المقابل هو طريقة التوزيع: من دون توثيق Apple وتوقيع Windows يبقى عليك أن تقرر هل تثق ببصمة المشروع وشفرته. يناسب من يقبل ذلك ويريد إبقاء النماذج محلية، وقد ترفض الأجهزة المُدارة المثبّت."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع CoWork OS](https://coworkosapp.com/)، قُرئ في 25 ديسمبر 2026.",
          "[ملف README والإصدار 0.5.66](https://github.com/CoWork-OS/CoWork-OS)، قُرئا في 25 ديسمبر 2026.",
          "دليلا التثبيت لنظامي [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) و[Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md)، قُرئا في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://coworkosapp.com/privacy-policy/)، بتاريخ 6 سبتمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenWork](/ar/power-local-llm/openwork-review) — وكيل مكتبي.",
          "[مراجعة Eigent](/ar/power-local-llm/eigent-review) — تطبيق متعدد الوكلاء.",
          "[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل مفتوح المصدر.",
          "[دليل برامج النماذج المحلية](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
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
    "title": "CoWork OS Review: 공증·서명 없는 설치 파일",
    "seoTitle": "CoWork OS Review: 공증·서명 없는 설치 파일",
    "intro": "CoWork OS는 macOS와 Windows용 무료 MIT 라이선스 데스크톱 AI 에이전트로, 로컬 모델이나 클라우드 제공업체를 사용해 파일, 문서, 브라우저, 예약 작업을 처리합니다. [프로젝트 웹사이트](https://coworkosapp.com/)는 승인 기능을 앞세우지만, 이 리뷰는 배포 방식도 살펴봅니다. 최신 버전은 2026년 12월 23일의 0.5.66이며 기본 브랜치에는 2026년 12월 25일에도 커밋이 있었습니다. PromptQuorum은 웹사이트, 문서, 정책을 읽었지만 CoWork OS를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "CoWork OS 리뷰: Ollama와 클라우드 모델을 지원하는 무료 MIT 데스크톱 AI 에이전트. 서명 없는 설치 파일, 승인 규칙, 데이터 흐름, 로컬 실행 조건을 정리합니다.",
    "twitterDescription": "CoWork OS는 Ollama로도 쓸 수 있는 무료 데스크톱 AI 에이전트이지만, 배포 빌드에 공증과 코드 서명이 없습니다.",
    "audience": "승인 기능이 있는 데스크톱 AI 에이전트를 찾고 배포 방식과 기기 밖으로 나가는 데이터를 알고 싶은 Mac·Windows 사용자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "CoWork OS 리뷰",
    "targetKeywords": [
      "cowork os 리뷰",
      "cowork os",
      "cowork os 다운로드",
      "cowork os ollama",
      "claude cowork 오픈소스 대안",
      "cowork os 안전성",
      "로컬 AI 에이전트"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**CoWork OS는 Ollama를 통해 로컬 모델도 사용할 수 있는 무료 데스크톱 에이전트입니다.** **배포 빌드는 Apple 공증과 Windows 코드 서명이 없어, 내려받은 설치 파일에서 시스템 경고가 나타납니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "CoWork OS 다운로드는 안전합니까?",
        "answer": "저희는 감사하지 않았습니다. 프로젝트는 공증과 서명이 없다고 밝히고, 체크섬 확인 방법과 터미널 설치 프로그램을 안내합니다.",
        "bullets": [
          "무료이며 MIT 라이선스입니다. 모델 제공업체는 사용료를 받을 수 있습니다.",
          "Apple Silicon(macOS 13 이상)과 Windows 10/11용 앱이 있습니다.",
          "Ollama, MLX, LM Studio, llama.cpp의 로컬 모델을 지원합니다.",
          "2026년 12월 23일 배포된 0.5.66 버전입니다."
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
        "label": "CoWork OS 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "CoWork OS란?",
        "anchor": "what-is-cowork-os"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에 기재된 기능",
        "anchor": "key-features"
      },
      {
        "label": "요구 사항과 제한",
        "anchor": "requirements"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 앱과 대안",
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
            "text": "CoWork OS는 AI 모델이 작업을 계획하고 파일과 도구를 사용하며 외부로 나가는 동작 전에 확인을 구하는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "청구서 폴더로 표를 만드는 것처럼 원하는 결과를 설명하면, 에이전트가 단계별로 만드는 과정을 볼 수 있습니다."
          }
        ],
        "items": [
          "유지보수: 0.5.66 버전과 2026년 12월 25일 커밋이 있어 방치 경고 대상이 아닙니다.",
          "모델: 로컬 서버 또는 본인의 클라우드 계정이며 초기 설정에서 둘 다 제공합니다.",
          "통제: README에 따르면 기본 ‘Ask for approval’ 프로필은 전송, 네트워크 접속, 자격 증명, 작업 공간 밖 파일 앞에서 멈춥니다.",
          "개인정보: 사용 보고는 기본적으로 꺼져 있고 업데이트 확인은 매일 실행됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 공식 웹사이트, 문서, 정책을 바탕으로 합니다. PromptQuorum은 설치, 실행, 측정을 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CoWork OS 설치 전에",
        "content": "**내려받기 전에 설치 방식을 먼저 정하십시오.**",
        "items": [
          "홈페이지는 Mac DMG의 추가 단계만 언급하며 이유는 문서에 있습니다. [macOS 안내](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md)에 따르면 빌드는 임시 서명만 되어 있고 공증되지 않았으며, [Windows 안내](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md)에 따르면 설치 파일에 서명이 없습니다.",
          "프로젝트는 공개된 체크섬을 확인하고 경고를 피하는 터미널 설치 방식을 권장합니다. 웹에서 받은 스크립트를 실행하므로, 신경 쓰이면 먼저 읽어 보십시오.",
          "플랫폼: Intel Mac과 Linux용 데스크톱 빌드는 공개되지 않았고 npm 패키지나 헤드리스 서버를 사용합니다.",
          "로컬은 선택 사항입니다. 설정에는 클라우드 경로도 있습니다. 프롬프트가 기기에 남아야 하면 [로컬 제공자](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md)를 고르십시오.",
          "대안: [OpenWork](/ko/power-local-llm/openwork-review), [Eigent](/ko/power-local-llm/eigent-review), [Goose](/ko/power-local-llm/goose-review)."
        ]
      },
      "overview": {
        "id": "what-is-cowork-os",
        "title": "CoWork OS란?",
        "content": [
          "**CoWork OS는 요청을 컴퓨터 안의 완성된 파일이나 동작으로 바꿉니다.** 모델과 작업 폴더를 고르면 읽기, 명령, 편집이 타임라인에 표시됩니다.",
          "프로젝트는 문서, 스프레드시트, 화면에 보이는 브라우저, 메일함, 예약 봇, Telegram과 Slack 같은 채널을 소개합니다. “Cowork”는 Anthropic의 제품명이며, 프로젝트는 독립적이고 제휴 관계가 없다고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**CoWork OS는 웹사이트나 GitHub 릴리스에서 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "macOS",
            "내용": "터미널 설치 또는 .dmg, Apple Silicon, macOS 13 이상"
          },
          {
            "항목": "Windows",
            "내용": "PowerShell 설치 또는 .exe, Windows 10/11"
          },
          {
            "항목": "Linux",
            "내용": "npm 패키지 또는 헤드리스 서버, 데스크톱 빌드 없음"
          },
          {
            "항목": "웹사이트",
            "내용": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        "note": "2026년 12월 23일의 0.5.66 버전입니다. npm 방식은 Node.js 24가 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 기재된 기능",
        "content": [
          "**다음 기능은 프로젝트 페이지의 설명이며 여기서 시험하지 않았습니다.**"
        ],
        "items": [
          "**파일과 문서:** 표, 발표 자료, 웹 페이지, PDF가 채팅 옆에서 열려 편집할 수 있습니다.",
          "**승인:** 접근 프로필이 확인을 기다리는 동작을 정합니다.",
          "**메모리:** 로컬 폴더의 마크다운 메모로 읽고 고치고 지울 수 있습니다.",
          "**예약 봇:** Telegram, Slack, Discord 등으로 보고합니다.",
          "**가져오기:** Hermes Agent, OpenClaw, Claude Code, Cursor 설정을 옮길 수 있습니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항과 제한",
        "content": [
          "**필요한 하드웨어는 선택한 로컬 모델에 따라 달라집니다.**"
        ],
        "items": [
          "읽은 페이지에는 로컬 모델용 최소 RAM 수치가 없습니다.",
          "CoWork는 기본적으로 Ollama에 32,768토큰 컨텍스트를 요청하므로 짧은 채팅보다 메모리를 더 씁니다.",
          "프로젝트의 Ollama 안내는 작은 모델이 도구를 많이 쓰는 작업에 약하다고 설명합니다.",
          "앱과 모델을 내려받으려면 연결이 필요하며, 웹 검색과 클라우드 서비스는 사용 중에도 필요합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 안내](https://coworkosapp.com/guides/ai-agent-privacy/)에 따르면 파일, 작업, 기록, 메모리는 컴퓨터에 저장됩니다.** 클라우드 모델을 쓰면 프롬프트와 맥락이 선택한 제공업체로 전송되고, 로컬 모델을 쓰면 모델 제공업체로 전송되지 않습니다.",
          "앱은 매일 업데이트를 확인하며 버전, 플랫폼, 아키텍처, 사용 방식을 보냅니다. 선택형 사용량 집계인 CoWork Pulse는 동의 전까지 꺼져 있습니다. 연결한 서비스와 도구는 작업이 보내는 내용을 받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명입니다. PromptQuorum은 네트워크 트래픽을 분석하거나 샌드박스를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[OpenWork](/ko/power-local-llm/openwork-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / 리뷰 참조",
            "주요 차이": "본인 키나 로컬 서버를 쓰는 데스크톱 에이전트"
          },
          {
            "앱": "[Eigent](/ko/power-local-llm/eigent-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / 리뷰 참조",
            "주요 차이": "여러 에이전트가 협력하는 데스크톱 앱"
          },
          {
            "앱": "[Goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "개발자용 데스크톱·명령줄 에이전트"
          }
        ],
        "note": "각 앱의 라이선스와 약관을 확인하십시오. CoWork OS와 비교 시험한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "오프라인에서 작동합니까?",
            "a": "프로젝트에 따르면 앱과 모델을 설치한 뒤에는 Ollama로 오프라인 작업이 가능합니다. 웹 검색과 연결 서비스는 인터넷이 필요합니다."
          },
          {
            "q": "비용이 듭니까?",
            "a": "앱은 무료입니다. 클라우드 제공업체는 사용료를 청구하거나 해당 요금제를 요구합니다."
          },
          {
            "q": "다른 에이전트 설정을 가져올 수 있습니까?",
            "a": "Hermes Agent와 OpenClaw에서 가져오는 기능이 문서화되어 있으며, 쓰기 전에 복사할 내용을 보여 줍니다."
          },
          {
            "q": "Linux 데스크톱 앱이 있습니까?",
            "a": "읽은 릴리스에는 없습니다. Linux에서는 명령줄이나 서버를 사용하며, 데스크톱 빌드는 열린 이슈에서 요청되고 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "CoWork OS는 보이는 작업 단계, 승인 프로필, 로컬 모델 지원을 무료 앱 하나에 담았습니다. 대가는 배포 방식입니다. Apple 공증과 Windows 서명이 없으므로 프로젝트의 체크섬과 소스를 신뢰할지는 직접 판단해야 합니다. 이를 감수하고 로컬로 쓰려는 사용자에게 맞으며, 관리되는 컴퓨터에서는 설치가 거부될 수 있습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[CoWork OS 웹사이트](https://coworkosapp.com/), 2026년 12월 25일 확인.",
          "[README와 0.5.66 릴리스](https://github.com/CoWork-OS/CoWork-OS), 2026년 12월 25일 확인.",
          "[macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) 및 [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) 설치 안내, 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://coworkosapp.com/privacy-policy/), 2026년 9월 6일자."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[OpenWork 리뷰](/ko/power-local-llm/openwork-review) — 데스크톱 에이전트.",
          "[Eigent 리뷰](/ko/power-local-llm/eigent-review) — 멀티 에이전트 데스크톱 앱.",
          "[Goose 리뷰](/ko/power-local-llm/goose-review) — 오픈소스 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
