// Note Companion Review: Obsidian plugin (formerly File Organizer 2000) with a cloud subscription or a self-hosted backend
// Slug: note-companion-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE, manifest.json, SELF-HOSTING.md, releases 3.6.51-3.6.55, API), notecompanion.ai (home with pricing and FAQ, privacy policy) and the Obsidian community plugin list. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 3.6.55 on 2026-12-20). HQ flag unset (policy names JPF Nexus Inc. but no country).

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
    "heroImage": "/images/note-companion-review-hero-en.webp",
    "title": "Note Companion Review: Obsidian Plugin With Cloud Subscription or Self-Hosted Backend",
    "seoTitle": "Note Companion Review: Obsidian AI Plugin, MIT, $15 Cloud",
    "intro": "Note Companion, formerly File Organizer 2000, is an MIT-licensed Obsidian plugin that suggests folders, tags and titles, chats with your vault and transcribes audio and YouTube links. It runs on Obsidian for desktop and needs either a paid cloud account or a self-hosted backend. This review covers pricing, data flow and local-model limits.",
    "metaDescription": "Note Companion is an MIT-licensed Obsidian plugin for organizing notes, vault chat and transcription, with a $15 per month cloud plan or a free self-hosted backend. Sources checked.",
    "twitterDescription": "Note Companion review: Obsidian plugin for organizing notes, chat and transcription, with cloud or self-hosted AI. Sources checked, not hands-on tested.",
    "audience": "Obsidian users who want AI help with organizing notes, chatting with a vault and transcribing audio, and who want to know where their note content goes.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note companion review",
    "targetKeywords": [
      "note companion review",
      "note companion obsidian",
      "file organizer 2000",
      "obsidian ai plugin self hosted",
      "note companion pricing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note Companion is an Obsidian plugin for desktop that organizes notes, chats with your vault and transcribes audio and YouTube links.** It is MIT-licensed and works through a paid cloud account or a backend you host yourself. This review is based on the repository, the website and the release notes, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Note Companion keep my notes on my own machine?",
        "answer": "Not in cloud mode. The website says chat messages, note content and audio are sent to OpenAI in the United States, while the README says a self-hosted backend runs on infrastructure you control.",
        "bullets": [
          "MIT licence; cloud plan $15 per month with a 7-day trial, self-hosting free.",
          "Obsidian desktop only on Windows, macOS and Linux; the plugin does not load on mobile.",
          "Latest release read: 3.6.55, published on 20 December 2026."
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
        "label": "Get Note Companion",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-note-companion"
      },
      {
        "label": "Cloud or Self-Hosted",
        "anchor": "cloud-or-self-hosted"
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
            "text": "Note Companion is an MIT-licensed Obsidian plugin that adds AI organizing, vault chat and transcription."
          },
          {
            "type": "plain-terms",
            "text": "You install it from Obsidian's community plugins, then either activate a cloud licence key or point it at your own server. The AI work runs on that server, not inside the plugin."
          }
        ],
        "items": [
          "Licence: MIT; copyright held by Nexus JPF Inc., according to the LICENSE file.",
          "Cloud plan: $15 per month for about 1000 notes and 300 minutes of transcription, with a 7-day trial.",
          "Self-hosting: free, using Docker or a Node.js build and your own AI provider keys.",
          "Local models: Ollama is supported for chat; the README labels the in-plugin path experimental.",
          "Latest release read: 3.6.55, published on 20 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Note Companion",
        "content": [
          "**Install Note Companion from Obsidian's community plugins, then choose the cloud account or the self-hosted server.** The release assets are the plugin files (main.js, manifest.json, styles.css); there is no separate desktop installer."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[notecompanion.ai](https://www.notecompanion.ai)"
          },
          {
            "Item": "Install in Obsidian",
            "Link": "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000)"
          },
          {
            "Item": "Releases",
            "Link": "[Note Companion releases](https://github.com/Nexus-JPF/note-companion/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Note Companion on GitHub](https://github.com/Nexus-JPF/note-companion)"
          },
          {
            "Item": "Self-hosting guide",
            "Link": "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://www.notecompanion.ai/privacy)"
          }
        ],
        "note": "The plugin is marked desktop-only in its manifest, so Obsidian on iPhone, iPad and Android will not load it. The repository also contains a separate mobile app, which the README says is on pause. The vendor lists prices in US dollars; prices in your country may vary."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Note Companion"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Note Companion": "3.6.55"
          },
          {
            "Attribute": "Released",
            "Note Companion": "20 December 2026"
          },
          {
            "Attribute": "Last commit on master",
            "Note Companion": "20 December 2026"
          },
          {
            "Attribute": "Licence",
            "Note Companion": "MIT"
          },
          {
            "Attribute": "Platform",
            "Note Companion": "Obsidian on Windows, macOS, Linux"
          },
          {
            "Attribute": "Price",
            "Note Companion": "Cloud $15 per month; self-hosting free"
          },
          {
            "Attribute": "Former name",
            "Note Companion": "File Organizer 2000"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note-companion",
        "title": "What Note Companion Does",
        "content": [
          "**Note Companion adds an organizer, an inbox, a chat panel and transcription to an Obsidian vault.** The organizer suggests folders, tags, titles and templates, and the inbox folder can apply them automatically.",
          "Chat accepts @mentions of files, folders and tags, and pasting a YouTube link with an instruction returns a transcript and summary. Audio and video files can be transcribed, and a meeting recorder can add the transcript and action items to a note.",
          "Release 3.6.55 changed sign-in; the earlier 3.6.5x releases changed study questions, study notes and mind maps."
        ]
      },
      "details": {
        "id": "cloud-or-self-hosted",
        "title": "Cloud or Self-Hosted",
        "content": [
          "**The plugin has no field for AI provider keys; they belong to the server, and the cloud account or your own backend decides which models run.** The website FAQ names GPT-4.1-mini for the cloud service."
        ],
        "columns": [
          "Mode",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Mode": "Cloud",
            "What the project says": "License key from the web dashboard; $15 per month, 7-day trial",
            "Limit": "Pro at $30 listed as coming soon"
          },
          {
            "Mode": "Self-hosted",
            "What the project says": "Docker or Node.js backend with your own provider keys",
            "Limit": "Server needs 4 GB RAM minimum"
          },
          {
            "Mode": "Local models",
            "What the project says": "Ollama through OPENAI_API_BASE on the backend",
            "Limit": "README: chat only, experimental"
          },
          {
            "Mode": "Mobile",
            "What the project says": "Plugin is desktop-only",
            "Limit": "Mobile app development on pause"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**In cloud mode your note content is processed by OpenAI in the United States, and the policy lists eight other service providers.** PromptQuorum read the privacy policy, which names no company address or country, and did not inspect network traffic."
        ],
        "items": [
          "The FAQ says chat messages, note content, audio files and vault context are sent to OpenAI and are not end-to-end encrypted.",
          "The FAQ says cloud data is stored and processed outside the EU, mainly in the United States.",
          "The policy says the plugin sends no analytics or error reports itself; server error reports go to PostHog and may contain a short excerpt of a note.",
          "The policy lists Clerk, Vercel, OpenAI, PostHog, Stripe, Loops, Crisp, Cloudflare R2 and Unkey as third-party services.",
          "The README says a self-hosted instance with user management turned off collects no cloud usage data."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note Companion vs. Alternatives",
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
            "Tool": "Note Companion",
            "Pick it when": "You want AI organizing, vault chat and transcription in Obsidian, with a cloud plan or your own server",
            "Price": "Cloud $15; self-hosting free"
          },
          {
            "Tool": "[Copilot for Obsidian](/power-local-llm/copilot-for-obsidian-review)",
            "Pick it when": "You want a chat plugin that connects to local models",
            "Price": "Free"
          },
          {
            "Tool": "[Smart Connections](/power-local-llm/smart-connections-review)",
            "Pick it when": "You want semantic search over notes",
            "Price": "Free"
          },
          {
            "Tool": "[Text Generator](/power-local-llm/text-generator-review)",
            "Pick it when": "You want text generation inside notes",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Note Companion free?",
            "a": "The plugin is MIT-licensed and can be self-hosted for free with your own AI keys. The cloud service costs $15 per month after a 7-day trial, according to the website."
          },
          {
            "q": "Can Note Companion use local models?",
            "a": "The README describes Ollama support for chat through the backend and an experimental in-plugin option that needs Catalyst access. Check the self-hosting guide before relying on it."
          },
          {
            "q": "Does it work on Obsidian mobile?",
            "a": "No. The manifest marks the plugin as desktop-only, so Obsidian on iPhone, iPad and Android will not load it."
          },
          {
            "q": "What was File Organizer 2000?",
            "a": "The former name of Note Companion, according to the README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Note Companion suits Obsidian desktop users who want AI organizing, vault chat and transcription and accept either a cloud subscription or running a server.",
          "The reservations: cloud mode sends note content to OpenAI in the United States, local-model support is labelled experimental, the plugin does not run on mobile, and the company country could not be confirmed."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Nexus-JPF/note-companion) — README, licence and manifest.",
          "[Releases](https://github.com/Nexus-JPF/note-companion/releases) — versions 3.6.51 to 3.6.55.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000) — plugin listing.",
          "[Website](https://www.notecompanion.ai) — pricing and FAQ.",
          "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md) — Docker and Node.js setup.",
          "[Privacy policy](https://www.notecompanion.ai/privacy) — data handling and providers."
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
    "heroImage": "/images/note-companion-review-hero-de.webp",
    "title": "Note Companion Test: Obsidian-Plugin mit Cloud-Abo oder selbst gehostetem Backend",
    "seoTitle": "Note Companion Test: Obsidian-KI-Plugin, MIT, 15 $ Cloud",
    "intro": "Note Companion, früher File Organizer 2000, ist ein Obsidian-Plugin unter MIT-Lizenz, das Ordner, Tags und Titel vorschlägt, mit Ihrem Vault chattet und Audio sowie YouTube-Links transkribiert. Es läuft in Obsidian für den Desktop und braucht entweder ein kostenpflichtiges Cloud-Konto oder ein selbst gehostetes Backend. Der Test behandelt Preise, Datenfluss und Grenzen lokaler Modelle.",
    "metaDescription": "Note Companion ist ein Obsidian-Plugin unter MIT-Lizenz zum Ordnen von Notizen, für Vault-Chat und Transkription, mit Cloud-Tarif für 15 $ im Monat oder kostenlosem selbst gehostetem Backend. Quellen geprüft.",
    "twitterDescription": "Note Companion im Test: Obsidian-Plugin zum Ordnen von Notizen, für Chat und Transkription, mit Cloud- oder selbst gehosteter KI. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Obsidian-Nutzer, die KI-Hilfe beim Ordnen von Notizen, beim Chat mit dem Vault und beim Transkribieren von Audio wollen und wissen möchten, wohin ihre Notizinhalte gehen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note companion review",
    "targetKeywords": [
      "note companion test",
      "note companion obsidian",
      "file organizer 2000",
      "obsidian ki plugin selbst gehostet",
      "note companion preise"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note Companion ist ein Obsidian-Plugin für den Desktop, das Notizen ordnet, mit Ihrem Vault chattet und Audio sowie YouTube-Links transkribiert.** Es steht unter MIT-Lizenz und arbeitet über ein kostenpflichtiges Cloud-Konto oder ein Backend, das Sie selbst betreiben. Der Test beruht auf Repository, Website und Release-Notes, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Notizen bei Note Companion auf meinem Rechner?",
        "answer": "Nicht im Cloud-Modus. Laut Website werden Chat-Nachrichten, Notizinhalte und Audio an OpenAI in den USA gesendet, während ein selbst gehostetes Backend laut README auf Infrastruktur läuft, die Sie kontrollieren.",
        "bullets": [
          "MIT-Lizenz; Cloud-Tarif 15 $ pro Monat mit 7 Tagen Test, Selbsthosting kostenlos.",
          "Nur Obsidian für den Desktop unter Windows, macOS und Linux; auf Mobilgeräten lädt das Plugin nicht.",
          "Gelesene aktuelle Version: 3.6.55, veröffentlicht am 20. Dezember 2026."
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
        "label": "Note Companion holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-note-companion"
      },
      {
        "label": "Cloud oder selbst gehostet",
        "anchor": "cloud-or-self-hosted"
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
            "text": "Note Companion ist ein Obsidian-Plugin unter MIT-Lizenz, das KI-Ordnung, Vault-Chat und Transkription ergänzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren es über die Community-Plugins von Obsidian und aktivieren dann entweder einen Cloud-Lizenzschlüssel oder verweisen auf Ihren eigenen Server. Die KI-Arbeit läuft auf diesem Server, nicht im Plugin."
          }
        ],
        "items": [
          "Lizenz: MIT; das Urheberrecht liegt laut LICENSE-Datei bei Nexus JPF Inc.",
          "Cloud-Tarif: 15 $ pro Monat für etwa 1000 Notizen und 300 Minuten Transkription, mit 7 Tagen Test.",
          "Selbsthosting: kostenlos, mit Docker oder einem Node.js-Build und eigenen KI-Schlüsseln.",
          "Lokale Modelle: Ollama wird für den Chat unterstützt; die README nennt den Weg im Plugin experimentell.",
          "Gelesene aktuelle Version: 3.6.55, veröffentlicht am 20. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Note Companion bekommen",
        "content": [
          "**Installieren Sie Note Companion über die Community-Plugins von Obsidian und wählen Sie dann das Cloud-Konto oder den selbst gehosteten Server.** Die Release-Dateien sind die Plugin-Dateien (main.js, manifest.json, styles.css); einen separaten Desktop-Installer gibt es nicht."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[notecompanion.ai](https://www.notecompanion.ai)"
          },
          {
            "Angebot": "In Obsidian installieren",
            "Link": "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Note Companion releases](https://github.com/Nexus-JPF/note-companion/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Note Companion on GitHub](https://github.com/Nexus-JPF/note-companion)"
          },
          {
            "Angebot": "Anleitung zum Selbsthosting",
            "Link": "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Privacy policy](https://www.notecompanion.ai/privacy)"
          }
        ],
        "note": "Das Plugin ist im Manifest als Desktop-only markiert, daher lädt Obsidian auf iPhone, iPad und Android es nicht. Das Repository enthält außerdem eine separate Mobile-App, deren Entwicklung laut README pausiert. Der Anbieter nennt Preise in US-Dollar; Preise in Deutschland können abweichen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Note Companion"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Note Companion": "3.6.55"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Note Companion": "20. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit auf master",
            "Note Companion": "20. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Note Companion": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "Note Companion": "Obsidian unter Windows, macOS, Linux"
          },
          {
            "Merkmal": "Preis",
            "Note Companion": "Cloud 15 $ pro Monat; Selbsthosting kostenlos"
          },
          {
            "Merkmal": "Früherer Name",
            "Note Companion": "File Organizer 2000"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note-companion",
        "title": "Was Note Companion kann",
        "content": [
          "**Note Companion ergänzt einen Obsidian-Vault um Organizer, Inbox, Chat-Panel und Transkription.** Der Organizer schlägt Ordner, Tags, Titel und Vorlagen vor, und der Inbox-Ordner kann sie automatisch anwenden.",
          "Der Chat nimmt @-Erwähnungen von Dateien, Ordnern und Tags an, und ein eingefügter YouTube-Link mit Anweisung liefert Transkript und Zusammenfassung. Audio- und Videodateien lassen sich transkribieren, und ein Meeting-Rekorder kann Transkript und Aufgaben in eine Notiz einfügen.",
          "Version 3.6.55 änderte die Anmeldung; die früheren 3.6.5x-Versionen änderten Lernfragen, Lernnotizen und Mindmaps."
        ]
      },
      "details": {
        "id": "cloud-or-self-hosted",
        "title": "Cloud oder selbst gehostet",
        "content": [
          "**Das Plugin hat kein Feld für KI-Schlüssel; diese gehören zum Server, und das Cloud-Konto oder Ihr eigenes Backend entscheidet, welche Modelle laufen.** Die FAQ der Website nennt für den Cloud-Dienst GPT-4.1-mini."
        ],
        "columns": [
          "Modus",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Modus": "Cloud",
            "Laut Projekt": "Lizenzschlüssel aus dem Web-Dashboard; 15 $ pro Monat, 7 Tage Test",
            "Grenze": "Pro für 30 $ als in Kürze angekündigt"
          },
          {
            "Modus": "Selbst gehostet",
            "Laut Projekt": "Docker- oder Node.js-Backend mit eigenen Anbieterschlüsseln",
            "Grenze": "Server braucht mindestens 4 GB RAM"
          },
          {
            "Modus": "Lokale Modelle",
            "Laut Projekt": "Ollama über OPENAI_API_BASE im Backend",
            "Grenze": "README: nur Chat, experimentell"
          },
          {
            "Modus": "Mobil",
            "Laut Projekt": "Plugin nur für Desktop",
            "Grenze": "Mobile-App-Entwicklung pausiert"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Im Cloud-Modus verarbeitet OpenAI in den USA Ihre Notizinhalte, und die Richtlinie nennt acht weitere Dienstleister.** PromptQuorum hat die Datenschutzerklärung gelesen, die weder Firmenadresse noch Land nennt, und den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Laut FAQ gehen Chat-Nachrichten, Notizinhalte, Audiodateien und Vault-Kontext an OpenAI und sind nicht Ende-zu-Ende-verschlüsselt.",
          "Laut FAQ werden Cloud-Daten außerhalb der EU gespeichert und verarbeitet, vor allem in den USA.",
          "Laut Richtlinie sendet das Plugin selbst keine Analysedaten oder Fehlerberichte; Fehlerberichte des Servers gehen an PostHog und können einen kurzen Auszug einer Notiz enthalten.",
          "Die Richtlinie nennt Clerk, Vercel, OpenAI, PostHog, Stripe, Loops, Crisp, Cloudflare R2 und Unkey als Drittdienste.",
          "Laut README erfasst eine selbst gehostete Instanz mit abgeschalteter Nutzerverwaltung keine Cloud-Nutzungsdaten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note Companion im Vergleich",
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
            "Tool": "Note Companion",
            "Wählen, wenn": "Sie KI-Ordnung, Vault-Chat und Transkription in Obsidian mit Cloud-Tarif oder eigenem Server möchten",
            "Preis": "Cloud 15 $; Selbsthosting kostenlos"
          },
          {
            "Tool": "[Copilot for Obsidian](/de/power-local-llm/copilot-for-obsidian-review)",
            "Wählen, wenn": "Sie ein Chat-Plugin für lokale Modelle möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Smart Connections](/de/power-local-llm/smart-connections-review)",
            "Wählen, wenn": "Sie semantische Suche über Notizen möchten",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Text Generator](/de/power-local-llm/text-generator-review)",
            "Wählen, wenn": "Sie Textgenerierung in Notizen möchten",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Note Companion kostenlos?",
            "a": "Das Plugin steht unter MIT-Lizenz und lässt sich mit eigenen KI-Schlüsseln kostenlos selbst hosten. Der Cloud-Dienst kostet laut Website nach 7 Tagen Test 15 $ pro Monat."
          },
          {
            "q": "Kann Note Companion lokale Modelle nutzen?",
            "a": "Die README beschreibt Ollama-Unterstützung für den Chat über das Backend und eine experimentelle Option im Plugin, die Catalyst-Zugang braucht. Prüfen Sie die Anleitung zum Selbsthosting, bevor Sie sich darauf verlassen."
          },
          {
            "q": "Läuft es in Obsidian mobil?",
            "a": "Nein. Das Manifest markiert das Plugin als Desktop-only, daher lädt Obsidian auf iPhone, iPad und Android es nicht."
          },
          {
            "q": "Was war File Organizer 2000?",
            "a": "Laut README der frühere Name von Note Companion."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Note Companion eignet sich für Obsidian-Nutzer am Desktop, die KI-Ordnung, Vault-Chat und Transkription wollen und ein Cloud-Abo oder den Betrieb eines Servers akzeptieren.",
          "Die Vorbehalte: Im Cloud-Modus gehen Notizinhalte an OpenAI in den USA, die Unterstützung lokaler Modelle gilt als experimentell, das Plugin läuft nicht mobil, und das Land des Unternehmens ließ sich nicht bestätigen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/Nexus-JPF/note-companion) — README, Lizenz und Manifest.",
          "[Releases](https://github.com/Nexus-JPF/note-companion/releases) — Versionen 3.6.51 bis 3.6.55.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000) — Plugin-Eintrag.",
          "[Website](https://www.notecompanion.ai) — Preise und FAQ.",
          "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md) — Docker- und Node.js-Einrichtung.",
          "[Privacy policy](https://www.notecompanion.ai/privacy) — Datenverarbeitung und Anbieter."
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
    "heroImage": "/images/note-companion-review-hero-es.webp",
    "title": "Reseña de Note Companion: plugin de Obsidian con suscripción en la nube o backend autoalojado",
    "seoTitle": "Reseña de Note Companion: plugin de IA para Obsidian, MIT, 15 $",
    "intro": "Note Companion, antes File Organizer 2000, es un plugin de Obsidian con licencia MIT que sugiere carpetas, etiquetas y títulos, conversa con tu bóveda y transcribe audio y enlaces de YouTube. Funciona en Obsidian de escritorio y requiere una cuenta de pago en la nube o un backend autoalojado. Esta reseña cubre precios, flujo de datos y límites de los modelos locales.",
    "metaDescription": "Note Companion es un plugin de Obsidian con licencia MIT para organizar notas, chatear con la bóveda y transcribir, con plan en la nube de 15 $ al mes o backend autoalojado gratis. Fuentes revisadas.",
    "twitterDescription": "Reseña de Note Companion: plugin de Obsidian para organizar notas, chat y transcripción, con IA en la nube o autoalojada. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de Obsidian que quieren ayuda de IA para organizar notas, conversar con la bóveda y transcribir audio, y que quieren saber adónde va el contenido de sus notas.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note companion review",
    "targetKeywords": [
      "reseña note companion",
      "note companion obsidian",
      "file organizer 2000",
      "plugin ia obsidian autoalojado",
      "precio note companion"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note Companion es un plugin de Obsidian para escritorio que organiza notas, conversa con tu bóveda y transcribe audio y enlaces de YouTube.** Tiene licencia MIT y funciona con una cuenta de pago en la nube o con un backend que alojas tú. Esta reseña se basa en el repositorio, el sitio web y las notas de versión, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Note Companion guarda mis notas en mi propio equipo?",
        "answer": "No en modo nube. El sitio web dice que los mensajes del chat, el contenido de las notas y el audio se envían a OpenAI en Estados Unidos, mientras que el README dice que un backend autoalojado se ejecuta en una infraestructura que controlas.",
        "bullets": [
          "Licencia MIT; plan en la nube de 15 $ al mes con 7 días de prueba, autoalojamiento gratis.",
          "Solo Obsidian de escritorio en Windows, macOS y Linux; el plugin no se carga en móvil.",
          "Última versión leída: 3.6.55, publicada el 20 de diciembre de 2026."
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
        "label": "Obtener Note Companion",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-note-companion"
      },
      {
        "label": "Nube o autoalojado",
        "anchor": "cloud-or-self-hosted"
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
            "text": "Note Companion es un plugin de Obsidian con licencia MIT que añade organización con IA, chat con la bóveda y transcripción."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas desde los plugins de la comunidad de Obsidian y luego activas una clave de licencia en la nube o lo apuntas a tu propio servidor. El trabajo de IA se ejecuta en ese servidor, no dentro del plugin."
          }
        ],
        "items": [
          "Licencia: MIT; los derechos pertenecen a Nexus JPF Inc., según el archivo LICENSE.",
          "Plan en la nube: 15 $ al mes para unas 1000 notas y 300 minutos de transcripción, con 7 días de prueba.",
          "Autoalojamiento: gratis, con Docker o una compilación de Node.js y tus propias claves de IA.",
          "Modelos locales: Ollama se admite para el chat; el README califica de experimental la vía dentro del plugin.",
          "Última versión leída: 3.6.55, publicada el 20 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Note Companion",
        "content": [
          "**Instala Note Companion desde los plugins de la comunidad de Obsidian y elige después la cuenta en la nube o el servidor autoalojado.** Los archivos de la versión son los del plugin (main.js, manifest.json, styles.css); no hay un instalador de escritorio aparte."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[notecompanion.ai](https://www.notecompanion.ai)"
          },
          {
            "Elemento": "Instalar en Obsidian",
            "Enlace": "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Note Companion releases](https://github.com/Nexus-JPF/note-companion/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Note Companion on GitHub](https://github.com/Nexus-JPF/note-companion)"
          },
          {
            "Elemento": "Guía de autoalojamiento",
            "Enlace": "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Privacy policy](https://www.notecompanion.ai/privacy)"
          }
        ],
        "note": "El manifiesto marca el plugin como solo para escritorio, así que Obsidian en iPhone, iPad y Android no lo carga. El repositorio también contiene una app móvil aparte, cuyo desarrollo está en pausa según el README. El proveedor indica los precios en dólares estadounidenses. Los precios en tu país pueden variar."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Note Companion"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Note Companion": "3.6.55"
          },
          {
            "Atributo": "Publicada",
            "Note Companion": "20 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit en master",
            "Note Companion": "20 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Note Companion": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Note Companion": "Obsidian en Windows, macOS, Linux"
          },
          {
            "Atributo": "Precio",
            "Note Companion": "Nube 15 $ al mes; autoalojamiento gratis"
          },
          {
            "Atributo": "Nombre anterior",
            "Note Companion": "File Organizer 2000"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note-companion",
        "title": "Qué hace Note Companion",
        "content": [
          "**Note Companion añade a una bóveda de Obsidian un organizador, una bandeja de entrada, un panel de chat y transcripción.** El organizador sugiere carpetas, etiquetas, títulos y plantillas, y la carpeta de entrada puede aplicarlos automáticamente.",
          "El chat admite menciones con @ de archivos, carpetas y etiquetas, y pegar un enlace de YouTube con una instrucción devuelve transcripción y resumen. Se pueden transcribir archivos de audio y vídeo, y una grabadora de reuniones puede añadir la transcripción y las tareas a una nota.",
          "La versión 3.6.55 cambió el inicio de sesión; las versiones 3.6.5x anteriores cambiaron preguntas de estudio, notas de estudio y mapas mentales."
        ]
      },
      "details": {
        "id": "cloud-or-self-hosted",
        "title": "Nube o autoalojado",
        "content": [
          "**El plugin no tiene un campo para claves de proveedores de IA; estas pertenecen al servidor, y la cuenta en la nube o tu propio backend decide qué modelos se ejecutan.** Las preguntas frecuentes del sitio mencionan GPT-4.1-mini para el servicio en la nube."
        ],
        "columns": [
          "Modo",
          "Qué dice el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Modo": "Nube",
            "Qué dice el proyecto": "Clave de licencia del panel web; 15 $ al mes, 7 días de prueba",
            "Límite": "Pro a 30 $ figura como próximamente"
          },
          {
            "Modo": "Autoalojado",
            "Qué dice el proyecto": "Backend con Docker o Node.js y tus propias claves de proveedor",
            "Límite": "El servidor necesita 4 GB de RAM como mínimo"
          },
          {
            "Modo": "Modelos locales",
            "Qué dice el proyecto": "Ollama mediante OPENAI_API_BASE en el backend",
            "Límite": "README: solo chat, experimental"
          },
          {
            "Modo": "Móvil",
            "Qué dice el proyecto": "El plugin es solo de escritorio",
            "Límite": "Desarrollo de la app móvil en pausa"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**En modo nube, OpenAI procesa en Estados Unidos el contenido de tus notas, y la política enumera otros ocho proveedores de servicios.** PromptQuorum leyó la política de privacidad, que no indica dirección ni país de la empresa, y no inspeccionó el tráfico de red."
        ],
        "items": [
          "Las preguntas frecuentes dicen que los mensajes del chat, el contenido de las notas, los archivos de audio y el contexto de la bóveda se envían a OpenAI y no tienen cifrado de extremo a extremo.",
          "Las preguntas frecuentes dicen que los datos en la nube se almacenan y procesan fuera de la UE, sobre todo en Estados Unidos.",
          "La política dice que el plugin no envía por sí mismo analíticas ni informes de errores; los informes de errores del servidor van a PostHog y pueden incluir un breve fragmento de una nota.",
          "La política enumera Clerk, Vercel, OpenAI, PostHog, Stripe, Loops, Crisp, Cloudflare R2 y Unkey como servicios de terceros.",
          "El README dice que una instancia autoalojada con la gestión de usuarios desactivada no recopila datos de uso en la nube."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note Companion frente a alternativas",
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
            "Herramienta": "Note Companion",
            "Elígela si": "Quieres organización con IA, chat con la bóveda y transcripción en Obsidian, con plan en la nube o servidor propio",
            "Precio": "Nube 15 $; autoalojamiento gratis"
          },
          {
            "Herramienta": "[Copilot for Obsidian](/es/power-local-llm/copilot-for-obsidian-review)",
            "Elígela si": "Quieres un plugin de chat para modelos locales",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Smart Connections](/es/power-local-llm/smart-connections-review)",
            "Elígela si": "Quieres búsqueda semántica en tus notas",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Text Generator](/es/power-local-llm/text-generator-review)",
            "Elígela si": "Quieres generar texto dentro de las notas",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Note Companion es gratis?",
            "a": "El plugin tiene licencia MIT y se puede autoalojar gratis con tus propias claves de IA. Según el sitio web, el servicio en la nube cuesta 15 $ al mes tras 7 días de prueba."
          },
          {
            "q": "¿Note Companion puede usar modelos locales?",
            "a": "El README describe compatibilidad con Ollama para el chat a través del backend y una opción experimental dentro del plugin que requiere acceso Catalyst. Revisa la guía de autoalojamiento antes de depender de ello."
          },
          {
            "q": "¿Funciona en Obsidian móvil?",
            "a": "No. El manifiesto marca el plugin como solo de escritorio, así que Obsidian en iPhone, iPad y Android no lo carga."
          },
          {
            "q": "¿Qué era File Organizer 2000?",
            "a": "El nombre anterior de Note Companion, según el README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Note Companion encaja con usuarios de Obsidian de escritorio que quieren organización con IA, chat con la bóveda y transcripción, y aceptan una suscripción en la nube o mantener un servidor.",
          "Las reservas: en modo nube el contenido de las notas va a OpenAI en Estados Unidos, la compatibilidad con modelos locales se califica de experimental, el plugin no funciona en móvil y no se pudo confirmar el país de la empresa."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/Nexus-JPF/note-companion) — README, licencia y manifiesto.",
          "[Releases](https://github.com/Nexus-JPF/note-companion/releases) — versiones 3.6.51 a 3.6.55.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000) — ficha del plugin.",
          "[Website](https://www.notecompanion.ai) — precios y preguntas frecuentes.",
          "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md) — configuración con Docker y Node.js.",
          "[Privacy policy](https://www.notecompanion.ai/privacy) — tratamiento de datos y proveedores."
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
    "heroImage": "/images/note-companion-review-hero-fr.webp",
    "title": "Test de Note Companion : plugin Obsidian avec abonnement cloud ou serveur auto-hébergé",
    "seoTitle": "Test de Note Companion : plugin IA Obsidian, MIT, 15 $ cloud",
    "intro": "Note Companion, anciennement File Organizer 2000, est un plugin Obsidian sous licence MIT qui propose des dossiers, des étiquettes et des titres, dialogue avec votre coffre et transcrit l’audio et les liens YouTube. Il fonctionne dans Obsidian pour ordinateur et exige soit un compte cloud payant, soit un serveur auto-hébergé. Ce test couvre les tarifs, le flux de données et les limites des modèles locaux.",
    "metaDescription": "Note Companion est un plugin Obsidian sous licence MIT pour ranger les notes, dialoguer avec le coffre et transcrire, avec une offre cloud à 15 $ par mois ou un serveur auto-hébergé gratuit. Sources vérifiées.",
    "twitterDescription": "Test de Note Companion : plugin Obsidian pour ranger les notes, dialoguer et transcrire, avec IA cloud ou auto-hébergée. Sources vérifiées, sans test pratique.",
    "audience": "Utilisateurs d’Obsidian qui veulent une aide de l’IA pour ranger leurs notes, dialoguer avec leur coffre et transcrire de l’audio, et qui veulent savoir où va le contenu de leurs notes.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note companion review",
    "targetKeywords": [
      "test note companion",
      "note companion obsidian",
      "file organizer 2000",
      "plugin ia obsidian auto-hébergé",
      "prix note companion"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note Companion est un plugin Obsidian pour ordinateur qui range les notes, dialogue avec votre coffre et transcrit l’audio et les liens YouTube.** Il est sous licence MIT et fonctionne avec un compte cloud payant ou avec un serveur que vous hébergez vous-même. Ce test s’appuie sur le dépôt, le site web et les notes de version, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Note Companion garde-t-il mes notes sur ma propre machine ?",
        "answer": "Pas en mode cloud. Selon le site, les messages du chat, le contenu des notes et l’audio sont envoyés à OpenAI aux États-Unis, alors que, selon le README, un serveur auto-hébergé tourne sur une infrastructure que vous contrôlez.",
        "bullets": [
          "Licence MIT ; offre cloud à 15 $ par mois avec 7 jours d’essai, auto-hébergement gratuit.",
          "Obsidian pour ordinateur uniquement (Windows, macOS, Linux) ; le plugin ne se charge pas sur mobile.",
          "Dernière version lue : 3.6.55, publiée le 20 décembre 2026."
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
        "label": "Obtenir Note Companion",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-note-companion"
      },
      {
        "label": "Cloud ou auto-hébergé",
        "anchor": "cloud-or-self-hosted"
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
            "text": "Note Companion est un plugin Obsidian sous licence MIT qui ajoute rangement par IA, dialogue avec le coffre et transcription."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez depuis les plugins communautaires d’Obsidian, puis vous activez une clé de licence cloud ou vous le pointez vers votre propre serveur. Le travail d’IA s’exécute sur ce serveur, pas dans le plugin."
          }
        ],
        "items": [
          "Licence : MIT ; le copyright appartient à Nexus JPF Inc., d’après le fichier LICENSE.",
          "Offre cloud : 15 $ par mois pour environ 1000 notes et 300 minutes de transcription, avec 7 jours d’essai.",
          "Auto-hébergement : gratuit, avec Docker ou une compilation Node.js et vos propres clés d’IA.",
          "Modèles locaux : Ollama est pris en charge pour le chat ; le README qualifie d’expérimentale la voie dans le plugin.",
          "Dernière version lue : 3.6.55, publiée le 20 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Note Companion",
        "content": [
          "**Installez Note Companion depuis les plugins communautaires d’Obsidian, puis choisissez le compte cloud ou le serveur auto-hébergé.** Les fichiers de la version sont ceux du plugin (main.js, manifest.json, styles.css) ; il n’existe pas d’installateur de bureau séparé."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[notecompanion.ai](https://www.notecompanion.ai)"
          },
          {
            "Élément": "Installer dans Obsidian",
            "Lien": "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Note Companion releases](https://github.com/Nexus-JPF/note-companion/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Note Companion on GitHub](https://github.com/Nexus-JPF/note-companion)"
          },
          {
            "Élément": "Guide d’auto-hébergement",
            "Lien": "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Privacy policy](https://www.notecompanion.ai/privacy)"
          }
        ],
        "note": "Le manifeste marque le plugin comme réservé au bureau, donc Obsidian sur iPhone, iPad et Android ne le charge pas. Le dépôt contient aussi une application mobile distincte, dont le développement est en pause selon le README. Le fournisseur indique ses prix en dollars américains ; les prix en France peuvent varier."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Note Companion"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Note Companion": "3.6.55"
          },
          {
            "Critère": "Publiée le",
            "Note Companion": "20 décembre 2026"
          },
          {
            "Critère": "Dernier commit sur master",
            "Note Companion": "20 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Note Companion": "MIT"
          },
          {
            "Critère": "Plateforme",
            "Note Companion": "Obsidian sous Windows, macOS, Linux"
          },
          {
            "Critère": "Prix",
            "Note Companion": "Cloud 15 $ par mois ; auto-hébergement gratuit"
          },
          {
            "Critère": "Ancien nom",
            "Note Companion": "File Organizer 2000"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note-companion",
        "title": "Ce que fait Note Companion",
        "content": [
          "**Note Companion ajoute à un coffre Obsidian un organisateur, une boîte de réception, un panneau de chat et la transcription.** L’organisateur propose des dossiers, des étiquettes, des titres et des modèles, et le dossier de réception peut les appliquer automatiquement.",
          "Le chat accepte les mentions @ de fichiers, de dossiers et d’étiquettes, et coller un lien YouTube avec une consigne renvoie une transcription et un résumé. Les fichiers audio et vidéo peuvent être transcrits, et un enregistreur de réunions peut ajouter la transcription et les actions à une note.",
          "La version 3.6.55 a modifié la connexion ; les versions 3.6.5x précédentes ont modifié les questions d’étude, les notes d’étude et les cartes mentales."
        ]
      },
      "details": {
        "id": "cloud-or-self-hosted",
        "title": "Cloud ou auto-hébergé",
        "content": [
          "**Le plugin n’a aucun champ pour les clés des fournisseurs d’IA ; elles relèvent du serveur, et le compte cloud ou votre propre serveur décide des modèles utilisés.** La FAQ du site cite GPT-4.1-mini pour le service cloud."
        ],
        "columns": [
          "Mode",
          "Ce que dit le projet",
          "Limite"
        ],
        "rows": [
          {
            "Mode": "Cloud",
            "Ce que dit le projet": "Clé de licence du tableau de bord web ; 15 $ par mois, 7 jours d’essai",
            "Limite": "Pro à 30 $ annoncé comme à venir"
          },
          {
            "Mode": "Auto-hébergé",
            "Ce que dit le projet": "Serveur Docker ou Node.js avec vos clés de fournisseur",
            "Limite": "Le serveur exige 4 Go de RAM au minimum"
          },
          {
            "Mode": "Modèles locaux",
            "Ce que dit le projet": "Ollama via OPENAI_API_BASE sur le serveur",
            "Limite": "README : chat seulement, expérimental"
          },
          {
            "Mode": "Mobile",
            "Ce que dit le projet": "Plugin réservé au bureau",
            "Limite": "Développement de l’app mobile en pause"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**En mode cloud, OpenAI traite aux États-Unis le contenu de vos notes, et la politique cite huit autres prestataires.** PromptQuorum a lu la politique de confidentialité, qui n’indique ni adresse ni pays de l’entreprise, et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La FAQ indique que les messages du chat, le contenu des notes, les fichiers audio et le contexte du coffre sont envoyés à OpenAI et ne sont pas chiffrés de bout en bout.",
          "La FAQ indique que les données cloud sont stockées et traitées hors de l’UE, surtout aux États-Unis.",
          "La politique précise que le plugin n’envoie lui-même ni statistiques ni rapports d’erreur ; les rapports d’erreur du serveur vont à PostHog et peuvent contenir un court extrait d’une note.",
          "La politique cite Clerk, Vercel, OpenAI, PostHog, Stripe, Loops, Crisp, Cloudflare R2 et Unkey comme services tiers.",
          "Le README indique qu’une instance auto-hébergée dont la gestion des utilisateurs est désactivée ne collecte pas de données d’usage cloud."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note Companion face aux alternatives",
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
            "Outil": "Note Companion",
            "À choisir si": "Vous voulez rangement par IA, dialogue avec le coffre et transcription dans Obsidian, avec offre cloud ou serveur propre",
            "Prix": "Cloud 15 $ ; auto-hébergement gratuit"
          },
          {
            "Outil": "[Copilot for Obsidian](/fr/power-local-llm/copilot-for-obsidian-review)",
            "À choisir si": "Vous voulez un plugin de chat pour modèles locaux",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Smart Connections](/fr/power-local-llm/smart-connections-review)",
            "À choisir si": "Vous voulez une recherche sémantique dans vos notes",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Text Generator](/fr/power-local-llm/text-generator-review)",
            "À choisir si": "Vous voulez générer du texte dans les notes",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Note Companion est-il gratuit ?",
            "a": "Le plugin est sous licence MIT et peut être auto-hébergé gratuitement avec vos propres clés d’IA. Selon le site, le service cloud coûte 15 $ par mois après 7 jours d’essai."
          },
          {
            "q": "Note Companion peut-il utiliser des modèles locaux ?",
            "a": "Le README décrit la prise en charge d’Ollama pour le chat via le serveur et une option expérimentale dans le plugin qui exige l’accès Catalyst. Consultez le guide d’auto-hébergement avant d’en dépendre."
          },
          {
            "q": "Fonctionne-t-il sur Obsidian mobile ?",
            "a": "Non. Le manifeste marque le plugin comme réservé au bureau, donc Obsidian sur iPhone, iPad et Android ne le charge pas."
          },
          {
            "q": "Qu’était File Organizer 2000 ?",
            "a": "L’ancien nom de Note Companion, d’après le README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Note Companion convient aux utilisateurs d’Obsidian sur ordinateur qui veulent rangement par IA, dialogue avec le coffre et transcription, et qui acceptent un abonnement cloud ou l’exploitation d’un serveur.",
          "Les réserves : en mode cloud, le contenu des notes part chez OpenAI aux États-Unis, la prise en charge des modèles locaux est qualifiée d’expérimentale, le plugin ne fonctionne pas sur mobile et le pays de l’entreprise n’a pas pu être confirmé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Nexus-JPF/note-companion) — README, licence et manifeste.",
          "[Releases](https://github.com/Nexus-JPF/note-companion/releases) — versions 3.6.51 à 3.6.55.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000) — fiche du plugin.",
          "[Website](https://www.notecompanion.ai) — tarifs et FAQ.",
          "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md) — installation Docker et Node.js.",
          "[Privacy policy](https://www.notecompanion.ai/privacy) — traitement des données et prestataires."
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
    "heroImage": "/images/note-companion-review-hero-ja.webp",
    "title": "Note Companion レビュー：クラウド課金またはセルフホストで使う Obsidian プラグイン",
    "seoTitle": "Note Companion レビュー：Obsidian AI プラグイン、MIT、$15",
    "intro": "Note Companion（旧 File Organizer 2000）は MIT ライセンスの Obsidian プラグインで、フォルダ・タグ・タイトルの提案、Vault とのチャット、音声と YouTube リンクの文字起こしを行います。デスクトップ版 Obsidian で動作し、有料のクラウドアカウントか自分で用意するバックエンドが必要です。このレビューでは料金、データの流れ、ローカルモデルの制限を扱います。",
    "metaDescription": "Note Companion は、ノート整理・Vault チャット・文字起こしを行う MIT ライセンスの Obsidian プラグインです。クラウドは月額 $15、セルフホストは無料です。出典確認済みです。",
    "twitterDescription": "Note Companion レビュー：ノート整理・チャット・文字起こしを行う Obsidian プラグイン。クラウドまたはセルフホストの AI に対応。出典確認済み、実機での検証は行っていません。",
    "audience": "ノートの整理、Vault とのチャット、音声の文字起こしに AI の助けがほしく、ノートの内容がどこへ送られるかを知りたい Obsidian ユーザー向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note companion review",
    "targetKeywords": [
      "note companion レビュー",
      "note companion obsidian",
      "file organizer 2000",
      "obsidian ai プラグイン セルフホスト",
      "note companion 料金"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note Companion は、ノートの整理、Vault とのチャット、音声と YouTube リンクの文字起こしを行うデスクトップ向け Obsidian プラグインです。** MIT ライセンスで、有料のクラウドアカウントか自分で運用するバックエンドを通じて動作します。このレビューはリポジトリ、公式サイト、リリースノートに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Note Companion はノートを自分のマシンに留めますか？",
        "answer": "クラウドモードでは留まりません。公式サイトによると、チャットのメッセージ、ノートの内容、音声は米国の OpenAI に送られます。一方 README によると、セルフホストのバックエンドは自分で管理するインフラ上で動作します。",
        "bullets": [
          "MIT ライセンス。クラウドは月額 $15（7 日間のトライアル付き）、セルフホストは無料です。",
          "Windows・macOS・Linux のデスクトップ版 Obsidian 専用で、モバイルではプラグインが読み込まれません。",
          "確認した最新リリース：3.6.55（2026年12月20日公開）。"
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
        "label": "Note Companionの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-note-companion"
      },
      {
        "label": "クラウドかセルフホストか",
        "anchor": "cloud-or-self-hosted"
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
            "text": "Note Companion は、AI による整理、Vault チャット、文字起こしを加える MIT ライセンスの Obsidian プラグインです。"
          },
          {
            "type": "plain-terms",
            "text": "Obsidian のコミュニティプラグインからインストールし、クラウドのライセンスキーを有効化するか、自分のサーバーを指定します。AI の処理はプラグイン内ではなく、そのサーバーで行われます。"
          }
        ],
        "items": [
          "ライセンス：MIT。LICENSE ファイルによると、著作権は Nexus JPF Inc. が保有しています。",
          "クラウドプラン：月額 $15 で約 1000 ノート、文字起こし 300 分。7 日間のトライアル付きです。",
          "セルフホスト：無料。Docker か Node.js のビルドと、自分の AI プロバイダーキーを使います。",
          "ローカルモデル：チャットでは Ollama に対応しています。プラグイン内の方法は README で実験的とされています。",
          "確認した最新リリース：3.6.55（2026年12月20日公開）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Note Companion の入手",
        "content": [
          "**Note Companion は Obsidian のコミュニティプラグインからインストールし、その後クラウドアカウントかセルフホストのサーバーを選びます。** リリースのファイルはプラグイン本体（main.js、manifest.json、styles.css）で、別途デスクトップ用インストーラーはありません。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[notecompanion.ai](https://www.notecompanion.ai)"
          },
          {
            "項目": "Obsidian にインストール",
            "リンク": "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000)"
          },
          {
            "項目": "リリース",
            "リンク": "[Note Companion releases](https://github.com/Nexus-JPF/note-companion/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Note Companion on GitHub](https://github.com/Nexus-JPF/note-companion)"
          },
          {
            "項目": "セルフホストガイド",
            "リンク": "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Privacy policy](https://www.notecompanion.ai/privacy)"
          }
        ],
        "note": "マニフェストでデスクトップ専用とされているため、iPhone・iPad・Android の Obsidian では読み込まれません。リポジトリには別のモバイルアプリも含まれますが、README によると開発は一時停止中です。 提供元は価格を米ドルで表示しており、価格は地域によって異なります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Note Companion"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Note Companion": "3.6.55"
          },
          {
            "項目": "公開日",
            "Note Companion": "2026年12月20日"
          },
          {
            "項目": "master の最終コミット",
            "Note Companion": "2026年12月20日"
          },
          {
            "項目": "ライセンス",
            "Note Companion": "MIT"
          },
          {
            "項目": "対応環境",
            "Note Companion": "Windows・macOS・Linux の Obsidian"
          },
          {
            "項目": "料金",
            "Note Companion": "クラウド月額 $15、セルフホストは無料"
          },
          {
            "項目": "旧名称",
            "Note Companion": "File Organizer 2000"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note-companion",
        "title": "Note Companion のできること",
        "content": [
          "**Note Companion は、Obsidian の Vault に整理機能、Inbox、チャットパネル、文字起こしを加えます。** 整理機能はフォルダ・タグ・タイトル・テンプレートを提案し、Inbox フォルダでは自動適用もできます。",
          "チャットではファイル・フォルダ・タグを @ でメンションでき、YouTube のリンクに指示を添えて貼ると文字起こしと要約が返ります。音声・動画ファイルの文字起こしもでき、会議レコーダーは文字起こしとアクション項目をノートに追加できます。",
          "リリース 3.6.55 ではサインインが変わり、その前の 3.6.5x では学習用の質問、学習ノート、マインドマップが変わりました。"
        ]
      },
      "details": {
        "id": "cloud-or-self-hosted",
        "title": "クラウドかセルフホストか",
        "content": [
          "**プラグインには AI プロバイダーキーの入力欄がなく、キーはサーバー側で管理します。どのモデルが動くかは、クラウドアカウントか自分のバックエンドで決まります。** 公式サイトの FAQ は、クラウドサービスのモデルとして GPT-4.1-mini を挙げています。"
        ],
        "columns": [
          "モード",
          "プロジェクトの説明",
          "制限"
        ],
        "rows": [
          {
            "モード": "クラウド",
            "プロジェクトの説明": "Web ダッシュボードのライセンスキー。月額 $15、7 日間のトライアル",
            "制限": "$30 の Pro は近日公開と表記"
          },
          {
            "モード": "セルフホスト",
            "プロジェクトの説明": "Docker か Node.js のバックエンドと自分のプロバイダーキー",
            "制限": "サーバーに最低 4 GB の RAM が必要"
          },
          {
            "モード": "ローカルモデル",
            "プロジェクトの説明": "バックエンドの OPENAI_API_BASE 経由で Ollama",
            "制限": "README：チャットのみ、実験的"
          },
          {
            "モード": "モバイル",
            "プロジェクトの説明": "プラグインはデスクトップ専用",
            "制限": "モバイルアプリの開発は一時停止中"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**クラウドモードではノートの内容が米国の OpenAI で処理され、ポリシーにはほかに 8 社のサービス事業者が挙げられています。** PromptQuorum はプライバシーポリシーを読みましたが、会社の住所や国は記載されておらず、ネットワーク通信の検査は行っていません。"
        ],
        "items": [
          "FAQ によると、チャットメッセージ、ノートの内容、音声ファイル、Vault のコンテキストは OpenAI に送られ、エンドツーエンドでは暗号化されていません。",
          "FAQ によると、クラウドのデータは主に米国など EU 外で保存・処理されます。",
          "ポリシーによると、プラグイン自体は分析データやエラーレポートを送りません。サーバーのエラーレポートは PostHog に送られ、ノートの短い抜粋を含むことがあります。",
          "ポリシーは、第三者サービスとして Clerk、Vercel、OpenAI、PostHog、Stripe、Loops、Crisp、Cloudflare R2、Unkey を挙げています。",
          "README によると、ユーザー管理を無効にしたセルフホスト環境ではクラウドの利用状況データは収集されません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note Companion と代替ツールの比較",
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
            "ツール": "Note Companion",
            "こんなときに": "クラウドプランか自分のサーバーで、Obsidian に AI 整理・Vault チャット・文字起こしがほしいとき",
            "料金": "クラウド $15、セルフホスト無料"
          },
          {
            "ツール": "[Copilot for Obsidian](/ja/power-local-llm/copilot-for-obsidian-review)",
            "こんなときに": "ローカルモデル向けのチャットプラグインがほしいとき",
            "料金": "無料"
          },
          {
            "ツール": "[Smart Connections](/ja/power-local-llm/smart-connections-review)",
            "こんなときに": "ノートのセマンティック検索がほしいとき",
            "料金": "無料"
          },
          {
            "ツール": "[Text Generator](/ja/power-local-llm/text-generator-review)",
            "こんなときに": "ノート内でテキスト生成をしたいとき",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Note Companion は無料ですか？",
            "a": "プラグインは MIT ライセンスで、自分の AI キーを使えば無料でセルフホストできます。公式サイトによると、クラウドサービスは 7 日間のトライアル後に月額 $15 です。"
          },
          {
            "q": "Note Companion はローカルモデルを使えますか？",
            "a": "README には、バックエンド経由のチャットでの Ollama 対応と、Catalyst アクセスが必要なプラグイン内の実験的オプションが記載されています。頼る前にセルフホストガイドを確認してください。"
          },
          {
            "q": "Obsidian のモバイル版で動きますか？",
            "a": "いいえ。マニフェストでデスクトップ専用とされているため、iPhone・iPad・Android の Obsidian では読み込まれません。"
          },
          {
            "q": "File Organizer 2000 とは何ですか？",
            "a": "README によると、Note Companion の旧名称です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Note Companion は、AI による整理・Vault チャット・文字起こしがほしく、クラウド課金かサーバー運用のどちらかを受け入れられるデスクトップ版 Obsidian ユーザーに向いています。",
          "留意点は、クラウドモードではノートの内容が米国の OpenAI に送られること、ローカルモデル対応が実験的とされていること、モバイルでは動作しないこと、会社の所在国を確認できなかったことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/Nexus-JPF/note-companion) — README、ライセンス、マニフェスト。",
          "[Releases](https://github.com/Nexus-JPF/note-companion/releases) — バージョン 3.6.51 から 3.6.55。",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000) — プラグイン掲載ページ。",
          "[Website](https://www.notecompanion.ai) — 料金と FAQ。",
          "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md) — Docker と Node.js のセットアップ。",
          "[Privacy policy](https://www.notecompanion.ai/privacy) — データの扱いと事業者。"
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
    "heroImage": "/images/note-companion-review-hero-zh.webp",
    "title": "Note Companion 评测：可用云订阅或自托管后端的 Obsidian 插件",
    "seoTitle": "Note Companion 评测：Obsidian AI 插件，MIT，云端 $15",
    "intro": "Note Companion（原名 File Organizer 2000）是采用 MIT 许可证的 Obsidian 插件，可建议文件夹、标签和标题，与笔记库对话，并转录音频和 YouTube 链接。它在桌面版 Obsidian 中运行，需要付费云账户或自托管后端。本评测涵盖价格、数据流向和本地模型的限制。",
    "metaDescription": "Note Companion 是用于整理笔记、笔记库对话和转录的 MIT 许可 Obsidian 插件，云端套餐每月 $15，自托管后端免费。已核对来源。",
    "twitterDescription": "Note Companion 评测：用于整理笔记、对话和转录的 Obsidian 插件，支持云端或自托管 AI。已核对来源，未实际测试。",
    "audience": "希望用 AI 整理笔记、与笔记库对话、转录音频，并想知道笔记内容会发往何处的 Obsidian 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note companion review",
    "targetKeywords": [
      "note companion 评测",
      "note companion obsidian",
      "file organizer 2000",
      "obsidian ai 插件 自托管",
      "note companion 价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note Companion 是面向桌面的 Obsidian 插件，可整理笔记、与笔记库对话，并转录音频和 YouTube 链接。** 它采用 MIT 许可证，通过付费云账户或你自己运行的后端工作。本评测基于代码仓库、官网和发布说明，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Note Companion 会把我的笔记留在本机吗？",
        "answer": "云模式下不会。官网称聊天消息、笔记内容和音频会发送到美国的 OpenAI；README 则称自托管后端运行在你自己掌控的基础设施上。",
        "bullets": [
          "MIT 许可证；云套餐每月 $15，含 7 天试用，自托管免费。",
          "仅支持 Windows、macOS 和 Linux 上的桌面版 Obsidian，插件无法在移动端加载。",
          "已阅读的最新版本：3.6.55，发布于 2026年12月20日。"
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
        "label": "获取 Note Companion",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-note-companion"
      },
      {
        "label": "云端或自托管",
        "anchor": "cloud-or-self-hosted"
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
            "text": "Note Companion 是采用 MIT 许可证的 Obsidian 插件，提供 AI 整理、笔记库对话和转录功能。"
          },
          {
            "type": "plain-terms",
            "text": "你通过 Obsidian 的社区插件安装它，然后激活云端许可证密钥，或指向自己的服务器。AI 工作在该服务器上运行，而不是在插件内部。"
          }
        ],
        "items": [
          "许可证：MIT；根据 LICENSE 文件，版权归 Nexus JPF Inc. 所有。",
          "云套餐：每月 $15，约 1000 篇笔记和 300 分钟转录，含 7 天试用。",
          "自托管：免费，使用 Docker 或 Node.js 构建以及你自己的 AI 服务商密钥。",
          "本地模型：聊天支持 Ollama；README 称插件内的方式为实验性。",
          "已阅读的最新版本：3.6.55，发布于 2026年12月20日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Note Companion",
        "content": [
          "**从 Obsidian 社区插件安装 Note Companion，然后选择云账户或自托管服务器。** 发布文件是插件文件（main.js、manifest.json、styles.css），没有单独的桌面安装程序。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[notecompanion.ai](https://www.notecompanion.ai)"
          },
          {
            "项目": "在 Obsidian 中安装",
            "链接": "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000)"
          },
          {
            "项目": "发布页",
            "链接": "[Note Companion releases](https://github.com/Nexus-JPF/note-companion/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[Note Companion on GitHub](https://github.com/Nexus-JPF/note-companion)"
          },
          {
            "项目": "自托管指南",
            "链接": "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Privacy policy](https://www.notecompanion.ai/privacy)"
          }
        ],
        "note": "清单文件将该插件标记为仅限桌面，因此 iPhone、iPad 和 Android 上的 Obsidian 不会加载它。仓库中还有一个独立的移动应用，README 称其开发已暂停。 提供方以美元标价；价格可能因地区而异。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Note Companion"
        ],
        "rows": [
          {
            "项目": "版本",
            "Note Companion": "3.6.55"
          },
          {
            "项目": "发布日期",
            "Note Companion": "2026年12月20日"
          },
          {
            "项目": "master 最近提交",
            "Note Companion": "2026年12月20日"
          },
          {
            "项目": "许可证",
            "Note Companion": "MIT"
          },
          {
            "项目": "平台",
            "Note Companion": "Windows、macOS、Linux 上的 Obsidian"
          },
          {
            "项目": "价格",
            "Note Companion": "云端每月 $15；自托管免费"
          },
          {
            "项目": "原名",
            "Note Companion": "File Organizer 2000"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note-companion",
        "title": "Note Companion 的功能",
        "content": [
          "**Note Companion 为 Obsidian 笔记库增加整理器、收件箱、聊天面板和转录功能。** 整理器会建议文件夹、标签、标题和模板，收件箱文件夹可自动应用这些建议。",
          "聊天支持用 @ 提及文件、文件夹和标签；粘贴 YouTube 链接并附上指令，即可得到转录和摘要。音频和视频文件可以转录，会议录音器可把转录和待办事项加入笔记。",
          "3.6.55 版本调整了登录；此前的 3.6.5x 版本调整了学习问题、学习笔记和思维导图。"
        ]
      },
      "details": {
        "id": "cloud-or-self-hosted",
        "title": "云端或自托管",
        "content": [
          "**插件没有填写 AI 服务商密钥的位置，密钥由服务器管理，运行哪些模型取决于云账户或你自己的后端。** 官网 FAQ 提到云服务使用 GPT-4.1-mini。"
        ],
        "columns": [
          "模式",
          "项目说明",
          "限制"
        ],
        "rows": [
          {
            "模式": "云端",
            "项目说明": "来自网页后台的许可证密钥；每月 $15，7 天试用",
            "限制": "$30 的 Pro 标注为即将推出"
          },
          {
            "模式": "自托管",
            "项目说明": "Docker 或 Node.js 后端，使用你自己的服务商密钥",
            "限制": "服务器至少需要 4 GB 内存"
          },
          {
            "模式": "本地模型",
            "项目说明": "通过后端的 OPENAI_API_BASE 使用 Ollama",
            "限制": "README：仅聊天，实验性"
          },
          {
            "模式": "移动端",
            "项目说明": "插件仅限桌面",
            "限制": "移动应用开发已暂停"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**在云模式下，你的笔记内容由美国的 OpenAI 处理，政策还列出另外八家服务提供商。** PromptQuorum 阅读了隐私政策，其中未给出公司地址或国家，我们也没有检查网络流量。"
        ],
        "items": [
          "FAQ 称聊天消息、笔记内容、音频文件和笔记库上下文会发送给 OpenAI，且未做端到端加密。",
          "FAQ 称云端数据在欧盟以外存储和处理，主要在美国。",
          "政策称插件自身不发送分析数据或错误报告；服务器的错误报告发送到 PostHog，可能包含笔记的一小段摘录。",
          "政策将 Clerk、Vercel、OpenAI、PostHog、Stripe、Loops、Crisp、Cloudflare R2 和 Unkey 列为第三方服务。",
          "README 称关闭用户管理的自托管实例不收集云端使用数据。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note Companion 与替代方案",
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
            "工具": "Note Companion",
            "适合的情况": "想在 Obsidian 中使用 AI 整理、笔记库对话和转录，并接受云套餐或自建服务器",
            "价格": "云端 $15；自托管免费"
          },
          {
            "工具": "[Copilot for Obsidian](/zh/power-local-llm/copilot-for-obsidian-review)",
            "适合的情况": "想要连接本地模型的聊天插件",
            "价格": "免费"
          },
          {
            "工具": "[Smart Connections](/zh/power-local-llm/smart-connections-review)",
            "适合的情况": "想要笔记的语义搜索",
            "价格": "免费"
          },
          {
            "工具": "[Text Generator](/zh/power-local-llm/text-generator-review)",
            "适合的情况": "想在笔记中生成文本",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Note Companion 免费吗？",
            "a": "插件采用 MIT 许可证，使用你自己的 AI 密钥可免费自托管。据官网，云服务在 7 天试用后每月 $15。"
          },
          {
            "q": "Note Companion 能使用本地模型吗？",
            "a": "README 提到可通过后端在聊天中使用 Ollama，并有一个需要 Catalyst 权限的插件内实验性选项。依赖它之前请先查看自托管指南。"
          },
          {
            "q": "能在 Obsidian 移动版上运行吗？",
            "a": "不能。清单文件将插件标记为仅限桌面，因此 iPhone、iPad 和 Android 上的 Obsidian 不会加载它。"
          },
          {
            "q": "File Organizer 2000 是什么？",
            "a": "据 README，是 Note Companion 的旧名称。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Note Companion 适合使用桌面版 Obsidian、想要 AI 整理、笔记库对话和转录，并接受云订阅或自行运行服务器的用户。",
          "需要注意：云模式会把笔记内容发送给美国的 OpenAI，本地模型支持被标为实验性，插件不能在移动端运行，公司所在国家也未能确认。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/Nexus-JPF/note-companion) — README、许可证和清单。",
          "[Releases](https://github.com/Nexus-JPF/note-companion/releases) — 版本 3.6.51 至 3.6.55。",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000) — 插件列表。",
          "[Website](https://www.notecompanion.ai) — 价格和 FAQ。",
          "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md) — Docker 和 Node.js 设置。",
          "[Privacy policy](https://www.notecompanion.ai/privacy) — 数据处理和服务商。"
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
    "heroImage": "/images/note-companion-review-hero-pt.webp",
    "title": "Análise do Note Companion: plugin do Obsidian com assinatura na nuvem ou backend autohospedado",
    "seoTitle": "Análise do Note Companion: plugin de IA do Obsidian, MIT, US$ 15",
    "intro": "O Note Companion, antes File Organizer 2000, é um plugin do Obsidian com licença MIT que sugere pastas, tags e títulos, conversa com seu cofre e transcreve áudio e links do YouTube. Funciona no Obsidian para desktop e exige uma conta paga na nuvem ou um backend autohospedado. Esta análise cobre preços, fluxo de dados e limites dos modelos locais.",
    "metaDescription": "O Note Companion é um plugin do Obsidian com licença MIT para organizar notas, conversar com o cofre e transcrever, com plano na nuvem de US$ 15 por mês ou backend autohospedado grátis. Fontes verificadas.",
    "twitterDescription": "Análise do Note Companion: plugin do Obsidian para organizar notas, chat e transcrição, com IA na nuvem ou autohospedada. Fontes verificadas, sem teste prático.",
    "audience": "Usuários do Obsidian que querem ajuda de IA para organizar notas, conversar com o cofre e transcrever áudio, e que querem saber para onde vai o conteúdo das notas.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note companion review",
    "targetKeywords": [
      "análise note companion",
      "note companion obsidian",
      "file organizer 2000",
      "plugin ia obsidian autohospedado",
      "preço note companion"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Note Companion é um plugin do Obsidian para desktop que organiza notas, conversa com seu cofre e transcreve áudio e links do YouTube.** Tem licença MIT e funciona com uma conta paga na nuvem ou com um backend que você mesmo hospeda. Esta análise se baseia no repositório, no site e nas notas de versão, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Note Companion mantém minhas notas no meu próprio computador?",
        "answer": "Não no modo nuvem. O site diz que mensagens do chat, conteúdo das notas e áudio são enviados à OpenAI nos Estados Unidos, enquanto o README diz que um backend autohospedado roda em uma infraestrutura que você controla.",
        "bullets": [
          "Licença MIT; plano na nuvem de US$ 15 por mês com 7 dias de teste, autohospedagem grátis.",
          "Somente Obsidian para desktop em Windows, macOS e Linux; o plugin não carrega no celular.",
          "Última versão lida: 3.6.55, publicada em 20 de dezembro de 2026."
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
        "label": "Obter o Note Companion",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-note-companion"
      },
      {
        "label": "Nuvem ou autohospedado",
        "anchor": "cloud-or-self-hosted"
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
            "text": "O Note Companion é um plugin do Obsidian com licença MIT que adiciona organização com IA, chat com o cofre e transcrição."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala pelos plugins da comunidade do Obsidian e depois ativa uma chave de licença na nuvem ou o aponta para o seu próprio servidor. O trabalho de IA roda nesse servidor, não dentro do plugin."
          }
        ],
        "items": [
          "Licença: MIT; os direitos autorais pertencem à Nexus JPF Inc., segundo o arquivo LICENSE.",
          "Plano na nuvem: US$ 15 por mês para cerca de 1000 notas e 300 minutos de transcrição, com 7 dias de teste.",
          "Autohospedagem: grátis, com Docker ou um build do Node.js e suas próprias chaves de IA.",
          "Modelos locais: o Ollama é compatível com o chat; o README chama de experimental o caminho dentro do plugin.",
          "Última versão lida: 3.6.55, publicada em 20 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Note Companion",
        "content": [
          "**Instale o Note Companion pelos plugins da comunidade do Obsidian e depois escolha a conta na nuvem ou o servidor autohospedado.** Os arquivos da versão são os do plugin (main.js, manifest.json, styles.css); não há um instalador de desktop separado."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[notecompanion.ai](https://www.notecompanion.ai)"
          },
          {
            "Item": "Instalar no Obsidian",
            "Link": "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000)"
          },
          {
            "Item": "Versões",
            "Link": "[Note Companion releases](https://github.com/Nexus-JPF/note-companion/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Note Companion on GitHub](https://github.com/Nexus-JPF/note-companion)"
          },
          {
            "Item": "Guia de autohospedagem",
            "Link": "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Privacy policy](https://www.notecompanion.ai/privacy)"
          }
        ],
        "note": "O manifesto marca o plugin como somente para desktop, então o Obsidian no iPhone, iPad e Android não o carrega. O repositório também contém um app móvel separado, cujo desenvolvimento está em pausa, segundo o README. O fornecedor informa os preços em dólares americanos. Os preços no Brasil podem variar."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Note Companion"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Note Companion": "3.6.55"
          },
          {
            "Atributo": "Publicada em",
            "Note Companion": "20 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit na master",
            "Note Companion": "20 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Note Companion": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Note Companion": "Obsidian no Windows, macOS, Linux"
          },
          {
            "Atributo": "Preço",
            "Note Companion": "Nuvem US$ 15 por mês; autohospedagem grátis"
          },
          {
            "Atributo": "Nome anterior",
            "Note Companion": "File Organizer 2000"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note-companion",
        "title": "O que o Note Companion faz",
        "content": [
          "**O Note Companion adiciona a um cofre do Obsidian um organizador, uma caixa de entrada, um painel de chat e transcrição.** O organizador sugere pastas, tags, títulos e modelos, e a pasta de entrada pode aplicá-los automaticamente.",
          "O chat aceita menções com @ de arquivos, pastas e tags, e colar um link do YouTube com uma instrução devolve transcrição e resumo. Arquivos de áudio e vídeo podem ser transcritos, e um gravador de reuniões pode adicionar a transcrição e as ações a uma nota.",
          "A versão 3.6.55 mudou o login; as versões 3.6.5x anteriores mudaram perguntas de estudo, notas de estudo e mapas mentais."
        ]
      },
      "details": {
        "id": "cloud-or-self-hosted",
        "title": "Nuvem ou autohospedado",
        "content": [
          "**O plugin não tem campo para chaves de provedores de IA; elas ficam no servidor, e a conta na nuvem ou o seu backend decide quais modelos rodam.** O FAQ do site cita o GPT-4.1-mini para o serviço na nuvem."
        ],
        "columns": [
          "Modo",
          "O que o projeto diz",
          "Limite"
        ],
        "rows": [
          {
            "Modo": "Nuvem",
            "O que o projeto diz": "Chave de licença do painel web; US$ 15 por mês, 7 dias de teste",
            "Limite": "Pro a US$ 30 aparece como em breve"
          },
          {
            "Modo": "Autohospedado",
            "O que o projeto diz": "Backend Docker ou Node.js com suas chaves de provedor",
            "Limite": "Servidor precisa de no mínimo 4 GB de RAM"
          },
          {
            "Modo": "Modelos locais",
            "O que o projeto diz": "Ollama via OPENAI_API_BASE no backend",
            "Limite": "README: só chat, experimental"
          },
          {
            "Modo": "Celular",
            "O que o projeto diz": "Plugin somente para desktop",
            "Limite": "Desenvolvimento do app móvel em pausa"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**No modo nuvem, a OpenAI processa nos Estados Unidos o conteúdo das suas notas, e a política lista outros oito provedores de serviço.** A PromptQuorum leu a política de privacidade, que não informa endereço nem país da empresa, e não inspecionou o tráfego de rede."
        ],
        "items": [
          "O FAQ diz que mensagens do chat, conteúdo das notas, arquivos de áudio e contexto do cofre são enviados à OpenAI e não têm criptografia de ponta a ponta.",
          "O FAQ diz que os dados na nuvem são armazenados e processados fora da UE, principalmente nos Estados Unidos.",
          "A política diz que o plugin não envia analíticas nem relatórios de erro por conta própria; os relatórios de erro do servidor vão para o PostHog e podem conter um trecho curto de uma nota.",
          "A política lista Clerk, Vercel, OpenAI, PostHog, Stripe, Loops, Crisp, Cloudflare R2 e Unkey como serviços de terceiros.",
          "O README diz que uma instância autohospedada com o gerenciamento de usuários desativado não coleta dados de uso na nuvem."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note Companion x alternativas",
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
            "Ferramenta": "Note Companion",
            "Escolha se": "Você quer organização com IA, chat com o cofre e transcrição no Obsidian, com plano na nuvem ou servidor próprio",
            "Preço": "Nuvem US$ 15; autohospedagem grátis"
          },
          {
            "Ferramenta": "[Copilot for Obsidian](/pt/power-local-llm/copilot-for-obsidian-review)",
            "Escolha se": "Você quer um plugin de chat para modelos locais",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Smart Connections](/pt/power-local-llm/smart-connections-review)",
            "Escolha se": "Você quer busca semântica nas notas",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Text Generator](/pt/power-local-llm/text-generator-review)",
            "Escolha se": "Você quer gerar texto dentro das notas",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Note Companion é grátis?",
            "a": "O plugin tem licença MIT e pode ser autohospedado de graça com suas próprias chaves de IA. Segundo o site, o serviço na nuvem custa US$ 15 por mês após 7 dias de teste."
          },
          {
            "q": "O Note Companion pode usar modelos locais?",
            "a": "O README descreve compatibilidade com o Ollama para o chat via backend e uma opção experimental no plugin que exige acesso Catalyst. Confira o guia de autohospedagem antes de depender disso."
          },
          {
            "q": "Funciona no Obsidian para celular?",
            "a": "Não. O manifesto marca o plugin como somente para desktop, então o Obsidian no iPhone, iPad e Android não o carrega."
          },
          {
            "q": "O que era o File Organizer 2000?",
            "a": "O nome anterior do Note Companion, segundo o README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Note Companion serve para usuários do Obsidian no desktop que querem organização com IA, chat com o cofre e transcrição e aceitam uma assinatura na nuvem ou rodar um servidor.",
          "As ressalvas: no modo nuvem o conteúdo das notas vai para a OpenAI nos Estados Unidos, o suporte a modelos locais é chamado de experimental, o plugin não roda no celular e o país da empresa não pôde ser confirmado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/Nexus-JPF/note-companion) — README, licença e manifesto.",
          "[Releases](https://github.com/Nexus-JPF/note-companion/releases) — versões 3.6.51 a 3.6.55.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000) — página do plugin.",
          "[Website](https://www.notecompanion.ai) — preços e FAQ.",
          "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md) — configuração com Docker e Node.js.",
          "[Privacy policy](https://www.notecompanion.ai/privacy) — tratamento de dados e provedores."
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
    "heroImage": "/images/note-companion-review-hero-ar.webp",
    "title": "مراجعة Note Companion: إضافة Obsidian باشتراك سحابي أو بخادم مستضاف ذاتيًا",
    "seoTitle": "مراجعة Note Companion: إضافة ذكاء اصطناعي لـ Obsidian، MIT، 15 $",
    "intro": "إضافة Note Companion، واسمها السابق File Organizer 2000، إضافة لـ Obsidian برخصة MIT تقترح المجلدات والوسوم والعناوين، وتتحدث مع خزنتك، وتنسخ الصوت وروابط يوتيوب نصيًا. تعمل في Obsidian لسطح المكتب وتحتاج إلى حساب سحابي مدفوع أو خادم مستضاف ذاتيًا. تغطي المراجعة الأسعار وتدفق البيانات وحدود النماذج المحلية.",
    "metaDescription": "Note Companion إضافة لـ Obsidian برخصة MIT لتنظيم الملاحظات والدردشة مع الخزنة والنسخ النصي، بخطة سحابية بـ 15 $ شهريًا أو خادم مستضاف ذاتيًا مجانًا. المصادر مراجعة.",
    "twitterDescription": "مراجعة Note Companion: إضافة لـ Obsidian لتنظيم الملاحظات والدردشة والنسخ النصي بذكاء اصطناعي سحابي أو مستضاف ذاتيًا. المصادر مراجعة دون اختبار عملي.",
    "audience": "مستخدمو Obsidian الذين يريدون مساعدة الذكاء الاصطناعي في تنظيم الملاحظات والدردشة مع الخزنة ونسخ الصوت نصيًا، ويريدون معرفة وجهة محتوى ملاحظاتهم.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note companion review",
    "targetKeywords": [
      "مراجعة note companion",
      "note companion obsidian",
      "file organizer 2000",
      "إضافة ذكاء اصطناعي obsidian استضافة ذاتية",
      "سعر note companion"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note Companion إضافة لـ Obsidian على سطح المكتب تنظّم الملاحظات وتتحدث مع خزنتك وتنسخ الصوت وروابط يوتيوب نصيًا.** وهي برخصة MIT وتعمل عبر حساب سحابي مدفوع أو عبر خادم تستضيفه بنفسك. تستند المراجعة إلى المستودع والموقع وملاحظات الإصدار، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Note Companion ملاحظاتي على جهازي؟",
        "answer": "ليس في الوضع السحابي. يذكر الموقع أن رسائل الدردشة ومحتوى الملاحظات والصوت تُرسل إلى OpenAI في الولايات المتحدة، بينما يذكر README أن الخادم المستضاف ذاتيًا يعمل على بنية تحتية تتحكم بها.",
        "bullets": [
          "رخصة MIT؛ الخطة السحابية 15 $ شهريًا مع تجربة 7 أيام، والاستضافة الذاتية مجانية.",
          "Obsidian لسطح المكتب فقط على Windows وmacOS وLinux؛ لا تُحمَّل الإضافة على الجوال.",
          "آخر إصدار تمت قراءته: 3.6.55، نُشر في 20 ديسمبر 2026."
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
        "label": "الحصول على Note Companion",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-note-companion"
      },
      {
        "label": "سحابي أو مستضاف ذاتيًا",
        "anchor": "cloud-or-self-hosted"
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
            "text": "Note Companion إضافة لـ Obsidian برخصة MIT تضيف تنظيمًا بالذكاء الاصطناعي ودردشة مع الخزنة ونسخًا نصيًا."
          },
          {
            "type": "plain-terms",
            "text": "تثبّتها من إضافات المجتمع في Obsidian ثم تفعّل مفتاح ترخيص سحابيًا أو توجّهها إلى خادمك الخاص. يجري عمل الذكاء الاصطناعي على ذلك الخادم لا داخل الإضافة."
          }
        ],
        "items": [
          "الرخصة: MIT؛ وحقوق النشر لشركة Nexus JPF Inc. بحسب ملف LICENSE.",
          "الخطة السحابية: 15 $ شهريًا لنحو 1000 ملاحظة و300 دقيقة نسخ نصي، مع تجربة 7 أيام.",
          "الاستضافة الذاتية: مجانية، باستخدام Docker أو بناء Node.js ومفاتيح مزوّد الذكاء الاصطناعي الخاصة بك.",
          "النماذج المحلية: يدعم الدردشة Ollama؛ ويصف README المسار داخل الإضافة بأنه تجريبي.",
          "آخر إصدار تمت قراءته: 3.6.55، نُشر في 20 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Note Companion",
        "content": [
          "**ثبّت Note Companion من إضافات المجتمع في Obsidian ثم اختر الحساب السحابي أو الخادم المستضاف ذاتيًا.** ملفات الإصدار هي ملفات الإضافة (main.js وmanifest.json وstyles.css)، ولا يوجد مثبّت منفصل لسطح المكتب."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[notecompanion.ai](https://www.notecompanion.ai)"
          },
          {
            "البند": "التثبيت في Obsidian",
            "الرابط": "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Note Companion releases](https://github.com/Nexus-JPF/note-companion/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Note Companion on GitHub](https://github.com/Nexus-JPF/note-companion)"
          },
          {
            "البند": "دليل الاستضافة الذاتية",
            "الرابط": "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[Privacy policy](https://www.notecompanion.ai/privacy)"
          }
        ],
        "note": "يحدد ملف البيان أن الإضافة لسطح المكتب فقط، لذا لا يحمّلها Obsidian على iPhone وiPad وAndroid. ويحتوي المستودع أيضًا على تطبيق جوال منفصل يقول README إن تطويره متوقف مؤقتًا. يعرض المزوّد الأسعار بالدولار الأمريكي؛ وقد تختلف الأسعار حسب بلدك."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Note Companion"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Note Companion": "3.6.55"
          },
          {
            "البند": "تاريخ النشر",
            "Note Companion": "20 ديسمبر 2026"
          },
          {
            "البند": "آخر commit على master",
            "Note Companion": "20 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Note Companion": "MIT"
          },
          {
            "البند": "المنصة",
            "Note Companion": "Obsidian على Windows وmacOS وLinux"
          },
          {
            "البند": "السعر",
            "Note Companion": "السحابة 15 $ شهريًا؛ الاستضافة الذاتية مجانية"
          },
          {
            "البند": "الاسم السابق",
            "Note Companion": "File Organizer 2000"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note-companion",
        "title": "ما الذي يفعله Note Companion",
        "content": [
          "**يضيف Note Companion إلى خزنة Obsidian منظِّمًا وصندوق وارد ولوحة دردشة ونسخًا نصيًا.** يقترح المنظِّم المجلدات والوسوم والعناوين والقوالب، ويمكن لمجلد الوارد تطبيقها تلقائيًا.",
          "تقبل الدردشة الإشارة بـ @ إلى الملفات والمجلدات والوسوم، ولصق رابط يوتيوب مع تعليمات يعيد نسخًا نصيًا وملخصًا. يمكن نسخ ملفات الصوت والفيديو، ويمكن لمسجّل الاجتماعات إضافة النص المنسوخ وبنود العمل إلى ملاحظة.",
          "غيّر الإصدار 3.6.55 تسجيل الدخول؛ وغيّرت إصدارات 3.6.5x السابقة أسئلة الدراسة وملاحظات الدراسة والخرائط الذهنية."
        ]
      },
      "details": {
        "id": "cloud-or-self-hosted",
        "title": "سحابي أو مستضاف ذاتيًا",
        "content": [
          "**لا يوجد في الإضافة حقل لمفاتيح مزوّدي الذكاء الاصطناعي؛ فهي تخص الخادم، والحساب السحابي أو خادمك الخاص هو الذي يحدد النماذج التي تعمل.** تذكر الأسئلة الشائعة في الموقع GPT-4.1-mini للخدمة السحابية."
        ],
        "columns": [
          "الوضع",
          "ما يقوله المشروع",
          "الحد"
        ],
        "rows": [
          {
            "الوضع": "سحابي",
            "ما يقوله المشروع": "مفتاح ترخيص من لوحة الويب؛ 15 $ شهريًا مع تجربة 7 أيام",
            "الحد": "Pro بـ 30 $ مذكور على أنه قريبًا"
          },
          {
            "الوضع": "مستضاف ذاتيًا",
            "ما يقوله المشروع": "خادم Docker أو Node.js بمفاتيح مزوّدك",
            "الحد": "يحتاج الخادم إلى 4 GB من الذاكرة كحد أدنى"
          },
          {
            "الوضع": "نماذج محلية",
            "ما يقوله المشروع": "Ollama عبر OPENAI_API_BASE في الخادم",
            "الحد": "README: للدردشة فقط، تجريبي"
          },
          {
            "الوضع": "الجوال",
            "ما يقوله المشروع": "الإضافة لسطح المكتب فقط",
            "الحد": "تطوير تطبيق الجوال متوقف"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**في الوضع السحابي تعالج OpenAI محتوى ملاحظاتك في الولايات المتحدة، وتذكر السياسة ثمانية مزوّدي خدمة آخرين.** قرأت PromptQuorum سياسة الخصوصية التي لا تذكر عنوان الشركة ولا بلدها، ولم تفحص حركة الشبكة."
        ],
        "items": [
          "تقول الأسئلة الشائعة إن رسائل الدردشة ومحتوى الملاحظات وملفات الصوت وسياق الخزنة تُرسل إلى OpenAI وليست مشفرة من طرف إلى طرف.",
          "تقول الأسئلة الشائعة إن بيانات السحابة تُخزَّن وتُعالَج خارج الاتحاد الأوروبي، وأساسًا في الولايات المتحدة.",
          "تقول السياسة إن الإضافة نفسها لا ترسل بيانات تحليلية ولا تقارير أخطاء؛ وتذهب تقارير أخطاء الخادم إلى PostHog وقد تتضمن مقتطفًا قصيرًا من ملاحظة.",
          "تذكر السياسة Clerk وVercel وOpenAI وPostHog وStripe وLoops وCrisp وCloudflare R2 وUnkey كخدمات طرف ثالث.",
          "يقول README إن النسخة المستضافة ذاتيًا مع تعطيل إدارة المستخدمين لا تجمع بيانات استخدام سحابية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note Companion مقابل البدائل",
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
            "الأداة": "Note Companion",
            "اخترها عندما": "تريد تنظيمًا بالذكاء الاصطناعي ودردشة مع الخزنة ونسخًا نصيًا في Obsidian بخطة سحابية أو بخادمك",
            "السعر": "السحابة 15 $؛ الاستضافة الذاتية مجانية"
          },
          {
            "الأداة": "[Copilot for Obsidian](/ar/power-local-llm/copilot-for-obsidian-review)",
            "اخترها عندما": "تريد إضافة دردشة للنماذج المحلية",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Smart Connections](/ar/power-local-llm/smart-connections-review)",
            "اخترها عندما": "تريد بحثًا دلاليًا في الملاحظات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Text Generator](/ar/power-local-llm/text-generator-review)",
            "اخترها عندما": "تريد توليد نص داخل الملاحظات",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Note Companion مجاني؟",
            "a": "الإضافة برخصة MIT ويمكن استضافتها ذاتيًا مجانًا بمفاتيح الذكاء الاصطناعي الخاصة بك. بحسب الموقع تكلّف الخدمة السحابية 15 $ شهريًا بعد تجربة 7 أيام."
          },
          {
            "q": "هل يستطيع Note Companion استخدام نماذج محلية؟",
            "a": "يصف README دعم Ollama للدردشة عبر الخادم وخيارًا تجريبيًا داخل الإضافة يحتاج إلى وصول Catalyst. راجع دليل الاستضافة الذاتية قبل الاعتماد عليه."
          },
          {
            "q": "هل يعمل في Obsidian على الجوال؟",
            "a": "لا. يحدد ملف البيان أن الإضافة لسطح المكتب فقط، لذا لا يحمّلها Obsidian على iPhone وiPad وAndroid."
          },
          {
            "q": "ما هو File Organizer 2000؟",
            "a": "هو الاسم السابق لـ Note Companion بحسب README."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Note Companion مستخدمي Obsidian على سطح المكتب الذين يريدون تنظيمًا بالذكاء الاصطناعي ودردشة مع الخزنة ونسخًا نصيًا ويقبلون اشتراكًا سحابيًا أو تشغيل خادم.",
          "التحفظات: الوضع السحابي يرسل محتوى الملاحظات إلى OpenAI في الولايات المتحدة، ودعم النماذج المحلية موصوف بأنه تجريبي، والإضافة لا تعمل على الجوال، ولم يمكن تأكيد بلد الشركة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/Nexus-JPF/note-companion) — README والرخصة وملف البيان.",
          "[Releases](https://github.com/Nexus-JPF/note-companion/releases) — الإصدارات 3.6.51 إلى 3.6.55.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000) — صفحة الإضافة.",
          "[Website](https://www.notecompanion.ai) — الأسعار والأسئلة الشائعة.",
          "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md) — إعداد Docker وNode.js.",
          "[Privacy policy](https://www.notecompanion.ai/privacy) — معالجة البيانات والمزوّدون."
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
    "heroImage": "/images/note-companion-review-hero-ko.webp",
    "title": "Note Companion 리뷰: 클라우드 구독 또는 셀프 호스팅 백엔드를 쓰는 Obsidian 플러그인",
    "seoTitle": "Note Companion 리뷰: Obsidian AI 플러그인, MIT, $15",
    "intro": "Note Companion(이전 이름 File Organizer 2000)은 폴더·태그·제목을 제안하고 보관함과 대화하며 오디오와 YouTube 링크를 전사하는 MIT 라이선스의 Obsidian 플러그인입니다. 데스크톱용 Obsidian에서 실행되며 유료 클라우드 계정이나 직접 운영하는 백엔드가 필요합니다. 이 리뷰는 가격, 데이터 흐름, 로컬 모델의 한계를 다룹니다.",
    "metaDescription": "Note Companion은 노트 정리, 보관함 채팅, 전사를 제공하는 MIT 라이선스 Obsidian 플러그인으로, 클라우드는 월 $15, 셀프 호스팅은 무료입니다. 출처 확인 완료.",
    "twitterDescription": "Note Companion 리뷰: 노트 정리, 채팅, 전사를 제공하는 Obsidian 플러그인. 클라우드 또는 셀프 호스팅 AI 지원. 출처 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "노트 정리, 보관함과의 대화, 오디오 전사에 AI의 도움을 받고 싶고 노트 내용이 어디로 가는지 알고 싶은 Obsidian 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "note companion review",
    "targetKeywords": [
      "note companion 리뷰",
      "note companion obsidian",
      "file organizer 2000",
      "obsidian ai 플러그인 셀프 호스팅",
      "note companion 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Note Companion은 노트를 정리하고 보관함과 대화하며 오디오와 YouTube 링크를 전사하는 데스크톱용 Obsidian 플러그인입니다.** MIT 라이선스이며 유료 클라우드 계정이나 직접 운영하는 백엔드로 작동합니다. 이 리뷰는 저장소, 웹사이트, 릴리스 노트를 바탕으로 했으며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Note Companion은 노트를 내 컴퓨터에만 두나요?",
        "answer": "클라우드 모드에서는 그렇지 않습니다. 웹사이트에 따르면 채팅 메시지, 노트 내용, 오디오는 미국의 OpenAI로 전송되며, README에 따르면 셀프 호스팅 백엔드는 직접 관리하는 인프라에서 실행됩니다.",
        "bullets": [
          "MIT 라이선스. 클라우드 요금제는 월 $15에 7일 체험이 있고, 셀프 호스팅은 무료입니다.",
          "Windows, macOS, Linux의 데스크톱용 Obsidian 전용이며 모바일에서는 플러그인이 로드되지 않습니다.",
          "확인한 최신 릴리스: 3.6.55(2026년 12월 20일 공개)."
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
        "label": "Note Companion 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is-note-companion"
      },
      {
        "label": "클라우드 또는 셀프 호스팅",
        "anchor": "cloud-or-self-hosted"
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
            "text": "Note Companion은 AI 정리, 보관함 채팅, 전사를 더해 주는 MIT 라이선스 Obsidian 플러그인입니다."
          },
          {
            "type": "plain-terms",
            "text": "Obsidian의 커뮤니티 플러그인에서 설치한 뒤 클라우드 라이선스 키를 활성화하거나 직접 운영하는 서버를 지정합니다. AI 작업은 플러그인 안이 아니라 그 서버에서 실행됩니다."
          }
        ],
        "items": [
          "라이선스: MIT. LICENSE 파일에 따르면 저작권은 Nexus JPF Inc.에 있습니다.",
          "클라우드 요금제: 월 $15에 약 1000개 노트와 전사 300분이며 7일 체험이 있습니다.",
          "셀프 호스팅: 무료이며 Docker 또는 Node.js 빌드와 직접 마련한 AI 제공자 키를 사용합니다.",
          "로컬 모델: 채팅에서 Ollama를 지원하며, README는 플러그인 내 방식을 실험적이라고 표시합니다.",
          "확인한 최신 릴리스: 3.6.55(2026년 12월 20일 공개)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Note Companion 받기",
        "content": [
          "**Obsidian의 커뮤니티 플러그인에서 Note Companion을 설치한 다음 클라우드 계정이나 셀프 호스팅 서버를 선택합니다.** 릴리스 파일은 플러그인 파일(main.js, manifest.json, styles.css)이며 별도의 데스크톱 설치 프로그램은 없습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[notecompanion.ai](https://www.notecompanion.ai)"
          },
          {
            "항목": "Obsidian에서 설치",
            "링크": "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000)"
          },
          {
            "항목": "릴리스",
            "링크": "[Note Companion releases](https://github.com/Nexus-JPF/note-companion/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Note Companion on GitHub](https://github.com/Nexus-JPF/note-companion)"
          },
          {
            "항목": "셀프 호스팅 가이드",
            "링크": "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Privacy policy](https://www.notecompanion.ai/privacy)"
          }
        ],
        "note": "매니페스트에 데스크톱 전용으로 표시되어 있어 iPhone, iPad, Android의 Obsidian에서는 로드되지 않습니다. 저장소에는 별도의 모바일 앱도 있으나 README에 따르면 개발이 일시 중단된 상태입니다. 제공업체는 가격을 미국 달러로 표시하며 한국에서의 가격은 다를 수 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Note Companion"
        ],
        "rows": [
          {
            "항목": "버전",
            "Note Companion": "3.6.55"
          },
          {
            "항목": "공개일",
            "Note Companion": "2026년 12월 20일"
          },
          {
            "항목": "master 마지막 커밋",
            "Note Companion": "2026년 12월 20일"
          },
          {
            "항목": "라이선스",
            "Note Companion": "MIT"
          },
          {
            "항목": "플랫폼",
            "Note Companion": "Windows, macOS, Linux의 Obsidian"
          },
          {
            "항목": "가격",
            "Note Companion": "클라우드 월 $15, 셀프 호스팅 무료"
          },
          {
            "항목": "이전 이름",
            "Note Companion": "File Organizer 2000"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-note-companion",
        "title": "Note Companion의 기능",
        "content": [
          "**Note Companion은 Obsidian 보관함에 정리기, 인박스, 채팅 패널, 전사 기능을 더합니다.** 정리기는 폴더, 태그, 제목, 템플릿을 제안하며 인박스 폴더에서는 자동으로 적용할 수 있습니다.",
          "채팅은 파일, 폴더, 태그를 @로 언급할 수 있고, YouTube 링크에 지시를 붙여 넣으면 전사와 요약이 나옵니다. 오디오와 비디오 파일도 전사할 수 있으며 회의 녹음기는 전사와 할 일을 노트에 추가할 수 있습니다.",
          "릴리스 3.6.55는 로그인을 바꿨고, 이전 3.6.5x 릴리스는 학습 질문, 학습 노트, 마인드맵을 바꿨습니다."
        ]
      },
      "details": {
        "id": "cloud-or-self-hosted",
        "title": "클라우드 또는 셀프 호스팅",
        "content": [
          "**플러그인에는 AI 제공자 키를 입력하는 곳이 없으며, 키는 서버에서 관리합니다. 어떤 모델이 실행되는지는 클라우드 계정이나 직접 운영하는 백엔드가 정합니다.** 웹사이트 FAQ는 클라우드 서비스에 GPT-4.1-mini를 언급합니다."
        ],
        "columns": [
          "모드",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "모드": "클라우드",
            "프로젝트 설명": "웹 대시보드의 라이선스 키, 월 $15, 7일 체험",
            "한계": "$30 Pro는 출시 예정으로 표시"
          },
          {
            "모드": "셀프 호스팅",
            "프로젝트 설명": "Docker 또는 Node.js 백엔드와 직접 마련한 제공자 키",
            "한계": "서버에 최소 4 GB RAM 필요"
          },
          {
            "모드": "로컬 모델",
            "프로젝트 설명": "백엔드의 OPENAI_API_BASE를 통한 Ollama",
            "한계": "README: 채팅 전용, 실험적"
          },
          {
            "모드": "모바일",
            "프로젝트 설명": "플러그인은 데스크톱 전용",
            "한계": "모바일 앱 개발 일시 중단"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**클라우드 모드에서는 노트 내용을 미국의 OpenAI가 처리하며, 정책에는 그 밖의 서비스 제공업체 여덟 곳이 나열되어 있습니다.** PromptQuorum은 회사 주소나 국가가 나와 있지 않은 개인정보 처리방침을 읽었으며 네트워크 트래픽은 검사하지 않았습니다."
        ],
        "items": [
          "FAQ에 따르면 채팅 메시지, 노트 내용, 오디오 파일, 보관함 맥락은 OpenAI로 전송되며 종단간 암호화되지 않습니다.",
          "FAQ에 따르면 클라우드 데이터는 주로 미국 등 EU 밖에서 저장·처리됩니다.",
          "정책에 따르면 플러그인 자체는 분석 데이터나 오류 보고서를 보내지 않습니다. 서버의 오류 보고서는 PostHog로 가며 노트의 짧은 발췌문이 들어갈 수 있습니다.",
          "정책은 서드파티 서비스로 Clerk, Vercel, OpenAI, PostHog, Stripe, Loops, Crisp, Cloudflare R2, Unkey를 나열합니다.",
          "README에 따르면 사용자 관리를 끈 셀프 호스팅 인스턴스는 클라우드 사용 데이터를 수집하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Note Companion과 대안 비교",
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
            "도구": "Note Companion",
            "이럴 때 선택": "클라우드 요금제나 직접 운영하는 서버로 Obsidian에서 AI 정리, 보관함 채팅, 전사를 쓰고 싶을 때",
            "가격": "클라우드 $15, 셀프 호스팅 무료"
          },
          {
            "도구": "[Copilot for Obsidian](/ko/power-local-llm/copilot-for-obsidian-review)",
            "이럴 때 선택": "로컬 모델용 채팅 플러그인을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Smart Connections](/ko/power-local-llm/smart-connections-review)",
            "이럴 때 선택": "노트의 의미 기반 검색을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Text Generator](/ko/power-local-llm/text-generator-review)",
            "이럴 때 선택": "노트 안에서 텍스트를 생성하고 싶을 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Note Companion은 무료인가요?",
            "a": "플러그인은 MIT 라이선스이며 직접 마련한 AI 키로 무료 셀프 호스팅이 가능합니다. 웹사이트에 따르면 클라우드 서비스는 7일 체험 후 월 $15입니다."
          },
          {
            "q": "Note Companion은 로컬 모델을 쓸 수 있나요?",
            "a": "README에는 백엔드를 통한 채팅에서의 Ollama 지원과 Catalyst 접근이 필요한 플러그인 내 실험적 옵션이 설명되어 있습니다. 의존하기 전에 셀프 호스팅 가이드를 확인하십시오."
          },
          {
            "q": "Obsidian 모바일에서 작동하나요?",
            "a": "아니요. 매니페스트에 데스크톱 전용으로 표시되어 있어 iPhone, iPad, Android의 Obsidian에서는 로드되지 않습니다."
          },
          {
            "q": "File Organizer 2000은 무엇인가요?",
            "a": "README에 따르면 Note Companion의 이전 이름입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Note Companion은 AI 정리, 보관함 채팅, 전사를 원하며 클라우드 구독이나 서버 운영을 받아들일 수 있는 데스크톱 Obsidian 사용자에게 맞습니다.",
          "유의할 점은 클라우드 모드에서 노트 내용이 미국의 OpenAI로 간다는 것, 로컬 모델 지원이 실험적이라고 표시된 것, 모바일에서 작동하지 않는 것, 회사 소재 국가를 확인하지 못한 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/Nexus-JPF/note-companion) — README, 라이선스, 매니페스트.",
          "[Releases](https://github.com/Nexus-JPF/note-companion/releases) — 버전 3.6.51~3.6.55.",
          "[Obsidian community plugins](https://obsidian.md/plugins?id=fileorganizer2000) — 플러그인 목록.",
          "[Website](https://www.notecompanion.ai) — 가격과 FAQ.",
          "[Self-hosting guide](https://github.com/Nexus-JPF/note-companion/blob/master/SELF-HOSTING.md) — Docker와 Node.js 설정.",
          "[Privacy policy](https://www.notecompanion.ai/privacy) — 데이터 처리와 제공업체."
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
