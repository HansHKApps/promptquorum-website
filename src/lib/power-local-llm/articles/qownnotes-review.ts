// QOwnNotes Review: free plain-text Markdown notepad with opt-in AI help and a built-in MCP server
// Slug: qownnotes-review
// Facts read 2026-12-22 from qownnotes.org (home, installation, AI support page, FAQ "Why metrics?"), github.com/pbek/QOwnNotes (README, PRIVACY.md, release v26.12.10, commits, GitHub API). Website has no privacy or imprint page (404); PRIVACY.md covers the GitHub repository only. Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-21, release v26.12.10 on 2026-12-17). HQ flag unset (no country on any policy page; individual maintainer).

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
    heroImage: "/images/qownnotes-review-hero-en.webp",
    title: "QOwnNotes Review: Free Markdown Notepad with Opt-In AI and a Built-In MCP Server",
    seoTitle: "QOwnNotes Review: Free Markdown Notes, Opt-In AI, MCP",
    intro: "QOwnNotes is a free, open-source notepad that stores notes as plain-text Markdown files on your computer and syncs through Nextcloud, ownCloud or other file-sync tools. It has opt-in AI help and a built-in MCP server for external AI agents. This review covers setup, the AI options, privacy and limits.",
    metaDescription: "QOwnNotes is a free GPL-2.0 Markdown notepad for Windows, macOS and Linux with plain-text files, Nextcloud sync, opt-in AI and a built-in MCP server.",
    twitterDescription: "QOwnNotes review: free open-source Markdown notes stored as plain files, with opt-in AI help (cloud built in, Ollama and llama.cpp through scripts) and an MCP server.",
    audience: "People who keep notes as Markdown files, want sync through Nextcloud or another tool, and want to know what its AI help and MCP server send where and how to keep notes on their own machine.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "qownnotes review",
    targetKeywords: [
      "qownnotes review",
      "qownnotes ai",
      "qownnotes ollama",
      "qownnotes mcp server",
      "markdown notes nextcloud open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**QOwnNotes is a free, open-source (GPL-2.0) notepad that keeps your notes as plain-text Markdown files on your computer, with optional Nextcloud or ownCloud sync.** Its AI help is opt-in: OpenRouter, Groq and OpenAI are built in, while Ollama and llama.cpp backends come as scripts, and a built-in MCP server lets external AI agents search your notes. The project documentation says note text sent to AI goes to the chosen provider.",
    quickAnswerTop: {
      en: {
        question: "Does QOwnNotes keep notes local and can it use local AI?",
        answer: "Notes are plain Markdown files on your computer. AI is opt-in: the built-in providers are cloud services, and the documentation says note text submitted to AI is sent to OpenRouter and the selected model provider. Ollama and llama.cpp are available through scripts, so local models are possible but not built in.",
        bullets: [
          "GPL-2.0, free; installers for Windows, macOS and Linux.",
          "AI: OpenRouter, Groq and OpenAI built in; Ollama and llama.cpp through scripts; MCP server with search and fetch tools.",
          "Latest release: 27.1.0, published on 1 January 2027."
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
        label: "Get QOwnNotes",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-qownnotes"
      },
      {
        label: "Set It Up",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "AI options",
        anchor: "ai-and-limits"
      },
      {
        label: "How to Use It",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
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
            text: "QOwnNotes is a free, open-source Markdown notepad that stores notes as plain-text files on your computer, with opt-in AI help and a built-in MCP server."
          },
          {
            type: "plain-terms",
            text: "You write notes in a desktop app and they stay as ordinary Markdown files in a folder. If you switch AI on, selected text can be sent to a model, either a cloud provider or one you connect yourself."
          }
        ],
        items: [
          "Licence: GPL-2.0; the website calls it free and open source.",
          "Notes are plain-text Markdown files; Nextcloud and ownCloud integration is built in, and the README names Syncthing and Dropbox as other sync options.",
          "AI is opt-in; OpenRouter, Groq and OpenAI are built in, and the documentation says note text submitted to AI is sent to the model provider.",
          "Ollama and llama.cpp backends are scripts from the script repository; a built-in MCP server offers search_notes and fetch_note to external agents.",
          "The project FAQ says anonymised usage metrics are on by default and can be switched off; the website has no privacy page and PRIVACY.md covers the GitHub repository only."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not tested QOwnNotes hands-on; this review is based on published sources."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get QOwnNotes",
        content: [
          "**Download QOwnNotes from the installation page or GitHub Releases for Windows, macOS or Linux.** The release lists a Windows MSI and zip, macOS disk images, a Linux AppImage and snap, and a source archive; the installation page also lists distribution packages and Flatpak."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[qownnotes.org](https://www.qownnotes.org)"
          },
          {
            Item: "Desktop download",
            Link: "[Desktop download](https://www.qownnotes.org/installation/)"
          },
          {
            Item: "Documentation",
            Link: "[Documentation](https://www.qownnotes.org/editor/ai.html)"
          },
          {
            Item: "Source code",
            Link: "[Source code](https://github.com/pbek/QOwnNotes)"
          },
          {
            Item: "Releases",
            Link: "[Releases](https://github.com/pbek/QOwnNotes/releases)"
          }
        ],
        note: "The installation page says the project is developed by mostly one person in spare time. QOwnNotes also has a separate Android app, which this review does not cover."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "QOwnNotes"
        ],
        rows: [
          {
            Attribute: "Version",
            QOwnNotes: "27.1.0"
          },
          {
            Attribute: "Released",
            QOwnNotes: "1 January 2027"
          },
          {
            Attribute: "Last updated",
            QOwnNotes: "Release 27.1.0 on 1 January 2027"
          },
          {
            Attribute: "Licence",
            QOwnNotes: "GPL-2.0"
          },
          {
            Attribute: "Platform",
            QOwnNotes: "Windows, macOS, Linux"
          },
          {
            Attribute: "Price",
            QOwnNotes: "Free (donations accepted)"
          },
          {
            Attribute: "Maker",
            QOwnNotes: "Patrizio Bekerle (named on the website)"
          }
        ]
      },
      whatIs: {
        id: "what-is-qownnotes",
        title: "What QOwnNotes Does",
        content: [
          "**QOwnNotes is a Markdown notepad and to-do manager that works on plain files.** The website says all notes are stored as plain-text Markdown files on your computer, with no vendor lock-in, and that it can sync through Nextcloud, ownCloud or other file-sync tools.",
          "It is scriptable: the script repository offers scripts such as AI Autocompletion and AI Text Tool, which use the selected AI model to complete or process the current text selection, for example to summarise, translate or fix grammar.",
          "You turn AI on from a toolbar or the Edit menu and enter an API key in the AI settings. The documentation says API keys are stored encrypted."
        ]
      },
      setup: {
        id: "setup",
        title: "Set It Up",
        content: [
          "**Turn AI on in this order.** AI is off until you enable it."
        ],
        numberedItems: [
          "Open the AI settings and add an OpenRouter, Groq or OpenAI API key; keys are stored encrypted.",
          "For OpenRouter, use the connection test.",
          "In the AI toolbar or the Edit menu, pick the backend and model and turn AI on.",
          "For local models, install the Ollama or llama.cpp script from the script repository."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        items: [
          "macOS: the universal disk image needs macOS 13 (Ventura) or later; a Qt5 legacy image is also offered.",
          "Windows: an MSI installs for your user account without administrator rights; a ZIP runs without installation.",
          "Linux: AppImage, snap, Flatpak and distribution packages; AppImages need kernel FUSE support.",
          "The sources publish no minimum RAM or GPU. Local models run in Ollama or llama.cpp, so their size sets that need."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI Backends and MCP Server",
        content: [
          "**AI is off until you enable it, and the built-in providers are cloud services.** Local models are reached through scripts rather than a built-in option."
        ],
        columns: [
          "Option",
          "What the project says"
        ],
        rows: [
          {
            Option: "OpenRouter",
            "What the project says": "Built in; default model routes only to free models"
          },
          {
            Option: "Groq and OpenAI",
            "What the project says": "Built in; API key entered in AI settings"
          },
          {
            Option: "Ollama and llama.cpp",
            "What the project says": "Backend scripts in the script repository"
          },
          {
            Option: "Custom backends",
            "What the project says": "script.aiComplete(prompt) scripting command"
          },
          {
            Option: "MCP server",
            "What the project says": "HTTP with SSE, default port 22226, Bearer token"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "How to Use It",
        items: [
          "Select a paragraph and run AI Text Tool to summarise, translate or fix grammar.",
          "Run AI Autocompletion to continue the selected text.",
          "Connect an agent to the MCP server (default port 22226, Bearer token) so it can search and fetch notes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "macOS says the developer cannot be verified: right-click the app and choose Open, or use Open Anyway in the security settings.",
          "The Windows ZIP is unpacked into a folder you cannot write to: the built-in updater then fails.",
          "The Qt5 macOS image cannot use the internal updater; download new versions by hand."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**QOwnNotes says note text sent to AI goes to the provider, and its project FAQ says usage metrics are on by default.** The website has no privacy or imprint page."
        ],
        items: [
          "The AI documentation says note text submitted to AI is sent to OpenRouter and the selected model provider, and advises reviewing their privacy policies before sending sensitive notes.",
          "The MCP server is optional, uses a Bearer token and exposes search_notes and fetch_note; whoever holds the token and can reach the port can read notes through it.",
          "The FAQ says anonymised metrics go to a self-hosted Matomo server, are on by default, and can be turned off in the welcome dialog or the settings; it says no note text or note names are collected.",
          "PRIVACY.md covers the GitHub repository only, and no company or address is given.",
          "No semantic search over notes or chat with notes is described in the AI documentation."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "QOwnNotes vs. Alternatives",
        content: [
          "These note tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "QOwnNotes",
            "Pick it when": "You want Markdown notes as plain files with Nextcloud sync and optional AI",
            Price: "Free; GPL-2.0"
          },
          {
            Tool: "[Trilium Notes](/power-local-llm/trilium-notes-review)",
            "Pick it when": "You want a hierarchical note-taking app with scripting and a self-hosted option",
            Price: "Free; AGPL-3.0"
          },
          {
            Tool: "[Logseq](/power-local-llm/logseq-review)",
            "Pick it when": "You want an outliner with block references",
            Price: "Free app; paid sync; AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is QOwnNotes free?",
            a: "Yes. The website calls it free and open source, the code is GPL-2.0, and the project accepts donations."
          },
          {
            q: "Can QOwnNotes use local AI models?",
            a: "According to its documentation, Ollama and llama.cpp backends are available as scripts from the script repository, in addition to the built-in OpenRouter, Groq and OpenAI providers."
          },
          {
            q: "What does the MCP server do?",
            a: "It lets external AI agents connect over HTTP with SSE and a Bearer token to search notes and fetch a note by name or ID. The default port is 22226."
          },
          {
            q: "Does QOwnNotes collect usage data?",
            a: "The project FAQ says anonymised metrics, such as operating system and version, are sent to a self-hosted Matomo server by default, with no note text or note names, and that they can be turned off."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "QOwnNotes suits people who want Markdown notes as plain files on their own computer with Nextcloud or other file sync, and who want to choose whether and where AI is used.",
          "The reservations: the built-in AI providers are cloud services, local models need scripts, metrics are on by default, there is no privacy page for the app, and development relies mostly on one person."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Project website](https://www.qownnotes.org) — concept and features.",
          "[Installation page](https://www.qownnotes.org/installation/) — platforms and packages.",
          "[AI support documentation](https://www.qownnotes.org/editor/ai.html) — providers, scripts and MCP server.",
          "[GitHub repository](https://github.com/pbek/QOwnNotes) — README and licence.",
          "[PRIVACY.md](https://github.com/pbek/QOwnNotes/blob/main/PRIVACY.md) — repository privacy policy.",
          "[Releases](https://github.com/pbek/QOwnNotes/releases) — version 27.1.0 and its assets."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Obsidian and Logseq AI Plugins](/power-local-llm/obsidian-logseq-ai-plugins) — AI in plain-file note tools.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "plain Markdown files with opt-in AI and a built-in MCP server",
      fact: "QOwnNotes keeps notes as plain-text Markdown files and has a built-in MCP server that lets external AI agents search and fetch notes.",
      sourceUrl: "https://www.qownnotes.org/editor/ai.html",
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
    heroImage: "/images/qownnotes-review-hero-de.webp",
    title: "QOwnNotes Rezension: Kostenloser Markdown-Notizblock mit optionaler KI und eingebautem MCP-Server",
    seoTitle: "QOwnNotes Rezension: Markdown-Notizen, KI optional",
    intro: "QOwnNotes ist ein kostenloser, quelloffener Notizblock, der Notizen als Markdown-Textdateien auf Ihrem Computer speichert und über Nextcloud, ownCloud oder andere Sync-Tools abgleicht. Er bietet optionale KI-Hilfe und einen eingebauten MCP-Server für externe KI-Agenten. Die Rezension behandelt Einrichtung, KI-Optionen, Datenschutz und Grenzen.",
    metaDescription: "QOwnNotes: kostenloser Markdown-Notizblock (GPL-2.0) für Windows, macOS und Linux mit Textdateien, Nextcloud-Sync, optionaler KI und MCP-Server.",
    twitterDescription: "QOwnNotes Rezension: kostenlose quelloffene Markdown-Notizen als einfache Dateien, mit optionaler KI-Hilfe (Cloud eingebaut, Ollama und llama.cpp per Skript) und MCP-Server.",
    audience: "Menschen, die Notizen als Markdown-Dateien führen, per Nextcloud oder anderem Tool synchronisieren wollen und wissen müssen, was KI-Hilfe und MCP-Server wohin senden und wie Notizen auf dem eigenen Rechner bleiben.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "qownnotes review",
    targetKeywords: [
      "qownnotes test",
      "qownnotes ki",
      "qownnotes ollama",
      "qownnotes mcp server",
      "markdown notizen nextcloud open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**QOwnNotes ist ein kostenloser, quelloffener (GPL-2.0) Notizblock, der Ihre Notizen als Markdown-Textdateien auf Ihrem Computer hält, optional mit Nextcloud- oder ownCloud-Sync.** Die KI-Hilfe ist optional: OpenRouter, Groq und OpenAI sind eingebaut, Ollama- und llama.cpp-Backends gibt es als Skripte, und ein eingebauter MCP-Server lässt externe KI-Agenten Ihre Notizen durchsuchen. Laut Projektdokumentation geht an die KI gesendeter Notiztext an den gewählten Anbieter.",
    quickAnswerTop: {
      de: {
        question: "Bleiben Notizen in QOwnNotes lokal, und geht lokale KI?",
        answer: "Notizen sind einfache Markdown-Dateien auf Ihrem Computer. KI ist optional: Die eingebauten Anbieter sind Cloud-Dienste, und laut Dokumentation geht an die KI gesendeter Notiztext an OpenRouter und den gewählten Modellanbieter. Ollama und llama.cpp gibt es per Skript, lokale Modelle sind also möglich, aber nicht eingebaut.",
        bullets: [
          "GPL-2.0, kostenlos; Installer für Windows, macOS und Linux.",
          "KI: OpenRouter, Groq und OpenAI eingebaut; Ollama und llama.cpp per Skript; MCP-Server mit Such- und Abruf-Werkzeugen.",
          "Neuestes Release: 27.1.0 vom 1. Januar 2027."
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
        label: "QOwnNotes holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-qownnotes"
      },
      {
        label: "Einrichtung",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware"
      },
      {
        label: "KI-Optionen",
        anchor: "ai-and-limits"
      },
      {
        label: "So nutzen Sie es",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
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
            text: "QOwnNotes ist ein kostenloser, quelloffener Markdown-Notizblock, der Notizen als Textdateien auf Ihrem Computer speichert, mit optionaler KI-Hilfe und eingebautem MCP-Server."
          },
          {
            type: "plain-terms",
            text: "Sie schreiben Notizen in einer Desktop-App, und sie bleiben gewöhnliche Markdown-Dateien in einem Ordner. Schalten Sie KI ein, kann markierter Text an ein Modell gehen, entweder an einen Cloud-Anbieter oder an eines, das Sie selbst anbinden."
          }
        ],
        items: [
          "Lizenz: GPL-2.0; die Website nennt die App kostenlos und quelloffen.",
          "Notizen sind Markdown-Textdateien; Nextcloud- und ownCloud-Anbindung ist eingebaut, und das README nennt Syncthing und Dropbox als weitere Sync-Wege.",
          "KI ist optional; OpenRouter, Groq und OpenAI sind eingebaut, und laut Dokumentation geht an die KI gesendeter Notiztext an den Modellanbieter.",
          "Ollama- und llama.cpp-Backends sind Skripte aus dem Skript-Repository; ein eingebauter MCP-Server bietet externen Agenten search_notes und fetch_note.",
          "Laut Projekt-FAQ sind anonymisierte Nutzungsmetriken standardmäßig an und abschaltbar; die Website hat keine Datenschutzseite, und PRIVACY.md betrifft nur das GitHub-Repository."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat QOwnNotes nicht selbst getestet; diese Rezension beruht auf veröffentlichten Quellen."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "QOwnNotes bekommen",
        content: [
          "**Laden Sie QOwnNotes von der Installationsseite oder von GitHub Releases für Windows, macOS oder Linux herunter.** Das Release listet eine Windows-MSI und ein Zip, macOS-Disk-Images, ein Linux-AppImage und -Snap sowie ein Quellarchiv; die Installationsseite nennt außerdem Distributionspakete und Flatpak."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[qownnotes.org](https://www.qownnotes.org)"
          },
          {
            Angebot: "Desktop-Download",
            Link: "[Desktop-Download](https://www.qownnotes.org/installation/)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Dokumentation](https://www.qownnotes.org/editor/ai.html)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Quellcode](https://github.com/pbek/QOwnNotes)"
          },
          {
            Angebot: "Releases",
            Link: "[Releases](https://github.com/pbek/QOwnNotes/releases)"
          }
        ],
        note: "Laut Installationsseite wird das Projekt hauptsächlich von einer Person in der Freizeit entwickelt. QOwnNotes hat außerdem eine eigene Android-App, die diese Rezension nicht behandelt."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "QOwnNotes"
        ],
        rows: [
          {
            Merkmal: "Version",
            QOwnNotes: "27.1.0"
          },
          {
            Merkmal: "Veröffentlicht",
            QOwnNotes: "1. Januar 2027"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            QOwnNotes: "Release 27.1.0 am 1. Januar 2027"
          },
          {
            Merkmal: "Lizenz",
            QOwnNotes: "GPL-2.0"
          },
          {
            Merkmal: "Plattform",
            QOwnNotes: "Windows, macOS, Linux"
          },
          {
            Merkmal: "Preis",
            QOwnNotes: "Kostenlos (Spenden möglich)"
          },
          {
            Merkmal: "Entwickler",
            QOwnNotes: "Patrizio Bekerle (auf der Website genannt)"
          }
        ]
      },
      whatIs: {
        id: "what-is-qownnotes",
        title: "Was QOwnNotes kann",
        content: [
          "**QOwnNotes ist ein Markdown-Notizblock mit To-do-Verwaltung, der mit einfachen Dateien arbeitet.** Laut Website werden alle Notizen als Markdown-Textdateien auf Ihrem Computer gespeichert, ohne Vendor-Lock-in, und lassen sich über Nextcloud, ownCloud oder andere Sync-Tools abgleichen.",
          "Die App ist skriptbar: Das Skript-Repository bietet etwa AI Autocompletion und AI Text Tool, die das gewählte KI-Modell nutzen, um die aktuelle Textauswahl zu ergänzen oder zu bearbeiten, zum Beispiel zusammenzufassen, zu übersetzen oder Grammatik zu korrigieren.",
          "KI schalten Sie über eine Symbolleiste oder das Menü Bearbeiten ein und tragen in den KI-Einstellungen einen API-Schlüssel ein. Laut Dokumentation werden API-Schlüssel verschlüsselt gespeichert."
        ]
      },
      setup: {
        id: "setup",
        title: "Einrichtung",
        content: [
          "**So schalten Sie die KI ein.** Sie ist aus, bis Sie sie aktivieren."
        ],
        numberedItems: [
          "KI-Einstellungen öffnen und einen API-Schlüssel für OpenRouter, Groq oder OpenAI eintragen; Schlüssel werden verschlüsselt gespeichert.",
          "Bei OpenRouter den Verbindungstest nutzen.",
          "In der KI-Symbolleiste oder im Menü „Bearbeiten“ Backend und Modell wählen und die KI einschalten.",
          "Für lokale Modelle das Ollama- oder llama.cpp-Skript aus dem Skript-Repository installieren."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        items: [
          "macOS: Das Universal-Image braucht macOS 13 (Ventura) oder neuer; ein Qt5-Image für ältere Systeme gibt es ebenfalls.",
          "Windows: Die MSI installiert ohne Administratorrechte für Ihr Benutzerkonto; die ZIP läuft ohne Installation.",
          "Linux: AppImage, Snap, Flatpak und Distributionspakete; AppImages brauchen FUSE-Unterstützung im Kernel.",
          "Die Quellen nennen kein Minimum an RAM oder GPU. Lokale Modelle laufen in Ollama oder llama.cpp, ihre Größe bestimmt den Bedarf."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "KI-Backends und MCP-Server",
        content: [
          "**KI ist aus, bis Sie sie einschalten, und die eingebauten Anbieter sind Cloud-Dienste.** Lokale Modelle erreichen Sie über Skripte statt über eine eingebaute Option."
        ],
        columns: [
          "Option",
          "Laut Projekt"
        ],
        rows: [
          {
            Option: "OpenRouter",
            "Laut Projekt": "Eingebaut; das Standardmodell nutzt nur kostenlose Modelle"
          },
          {
            Option: "Groq und OpenAI",
            "Laut Projekt": "Eingebaut; API-Schlüssel in den KI-Einstellungen"
          },
          {
            Option: "Ollama und llama.cpp",
            "Laut Projekt": "Backend-Skripte im Skript-Repository"
          },
          {
            Option: "Eigene Backends",
            "Laut Projekt": "Skriptbefehl script.aiComplete(prompt)"
          },
          {
            Option: "MCP-Server",
            "Laut Projekt": "HTTP mit SSE, Standardport 22226, Bearer-Token"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "So nutzen Sie es",
        items: [
          "Absatz markieren und „AI Text Tool“ ausführen: zusammenfassen, übersetzen oder Grammatik korrigieren.",
          "„AI Autocompletion“ setzt den markierten Text fort.",
          "Agenten mit dem MCP-Server verbinden (Standardport 22226, Bearer-Token), damit er Notizen suchen und abrufen kann."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "macOS meldet, der Entwickler könne nicht verifiziert werden: App per Rechtsklick öffnen oder in den Sicherheitseinstellungen „Dennoch öffnen“ wählen.",
          "Die Windows-ZIP liegt in einem Ordner ohne Schreibrechte: Dann scheitert der eingebaute Updater.",
          "Das Qt5-Image für macOS hat keinen internen Updater; neue Versionen laden Sie selbst."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**QOwnNotes sagt, dass an die KI gesendeter Notiztext an den Anbieter geht, und laut Projekt-FAQ sind Nutzungsmetriken standardmäßig an.** Die Website hat weder Datenschutz- noch Impressumsseite."
        ],
        items: [
          "Die KI-Dokumentation sagt, dass an die KI gesendeter Notiztext an OpenRouter und den gewählten Modellanbieter geht, und rät, deren Datenschutzrichtlinien vor dem Senden sensibler Notizen zu prüfen.",
          "Der MCP-Server ist optional, nutzt ein Bearer-Token und bietet search_notes und fetch_note; wer das Token besitzt und den Port erreichen kann, kann darüber Notizen lesen.",
          "Laut FAQ gehen anonymisierte Metriken an einen selbst gehosteten Matomo-Server, sind standardmäßig an und lassen sich im Willkommensdialog oder in den Einstellungen abschalten; Notiztext und Notiznamen würden nicht erfasst.",
          "PRIVACY.md betrifft nur das GitHub-Repository, und es werden weder Firma noch Adresse genannt.",
          "Eine semantische Suche über Notizen oder ein Chat mit Notizen wird in der KI-Dokumentation nicht beschrieben."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "QOwnNotes im Vergleich",
        content: [
          "Diese Notiz-Tools stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "QOwnNotes",
            "Wählen, wenn": "Sie Markdown-Notizen als einfache Dateien mit Nextcloud-Sync und optionaler KI wollen",
            Preis: "Kostenlos; GPL-2.0"
          },
          {
            Tool: "[Trilium Notes](/de/power-local-llm/trilium-notes-review)",
            "Wählen, wenn": "Sie eine hierarchische Notiz-App mit Skripten und Selbst-Hosting-Option wollen",
            Preis: "Kostenlos; AGPL-3.0"
          },
          {
            Tool: "[Logseq](/de/power-local-llm/logseq-review)",
            "Wählen, wenn": "Sie einen Outliner mit Blockreferenzen wollen",
            Preis: "App kostenlos; Sync kostenpflichtig; AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist QOwnNotes kostenlos?",
            a: "Ja. Die Website nennt es kostenlos und quelloffen, der Code steht unter GPL-2.0, und das Projekt nimmt Spenden an."
          },
          {
            q: "Kann QOwnNotes lokale KI-Modelle nutzen?",
            a: "Laut Dokumentation gibt es Ollama- und llama.cpp-Backends als Skripte im Skript-Repository, zusätzlich zu den eingebauten Anbietern OpenRouter, Groq und OpenAI."
          },
          {
            q: "Was macht der MCP-Server?",
            a: "Er lässt externe KI-Agenten sich über HTTP mit SSE und Bearer-Token verbinden, um Notizen zu durchsuchen und eine Notiz per Name oder ID abzurufen. Standardport ist 22226."
          },
          {
            q: "Erfasst QOwnNotes Nutzungsdaten?",
            a: "Laut Projekt-FAQ gehen anonymisierte Metriken wie Betriebssystem und Version standardmäßig an einen selbst gehosteten Matomo-Server, ohne Notiztext und Notiznamen, und lassen sich abschalten."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "QOwnNotes eignet sich für Menschen, die Markdown-Notizen als einfache Dateien auf dem eigenen Computer mit Nextcloud oder anderem Dateisync wollen und selbst entscheiden möchten, ob und wo KI zum Einsatz kommt.",
          "Die Vorbehalte: Die eingebauten KI-Anbieter sind Cloud-Dienste, lokale Modelle brauchen Skripte, Metriken sind standardmäßig an, es gibt keine Datenschutzseite für die App, und die Entwicklung hängt hauptsächlich an einer Person."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Projektwebsite](https://www.qownnotes.org) — Konzept und Funktionen.",
          "[Installationsseite](https://www.qownnotes.org/installation/) — Plattformen und Pakete.",
          "[KI-Dokumentation](https://www.qownnotes.org/editor/ai.html) — Anbieter, Skripte und MCP-Server.",
          "[GitHub-Repository](https://github.com/pbek/QOwnNotes) — README und Lizenz.",
          "[PRIVACY.md](https://github.com/pbek/QOwnNotes/blob/main/PRIVACY.md) — Datenschutzrichtlinie des Repositorys.",
          "[Releases](https://github.com/pbek/QOwnNotes/releases) — Version 27.1.0 und ihre Dateien."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[KI-Plugins für Obsidian und Logseq](/de/power-local-llm/obsidian-logseq-ai-plugins) — KI in Notiz-Tools mit einfachen Dateien.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr lokale KI-Tools."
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
    heroImage: "/images/qownnotes-review-hero-es.webp",
    title: "Reseña de QOwnNotes: bloc de notas Markdown gratuito con IA opcional y servidor MCP integrado",
    seoTitle: "Reseña de QOwnNotes: notas Markdown gratis, IA opcional",
    intro: "QOwnNotes es un bloc de notas gratuito y de código abierto que guarda las notas como archivos Markdown de texto plano en tu ordenador y las sincroniza con Nextcloud, ownCloud u otras herramientas de sincronización. Ofrece ayuda de IA opcional y un servidor MCP integrado para agentes de IA externos. Esta reseña cubre instalación, opciones de IA, privacidad y límites.",
    metaDescription: "QOwnNotes: bloc de notas Markdown gratuito (GPL-2.0) para Windows, macOS y Linux, archivos de texto, Nextcloud, IA opcional y servidor MCP.",
    twitterDescription: "Reseña de QOwnNotes: notas Markdown gratuitas y de código abierto como archivos simples, con ayuda de IA opcional (nube integrada, Ollama y llama.cpp mediante scripts) y servidor MCP.",
    audience: "Personas que llevan sus notas como archivos Markdown, quieren sincronizar con Nextcloud u otra herramienta y necesitan saber qué envían y adónde la ayuda de IA y el servidor MCP, y cómo mantener las notas en su propio equipo.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "qownnotes review",
    targetKeywords: [
      "reseña qownnotes",
      "qownnotes ia",
      "qownnotes ollama",
      "qownnotes servidor mcp",
      "notas markdown nextcloud código abierto"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**QOwnNotes es un bloc de notas gratuito y de código abierto (GPL-2.0) que guarda tus notas como archivos Markdown de texto plano en tu ordenador, con sincronización opcional con Nextcloud u ownCloud.** Su ayuda de IA es opcional: OpenRouter, Groq y OpenAI vienen integrados, los backends de Ollama y llama.cpp llegan como scripts y un servidor MCP integrado permite que agentes de IA externos busquen en tus notas. La documentación del proyecto dice que el texto enviado a la IA va al proveedor elegido.",
    quickAnswerTop: {
      es: {
        question: "¿QOwnNotes mantiene las notas en local y admite IA local?",
        answer: "Las notas son archivos Markdown simples en tu ordenador. La IA es opcional: los proveedores integrados son servicios en la nube y, según la documentación, el texto enviado a la IA va a OpenRouter y al proveedor del modelo elegido. Ollama y llama.cpp están disponibles mediante scripts, así que los modelos locales son posibles, pero no vienen integrados.",
        bullets: [
          "GPL-2.0, gratis; instaladores para Windows, macOS y Linux.",
          "IA: OpenRouter, Groq y OpenAI integrados; Ollama y llama.cpp mediante scripts; servidor MCP con herramientas de búsqueda y lectura.",
          "Última versión: 27.1.0, publicada el 1 de enero de 2027."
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
        label: "Obtener QOwnNotes",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-qownnotes"
      },
      {
        label: "Configuración",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Opciones de IA",
        anchor: "ai-and-limits"
      },
      {
        label: "Cómo se usa",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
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
            text: "QOwnNotes es un bloc de notas Markdown gratuito y de código abierto que guarda las notas como archivos de texto plano en tu ordenador, con ayuda de IA opcional y servidor MCP integrado."
          },
          {
            type: "plain-terms",
            text: "Escribes las notas en una app de escritorio y siguen siendo archivos Markdown normales en una carpeta. Si activas la IA, el texto seleccionado puede enviarse a un modelo, de un proveedor en la nube o de uno que conectes tú."
          }
        ],
        items: [
          "Licencia: GPL-2.0; el sitio web lo describe como gratuito y de código abierto.",
          "Las notas son archivos Markdown de texto plano; la integración con Nextcloud y ownCloud viene incluida, y el README cita Syncthing y Dropbox como otras vías de sincronización.",
          "La IA es opcional; OpenRouter, Groq y OpenAI vienen integrados y, según la documentación, el texto enviado a la IA va al proveedor del modelo.",
          "Los backends de Ollama y llama.cpp son scripts del repositorio de scripts; un servidor MCP integrado ofrece search_notes y fetch_note a agentes externos.",
          "La FAQ del proyecto dice que las métricas de uso anonimizadas están activadas por defecto y se pueden desactivar; el sitio no tiene página de privacidad y PRIVACY.md solo cubre el repositorio de GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado QOwnNotes en la práctica; esta reseña se basa en fuentes publicadas."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir QOwnNotes",
        content: [
          "**Descarga QOwnNotes desde la página de instalación o GitHub Releases para Windows, macOS o Linux.** La versión lista un MSI y un zip para Windows, imágenes de disco para macOS, un AppImage y un snap para Linux y un archivo de código fuente; la página de instalación también cita paquetes de distribuciones y Flatpak."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[qownnotes.org](https://www.qownnotes.org)"
          },
          {
            Elemento: "Descarga de escritorio",
            Enlace: "[Descarga de escritorio](https://www.qownnotes.org/installation/)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Documentación](https://www.qownnotes.org/editor/ai.html)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Código fuente](https://github.com/pbek/QOwnNotes)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Versiones](https://github.com/pbek/QOwnNotes/releases)"
          }
        ],
        note: "La página de instalación dice que el proyecto lo desarrolla sobre todo una persona en su tiempo libre. QOwnNotes tiene además una app de Android aparte, que esta reseña no cubre."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "QOwnNotes"
        ],
        rows: [
          {
            Atributo: "Versión",
            QOwnNotes: "27.1.0"
          },
          {
            Atributo: "Publicada",
            QOwnNotes: "1 de enero de 2027"
          },
          {
            Atributo: "Última actualización",
            QOwnNotes: "Versión 27.1.0 del 1 de enero de 2027"
          },
          {
            Atributo: "Licencia",
            QOwnNotes: "GPL-2.0"
          },
          {
            Atributo: "Plataforma",
            QOwnNotes: "Windows, macOS, Linux"
          },
          {
            Atributo: "Precio",
            QOwnNotes: "Gratis (se aceptan donaciones)"
          },
          {
            Atributo: "Autor",
            QOwnNotes: "Patrizio Bekerle (citado en el sitio web)"
          }
        ]
      },
      whatIs: {
        id: "what-is-qownnotes",
        title: "Qué hace QOwnNotes",
        content: [
          "**QOwnNotes es un bloc de notas Markdown y gestor de tareas que trabaja con archivos simples.** El sitio web dice que todas las notas se guardan como archivos Markdown de texto plano en tu ordenador, sin dependencia de un proveedor, y que se pueden sincronizar con Nextcloud, ownCloud u otras herramientas.",
          "Es programable con scripts: el repositorio de scripts ofrece, por ejemplo, AI Autocompletion y AI Text Tool, que usan el modelo de IA elegido para completar o procesar la selección de texto actual, por ejemplo para resumir, traducir o corregir la gramática.",
          "Activas la IA desde una barra de herramientas o el menú Editar e introduces una clave de API en los ajustes de IA. La documentación dice que las claves de API se guardan cifradas."
        ]
      },
      setup: {
        id: "setup",
        title: "Configuración",
        content: [
          "**Activa la IA en este orden.** Está desactivada hasta que la activas."
        ],
        numberedItems: [
          "Abre los ajustes de IA y añade una clave API de OpenRouter, Groq u OpenAI; las claves se guardan cifradas.",
          "Con OpenRouter, usa la prueba de conexión.",
          "En la barra de IA o en el menú Editar, elige el backend y el modelo y activa la IA.",
          "Para modelos locales, instala el script de Ollama o llama.cpp desde el repositorio de scripts."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "macOS: la imagen universal requiere macOS 13 (Ventura) o posterior; también hay una imagen Qt5 heredada.",
          "Windows: el MSI se instala para tu usuario sin permisos de administrador; el ZIP funciona sin instalar.",
          "Linux: AppImage, snap, Flatpak y paquetes de distribución; las AppImage necesitan FUSE en el kernel.",
          "Las fuentes no publican RAM ni GPU mínimas. Los modelos locales corren en Ollama o llama.cpp, así que su tamaño marca la necesidad."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "Backends de IA y servidor MCP",
        content: [
          "**La IA está desactivada hasta que la activas, y los proveedores integrados son servicios en la nube.** Los modelos locales se alcanzan con scripts, no con una opción integrada."
        ],
        columns: [
          "Opción",
          "Qué dice el proyecto"
        ],
        rows: [
          {
            "Opción": "OpenRouter",
            "Qué dice el proyecto": "Integrado; el modelo por defecto enruta solo a modelos gratuitos"
          },
          {
            "Opción": "Groq y OpenAI",
            "Qué dice el proyecto": "Integrados; clave de API en los ajustes de IA"
          },
          {
            "Opción": "Ollama y llama.cpp",
            "Qué dice el proyecto": "Scripts de backend en el repositorio de scripts"
          },
          {
            "Opción": "Backends propios",
            "Qué dice el proyecto": "Comando de script script.aiComplete(prompt)"
          },
          {
            "Opción": "Servidor MCP",
            "Qué dice el proyecto": "HTTP con SSE, puerto 22226 por defecto, token Bearer"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Cómo se usa",
        items: [
          "Selecciona un párrafo y ejecuta AI Text Tool para resumir, traducir o corregir.",
          "AI Autocompletion continúa el texto seleccionado.",
          "Conecta un agente al servidor MCP (puerto 22226 por defecto, token Bearer) para buscar y leer notas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "macOS dice que no puede verificar al desarrollador: clic derecho y Abrir, o «Abrir de todos modos» en los ajustes de seguridad.",
          "El ZIP de Windows está en una carpeta sin permiso de escritura: entonces falla el actualizador integrado.",
          "La imagen Qt5 para macOS no usa el actualizador interno; descarga las versiones nuevas a mano."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**QOwnNotes dice que el texto enviado a la IA va al proveedor, y su FAQ dice que las métricas de uso están activadas por defecto.** El sitio web no tiene página de privacidad ni de aviso legal."
        ],
        items: [
          "La documentación de IA dice que el texto enviado a la IA va a OpenRouter y al proveedor del modelo elegido, y aconseja revisar sus políticas de privacidad antes de enviar notas sensibles.",
          "El servidor MCP es opcional, usa un token Bearer y expone search_notes y fetch_note; quien tenga el token y pueda llegar al puerto puede leer notas a través de él.",
          "La FAQ dice que las métricas anonimizadas van a un servidor Matomo propio, están activadas por defecto y se pueden desactivar en el diálogo de bienvenida o en los ajustes; dice que no se recogen el texto ni los nombres de las notas.",
          "PRIVACY.md solo cubre el repositorio de GitHub y no se indica empresa ni dirección.",
          "La documentación de IA no describe búsqueda semántica sobre las notas ni chat con las notas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "QOwnNotes frente a alternativas",
        content: [
          "Estas herramientas de notas también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "QOwnNotes",
            "Elígela cuando": "Quieres notas Markdown como archivos simples con sincronización Nextcloud e IA opcional",
            Precio: "Gratis; GPL-2.0"
          },
          {
            Herramienta: "[Trilium Notes](/es/power-local-llm/trilium-notes-review)",
            "Elígela cuando": "Quieres una app de notas jerárquica con scripts y opción de autoalojamiento",
            Precio: "Gratis; AGPL-3.0"
          },
          {
            Herramienta: "[Logseq](/es/power-local-llm/logseq-review)",
            "Elígela cuando": "Quieres un outliner con referencias de bloque",
            Precio: "App gratis; sincronización de pago; AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿QOwnNotes es gratis?",
            a: "Sí. El sitio web lo describe como gratuito y de código abierto, el código es GPL-2.0 y el proyecto acepta donaciones."
          },
          {
            q: "¿QOwnNotes puede usar modelos de IA locales?",
            a: "Según su documentación, hay backends de Ollama y llama.cpp como scripts del repositorio de scripts, además de los proveedores integrados OpenRouter, Groq y OpenAI."
          },
          {
            q: "¿Qué hace el servidor MCP?",
            a: "Permite que agentes de IA externos se conecten por HTTP con SSE y token Bearer para buscar notas y obtener una nota por nombre o ID. El puerto por defecto es el 22226."
          },
          {
            q: "¿QOwnNotes recoge datos de uso?",
            a: "La FAQ del proyecto dice que las métricas anonimizadas, como el sistema operativo y la versión, se envían por defecto a un servidor Matomo propio, sin texto ni nombres de notas, y que se pueden desactivar."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "QOwnNotes encaja con quienes quieren notas Markdown como archivos simples en su propio ordenador con Nextcloud u otra sincronización de archivos y quieren decidir si se usa IA y dónde.",
          "Las reservas: los proveedores de IA integrados son servicios en la nube, los modelos locales requieren scripts, las métricas están activadas por defecto, no hay página de privacidad para la app y el desarrollo depende sobre todo de una persona."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio del proyecto](https://www.qownnotes.org) — concepto y funciones.",
          "[Página de instalación](https://www.qownnotes.org/installation/) — plataformas y paquetes.",
          "[Documentación de IA](https://www.qownnotes.org/editor/ai.html) — proveedores, scripts y servidor MCP.",
          "[Repositorio de GitHub](https://github.com/pbek/QOwnNotes) — README y licencia.",
          "[PRIVACY.md](https://github.com/pbek/QOwnNotes/blob/main/PRIVACY.md) — política de privacidad del repositorio.",
          "[Versiones](https://github.com/pbek/QOwnNotes/releases) — versión 27.1.0 y sus archivos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Plugins de IA para Obsidian y Logseq](/es/power-local-llm/obsidian-logseq-ai-plugins) — IA en herramientas de notas con archivos simples.",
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
    heroImage: "/images/qownnotes-review-hero-fr.webp",
    title: "Avis sur QOwnNotes : bloc-notes Markdown gratuit avec IA facultative et serveur MCP intégré",
    seoTitle: "Avis QOwnNotes : notes Markdown, IA en option",
    intro: "QOwnNotes est un bloc-notes gratuit et open source qui enregistre les notes en fichiers Markdown en texte brut sur votre ordinateur et les synchronise via Nextcloud, ownCloud ou d’autres outils de synchronisation. Il propose une aide IA facultative et un serveur MCP intégré pour des agents IA externes. Cet article couvre l’installation, les options d’IA, la confidentialité et les limites.",
    metaDescription: "QOwnNotes : bloc-notes Markdown gratuit (GPL-2.0) pour Windows, macOS et Linux, fichiers texte, synchro Nextcloud, IA en option et serveur MCP.",
    twitterDescription: "Avis sur QOwnNotes : notes Markdown gratuites et open source en fichiers simples, avec aide IA facultative (cloud intégré, Ollama et llama.cpp via scripts) et serveur MCP.",
    audience: "Personnes qui tiennent leurs notes en fichiers Markdown, veulent synchroniser via Nextcloud ou un autre outil et doivent savoir ce que l’aide IA et le serveur MCP envoient et où, et comment garder les notes sur leur propre machine.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "qownnotes review",
    targetKeywords: [
      "test qownnotes",
      "qownnotes ia",
      "qownnotes ollama",
      "qownnotes serveur mcp",
      "notes markdown nextcloud open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**QOwnNotes est un bloc-notes gratuit et open source (GPL-2.0) qui garde vos notes en fichiers Markdown en texte brut sur votre ordinateur, avec synchronisation facultative via Nextcloud ou ownCloud.** Son aide IA est facultative : OpenRouter, Groq et OpenAI sont intégrés, les backends Ollama et llama.cpp existent sous forme de scripts, et un serveur MCP intégré permet à des agents IA externes de chercher dans vos notes. La documentation du projet précise que le texte envoyé à l’IA part chez le fournisseur choisi.",
    quickAnswerTop: {
      fr: {
        question: "QOwnNotes garde-t-il les notes en local et gère-t-il l’IA locale ?",
        answer: "Les notes sont de simples fichiers Markdown sur votre ordinateur. L’IA est facultative : les fournisseurs intégrés sont des services cloud et, selon la documentation, le texte envoyé à l’IA part vers OpenRouter et le fournisseur du modèle choisi. Ollama et llama.cpp sont disponibles via des scripts : les modèles locaux sont donc possibles, mais pas intégrés.",
        bullets: [
          "GPL-2.0, gratuit ; installateurs pour Windows, macOS et Linux.",
          "IA : OpenRouter, Groq et OpenAI intégrés ; Ollama et llama.cpp via scripts ; serveur MCP avec outils de recherche et de lecture.",
          "Dernière version : 27.1.0, publiée le 1er janvier 2027."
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
        label: "Obtenir QOwnNotes",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait l’appli",
        anchor: "what-is-qownnotes"
      },
      {
        label: "Configuration",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware"
      },
      {
        label: "Options d’IA",
        anchor: "ai-and-limits"
      },
      {
        label: "Comment l’utiliser",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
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
            text: "QOwnNotes est un bloc-notes Markdown gratuit et open source qui enregistre les notes en fichiers texte sur votre ordinateur, avec aide IA facultative et serveur MCP intégré."
          },
          {
            type: "plain-terms",
            text: "Vous écrivez vos notes dans une appli de bureau et elles restent de simples fichiers Markdown dans un dossier. Si vous activez l’IA, le texte sélectionné peut être envoyé à un modèle, chez un fournisseur cloud ou chez un modèle que vous connectez vous-même."
          }
        ],
        items: [
          "Licence : GPL-2.0 ; le site le présente comme gratuit et open source.",
          "Les notes sont des fichiers Markdown en texte brut ; l’intégration Nextcloud et ownCloud est incluse, et le README cite Syncthing et Dropbox comme autres modes de synchronisation.",
          "L’IA est facultative ; OpenRouter, Groq et OpenAI sont intégrés et, selon la documentation, le texte envoyé à l’IA part chez le fournisseur du modèle.",
          "Les backends Ollama et llama.cpp sont des scripts du dépôt de scripts ; un serveur MCP intégré propose search_notes et fetch_note aux agents externes.",
          "La FAQ du projet indique que les métriques d’usage anonymisées sont activées par défaut et peuvent être désactivées ; le site n’a pas de page de confidentialité et PRIVACY.md ne couvre que le dépôt GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé QOwnNotes en pratique ; cet article repose sur des sources publiées."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir QOwnNotes",
        content: [
          "**Téléchargez QOwnNotes depuis la page d’installation ou GitHub Releases pour Windows, macOS ou Linux.** La version liste un MSI et un zip pour Windows, des images disque macOS, un AppImage et un snap pour Linux et une archive des sources ; la page d’installation cite aussi des paquets de distributions et Flatpak."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[qownnotes.org](https://www.qownnotes.org)"
          },
          {
            "Élément": "Téléchargement de bureau",
            Lien: "[Téléchargement de bureau](https://www.qownnotes.org/installation/)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Documentation](https://www.qownnotes.org/editor/ai.html)"
          },
          {
            "Élément": "Code source",
            Lien: "[Code source](https://github.com/pbek/QOwnNotes)"
          },
          {
            "Élément": "Versions",
            Lien: "[Versions](https://github.com/pbek/QOwnNotes/releases)"
          }
        ],
        note: "La page d’installation indique que le projet est développé surtout par une seule personne sur son temps libre. QOwnNotes a aussi une appli Android distincte, que cet article ne couvre pas."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "QOwnNotes"
        ],
        rows: [
          {
            "Critère": "Version",
            QOwnNotes: "27.1.0"
          },
          {
            "Critère": "Publiée le",
            QOwnNotes: "1er janvier 2027"
          },
          {
            "Critère": "Dernière mise à jour",
            QOwnNotes: "Version 27.1.0 du 1er janvier 2027"
          },
          {
            "Critère": "Licence",
            QOwnNotes: "GPL-2.0"
          },
          {
            "Critère": "Plateforme",
            QOwnNotes: "Windows, macOS, Linux"
          },
          {
            "Critère": "Prix",
            QOwnNotes: "Gratuit (dons acceptés)"
          },
          {
            "Critère": "Auteur",
            QOwnNotes: "Patrizio Bekerle (cité sur le site)"
          }
        ]
      },
      whatIs: {
        id: "what-is-qownnotes",
        title: "Ce que fait QOwnNotes",
        content: [
          "**QOwnNotes est un bloc-notes Markdown et gestionnaire de tâches qui travaille sur des fichiers simples.** Selon le site, toutes les notes sont enregistrées en fichiers Markdown en texte brut sur votre ordinateur, sans enfermement chez un éditeur, et peuvent être synchronisées via Nextcloud, ownCloud ou d’autres outils.",
          "Il est scriptable : le dépôt de scripts propose par exemple AI Autocompletion et AI Text Tool, qui utilisent le modèle d’IA choisi pour compléter ou traiter la sélection de texte courante, par exemple pour résumer, traduire ou corriger la grammaire.",
          "Vous activez l’IA depuis une barre d’outils ou le menu Édition et saisissez une clé d’API dans les réglages IA. La documentation précise que les clés d’API sont stockées chiffrées."
        ]
      },
      setup: {
        id: "setup",
        title: "Configuration",
        content: [
          "**Activez l’IA dans cet ordre.** Elle reste désactivée tant que vous ne l’activez pas."
        ],
        numberedItems: [
          "Ouvrez les réglages d’IA et ajoutez une clé API OpenRouter, Groq ou OpenAI ; les clés sont stockées chiffrées.",
          "Pour OpenRouter, lancez le test de connexion.",
          "Dans la barre d’outils IA ou le menu Édition, choisissez le backend et le modèle puis activez l’IA.",
          "Pour les modèles locaux, installez le script Ollama ou llama.cpp du dépôt de scripts."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle requise",
        items: [
          "macOS : l’image universelle demande macOS 13 (Ventura) ou plus récent ; une image Qt5 est aussi proposée.",
          "Windows : le MSI s’installe pour votre compte sans droits d’administrateur ; le ZIP fonctionne sans installation.",
          "Linux : AppImage, snap, Flatpak et paquets de distribution ; les AppImage ont besoin de FUSE dans le noyau.",
          "Les sources n’indiquent pas de minimum de RAM ni de GPU. Les modèles locaux tournent dans Ollama ou llama.cpp : leur taille fixe le besoin."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "Backends d’IA et serveur MCP",
        content: [
          "**L’IA est désactivée tant que vous ne l’activez pas, et les fournisseurs intégrés sont des services cloud.** Les modèles locaux s’atteignent par des scripts, pas par une option intégrée."
        ],
        columns: [
          "Option",
          "Selon le projet"
        ],
        rows: [
          {
            Option: "OpenRouter",
            "Selon le projet": "Intégré ; le modèle par défaut n’utilise que des modèles gratuits"
          },
          {
            Option: "Groq et OpenAI",
            "Selon le projet": "Intégrés ; clé d’API saisie dans les réglages IA"
          },
          {
            Option: "Ollama et llama.cpp",
            "Selon le projet": "Scripts de backend dans le dépôt de scripts"
          },
          {
            Option: "Backends personnalisés",
            "Selon le projet": "Commande de script script.aiComplete(prompt)"
          },
          {
            Option: "Serveur MCP",
            "Selon le projet": "HTTP avec SSE, port 22226 par défaut, jeton Bearer"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Comment l’utiliser",
        items: [
          "Sélectionnez un paragraphe et lancez AI Text Tool pour résumer, traduire ou corriger.",
          "AI Autocompletion prolonge le texte sélectionné.",
          "Connectez un agent au serveur MCP (port 22226 par défaut, jeton Bearer) pour chercher et lire des notes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "macOS indique que le développeur ne peut pas être vérifié : clic droit puis Ouvrir, ou « Ouvrir quand même » dans les réglages de sécurité.",
          "Le ZIP Windows est décompressé dans un dossier sans droit d’écriture : la mise à jour intégrée échoue alors.",
          "L’image Qt5 pour macOS ne dispose pas de la mise à jour intégrée ; téléchargez les nouvelles versions vous-même."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**QOwnNotes indique que le texte envoyé à l’IA part chez le fournisseur, et sa FAQ précise que les métriques d’usage sont activées par défaut.** Le site n’a ni page de confidentialité ni mentions légales."
        ],
        items: [
          "La documentation IA indique que le texte envoyé à l’IA part vers OpenRouter et le fournisseur du modèle choisi, et conseille de consulter leurs politiques de confidentialité avant d’envoyer des notes sensibles.",
          "Le serveur MCP est facultatif, utilise un jeton Bearer et expose search_notes et fetch_note ; quiconque possède le jeton et peut joindre le port peut lire des notes par ce biais.",
          "La FAQ indique que des métriques anonymisées partent vers un serveur Matomo auto-hébergé, sont activées par défaut et peuvent être désactivées dans la fenêtre d’accueil ou les réglages ; elle dit que ni le texte ni les noms des notes ne sont collectés.",
          "PRIVACY.md ne couvre que le dépôt GitHub, et ni société ni adresse ne sont indiquées.",
          "La documentation IA ne décrit ni recherche sémantique dans les notes ni discussion avec les notes."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "QOwnNotes face aux alternatives",
        content: [
          "Ces outils de notes figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "QOwnNotes",
            "À choisir si": "Vous voulez des notes Markdown en fichiers simples avec synchronisation Nextcloud et IA facultative",
            Prix: "Gratuit ; GPL-2.0"
          },
          {
            Outil: "[Trilium Notes](/fr/power-local-llm/trilium-notes-review)",
            "À choisir si": "Vous voulez une appli de notes hiérarchique avec scripts et option d’auto-hébergement",
            Prix: "Gratuit ; AGPL-3.0"
          },
          {
            Outil: "[Logseq](/fr/power-local-llm/logseq-review)",
            "À choisir si": "Vous voulez un outliner avec références de blocs",
            Prix: "Appli gratuite ; synchronisation payante ; AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "QOwnNotes est-il gratuit ?",
            a: "Oui. Le site le présente comme gratuit et open source, le code est sous GPL-2.0 et le projet accepte les dons."
          },
          {
            q: "QOwnNotes peut-il utiliser des modèles d’IA locaux ?",
            a: "Selon sa documentation, des backends Ollama et llama.cpp existent sous forme de scripts du dépôt de scripts, en plus des fournisseurs intégrés OpenRouter, Groq et OpenAI."
          },
          {
            q: "À quoi sert le serveur MCP ?",
            a: "Il permet à des agents IA externes de se connecter en HTTP avec SSE et jeton Bearer pour chercher dans les notes et récupérer une note par nom ou ID. Le port par défaut est 22226."
          },
          {
            q: "QOwnNotes collecte-t-il des données d’usage ?",
            a: "La FAQ du projet indique que des métriques anonymisées, comme le système d’exploitation et la version, sont envoyées par défaut à un serveur Matomo auto-hébergé, sans texte ni noms de notes, et qu’elles peuvent être désactivées."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "QOwnNotes convient aux personnes qui veulent des notes Markdown en fichiers simples sur leur propre ordinateur, avec Nextcloud ou une autre synchronisation de fichiers, et qui veulent choisir si et où l’IA est utilisée.",
          "Les réserves : les fournisseurs d’IA intégrés sont des services cloud, les modèles locaux demandent des scripts, les métriques sont activées par défaut, il n’y a pas de page de confidentialité pour l’appli et le développement repose surtout sur une personne."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site du projet](https://www.qownnotes.org) — concept et fonctionnalités.",
          "[Page d’installation](https://www.qownnotes.org/installation/) — plateformes et paquets.",
          "[Documentation IA](https://www.qownnotes.org/editor/ai.html) — fournisseurs, scripts et serveur MCP.",
          "[Dépôt GitHub](https://github.com/pbek/QOwnNotes) — README et licence.",
          "[PRIVACY.md](https://github.com/pbek/QOwnNotes/blob/main/PRIVACY.md) — politique de confidentialité du dépôt.",
          "[Versions](https://github.com/pbek/QOwnNotes/releases) — version 27.1.0 et ses fichiers."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Plugins d’IA pour Obsidian et Logseq](/fr/power-local-llm/obsidian-logseq-ai-plugins) — IA dans des outils de notes à fichiers simples.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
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
    heroImage: "/images/qownnotes-review-hero-ja.webp",
    title: "QOwnNotesレビュー：AIが任意で使える無料Markdownノートと内蔵MCPサーバー",
    seoTitle: "QOwnNotesレビュー：無料Markdownノート、AI任意",
    intro: "QOwnNotesは、ノートをプレーンテキストのMarkdownファイルとして自分のPCに保存し、Nextcloud、ownCloudなどのファイル同期ツールで同期する、無料のオープンソースのノートアプリです。任意で使えるAI支援と、外部のAIエージェント向けの内蔵MCPサーバーを備えます。このレビューでは、セットアップ、AIの選択肢、プライバシー、制約を確認します。",
    metaDescription: "QOwnNotesはWindows・macOS・Linux対応の無料Markdownノート（GPL-2.0）。テキストファイル、Nextcloud同期、任意のAI、内蔵MCPサーバー。",
    twitterDescription: "QOwnNotesのレビュー：ノートを単純なファイルで持つ無料オープンソースのMarkdownノート。任意のAI支援（クラウドは内蔵、Ollama・llama.cppはスクリプト）とMCPサーバー。",
    audience: "ノートをMarkdownファイルで管理し、Nextcloudなどで同期したい人で、AI支援とMCPサーバーが何をどこへ送るのか、ノートを自分のマシンに留める方法を知りたい人。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "qownnotes review",
    targetKeywords: [
      "qownnotes レビュー",
      "qownnotes AI",
      "qownnotes ollama",
      "qownnotes mcp サーバー",
      "markdown ノート nextcloud オープンソース"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**QOwnNotesは、ノートをプレーンテキストのMarkdownファイルとして自分のPCに保存し、NextcloudやownCloudとの同期も任意で使える、無料のオープンソース（GPL-2.0）ノートアプリです。** AI支援は任意で、OpenRouter、Groq、OpenAIが内蔵され、Ollamaとllama.cppのバックエンドはスクリプトで提供されます。内蔵MCPサーバーにより、外部のAIエージェントがノートを検索できます。プロジェクトのドキュメントによれば、AIに送ったノートのテキストは選んだプロバイダーに送信されます。",
    quickAnswerTop: {
      ja: {
        question: "QOwnNotesはノートをローカルに保ち、ローカルAIも使えますか？",
        answer: "ノートは自分のPC上の単純なMarkdownファイルです。AIは任意で、内蔵プロバイダーはクラウドサービスであり、ドキュメントによればAIに送ったノートのテキストはOpenRouterと選択したモデルプロバイダーに送信されます。Ollamaとllama.cppはスクリプトで使えるため、ローカルモデルは可能ですが内蔵ではありません。",
        bullets: [
          "GPL-2.0で無料。Windows、macOS、Linux用インストーラーあり。",
          "AI：OpenRouter、Groq、OpenAIは内蔵。Ollama・llama.cppはスクリプト。検索と取得のツールを持つMCPサーバー。",
          "最新リリース：2027年1月1日公開の27.1.0。"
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
        label: "QOwnNotesの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-qownnotes"
      },
      {
        label: "セットアップ",
        anchor: "setup"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "AIの選択肢",
        anchor: "ai-and-limits"
      },
      {
        label: "使い方",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制約",
        anchor: "privacy"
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
            text: "QOwnNotesは、ノートをテキストファイルとして自分のPCに保存し、任意のAI支援と内蔵MCPサーバーを備えた、無料のオープンソースMarkdownノートアプリです。"
          },
          {
            type: "plain-terms",
            text: "デスクトップアプリでノートを書くと、フォルダ内の普通のMarkdownファイルとして残ります。AIをオンにすると、選択したテキストをクラウドのプロバイダー、または自分でつないだモデルに送れます。"
          }
        ],
        items: [
          "ライセンスはGPL-2.0。Webサイトは無料のオープンソースとしています。",
          "ノートはプレーンテキストのMarkdownファイル。NextcloudとownCloudとの連携が内蔵され、READMEはSyncthingやDropboxも同期手段として挙げています。",
          "AIは任意で、OpenRouter、Groq、OpenAIが内蔵されています。ドキュメントによれば、AIに送ったノートのテキストはモデルプロバイダーに送信されます。",
          "Ollamaとllama.cppのバックエンドはスクリプトリポジトリのスクリプトで、内蔵MCPサーバーは外部エージェントにsearch_notesとfetch_noteを提供します。",
          "プロジェクトのFAQによれば、匿名化された利用状況の計測は初期状態でオンで、オフにできます。Webサイトにはプライバシーページがなく、PRIVACY.mdはGitHubリポジトリのみを対象としています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはQOwnNotesを実機で検証していません。このレビューは公開情報に基づいています。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "QOwnNotesを入手する",
        content: [
          "**QOwnNotesは、インストールページまたはGitHub ReleasesからWindows、macOS、Linux向けをダウンロードできます。** リリースには、WindowsのMSIとzip、macOSのディスクイメージ、LinuxのAppImageとsnap、ソースアーカイブが並び、インストールページにはディストリビューションのパッケージやFlatpakも載っています。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[qownnotes.org](https://www.qownnotes.org)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://www.qownnotes.org/installation/)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://www.qownnotes.org/editor/ai.html)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/pbek/QOwnNotes)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/pbek/QOwnNotes/releases)"
          }
        ],
        note: "インストールページによれば、プロジェクトは主に1人が余暇に開発しています。QOwnNotesには別のAndroidアプリもありますが、このレビューでは扱いません。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "QOwnNotes"
        ],
        rows: [
          {
            "項目": "バージョン",
            QOwnNotes: "27.1.0"
          },
          {
            "項目": "公開日",
            QOwnNotes: "2027年1月1日"
          },
          {
            "項目": "最終更新",
            QOwnNotes: "2027年1月1日にリリース27.1.0"
          },
          {
            "項目": "ライセンス",
            QOwnNotes: "GPL-2.0"
          },
          {
            "項目": "プラットフォーム",
            QOwnNotes: "Windows、macOS、Linux"
          },
          {
            "項目": "価格",
            QOwnNotes: "無料（寄付可）"
          },
          {
            "項目": "作者",
            QOwnNotes: "Patrizio Bekerle（Webサイトに記載）"
          }
        ]
      },
      whatIs: {
        id: "what-is-qownnotes",
        title: "QOwnNotesでできること",
        content: [
          "**QOwnNotesは、単純なファイルで動くMarkdownノートとToDo管理のアプリです。** Webサイトによれば、すべてのノートはベンダーロックインなしでプレーンテキストのMarkdownファイルとして自分のPCに保存され、Nextcloud、ownCloudなどで同期できます。",
          "スクリプトで拡張できます。スクリプトリポジトリには、AI AutocompletionやAI Text Toolなどがあり、選択したAIモデルで現在の選択テキストを補完したり、要約、翻訳、文法修正などの処理をしたりします。",
          "AIはツールバーまたは編集メニューからオンにし、AI設定でAPIキーを入力します。ドキュメントによれば、APIキーは暗号化して保存されます。"
        ]
      },
      setup: {
        id: "setup",
        title: "セットアップ",
        content: [
          "**次の順でAIを有効にします。** 有効にするまでAIはオフです。"
        ],
        numberedItems: [
          "AI設定を開き、OpenRouter、Groq、OpenAIのいずれかのAPIキーを追加します。キーは暗号化して保存されます。",
          "OpenRouterの場合は接続テストを実行します。",
          "AIツールバーか「編集」メニューでバックエンドとモデルを選び、AIをオンにします。",
          "ローカルモデルは、スクリプトリポジトリからOllamaかllama.cppのスクリプトをインストールします。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "必要なハードウェア",
        items: [
          "macOS：ユニバーサル版ディスクイメージはmacOS 13（Ventura）以降が必要です。旧Qt5版もあります。",
          "Windows：MSIは管理者権限なしでユーザーアカウントにインストールされます。ZIP版はインストール不要です。",
          "Linux：AppImage、snap、Flatpak、各ディストリビューションのパッケージ。AppImageにはカーネルのFUSEが必要です。",
          "RAMやGPUの最低要件は公開されていません。ローカルモデルはOllamaやllama.cppで動くため、必要量はモデルの大きさで決まります。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AIバックエンドとMCPサーバー",
        content: [
          "**AIは有効にするまでオフで、内蔵プロバイダーはクラウドサービスです。** ローカルモデルは内蔵オプションではなく、スクリプト経由で使います。"
        ],
        columns: [
          "選択肢",
          "プロジェクトの説明"
        ],
        rows: [
          {
            "選択肢": "OpenRouter",
            "プロジェクトの説明": "内蔵。既定モデルは無料モデルのみに振り分け"
          },
          {
            "選択肢": "GroqとOpenAI",
            "プロジェクトの説明": "内蔵。AI設定でAPIキーを入力"
          },
          {
            "選択肢": "Ollamaとllama.cpp",
            "プロジェクトの説明": "スクリプトリポジトリのバックエンドスクリプト"
          },
          {
            "選択肢": "独自のバックエンド",
            "プロジェクトの説明": "スクリプトコマンドscript.aiComplete(prompt)"
          },
          {
            "選択肢": "MCPサーバー",
            "プロジェクトの説明": "HTTPとSSE、既定ポート22226、Bearerトークン"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使い方",
        items: [
          "段落を選んでAI Text Toolを実行し、要約、翻訳、文法の修正を行います。",
          "AI Autocompletionは選択した文章の続きを書きます。",
          "エージェントをMCPサーバー（既定ポート22226、Bearerトークン）に接続すると、ノートの検索と取得ができます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "macOSで「開発元を検証できません」と出る：アプリを右クリックして「開く」を選ぶか、セキュリティ設定で「このまま開く」を使います。",
          "Windows版ZIPを書き込み権限のないフォルダーに展開すると、内蔵アップデーターが失敗します。",
          "macOSのQt5版は内蔵アップデーターが使えないため、新版は手動で入手します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**QOwnNotesは、AIに送ったノートのテキストはプロバイダーに送信されると説明しており、プロジェクトのFAQでは利用状況の計測が初期状態でオンだとされています。**Webサイトにはプライバシーページも運営者情報のページもありません。"
        ],
        items: [
          "AIのドキュメントによれば、AIに送ったノートのテキストはOpenRouterと選択したモデルプロバイダーに送信されます。機密性の高いノートを送る前に、各社のプライバシーポリシーを確認するよう勧めています。",
          "MCPサーバーは任意で、Bearerトークンを使い、search_notesとfetch_noteを公開します。トークンを持ちポートに到達できる人は、これを通じてノートを読めます。",
          "FAQによれば、匿名化された計測データは自前のMatomoサーバーに送られ、初期状態でオンで、ウェルカムダイアログまたは設定でオフにできます。ノートのテキストやノート名は収集されないとしています。",
          "PRIVACY.mdはGitHubリポジトリのみを対象とし、会社や住所の記載はありません。",
          "AIのドキュメントには、ノートに対するセマンティック検索やノートとのチャットは記載されていません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "QOwnNotesと他のツールの比較",
        content: [
          "ディレクトリには次のノートツールもあります。"
        ],
        columns: [
          "ツール",
          "こんなときに",
          "価格"
        ],
        rows: [
          {
            "ツール": "QOwnNotes",
            "こんなときに": "Nextcloud同期と任意のAIを備えた、単純なファイルのMarkdownノートがほしいとき",
            "価格": "無料、GPL-2.0"
          },
          {
            "ツール": "[Trilium Notes](/ja/power-local-llm/trilium-notes-review)",
            "こんなときに": "スクリプトとセルフホストの選択肢がある階層型ノートアプリがほしいとき",
            "価格": "無料、AGPL-3.0"
          },
          {
            "ツール": "[Logseq](/ja/power-local-llm/logseq-review)",
            "こんなときに": "ブロック参照を備えたアウトライナーがほしいとき",
            "価格": "アプリは無料、同期は有料、AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "QOwnNotesは無料ですか？",
            a: "はい。Webサイトは無料のオープンソースとしており、コードはGPL-2.0で、プロジェクトは寄付を受け付けています。"
          },
          {
            q: "QOwnNotesはローカルのAIモデルを使えますか？",
            a: "ドキュメントによれば、内蔵のOpenRouter、Groq、OpenAIに加えて、Ollamaとllama.cppのバックエンドをスクリプトリポジトリのスクリプトとして提供しています。"
          },
          {
            q: "MCPサーバーは何をしますか？",
            a: "外部のAIエージェントがHTTPとSSE、Bearerトークンで接続し、ノートの検索や、名前またはIDによるノートの取得ができます。既定ポートは22226です。"
          },
          {
            q: "QOwnNotesは利用データを収集しますか？",
            a: "プロジェクトのFAQによれば、OSやバージョンなどの匿名化された計測データが、初期状態で自前のMatomoサーバーに送られます。ノートのテキストやノート名は含まれず、オフにできます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "QOwnNotesは、Markdownノートを自分のPC上の単純なファイルとして持ち、Nextcloudなどのファイル同期を使い、AIを使うかどうか、どこで使うかを自分で選びたい人に向いています。",
          "留保点：内蔵のAIプロバイダーはクラウドサービスであること、ローカルモデルにはスクリプトが必要なこと、計測が初期状態でオンなこと、アプリにプライバシーページがないこと、開発が主に1人に依存していることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[プロジェクトのWebサイト](https://www.qownnotes.org) — コンセプトと機能。",
          "[インストールページ](https://www.qownnotes.org/installation/) — 対応環境とパッケージ。",
          "[AIのドキュメント](https://www.qownnotes.org/editor/ai.html) — プロバイダー、スクリプト、MCPサーバー。",
          "[GitHubリポジトリ](https://github.com/pbek/QOwnNotes) — READMEとライセンス。",
          "[PRIVACY.md](https://github.com/pbek/QOwnNotes/blob/main/PRIVACY.md) — リポジトリのプライバシーポリシー。",
          "[Releases](https://github.com/pbek/QOwnNotes/releases) — バージョン27.1.0とそのファイル。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ObsidianとLogseqのAIプラグイン](/ja/power-local-llm/obsidian-logseq-ai-plugins) — 単純なファイルのノートツールでのAI。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    heroImage: "/images/qownnotes-review-hero-zh.webp",
    title: "QOwnNotes 评测：免费的 Markdown 笔记本，AI 可选，内置 MCP 服务器",
    seoTitle: "QOwnNotes 评测：免费 Markdown 笔记，可选AI",
    intro: "QOwnNotes 是一款免费的开源笔记本，把笔记保存为你电脑上的纯文本 Markdown 文件，并可通过 Nextcloud、ownCloud 或其他文件同步工具同步。它提供可选的 AI 辅助，以及面向外部 AI 智能体的内置 MCP 服务器。本评测涵盖安装、AI 选项、隐私和限制。",
    metaDescription: "QOwnNotes 是支持 Windows、macOS、Linux 的免费 Markdown 笔记本（GPL-2.0）：纯文本文件、Nextcloud 同步、可选 AI 和内置 MCP 服务器。",
    twitterDescription: "QOwnNotes 评测：免费开源的 Markdown 笔记，以普通文件保存，带可选 AI 辅助（云端内置，Ollama 和 llama.cpp 通过脚本）和 MCP 服务器。",
    audience: "把笔记存成 Markdown 文件、想用 Nextcloud 或其他工具同步，并需要了解 AI 辅助和 MCP 服务器会把什么发往何处、如何把笔记留在自己电脑上的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "qownnotes review",
    targetKeywords: [
      "qownnotes 评测",
      "qownnotes AI",
      "qownnotes ollama",
      "qownnotes mcp 服务器",
      "markdown 笔记 nextcloud 开源"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**QOwnNotes 是一款免费开源（GPL-2.0）的笔记本，把笔记保存为你电脑上的纯文本 Markdown 文件，并可选 Nextcloud 或 ownCloud 同步。** 其 AI 辅助是可选的：OpenRouter、Groq 和 OpenAI 内置，Ollama 和 llama.cpp 后端以脚本形式提供，内置 MCP 服务器让外部 AI 智能体可以搜索你的笔记。项目文档称，发送给 AI 的笔记文本会发往所选的提供商。",
    quickAnswerTop: {
      zh: {
        question: "QOwnNotes 会把笔记保留在本地吗？能用本地 AI 吗？",
        answer: "笔记是你电脑上的普通 Markdown 文件。AI 是可选的：内置提供商是云服务，据文档，发送给 AI 的笔记文本会发往 OpenRouter 和所选模型提供商。Ollama 和 llama.cpp 可通过脚本使用，因此可以用本地模型，但并非内置。",
        bullets: [
          "GPL-2.0，免费；提供 Windows、macOS、Linux 安装包。",
          "AI：内置 OpenRouter、Groq 和 OpenAI；Ollama 和 llama.cpp 通过脚本；MCP 服务器提供搜索和读取工具。",
          "最新版本：27.1.0，发布于 2027 年 1 月 1 日。"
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
        label: "获取 QOwnNotes",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能概览",
        anchor: "what-is-qownnotes"
      },
      {
        label: "设置步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "AI 选项",
        anchor: "ai-and-limits"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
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
            text: "QOwnNotes 是一款免费开源的 Markdown 笔记本，把笔记保存为你电脑上的文本文件，带可选的 AI 辅助和内置 MCP 服务器。"
          },
          {
            type: "plain-terms",
            text: "你在桌面应用里写笔记，它们仍是文件夹里普通的 Markdown 文件。打开 AI 后，选中的文本可以发给某个模型，可能是云提供商，也可能是你自己接入的模型。"
          }
        ],
        items: [
          "许可证：GPL-2.0；网站称其免费且开源。",
          "笔记是纯文本 Markdown 文件；内置 Nextcloud 和 ownCloud 集成，README 还提到 Syncthing 和 Dropbox 等同步方式。",
          "AI 是可选的；内置 OpenRouter、Groq 和 OpenAI，据文档，发送给 AI 的笔记文本会发往模型提供商。",
          "Ollama 和 llama.cpp 后端是脚本仓库里的脚本；内置 MCP 服务器向外部智能体提供 search_notes 和 fetch_note。",
          "项目 FAQ 称匿名使用指标默认开启，可以关闭；网站没有隐私页面，PRIVACY.md 只涵盖 GitHub 仓库。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 QOwnNotes，本评测基于公开资料。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 QOwnNotes",
        content: [
          "**可从安装页面或 GitHub Releases 下载适用于 Windows、macOS 或 Linux 的 QOwnNotes。** 该版本列出 Windows 的 MSI 和 zip、macOS 磁盘映像、Linux 的 AppImage 和 snap，以及源码压缩包；安装页面还列出发行版软件包和 Flatpak。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[qownnotes.org](https://www.qownnotes.org)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://www.qownnotes.org/installation/)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://www.qownnotes.org/editor/ai.html)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/pbek/QOwnNotes)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/pbek/QOwnNotes/releases)"
          }
        ],
        note: "安装页面称项目主要由一个人在业余时间开发。QOwnNotes 另有单独的 Android 应用，本评测不涉及。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "QOwnNotes"
        ],
        rows: [
          {
            "项目": "版本",
            QOwnNotes: "27.1.0"
          },
          {
            "项目": "发布日期",
            QOwnNotes: "2027 年 1 月 1 日"
          },
          {
            "项目": "最近更新",
            QOwnNotes: "2027 年 1 月 1 日发布 27.1.0"
          },
          {
            "项目": "许可证",
            QOwnNotes: "GPL-2.0"
          },
          {
            "项目": "平台",
            QOwnNotes: "Windows、macOS、Linux"
          },
          {
            "项目": "价格",
            QOwnNotes: "免费（接受捐赠）"
          },
          {
            "项目": "作者",
            QOwnNotes: "Patrizio Bekerle（网站上署名）"
          }
        ]
      },
      whatIs: {
        id: "what-is-qownnotes",
        title: "QOwnNotes 能做什么",
        content: [
          "**QOwnNotes 是一款基于普通文件的 Markdown 笔记本和待办管理器。** 据网站介绍，所有笔记都以纯文本 Markdown 文件保存在你的电脑上，没有厂商锁定，可通过 Nextcloud、ownCloud 或其他文件同步工具同步。",
          "它支持脚本：脚本仓库提供例如 AI Autocompletion 和 AI Text Tool 等脚本，用所选 AI 模型补全或处理当前选中的文本，例如总结、翻译或纠正语法。",
          "你可以通过工具栏或“编辑”菜单开启 AI，并在 AI 设置中输入 API 密钥。文档称 API 密钥以加密方式保存。"
        ]
      },
      setup: {
        id: "setup",
        title: "设置步骤",
        content: [
          "**按以下顺序启用 AI。** 启用前 AI 处于关闭状态。"
        ],
        numberedItems: [
          "打开 AI 设置，填入 OpenRouter、Groq 或 OpenAI 的 API 密钥；密钥加密存储。",
          "使用 OpenRouter 时先运行连接测试。",
          "在 AI 工具栏或“编辑”菜单中选择后端和模型并开启 AI。",
          "使用本地模型时，从脚本仓库安装 Ollama 或 llama.cpp 脚本。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        items: [
          "macOS：通用磁盘镜像需要 macOS 13（Ventura）或更高版本；另有 Qt5 旧版。",
          "Windows：MSI 无需管理员权限即可安装到当前用户；ZIP 版免安装。",
          "Linux：AppImage、snap、Flatpak 和各发行版软件包；AppImage 需要内核支持 FUSE。",
          "来源未公布内存或 GPU 最低要求。本地模型运行在 Ollama 或 llama.cpp 中，所需资源取决于模型大小。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI 后端与 MCP 服务器",
        content: [
          "**AI 在你启用之前处于关闭状态，内置提供商是云服务。** 本地模型需要通过脚本接入，而不是内置选项。"
        ],
        columns: [
          "选项",
          "项目的说法"
        ],
        rows: [
          {
            "选项": "OpenRouter",
            "项目的说法": "内置；默认模型只路由到免费模型"
          },
          {
            "选项": "Groq 和 OpenAI",
            "项目的说法": "内置；在 AI 设置中输入 API 密钥"
          },
          {
            "选项": "Ollama 和 llama.cpp",
            "项目的说法": "脚本仓库中的后端脚本"
          },
          {
            "选项": "自定义后端",
            "项目的说法": "脚本命令 script.aiComplete(prompt)"
          },
          {
            "选项": "MCP 服务器",
            "项目的说法": "HTTP 加 SSE，默认端口 22226，Bearer 令牌"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "选中段落后运行 AI Text Tool，做摘要、翻译或语法修改。",
          "AI Autocompletion 续写所选文字。",
          "把智能体接到 MCP 服务器（默认端口 22226，Bearer 令牌），即可搜索和读取笔记。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "macOS 提示无法验证开发者：右键应用选“打开”，或在安全设置中点“仍要打开”。",
          "把 Windows ZIP 解压到没有写权限的文件夹，内置更新器会失败。",
          "macOS 的 Qt5 版无法使用内置更新器，需手动下载新版本。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**QOwnNotes 称发送给 AI 的笔记文本会发往提供商，其项目 FAQ 称使用指标默认开启。**网站没有隐私页面或运营方信息页面。"
        ],
        items: [
          "AI 文档称，发送给 AI 的笔记文本会发往 OpenRouter 和所选模型提供商，并建议在发送敏感笔记前查看它们的隐私政策。",
          "MCP 服务器是可选的，使用 Bearer 令牌，并提供 search_notes 和 fetch_note；持有令牌且能访问该端口的人可以通过它读取笔记。",
          "FAQ 称匿名指标发往自托管的 Matomo 服务器，默认开启，可在欢迎对话框或设置中关闭；并称不会收集笔记文本或笔记名称。",
          "PRIVACY.md 只涵盖 GitHub 仓库，也没有公司或地址信息。",
          "AI 文档中没有描述对笔记的语义搜索，也没有与笔记聊天的功能。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "QOwnNotes 与其他工具对比",
        content: [
          "目录中还有下面这些笔记工具。"
        ],
        columns: [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        rows: [
          {
            "工具": "QOwnNotes",
            "适合选它的情况": "想要带 Nextcloud 同步和可选 AI 的、以普通文件保存的 Markdown 笔记",
            "价格": "免费；GPL-2.0"
          },
          {
            "工具": "[Trilium Notes](/zh/power-local-llm/trilium-notes-review)",
            "适合选它的情况": "想要带脚本和自托管选项的层级式笔记应用",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[Logseq](/zh/power-local-llm/logseq-review)",
            "适合选它的情况": "想要带块引用的大纲工具",
            "价格": "应用免费；同步收费；AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "QOwnNotes 免费吗？",
            a: "免费。网站称其免费且开源，代码采用 GPL-2.0，项目接受捐赠。"
          },
          {
            q: "QOwnNotes 能使用本地 AI 模型吗？",
            a: "据文档，除内置的 OpenRouter、Groq 和 OpenAI 外，脚本仓库还以脚本形式提供 Ollama 和 llama.cpp 后端。"
          },
          {
            q: "MCP 服务器有什么用？",
            a: "它让外部 AI 智能体通过 HTTP 加 SSE 和 Bearer 令牌连接，搜索笔记并按名称或 ID 读取笔记。默认端口是 22226。"
          },
          {
            q: "QOwnNotes 会收集使用数据吗？",
            a: "项目 FAQ 称，操作系统和版本等匿名指标默认发往自托管的 Matomo 服务器，不含笔记文本和笔记名称，并且可以关闭。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "QOwnNotes 适合想把 Markdown 笔记以普通文件保存在自己电脑上、用 Nextcloud 或其他文件同步，并想自己决定是否使用 AI 以及在哪里使用的用户。",
          "需要保留的地方：内置 AI 提供商是云服务，本地模型需要脚本，指标默认开启，应用没有隐私页面，开发主要依靠一个人。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[项目网站](https://www.qownnotes.org) — 理念和功能。",
          "[安装页面](https://www.qownnotes.org/installation/) — 平台和软件包。",
          "[AI 文档](https://www.qownnotes.org/editor/ai.html) — 提供商、脚本和 MCP 服务器。",
          "[GitHub 仓库](https://github.com/pbek/QOwnNotes) — README 和许可证。",
          "[PRIVACY.md](https://github.com/pbek/QOwnNotes/blob/main/PRIVACY.md) — 仓库的隐私政策。",
          "[Releases](https://github.com/pbek/QOwnNotes/releases) — 27.1.0 版及其文件。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Obsidian 与 Logseq 的 AI 插件](/zh/power-local-llm/obsidian-logseq-ai-plugins) — 普通文件笔记工具中的 AI。",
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
    heroImage: "/images/qownnotes-review-hero-pt.webp",
    title: "Análise do QOwnNotes: bloco de notas Markdown gratuito com IA opcional e servidor MCP integrado",
    seoTitle: "Análise do QOwnNotes: notas Markdown grátis, IA opcional",
    intro: "O QOwnNotes é um bloco de notas gratuito e de código aberto que guarda as notas como arquivos Markdown de texto simples no seu computador e as sincroniza via Nextcloud, ownCloud ou outras ferramentas de sincronização. Oferece ajuda de IA opcional e um servidor MCP integrado para agentes de IA externos. Esta análise cobre instalação, opções de IA, privacidade e limites.",
    metaDescription: "QOwnNotes: bloco de notas Markdown gratuito (GPL-2.0) para Windows, macOS e Linux, com arquivos de texto, Nextcloud, IA opcional e servidor MCP.",
    twitterDescription: "Análise do QOwnNotes: notas Markdown gratuitas e de código aberto como arquivos simples, com ajuda de IA opcional (nuvem integrada, Ollama e llama.cpp por scripts) e servidor MCP.",
    audience: "Pessoas que mantêm notas como arquivos Markdown, querem sincronizar com Nextcloud ou outra ferramenta e precisam saber o que a ajuda de IA e o servidor MCP enviam e para onde, e como manter as notas na própria máquina.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "qownnotes review",
    targetKeywords: [
      "análise qownnotes",
      "qownnotes ia",
      "qownnotes ollama",
      "qownnotes servidor mcp",
      "notas markdown nextcloud código aberto"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O QOwnNotes é um bloco de notas gratuito e de código aberto (GPL-2.0) que mantém suas notas como arquivos Markdown de texto simples no seu computador, com sincronização opcional via Nextcloud ou ownCloud.** A ajuda de IA é opcional: OpenRouter, Groq e OpenAI vêm integrados, os backends Ollama e llama.cpp chegam como scripts, e um servidor MCP integrado permite que agentes de IA externos pesquisem suas notas. A documentação do projeto diz que o texto enviado à IA vai para o provedor escolhido.",
    quickAnswerTop: {
      pt: {
        question: "O QOwnNotes mantém as notas locais e aceita IA local?",
        answer: "As notas são arquivos Markdown simples no seu computador. A IA é opcional: os provedores integrados são serviços em nuvem e, segundo a documentação, o texto enviado à IA vai para o OpenRouter e o provedor do modelo escolhido. Ollama e llama.cpp estão disponíveis por scripts, então modelos locais são possíveis, mas não integrados.",
        bullets: [
          "GPL-2.0, grátis; instaladores para Windows, macOS e Linux.",
          "IA: OpenRouter, Groq e OpenAI integrados; Ollama e llama.cpp por scripts; servidor MCP com ferramentas de busca e leitura.",
          "Versão mais recente: 27.1.0, publicada em 1º de janeiro de 2027."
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
        label: "Obter o QOwnNotes",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-qownnotes"
      },
      {
        label: "Configuração",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Opções de IA",
        anchor: "ai-and-limits"
      },
      {
        label: "Como usar",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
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
            text: "O QOwnNotes é um bloco de notas Markdown gratuito e de código aberto que guarda as notas como arquivos de texto no seu computador, com ajuda de IA opcional e servidor MCP integrado."
          },
          {
            type: "plain-terms",
            text: "Você escreve as notas num app de desktop e elas continuam sendo arquivos Markdown comuns numa pasta. Se ligar a IA, o texto selecionado pode ser enviado a um modelo, de um provedor em nuvem ou de um que você conectar."
          }
        ],
        items: [
          "Licença: GPL-2.0; o site o descreve como gratuito e de código aberto.",
          "As notas são arquivos Markdown de texto simples; a integração com Nextcloud e ownCloud vem incluída, e o README cita Syncthing e Dropbox como outras formas de sincronizar.",
          "A IA é opcional; OpenRouter, Groq e OpenAI vêm integrados e, segundo a documentação, o texto enviado à IA vai para o provedor do modelo.",
          "Os backends Ollama e llama.cpp são scripts do repositório de scripts; um servidor MCP integrado oferece search_notes e fetch_note a agentes externos.",
          "O FAQ do projeto diz que as métricas de uso anonimizadas vêm ativadas por padrão e podem ser desativadas; o site não tem página de privacidade e o PRIVACY.md cobre apenas o repositório do GitHub."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o QOwnNotes na prática; esta análise se baseia em fontes publicadas."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o QOwnNotes",
        content: [
          "**Baixe o QOwnNotes na página de instalação ou no GitHub Releases para Windows, macOS ou Linux.** A versão lista um MSI e um zip para Windows, imagens de disco para macOS, um AppImage e um snap para Linux e um arquivo de código-fonte; a página de instalação também cita pacotes de distribuições e Flatpak."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[qownnotes.org](https://www.qownnotes.org)"
          },
          {
            Item: "Download para desktop",
            Link: "[Download para desktop](https://www.qownnotes.org/installation/)"
          },
          {
            Item: "Documentação",
            Link: "[Documentação](https://www.qownnotes.org/editor/ai.html)"
          },
          {
            Item: "Código-fonte",
            Link: "[Código-fonte](https://github.com/pbek/QOwnNotes)"
          },
          {
            Item: "Versões",
            Link: "[Versões](https://github.com/pbek/QOwnNotes/releases)"
          }
        ],
        note: "A página de instalação diz que o projeto é desenvolvido principalmente por uma pessoa em seu tempo livre. O QOwnNotes tem ainda um app Android separado, que esta análise não cobre."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "QOwnNotes"
        ],
        rows: [
          {
            Atributo: "Versão",
            QOwnNotes: "27.1.0"
          },
          {
            Atributo: "Publicada em",
            QOwnNotes: "1º de janeiro de 2027"
          },
          {
            Atributo: "Última atualização",
            QOwnNotes: "Versão 27.1.0 em 1º de janeiro de 2027"
          },
          {
            Atributo: "Licença",
            QOwnNotes: "GPL-2.0"
          },
          {
            Atributo: "Plataforma",
            QOwnNotes: "Windows, macOS, Linux"
          },
          {
            Atributo: "Preço",
            QOwnNotes: "Grátis (aceita doações)"
          },
          {
            Atributo: "Autor",
            QOwnNotes: "Patrizio Bekerle (citado no site)"
          }
        ]
      },
      whatIs: {
        id: "what-is-qownnotes",
        title: "O que o QOwnNotes faz",
        content: [
          "**O QOwnNotes é um bloco de notas Markdown e gerenciador de tarefas que trabalha com arquivos simples.** Segundo o site, todas as notas ficam como arquivos Markdown de texto simples no seu computador, sem dependência de fornecedor, e podem ser sincronizadas via Nextcloud, ownCloud ou outras ferramentas.",
          "É programável por scripts: o repositório de scripts oferece, por exemplo, AI Autocompletion e AI Text Tool, que usam o modelo de IA escolhido para completar ou processar a seleção de texto atual, por exemplo para resumir, traduzir ou corrigir a gramática.",
          "Você liga a IA numa barra de ferramentas ou no menu Editar e informa uma chave de API nas configurações de IA. A documentação diz que as chaves de API são guardadas criptografadas."
        ]
      },
      setup: {
        id: "setup",
        title: "Configuração",
        content: [
          "**Ative a IA nesta ordem.** Ela fica desligada até você ativá-la."
        ],
        numberedItems: [
          "Abra as configurações de IA e adicione uma chave de API do OpenRouter, Groq ou OpenAI; as chaves são guardadas criptografadas.",
          "No OpenRouter, use o teste de conexão.",
          "Na barra de IA ou no menu Editar, escolha o backend e o modelo e ative a IA.",
          "Para modelos locais, instale o script do Ollama ou do llama.cpp pelo repositório de scripts."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "macOS: a imagem universal exige macOS 13 (Ventura) ou mais recente; há também uma imagem Qt5 legada.",
          "Windows: o MSI instala para o seu usuário sem direitos de administrador; o ZIP roda sem instalação.",
          "Linux: AppImage, snap, Flatpak e pacotes de distribuição; os AppImages precisam de suporte FUSE no kernel.",
          "As fontes não publicam RAM nem GPU mínimas. Modelos locais rodam no Ollama ou llama.cpp, então o tamanho deles define a necessidade."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "Backends de IA e servidor MCP",
        content: [
          "**A IA fica desligada até você ativá-la, e os provedores integrados são serviços em nuvem.** Modelos locais são alcançados por scripts, não por uma opção integrada."
        ],
        columns: [
          "Opção",
          "O que o projeto diz"
        ],
        rows: [
          {
            "Opção": "OpenRouter",
            "O que o projeto diz": "Integrado; o modelo padrão encaminha só para modelos gratuitos"
          },
          {
            "Opção": "Groq e OpenAI",
            "O que o projeto diz": "Integrados; chave de API nas configurações de IA"
          },
          {
            "Opção": "Ollama e llama.cpp",
            "O que o projeto diz": "Scripts de backend no repositório de scripts"
          },
          {
            "Opção": "Backends próprios",
            "O que o projeto diz": "Comando de script script.aiComplete(prompt)"
          },
          {
            "Opção": "Servidor MCP",
            "O que o projeto diz": "HTTP com SSE, porta padrão 22226, token Bearer"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Como usar",
        items: [
          "Selecione um parágrafo e execute o AI Text Tool para resumir, traduzir ou corrigir.",
          "O AI Autocompletion continua o texto selecionado.",
          "Conecte um agente ao servidor MCP (porta padrão 22226, token Bearer) para buscar e ler notas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "O macOS diz que não pode verificar o desenvolvedor: clique com o botão direito e Abrir, ou “Abrir Mesmo Assim” nos ajustes de segurança.",
          "O ZIP do Windows foi extraído em uma pasta sem permissão de escrita: o atualizador interno falha.",
          "A imagem Qt5 para macOS não usa o atualizador interno; baixe as versões novas manualmente."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**O QOwnNotes diz que o texto enviado à IA vai para o provedor, e o FAQ do projeto diz que as métricas de uso vêm ativadas por padrão.** O site não tem página de privacidade nem de identificação do responsável."
        ],
        items: [
          "A documentação de IA diz que o texto enviado à IA vai para o OpenRouter e o provedor do modelo escolhido, e aconselha revisar as políticas de privacidade deles antes de enviar notas sensíveis.",
          "O servidor MCP é opcional, usa um token Bearer e expõe search_notes e fetch_note; quem tiver o token e alcançar a porta pode ler notas por ele.",
          "O FAQ diz que métricas anonimizadas vão para um servidor Matomo próprio, vêm ativadas por padrão e podem ser desativadas no diálogo de boas-vindas ou nas configurações; diz que nenhum texto nem nome de nota é coletado.",
          "O PRIVACY.md cobre apenas o repositório do GitHub e não há empresa nem endereço informado.",
          "A documentação de IA não descreve busca semântica nas notas nem chat com as notas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "QOwnNotes x alternativas",
        content: [
          "Estas ferramentas de notas também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "QOwnNotes",
            "Escolha quando": "Você quer notas Markdown como arquivos simples com sincronização Nextcloud e IA opcional",
            "Preço": "Grátis; GPL-2.0"
          },
          {
            Ferramenta: "[Trilium Notes](/pt/power-local-llm/trilium-notes-review)",
            "Escolha quando": "Você quer um app de notas hierárquico com scripts e opção de auto-hospedagem",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            Ferramenta: "[Logseq](/pt/power-local-llm/logseq-review)",
            "Escolha quando": "Você quer um outliner com referências de bloco",
            "Preço": "App grátis; sincronização paga; AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O QOwnNotes é gratuito?",
            a: "Sim. O site o descreve como gratuito e de código aberto, o código é GPL-2.0 e o projeto aceita doações."
          },
          {
            q: "O QOwnNotes pode usar modelos de IA locais?",
            a: "Segundo a documentação, há backends Ollama e llama.cpp como scripts do repositório de scripts, além dos provedores integrados OpenRouter, Groq e OpenAI."
          },
          {
            q: "O que faz o servidor MCP?",
            a: "Permite que agentes de IA externos se conectem por HTTP com SSE e token Bearer para pesquisar notas e obter uma nota por nome ou ID. A porta padrão é 22226."
          },
          {
            q: "O QOwnNotes coleta dados de uso?",
            a: "O FAQ do projeto diz que métricas anonimizadas, como sistema operacional e versão, são enviadas por padrão a um servidor Matomo próprio, sem texto nem nomes de notas, e que podem ser desativadas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O QOwnNotes serve a quem quer notas Markdown como arquivos simples no próprio computador, com Nextcloud ou outra sincronização de arquivos, e quer decidir se e onde a IA é usada.",
          "As ressalvas: os provedores de IA integrados são serviços em nuvem, modelos locais exigem scripts, as métricas vêm ativadas por padrão, não há página de privacidade do app e o desenvolvimento depende principalmente de uma pessoa."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do projeto](https://www.qownnotes.org) — conceito e recursos.",
          "[Página de instalação](https://www.qownnotes.org/installation/) — plataformas e pacotes.",
          "[Documentação de IA](https://www.qownnotes.org/editor/ai.html) — provedores, scripts e servidor MCP.",
          "[Repositório no GitHub](https://github.com/pbek/QOwnNotes) — README e licença.",
          "[PRIVACY.md](https://github.com/pbek/QOwnNotes/blob/main/PRIVACY.md) — política de privacidade do repositório.",
          "[Versões](https://github.com/pbek/QOwnNotes/releases) — versão 27.1.0 e seus arquivos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Plugins de IA para Obsidian e Logseq](/pt/power-local-llm/obsidian-logseq-ai-plugins) — IA em ferramentas de notas com arquivos simples.",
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
    heroImage: "/images/qownnotes-review-hero-ar.webp",
    title: "مراجعة QOwnNotes: دفتر ملاحظات Markdown مجاني بذكاء اصطناعي اختياري وخادم MCP مدمج",
    seoTitle: "مراجعة QOwnNotes: ملاحظات Markdown مجانية وذكاء اختياري",
    intro: "QOwnNotes دفتر ملاحظات مجاني ومفتوح المصدر يحفظ الملاحظات ملفات Markdown نصية بسيطة على حاسوبك ويزامنها عبر Nextcloud أو ownCloud أو أدوات مزامنة أخرى. يوفّر مساعدة اختيارية بالذكاء الاصطناعي وخادم MCP مدمجًا لوكلاء الذكاء الاصطناعي الخارجيين. تغطي المراجعة الإعداد وخيارات الذكاء الاصطناعي والخصوصية والحدود.",
    metaDescription: "QOwnNotes دفتر ملاحظات Markdown مجاني (GPL-2.0) لأنظمة Windows وmacOS وLinux بملفات نصية ومزامنة Nextcloud وذكاء اصطناعي اختياري وخادم MCP.",
    twitterDescription: "مراجعة QOwnNotes: ملاحظات Markdown مجانية ومفتوحة المصدر بملفات بسيطة، مع مساعدة ذكاء اصطناعي اختيارية (السحابة مدمجة وOllama وllama.cpp عبر سكربتات) وخادم MCP.",
    audience: "من يحتفظون بملاحظاتهم ملفات Markdown ويريدون المزامنة عبر Nextcloud أو أداة أخرى، ويحتاجون إلى معرفة ما ترسله مساعدة الذكاء الاصطناعي وخادم MCP وإلى أين، وكيف تبقى الملاحظات على أجهزتهم.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "qownnotes review",
    targetKeywords: [
      "مراجعة qownnotes",
      "qownnotes ذكاء اصطناعي",
      "qownnotes ollama",
      "qownnotes خادم mcp",
      "ملاحظات markdown nextcloud مفتوح المصدر"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**QOwnNotes دفتر ملاحظات مجاني ومفتوح المصدر (GPL-2.0) يحتفظ بملاحظاتك ملفات Markdown نصية بسيطة على حاسوبك، مع مزامنة اختيارية عبر Nextcloud أو ownCloud.** مساعدة الذكاء الاصطناعي فيه اختيارية: OpenRouter وGroq وOpenAI مدمجة، وخلفيات Ollama وllama.cpp تأتي سكربتات، ويتيح خادم MCP المدمج لوكلاء الذكاء الاصطناعي الخارجيين البحث في ملاحظاتك. وتذكر وثائق المشروع أن النص المرسل إلى الذكاء الاصطناعي يذهب إلى المزوّد المختار.",
    quickAnswerTop: {
      ar: {
        question: "هل يبقي QOwnNotes الملاحظات محلية وهل يدعم ذكاءً اصطناعيًا محليًا؟",
        answer: "الملاحظات ملفات Markdown بسيطة على حاسوبك. الذكاء الاصطناعي اختياري: المزوّدون المدمجون خدمات سحابية، وبحسب الوثائق يُرسل نص الملاحظة المقدَّم إلى الذكاء الاصطناعي إلى OpenRouter ومزوّد النموذج المختار. وتتوفر Ollama وllama.cpp عبر سكربتات، فالنماذج المحلية ممكنة لكنها غير مدمجة.",
        bullets: [
          "GPL-2.0 ومجاني؛ مثبّتات لـ Windows وmacOS وLinux.",
          "الذكاء الاصطناعي: OpenRouter وGroq وOpenAI مدمجة؛ وOllama وllama.cpp عبر سكربتات؛ وخادم MCP بأدوات بحث وجلب.",
          "أحدث إصدار: 27.1.0 المنشور في 1 يناير 2027."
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
        label: "الحصول على QOwnNotes",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-qownnotes"
      },
      {
        label: "الإعداد",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "خيارات الذكاء الاصطناعي",
        anchor: "ai-and-limits"
      },
      {
        label: "طريقة الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والحدود",
        anchor: "privacy"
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
            text: "QOwnNotes دفتر ملاحظات Markdown مجاني ومفتوح المصدر يحفظ الملاحظات ملفات نصية على حاسوبك، مع مساعدة ذكاء اصطناعي اختيارية وخادم MCP مدمج."
          },
          {
            type: "plain-terms",
            text: "تكتب الملاحظات في تطبيق سطح مكتب فتبقى ملفات Markdown عادية في مجلد. وإذا شغّلت الذكاء الاصطناعي يمكن إرسال النص المحدد إلى نموذج، سواء لدى مزوّد سحابي أو نموذج تربطه بنفسك."
          }
        ],
        items: [
          "الرخصة: GPL-2.0؛ ويصفه الموقع بأنه مجاني ومفتوح المصدر.",
          "الملاحظات ملفات Markdown نصية بسيطة؛ وتكامل Nextcloud وownCloud مدمج، ويذكر README أيضًا Syncthing وDropbox طريقتين للمزامنة.",
          "الذكاء الاصطناعي اختياري؛ وOpenRouter وGroq وOpenAI مدمجة، وبحسب الوثائق يُرسل نص الملاحظة المقدَّم إلى الذكاء الاصطناعي إلى مزوّد النموذج.",
          "خلفيات Ollama وllama.cpp سكربتات من مستودع السكربتات؛ ويقدّم خادم MCP المدمج search_notes وfetch_note للوكلاء الخارجيين.",
          "يذكر FAQ المشروع أن مقاييس الاستخدام المجهولة مفعّلة افتراضيًا ويمكن إيقافها؛ وليست للموقع صفحة خصوصية، ويغطي PRIVACY.md مستودع GitHub فقط."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق QOwnNotes عمليًا؛ وتستند هذه المراجعة إلى مصادر منشورة."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على QOwnNotes",
        content: [
          "**نزّل QOwnNotes من صفحة التثبيت أو من GitHub Releases لأنظمة Windows أو macOS أو Linux.** يعرض الإصدار ملف MSI وzip لـ Windows وصور أقراص لـ macOS وAppImage وsnap لـ Linux وأرشيف المصدر؛ وتذكر صفحة التثبيت أيضًا حزم التوزيعات وFlatpak."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[qownnotes.org](https://www.qownnotes.org)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://www.qownnotes.org/installation/)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://www.qownnotes.org/editor/ai.html)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/pbek/QOwnNotes)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/pbek/QOwnNotes/releases)"
          }
        ],
        note: "تذكر صفحة التثبيت أن المشروع يطوّره في الغالب شخص واحد في وقت فراغه. ولدى QOwnNotes أيضًا تطبيق Android منفصل لا تتناوله هذه المراجعة."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "QOwnNotes"
        ],
        rows: [
          {
            "البند": "الإصدار",
            QOwnNotes: "27.1.0"
          },
          {
            "البند": "تاريخ النشر",
            QOwnNotes: "1 يناير 2027"
          },
          {
            "البند": "آخر تحديث",
            QOwnNotes: "الإصدار 27.1.0 في 1 يناير 2027"
          },
          {
            "البند": "الترخيص",
            QOwnNotes: "GPL-2.0"
          },
          {
            "البند": "المنصة",
            QOwnNotes: "Windows وmacOS وLinux"
          },
          {
            "البند": "السعر",
            QOwnNotes: "مجاني (التبرعات مقبولة)"
          },
          {
            "البند": "المطوّر",
            QOwnNotes: "Patrizio Bekerle (مذكور في الموقع)"
          }
        ]
      },
      whatIs: {
        id: "what-is-qownnotes",
        title: "ما الذي يفعله QOwnNotes",
        content: [
          "**QOwnNotes دفتر ملاحظات Markdown ومدير مهام يعمل بملفات بسيطة.** يذكر الموقع أن كل الملاحظات تُحفظ ملفات Markdown نصية بسيطة على حاسوبك بلا ارتهان لمزوّد، ويمكن مزامنتها عبر Nextcloud أو ownCloud أو أدوات مزامنة أخرى.",
          "وهو قابل للبرمجة بالسكربتات: يقدّم مستودع السكربتات مثلًا AI Autocompletion وAI Text Tool اللذين يستخدمان نموذج الذكاء الاصطناعي المختار لإكمال النص المحدد حاليًا أو معالجته، كتلخيصه أو ترجمته أو تصحيح قواعده.",
          "تشغّل الذكاء الاصطناعي من شريط الأدوات أو قائمة «تحرير» وتدخل مفتاح API في إعدادات الذكاء الاصطناعي. وتذكر الوثائق أن مفاتيح API تُخزَّن مشفّرة."
        ]
      },
      setup: {
        id: "setup",
        title: "الإعداد",
        content: [
          "**فعّل الذكاء الاصطناعي بهذا الترتيب.** يبقى متوقفًا حتى تفعّله."
        ],
        numberedItems: [
          "افتح إعدادات الذكاء الاصطناعي وأضف مفتاح API من OpenRouter أو Groq أو OpenAI؛ وتُخزَّن المفاتيح مشفّرة.",
          "مع OpenRouter شغّل اختبار الاتصال.",
          "من شريط أدوات الذكاء الاصطناعي أو قائمة التحرير اختر الخلفية والنموذج وفعّل الميزة.",
          "للنماذج المحلية ثبّت سكربت Ollama أو llama.cpp من مستودع السكربتات."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        items: [
          "macOS: تتطلب صورة القرص الشاملة macOS 13 (Ventura) أو أحدث، وتتوفر أيضًا صورة Qt5 قديمة.",
          "Windows: يثبّت ملف MSI لحسابك دون صلاحيات المسؤول، ويعمل ملف ZIP دون تثبيت.",
          "Linux: AppImage وsnap وFlatpak وحزم التوزيعات؛ وتحتاج AppImage إلى دعم FUSE في النواة.",
          "لا تنشر المصادر حدًا أدنى للذاكرة أو المعالج الرسومي. تعمل النماذج المحلية في Ollama أو llama.cpp، لذا يحدد حجمها الحاجة."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "خلفيات الذكاء الاصطناعي وخادم MCP",
        content: [
          "**الذكاء الاصطناعي متوقف حتى تفعّله، والمزوّدون المدمجون خدمات سحابية.** وتُبلغ النماذج المحلية عبر السكربتات لا عبر خيار مدمج."
        ],
        columns: [
          "الخيار",
          "ما يقوله المشروع"
        ],
        rows: [
          {
            "الخيار": "OpenRouter",
            "ما يقوله المشروع": "مدمج؛ يوجّه النموذج الافتراضي إلى النماذج المجانية فقط"
          },
          {
            "الخيار": "Groq وOpenAI",
            "ما يقوله المشروع": "مدمجان؛ مفتاح API في إعدادات الذكاء الاصطناعي"
          },
          {
            "الخيار": "Ollama وllama.cpp",
            "ما يقوله المشروع": "سكربتات خلفية في مستودع السكربتات"
          },
          {
            "الخيار": "خلفيات مخصصة",
            "ما يقوله المشروع": "أمر السكربت script.aiComplete(prompt)"
          },
          {
            "الخيار": "خادم MCP",
            "ما يقوله المشروع": "HTTP مع SSE، المنفذ الافتراضي 22226، رمز Bearer"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "طريقة الاستخدام",
        items: [
          "حدّد فقرة وشغّل AI Text Tool للتلخيص أو الترجمة أو تصحيح القواعد.",
          "يكمل AI Autocompletion النص المحدد.",
          "اربط وكيلًا بخادم MCP (المنفذ الافتراضي 22226 مع رمز Bearer) ليبحث في الملاحظات ويقرأها."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "يقول macOS إنه لا يمكن التحقق من المطوّر: انقر بالزر الأيمن على التطبيق واختر «فتح»، أو «فتح على أي حال» في إعدادات الأمان.",
          "فك ملف ZIP على Windows في مجلد لا تملك صلاحية الكتابة فيه يُفشل المحدّث المدمج.",
          "لا تستخدم صورة Qt5 لنظام macOS المحدّث الداخلي؛ نزّل الإصدارات الجديدة يدويًا."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**يذكر QOwnNotes أن نص الملاحظة المرسل إلى الذكاء الاصطناعي يذهب إلى المزوّد، ويقول FAQ المشروع إن مقاييس الاستخدام مفعّلة افتراضيًا.** وليست للموقع صفحة خصوصية ولا صفحة بيانات المسؤول."
        ],
        items: [
          "تقول وثائق الذكاء الاصطناعي إن نص الملاحظة المرسل إلى الذكاء الاصطناعي يذهب إلى OpenRouter ومزوّد النموذج المختار، وتنصح بمراجعة سياسات خصوصيتهما قبل إرسال ملاحظات حساسة.",
          "خادم MCP اختياري ويستخدم رمز Bearer ويتيح search_notes وfetch_note؛ ومن يملك الرمز ويستطيع الوصول إلى المنفذ يمكنه قراءة الملاحظات عبره.",
          "يقول FAQ إن المقاييس المجهولة تُرسل إلى خادم Matomo مستضاف ذاتيًا وهي مفعّلة افتراضيًا ويمكن إيقافها في نافذة الترحيب أو الإعدادات؛ ويقول إن نص الملاحظات وأسماءها لا يُجمعان.",
          "يغطي PRIVACY.md مستودع GitHub فقط، ولا يُذكر اسم شركة ولا عنوان.",
          "لا تصف وثائق الذكاء الاصطناعي بحثًا دلاليًا في الملاحظات ولا محادثة معها."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "QOwnNotes مقابل البدائل",
        content: [
          "توجد في الدليل أيضًا أدوات الملاحظات التالية."
        ],
        columns: [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "QOwnNotes",
            "اختَرها عندما": "تريد ملاحظات Markdown بملفات بسيطة مع مزامنة Nextcloud وذكاء اصطناعي اختياري",
            "السعر": "مجاني؛ GPL-2.0"
          },
          {
            "الأداة": "[Trilium Notes](/ar/power-local-llm/trilium-notes-review)",
            "اختَرها عندما": "تريد تطبيق ملاحظات هرميًا بسكربتات وخيار استضافة ذاتية",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[Logseq](/ar/power-local-llm/logseq-review)",
            "اختَرها عندما": "تريد أداة مخططات بمراجع الكتل",
            "السعر": "التطبيق مجاني؛ المزامنة مدفوعة؛ AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل QOwnNotes مجاني؟",
            a: "نعم. يصفه الموقع بأنه مجاني ومفتوح المصدر، والشيفرة برخصة GPL-2.0، ويقبل المشروع التبرعات."
          },
          {
            q: "هل يستطيع QOwnNotes استخدام نماذج ذكاء اصطناعي محلية؟",
            a: "بحسب وثائقه تتوفر خلفيات Ollama وllama.cpp سكربتات في مستودع السكربتات، إضافة إلى المزوّدين المدمجين OpenRouter وGroq وOpenAI."
          },
          {
            q: "ماذا يفعل خادم MCP؟",
            a: "يتيح لوكلاء الذكاء الاصطناعي الخارجيين الاتصال عبر HTTP مع SSE ورمز Bearer للبحث في الملاحظات وجلب ملاحظة بالاسم أو المعرّف. المنفذ الافتراضي 22226."
          },
          {
            q: "هل يجمع QOwnNotes بيانات الاستخدام؟",
            a: "يقول FAQ المشروع إن مقاييس مجهولة، مثل نظام التشغيل والإصدار، تُرسل افتراضيًا إلى خادم Matomo مستضاف ذاتيًا، دون نص الملاحظات أو أسمائها، ويمكن إيقافها."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب QOwnNotes من يريدون ملاحظات Markdown ملفات بسيطة على حاسوبهم مع Nextcloud أو مزامنة ملفات أخرى، ويريدون أن يقرروا هل يُستخدم الذكاء الاصطناعي وأين.",
          "التحفظات: مزوّدو الذكاء الاصطناعي المدمجون خدمات سحابية، والنماذج المحلية تحتاج سكربتات، والمقاييس مفعّلة افتراضيًا، ولا توجد صفحة خصوصية للتطبيق، ويعتمد التطوير في الغالب على شخص واحد."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع المشروع](https://www.qownnotes.org) — الفكرة والميزات.",
          "[صفحة التثبيت](https://www.qownnotes.org/installation/) — المنصات والحزم.",
          "[وثائق الذكاء الاصطناعي](https://www.qownnotes.org/editor/ai.html) — المزوّدون والسكربتات وخادم MCP.",
          "[مستودع GitHub](https://github.com/pbek/QOwnNotes) — README والرخصة.",
          "[PRIVACY.md](https://github.com/pbek/QOwnNotes/blob/main/PRIVACY.md) — سياسة خصوصية المستودع.",
          "[Releases](https://github.com/pbek/QOwnNotes/releases) — الإصدار 27.1.0 وملفاته."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[إضافات الذكاء الاصطناعي لـ Obsidian وLogseq](/ar/power-local-llm/obsidian-logseq-ai-plugins) — الذكاء الاصطناعي في أدوات الملاحظات بملفات بسيطة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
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
    heroImage: "/images/qownnotes-review-hero-ko.webp",
    title: "QOwnNotes 리뷰: AI는 선택, MCP 서버를 내장한 무료 Markdown 노트패드",
    seoTitle: "QOwnNotes 리뷰: 무료 Markdown 노트, AI는 선택",
    intro: "QOwnNotes는 노트를 내 컴퓨터의 일반 텍스트 Markdown 파일로 저장하고 Nextcloud, ownCloud 또는 다른 파일 동기화 도구로 동기화하는 무료 오픈소스 노트패드입니다. 선택형 AI 지원과 외부 AI 에이전트용 내장 MCP 서버를 갖추고 있습니다. 이 리뷰는 설치, AI 옵션, 개인정보, 한계를 다룹니다.",
    metaDescription: "QOwnNotes는 Windows·macOS·Linux용 무료 Markdown 노트(GPL-2.0)로, 텍스트 파일, Nextcloud 동기화, 선택형 AI, MCP 서버를 제공합니다.",
    twitterDescription: "QOwnNotes 리뷰: 단순한 파일로 저장하는 무료 오픈소스 Markdown 노트, 선택형 AI 지원(클라우드는 내장, Ollama·llama.cpp는 스크립트)과 MCP 서버.",
    audience: "노트를 Markdown 파일로 관리하고 Nextcloud 등으로 동기화하려는 사람으로, AI 지원과 MCP 서버가 무엇을 어디로 보내는지, 노트를 내 컴퓨터에 두는 방법을 알고 싶은 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "qownnotes review",
    targetKeywords: [
      "qownnotes 리뷰",
      "qownnotes AI",
      "qownnotes ollama",
      "qownnotes mcp 서버",
      "markdown 노트 nextcloud 오픈소스"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**QOwnNotes는 노트를 내 컴퓨터의 일반 텍스트 Markdown 파일로 보관하고 Nextcloud나 ownCloud 동기화도 선택할 수 있는 무료 오픈소스(GPL-2.0) 노트패드입니다.** AI 지원은 선택형으로, OpenRouter, Groq, OpenAI가 내장되어 있고 Ollama와 llama.cpp 백엔드는 스크립트로 제공되며, 내장 MCP 서버로 외부 AI 에이전트가 노트를 검색할 수 있습니다. 프로젝트 문서에 따르면 AI에 보낸 노트 텍스트는 선택한 제공업체로 전송됩니다.",
    quickAnswerTop: {
      ko: {
        question: "QOwnNotes는 노트를 로컬에 보관하고 로컬 AI도 쓸 수 있습니까?",
        answer: "노트는 내 컴퓨터의 단순한 Markdown 파일입니다. AI는 선택형이며, 내장 제공업체는 클라우드 서비스이고 문서에 따르면 AI에 보낸 노트 텍스트는 OpenRouter와 선택한 모델 제공업체로 전송됩니다. Ollama와 llama.cpp는 스크립트로 쓸 수 있어 로컬 모델은 가능하지만 내장되어 있지 않습니다.",
        bullets: [
          "GPL-2.0, 무료. Windows, macOS, Linux 설치 파일 제공.",
          "AI: OpenRouter·Groq·OpenAI 내장, Ollama·llama.cpp는 스크립트, 검색·가져오기 도구를 갖춘 MCP 서버.",
          "최신 릴리스: 2027년 1월 1일 공개된 27.1.0."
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
        label: "QOwnNotes 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "하는 일",
        anchor: "what-is-qownnotes"
      },
      {
        label: "설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "AI 옵션",
        anchor: "ai-and-limits"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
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
            text: "QOwnNotes는 노트를 내 컴퓨터의 텍스트 파일로 저장하고, 선택형 AI 지원과 내장 MCP 서버를 갖춘 무료 오픈소스 Markdown 노트패드입니다."
          },
          {
            type: "plain-terms",
            text: "데스크톱 앱에서 노트를 쓰면 폴더 안의 평범한 Markdown 파일로 남습니다. AI를 켜면 선택한 텍스트를 클라우드 제공업체 또는 내가 직접 연결한 모델로 보낼 수 있습니다."
          }
        ],
        items: [
          "라이선스는 GPL-2.0이며, 웹사이트는 무료 오픈소스라고 설명합니다.",
          "노트는 일반 텍스트 Markdown 파일이며, Nextcloud·ownCloud 연동이 내장되어 있고 README는 Syncthing과 Dropbox도 동기화 방법으로 언급합니다.",
          "AI는 선택형이며 OpenRouter, Groq, OpenAI가 내장되어 있습니다. 문서에 따르면 AI에 보낸 노트 텍스트는 모델 제공업체로 전송됩니다.",
          "Ollama와 llama.cpp 백엔드는 스크립트 저장소의 스크립트이고, 내장 MCP 서버는 외부 에이전트에 search_notes와 fetch_note를 제공합니다.",
          "프로젝트 FAQ에 따르면 익명화된 사용 지표는 기본으로 켜져 있고 끌 수 있습니다. 웹사이트에는 개인정보 페이지가 없고 PRIVACY.md는 GitHub 저장소만 다룹니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 QOwnNotes을(를) 직접 테스트하지 않았으며, 이 리뷰는 공개된 자료를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "QOwnNotes 받기",
        content: [
          "**QOwnNotes는 설치 페이지나 GitHub Releases에서 Windows, macOS, Linux용으로 내려받습니다.** 릴리스에는 Windows MSI와 zip, macOS 디스크 이미지, Linux AppImage와 snap, 소스 아카이브가 있고, 설치 페이지에는 배포판 패키지와 Flatpak도 나와 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[qownnotes.org](https://www.qownnotes.org)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://www.qownnotes.org/installation/)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://www.qownnotes.org/editor/ai.html)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/pbek/QOwnNotes)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/pbek/QOwnNotes/releases)"
          }
        ],
        note: "설치 페이지에 따르면 프로젝트는 주로 한 사람이 여가 시간에 개발합니다. QOwnNotes에는 별도의 Android 앱도 있지만 이 리뷰에서는 다루지 않습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "QOwnNotes"
        ],
        rows: [
          {
            "항목": "버전",
            QOwnNotes: "27.1.0"
          },
          {
            "항목": "공개일",
            QOwnNotes: "2027년 1월 1일"
          },
          {
            "항목": "최근 업데이트",
            QOwnNotes: "2027년 1월 1일 릴리스 27.1.0"
          },
          {
            "항목": "라이선스",
            QOwnNotes: "GPL-2.0"
          },
          {
            "항목": "플랫폼",
            QOwnNotes: "Windows, macOS, Linux"
          },
          {
            "항목": "가격",
            QOwnNotes: "무료(후원 가능)"
          },
          {
            "항목": "개발자",
            QOwnNotes: "Patrizio Bekerle(웹사이트에 표기)"
          }
        ]
      },
      whatIs: {
        id: "what-is-qownnotes",
        title: "QOwnNotes가 하는 일",
        content: [
          "**QOwnNotes는 단순한 파일로 동작하는 Markdown 노트패드이자 할 일 관리자입니다.** 웹사이트에 따르면 모든 노트는 벤더 종속 없이 일반 텍스트 Markdown 파일로 내 컴퓨터에 저장되며 Nextcloud, ownCloud 또는 다른 파일 동기화 도구로 동기화할 수 있습니다.",
          "스크립트로 확장할 수 있습니다. 스크립트 저장소에는 AI Autocompletion과 AI Text Tool 등이 있으며, 선택한 AI 모델로 현재 선택한 텍스트를 이어 쓰거나 요약, 번역, 문법 교정 같은 처리를 합니다.",
          "AI는 도구 모음이나 편집 메뉴에서 켜고 AI 설정에 API 키를 입력합니다. 문서에 따르면 API 키는 암호화되어 저장됩니다."
        ]
      },
      setup: {
        id: "setup",
        title: "설정 방법",
        content: [
          "**다음 순서로 AI를 켭니다.** 켜기 전까지 AI는 꺼져 있습니다."
        ],
        numberedItems: [
          "AI 설정을 열고 OpenRouter, Groq 또는 OpenAI API 키를 추가합니다. 키는 암호화해 저장합니다.",
          "OpenRouter는 연결 테스트를 실행합니다.",
          "AI 도구 모음이나 편집 메뉴에서 백엔드와 모델을 고르고 AI를 켭니다.",
          "로컬 모델은 스크립트 저장소에서 Ollama 또는 llama.cpp 스크립트를 설치합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        items: [
          "macOS: 유니버설 디스크 이미지는 macOS 13(Ventura) 이상이 필요하며 구형 Qt5 이미지도 제공됩니다.",
          "Windows: MSI는 관리자 권한 없이 사용자 계정에 설치되고 ZIP은 설치 없이 실행됩니다.",
          "Linux: AppImage, snap, Flatpak, 배포판 패키지. AppImage에는 커널 FUSE가 필요합니다.",
          "최소 RAM이나 GPU는 공개되어 있지 않습니다. 로컬 모델은 Ollama나 llama.cpp에서 실행되므로 모델 크기가 필요량을 정합니다."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI 백엔드와 MCP 서버",
        content: [
          "**AI는 켜기 전까지 꺼져 있으며, 내장 제공업체는 클라우드 서비스입니다.** 로컬 모델은 내장 옵션이 아니라 스크립트로 연결합니다."
        ],
        columns: [
          "옵션",
          "프로젝트의 설명"
        ],
        rows: [
          {
            "옵션": "OpenRouter",
            "프로젝트의 설명": "내장. 기본 모델은 무료 모델로만 라우팅"
          },
          {
            "옵션": "Groq와 OpenAI",
            "프로젝트의 설명": "내장. AI 설정에 API 키 입력"
          },
          {
            "옵션": "Ollama와 llama.cpp",
            "프로젝트의 설명": "스크립트 저장소의 백엔드 스크립트"
          },
          {
            "옵션": "사용자 지정 백엔드",
            "프로젝트의 설명": "스크립트 명령 script.aiComplete(prompt)"
          },
          {
            "옵션": "MCP 서버",
            "프로젝트의 설명": "HTTP와 SSE, 기본 포트 22226, Bearer 토큰"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "문단을 선택하고 AI Text Tool을 실행해 요약, 번역, 문법 수정을 합니다.",
          "AI Autocompletion은 선택한 글을 이어 씁니다.",
          "에이전트를 MCP 서버(기본 포트 22226, Bearer 토큰)에 연결하면 노트를 검색하고 읽을 수 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "macOS에서 개발자를 확인할 수 없다고 하면 앱을 오른쪽 클릭해 ‘열기’를 고르거나 보안 설정에서 ‘그래도 열기’를 사용합니다.",
          "Windows ZIP을 쓰기 권한이 없는 폴더에 풀면 내장 업데이터가 실패합니다.",
          "macOS용 Qt5 이미지는 내장 업데이터를 쓸 수 없어 새 버전을 직접 내려받아야 합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**QOwnNotes는 AI에 보낸 노트 텍스트가 제공업체로 전송된다고 밝히며, 프로젝트 FAQ는 사용 지표가 기본으로 켜져 있다고 설명합니다.** 웹사이트에는 개인정보 페이지도 운영자 정보 페이지도 없습니다."
        ],
        items: [
          "AI 문서에 따르면 AI에 보낸 노트 텍스트는 OpenRouter와 선택한 모델 제공업체로 전송되며, 민감한 노트를 보내기 전에 각 업체의 개인정보 정책을 확인하라고 안내합니다.",
          "MCP 서버는 선택형이며 Bearer 토큰을 사용하고 search_notes와 fetch_note를 제공합니다. 토큰을 가지고 포트에 접근할 수 있는 사람은 이를 통해 노트를 읽을 수 있습니다.",
          "FAQ에 따르면 익명화된 지표는 자체 호스팅 Matomo 서버로 전송되고 기본으로 켜져 있으며 환영 대화상자나 설정에서 끌 수 있습니다. 노트 텍스트와 노트 이름은 수집하지 않는다고 합니다.",
          "PRIVACY.md는 GitHub 저장소만 다루며 회사나 주소 정보는 없습니다.",
          "AI 문서에는 노트에 대한 시맨틱 검색이나 노트와의 채팅이 설명되어 있지 않습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "QOwnNotes와 대안 비교",
        content: [
          "디렉터리에는 다음 노트 도구도 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "QOwnNotes",
            "이럴 때 선택": "Nextcloud 동기화와 선택형 AI를 갖춘, 단순한 파일의 Markdown 노트가 필요할 때",
            "가격": "무료, GPL-2.0"
          },
          {
            "도구": "[Trilium Notes](/ko/power-local-llm/trilium-notes-review)",
            "이럴 때 선택": "스크립트와 자체 호스팅 옵션이 있는 계층형 노트 앱이 필요할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[Logseq](/ko/power-local-llm/logseq-review)",
            "이럴 때 선택": "블록 참조를 갖춘 아웃라이너가 필요할 때",
            "가격": "앱 무료, 동기화 유료, AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "QOwnNotes는 무료입니까?",
            a: "네. 웹사이트는 무료 오픈소스라고 설명하며 코드는 GPL-2.0이고 프로젝트는 후원을 받습니다."
          },
          {
            q: "QOwnNotes는 로컬 AI 모델을 쓸 수 있습니까?",
            a: "문서에 따르면 내장된 OpenRouter, Groq, OpenAI 외에 Ollama와 llama.cpp 백엔드가 스크립트 저장소의 스크립트로 제공됩니다."
          },
          {
            q: "MCP 서버는 무엇을 합니까?",
            a: "외부 AI 에이전트가 HTTP와 SSE, Bearer 토큰으로 연결해 노트를 검색하고 이름이나 ID로 노트를 가져올 수 있게 합니다. 기본 포트는 22226입니다."
          },
          {
            q: "QOwnNotes는 사용 데이터를 수집합니까?",
            a: "프로젝트 FAQ에 따르면 운영 체제와 버전 같은 익명화된 지표가 기본으로 자체 호스팅 Matomo 서버에 전송되며, 노트 텍스트와 노트 이름은 포함되지 않고 끌 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "QOwnNotes는 Markdown 노트를 내 컴퓨터의 단순한 파일로 두고 Nextcloud 등 파일 동기화를 쓰며, AI를 쓸지와 어디서 쓸지를 직접 정하려는 사람에게 맞습니다.",
          "유의할 점: 내장 AI 제공업체는 클라우드 서비스이고, 로컬 모델에는 스크립트가 필요하며, 지표가 기본으로 켜져 있고, 앱에 개인정보 페이지가 없으며, 개발이 주로 한 사람에게 의존합니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[프로젝트 웹사이트](https://www.qownnotes.org) — 개념과 기능.",
          "[설치 페이지](https://www.qownnotes.org/installation/) — 플랫폼과 패키지.",
          "[AI 문서](https://www.qownnotes.org/editor/ai.html) — 제공업체, 스크립트, MCP 서버.",
          "[GitHub 저장소](https://github.com/pbek/QOwnNotes) — README와 라이선스.",
          "[PRIVACY.md](https://github.com/pbek/QOwnNotes/blob/main/PRIVACY.md) — 저장소 개인정보 정책.",
          "[Releases](https://github.com/pbek/QOwnNotes/releases) — 버전 27.1.0과 파일."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Obsidian·Logseq AI 플러그인](/ko/power-local-llm/obsidian-logseq-ai-plugins) — 단순한 파일 노트 도구에서의 AI.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
