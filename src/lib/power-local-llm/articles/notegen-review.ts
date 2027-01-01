// NoteGen Review: GPL-3.0 local-first Markdown notes app for desktop and mobile with AI providers the user configures
// Slug: notegen-review
// Facts read 2026-12-22 from the GitHub repository codexu/note-gen (README, LICENSE, GitHub API, release v0.41.0, messages folder) and notegen.top (home page, documentation pages for privacy and data, model configuration, audio, platform compatibility, sync, business). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release v0.41.0 on 2026-12-14, last commit on dev 2026-12-21).
// HQ flag unset: the documentation names no company address or country and no separate privacy policy or terms page was found.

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
    heroImage: "/images/notegen-review-hero-en.webp",
    title: "NoteGen Review: Capture Now, Organize Into Markdown Later",
    seoTitle: "NoteGen Review: Capture Now, Organize Into Markdown Later",
    intro: "NoteGen is a free, GPL-3.0 notes app that keeps notes as Markdown files in a workspace you choose and adds capture, search and AI organization around them. It runs on Windows, macOS and Linux, with Android and iOS builds in alpha. This review covers install, AI options, sync and privacy.",
    metaDescription: "NoteGen is a free GPL-3.0 app that saves text, voice, screenshots and links first, then turns them into Markdown notes with AI you choose, Ollama included.",
    twitterDescription: "NoteGen review: capture first, organize later into plain Markdown files, with the AI provider you configure. Free under GPL-3.0.",
    audience: "People who want notes kept as plain Markdown files with optional AI organization, and who want to know which features send data to a model provider or a sync service.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "notegen review",
    targetKeywords: [
      "notegen review",
      "notegen ai note taking",
      "local-first markdown notes app",
      "markdown notes with ollama",
      "open source ai notes app"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NoteGen lets you save text, voice, screenshots and links first and turn the chosen records into a Markdown note later.** It is free under GPL-3.0, keeps notes as files in a folder you choose, and uses the AI providers you configure, including Ollama or LM Studio.",
    quickAnswerTop: {
      en: {
        question: "Does NoteGen run its AI on my own machine?",
        answer: "Only if you point it at a local model. According to the documentation, NoteGen connects to OpenAI-compatible providers, with templates for Ollama and LM Studio, and it also lists built-in free online models. Online models receive the prompts, selected context, images or audio being processed. Its idea is capture first, organize later: notes end up as Markdown, per the project.",
        bullets: [
          "GPL-3.0 licence; free; developed in the codexu/note-gen repository.",
          "Windows, macOS and Linux builds are labelled Beta; Android and iOS are labelled Alpha.",
          "Latest release: v0.43.0, published on 27 December 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get NoteGen",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-notegen"
      },
      {
        label: "Set Up NoteGen",
        anchor: "setup"
      },
      {
        label: "AI, Sync and Limits",
        anchor: "ai-sync-and-limits"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Data",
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
            text: "NoteGen is a free, GPL-3.0 local-first Markdown notes app for desktop and mobile that organizes captured records into notes with an AI provider you configure."
          },
          {
            type: "plain-terms",
            text: "You save text, voice, screenshots and links as records, pick the ones that belong together, and a model you set up turns them into a Markdown note. The notes stay ordinary files in your workspace."
          }
        ],
        items: [
          "Licence: GPL-3.0; price: free; the README lists no paid tier.",
          "Desktop builds are labelled Beta, the Android APK is labelled Alpha (ARM64) and iOS is labelled Alpha on TestFlight.",
          "Notes are Markdown files in a workspace folder; records, chats and memories are stored in local SQLite databases.",
          "AI uses OpenAI-compatible providers you configure, including templates for Ollama and LM Studio; online providers receive what you send.",
          "Latest release: v0.43.0, published on 27 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, release notes and documentation. PromptQuorum has not installed or tested NoteGen."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get NoteGen",
        content: [
          "**Download NoteGen from the project site or GitHub Releases, then choose a workspace folder for your Markdown files.** The v0.43.0 release lists Windows, macOS and Linux installers and an Android APK, and the README points iOS users to TestFlight."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Project site",
            Link: "[notegen.top](https://notegen.top/en)"
          },
          {
            Item: "Source code",
            Link: "[NoteGen on GitHub](https://github.com/codexu/note-gen)"
          },
          {
            Item: "Releases",
            Link: "[Releases](https://github.com/codexu/note-gen/releases)"
          },
          {
            Item: "Documentation",
            Link: "[Documentation](https://notegen.top/en/docs)"
          },
          {
            Item: "Privacy and data page",
            Link: "[Privacy and data](https://notegen.top/en/docs/privacy)"
          },
          {
            Item: "Self-hosting guide",
            Link: "[Self-hosting guide](https://notegen.top/en/docs/self-hosted)"
          }
        ],
        note: "The README labels Windows, macOS and Linux as Beta, Android as Alpha (ARM64) and iOS as Alpha. It says LLM Wiki and NoteGen Sync are available only in client versions that show these options."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "NoteGen"
        ],
        rows: [
          {
            Attribute: "Version",
            NoteGen: "v0.43.0"
          },
          {
            Attribute: "Released",
            NoteGen: "27 December 2026"
          },
          {
            Attribute: "Last commit on dev",
            NoteGen: "27 December 2026"
          },
          {
            Attribute: "Licence",
            NoteGen: "GPL-3.0"
          },
          {
            Attribute: "Platform",
            NoteGen: "Windows, macOS, Linux; Android and iOS (alpha)"
          },
          {
            Attribute: "Price",
            NoteGen: "Free"
          },
          {
            Attribute: "Interface languages",
            NoteGen: "English, Chinese (repository files)"
          }
        ]
      },
      whatIs: {
        id: "what-is-notegen",
        title: "What NoteGen Does",
        content: [
          "**NoteGen separates capturing from organizing: you save records first, then turn selected records into a structured Markdown note.** According to the README, records can be text, voice recordings, screenshots, images, links, files or todos, and organization uses a template or your own instruction.",
          "Beyond notes, the README lists a canvas for flowcharts and mind maps, LLM Wiki summaries built from selected notes, an Agent mode, MCP servers, installable Skills, memories and a plugin system.",
          "Search combines keyword and fuzzy matching and, when RAG is enabled, vector search with an embedding model and an optional reranker."
        ]
      },
      setup: {
        id: "setup",
        title: "Set Up NoteGen",
        numberedItems: [
          "Download NoteGen from [notegen.top](https://notegen.top/en/download) for your platform.",
          "Choose a workspace folder for your Markdown files.",
          "Add a first record or create a note directly.",
          "When you want AI features, add a provider under model settings; start from the Ollama or LM Studio template for a local model."
        ]
      },
      details: {
        id: "ai-sync-and-limits",
        title: "AI, Sync and Limits",
        content: [
          "**The documentation lists which NoteGen features connect to external services and what data each may send.** Models, sync and image hosting are configured separately, and update checks and anonymous startup analytics are listed as separate items."
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "AI models",
            "What the project says": "OpenAI-compatible providers; templates for ChatGPT, Gemini, Ollama and LM Studio",
            Limit: "Online providers receive prompts and context"
          },
          {
            Item: "Speech",
            "What the project says": "Speech-to-text and text-to-speech models you add; a built-in free model does basic transcription",
            Limit: "Online speech sends audio to the provider"
          },
          {
            Item: "OCR",
            "What the project says": "System OCR on macOS; local OCR or vision models elsewhere",
            Limit: "Mobile relies on system capability or a vision model"
          },
          {
            Item: "Sync",
            "What the project says": "NoteGen Sync (beta), self-hosted server, Git, S3, WebDAV, cloud folders, iCloud Drive on iOS",
            Limit: "Options vary by platform"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Meeting notes:** record parts of the meeting, add screenshots, then organize them into one note.",
          "**Research note:** save links and reading fragments during the week and organize them on Friday.",
          "**Weekly report:** filter recent records by tag and draft the report from the selection.",
          "**Ask your material:** collect images and documents on a topic and ask questions with them as context."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Wrong base URL:** enter it up to the version segment, such as `/v1`, without `/chat/completions`.",
          "**Local server not reachable:** Ollama or LM Studio must be running and reachable from the device that runs NoteGen.",
          "**Overwriting in a sync conflict:** replacing local or remote data can discard unsynced changes; merge or back up first.",
          "**Command-based MCP servers on a phone:** mobile supports HTTP MCP only."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Data",
        content: [
          "**Notes, records, chats and memories are stored locally by default, and network transfers depend on the features you enable.**"
        ],
        items: [
          "The documentation says local features work without signing in and that Markdown files live in the workspace you choose.",
          "Built-in free or custom online models, LLM Wiki, knowledge-base answers, web search and MCP tools send text or context to the configured provider, according to the documentation.",
          "The documentation lists anonymous startup analytics sent to NoteGen's Aptabase endpoint with a session ID, operating system, locale and app version, and says it contains no note content, file names or AI chats.",
          "Update checks send version and platform metadata to the NoteGen download service or GitHub.",
          "Self-hosted sync requires an account on the instance; by default the service manages the keys and can recover content keys, according to the documentation.",
          "PromptQuorum found no separate privacy policy or terms page on the website."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NoteGen vs. Alternatives",
        content: [
          "These notes apps with AI features are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "NoteGen",
            "Pick it when": "You want plain Markdown files, a capture inbox and AI you configure yourself",
            Price: "Free"
          },
          {
            Tool: "[AppFlowy](/power-local-llm/appflowy-review)",
            "Pick it when": "You want a Notion-style workspace with databases and projects",
            Price: "Free; paid plans"
          },
          {
            Tool: "[Logseq](/power-local-llm/logseq-review)",
            "Pick it when": "You want an outliner with linked notes",
            Price: "Free; paid sync"
          },
          {
            Tool: "[AFFiNE](/power-local-llm/affine-review)",
            "Pick it when": "You want docs, whiteboard and databases in one workspace",
            Price: "Free; paid plans"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is NoteGen free?",
            a: "Yes. The repository is GPL-3.0 licensed and the README lists no paid tier. Model providers, sync services and image hosts you choose may charge for their own services."
          },
          {
            q: "Which platforms does NoteGen support?",
            a: "The v0.43.0 release includes Windows, macOS and Linux installers and an Android ARM64 APK, and iOS builds are on TestFlight. The README labels desktop as Beta and Android and iOS as Alpha."
          },
          {
            q: "Can NoteGen use local models?",
            a: "Yes, according to the documentation: you can connect OpenAI-compatible local services such as Ollama and LM Studio. Features that use online providers send data to those providers."
          },
          {
            q: "Where are my notes stored?",
            a: "As Markdown files in the workspace you choose, with records, chats and memories in local SQLite databases, according to the documentation. Sync providers such as Git, S3 or WebDAV copy data only when you enable them."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "NoteGen suits people who want notes as plain Markdown files with a capture inbox and AI organization that they connect themselves, including local model servers.",
          "The reservations: the apps are labelled Beta or Alpha, the repository's interface files cover English and Chinese only, a built-in free online model sits next to the local options and no separate privacy policy was found."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/codexu/note-gen) — README and licence.",
          "[Releases](https://github.com/codexu/note-gen/releases) — release v0.43.0.",
          "[Privacy and data](https://notegen.top/en/docs/privacy) — what is stored locally and what uses the network.",
          "[Model configuration](https://notegen.top/en/docs/settings/model-config) — providers, local templates and model types.",
          "[Platform compatibility](https://notegen.top/en/docs/reference/platform-compatibility) — feature differences across desktop, Android and iOS.",
          "[Self-hosting guide](https://notegen.top/en/docs/self-hosted) — self-hosted sync service."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local AI Knowledge and Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared) — notes, search and document tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://notegen.top",
    nugget: {
      angle: "capture first, organize later",
      fact: "NoteGen saves text, voice, screenshots and links as records and later organizes the selected ones into a Markdown note, per the README.",
      sourceUrl: "https://github.com/codexu/note-gen",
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
    heroImage: "/images/notegen-review-hero-de.webp",
    title: "NoteGen Rezension: erst sammeln, dann in Markdown ordnen",
    seoTitle: "NoteGen Rezension: erst sammeln, dann in Markdown ordnen",
    intro: "NoteGen ist eine kostenlose Notiz-App unter GPL-3.0, die Notizen als Markdown-Dateien in einem von Ihnen gewählten Arbeitsordner speichert und Erfassung, Suche und KI-Ordnung darum legt. Sie läuft unter Windows, macOS und Linux, Android- und iOS-Versionen sind in der Alpha-Phase. Die Rezension behandelt Installation, KI-Optionen, Sync und Datenschutz.",
    metaDescription: "NoteGen ist eine kostenlose GPL-3.0-App: erst Text, Sprache, Screenshots und Links sichern, dann per KI Ihrer Wahl, auch Ollama, als Markdown ordnen.",
    twitterDescription: "NoteGen Rezension: erst erfassen, später zu Markdown-Dateien ordnen, mit dem KI-Anbieter Ihrer Wahl. Kostenlos unter GPL-3.0.",
    audience: "Menschen, die Notizen als einfache Markdown-Dateien mit optionaler KI-Ordnung führen wollen und wissen möchten, welche Funktionen Daten an einen Modellanbieter oder Sync-Dienst senden.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "notegen review",
    targetKeywords: [
      "notegen rezension",
      "notegen ki notizen",
      "lokale markdown notiz app",
      "markdown notizen mit ollama",
      "open source ki notiz app"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit NoteGen sichern Sie zuerst Text, Sprache, Screenshots und Links und machen später aus den gewählten Einträgen eine Markdown-Notiz.** Die App ist unter GPL-3.0 kostenlos, speichert Notizen als Dateien in einem Ordner Ihrer Wahl und nutzt die von Ihnen eingerichteten KI-Anbieter, auch Ollama oder LM Studio.",
    quickAnswerTop: {
      de: {
        question: "Läuft die KI von NoteGen auf meinem eigenen Rechner?",
        answer: "Nur wenn Sie ein lokales Modell anbinden. Laut Dokumentation verbindet sich NoteGen mit OpenAI-kompatiblen Anbietern, mit Vorlagen für Ollama und LM Studio, und nennt zusätzlich eingebaute kostenlose Online-Modelle. Online-Modelle erhalten die Prompts, den gewählten Kontext, Bilder oder Audio, die verarbeitet werden. Die Idee laut Projekt: erst festhalten, später als Markdown ordnen.",
        bullets: [
          "Lizenz GPL-3.0; kostenlos; entwickelt im Repository codexu/note-gen.",
          "Builds für Windows, macOS und Linux sind als Beta gekennzeichnet; Android und iOS als Alpha.",
          "Aktuelle Version: v0.43.0, veröffentlicht am 27. Dezember 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "NoteGen holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was es leistet",
        anchor: "what-is-notegen"
      },
      {
        label: "NoteGen einrichten",
        anchor: "setup"
      },
      {
        label: "KI, Sync und Grenzen",
        anchor: "ai-sync-and-limits"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Daten",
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
            text: "NoteGen ist eine kostenlose lokale Markdown-Notiz-App unter GPL-3.0 für Desktop und Mobilgeräte, die erfasste Einträge mit einem selbst konfigurierten KI-Anbieter zu Notizen ordnet."
          },
          {
            type: "plain-terms",
            text: "Sie speichern Text, Sprache, Screenshots und Links als Einträge, wählen die zusammengehörigen aus, und ein von Ihnen eingerichtetes Modell macht daraus eine Markdown-Notiz. Die Notizen bleiben gewöhnliche Dateien in Ihrem Arbeitsordner."
          }
        ],
        items: [
          "Lizenz: GPL-3.0; Preis: kostenlos; das README nennt keine kostenpflichtige Stufe.",
          "Die Desktop-Builds sind als Beta gekennzeichnet, die Android-APK als Alpha (ARM64) und iOS als Alpha über TestFlight.",
          "Notizen sind Markdown-Dateien in einem Arbeitsordner; Einträge, Chats und Erinnerungen liegen in lokalen SQLite-Datenbanken.",
          "Die KI nutzt OpenAI-kompatible Anbieter, die Sie konfigurieren, mit Vorlagen für Ollama und LM Studio; Online-Anbieter erhalten, was Sie senden.",
          "Aktuelle Version: v0.43.0, veröffentlicht am 27. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Repository, Versionshinweise und Dokumentation. PromptQuorum hat NoteGen weder installiert noch getestet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "NoteGen beziehen",
        content: [
          "**Laden Sie NoteGen von der Projektseite oder von GitHub Releases herunter und wählen Sie dann einen Arbeitsordner für Ihre Markdown-Dateien.** Das Release v0.43.0 enthält Installer für Windows, macOS und Linux sowie eine Android-APK; für iOS verweist das README auf TestFlight."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Projektseite",
            Link: "[notegen.top](https://notegen.top/en)"
          },
          {
            Angebot: "Quellcode",
            Link: "[NoteGen on GitHub](https://github.com/codexu/note-gen)"
          },
          {
            Angebot: "Releases",
            Link: "[Releases](https://github.com/codexu/note-gen/releases)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Documentation](https://notegen.top/en/docs)"
          },
          {
            Angebot: "Seite zu Datenschutz und Daten",
            Link: "[Privacy and data](https://notegen.top/en/docs/privacy)"
          },
          {
            Angebot: "Leitfaden zum Selbsthosten",
            Link: "[Self-hosting guide](https://notegen.top/en/docs/self-hosted)"
          }
        ],
        note: "Das README kennzeichnet Windows, macOS und Linux als Beta, Android als Alpha (ARM64) und iOS als Alpha. LLM Wiki und NoteGen Sync gibt es laut README nur in Client-Versionen, die diese Optionen anzeigen."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "NoteGen"
        ],
        rows: [
          {
            Merkmal: "Version",
            NoteGen: "v0.43.0"
          },
          {
            Merkmal: "Veröffentlicht",
            NoteGen: "27. Dezember 2026"
          },
          {
            Merkmal: "Letzter Commit auf dev",
            NoteGen: "27. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            NoteGen: "GPL-3.0"
          },
          {
            Merkmal: "Plattform",
            NoteGen: "Windows, macOS, Linux; Android und iOS (Alpha)"
          },
          {
            Merkmal: "Preis",
            NoteGen: "Kostenlos"
          },
          {
            Merkmal: "Oberflächensprachen",
            NoteGen: "Englisch, Chinesisch (Repository-Dateien)"
          }
        ]
      },
      whatIs: {
        id: "what-is-notegen",
        title: "Was NoteGen leistet",
        content: [
          "**NoteGen trennt Erfassen und Ordnen: Sie speichern zuerst Einträge und machen dann aus ausgewählten Einträgen eine strukturierte Markdown-Notiz.** Laut README können Einträge Text, Sprachaufnahmen, Screenshots, Bilder, Links, Dateien oder Aufgaben sein; das Ordnen nutzt eine Vorlage oder Ihre eigene Anweisung.",
          "Außerdem nennt das README eine Leinwand für Flussdiagramme und Mindmaps, LLM-Wiki-Zusammenfassungen aus ausgewählten Notizen, einen Agent-Modus, MCP-Server, installierbare Skills, Erinnerungen und ein Plugin-System.",
          "Die Suche kombiniert Stichwort- und unscharfe Suche und, wenn RAG aktiviert ist, Vektorsuche mit einem Embedding-Modell und optionalem Reranker."
        ]
      },
      setup: {
        id: "setup",
        title: "NoteGen einrichten",
        numberedItems: [
          "NoteGen für Ihre Plattform von [notegen.top](https://notegen.top/en/download) laden.",
          "Einen Arbeitsordner für Ihre Markdown-Dateien wählen.",
          "Einen ersten Eintrag erfassen oder direkt eine Notiz anlegen.",
          "Für KI-Funktionen in den Modelleinstellungen einen Anbieter hinzufügen; für ein lokales Modell die Vorlage Ollama oder LM Studio wählen."
        ]
      },
      details: {
        id: "ai-sync-and-limits",
        title: "KI, Sync und Grenzen",
        content: [
          "**Die Dokumentation listet auf, welche NoteGen-Funktionen sich mit externen Diensten verbinden und welche Daten sie jeweils senden können.** Modelle, Sync und Bild-Hosting werden getrennt eingerichtet; Update-Prüfungen und anonyme Start-Analysen sind als eigene Punkte aufgeführt."
        ],
        columns: [
          "Punkt",
          "Aussage des Projekts",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "KI-Modelle",
            "Aussage des Projekts": "OpenAI-kompatible Anbieter; Vorlagen für ChatGPT, Gemini, Ollama und LM Studio",
            Grenze: "Online-Anbieter erhalten Prompts und Kontext"
          },
          {
            Punkt: "Sprache",
            "Aussage des Projekts": "Modelle für Spracherkennung und Sprachausgabe, die Sie hinzufügen; ein eingebautes kostenloses Modell übernimmt einfache Transkription",
            Grenze: "Online-Sprache sendet Audio an den Anbieter"
          },
          {
            Punkt: "OCR",
            "Aussage des Projekts": "System-OCR unter macOS; lokale OCR oder Vision-Modelle andernorts",
            Grenze: "Mobil gilt die Systemfunktion oder ein Vision-Modell"
          },
          {
            Punkt: "Sync",
            "Aussage des Projekts": "NoteGen Sync (Beta), eigener Server, Git, S3, WebDAV, Cloud-Ordner, iCloud Drive unter iOS",
            Grenze: "Optionen hängen von der Plattform ab"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Besprechungsnotizen:** Teile des Gesprächs aufnehmen, Screenshots ergänzen und zu einer Notiz ordnen.",
          "**Recherchenotiz:** unter der Woche Links und Lesefragmente sichern und am Freitag ordnen.",
          "**Wochenbericht:** aktuelle Einträge nach Tag filtern und den Bericht aus der Auswahl entwerfen.",
          "**Das Material befragen:** Bilder und Dokumente zu einem Thema sammeln und mit ihnen als Kontext fragen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Falsche Basis-URL:** nur bis zum Versionsteil eingeben, etwa `/v1`, ohne `/chat/completions`.",
          "**Lokaler Server nicht erreichbar:** Ollama oder LM Studio muss laufen und vom NoteGen-Gerät erreichbar sein.",
          "**Bei Sync-Konflikten überschreiben:** Das Ersetzen lokaler oder entfernter Daten kann nicht synchronisierte Änderungen verwerfen; zuerst zusammenführen oder sichern.",
          "**Befehlsbasierte MCP-Server auf dem Smartphone:** Mobil wird nur HTTP-MCP unterstützt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Daten",
        content: [
          "**Notizen, Einträge, Chats und Erinnerungen liegen standardmäßig lokal, und Netzwerkübertragungen hängen von den aktivierten Funktionen ab.**"
        ],
        items: [
          "Laut Dokumentation funktionieren lokale Funktionen ohne Anmeldung, und Markdown-Dateien liegen im gewählten Arbeitsordner.",
          "Eingebaute kostenlose oder eigene Online-Modelle, LLM Wiki, Antworten aus der Wissensbasis, Websuche und MCP-Werkzeuge senden laut Dokumentation Text oder Kontext an den konfigurierten Anbieter.",
          "Die Dokumentation nennt anonyme Start-Analysen an den Aptabase-Endpunkt von NoteGen mit Sitzungs-ID, Betriebssystem, Sprache und App-Version und sagt, sie enthielten keine Notizinhalte, Dateinamen oder KI-Chats.",
          "Update-Prüfungen senden Versions- und Plattformmetadaten an den NoteGen-Downloaddienst oder GitHub.",
          "Selbst gehosteter Sync erfordert ein Konto auf der Instanz; laut Dokumentation verwaltet der Dienst standardmäßig die Schlüssel und kann Inhaltsschlüssel wiederherstellen.",
          "PromptQuorum fand auf der Website keine eigene Datenschutzerklärung oder Nutzungsbedingungen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NoteGen im Vergleich mit Alternativen",
        content: [
          "Diese Notiz-Apps mit KI-Funktionen stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Werkzeug",
          "Wählen Sie es, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "NoteGen",
            "Wählen Sie es, wenn": "Sie einfache Markdown-Dateien, einen Erfassungs-Eingang und selbst konfigurierte KI wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[AppFlowy](/de/power-local-llm/appflowy-review)",
            "Wählen Sie es, wenn": "Sie einen Arbeitsbereich im Notion-Stil mit Datenbanken und Projekten wollen",
            Preis: "Kostenlos; bezahlte Pläne"
          },
          {
            Werkzeug: "[Logseq](/de/power-local-llm/logseq-review)",
            "Wählen Sie es, wenn": "Sie einen Outliner mit verknüpften Notizen wollen",
            Preis: "Kostenlos; bezahlter Sync"
          },
          {
            Werkzeug: "[AFFiNE](/de/power-local-llm/affine-review)",
            "Wählen Sie es, wenn": "Sie Dokumente, Whiteboard und Datenbanken in einem Arbeitsbereich wollen",
            Preis: "Kostenlos; bezahlte Pläne"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist NoteGen kostenlos?",
            a: "Ja. Das Repository steht unter GPL-3.0, und das README nennt keine kostenpflichtige Stufe. Modellanbieter, Sync-Dienste und Bild-Hosts, die Sie wählen, können für ihre eigenen Dienste Geld verlangen."
          },
          {
            q: "Welche Plattformen unterstützt NoteGen?",
            a: "Das Release v0.43.0 enthält Installer für Windows, macOS und Linux sowie eine Android-ARM64-APK; iOS-Builds gibt es über TestFlight. Das README kennzeichnet Desktop als Beta und Android sowie iOS als Alpha."
          },
          {
            q: "Kann NoteGen lokale Modelle nutzen?",
            a: "Ja, laut Dokumentation: Sie können OpenAI-kompatible lokale Dienste wie Ollama und LM Studio anbinden. Funktionen mit Online-Anbietern senden Daten an diese Anbieter."
          },
          {
            q: "Wo liegen meine Notizen?",
            a: "Laut Dokumentation als Markdown-Dateien im gewählten Arbeitsordner, Einträge, Chats und Erinnerungen in lokalen SQLite-Datenbanken. Sync-Anbieter wie Git, S3 oder WebDAV kopieren Daten nur, wenn Sie sie aktivieren."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "NoteGen eignet sich für Menschen, die Notizen als einfache Markdown-Dateien mit Erfassungs-Eingang und selbst angebundener KI-Ordnung wollen, auch mit lokalen Modellservern.",
          "Die Vorbehalte: Die Apps sind als Beta oder Alpha gekennzeichnet, die Sprachdateien im Repository decken nur Englisch und Chinesisch ab, neben den lokalen Optionen gibt es ein eingebautes kostenloses Online-Modell, und eine eigene Datenschutzerklärung wurde nicht gefunden."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/codexu/note-gen) — README und Lizenz.",
          "[Releases](https://github.com/codexu/note-gen/releases) — Release v0.43.0.",
          "[Privacy and data](https://notegen.top/en/docs/privacy) — was lokal liegt und was das Netzwerk nutzt.",
          "[Model configuration](https://notegen.top/en/docs/settings/model-config) — Anbieter, lokale Vorlagen und Modelltypen.",
          "[Platform compatibility](https://notegen.top/en/docs/reference/platform-compatibility) — Funktionsunterschiede zwischen Desktop, Android und iOS.",
          "[Self-hosting guide](https://notegen.top/en/docs/self-hosted) — selbst gehosteter Sync-Dienst."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale KI-Werkzeuge für Wissen und Suche im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared) — Notiz-, Such- und Dokumentwerkzeuge nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    },
    originalSource: "https://notegen.top"
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/notegen-review-hero-es.webp",
    title: "Reseña de NoteGen: primero capturar, luego Markdown",
    seoTitle: "Reseña de NoteGen: primero capturar, luego Markdown",
    intro: "NoteGen es una app de notas gratuita bajo GPL-3.0 que guarda las notas como archivos Markdown en un espacio de trabajo que eliges y añade captura, búsqueda y organización con IA. Funciona en Windows, macOS y Linux, con compilaciones alfa para Android e iOS. Esta reseña cubre la instalación, las opciones de IA, la sincronización y la privacidad.",
    metaDescription: "NoteGen es una app GPL-3.0 gratuita: guarda texto, voz, capturas y enlaces y ordénalos después en Markdown con la IA que elijas, Ollama incluido.",
    twitterDescription: "Reseña de NoteGen: captura primero y ordena después en archivos Markdown, con el proveedor de IA que configures. Gratis bajo GPL-3.0.",
    audience: "Personas que quieren sus notas como archivos Markdown sencillos con organización opcional por IA, y que quieren saber qué funciones envían datos a un proveedor de modelos o a un servicio de sincronización.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "notegen review",
    targetKeywords: [
      "reseña notegen",
      "notegen notas con ia",
      "app de notas markdown local",
      "notas markdown con ollama",
      "app de notas con ia de código abierto"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NoteGen permite guardar primero texto, voz, capturas y enlaces y convertir después los registros elegidos en una nota Markdown.** Es gratuita bajo GPL-3.0, guarda las notas como archivos en la carpeta que elijas y usa los proveedores de IA que configures, como Ollama o LM Studio.",
    quickAnswerTop: {
      es: {
        question: "¿NoteGen ejecuta su IA en mi propio equipo?",
        answer: "Solo si lo conectas a un modelo local. Según la documentación, NoteGen se conecta a proveedores compatibles con OpenAI, con plantillas para Ollama y LM Studio, y además menciona modelos gratuitos en línea integrados. Los modelos en línea reciben los prompts, el contexto elegido, las imágenes o el audio que se procesan. Su idea, según el proyecto: capturar primero y ordenar después en Markdown.",
        bullets: [
          "Licencia GPL-3.0; gratuita; desarrollada en el repositorio codexu/note-gen.",
          "Las compilaciones para Windows, macOS y Linux figuran como beta; Android e iOS, como alfa.",
          "Última versión: v0.43.0, publicada el 27 de diciembre de 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener NoteGen",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-notegen"
      },
      {
        label: "Configurar NoteGen",
        anchor: "setup"
      },
      {
        label: "IA, sincronización y límites",
        anchor: "ai-sync-and-limits"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores habituales",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y datos",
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
            text: "NoteGen es una app de notas Markdown local, gratuita y con licencia GPL-3.0 para escritorio y móvil que organiza los registros capturados en notas con un proveedor de IA que configuras."
          },
          {
            type: "plain-terms",
            text: "Guardas texto, voz, capturas de pantalla y enlaces como registros, eliges los que van juntos y un modelo que has configurado los convierte en una nota Markdown. Las notas siguen siendo archivos normales en tu espacio de trabajo."
          }
        ],
        items: [
          "Licencia: GPL-3.0; precio: gratis; el README no menciona ningún plan de pago.",
          "Las compilaciones de escritorio figuran como beta, el APK de Android como alfa (ARM64) e iOS como alfa en TestFlight.",
          "Las notas son archivos Markdown en una carpeta de trabajo; los registros, chats y recuerdos se guardan en bases de datos SQLite locales.",
          "La IA usa proveedores compatibles con OpenAI que configuras, con plantillas para Ollama y LM Studio; los proveedores en línea reciben lo que envías.",
          "Última versión: v0.43.0, publicada el 27 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, las notas de versión y la documentación. PromptQuorum no ha instalado ni probado NoteGen."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener NoteGen",
        content: [
          "**Descarga NoteGen desde el sitio del proyecto o desde GitHub Releases y elige una carpeta de trabajo para tus archivos Markdown.** La versión v0.43.0 incluye instaladores para Windows, macOS y Linux y un APK de Android, y el README remite a TestFlight para iOS."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio del proyecto",
            Enlace: "[notegen.top](https://notegen.top/en)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[NoteGen on GitHub](https://github.com/codexu/note-gen)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Releases](https://github.com/codexu/note-gen/releases)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Documentation](https://notegen.top/en/docs)"
          },
          {
            Elemento: "Página de privacidad y datos",
            Enlace: "[Privacy and data](https://notegen.top/en/docs/privacy)"
          },
          {
            Elemento: "Guía de autoalojamiento",
            Enlace: "[Self-hosting guide](https://notegen.top/en/docs/self-hosted)"
          }
        ],
        note: "El README indica Windows, macOS y Linux como beta, Android como alfa (ARM64) e iOS como alfa. Dice que LLM Wiki y NoteGen Sync solo están en las versiones del cliente que muestran esas opciones."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "NoteGen"
        ],
        rows: [
          {
            Atributo: "Versión",
            NoteGen: "v0.43.0"
          },
          {
            Atributo: "Publicada",
            NoteGen: "27 de diciembre de 2026"
          },
          {
            Atributo: "Último commit en dev",
            NoteGen: "27 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            NoteGen: "GPL-3.0"
          },
          {
            Atributo: "Plataforma",
            NoteGen: "Windows, macOS, Linux; Android e iOS (alfa)"
          },
          {
            Atributo: "Precio",
            NoteGen: "Gratis"
          },
          {
            Atributo: "Idiomas de la interfaz",
            NoteGen: "Inglés, chino (archivos del repositorio)"
          }
        ]
      },
      whatIs: {
        id: "what-is-notegen",
        title: "Qué hace NoteGen",
        content: [
          "**NoteGen separa capturar de organizar: primero guardas registros y después conviertes los registros elegidos en una nota Markdown estructurada.** Según el README, los registros pueden ser texto, grabaciones de voz, capturas de pantalla, imágenes, enlaces, archivos o tareas, y la organización usa una plantilla o tu propia instrucción.",
          "Además de las notas, el README menciona un lienzo para diagramas de flujo y mapas mentales, resúmenes de LLM Wiki creados a partir de notas elegidas, un modo Agent, servidores MCP, Skills instalables, recuerdos y un sistema de plugins.",
          "La búsqueda combina coincidencia por palabras clave y difusa y, con RAG activado, búsqueda vectorial con un modelo de embeddings y un reranker opcional."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar NoteGen",
        numberedItems: [
          "Descarga NoteGen para tu plataforma desde [notegen.top](https://notegen.top/en/download).",
          "Elige una carpeta de trabajo para tus archivos Markdown.",
          "Añade un primer registro o crea una nota directamente.",
          "Para usar IA, añade un proveedor en los ajustes de modelos; para un modelo local, parte de la plantilla de Ollama o LM Studio."
        ]
      },
      details: {
        id: "ai-sync-and-limits",
        title: "IA, sincronización y límites",
        content: [
          "**La documentación indica qué funciones de NoteGen se conectan a servicios externos y qué datos puede enviar cada una.** Los modelos, la sincronización y el alojamiento de imágenes se configuran por separado, y las comprobaciones de actualización y las analíticas anónimas de inicio figuran como puntos aparte."
        ],
        columns: [
          "Elemento",
          "Lo que dice el proyecto",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Modelos de IA",
            "Lo que dice el proyecto": "Proveedores compatibles con OpenAI; plantillas para ChatGPT, Gemini, Ollama y LM Studio",
            "Límite": "Los proveedores en línea reciben prompts y contexto"
          },
          {
            Elemento: "Voz",
            "Lo que dice el proyecto": "Modelos de voz a texto y de texto a voz que añades; un modelo gratuito integrado hace transcripción básica",
            "Límite": "La voz en línea envía el audio al proveedor"
          },
          {
            Elemento: "OCR",
            "Lo que dice el proyecto": "OCR del sistema en macOS; OCR local o modelos de visión en el resto",
            "Límite": "En móvil depende del sistema o de un modelo de visión"
          },
          {
            Elemento: "Sincronización",
            "Lo que dice el proyecto": "NoteGen Sync (beta), servidor propio, Git, S3, WebDAV, carpetas en la nube, iCloud Drive en iOS",
            "Límite": "Las opciones varían según la plataforma"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Notas de reunión:** graba partes de la reunión, añade capturas y organízalo todo en una nota.",
          "**Nota de investigación:** guarda enlaces y fragmentos durante la semana y ordénalos el viernes.",
          "**Informe semanal:** filtra los registros recientes por etiqueta y redacta a partir de la selección.",
          "**Preguntar a tu material:** reúne imágenes y documentos de un tema y pregunta con ellos como contexto."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales",
        items: [
          "**URL base incorrecta:** escríbela hasta el segmento de versión, como `/v1`, sin `/chat/completions`.",
          "**Servidor local inaccesible:** Ollama o LM Studio debe estar en marcha y accesible desde el equipo que ejecuta NoteGen.",
          "**Sobrescribir en un conflicto de sincronización:** reemplazar datos locales o remotos puede descartar cambios sin sincronizar; fusiona o haz copia antes.",
          "**Servidores MCP por comando en el móvil:** el móvil solo admite MCP por HTTP."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y datos",
        content: [
          "**Las notas, los registros, los chats y los recuerdos se guardan en local por defecto, y las transferencias de red dependen de las funciones que actives.**"
        ],
        items: [
          "La documentación dice que las funciones locales funcionan sin iniciar sesión y que los archivos Markdown están en el espacio de trabajo que elijas.",
          "Los modelos en línea gratuitos integrados o propios, LLM Wiki, las respuestas de la base de conocimiento, la búsqueda web y las herramientas MCP envían texto o contexto al proveedor configurado, según la documentación.",
          "La documentación menciona analíticas anónimas de inicio enviadas al endpoint de Aptabase de NoteGen con un ID de sesión, sistema operativo, idioma y versión de la app, y dice que no incluyen contenido de notas, nombres de archivo ni chats de IA.",
          "Las comprobaciones de actualización envían metadatos de versión y plataforma al servicio de descargas de NoteGen o a GitHub.",
          "La sincronización autoalojada requiere una cuenta en la instancia; según la documentación, el servicio gestiona las claves por defecto y puede recuperar las claves de contenido.",
          "PromptQuorum no encontró en el sitio web una política de privacidad ni unos términos de uso independientes."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NoteGen frente a alternativas",
        content: [
          "Estas apps de notas con funciones de IA también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "NoteGen",
            "Elígela si": "Quieres archivos Markdown sencillos, una bandeja de captura y una IA que configuras tú",
            Precio: "Gratis"
          },
          {
            Herramienta: "[AppFlowy](/es/power-local-llm/appflowy-review)",
            "Elígela si": "Quieres un espacio de trabajo al estilo Notion con bases de datos y proyectos",
            Precio: "Gratis; planes de pago"
          },
          {
            Herramienta: "[Logseq](/es/power-local-llm/logseq-review)",
            "Elígela si": "Quieres un esquematizador con notas enlazadas",
            Precio: "Gratis; sincronización de pago"
          },
          {
            Herramienta: "[AFFiNE](/es/power-local-llm/affine-review)",
            "Elígela si": "Quieres documentos, pizarra y bases de datos en un solo espacio",
            Precio: "Gratis; planes de pago"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿NoteGen es gratis?",
            a: "Sí. El repositorio tiene licencia GPL-3.0 y el README no menciona ningún plan de pago. Los proveedores de modelos, los servicios de sincronización y los alojamientos de imágenes que elijas pueden cobrar por sus propios servicios."
          },
          {
            q: "¿Qué plataformas admite NoteGen?",
            a: "La versión v0.43.0 incluye instaladores para Windows, macOS y Linux y un APK de Android ARM64, y las compilaciones de iOS están en TestFlight. El README marca el escritorio como beta y Android e iOS como alfa."
          },
          {
            q: "¿NoteGen puede usar modelos locales?",
            a: "Sí, según la documentación: puedes conectar servicios locales compatibles con OpenAI como Ollama y LM Studio. Las funciones con proveedores en línea envían datos a esos proveedores."
          },
          {
            q: "¿Dónde se guardan mis notas?",
            a: "Según la documentación, como archivos Markdown en el espacio de trabajo que elijas, con los registros, chats y recuerdos en bases de datos SQLite locales. Los proveedores de sincronización como Git, S3 o WebDAV copian datos solo cuando los activas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "NoteGen encaja con quienes quieren notas como archivos Markdown sencillos, con bandeja de captura y organización con una IA que conectan ellos mismos, incluidos servidores de modelos locales.",
          "Las reservas: las apps están en beta o alfa, los archivos de interfaz del repositorio solo cubren inglés y chino, junto a las opciones locales hay un modelo gratuito integrado en línea y no se encontró una política de privacidad independiente."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/codexu/note-gen) — README y licencia.",
          "[Releases](https://github.com/codexu/note-gen/releases) — versión v0.43.0.",
          "[Privacy and data](https://notegen.top/en/docs/privacy) — qué se guarda en local y qué usa la red.",
          "[Model configuration](https://notegen.top/en/docs/settings/model-config) — proveedores, plantillas locales y tipos de modelo.",
          "[Platform compatibility](https://notegen.top/en/docs/reference/platform-compatibility) — diferencias de funciones entre escritorio, Android e iOS.",
          "[Self-hosting guide](https://notegen.top/en/docs/self-hosted) — servicio de sincronización autoalojado."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Herramientas locales de IA para conocimiento y búsqueda, comparadas](/es/power-local-llm/local-llm-knowledge-retrieval-compared) — herramientas de notas, búsqueda y documentos lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    },
    originalSource: "https://notegen.top"
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/notegen-review-hero-fr.webp",
    title: "Avis NoteGen : capturer d’abord, trier ensuite en Markdown",
    seoTitle: "Avis NoteGen : capturer d’abord, trier ensuite en Markdown",
    intro: "NoteGen est une application de notes gratuite sous GPL-3.0 qui conserve les notes sous forme de fichiers Markdown dans un espace de travail de votre choix et y ajoute capture, recherche et organisation par IA. Elle fonctionne sous Windows, macOS et Linux, avec des versions alpha pour Android et iOS. Cet article couvre l’installation, les options d’IA, la synchronisation et la confidentialité.",
    metaDescription: "NoteGen est une app GPL-3.0 gratuite : enregistrez texte, voix, captures et liens, puis organisez-les en Markdown avec l’IA de votre choix, Ollama compris.",
    twitterDescription: "Avis NoteGen : capturer d’abord, organiser ensuite en fichiers Markdown, avec le fournisseur d’IA que vous configurez. Gratuit sous GPL-3.0.",
    audience: "Les personnes qui veulent des notes en simples fichiers Markdown avec une organisation par IA facultative, et qui veulent savoir quelles fonctions envoient des données à un fournisseur de modèles ou à un service de synchronisation.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "notegen review",
    targetKeywords: [
      "test notegen",
      "notegen notes ia",
      "application de notes markdown locale",
      "notes markdown avec ollama",
      "application de notes ia open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NoteGen permet d’enregistrer d’abord texte, voix, captures et liens, puis de transformer plus tard les éléments choisis en note Markdown.** L’application est gratuite sous GPL-3.0, conserve les notes en fichiers dans le dossier de votre choix et utilise les fournisseurs d’IA que vous configurez, dont Ollama ou LM Studio.",
    quickAnswerTop: {
      fr: {
        question: "NoteGen exécute-t-il son IA sur ma propre machine ?",
        answer: "Seulement si vous le reliez à un modèle local. Selon la documentation, NoteGen se connecte à des fournisseurs compatibles OpenAI, avec des modèles de configuration pour Ollama et LM Studio, et mentionne aussi des modèles en ligne gratuits intégrés. Les modèles en ligne reçoivent les prompts, le contexte choisi, les images ou l’audio traités. L’idée, selon le projet : capturer d’abord, organiser ensuite en Markdown.",
        bullets: [
          "Licence GPL-3.0 ; gratuit ; développé dans le dépôt codexu/note-gen.",
          "Les versions Windows, macOS et Linux sont indiquées en bêta ; Android et iOS en alpha.",
          "Dernière version : v0.43.0, publiée le 27 décembre 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir NoteGen",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce qu’il fait",
        anchor: "what-is-notegen"
      },
      {
        label: "Configurer NoteGen",
        anchor: "setup"
      },
      {
        label: "IA, synchronisation et limites",
        anchor: "ai-sync-and-limits"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et données",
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
            text: "NoteGen est une application de notes Markdown locale, gratuite et sous GPL-3.0, pour ordinateur et mobile, qui organise les entrées capturées en notes avec un fournisseur d’IA que vous configurez."
          },
          {
            type: "plain-terms",
            text: "Vous enregistrez texte, voix, captures d’écran et liens comme entrées, vous choisissez celles qui vont ensemble, et un modèle que vous avez configuré en fait une note Markdown. Les notes restent de simples fichiers dans votre espace de travail."
          }
        ],
        items: [
          "Licence : GPL-3.0 ; prix : gratuit ; le README ne mentionne aucune offre payante.",
          "Les versions de bureau sont indiquées en bêta, l’APK Android en alpha (ARM64) et iOS en alpha sur TestFlight.",
          "Les notes sont des fichiers Markdown dans un dossier de travail ; les entrées, conversations et souvenirs sont stockés dans des bases SQLite locales.",
          "L’IA utilise des fournisseurs compatibles OpenAI que vous configurez, avec des modèles pour Ollama et LM Studio ; les fournisseurs en ligne reçoivent ce que vous envoyez.",
          "Dernière version : v0.43.0, publiée le 27 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le dépôt, les notes de version et la documentation. PromptQuorum n’a ni installé ni testé NoteGen."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir NoteGen",
        content: [
          "**Téléchargez NoteGen depuis le site du projet ou GitHub Releases, puis choisissez un dossier de travail pour vos fichiers Markdown.** La version v0.43.0 propose des installateurs Windows, macOS et Linux et un APK Android, et le README renvoie vers TestFlight pour iOS."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site du projet",
            Lien: "[notegen.top](https://notegen.top/en)"
          },
          {
            "Élément": "Code source",
            Lien: "[NoteGen on GitHub](https://github.com/codexu/note-gen)"
          },
          {
            "Élément": "Versions",
            Lien: "[Releases](https://github.com/codexu/note-gen/releases)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Documentation](https://notegen.top/en/docs)"
          },
          {
            "Élément": "Page confidentialité et données",
            Lien: "[Privacy and data](https://notegen.top/en/docs/privacy)"
          },
          {
            "Élément": "Guide d’auto-hébergement",
            Lien: "[Self-hosting guide](https://notegen.top/en/docs/self-hosted)"
          }
        ],
        note: "Le README indique Windows, macOS et Linux en bêta, Android en alpha (ARM64) et iOS en alpha. Il précise que LLM Wiki et NoteGen Sync ne sont disponibles que dans les versions du client qui affichent ces options."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "NoteGen"
        ],
        rows: [
          {
            "Critère": "Version",
            NoteGen: "v0.43.0"
          },
          {
            "Critère": "Publiée le",
            NoteGen: "27 décembre 2026"
          },
          {
            "Critère": "Dernier commit sur dev",
            NoteGen: "27 décembre 2026"
          },
          {
            "Critère": "Licence",
            NoteGen: "GPL-3.0"
          },
          {
            "Critère": "Plateforme",
            NoteGen: "Windows, macOS, Linux ; Android et iOS (alpha)"
          },
          {
            "Critère": "Prix",
            NoteGen: "Gratuit"
          },
          {
            "Critère": "Langues de l’interface",
            NoteGen: "Anglais, chinois (fichiers du dépôt)"
          }
        ]
      },
      whatIs: {
        id: "what-is-notegen",
        title: "Ce que fait NoteGen",
        content: [
          "**NoteGen sépare la capture de l’organisation : vous enregistrez d’abord des entrées, puis vous transformez les entrées choisies en une note Markdown structurée.** Selon le README, les entrées peuvent être du texte, des enregistrements vocaux, des captures d’écran, des images, des liens, des fichiers ou des tâches, et l’organisation utilise un modèle ou votre propre consigne.",
          "Au-delà des notes, le README mentionne un canevas pour schémas et cartes mentales, des synthèses LLM Wiki construites à partir de notes choisies, un mode Agent, des serveurs MCP, des Skills installables, des souvenirs et un système de plugins.",
          "La recherche combine mots-clés et correspondance approximative et, avec RAG activé, une recherche vectorielle avec un modèle d’embeddings et un reranker facultatif."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurer NoteGen",
        numberedItems: [
          "Téléchargez NoteGen pour votre plateforme sur [notegen.top](https://notegen.top/en/download).",
          "Choisissez un dossier de travail pour vos fichiers Markdown.",
          "Ajoutez un premier élément ou créez directement une note.",
          "Pour l’IA, ajoutez un fournisseur dans les réglages des modèles ; pour un modèle local, partez du gabarit Ollama ou LM Studio."
        ]
      },
      details: {
        id: "ai-sync-and-limits",
        title: "IA, synchronisation et limites",
        content: [
          "**La documentation indique quelles fonctions de NoteGen se connectent à des services externes et quelles données chacune peut envoyer.** Les modèles, la synchronisation et l’hébergement d’images se configurent séparément, et les vérifications de mise à jour et les statistiques anonymes au démarrage sont listées à part."
        ],
        columns: [
          "Élément",
          "Ce que dit le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Modèles d’IA",
            "Ce que dit le projet": "Fournisseurs compatibles OpenAI ; modèles pour ChatGPT, Gemini, Ollama et LM Studio",
            Limite: "Les fournisseurs en ligne reçoivent prompts et contexte"
          },
          {
            "Élément": "Voix",
            "Ce que dit le projet": "Modèles de reconnaissance et de synthèse vocale à ajouter ; un modèle gratuit intégré fait la transcription de base",
            Limite: "La voix en ligne envoie l’audio au fournisseur"
          },
          {
            "Élément": "OCR",
            "Ce que dit le projet": "OCR système sous macOS ; OCR local ou modèles de vision ailleurs",
            Limite: "Sur mobile : fonction du système ou modèle de vision"
          },
          {
            "Élément": "Synchronisation",
            "Ce que dit le projet": "NoteGen Sync (bêta), serveur auto-hébergé, Git, S3, WebDAV, dossiers cloud, iCloud Drive sur iOS",
            Limite: "Options variables selon la plateforme"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Compte rendu :** enregistrez des passages de la réunion, ajoutez des captures, puis réunissez le tout en une note.",
          "**Note de recherche :** gardez liens et extraits pendant la semaine et organisez-les le vendredi.",
          "**Rapport hebdomadaire :** filtrez les éléments récents par étiquette et rédigez à partir de la sélection.",
          "**Interroger vos documents :** rassemblez images et fichiers sur un sujet et posez des questions avec ce contexte."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**URL de base erronée :** saisissez-la jusqu’au segment de version, par exemple `/v1`, sans `/chat/completions`.",
          "**Serveur local injoignable :** Ollama ou LM Studio doit tourner et être accessible depuis l’appareil qui exécute NoteGen.",
          "**Écraser lors d’un conflit de synchronisation :** remplacer les données locales ou distantes peut supprimer des changements non synchronisés ; fusionnez ou sauvegardez d’abord.",
          "**Serveurs MCP par commande sur téléphone :** le mobile ne gère que MCP en HTTP."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et données",
        content: [
          "**Notes, entrées, conversations et souvenirs sont stockés localement par défaut, et les transferts réseau dépendent des fonctions que vous activez.**"
        ],
        items: [
          "La documentation indique que les fonctions locales marchent sans connexion et que les fichiers Markdown se trouvent dans l’espace de travail choisi.",
          "Les modèles en ligne gratuits intégrés ou personnalisés, LLM Wiki, les réponses de la base de connaissances, la recherche web et les outils MCP envoient du texte ou du contexte au fournisseur configuré, selon la documentation.",
          "La documentation mentionne des statistiques anonymes au démarrage envoyées au point d’accès Aptabase de NoteGen avec un identifiant de session, le système, la langue et la version de l’application, et dit qu’elles ne contiennent ni contenu de notes, ni noms de fichiers, ni conversations IA.",
          "Les vérifications de mise à jour envoient des métadonnées de version et de plateforme au service de téléchargement de NoteGen ou à GitHub.",
          "La synchronisation auto-hébergée exige un compte sur l’instance ; selon la documentation, le service gère les clés par défaut et peut récupérer les clés de contenu.",
          "PromptQuorum n’a trouvé sur le site ni politique de confidentialité distincte ni conditions d’utilisation."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NoteGen face aux alternatives",
        content: [
          "Ces applications de notes avec fonctions d’IA figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "NoteGen",
            "À choisir si": "Vous voulez de simples fichiers Markdown, une boîte de capture et une IA que vous configurez vous-même",
            Prix: "Gratuit"
          },
          {
            Outil: "[AppFlowy](/fr/power-local-llm/appflowy-review)",
            "À choisir si": "Vous voulez un espace de travail façon Notion avec bases de données et projets",
            Prix: "Gratuit ; offres payantes"
          },
          {
            Outil: "[Logseq](/fr/power-local-llm/logseq-review)",
            "À choisir si": "Vous voulez un outliner avec des notes liées",
            Prix: "Gratuit ; synchronisation payante"
          },
          {
            Outil: "[AFFiNE](/fr/power-local-llm/affine-review)",
            "À choisir si": "Vous voulez documents, tableau blanc et bases de données dans un seul espace",
            Prix: "Gratuit ; offres payantes"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "NoteGen est-il gratuit ?",
            a: "Oui. Le dépôt est sous licence GPL-3.0 et le README ne mentionne aucune offre payante. Les fournisseurs de modèles, services de synchronisation et hébergeurs d’images que vous choisissez peuvent facturer leurs propres services."
          },
          {
            q: "Quelles plateformes NoteGen prend-il en charge ?",
            a: "La version v0.43.0 comprend des installateurs Windows, macOS et Linux et un APK Android ARM64, et les versions iOS passent par TestFlight. Le README indique le bureau en bêta, Android et iOS en alpha."
          },
          {
            q: "NoteGen peut-il utiliser des modèles locaux ?",
            a: "Oui, selon la documentation : vous pouvez connecter des services locaux compatibles OpenAI comme Ollama et LM Studio. Les fonctions qui utilisent des fournisseurs en ligne leur envoient des données."
          },
          {
            q: "Où sont stockées mes notes ?",
            a: "Selon la documentation, sous forme de fichiers Markdown dans l’espace de travail choisi, avec entrées, conversations et souvenirs dans des bases SQLite locales. Les fournisseurs de synchronisation comme Git, S3 ou WebDAV ne copient des données que si vous les activez."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "NoteGen convient à ceux qui veulent des notes en simples fichiers Markdown, avec une boîte de capture et une organisation par une IA qu’ils connectent eux-mêmes, y compris à des serveurs de modèles locaux.",
          "Les réserves : les applications sont en bêta ou alpha, les fichiers d’interface du dépôt ne couvrent que l’anglais et le chinois, un modèle en ligne gratuit intégré côtoie les options locales et aucune politique de confidentialité distincte n’a été trouvée."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/codexu/note-gen) — README et licence.",
          "[Releases](https://github.com/codexu/note-gen/releases) — version v0.43.0.",
          "[Privacy and data](https://notegen.top/en/docs/privacy) — ce qui est stocké en local et ce qui passe par le réseau.",
          "[Model configuration](https://notegen.top/en/docs/settings/model-config) — fournisseurs, modèles locaux et types de modèles.",
          "[Platform compatibility](https://notegen.top/en/docs/reference/platform-compatibility) — différences de fonctions entre bureau, Android et iOS.",
          "[Self-hosting guide](https://notegen.top/en/docs/self-hosted) — service de synchronisation auto-hébergé."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Outils d’IA locale pour la connaissance et la recherche comparés](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) — outils de notes, de recherche et de documents côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    },
    originalSource: "https://notegen.top"
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/notegen-review-hero-ja.webp",
    title: "NoteGenレビュー：まず記録し、あとでMarkdownに整理",
    seoTitle: "NoteGenレビュー：まず記録し、あとでMarkdownに整理",
    intro: "NoteGenは、ノートを自分で選んだ作業フォルダにMarkdownファイルとして保存し、収集・検索・AIによる整理を加える無料のGPL-3.0ノートアプリです。Windows、macOS、Linuxで動作し、AndroidとiOSはアルファ版です。このレビューでは、導入、AIの選択肢、同期、プライバシーを扱います。",
    metaDescription: "NoteGenは無料のGPL-3.0アプリ。テキスト・音声・スクリーンショット・リンクをまず保存し、Ollamaなど選んだAIで後からMarkdownのノートにまとめます。",
    twitterDescription: "NoteGenレビュー：まず記録し、あとでMarkdownファイルに整理。AIは自分で設定したプロバイダーを利用。GPL-3.0で無料。",
    audience: "ノートをシンプルなMarkdownファイルで管理し、必要ならAIで整理したい方、そしてどの機能がモデル提供元や同期サービスにデータを送るのかを知りたい方。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "notegen review",
    targetKeywords: [
      "notegen レビュー",
      "notegen aiノート",
      "ローカル markdown ノートアプリ",
      "ollama markdown ノート",
      "オープンソース aiノートアプリ"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NoteGenは、テキスト・音声・スクリーンショット・リンクをまず保存し、選んだ記録を後からMarkdownのノートにまとめられます。** GPL-3.0で無料、ノートは選んだフォルダにファイルとして保存され、OllamaやLM Studioを含む自分で設定したAIを使います。",
    quickAnswerTop: {
      ja: {
        question: "NoteGenのAIは自分のマシン上で動きますか？",
        answer: "ローカルモデルを接続した場合のみです。ドキュメントによると、NoteGenはOpenAI互換のプロバイダーに接続し、OllamaとLM Studio用のテンプレートがあるほか、内蔵の無料オンラインモデルも挙げられています。オンラインモデルには、処理するプロンプト、選択したコンテキスト、画像、音声が送られます。プロジェクトによると、まず記録し、後でMarkdownに整理する使い方が特長です。",
        bullets: [
          "ライセンスはGPL-3.0、無料。開発はcodexu/note-genリポジトリで行われています。",
          "Windows、macOS、Linux版はベータ、AndroidとiOSはアルファと表示されています。",
          "最新リリース：v0.43.0、2026年12月27日公開。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "NoteGenの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-notegen"
      },
      {
        label: "NoteGenの設定手順",
        anchor: "setup"
      },
      {
        label: "AI、同期、制限事項",
        anchor: "ai-sync-and-limits"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーとデータ",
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
            text: "NoteGenは、収集した記録を自分で設定したAIプロバイダーでノートに整理する、デスクトップとモバイル向けの無料GPL-3.0ローカル優先Markdownノートアプリです。"
          },
          {
            type: "plain-terms",
            text: "テキスト、音声、スクリーンショット、リンクを記録として保存し、まとめたいものを選ぶと、設定したモデルがMarkdownノートにします。ノートは作業フォルダ内の通常のファイルのままです。"
          }
        ],
        items: [
          "ライセンス：GPL-3.0。価格：無料。READMEに有料プランの記載はありません。",
          "デスクトップ版はベータ、Android APKはアルファ（ARM64）、iOSはTestFlightでアルファと表示されています。",
          "ノートは作業フォルダ内のMarkdownファイルで、記録・チャット・メモリはローカルのSQLiteデータベースに保存されます。",
          "AIは自分で設定するOpenAI互換プロバイダーを使い、OllamaとLM Studio用のテンプレートがあります。オンラインのプロバイダーには送信した内容が渡ります。",
          "最新リリース：v0.43.0、2026年12月27日公開。"
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリ、リリースノート、ドキュメントに基づきます。PromptQuorumはNoteGenをインストールも検証もしていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "NoteGenを入手する",
        content: [
          "**プロジェクトサイトまたはGitHub ReleasesからNoteGenをダウンロードし、Markdownファイルの作業フォルダを選びます。**v0.43.0のリリースにはWindows、macOS、Linux用のインストーラーとAndroid APKがあり、iOSについてはREADMEがTestFlightを案内しています。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "プロジェクトサイト",
            "リンク": "[notegen.top](https://notegen.top/en)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[NoteGen on GitHub](https://github.com/codexu/note-gen)"
          },
          {
            "項目": "リリース",
            "リンク": "[Releases](https://github.com/codexu/note-gen/releases)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Documentation](https://notegen.top/en/docs)"
          },
          {
            "項目": "プライバシーとデータのページ",
            "リンク": "[Privacy and data](https://notegen.top/en/docs/privacy)"
          },
          {
            "項目": "セルフホストガイド",
            "リンク": "[Self-hosting guide](https://notegen.top/en/docs/self-hosted)"
          }
        ],
        note: "READMEではWindows、macOS、Linuxがベータ、Androidがアルファ（ARM64）、iOSがアルファと表示されています。LLM WikiとNoteGen Syncは、これらのオプションが表示されるクライアントのバージョンでのみ使えるとされています。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "NoteGen"
        ],
        rows: [
          {
            "項目": "バージョン",
            NoteGen: "v0.43.0"
          },
          {
            "項目": "公開日",
            NoteGen: "2026年12月27日"
          },
          {
            "項目": "devの最終コミット",
            NoteGen: "2026年12月27日"
          },
          {
            "項目": "ライセンス",
            NoteGen: "GPL-3.0"
          },
          {
            "項目": "対応プラットフォーム",
            NoteGen: "Windows、macOS、Linux、Android・iOS（アルファ）"
          },
          {
            "項目": "価格",
            NoteGen: "無料"
          },
          {
            "項目": "画面の言語",
            NoteGen: "英語、中国語（リポジトリのファイル）"
          }
        ]
      },
      whatIs: {
        id: "what-is-notegen",
        title: "NoteGenの機能",
        content: [
          "**NoteGenは収集と整理を分けています。まず記録を保存し、あとで選んだ記録を構造化したMarkdownノートにします。**READMEによると、記録にはテキスト、音声録音、スクリーンショット、画像、リンク、ファイル、ToDoがあり、整理にはテンプレートまたは自分の指示を使います。",
          "ノートのほかに、READMEにはフローチャートやマインドマップ用のキャンバス、選んだノートから作るLLM Wikiの要約、Agentモード、MCPサーバー、インストール可能なSkills、メモリ、プラグインの仕組みが挙げられています。",
          "検索はキーワードとあいまい一致を組み合わせ、RAGを有効にすると、埋め込みモデルとオプションのリランカーによるベクトル検索も使えます。"
        ]
      },
      setup: {
        id: "setup",
        title: "NoteGenの設定手順",
        numberedItems: [
          "[notegen.top](https://notegen.top/en/download)からお使いのOS向けのNoteGenを入手します。",
          "Markdownファイルを置く作業フォルダを選びます。",
          "最初の記録を追加するか、ノートを直接作成します。",
          "AI機能を使うときはモデル設定でプロバイダーを追加します。ローカルモデルはOllamaかLM Studioのテンプレートから始めます。"
        ]
      },
      details: {
        id: "ai-sync-and-limits",
        title: "AI、同期、制限事項",
        content: [
          "**ドキュメントには、NoteGenのどの機能が外部サービスに接続し、それぞれがどのデータを送る可能性があるかが一覧されています。**モデル、同期、画像ホスティングは別々に設定し、更新確認と匿名の起動時分析は別の項目として挙げられています。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "制限"
        ],
        rows: [
          {
            "項目": "AIモデル",
            "プロジェクトの説明": "OpenAI互換のプロバイダー。ChatGPT、Gemini、Ollama、LM Studio用のテンプレートあり",
            "制限": "オンラインのプロバイダーにはプロンプトとコンテキストが渡る"
          },
          {
            "項目": "音声",
            "プロジェクトの説明": "追加する音声認識・音声合成モデル。内蔵の無料モデルが基本的な文字起こしを担当",
            "制限": "オンライン音声は音声データを提供元に送る"
          },
          {
            "項目": "OCR",
            "プロジェクトの説明": "macOSはシステムOCR、ほかはローカルOCRまたはビジョンモデル",
            "制限": "モバイルはシステム機能またはビジョンモデルに依存"
          },
          {
            "項目": "同期",
            "プロジェクトの説明": "NoteGen Sync（ベータ）、セルフホストサーバー、Git、S3、WebDAV、クラウドフォルダ、iOSのiCloud Drive",
            "制限": "選べる方法はプラットフォームで異なる"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**議事録：** 会議の要所を録音し、スクリーンショットを加えて1つのノートにまとめます。",
          "**調査ノート：** 週の間にリンクや抜き書きを保存し、金曜に整理します。",
          "**週報：** 最近の記録をタグで絞り込み、選んだ内容から下書きします。",
          "**資料に質問する：** テーマの画像や文書を集め、それを文脈にして質問します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**ベースURLの誤り：** `/v1`などのバージョン部分まで入力し、`/chat/completions`は付けません。",
          "**ローカルサーバーに接続できない：** OllamaやLM Studioが起動していて、NoteGenを動かす端末から到達できる必要があります。",
          "**同期の競合で上書きする：** ローカルやリモートの置き換えは未同期の変更を失うことがあります。先にマージかバックアップをします。",
          "**スマートフォンでコマンド型MCPを使う：** モバイルはHTTPのMCPのみ対応です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーとデータ",
        content: [
          "**ノート、記録、チャット、メモリは既定でローカルに保存され、ネットワーク通信は有効にした機能によって決まります。**"
        ],
        items: [
          "ドキュメントによると、ローカル機能はサインインなしで使え、Markdownファイルは選んだ作業フォルダに置かれます。",
          "ドキュメントによると、内蔵の無料または独自のオンラインモデル、LLM Wiki、ナレッジベースの回答、ウェブ検索、MCPツールは、設定したプロバイダーにテキストやコンテキストを送ります。",
          "ドキュメントには、セッションID、OS、ロケール、アプリのバージョンを含む匿名の起動時分析がNoteGenのAptabaseエンドポイントに送られるとあり、ノートの内容、ファイル名、AIチャットは含まれないとされています。",
          "更新確認では、バージョンとプラットフォームのメタデータがNoteGenのダウンロードサービスまたはGitHubに送られます。",
          "セルフホスト同期にはそのインスタンスのアカウントが必要です。ドキュメントによると、既定ではサービスが鍵を管理し、コンテンツ鍵を復旧できます。",
          "PromptQuorumはサイトに独立したプライバシーポリシーや利用規約を見つけられませんでした。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NoteGenと代替ツールの比較",
        content: [
          "AI機能を持つ次のノートアプリもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "こんなときに",
          "価格"
        ],
        rows: [
          {
            "ツール": "NoteGen",
            "こんなときに": "シンプルなMarkdownファイル、収集用の受信箱、自分で設定するAIがほしいとき",
            "価格": "無料"
          },
          {
            "ツール": "[AppFlowy](/ja/power-local-llm/appflowy-review)",
            "こんなときに": "データベースとプロジェクトを備えたNotion風のワークスペースがほしいとき",
            "価格": "無料、有料プランあり"
          },
          {
            "ツール": "[Logseq](/ja/power-local-llm/logseq-review)",
            "こんなときに": "リンク付きノートのアウトライナーがほしいとき",
            "価格": "無料、同期は有料"
          },
          {
            "ツール": "[AFFiNE](/ja/power-local-llm/affine-review)",
            "こんなときに": "ドキュメント、ホワイトボード、データベースを1つにまとめたいとき",
            "価格": "無料、有料プランあり"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "NoteGenは無料ですか？",
            a: "はい。リポジトリはGPL-3.0で、READMEに有料プランの記載はありません。選んだモデル提供元、同期サービス、画像ホスティングは、それぞれのサービスに料金がかかる場合があります。"
          },
          {
            q: "NoteGenはどのプラットフォームに対応していますか？",
            a: "v0.43.0のリリースにはWindows、macOS、Linux用のインストーラーとAndroid ARM64のAPKがあり、iOS版はTestFlightで提供されています。READMEではデスクトップがベータ、AndroidとiOSがアルファと表示されています。"
          },
          {
            q: "NoteGenはローカルモデルを使えますか？",
            a: "はい。ドキュメントによると、OllamaやLM StudioなどOpenAI互換のローカルサービスに接続できます。オンラインのプロバイダーを使う機能は、そのプロバイダーにデータを送ります。"
          },
          {
            q: "ノートはどこに保存されますか？",
            a: "ドキュメントによると、選んだ作業フォルダ内のMarkdownファイルとして保存され、記録、チャット、メモリはローカルのSQLiteデータベースに入ります。Git、S3、WebDAVなどの同期は、有効にした場合にのみデータをコピーします。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "NoteGenは、ノートをシンプルなMarkdownファイルで持ち、収集用の受信箱と、自分で接続するAIによる整理を使いたい方に向いています。ローカルのモデルサーバーも使えます。",
          "留意点：アプリはベータまたはアルファと表示されていること、リポジトリの画面言語ファイルは英語と中国語のみであること、ローカルの選択肢のほかに内蔵の無料オンラインモデルがあること、独立したプライバシーポリシーが見つからなかったことです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/codexu/note-gen) — READMEとライセンス。",
          "[Releases](https://github.com/codexu/note-gen/releases) — リリースv0.43.0。",
          "[Privacy and data](https://notegen.top/en/docs/privacy) — ローカルに保存されるものとネットワークを使うもの。",
          "[Model configuration](https://notegen.top/en/docs/settings/model-config) — プロバイダー、ローカル用テンプレート、モデルの種類。",
          "[Platform compatibility](https://notegen.top/en/docs/reference/platform-compatibility) — デスクトップ、Android、iOSの機能差。",
          "[Self-hosting guide](https://notegen.top/en/docs/self-hosted) — セルフホスト同期サービス。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルAIのナレッジ・検索ツール比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared) — ノート、検索、ドキュメントのツールを並べて比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    },
    originalSource: "https://notegen.top"
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/notegen-review-hero-zh.webp",
    title: "NoteGen 评测：先随手记录，再整理成 Markdown",
    seoTitle: "NoteGen 评测：先随手记录，再整理成 Markdown",
    intro: "NoteGen 是一款免费的 GPL-3.0 笔记应用，把笔记保存为你选定工作区中的 Markdown 文件，并在其基础上提供采集、搜索和 AI 整理。它可在 Windows、macOS 和 Linux 上运行，Android 和 iOS 版本处于 Alpha 阶段。本评测涵盖安装、AI 选项、同步和隐私。",
    metaDescription: "NoteGen 是免费的 GPL-3.0 应用：先保存文字、语音、截图和链接，再用你选择的 AI（含 Ollama）整理成 Markdown 笔记。",
    twitterDescription: "NoteGen 评测：先记录、后整理成 Markdown 文件，AI 服务商由你配置。GPL-3.0 免费开源。",
    audience: "希望用普通 Markdown 文件管理笔记、并可选用 AI 整理的人，以及想知道哪些功能会把数据发送给模型提供商或同步服务的人。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "notegen review",
    targetKeywords: [
      "notegen 评测",
      "notegen ai 笔记",
      "本地优先 markdown 笔记应用",
      "ollama markdown 笔记",
      "开源 ai 笔记应用"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NoteGen 让你先保存文字、语音、截图和链接，之后再把选中的记录整理成 Markdown 笔记。** 它在 GPL-3.0 下免费，笔记以文件形式保存在你选择的文件夹中，并使用你配置的 AI 服务商，包括 Ollama 或 LM Studio。",
    quickAnswerTop: {
      zh: {
        question: "NoteGen 的 AI 在我自己的电脑上运行吗？",
        answer: "只有接入本地模型时才是。根据文档，NoteGen 连接兼容 OpenAI 的提供商，提供 Ollama 和 LM Studio 的模板，同时也列出内置的免费在线模型。在线模型会收到正在处理的提示词、所选上下文、图片或音频。项目的理念是先记录、后整理成 Markdown。",
        bullets: [
          "许可证为 GPL-3.0；免费；在 codexu/note-gen 仓库中开发。",
          "Windows、macOS 和 Linux 版本标注为 Beta；Android 和 iOS 标注为 Alpha。",
          "最新版本：v0.43.0，发布于 2026年12月27日。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 NoteGen",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-notegen"
      },
      {
        label: "设置 NoteGen",
        anchor: "setup"
      },
      {
        label: "AI、同步与限制",
        anchor: "ai-sync-and-limits"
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
        label: "隐私与数据",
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
            text: "NoteGen 是面向桌面和移动端的免费 GPL-3.0 本地优先 Markdown 笔记应用，用你自行配置的 AI 提供商把采集的记录整理成笔记。"
          },
          {
            type: "plain-terms",
            text: "你把文字、语音、截图和链接保存为记录，选出属于同一主题的几条，由你设置的模型生成 Markdown 笔记。笔记仍是工作区里的普通文件。"
          }
        ],
        items: [
          "许可证：GPL-3.0；价格：免费；README 未列出付费档。",
          "桌面版标注为 Beta，Android APK 标注为 Alpha（ARM64），iOS 通过 TestFlight 标注为 Alpha。",
          "笔记是工作区文件夹中的 Markdown 文件；记录、对话和记忆保存在本地 SQLite 数据库中。",
          "AI 使用你配置的兼容 OpenAI 的提供商，含 Ollama 和 LM Studio 模板；在线提供商会收到你发送的内容。",
          "最新版本：v0.43.0，发布于 2026年12月27日。"
        ],
        callouts: [
          {
            type: "note",
            text: "本文依据代码仓库、版本说明和文档；PromptQuorum 未安装也未测试过 NoteGen。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 NoteGen",
        content: [
          "**从项目网站或 GitHub Releases 下载 NoteGen，然后为 Markdown 文件选择一个工作区文件夹。**v0.43.0 版本包含 Windows、macOS 和 Linux 安装包以及 Android APK，iOS 方面 README 指向 TestFlight。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "项目网站",
            "链接": "[notegen.top](https://notegen.top/en)"
          },
          {
            "项目": "源代码",
            "链接": "[NoteGen on GitHub](https://github.com/codexu/note-gen)"
          },
          {
            "项目": "发布页",
            "链接": "[Releases](https://github.com/codexu/note-gen/releases)"
          },
          {
            "项目": "文档",
            "链接": "[Documentation](https://notegen.top/en/docs)"
          },
          {
            "项目": "隐私与数据页面",
            "链接": "[Privacy and data](https://notegen.top/en/docs/privacy)"
          },
          {
            "项目": "自托管指南",
            "链接": "[Self-hosting guide](https://notegen.top/en/docs/self-hosted)"
          }
        ],
        note: "README 把 Windows、macOS 和 Linux 标为 Beta，Android 标为 Alpha（ARM64），iOS 标为 Alpha。README 表示 LLM Wiki 和 NoteGen Sync 仅在显示这些选项的客户端版本中可用。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "NoteGen"
        ],
        rows: [
          {
            "项目": "版本",
            NoteGen: "v0.43.0"
          },
          {
            "项目": "发布日期",
            NoteGen: "2026年12月27日"
          },
          {
            "项目": "dev 分支最新提交",
            NoteGen: "2026年12月27日"
          },
          {
            "项目": "许可证",
            NoteGen: "GPL-3.0"
          },
          {
            "项目": "平台",
            NoteGen: "Windows、macOS、Linux；Android 和 iOS（Alpha）"
          },
          {
            "项目": "价格",
            NoteGen: "免费"
          },
          {
            "项目": "界面语言",
            NoteGen: "英语、中文（仓库文件）"
          }
        ]
      },
      whatIs: {
        id: "what-is-notegen",
        title: "NoteGen 的功能",
        content: [
          "**NoteGen 把采集和整理分开：先保存记录，再把选中的记录整理成结构化的 Markdown 笔记。**根据 README，记录可以是文字、语音录音、截图、图片、链接、文件或待办，整理时使用模板或你自己的指令。",
          "除笔记外，README 还列出用于流程图和思维导图的画布、由所选笔记生成的 LLM Wiki 摘要、Agent 模式、MCP 服务器、可安装的 Skills、记忆和插件系统。",
          "搜索结合关键词和模糊匹配；启用 RAG 后，还可用嵌入模型和可选的重排序模型做向量搜索。"
        ]
      },
      setup: {
        id: "setup",
        title: "设置 NoteGen",
        numberedItems: [
          "从 [notegen.top](https://notegen.top/en/download) 下载对应平台的 NoteGen。",
          "为 Markdown 文件选择一个工作区文件夹。",
          "添加第一条记录，或直接新建笔记。",
          "需要 AI 功能时，在模型设置中添加服务商；本地模型可从 Ollama 或 LM Studio 模板开始。"
        ]
      },
      details: {
        id: "ai-sync-and-limits",
        title: "AI、同步与限制",
        content: [
          "**文档列出了 NoteGen 的哪些功能会连接外部服务，以及每项功能可能发送哪些数据。**模型、同步和图床需分别配置，更新检查和匿名启动统计则作为单独条目列出。"
        ],
        columns: [
          "项目",
          "项目的说明",
          "限制"
        ],
        rows: [
          {
            "项目": "AI 模型",
            "项目的说明": "兼容 OpenAI 的提供商；有 ChatGPT、Gemini、Ollama 和 LM Studio 模板",
            "限制": "在线提供商会收到提示词和上下文"
          },
          {
            "项目": "语音",
            "项目的说明": "可添加语音转文字和文字转语音模型；内置免费模型负责基础转写",
            "限制": "在线语音会把音频发给提供商"
          },
          {
            "项目": "OCR",
            "项目的说明": "macOS 用系统 OCR；其他平台用本地 OCR 或视觉模型",
            "限制": "移动端依赖系统功能或视觉模型"
          },
          {
            "项目": "同步",
            "项目的说明": "NoteGen Sync（Beta）、自托管服务器、Git、S3、WebDAV、云盘文件夹、iOS 上的 iCloud Drive",
            "限制": "可选方式因平台而异"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**会议纪要：** 录下会议片段、加上截图，再整理成一篇笔记。",
          "**调研笔记：** 平时保存链接和摘录，周五统一整理。",
          "**周报：** 按标签筛选近期记录，用选中内容起草。",
          "**向资料提问：** 收集某主题的图片和文档，以其为上下文提问。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**基础地址填错：** 填到版本号路径为止（如 `/v1`），不要加 `/chat/completions`。",
          "**本地服务连不上：** Ollama 或 LM Studio 须处于运行状态，且运行 NoteGen 的设备能访问到。",
          "**同步冲突时直接覆盖：** 用本地或远端数据替换可能丢掉未同步的修改，应先合并或备份。",
          "**手机上使用命令型 MCP：** 移动端只支持 HTTP 方式的 MCP。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与数据",
        content: [
          "**笔记、记录、对话和记忆默认保存在本地，网络传输取决于你启用的功能。**"
        ],
        items: [
          "文档说明，本地功能无需登录即可使用，Markdown 文件保存在你选择的工作区中。",
          "根据文档，内置的免费或自定义在线模型、LLM Wiki、知识库问答、网页搜索和 MCP 工具会把文本或上下文发送给所配置的提供商。",
          "文档列出匿名的启动统计，会把会话 ID、操作系统、语言区域和应用版本发送到 NoteGen 的 Aptabase 端点，并称其不含笔记内容、文件名或 AI 对话。",
          "更新检查会把版本和平台元数据发送给 NoteGen 下载服务或 GitHub。",
          "自托管同步需要在该实例上注册账号；根据文档，服务默认管理密钥，并可恢复内容密钥。",
          "PromptQuorum 没有在网站上找到独立的隐私政策或服务条款。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NoteGen 与替代方案对比",
        content: [
          "以下带 AI 功能的笔记应用同样收录在目录中。"
        ],
        columns: [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        rows: [
          {
            "工具": "NoteGen",
            "适合选它的情况": "你想要普通 Markdown 文件、采集收件箱和自己配置的 AI",
            "价格": "免费"
          },
          {
            "工具": "[AppFlowy](/zh/power-local-llm/appflowy-review)",
            "适合选它的情况": "你想要带数据库和项目的 Notion 风格工作区",
            "价格": "免费；有付费方案"
          },
          {
            "工具": "[Logseq](/zh/power-local-llm/logseq-review)",
            "适合选它的情况": "你想要带双向链接的大纲笔记",
            "价格": "免费；同步收费"
          },
          {
            "工具": "[AFFiNE](/zh/power-local-llm/affine-review)",
            "适合选它的情况": "你想在一个工作区里使用文档、白板和数据库",
            "价格": "免费；有付费方案"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "NoteGen 免费吗？",
            a: "免费。仓库采用 GPL-3.0 许可证，README 未列出付费档。你选择的模型提供商、同步服务和图床可能对各自的服务收费。"
          },
          {
            q: "NoteGen 支持哪些平台？",
            a: "v0.43.0 版本包含 Windows、macOS 和 Linux 安装包以及 Android ARM64 APK，iOS 版本通过 TestFlight 提供。README 把桌面版标为 Beta，Android 和 iOS 标为 Alpha。"
          },
          {
            q: "NoteGen 能用本地模型吗？",
            a: "可以，根据文档：你可以连接兼容 OpenAI 的本地服务，例如 Ollama 和 LM Studio。使用在线提供商的功能会把数据发送给这些提供商。"
          },
          {
            q: "我的笔记保存在哪里？",
            a: "根据文档，笔记以 Markdown 文件保存在你选择的工作区中，记录、对话和记忆保存在本地 SQLite 数据库里。Git、S3 或 WebDAV 等同步方式只在你启用后才会复制数据。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "NoteGen 适合想把笔记存成普通 Markdown 文件、使用采集收件箱，并用自己接入的 AI（包括本地模型服务器）来整理的人。",
          "需要注意：应用标注为 Beta 或 Alpha，仓库的界面文件只涵盖英语和中文，本地选项之外还有内置的免费在线模型，且没有找到独立的隐私政策。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/codexu/note-gen) — README 和许可证。",
          "[Releases](https://github.com/codexu/note-gen/releases) — 版本 v0.43.0。",
          "[Privacy and data](https://notegen.top/en/docs/privacy) — 哪些内容存于本地、哪些会用到网络。",
          "[Model configuration](https://notegen.top/en/docs/settings/model-config) — 提供商、本地模板和模型类型。",
          "[Platform compatibility](https://notegen.top/en/docs/reference/platform-compatibility) — 桌面、Android 和 iOS 的功能差异。",
          "[Self-hosting guide](https://notegen.top/en/docs/self-hosted) — 自托管同步服务。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 AI 知识与检索工具对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared) — 笔记、搜索和文档工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    },
    originalSource: "https://notegen.top"
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/notegen-review-hero-pt.webp",
    title: "Análise do NoteGen: capture agora, organize em Markdown",
    seoTitle: "Análise do NoteGen: capture agora, organize em Markdown",
    intro: "O NoteGen é um app de notas gratuito sob GPL-3.0 que guarda as notas como arquivos Markdown em um espaço de trabalho que você escolhe e acrescenta captura, busca e organização com IA. Roda no Windows, macOS e Linux, com versões alfa para Android e iOS. Esta análise cobre instalação, opções de IA, sincronização e privacidade.",
    metaDescription: "O NoteGen é um app GPL-3.0 gratuito: salve texto, voz, capturas e links e depois organize em Markdown com a IA que escolher, Ollama incluso.",
    twitterDescription: "Análise do NoteGen: capture primeiro e organize depois em arquivos Markdown, com o provedor de IA que você configurar. Gratuito sob GPL-3.0.",
    audience: "Pessoas que querem as notas como arquivos Markdown simples, com organização opcional por IA, e que querem saber quais recursos enviam dados a um provedor de modelos ou a um serviço de sincronização.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "notegen review",
    targetKeywords: [
      "análise notegen",
      "notegen notas com ia",
      "app de notas markdown local",
      "notas markdown com ollama",
      "app de notas com ia de código aberto"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O NoteGen permite salvar primeiro texto, voz, capturas e links e transformar depois os registros escolhidos em uma nota Markdown.** É gratuito sob GPL-3.0, guarda as notas como arquivos na pasta que você escolher e usa os provedores de IA que você configurar, como Ollama ou LM Studio.",
    quickAnswerTop: {
      pt: {
        question: "O NoteGen executa a IA na minha própria máquina?",
        answer: "Somente se você conectá-lo a um modelo local. Segundo a documentação, o NoteGen se conecta a provedores compatíveis com OpenAI, com modelos de configuração para Ollama e LM Studio, e também lista modelos online gratuitos integrados. Os modelos online recebem os prompts, o contexto escolhido, as imagens ou o áudio processados. A ideia, segundo o projeto: capturar primeiro e organizar depois em Markdown.",
        bullets: [
          "Licença GPL-3.0; gratuito; desenvolvido no repositório codexu/note-gen.",
          "As versões para Windows, macOS e Linux aparecem como beta; Android e iOS, como alfa.",
          "Última versão: v0.43.0, publicada em 27 de dezembro de 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o NoteGen",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-notegen"
      },
      {
        label: "Configurar o NoteGen",
        anchor: "setup"
      },
      {
        label: "IA, sincronização e limites",
        anchor: "ai-sync-and-limits"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e dados",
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
            text: "O NoteGen é um app de notas Markdown local, gratuito e GPL-3.0 para desktop e celular que organiza os registros capturados em notas com um provedor de IA que você configura."
          },
          {
            type: "plain-terms",
            text: "Você salva texto, voz, capturas de tela e links como registros, escolhe os que combinam e um modelo que você configurou os transforma em uma nota Markdown. As notas continuam sendo arquivos comuns no seu espaço de trabalho."
          }
        ],
        items: [
          "Licença: GPL-3.0; preço: grátis; o README não lista plano pago.",
          "As versões de desktop aparecem como beta, o APK do Android como alfa (ARM64) e o iOS como alfa no TestFlight.",
          "As notas são arquivos Markdown em uma pasta de trabalho; registros, conversas e memórias ficam em bancos SQLite locais.",
          "A IA usa provedores compatíveis com OpenAI que você configura, com modelos para Ollama e LM Studio; os provedores online recebem o que você envia.",
          "Última versão: v0.43.0, publicada em 27 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no repositório, nas notas de versão e na documentação. A PromptQuorum não instalou nem testou o NoteGen."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o NoteGen",
        content: [
          "**Baixe o NoteGen no site do projeto ou no GitHub Releases e escolha uma pasta de trabalho para seus arquivos Markdown.** A versão v0.43.0 inclui instaladores para Windows, macOS e Linux e um APK do Android, e o README indica o TestFlight para iOS."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site do projeto",
            Link: "[notegen.top](https://notegen.top/en)"
          },
          {
            Item: "Código-fonte",
            Link: "[NoteGen on GitHub](https://github.com/codexu/note-gen)"
          },
          {
            Item: "Versões",
            Link: "[Releases](https://github.com/codexu/note-gen/releases)"
          },
          {
            Item: "Documentação",
            Link: "[Documentation](https://notegen.top/en/docs)"
          },
          {
            Item: "Página de privacidade e dados",
            Link: "[Privacy and data](https://notegen.top/en/docs/privacy)"
          },
          {
            Item: "Guia de auto-hospedagem",
            Link: "[Self-hosting guide](https://notegen.top/en/docs/self-hosted)"
          }
        ],
        note: "O README marca Windows, macOS e Linux como beta, Android como alfa (ARM64) e iOS como alfa. Diz que o LLM Wiki e o NoteGen Sync só estão nas versões do cliente que mostram essas opções."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "NoteGen"
        ],
        rows: [
          {
            Atributo: "Versão",
            NoteGen: "v0.43.0"
          },
          {
            Atributo: "Publicada em",
            NoteGen: "27 de dezembro de 2026"
          },
          {
            Atributo: "Último commit na dev",
            NoteGen: "27 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            NoteGen: "GPL-3.0"
          },
          {
            Atributo: "Plataforma",
            NoteGen: "Windows, macOS, Linux; Android e iOS (alfa)"
          },
          {
            Atributo: "Preço",
            NoteGen: "Grátis"
          },
          {
            Atributo: "Idiomas da interface",
            NoteGen: "Inglês, chinês (arquivos do repositório)"
          }
        ]
      },
      whatIs: {
        id: "what-is-notegen",
        title: "O que o NoteGen faz",
        content: [
          "**O NoteGen separa capturar de organizar: você salva registros primeiro e depois transforma os registros escolhidos em uma nota Markdown estruturada.** Segundo o README, os registros podem ser texto, gravações de voz, capturas de tela, imagens, links, arquivos ou tarefas, e a organização usa um modelo ou a sua própria instrução.",
          "Além das notas, o README lista uma tela para fluxogramas e mapas mentais, resumos do LLM Wiki feitos a partir de notas escolhidas, um modo Agent, servidores MCP, Skills instaláveis, memórias e um sistema de plugins.",
          "A busca combina palavras-chave e correspondência aproximada e, com o RAG ativado, busca vetorial com um modelo de embeddings e um reranker opcional."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar o NoteGen",
        numberedItems: [
          "Baixe o NoteGen para sua plataforma em [notegen.top](https://notegen.top/en/download).",
          "Escolha uma pasta de trabalho para seus arquivos Markdown.",
          "Adicione um primeiro registro ou crie uma nota diretamente.",
          "Para usar IA, adicione um provedor nas configurações de modelos; para um modelo local, comece pelo modelo pronto de Ollama ou LM Studio."
        ]
      },
      details: {
        id: "ai-sync-and-limits",
        title: "IA, sincronização e limites",
        content: [
          "**A documentação lista quais recursos do NoteGen se conectam a serviços externos e quais dados cada um pode enviar.** Modelos, sincronização e hospedagem de imagens são configurados separadamente, e as verificações de atualização e as análises anônimas de inicialização aparecem como itens à parte."
        ],
        columns: [
          "Item",
          "O que o projeto diz",
          "Limite"
        ],
        rows: [
          {
            Item: "Modelos de IA",
            "O que o projeto diz": "Provedores compatíveis com OpenAI; modelos para ChatGPT, Gemini, Ollama e LM Studio",
            Limite: "Provedores online recebem prompts e contexto"
          },
          {
            Item: "Voz",
            "O que o projeto diz": "Modelos de voz para texto e texto para voz que você adiciona; um modelo gratuito integrado faz a transcrição básica",
            Limite: "A voz online envia o áudio ao provedor"
          },
          {
            Item: "OCR",
            "O que o projeto diz": "OCR do sistema no macOS; OCR local ou modelos de visão nas demais",
            Limite: "No celular depende do sistema ou de um modelo de visão"
          },
          {
            Item: "Sincronização",
            "O que o projeto diz": "NoteGen Sync (beta), servidor próprio, Git, S3, WebDAV, pastas na nuvem, iCloud Drive no iOS",
            Limite: "As opções variam conforme a plataforma"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Notas de reunião:** grave trechos, acrescente capturas e organize tudo em uma nota.",
          "**Nota de pesquisa:** salve links e trechos durante a semana e organize na sexta.",
          "**Relatório semanal:** filtre os registros recentes por etiqueta e redija a partir da seleção.",
          "**Perguntar ao material:** reúna imagens e documentos sobre um tema e pergunte com eles como contexto."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**URL base errada:** informe até o trecho da versão, como `/v1`, sem `/chat/completions`.",
          "**Servidor local inacessível:** o Ollama ou o LM Studio precisa estar rodando e acessível no computador do NoteGen.",
          "**Sobrescrever num conflito de sincronização:** substituir dados locais ou remotos pode descartar alterações não sincronizadas; mescle ou faça backup antes.",
          "**Servidores MCP por comando no celular:** o mobile aceita só MCP por HTTP."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e dados",
        content: [
          "**Notas, registros, conversas e memórias ficam armazenados localmente por padrão, e as transferências de rede dependem dos recursos que você ativa.**"
        ],
        items: [
          "A documentação diz que os recursos locais funcionam sem login e que os arquivos Markdown ficam no espaço de trabalho escolhido.",
          "Modelos online gratuitos integrados ou personalizados, LLM Wiki, respostas da base de conhecimento, busca na web e ferramentas MCP enviam texto ou contexto ao provedor configurado, segundo a documentação.",
          "A documentação cita análises anônimas de inicialização enviadas ao endpoint Aptabase do NoteGen com ID de sessão, sistema operacional, idioma e versão do app, e diz que não contêm conteúdo de notas, nomes de arquivo nem conversas de IA.",
          "As verificações de atualização enviam metadados de versão e plataforma ao serviço de download do NoteGen ou ao GitHub.",
          "A sincronização auto-hospedada exige uma conta na instância; segundo a documentação, o serviço gerencia as chaves por padrão e pode recuperar as chaves de conteúdo.",
          "A PromptQuorum não encontrou no site uma política de privacidade ou termos de uso separados."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NoteGen em comparação com alternativas",
        content: [
          "Estes apps de notas com recursos de IA também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "NoteGen",
            "Escolha se": "Você quer arquivos Markdown simples, uma caixa de captura e uma IA que você mesmo configura",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[AppFlowy](/pt/power-local-llm/appflowy-review)",
            "Escolha se": "Você quer um espaço de trabalho estilo Notion com bancos de dados e projetos",
            "Preço": "Grátis; planos pagos"
          },
          {
            Ferramenta: "[Logseq](/pt/power-local-llm/logseq-review)",
            "Escolha se": "Você quer um outliner com notas vinculadas",
            "Preço": "Grátis; sincronização paga"
          },
          {
            Ferramenta: "[AFFiNE](/pt/power-local-llm/affine-review)",
            "Escolha se": "Você quer documentos, quadro branco e bancos de dados em um só espaço",
            "Preço": "Grátis; planos pagos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O NoteGen é gratuito?",
            a: "Sim. O repositório é GPL-3.0 e o README não lista plano pago. Os provedores de modelos, serviços de sincronização e hospedagens de imagem que você escolher podem cobrar pelos próprios serviços."
          },
          {
            q: "Quais plataformas o NoteGen suporta?",
            a: "A versão v0.43.0 inclui instaladores para Windows, macOS e Linux e um APK do Android ARM64, e as versões de iOS estão no TestFlight. O README marca o desktop como beta e Android e iOS como alfa."
          },
          {
            q: "O NoteGen pode usar modelos locais?",
            a: "Sim, segundo a documentação: você pode conectar serviços locais compatíveis com OpenAI, como Ollama e LM Studio. Os recursos que usam provedores online enviam dados a esses provedores."
          },
          {
            q: "Onde ficam armazenadas as minhas notas?",
            a: "Segundo a documentação, como arquivos Markdown no espaço de trabalho escolhido, com registros, conversas e memórias em bancos SQLite locais. Provedores de sincronização como Git, S3 ou WebDAV só copiam dados quando você os ativa."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O NoteGen serve para quem quer notas como arquivos Markdown simples, com caixa de captura e organização por uma IA que a própria pessoa conecta, inclusive a servidores de modelos locais.",
          "As ressalvas: os apps estão em beta ou alfa, os arquivos de interface do repositório cobrem apenas inglês e chinês, há um modelo online gratuito integrado ao lado das opções locais e não foi encontrada uma política de privacidade separada."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/codexu/note-gen) — README e licença.",
          "[Releases](https://github.com/codexu/note-gen/releases) — versão v0.43.0.",
          "[Privacy and data](https://notegen.top/en/docs/privacy) — o que fica local e o que usa a rede.",
          "[Model configuration](https://notegen.top/en/docs/settings/model-config) — provedores, modelos locais e tipos de modelo.",
          "[Platform compatibility](https://notegen.top/en/docs/reference/platform-compatibility) — diferenças de recursos entre desktop, Android e iOS.",
          "[Self-hosting guide](https://notegen.top/en/docs/self-hosted) — serviço de sincronização auto-hospedado."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Ferramentas locais de IA para conhecimento e busca comparadas](/pt/power-local-llm/local-llm-knowledge-retrieval-compared) — ferramentas de notas, busca e documentos lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    },
    originalSource: "https://notegen.top"
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/notegen-review-hero-ar.webp",
    title: "مراجعة NoteGen: التقط الآن ونظّم لاحقًا في Markdown",
    seoTitle: "مراجعة NoteGen: التقط الآن ونظّم لاحقًا في Markdown",
    intro: "NoteGen تطبيق ملاحظات مجاني بترخيص GPL-3.0 يحفظ الملاحظات كملفات Markdown داخل مساحة عمل تختارها ويضيف إليها الالتقاط والبحث والتنظيم بالذكاء الاصطناعي. يعمل على Windows وmacOS وLinux، وإصدارا Android وiOS في مرحلة ألفا. تغطي هذه المراجعة التثبيت وخيارات الذكاء الاصطناعي والمزامنة والخصوصية.",
    metaDescription: "NoteGen تطبيق مجاني بترخيص GPL-3.0: احفظ النص والصوت واللقطات والروابط ثم نظّمها لاحقًا في Markdown بالذكاء الاصطناعي الذي تختاره ومنه Ollama.",
    twitterDescription: "مراجعة NoteGen: التقط أولًا ونظّم لاحقًا في ملفات Markdown بالمزوّد الذي تضبطه. مجاني بترخيص GPL-3.0.",
    audience: "من يريدون ملاحظاتهم كملفات Markdown بسيطة مع تنظيم اختياري بالذكاء الاصطناعي، ويريدون معرفة أي الميزات ترسل البيانات إلى مزوّد نماذج أو خدمة مزامنة.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "notegen review",
    targetKeywords: [
      "مراجعة notegen",
      "ملاحظات notegen بالذكاء الاصطناعي",
      "تطبيق ملاحظات markdown محلي",
      "ملاحظات markdown مع ollama",
      "تطبيق ملاحظات ذكاء اصطناعي مفتوح المصدر"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يتيح NoteGen حفظ النص والصوت ولقطات الشاشة والروابط أولًا، ثم تحويل السجلات المختارة لاحقًا إلى ملاحظة Markdown.** وهو مجاني بترخيص GPL-3.0، ويحفظ الملاحظات ملفاتٍ في مجلد تختاره، ويستخدم مزوّدي الذكاء الاصطناعي الذين تضبطهم، ومنهم Ollama أو LM Studio.",
    quickAnswerTop: {
      ar: {
        question: "هل يشغّل NoteGen الذكاء الاصطناعي على جهازي؟",
        answer: "فقط إذا وصلته بنموذج محلي. وفقًا للوثائق، يتصل NoteGen بمزوّدين متوافقين مع OpenAI، مع قوالب لـ Ollama وLM Studio، ويذكر أيضًا نماذج مجانية عبر الإنترنت مدمجة. تتلقى النماذج عبر الإنترنت الموجّهات والسياق المحدد والصور أو الصوت الجاري معالجتها. وفكرته بحسب المشروع: التقط أولًا ثم نظّم لاحقًا بصيغة Markdown.",
        bullets: [
          "ترخيص GPL-3.0؛ مجاني؛ يُطوَّر في مستودع codexu/note-gen.",
          "إصدارات Windows وmacOS وLinux موسومة بيتا؛ وAndroid وiOS موسومان ألفا.",
          "أحدث إصدار: v0.43.0، نُشر في 27 ديسمبر 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على NoteGen",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-notegen"
      },
      {
        label: "إعداد NoteGen",
        anchor: "setup"
      },
      {
        label: "الذكاء الاصطناعي والمزامنة والحدود",
        anchor: "ai-sync-and-limits"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والبيانات",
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
            text: "NoteGen تطبيق ملاحظات Markdown محلي أولًا ومجاني بترخيص GPL-3.0 لسطح المكتب والجوال، ينظّم السجلات الملتقطة في ملاحظات بمزوّد ذكاء اصطناعي تضبطه بنفسك."
          },
          {
            type: "plain-terms",
            text: "تحفظ النص والصوت ولقطات الشاشة والروابط كسجلات، وتختار ما يتصل ببعضه، ثم يحوّلها نموذج أعددته إلى ملاحظة Markdown. تبقى الملاحظات ملفات عادية في مساحة عملك."
          }
        ],
        items: [
          "الترخيص: GPL-3.0؛ السعر: مجاني؛ لا يذكر README أي خطة مدفوعة.",
          "إصدارات سطح المكتب موسومة بيتا، وملف APK لـ Android موسوم ألفا (ARM64)، وiOS موسوم ألفا عبر TestFlight.",
          "الملاحظات ملفات Markdown في مجلد عمل؛ أما السجلات والمحادثات والذكريات فتُخزَّن في قواعد بيانات SQLite محلية.",
          "يستخدم الذكاء الاصطناعي مزوّدين متوافقين مع OpenAI تضبطهم بنفسك، مع قوالب لـ Ollama وLM Studio؛ ويتلقى المزوّدون عبر الإنترنت ما ترسله.",
          "أحدث إصدار: v0.43.0، نُشر في 27 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند المراجعة إلى المستودع وملاحظات الإصدار والوثائق، ولم تثبّت PromptQuorum تطبيق NoteGen ولم تختبره."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على NoteGen",
        content: [
          "**نزّل NoteGen من موقع المشروع أو من GitHub Releases ثم اختر مجلد عمل لملفات Markdown.** يضم الإصدار v0.43.0 برامج تثبيت لـ Windows وmacOS وLinux وملف APK لـ Android، ويشير README إلى TestFlight لنظام iOS."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "موقع المشروع",
            "الرابط": "[notegen.top](https://notegen.top/en)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[NoteGen on GitHub](https://github.com/codexu/note-gen)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Releases](https://github.com/codexu/note-gen/releases)"
          },
          {
            "البند": "الوثائق",
            "الرابط": "[Documentation](https://notegen.top/en/docs)"
          },
          {
            "البند": "صفحة الخصوصية والبيانات",
            "الرابط": "[Privacy and data](https://notegen.top/en/docs/privacy)"
          },
          {
            "البند": "دليل الاستضافة الذاتية",
            "الرابط": "[Self-hosting guide](https://notegen.top/en/docs/self-hosted)"
          }
        ],
        note: "يصنّف README نظامي Windows وmacOS وLinux بيتا، وAndroid ألفا (ARM64)، وiOS ألفا. ويقول إن LLM Wiki وNoteGen Sync متاحان فقط في إصدارات العميل التي تعرض هذه الخيارات."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "NoteGen"
        ],
        rows: [
          {
            "البند": "الإصدار",
            NoteGen: "v0.43.0"
          },
          {
            "البند": "تاريخ النشر",
            NoteGen: "27 ديسمبر 2026"
          },
          {
            "البند": "آخر إيداع في dev",
            NoteGen: "27 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            NoteGen: "GPL-3.0"
          },
          {
            "البند": "المنصة",
            NoteGen: "Windows وmacOS وLinux؛ وAndroid وiOS (ألفا)"
          },
          {
            "البند": "السعر",
            NoteGen: "مجاني"
          },
          {
            "البند": "لغات الواجهة",
            NoteGen: "الإنجليزية والصينية (ملفات المستودع)"
          }
        ]
      },
      whatIs: {
        id: "what-is-notegen",
        title: "ما الذي يفعله NoteGen",
        content: [
          "**يفصل NoteGen بين الالتقاط والتنظيم: تحفظ السجلات أولًا ثم تحوّل السجلات المختارة إلى ملاحظة Markdown منظّمة.** وفقًا لـ README، يمكن أن تكون السجلات نصًا أو تسجيلات صوتية أو لقطات شاشة أو صورًا أو روابط أو ملفات أو مهام، ويستخدم التنظيم قالبًا أو تعليمتك الخاصة.",
          "إلى جانب الملاحظات، يذكر README لوحة للمخططات الانسيابية والخرائط الذهنية، وملخصات LLM Wiki المبنية من ملاحظات مختارة، ووضع Agent، وخوادم MCP، وSkills قابلة للتثبيت، وذكريات، ونظام إضافات.",
          "يجمع البحث بين المطابقة بالكلمات المفتاحية والمطابقة التقريبية، ومع تفعيل RAG يضيف بحثًا متجهيًا بنموذج تضمين ومُعيد ترتيب اختياري."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد NoteGen",
        numberedItems: [
          "نزّل NoteGen لمنصتك من [notegen.top](https://notegen.top/en/download).",
          "اختر مجلد عمل لملفات Markdown.",
          "أضف سجلًا أول أو أنشئ ملاحظة مباشرة.",
          "لاستخدام الذكاء الاصطناعي أضف مزوّدًا من إعدادات النماذج، وللنموذج المحلي ابدأ من قالب Ollama أو LM Studio."
        ]
      },
      details: {
        id: "ai-sync-and-limits",
        title: "الذكاء الاصطناعي والمزامنة والحدود",
        content: [
          "**تسرد الوثائق أي ميزات في NoteGen تتصل بخدمات خارجية وما البيانات التي قد ترسلها كل ميزة.** تُضبط النماذج والمزامنة واستضافة الصور كلٌّ على حدة، وتُذكر فحوص التحديث وتحليلات بدء التشغيل المجهولة كبنود مستقلة."
        ],
        columns: [
          "العنصر",
          "ما يقوله المشروع",
          "الحد"
        ],
        rows: [
          {
            "العنصر": "نماذج الذكاء الاصطناعي",
            "ما يقوله المشروع": "مزوّدون متوافقون مع OpenAI؛ قوالب لـ ChatGPT وGemini وOllama وLM Studio",
            "الحد": "المزوّدون عبر الإنترنت يتلقون الموجّهات والسياق"
          },
          {
            "العنصر": "الصوت",
            "ما يقوله المشروع": "نماذج تحويل الكلام إلى نص والنص إلى كلام التي تضيفها؛ نموذج مجاني مدمج للتفريغ الأساسي",
            "الحد": "الصوت عبر الإنترنت يرسل التسجيل إلى المزوّد"
          },
          {
            "العنصر": "التعرف الضوئي (OCR)",
            "ما يقوله المشروع": "OCR النظام على macOS؛ وOCR محلي أو نماذج رؤية في غيره",
            "الحد": "على الجوال يعتمد على قدرة النظام أو نموذج رؤية"
          },
          {
            "العنصر": "المزامنة",
            "ما يقوله المشروع": "NoteGen Sync (بيتا)، خادم مستضاف ذاتيًا، Git، S3، WebDAV، مجلدات سحابية، iCloud Drive على iOS",
            "الحد": "تختلف الخيارات حسب المنصة"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**محاضر الاجتماعات:** سجّل مقاطع من الاجتماع وأضف لقطات ثم نظّمها في ملاحظة واحدة.",
          "**ملاحظة بحث:** احفظ الروابط والمقتطفات خلال الأسبوع ونظّمها يوم الجمعة.",
          "**تقرير أسبوعي:** صفِّ السجلات الأخيرة بالوسوم واكتب المسودة من المختار.",
          "**اسأل موادك:** اجمع صورًا ومستندات حول موضوع واسأل مستخدمًا إياها سياقًا."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**عنوان أساسي خاطئ:** أدخله حتى مقطع الإصدار مثل `/v1` دون `/chat/completions`.",
          "**الخادم المحلي غير متاح:** يجب أن يعمل Ollama أو LM Studio وأن يصل إليه الجهاز الذي يشغّل NoteGen.",
          "**الاستبدال عند تعارض المزامنة:** استبدال البيانات المحلية أو البعيدة قد يُسقط تغييرات غير متزامنة، فادمج أو انسخ احتياطيًا أولًا.",
          "**خوادم MCP المعتمدة على الأوامر في الهاتف:** يدعم الهاتف MCP عبر HTTP فقط."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والبيانات",
        content: [
          "**تُخزَّن الملاحظات والسجلات والمحادثات والذكريات محليًا افتراضيًا، وتعتمد عمليات النقل عبر الشبكة على الميزات التي تفعّلها.**"
        ],
        items: [
          "تقول الوثائق إن الميزات المحلية تعمل دون تسجيل دخول وإن ملفات Markdown تقع في مساحة العمل التي تختارها.",
          "وفقًا للوثائق، ترسل النماذج المجانية المدمجة أو المخصصة عبر الإنترنت، وLLM Wiki، وإجابات قاعدة المعرفة، والبحث في الويب، وأدوات MCP نصًا أو سياقًا إلى المزوّد المضبوط.",
          "تذكر الوثائق تحليلات بدء التشغيل المجهولة المرسلة إلى نقطة Aptabase الخاصة بـ NoteGen مع معرّف جلسة ونظام التشغيل واللغة وإصدار التطبيق، وتقول إنها لا تتضمن محتوى الملاحظات ولا أسماء الملفات ولا محادثات الذكاء الاصطناعي.",
          "ترسل فحوص التحديث بيانات وصفية عن الإصدار والمنصة إلى خدمة التنزيل الخاصة بـ NoteGen أو إلى GitHub.",
          "تتطلب المزامنة المستضافة ذاتيًا حسابًا على النسخة؛ ووفقًا للوثائق تدير الخدمة المفاتيح افتراضيًا ويمكنها استرداد مفاتيح المحتوى.",
          "ولم تجد PromptQuorum على الموقع سياسة خصوصية أو شروط استخدام منفصلة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NoteGen مقابل البدائل",
        content: [
          "تطبيقات الملاحظات التالية ذات ميزات الذكاء الاصطناعي موجودة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "NoteGen",
            "اخترها إذا": "كنت تريد ملفات Markdown بسيطة وصندوق التقاط وذكاءً اصطناعيًا تضبطه بنفسك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[AppFlowy](/ar/power-local-llm/appflowy-review)",
            "اخترها إذا": "كنت تريد مساحة عمل بأسلوب Notion مع قواعد بيانات ومشاريع",
            "السعر": "مجاني؛ خطط مدفوعة"
          },
          {
            "الأداة": "[Logseq](/ar/power-local-llm/logseq-review)",
            "اخترها إذا": "كنت تريد أداة مخططات هيكلية مع ملاحظات مترابطة",
            "السعر": "مجاني؛ المزامنة مدفوعة"
          },
          {
            "الأداة": "[AFFiNE](/ar/power-local-llm/affine-review)",
            "اخترها إذا": "كنت تريد المستندات واللوح الأبيض وقواعد البيانات في مساحة واحدة",
            "السعر": "مجاني؛ خطط مدفوعة"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل NoteGen مجاني؟",
            a: "نعم. المستودع بترخيص GPL-3.0 ولا يذكر README أي خطة مدفوعة. قد يتقاضى مزوّدو النماذج وخدمات المزامنة ومضيفو الصور الذين تختارهم أجرًا مقابل خدماتهم."
          },
          {
            q: "ما المنصات التي يدعمها NoteGen؟",
            a: "يضم الإصدار v0.43.0 برامج تثبيت لـ Windows وmacOS وLinux وملف APK لـ Android بمعمارية ARM64، وتتوفر إصدارات iOS عبر TestFlight. يصنّف README سطح المكتب بيتا وAndroid وiOS ألفا."
          },
          {
            q: "هل يستطيع NoteGen استخدام نماذج محلية؟",
            a: "نعم، وفقًا للوثائق: يمكنك توصيل خدمات محلية متوافقة مع OpenAI مثل Ollama وLM Studio. الميزات التي تستخدم مزوّدين عبر الإنترنت ترسل البيانات إلى هؤلاء المزوّدين."
          },
          {
            q: "أين تُخزَّن ملاحظاتي؟",
            a: "وفقًا للوثائق، كملفات Markdown في مساحة العمل التي تختارها، مع السجلات والمحادثات والذكريات في قواعد بيانات SQLite محلية. لا ينسخ مزوّدو المزامنة مثل Git وS3 وWebDAV البيانات إلا عند تفعيلهم."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب NoteGen من يريدون ملاحظاتهم كملفات Markdown بسيطة مع صندوق التقاط وتنظيم بذكاء اصطناعي يوصلونه بأنفسهم، بما في ذلك خوادم النماذج المحلية.",
          "التحفظات: التطبيقات موسومة بيتا أو ألفا، وملفات الواجهة في المستودع تغطي الإنجليزية والصينية فقط، ويوجد نموذج مجاني مدمج عبر الإنترنت إلى جانب الخيارات المحلية، ولم تُعثر على سياسة خصوصية منفصلة."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/codexu/note-gen) — README والترخيص.",
          "[Releases](https://github.com/codexu/note-gen/releases) — الإصدار v0.43.0.",
          "[Privacy and data](https://notegen.top/en/docs/privacy) — ما يُخزَّن محليًا وما يستخدم الشبكة.",
          "[Model configuration](https://notegen.top/en/docs/settings/model-config) — المزوّدون والقوالب المحلية وأنواع النماذج.",
          "[Platform compatibility](https://notegen.top/en/docs/reference/platform-compatibility) — فروق الميزات بين سطح المكتب وAndroid وiOS.",
          "[Self-hosting guide](https://notegen.top/en/docs/self-hosted) — خدمة المزامنة المستضافة ذاتيًا."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة أدوات الذكاء الاصطناعي المحلي للمعرفة والبحث](/ar/power-local-llm/local-llm-knowledge-retrieval-compared) — أدوات الملاحظات والبحث والمستندات جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    originalSource: "https://notegen.top"
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/notegen-review-hero-ko.webp",
    title: "NoteGen 리뷰: 먼저 기록하고 나중에 Markdown으로 정리",
    seoTitle: "NoteGen 리뷰: 먼저 기록하고 나중에 Markdown으로 정리",
    intro: "NoteGen은 노트를 직접 고른 작업 폴더에 Markdown 파일로 저장하고, 수집·검색·AI 정리 기능을 더하는 무료 GPL-3.0 노트 앱입니다. Windows, macOS, Linux에서 실행되고 Android와 iOS는 알파 단계입니다. 이 리뷰는 설치, AI 선택지, 동기화, 개인정보를 다룹니다.",
    metaDescription: "NoteGen은 무료 GPL-3.0 앱입니다. 텍스트·음성·스크린샷·링크를 먼저 저장하고, Ollama 등 선택한 AI로 나중에 Markdown 노트로 정리합니다.",
    twitterDescription: "NoteGen 리뷰: 먼저 기록하고 나중에 Markdown 파일로 정리. AI 제공자는 직접 설정. GPL-3.0 무료.",
    audience: "노트를 단순한 Markdown 파일로 관리하면서 필요할 때 AI로 정리하고 싶은 분, 그리고 어떤 기능이 모델 제공자나 동기화 서비스로 데이터를 보내는지 알고 싶은 분.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "notegen review",
    targetKeywords: [
      "notegen 리뷰",
      "notegen ai 노트",
      "로컬 우선 markdown 노트 앱",
      "ollama markdown 노트",
      "오픈소스 ai 노트 앱"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NoteGen은 텍스트, 음성, 스크린샷, 링크를 먼저 저장하고 나중에 선택한 기록을 Markdown 노트로 만들 수 있습니다.** GPL-3.0으로 무료이며, 노트는 선택한 폴더에 파일로 저장되고 Ollama나 LM Studio를 포함해 직접 설정한 AI를 사용합니다.",
    quickAnswerTop: {
      ko: {
        question: "NoteGen의 AI는 내 컴퓨터에서 실행되나요?",
        answer: "로컬 모델을 연결한 경우에만 그렇습니다. 문서에 따르면 NoteGen은 OpenAI 호환 제공자에 연결하며 Ollama와 LM Studio용 템플릿이 있고, 내장 무료 온라인 모델도 언급합니다. 온라인 모델은 처리 중인 프롬프트, 선택한 컨텍스트, 이미지, 오디오를 받습니다. 프로젝트의 핵심은 먼저 기록하고 나중에 Markdown으로 정리하는 것입니다.",
        bullets: [
          "라이선스 GPL-3.0, 무료. codexu/note-gen 저장소에서 개발됩니다.",
          "Windows, macOS, Linux 빌드는 베타, Android와 iOS는 알파로 표시되어 있습니다.",
          "최신 릴리스: v0.43.0, 2026년 12월 27일 공개."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "NoteGen 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "기능",
        anchor: "what-is-notegen"
      },
      {
        label: "NoteGen 설정 방법",
        anchor: "setup"
      },
      {
        label: "AI, 동기화, 한계",
        anchor: "ai-sync-and-limits"
      },
      {
        label: "활용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 데이터",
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
            text: "NoteGen은 데스크톱과 모바일용 무료 GPL-3.0 로컬 우선 Markdown 노트 앱으로, 직접 설정한 AI 제공자로 수집한 기록을 노트로 정리합니다."
          },
          {
            type: "plain-terms",
            text: "텍스트, 음성, 스크린샷, 링크를 기록으로 저장하고 묶을 것을 고르면, 설정해 둔 모델이 Markdown 노트로 만들어 줍니다. 노트는 작업 폴더 안의 일반 파일로 남습니다."
          }
        ],
        items: [
          "라이선스: GPL-3.0, 가격: 무료. README에 유료 플랜은 나와 있지 않습니다.",
          "데스크톱 빌드는 베타, Android APK는 알파(ARM64), iOS는 TestFlight 알파로 표시되어 있습니다.",
          "노트는 작업 폴더의 Markdown 파일이며, 기록·대화·메모리는 로컬 SQLite 데이터베이스에 저장됩니다.",
          "AI는 직접 설정하는 OpenAI 호환 제공자를 사용하며 Ollama와 LM Studio용 템플릿이 있습니다. 온라인 제공자는 보낸 내용을 받습니다.",
          "최신 릴리스: v0.43.0, 2026년 12월 27일 공개."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소, 릴리스 노트, 문서를 바탕으로 합니다. PromptQuorum은 NoteGen을 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "NoteGen 받기",
        content: [
          "**프로젝트 사이트나 GitHub Releases에서 NoteGen을 내려받은 뒤 Markdown 파일을 둘 작업 폴더를 고릅니다.** v0.43.0 릴리스에는 Windows, macOS, Linux 설치 파일과 Android APK가 있고, iOS는 README가 TestFlight를 안내합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "프로젝트 사이트",
            "링크": "[notegen.top](https://notegen.top/en)"
          },
          {
            "항목": "소스 코드",
            "링크": "[NoteGen on GitHub](https://github.com/codexu/note-gen)"
          },
          {
            "항목": "릴리스",
            "링크": "[Releases](https://github.com/codexu/note-gen/releases)"
          },
          {
            "항목": "문서",
            "링크": "[Documentation](https://notegen.top/en/docs)"
          },
          {
            "항목": "개인정보와 데이터 페이지",
            "링크": "[Privacy and data](https://notegen.top/en/docs/privacy)"
          },
          {
            "항목": "셀프 호스팅 가이드",
            "링크": "[Self-hosting guide](https://notegen.top/en/docs/self-hosted)"
          }
        ],
        note: "README는 Windows, macOS, Linux를 베타, Android를 알파(ARM64), iOS를 알파로 표시합니다. LLM Wiki와 NoteGen Sync는 해당 옵션이 보이는 클라이언트 버전에서만 쓸 수 있다고 합니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "NoteGen"
        ],
        rows: [
          {
            "항목": "버전",
            NoteGen: "v0.43.0"
          },
          {
            "항목": "공개일",
            NoteGen: "2026년 12월 27일"
          },
          {
            "항목": "dev 마지막 커밋",
            NoteGen: "2026년 12월 27일"
          },
          {
            "항목": "라이선스",
            NoteGen: "GPL-3.0"
          },
          {
            "항목": "플랫폼",
            NoteGen: "Windows, macOS, Linux, Android·iOS(알파)"
          },
          {
            "항목": "가격",
            NoteGen: "무료"
          },
          {
            "항목": "화면 언어",
            NoteGen: "영어, 중국어(저장소 파일)"
          }
        ]
      },
      whatIs: {
        id: "what-is-notegen",
        title: "NoteGen이 하는 일",
        content: [
          "**NoteGen은 수집과 정리를 나눕니다. 먼저 기록을 저장하고, 나중에 고른 기록을 구조화된 Markdown 노트로 만듭니다.** README에 따르면 기록은 텍스트, 음성 녹음, 스크린샷, 이미지, 링크, 파일, 할 일이 될 수 있고, 정리에는 템플릿이나 직접 쓴 지시를 사용합니다.",
          "노트 외에도 README에는 순서도와 마인드맵용 캔버스, 선택한 노트로 만드는 LLM Wiki 요약, Agent 모드, MCP 서버, 설치 가능한 Skills, 메모리, 플러그인 시스템이 나와 있습니다.",
          "검색은 키워드와 유사 일치를 결합하며, RAG를 켜면 임베딩 모델과 선택형 리랭커를 쓰는 벡터 검색도 사용합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "NoteGen 설정 방법",
        numberedItems: [
          "[notegen.top](https://notegen.top/en/download)에서 플랫폼에 맞는 NoteGen을 내려받습니다.",
          "Markdown 파일을 둘 작업 폴더를 고릅니다.",
          "첫 기록을 추가하거나 노트를 바로 만듭니다.",
          "AI 기능을 쓰려면 모델 설정에서 제공자를 추가합니다. 로컬 모델은 Ollama 또는 LM Studio 템플릿에서 시작합니다."
        ]
      },
      details: {
        id: "ai-sync-and-limits",
        title: "AI, 동기화, 한계",
        content: [
          "**문서에는 NoteGen의 어떤 기능이 외부 서비스에 연결되고 각각 어떤 데이터를 보낼 수 있는지 정리되어 있습니다.** 모델, 동기화, 이미지 호스팅은 각각 따로 설정하며, 업데이트 확인과 익명 시작 분석은 별도 항목으로 나와 있습니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "AI 모델",
            "프로젝트 설명": "OpenAI 호환 제공자, ChatGPT·Gemini·Ollama·LM Studio 템플릿",
            "한계": "온라인 제공자는 프롬프트와 컨텍스트를 받음"
          },
          {
            "항목": "음성",
            "프로젝트 설명": "추가하는 음성 인식·음성 합성 모델, 내장 무료 모델이 기본 받아쓰기 담당",
            "한계": "온라인 음성은 오디오를 제공자에게 보냄"
          },
          {
            "항목": "OCR",
            "프로젝트 설명": "macOS는 시스템 OCR, 그 밖에는 로컬 OCR 또는 비전 모델",
            "한계": "모바일은 시스템 기능 또는 비전 모델에 의존"
          },
          {
            "항목": "동기화",
            "프로젝트 설명": "NoteGen Sync(베타), 셀프 호스팅 서버, Git, S3, WebDAV, 클라우드 폴더, iOS의 iCloud Drive",
            "한계": "선택지는 플랫폼마다 다름"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예",
        items: [
          "**회의록:** 회의의 일부를 녹음하고 스크린샷을 더해 한 노트로 정리합니다.",
          "**조사 노트:** 주중에 링크와 발췌를 모아 금요일에 정리합니다.",
          "**주간 보고:** 최근 기록을 태그로 걸러 선택한 내용으로 초안을 씁니다. 한국어 음성 전사는 연결한 STT 모델의 한국어 지원을 먼저 확인합니다.",
          "**자료에 질문하기:** 주제의 이미지와 문서를 모아 맥락으로 삼아 질문합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**잘못된 기본 URL:** `/v1` 같은 버전 경로까지만 입력하고 `/chat/completions`는 붙이지 않습니다.",
          "**로컬 서버 접속 불가:** Ollama나 LM Studio가 실행 중이고 NoteGen 기기에서 접근 가능해야 합니다.",
          "**동기화 충돌 때 덮어쓰기:** 로컬이나 원격 데이터를 바꾸면 동기화되지 않은 변경이 사라질 수 있으니 먼저 병합하거나 백업합니다.",
          "**휴대전화에서 명령 기반 MCP 사용:** 모바일은 HTTP MCP만 지원합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 데이터",
        content: [
          "**노트, 기록, 대화, 메모리는 기본적으로 로컬에 저장되며, 네트워크 전송은 켠 기능에 따라 달라집니다.**"
        ],
        items: [
          "문서에 따르면 로컬 기능은 로그인 없이 작동하며 Markdown 파일은 선택한 작업 폴더에 있습니다.",
          "문서에 따르면 내장 무료 또는 사용자 지정 온라인 모델, LLM Wiki, 지식 베이스 답변, 웹 검색, MCP 도구는 설정한 제공자에게 텍스트나 컨텍스트를 보냅니다.",
          "문서에는 세션 ID, 운영체제, 로케일, 앱 버전을 담은 익명 시작 분석이 NoteGen의 Aptabase 엔드포인트로 전송된다고 나와 있으며, 노트 내용, 파일 이름, AI 대화는 포함되지 않는다고 합니다.",
          "업데이트 확인은 버전과 플랫폼 메타데이터를 NoteGen 다운로드 서비스 또는 GitHub로 보냅니다.",
          "셀프 호스팅 동기화에는 해당 인스턴스의 계정이 필요합니다. 문서에 따르면 서비스가 기본적으로 키를 관리하며 콘텐츠 키를 복구할 수 있습니다.",
          "PromptQuorum은 사이트에서 별도의 개인정보 처리방침이나 이용 약관을 찾지 못했습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "NoteGen과 대안 비교",
        content: [
          "AI 기능이 있는 다음 노트 앱도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "NoteGen",
            "이럴 때 선택": "단순한 Markdown 파일, 수집용 받은편지함, 직접 설정하는 AI를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[AppFlowy](/ko/power-local-llm/appflowy-review)",
            "이럴 때 선택": "데이터베이스와 프로젝트가 있는 Notion 스타일 워크스페이스를 원할 때",
            "가격": "무료, 유료 플랜 있음"
          },
          {
            "도구": "[Logseq](/ko/power-local-llm/logseq-review)",
            "이럴 때 선택": "링크된 노트를 쓰는 아웃라이너를 원할 때",
            "가격": "무료, 동기화는 유료"
          },
          {
            "도구": "[AFFiNE](/ko/power-local-llm/affine-review)",
            "이럴 때 선택": "문서, 화이트보드, 데이터베이스를 한 공간에서 쓰고 싶을 때",
            "가격": "무료, 유료 플랜 있음"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "NoteGen은 무료인가요?",
            a: "네. 저장소는 GPL-3.0이며 README에 유료 플랜은 나와 있지 않습니다. 직접 고르는 모델 제공자, 동기화 서비스, 이미지 호스트는 각자의 서비스에 요금을 받을 수 있습니다."
          },
          {
            q: "NoteGen은 어떤 플랫폼을 지원하나요?",
            a: "v0.43.0 릴리스에는 Windows, macOS, Linux 설치 파일과 Android ARM64 APK가 있고 iOS 빌드는 TestFlight로 제공됩니다. README는 데스크톱을 베타, Android와 iOS를 알파로 표시합니다."
          },
          {
            q: "NoteGen은 로컬 모델을 쓸 수 있나요?",
            a: "네. 문서에 따르면 Ollama, LM Studio 같은 OpenAI 호환 로컬 서비스를 연결할 수 있습니다. 온라인 제공자를 쓰는 기능은 해당 제공자에게 데이터를 보냅니다."
          },
          {
            q: "노트는 어디에 저장되나요?",
            a: "문서에 따르면 선택한 작업 폴더의 Markdown 파일로 저장되고, 기록·대화·메모리는 로컬 SQLite 데이터베이스에 들어갑니다. Git, S3, WebDAV 같은 동기화는 켠 경우에만 데이터를 복사합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "NoteGen은 노트를 단순한 Markdown 파일로 두고, 수집용 받은편지함과 직접 연결한 AI(로컬 모델 서버 포함)로 정리하려는 분에게 맞습니다.",
          "유의할 점: 앱이 베타 또는 알파로 표시되어 있고, 저장소의 화면 언어 파일은 영어와 중국어뿐이며, 로컬 옵션 옆에 내장 무료 온라인 모델이 있고, 별도의 개인정보 처리방침을 찾지 못했습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/codexu/note-gen) — README와 라이선스.",
          "[Releases](https://github.com/codexu/note-gen/releases) — 릴리스 v0.43.0.",
          "[Privacy and data](https://notegen.top/en/docs/privacy) — 로컬에 저장되는 것과 네트워크를 쓰는 것.",
          "[Model configuration](https://notegen.top/en/docs/settings/model-config) — 제공자, 로컬 템플릿, 모델 유형.",
          "[Platform compatibility](https://notegen.top/en/docs/reference/platform-compatibility) — 데스크톱·Android·iOS의 기능 차이.",
          "[Self-hosting guide](https://notegen.top/en/docs/self-hosted) — 셀프 호스팅 동기화 서비스."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 AI 지식·검색 도구 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared) — 노트, 검색, 문서 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    },
    originalSource: "https://notegen.top"
  }
}
