// SilverBullet Review: Markdown knowledge base with optional local semantic search and an MCP server
// Slug: silverbullet-review
// Facts read 2026-12-22 from silverbullet.md (home, pricing, FAQ, privacy, terms, hosting, desktop download), github.com/silverbulletmd/silverbullet (README, GitHub API, release 3.0.1, commits, docs: Features/Search, Integrations/MCP, Administration/Install, Server, Docker, Desktop). Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-22, release 3.0.1 on 2026-11-26; the download page lists Desktop 3.0.2). HQ flag PL from the governing-law clause of the Terms (laws of Poland).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/silverbullet-review-hero-en.webp",
    "title": "SilverBullet Review: Markdown Knowledge Base with Optional Local Semantic Search and an MCP Server",
    "seoTitle": "SilverBullet Review: Markdown Notes, Local Search, MCP",
    "intro": "SilverBullet is a knowledge base built on a folder of Markdown files and scripted in Lua. It runs as a desktop app or as a self-hosted server. It has no built-in chat assistant, but it offers an optional semantic search that runs on your own machine and an MCP server for AI assistants you connect. This review covers editions, setup, the AI features, privacy and limits.",
    "metaDescription": "SilverBullet is a Markdown knowledge base as a desktop app or self-hosted server: MIT server, optional local semantic search and an MCP server for AI.",
    "twitterDescription": "SilverBullet review: Markdown knowledge base with an MIT server, a desktop app free for personal use, optional local semantic search and an MCP server for assistants you connect.",
    "audience": "People and teams who want plain Markdown files they control, who want to know what is free, what runs locally and what an MCP connection exposes to an AI assistant.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "silverbullet review",
    "targetKeywords": [
      "silverbullet review",
      "silverbullet markdown notes",
      "silverbullet semantic search local",
      "silverbullet mcp server",
      "silverbullet desktop pro price"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SilverBullet can search your Markdown notes by meaning with a model that runs on your own machine, and its MCP server lets an assistant you connect work with the same pages, per its documentation.** It is a knowledge base on a folder of files, as a desktop app or a self-hosted server. Semantic search is off by default and there is no built-in chat model.",
    "quickAnswerTop": {
      "en": {
        "question": "Does SilverBullet run AI on my computer?",
        "answer": "Yes, for its optional semantic search: according to the documentation it runs on your server or, in Desktop, on your computer, after downloading an embedding model of about 220 MB. There is no built-in chat model; an assistant connected through MCP receives the page content it reads, and so does its provider.",
        "bullets": [
          "SilverBullet Server is MIT-licensed; Desktop is proprietary and free for personal use and education.",
          "MCP is described as experimental in the documentation and is off by default.",
          "Latest GitHub release read: 3.0.1, published on 26 November 2026."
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
        "label": "Get SilverBullet",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-silverbullet"
      },
      {
        "label": "AI features",
        "anchor": "ai-and-limits"
      },
      {
        "label": "How to Set Up SilverBullet",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "SilverBullet is a Markdown knowledge base on a folder of files, scripted in Lua, with an MIT server, a desktop app, optional local semantic search and an MCP server for AI assistants you connect."
          },
          {
            "type": "plain-terms",
            "text": "Your notes are plain Markdown files in a folder. You can open them in the desktop app or in a browser through a server you run. If you switch on semantic search, a small model on your own machine helps find related pages; the MCP server is a separate door for AI assistants you choose to connect."
          }
        ],
        "items": [
          "Server: MIT-licensed, free for any number of users; Desktop: proprietary, free for personal use and education, Pro at $50 per user per year for work use.",
          "Notes are Markdown files in a folder; the Server runs from Docker or a single binary, Desktop installs on macOS, Windows and Linux.",
          "Semantic search is optional, off by default and, per the documentation, runs locally with a downloaded embedding model of about 220 MB.",
          "MCP server: experimental and off by default, so you decide whether an assistant can read your pages.",
          "Latest GitHub release read: 3.0.1, published on 26 November 2026; the download page lists Desktop 3.0.2."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested SilverBullet. This review rests on the project’s own published pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get SilverBullet",
        "content": [
          "**Install the desktop app for macOS, Windows or Linux, or run the server from Docker or a single binary.** The documentation lists a disk image for macOS, an installer for Windows, an AppImage or Flatpak for Linux, and a Docker image or standalone binary for the server; phones use the server in a browser as a web app."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[silverbullet.md](https://silverbullet.md)"
          },
          {
            "Item": "Desktop download",
            "Link": "[Desktop download](https://silverbullet.md/desktop/download)"
          },
          {
            "Item": "Price and licences",
            "Link": "[Price and licences](https://silverbullet.md/pricing)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://docs.silverbullet.md)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/silverbulletmd/silverbullet)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/silverbulletmd/silverbullet/releases)"
          }
        ],
        "note": "The pricing page lists Desktop Pro at $50 per user per year for work use; prices are in USD. Prices in your country may vary."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "SilverBullet"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "SilverBullet": "3.0.1 (GitHub release); Desktop 3.0.2 on the download page"
          },
          {
            "Attribute": "Released",
            "SilverBullet": "26 November 2026"
          },
          {
            "Attribute": "Last updated",
            "SilverBullet": "Last commit 1 January 2027"
          },
          {
            "Attribute": "Licence",
            "SilverBullet": "Server MIT; Desktop proprietary"
          },
          {
            "Attribute": "Platform",
            "SilverBullet": "macOS, Windows, Linux (Desktop); self-hosted Server (Docker or binary)"
          },
          {
            "Attribute": "Price",
            "SilverBullet": "Free Server; Desktop free for personal use, Pro $50 per user per year for work use"
          },
          {
            "Attribute": "Maker",
            "SilverBullet": "Zef Hemel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-silverbullet",
        "title": "What SilverBullet Does",
        "content": [
          "**SilverBullet keeps your knowledge in a folder of Markdown files.** The project describes links, back-links, related pages and an object graph, plus Space Lua, a Lua dialect for queries, commands and widgets inside your pages.",
          "The Server is a Rust backend with a browser client and can be shared with a team; Desktop keeps a space as a local folder and can sync with any Server. The FAQ says phones use the server through a browser as a web app.",
          "The documentation lists a built-in MCP server with the tools help, read, write, edit, search, lua and screenshot, and a semantic search that finds pages by meaning as well as by words."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI Features, Editions and Requirements",
        "content": [
          "**SilverBullet has no built-in chat model; its AI-related parts are the optional local semantic search and the MCP server.** Semantic search is off by default and the documentation marks it beta."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Semantic search",
            "What the project says": "Optional, local, downloads about 220 MB, uses about 490 MB of memory"
          },
          {
            "Item": "MCP server",
            "What the project says": "Experimental, off by default, tools to read, write, edit and search"
          },
          {
            "Item": "Server edition",
            "What the project says": "MIT, free for any number of users"
          },
          {
            "Item": "Desktop edition",
            "What the project says": "Free for personal use and education; Pro $50 per user per year"
          },
          {
            "Item": "Install",
            "What the project says": "Desktop installer, or Docker or binary for the Server"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up SilverBullet",
        "numberedItems": [
          "Download SilverBullet Desktop from the download page, or run the Server from Docker or the single binary.",
          "In Desktop, choose New space from a starter kit, or Open space for an existing folder of Markdown files.",
          "For search by meaning, open Settings, then Search, and check Enable semantic search (on a server this is an administrator setting).",
          "To connect an assistant, turn on MCP: Settings, Advanced, MCP in Desktop, or Settings, APIs in the server dashboard."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "Desktop: Windows 10 or later (64-bit), Ubuntu 22.04 or newer on Intel or ARM64, and macOS on Apple silicon or Intel, according to the download page.",
          "Semantic search: a one-time download of 220 MB and about 490 MB of memory. Spaces above 5,000 pages need you to opt in."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Press Ctrl-Shift-F (Cmd-Shift-F on macOS) and pick the Semantic mode to find pages that say the same thing in other words.",
          "Connect Claude Code to a server space with `claude mcp add --transport http silverbullet https://notes.example.com/.mcp`.",
          "Check Related Pages below a page for suggested links between notes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "Results look incomplete right after a start: the search index is still building (documentation).",
          "Running a browser client reset with `?resetClient=1` before syncing: unsynchronized edits are lost.",
          "A page breaks after adding a script or style: reload with `?disableSpaceLua=1` to isolate it (troubleshooting page).",
          "Leaving Desktop MCP on: it has no sign-in, so any program on your computer can use your spaces through it."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The privacy policy says your notes never leave your machine unless you set up sync, and that the project collects only minimal analytics and update checks.** The MCP server is the exception to keep in mind, because it passes page content to an assistant you connect."
        ],
        "items": [
          "The privacy policy says SilverBullet stores your content as files on your filesystem and the maker has no access to your notes; with sync, notes go to the server you configure.",
          "The Server asks an update server once a day for a newer version and sends its version, operating system, CPU architecture and Docker or binary mode; the policy says you can turn this off with SB_UPDATE_CHECK=0.",
          "A Pro license is checked periodically and sends the license key, an installation ID, the computer name and the app version; the policy also lists website analytics and Cloudflare and Paddle as processors.",
          "The documentation says page content read through MCP reaches the assistant and its provider, that pages in shared spaces can contain text meant to steer the assistant, and that Desktop MCP has no sign-in while it is on.",
          "The Terms are governed by the laws of Poland and cover Desktop."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SilverBullet vs. Alternatives",
        "content": [
          "These note and knowledge tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "SilverBullet",
            "Pick it when": "You want a Markdown folder you control with scripting, an optional local semantic search and an MCP server",
            "Price": "Server free, MIT; Desktop free for personal use, Pro $50 per year"
          },
          {
            "Tool": "[Trilium Notes](/power-local-llm/trilium-notes-review)",
            "Pick it when": "You want a hierarchical note tool with a free self-hostable server and optional AI",
            "Price": "Free; AGPL-3.0"
          },
          {
            "Tool": "[SiYuan](/power-local-llm/siyuan-review)",
            "Pick it when": "You want a block-based note tool with AI agent features and a paid sync option",
            "Price": "Freemium; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SilverBullet free?",
            "a": "The Server is free under the MIT licence. Desktop is free for personal use and education, and work use needs a Pro license at $50 per user per year according to the pricing page. Prices are in USD. Prices in your country may vary."
          },
          {
            "q": "Does SilverBullet have a built-in AI assistant?",
            "a": "No built-in chat model is described. The documentation lists an optional semantic search that runs locally and an MCP server that lets assistants you connect read and edit your pages."
          },
          {
            "q": "Is the semantic search local?",
            "a": "Yes, according to the documentation: it is off by default, runs on your server or computer and downloads one embedding model of about 220 MB."
          },
          {
            "q": "How do I install SilverBullet?",
            "a": "Install the Desktop app on macOS, Windows or Linux, or run the Server from Docker or a single binary and open it in a browser."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SilverBullet suits people and teams who want plain Markdown files, scripting in Lua and the option of a local semantic search, and who treat MCP as a deliberate choice to let an assistant read their pages.",
          "The reservations: Desktop is proprietary and work use needs a Pro license, there is no built-in chat model, MCP is experimental and exposes page content to the assistant you connect."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Project website](https://silverbullet.md) — features and positioning.",
          "[Pricing page](https://silverbullet.md/pricing) — editions and prices.",
          "[FAQ](https://silverbullet.md/faq) — open-source scope and mobile access.",
          "[Privacy policy](https://silverbullet.md/privacy) — update checks and license checks.",
          "[Terms](https://silverbullet.md/terms) — governing law.",
          "[Documentation](https://docs.silverbullet.md) — search, MCP and installation.",
          "[GitHub repository](https://github.com/silverbulletmd/silverbullet) — README, licence and releases.",
          "[Documentation: MCP](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Integrations/MCP.md)",
          "[Documentation: Search](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md)",
          "[Documentation: Troubleshooting](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Administration/Troubleshooting.md)",
          "[Desktop download](https://silverbullet.md/desktop/download)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Obsidian and Logseq AI Plugins](/power-local-llm/obsidian-logseq-ai-plugins) — AI in note and knowledge tools.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://silverbullet.md",
    "nugget": {
      "angle": "local search by meaning and MCP",
      "fact": "The documentation describes optional semantic search that runs on your server or computer, plus an MCP server for assistants you connect.",
      "sourceUrl": "https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/silverbullet-review-hero-de.webp",
    "title": "SilverBullet Rezension: Markdown-Wissensdatenbank mit optionaler lokaler semantischer Suche und MCP-Server",
    "seoTitle": "SilverBullet Rezension: Markdown, lokale Suche, MCP",
    "intro": "SilverBullet ist eine Wissensdatenbank auf einem Ordner mit Markdown-Dateien und lässt sich in Lua skripten. Sie läuft als Desktop-App oder als selbst gehosteter Server. Einen eingebauten Chat-Assistenten gibt es nicht, aber eine optionale semantische Suche, die auf Ihrem eigenen Rechner läuft, und einen MCP-Server für KI-Assistenten, die Sie anbinden. Diese Rezension behandelt Editionen, Einrichtung, die KI-Funktionen, Datenschutz und Grenzen.",
    "metaDescription": "SilverBullet ist eine Markdown-Wissensdatenbank als Desktop-App oder eigener Server: MIT-Server, optionale lokale semantische Suche und MCP für KI.",
    "twitterDescription": "SilverBullet Rezension: Markdown-Wissensdatenbank mit MIT-Server, für den privaten Gebrauch kostenloser Desktop-App, optionaler lokaler semantischer Suche und MCP-Server für angebundene Assistenten.",
    "audience": "Einzelpersonen und Teams, die Markdown-Dateien unter eigener Kontrolle wollen und wissen müssen, was kostenlos ist, was lokal läuft und was eine MCP-Verbindung einem KI-Assistenten offenlegt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "silverbullet review",
    "targetKeywords": [
      "silverbullet test",
      "silverbullet markdown notizen",
      "silverbullet semantische suche lokal",
      "silverbullet mcp server",
      "silverbullet desktop pro preis"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SilverBullet durchsucht Ihre Markdown-Notizen laut Dokumentation nach Bedeutung mit einem Modell, das auf Ihrem eigenen Rechner läuft, und über den MCP-Server arbeitet ein angebundener Assistent mit denselben Seiten.** Es ist eine Wissensdatenbank auf einem Dateiordner, als Desktop-App oder selbst gehosteter Server. Die semantische Suche ist standardmäßig aus, ein Chat-Modell ist nicht eingebaut.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt SilverBullet KI auf meinem Rechner aus?",
        "answer": "Ja, für die optionale semantische Suche: Laut Dokumentation läuft sie auf Ihrem Server oder in Desktop auf Ihrem Rechner, nach dem Download eines Embedding-Modells von etwa 220 MB. Ein Chat-Modell ist nicht eingebaut; ein per MCP angebundener Assistent erhält die gelesenen Seiteninhalte, ebenso sein Anbieter.",
        "bullets": [
          "SilverBullet Server steht unter der MIT-Lizenz; Desktop ist proprietär und für den privaten Gebrauch und die Ausbildung kostenlos.",
          "MCP wird in der Dokumentation als experimentell beschrieben und ist standardmäßig aus.",
          "Zuletzt gelesenes GitHub-Release: 3.0.1 vom 26. November 2026."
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
        "label": "SilverBullet holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-silverbullet"
      },
      {
        "label": "KI-Funktionen",
        "anchor": "ai-and-limits"
      },
      {
        "label": "SilverBullet einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "SilverBullet ist eine Markdown-Wissensdatenbank auf einem Ordner mit Dateien, per Lua skriptbar, mit MIT-Server, Desktop-App, optionaler lokaler semantischer Suche und MCP-Server für angebundene KI-Assistenten."
          },
          {
            "type": "plain-terms",
            "text": "Ihre Notizen sind einfache Markdown-Dateien in einem Ordner. Sie öffnen sie in der Desktop-App oder im Browser über einen Server, den Sie betreiben. Schalten Sie die semantische Suche ein, hilft ein kleines Modell auf Ihrem eigenen Rechner beim Finden verwandter Seiten; der MCP-Server ist eine eigene Tür für KI-Assistenten, die Sie bewusst anbinden."
          }
        ],
        "items": [
          "Server: MIT-lizenziert, kostenlos für beliebig viele Nutzer; Desktop: proprietär, für den privaten Gebrauch und die Ausbildung kostenlos, Pro für die Arbeit mit 50 $ pro Nutzer und Jahr.",
          "Notizen sind Markdown-Dateien in einem Ordner; der Server läuft mit Docker oder als einzelne Binärdatei, Desktop wird unter macOS, Windows und Linux installiert.",
          "Die semantische Suche ist optional, standardmäßig aus und läuft laut Dokumentation lokal mit einem heruntergeladenen Embedding-Modell von etwa 220 MB.",
          "MCP-Server: experimentell und standardmäßig aus; Sie entscheiden also, ob ein Assistent Ihre Seiten lesen darf.",
          "Zuletzt gelesenes GitHub-Release: 3.0.1 vom 26. November 2026; die Download-Seite nennt Desktop 3.0.2."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat SilverBullet nicht selbst praktisch getestet. Diese Rezension stützt sich auf die veröffentlichten Seiten des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SilverBullet bekommen",
        "content": [
          "**Installieren Sie die Desktop-App für macOS, Windows oder Linux oder betreiben Sie den Server mit Docker oder als einzelne Binärdatei.** Die Dokumentation nennt ein Disk-Image für macOS, ein Installationsprogramm für Windows, AppImage oder Flatpak für Linux sowie ein Docker-Image oder eine eigenständige Binärdatei für den Server; auf dem Smartphone wird der Server im Browser als Web-App genutzt."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[silverbullet.md](https://silverbullet.md)"
          },
          {
            "Angebot": "Desktop-Download",
            "Link": "[Desktop-Download](https://silverbullet.md/desktop/download)"
          },
          {
            "Angebot": "Preis und Lizenzen",
            "Link": "[Preis und Lizenzen](https://silverbullet.md/pricing)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://docs.silverbullet.md)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/silverbulletmd/silverbullet)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/silverbulletmd/silverbullet/releases)"
          }
        ],
        "note": "Die Preisseite nennt Desktop Pro für die Arbeit mit 50 $ pro Nutzer und Jahr; die Preise gelten in USD. Preise in Deutschland können abweichen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "SilverBullet"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "SilverBullet": "3.0.1 (GitHub-Release); Desktop 3.0.2 laut Download-Seite"
          },
          {
            "Merkmal": "Veröffentlicht",
            "SilverBullet": "26. November 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "SilverBullet": "Letzter Commit am 1. Januar 2027"
          },
          {
            "Merkmal": "Lizenz",
            "SilverBullet": "Server MIT; Desktop proprietär"
          },
          {
            "Merkmal": "Plattform",
            "SilverBullet": "macOS, Windows, Linux (Desktop); selbst gehosteter Server (Docker oder Binärdatei)"
          },
          {
            "Merkmal": "Preis",
            "SilverBullet": "Server kostenlos; Desktop für den privaten Gebrauch kostenlos, Pro 50 $ pro Nutzer und Jahr für die Arbeit"
          },
          {
            "Merkmal": "Entwickler",
            "SilverBullet": "Zef Hemel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-silverbullet",
        "title": "Was SilverBullet kann",
        "content": [
          "**SilverBullet hält Ihr Wissen in einem Ordner mit Markdown-Dateien.** Das Projekt beschreibt Links, Backlinks, verwandte Seiten und einen Objektgraphen sowie Space Lua, einen Lua-Dialekt für Abfragen, Befehle und Widgets direkt in Ihren Seiten.",
          "Der Server ist ein Rust-Backend mit Browser-Client und lässt sich mit einem Team teilen; Desktop hält einen Space als lokalen Ordner und kann mit jedem Server synchronisieren. Laut FAQ wird der Server auf dem Smartphone im Browser als Web-App genutzt.",
          "Die Dokumentation nennt einen eingebauten MCP-Server mit den Werkzeugen help, read, write, edit, search, lua und screenshot sowie eine semantische Suche, die Seiten nach Bedeutung und nicht nur nach Wörtern findet."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI-Funktionen, Editionen und Voraussetzungen",
        "content": [
          "**SilverBullet hat kein eingebautes Chat-Modell; die KI-bezogenen Teile sind die optionale lokale semantische Suche und der MCP-Server.** Die semantische Suche ist standardmäßig aus und in der Dokumentation als Beta gekennzeichnet."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "Semantische Suche",
            "Laut Projekt": "Optional, lokal, lädt etwa 220 MB herunter, braucht etwa 490 MB Arbeitsspeicher"
          },
          {
            "Punkt": "MCP-Server",
            "Laut Projekt": "Experimentell, standardmäßig aus, Werkzeuge zum Lesen, Schreiben, Bearbeiten und Suchen"
          },
          {
            "Punkt": "Server-Edition",
            "Laut Projekt": "MIT, kostenlos für beliebig viele Nutzer"
          },
          {
            "Punkt": "Desktop-Edition",
            "Laut Projekt": "Für den privaten Gebrauch und die Ausbildung kostenlos; Pro 50 $ pro Nutzer und Jahr"
          },
          {
            "Punkt": "Installation",
            "Laut Projekt": "Desktop-Installer, oder Docker bzw. Binärdatei für den Server"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "SilverBullet einrichten",
        "numberedItems": [
          "SilverBullet Desktop von der Download-Seite laden oder den Server per Docker oder Einzeldatei betreiben.",
          "In Desktop „New space“ aus einem Starter-Kit wählen oder mit „Open space“ einen vorhandenen Markdown-Ordner öffnen.",
          "Für die Suche nach Bedeutung unter Settings, Search die Option „Enable semantic search“ aktivieren (auf dem Server eine Administratoreinstellung).",
          "Für einen Assistenten MCP einschalten: in Desktop unter Settings, Advanced, MCP, auf dem Server im Dashboard unter Settings, APIs."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "Desktop laut Download-Seite: Windows 10 oder neuer (64 Bit), Ubuntu 22.04 oder neuer auf Intel oder ARM64 sowie macOS auf Apple Silicon oder Intel.",
          "Semantische Suche: einmaliger Download von 220 MB und etwa 490 MB Arbeitsspeicher. Bereiche über 5.000 Seiten müssen ausdrücklich aktiviert werden."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Mit Strg-Umschalt-F (Cmd-Umschalt-F unter macOS) und dem Modus Semantic finden Sie Seiten, die dasselbe anders formulieren.",
          "Claude Code mit einem Server-Bereich verbinden: `claude mcp add --transport http silverbullet https://notes.example.com/.mcp`.",
          "Unter „Related Pages“ stehen Verknüpfungsvorschläge zwischen Notizen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "Kurz nach dem Start wirken Treffer unvollständig: Der Suchindex wird noch aufgebaut (Dokumentation).",
          "Den Browser-Client mit `?resetClient=1` vor dem Synchronisieren zurücksetzen: Nicht synchronisierte Änderungen gehen verloren.",
          "Eine Seite bricht nach neuem Skript oder Stil: Mit `?disableSpaceLua=1` neu laden und eingrenzen (Fehlerhilfe).",
          "Desktop-MCP eingeschaltet lassen: Es hat keine Anmeldung, jedes Programm auf dem Rechner kann so Ihre Bereiche nutzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung verlassen Ihre Notizen Ihren Rechner nur, wenn Sie die Synchronisierung einrichten, und das Projekt erhebt nur minimale Analysedaten und Update-Prüfungen.** Die Ausnahme, die man im Blick behalten sollte, ist der MCP-Server, weil er Seiteninhalt an einen angebundenen Assistenten weitergibt."
        ],
        "items": [
          "Laut Datenschutzerklärung speichert SilverBullet Ihre Inhalte als Dateien auf Ihrem Dateisystem, und der Entwickler hat keinen Zugriff auf Ihre Notizen; bei der Synchronisierung gehen die Notizen an den von Ihnen konfigurierten Server.",
          "Der Server fragt einmal täglich bei einem Update-Server nach einer neueren Version und sendet dabei seine Version, das Betriebssystem, die CPU-Architektur und den Docker- oder Binärmodus; laut Erklärung lässt sich das mit SB_UPDATE_CHECK=0 abschalten.",
          "Eine Pro-Lizenz wird regelmäßig geprüft und sendet dabei den Lizenzschlüssel, eine Installations-ID, den Computernamen und die App-Version; die Erklärung nennt außerdem Website-Analyse sowie Cloudflare und Paddle als Auftragsverarbeiter.",
          "Die Dokumentation sagt, dass über MCP gelesener Seiteninhalt zum Assistenten und seinem Anbieter gelangt, dass Seiten in gemeinsamen Spaces Text enthalten können, der den Assistenten steuern soll, und dass Desktop-MCP bei eingeschalteter Funktion keine Anmeldung hat.",
          "Die Bedingungen unterliegen polnischem Recht und gelten für Desktop."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SilverBullet im Vergleich",
        "content": [
          "Diese Notiz- und Wissenstools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "SilverBullet",
            "Wählen, wenn": "Sie einen Markdown-Ordner unter eigener Kontrolle mit Skripting, optionaler lokaler semantischer Suche und MCP-Server wollen",
            "Preis": "Server kostenlos, MIT; Desktop für den privaten Gebrauch kostenlos, Pro 50 $ pro Jahr"
          },
          {
            "Tool": "[Trilium Notes](/de/power-local-llm/trilium-notes-review)",
            "Wählen, wenn": "Sie ein hierarchisches Notiz-Tool mit kostenlosem, selbst hostbarem Server und optionaler KI wollen",
            "Preis": "Kostenlos; AGPL-3.0"
          },
          {
            "Tool": "[SiYuan](/de/power-local-llm/siyuan-review)",
            "Wählen, wenn": "Sie ein blockbasiertes Notiz-Tool mit KI-Agent-Funktionen und kostenpflichtiger Synchronisierung wollen",
            "Preis": "Freemium; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist SilverBullet kostenlos?",
            "a": "Der Server ist unter der MIT-Lizenz kostenlos. Desktop ist für den privaten Gebrauch und die Ausbildung kostenlos, und die Arbeit damit braucht laut Preisseite eine Pro-Lizenz für 50 $ pro Nutzer und Jahr. Die Preise gelten in USD. Preise in Deutschland können abweichen."
          },
          {
            "q": "Hat SilverBullet einen eingebauten KI-Assistenten?",
            "a": "Ein eingebautes Chat-Modell wird nicht beschrieben. Die Dokumentation nennt eine optionale lokale semantische Suche und einen MCP-Server, über den angebundene Assistenten Ihre Seiten lesen und bearbeiten können."
          },
          {
            "q": "Ist die semantische Suche lokal?",
            "a": "Ja, laut Dokumentation: Sie ist standardmäßig aus, läuft auf Ihrem Server oder Rechner und lädt ein Embedding-Modell von etwa 220 MB herunter."
          },
          {
            "q": "Wie installiere ich SilverBullet?",
            "a": "Installieren Sie die Desktop-App unter macOS, Windows oder Linux oder betreiben Sie den Server mit Docker oder als einzelne Binärdatei und öffnen ihn im Browser."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "SilverBullet eignet sich für Einzelpersonen und Teams, die einfache Markdown-Dateien, Skripting in Lua und die Möglichkeit einer lokalen semantischen Suche wollen und MCP als bewusste Entscheidung sehen, einem Assistenten das Lesen ihrer Seiten zu erlauben.",
          "Die Vorbehalte: Desktop ist proprietär, und die Arbeit damit braucht eine Pro-Lizenz, es gibt kein eingebautes Chat-Modell, MCP ist experimentell und macht Seiteninhalt für den angebundenen Assistenten sichtbar."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Projektwebsite](https://silverbullet.md) — Funktionen und Positionierung.",
          "[Preisseite](https://silverbullet.md/pricing) — Editionen und Preise.",
          "[FAQ](https://silverbullet.md/faq) — Open-Source-Umfang und mobiler Zugriff.",
          "[Datenschutzerklärung](https://silverbullet.md/privacy) — Update- und Lizenzprüfungen.",
          "[Bedingungen](https://silverbullet.md/terms) — anwendbares Recht.",
          "[Dokumentation](https://docs.silverbullet.md) — Suche, MCP und Installation.",
          "[GitHub-Repository](https://github.com/silverbulletmd/silverbullet) — README, Lizenz und Releases.",
          "[Documentation: MCP](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Integrations/MCP.md)",
          "[Documentation: Search](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md)",
          "[Documentation: Troubleshooting](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Administration/Troubleshooting.md)",
          "[Desktop download](https://silverbullet.md/desktop/download)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[KI-Plugins für Obsidian und Logseq](/de/power-local-llm/obsidian-logseq-ai-plugins) — KI in Notiz- und Wissenstools.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr lokale KI-Tools."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/silverbullet-review-hero-es.webp",
    "title": "Reseña de SilverBullet: base de conocimiento en Markdown con búsqueda semántica local opcional y servidor MCP",
    "seoTitle": "Reseña de SilverBullet: Markdown, búsqueda local, MCP",
    "intro": "SilverBullet es una base de conocimiento sobre una carpeta de archivos Markdown que se programa con Lua. Funciona como app de escritorio o como servidor autoalojado. No tiene asistente de chat integrado, pero ofrece una búsqueda semántica opcional que se ejecuta en tu propio equipo y un servidor MCP para los asistentes de IA que conectes. Esta reseña cubre ediciones, instalación, funciones de IA, privacidad y límites.",
    "metaDescription": "SilverBullet es una base de conocimiento en Markdown, como app de escritorio o servidor propio: servidor MIT, búsqueda local opcional y MCP para IA.",
    "twitterDescription": "Reseña de SilverBullet: base de conocimiento en Markdown con servidor MIT, app de escritorio gratis para uso personal, búsqueda semántica local opcional y servidor MCP para asistentes que conectes.",
    "audience": "Personas y equipos que quieren archivos Markdown bajo su control y necesitan saber qué es gratis, qué se ejecuta en local y qué expone una conexión MCP a un asistente de IA.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "silverbullet review",
    "targetKeywords": [
      "reseña silverbullet",
      "silverbullet notas markdown",
      "silverbullet búsqueda semántica local",
      "silverbullet servidor mcp",
      "silverbullet desktop pro precio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Según su documentación, SilverBullet busca en tus notas Markdown por significado con un modelo que se ejecuta en tu propio equipo, y su servidor MCP permite que un asistente conectado trabaje con las mismas páginas.** Es una base de conocimiento sobre una carpeta de archivos, como app de escritorio o servidor autoalojado. La búsqueda semántica viene desactivada y no trae modelo de chat.",
    "quickAnswerTop": {
      "es": {
        "question": "¿SilverBullet ejecuta IA en mi equipo?",
        "answer": "Sí, para la búsqueda semántica opcional: según la documentación se ejecuta en tu servidor o, en Desktop, en tu ordenador, tras descargar un modelo de unos 220 MB. No hay modelo de chat integrado; un asistente conectado por MCP recibe el contenido de las páginas que lee, y también su proveedor.",
        "bullets": [
          "SilverBullet Server tiene licencia MIT; Desktop es propietario y gratuito para uso personal y educativo.",
          "La documentación describe MCP como experimental y viene desactivado por defecto.",
          "Última versión de GitHub leída: 3.0.1, publicada el 26 de noviembre de 2026."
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
        "label": "Obtener SilverBullet",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-silverbullet"
      },
      {
        "label": "Funciones de IA",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Cómo configurar SilverBullet",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "SilverBullet es una base de conocimiento en Markdown sobre una carpeta de archivos, programable con Lua, con servidor MIT, app de escritorio, búsqueda semántica local opcional y un servidor MCP para los asistentes de IA que conectes."
          },
          {
            "type": "plain-terms",
            "text": "Tus notas son archivos Markdown normales en una carpeta. Las abres en la app de escritorio o en un navegador mediante un servidor que tú ejecutas. Si activas la búsqueda semántica, un modelo pequeño en tu propio equipo ayuda a encontrar páginas relacionadas; el servidor MCP es otra puerta para los asistentes de IA que decidas conectar."
          }
        ],
        "items": [
          "Servidor: licencia MIT, gratis para cualquier número de usuarios; Desktop: propietario, gratis para uso personal y educativo, Pro a 50 USD por usuario al año para uso laboral.",
          "Las notas son archivos Markdown en una carpeta; el servidor se ejecuta con Docker o como un único binario y Desktop se instala en macOS, Windows y Linux.",
          "La búsqueda semántica es opcional, está desactivada por defecto y, según la documentación, se ejecuta en local con un modelo de embeddings descargado de unos 220 MB.",
          "Servidor MCP: experimental y desactivado de serie, así que tú decides si un asistente puede leer tus páginas.",
          "Última versión de GitHub leída: 3.0.1, publicada el 26 de noviembre de 2026; la página de descarga indica Desktop 3.0.2."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado SilverBullet en la práctica. Este análisis se basa en las páginas publicadas por el proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir SilverBullet",
        "content": [
          "**Instala la app de escritorio para macOS, Windows o Linux, o ejecuta el servidor con Docker o como un único binario.** La documentación menciona una imagen de disco para macOS, un instalador para Windows, AppImage o Flatpak para Linux y una imagen de Docker o un binario independiente para el servidor; en el móvil se usa el servidor en el navegador como app web."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[silverbullet.md](https://silverbullet.md)"
          },
          {
            "Elemento": "Descarga de escritorio",
            "Enlace": "[Descarga de escritorio](https://silverbullet.md/desktop/download)"
          },
          {
            "Elemento": "Precio y licencias",
            "Enlace": "[Precio y licencias](https://silverbullet.md/pricing)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://docs.silverbullet.md)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/silverbulletmd/silverbullet)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/silverbulletmd/silverbullet/releases)"
          }
        ],
        "note": "La página de precios indica Desktop Pro a 50 USD por usuario al año para uso laboral; los precios están en USD. Los precios en tu país pueden variar."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "SilverBullet"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "SilverBullet": "3.0.1 (versión de GitHub); Desktop 3.0.2 según la página de descarga"
          },
          {
            "Atributo": "Publicada",
            "SilverBullet": "26 de noviembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "SilverBullet": "Último commit el 1 de enero de 2027"
          },
          {
            "Atributo": "Licencia",
            "SilverBullet": "Servidor MIT; Desktop propietario"
          },
          {
            "Atributo": "Plataforma",
            "SilverBullet": "macOS, Windows, Linux (Desktop); servidor autoalojado (Docker o binario)"
          },
          {
            "Atributo": "Precio",
            "SilverBullet": "Servidor gratis; Desktop gratis para uso personal, Pro 50 USD por usuario al año para uso laboral"
          },
          {
            "Atributo": "Autor",
            "SilverBullet": "Zef Hemel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-silverbullet",
        "title": "Qué hace SilverBullet",
        "content": [
          "**SilverBullet guarda tu conocimiento en una carpeta de archivos Markdown.** El proyecto describe enlaces, retroenlaces, páginas relacionadas y un grafo de objetos, además de Space Lua, un dialecto de Lua para consultas, comandos y widgets dentro de tus páginas.",
          "El servidor es un backend en Rust con cliente de navegador y puede compartirse con un equipo; Desktop mantiene un espacio como carpeta local y puede sincronizarse con cualquier servidor. Según la FAQ, en el móvil se usa el servidor mediante el navegador como app web.",
          "La documentación menciona un servidor MCP integrado con las herramientas help, read, write, edit, search, lua y screenshot, y una búsqueda semántica que encuentra páginas por significado y no solo por palabras."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Funciones de IA, ediciones y requisitos",
        "content": [
          "**SilverBullet no tiene un modelo de chat integrado; sus partes relacionadas con la IA son la búsqueda semántica local opcional y el servidor MCP.** La búsqueda semántica está desactivada por defecto y la documentación la marca como beta."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Búsqueda semántica",
            "Qué dice el proyecto": "Opcional, local, descarga unos 220 MB, usa unos 490 MB de memoria"
          },
          {
            "Elemento": "Servidor MCP",
            "Qué dice el proyecto": "Experimental, desactivado por defecto, herramientas para leer, escribir, editar y buscar"
          },
          {
            "Elemento": "Edición Server",
            "Qué dice el proyecto": "MIT, gratis para cualquier número de usuarios"
          },
          {
            "Elemento": "Edición Desktop",
            "Qué dice el proyecto": "Gratis para uso personal y educativo; Pro 50 USD por usuario al año"
          },
          {
            "Elemento": "Instalación",
            "Qué dice el proyecto": "Instalador de Desktop, o Docker o binario para el servidor"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar SilverBullet",
        "numberedItems": [
          "Descarga SilverBullet Desktop desde la página de descargas, o ejecuta el servidor con Docker o el binario único.",
          "En Desktop, elige «New space» desde un kit inicial, o «Open space» para una carpeta Markdown existente.",
          "Para buscar por significado, abre Settings, Search, y marca «Enable semantic search» (en un servidor es un ajuste de administrador).",
          "Para conectar un asistente, activa MCP: Settings, Advanced, MCP en Desktop, o Settings, APIs en el panel del servidor."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "Desktop, según la página de descargas: Windows 10 o posterior (64 bits), Ubuntu 22.04 o posterior en Intel o ARM64, y macOS en Apple silicon o Intel.",
          "Búsqueda semántica: una descarga única de 220 MB y unos 490 MB de memoria. Por encima de 5.000 páginas hay que activarla expresamente."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Pulsa Ctrl-Mayús-F (Cmd-Mayús-F en macOS) y elige el modo Semantic para hallar páginas que dicen lo mismo con otras palabras.",
          "Conecta Claude Code a un espacio del servidor con `claude mcp add --transport http silverbullet https://notes.example.com/.mcp`.",
          "Mira «Related Pages» bajo una página para ver enlaces sugeridos entre notas."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "Resultados incompletos justo al arrancar: el índice de búsqueda aún se está creando (documentación).",
          "Reiniciar el cliente web con `?resetClient=1` antes de sincronizar: se pierden los cambios sin sincronizar.",
          "Una página falla tras añadir un script o estilo: recarga con `?disableSpaceLua=1` para aislarlo (solución de problemas).",
          "Dejar activo el MCP de Desktop: no pide inicio de sesión y cualquier programa del equipo puede usar tus espacios."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la política de privacidad, tus notas no salen de tu equipo salvo que configures la sincronización, y el proyecto solo recoge analítica mínima y comprobaciones de actualización.** La excepción que conviene tener presente es el servidor MCP, porque entrega el contenido de las páginas a un asistente que conectas."
        ],
        "items": [
          "La política de privacidad dice que SilverBullet guarda tu contenido como archivos en tu sistema de archivos y que el creador no tiene acceso a tus notas; con la sincronización, las notas van al servidor que configures.",
          "El servidor consulta una vez al día a un servidor de actualizaciones si hay una versión nueva y envía su versión, el sistema operativo, la arquitectura de CPU y si se ejecuta con Docker o como binario; según la política se puede desactivar con SB_UPDATE_CHECK=0.",
          "Una licencia Pro se comprueba periódicamente y envía la clave de licencia, un ID de instalación, el nombre del equipo y la versión de la app; la política también menciona la analítica del sitio web y a Cloudflare y Paddle como encargados.",
          "La documentación dice que el contenido de páginas leído por MCP llega al asistente y a su proveedor, que las páginas de espacios compartidos pueden contener texto pensado para dirigir al asistente y que el MCP de Desktop no tiene inicio de sesión mientras está activado.",
          "Las condiciones se rigen por las leyes de Polonia y cubren Desktop."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SilverBullet frente a alternativas",
        "content": [
          "Estas herramientas de notas y conocimiento también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "SilverBullet",
            "Elígela cuando": "Quieres una carpeta Markdown bajo tu control con scripting, búsqueda semántica local opcional y servidor MCP",
            "Precio": "Servidor gratis, MIT; Desktop gratis para uso personal, Pro 50 USD al año"
          },
          {
            "Herramienta": "[Trilium Notes](/es/power-local-llm/trilium-notes-review)",
            "Elígela cuando": "Quieres una herramienta de notas jerárquica con servidor gratuito autoalojable e IA opcional",
            "Precio": "Gratis; AGPL-3.0"
          },
          {
            "Herramienta": "[SiYuan](/es/power-local-llm/siyuan-review)",
            "Elígela cuando": "Quieres una herramienta de notas por bloques con funciones de agente de IA y sincronización de pago",
            "Precio": "Freemium; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SilverBullet es gratis?",
            "a": "El servidor es gratis con licencia MIT. Desktop es gratis para uso personal y educativo, y el uso laboral necesita una licencia Pro a 50 USD por usuario al año según la página de precios. Los precios están en USD. Los precios en tu país pueden variar."
          },
          {
            "q": "¿SilverBullet tiene un asistente de IA integrado?",
            "a": "No se describe un modelo de chat integrado. La documentación menciona una búsqueda semántica opcional que se ejecuta en local y un servidor MCP que permite a los asistentes que conectes leer y editar tus páginas."
          },
          {
            "q": "¿La búsqueda semántica es local?",
            "a": "Sí, según la documentación: está desactivada por defecto, se ejecuta en tu servidor o equipo y descarga un modelo de embeddings de unos 220 MB."
          },
          {
            "q": "¿Cómo instalo SilverBullet?",
            "a": "Instala la app de escritorio en macOS, Windows o Linux, o ejecuta el servidor con Docker o como un único binario y ábrelo en el navegador."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "SilverBullet encaja con personas y equipos que quieren archivos Markdown normales, scripting en Lua y la opción de una búsqueda semántica local, y que ven MCP como una decisión deliberada de dejar que un asistente lea sus páginas.",
          "Las reservas: Desktop es propietario y el uso laboral necesita una licencia Pro, no hay un modelo de chat integrado, MCP es experimental y expone el contenido de las páginas al asistente que conectes, y no se probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio del proyecto](https://silverbullet.md) — funciones y posicionamiento.",
          "[Página de precios](https://silverbullet.md/pricing) — ediciones y precios.",
          "[FAQ](https://silverbullet.md/faq) — alcance del código abierto y acceso móvil.",
          "[Política de privacidad](https://silverbullet.md/privacy) — comprobaciones de actualización y licencia.",
          "[Condiciones](https://silverbullet.md/terms) — ley aplicable.",
          "[Documentación](https://docs.silverbullet.md) — búsqueda, MCP e instalación.",
          "[Repositorio de GitHub](https://github.com/silverbulletmd/silverbullet) — README, licencia y versiones.",
          "[Documentation: MCP](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Integrations/MCP.md)",
          "[Documentation: Search](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md)",
          "[Documentation: Troubleshooting](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Administration/Troubleshooting.md)",
          "[Desktop download](https://silverbullet.md/desktop/download)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Plugins de IA para Obsidian y Logseq](/es/power-local-llm/obsidian-logseq-ai-plugins) — IA en herramientas de notas y conocimiento.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/silverbullet-review-hero-fr.webp",
    "title": "Avis sur SilverBullet : base de connaissances Markdown avec recherche sémantique locale optionnelle et serveur MCP",
    "seoTitle": "Avis sur SilverBullet : Markdown, recherche locale, MCP",
    "intro": "SilverBullet est une base de connaissances construite sur un dossier de fichiers Markdown et scriptable en Lua. Elle fonctionne en application de bureau ou en serveur auto-hébergé. Elle n’a pas d’assistant de chat intégré, mais propose une recherche sémantique optionnelle qui s’exécute sur votre propre machine et un serveur MCP pour les assistants d’IA que vous connectez. Cet article couvre les éditions, l’installation, les fonctions d’IA, la confidentialité et les limites.",
    "metaDescription": "SilverBullet est une base de connaissances Markdown, en appli de bureau ou serveur auto-hébergé : serveur MIT, recherche locale optionnelle et MCP.",
    "twitterDescription": "Avis sur SilverBullet : base de connaissances Markdown avec serveur MIT, application de bureau gratuite pour un usage personnel, recherche sémantique locale optionnelle et serveur MCP pour les assistants connectés.",
    "audience": "Particuliers et équipes qui veulent des fichiers Markdown sous leur contrôle et doivent savoir ce qui est gratuit, ce qui tourne en local et ce qu’une connexion MCP expose à un assistant d’IA.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "silverbullet review",
    "targetKeywords": [
      "test silverbullet",
      "silverbullet notes markdown",
      "silverbullet recherche sémantique locale",
      "silverbullet serveur mcp",
      "silverbullet desktop pro prix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Selon sa documentation, SilverBullet cherche dans vos notes Markdown par le sens avec un modèle qui tourne sur votre propre machine, et son serveur MCP permet à un assistant connecté de travailler sur les mêmes pages.** C’est une base de connaissances sur un dossier de fichiers, en application de bureau ou en serveur auto-hébergé. La recherche sémantique est désactivée par défaut et aucun modèle de chat n’est intégré.",
    "quickAnswerTop": {
      "fr": {
        "question": "SilverBullet exécute-t-il de l’IA sur mon ordinateur ?",
        "answer": "Oui, pour la recherche sémantique optionnelle : selon la documentation, elle tourne sur votre serveur ou, avec Desktop, sur votre ordinateur, après le téléchargement d’un modèle d’environ 220 Mo. Aucun modèle de chat n’est intégré ; un assistant connecté par MCP reçoit le contenu des pages qu’il lit, tout comme son fournisseur.",
        "bullets": [
          "SilverBullet Server est sous licence MIT ; Desktop est propriétaire et gratuit pour un usage personnel et éducatif.",
          "La documentation décrit MCP comme expérimental ; il est désactivé par défaut.",
          "Dernière version GitHub lue : 3.0.1, publiée le 26 novembre 2026."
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
        "label": "Obtenir SilverBullet",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-silverbullet"
      },
      {
        "label": "Fonctions d’IA",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Installer et configurer SilverBullet",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "SilverBullet est une base de connaissances Markdown sur un dossier de fichiers, scriptable en Lua, avec serveur MIT, application de bureau, recherche sémantique locale optionnelle et serveur MCP pour les assistants d’IA que vous connectez."
          },
          {
            "type": "plain-terms",
            "text": "Vos notes sont de simples fichiers Markdown dans un dossier. Vous les ouvrez dans l’application de bureau ou dans un navigateur via un serveur que vous exploitez. Si vous activez la recherche sémantique, un petit modèle sur votre propre machine aide à trouver des pages liées ; le serveur MCP est une autre porte pour les assistants d’IA que vous choisissez de connecter."
          }
        ],
        "items": [
          "Serveur : licence MIT, gratuit pour un nombre illimité d’utilisateurs ; Desktop : propriétaire, gratuit pour un usage personnel et éducatif, Pro à 50 $ par utilisateur et par an pour un usage professionnel.",
          "Les notes sont des fichiers Markdown dans un dossier ; le serveur tourne avec Docker ou en binaire unique, Desktop s’installe sur macOS, Windows et Linux.",
          "La recherche sémantique est optionnelle, désactivée par défaut et, selon la documentation, s’exécute en local avec un modèle d’embeddings téléchargé d’environ 220 Mo.",
          "Serveur MCP : expérimental et désactivé par défaut ; c’est vous qui décidez si un assistant peut lire vos pages.",
          "Dernière version GitHub lue : 3.0.1, publiée le 26 novembre 2026 ; la page de téléchargement indique Desktop 3.0.2."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé SilverBullet en pratique. Cet article s’appuie sur les pages publiées par le projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir SilverBullet",
        "content": [
          "**Installez l’application de bureau pour macOS, Windows ou Linux, ou exploitez le serveur avec Docker ou en binaire unique.** La documentation cite une image disque pour macOS, un installeur pour Windows, AppImage ou Flatpak pour Linux, ainsi qu’une image Docker ou un binaire autonome pour le serveur ; sur téléphone, on utilise le serveur dans le navigateur comme application web."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[silverbullet.md](https://silverbullet.md)"
          },
          {
            "Élément": "Téléchargement de bureau",
            "Lien": "[Téléchargement de bureau](https://silverbullet.md/desktop/download)"
          },
          {
            "Élément": "Prix et licences",
            "Lien": "[Prix et licences](https://silverbullet.md/pricing)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://docs.silverbullet.md)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/silverbulletmd/silverbullet)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/silverbulletmd/silverbullet/releases)"
          }
        ],
        "note": "La page des prix indique Desktop Pro à 50 $ par utilisateur et par an pour un usage professionnel ; les prix sont en USD. Les prix en France peuvent varier."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "SilverBullet"
        ],
        "rows": [
          {
            "Critère": "Version",
            "SilverBullet": "3.0.1 (version GitHub) ; Desktop 3.0.2 selon la page de téléchargement"
          },
          {
            "Critère": "Publiée le",
            "SilverBullet": "26 novembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "SilverBullet": "Dernier commit le 1er janvier 2027"
          },
          {
            "Critère": "Licence",
            "SilverBullet": "Serveur MIT ; Desktop propriétaire"
          },
          {
            "Critère": "Plateforme",
            "SilverBullet": "macOS, Windows, Linux (Desktop) ; serveur auto-hébergé (Docker ou binaire)"
          },
          {
            "Critère": "Prix",
            "SilverBullet": "Serveur gratuit ; Desktop gratuit pour un usage personnel, Pro 50 $ par utilisateur et par an pour un usage professionnel"
          },
          {
            "Critère": "Auteur",
            "SilverBullet": "Zef Hemel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-silverbullet",
        "title": "Ce que fait SilverBullet",
        "content": [
          "**SilverBullet garde vos connaissances dans un dossier de fichiers Markdown.** Le projet décrit des liens, des rétroliens, des pages liées et un graphe d’objets, ainsi que Space Lua, un dialecte de Lua pour les requêtes, commandes et widgets directement dans vos pages.",
          "Le serveur est un backend en Rust avec un client navigateur et peut être partagé avec une équipe ; Desktop garde un espace comme dossier local et peut se synchroniser avec n’importe quel serveur. Selon la FAQ, sur téléphone on utilise le serveur via le navigateur comme application web.",
          "La documentation cite un serveur MCP intégré avec les outils help, read, write, edit, search, lua et screenshot, et une recherche sémantique qui trouve des pages par le sens et pas seulement par les mots."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Fonctions d’IA, éditions et prérequis",
        "content": [
          "**SilverBullet n’a pas de modèle de chat intégré ; ses éléments liés à l’IA sont la recherche sémantique locale optionnelle et le serveur MCP.** La recherche sémantique est désactivée par défaut et la documentation la signale comme bêta."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Recherche sémantique",
            "Selon le projet": "Optionnelle, locale, télécharge environ 220 Mo, utilise environ 490 Mo de mémoire"
          },
          {
            "Élément": "Serveur MCP",
            "Selon le projet": "Expérimental, désactivé par défaut, outils pour lire, écrire, modifier et chercher"
          },
          {
            "Élément": "Édition Server",
            "Selon le projet": "MIT, gratuite pour un nombre illimité d’utilisateurs"
          },
          {
            "Élément": "Édition Desktop",
            "Selon le projet": "Gratuite pour un usage personnel et éducatif ; Pro 50 $ par utilisateur et par an"
          },
          {
            "Élément": "Installation",
            "Selon le projet": "Installeur Desktop, ou Docker ou binaire pour le serveur"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer SilverBullet",
        "numberedItems": [
          "Téléchargez SilverBullet Desktop depuis la page de téléchargement, ou lancez le serveur avec Docker ou le binaire unique.",
          "Dans Desktop, choisissez « New space » à partir d’un kit de démarrage, ou « Open space » pour un dossier Markdown existant.",
          "Pour chercher par le sens, ouvrez Settings, puis Search, et cochez « Enable semantic search » (réglage administrateur sur un serveur).",
          "Pour connecter un assistant, activez MCP : Settings, Advanced, MCP dans Desktop, ou Settings, APIs dans le tableau de bord du serveur."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "Desktop, selon la page de téléchargement : Windows 10 ou ultérieur (64 bits), Ubuntu 22.04 ou plus récent (Intel ou ARM64) et macOS sur puce Apple ou Intel.",
          "Recherche sémantique : un téléchargement unique de 220 Mo et environ 490 Mo de mémoire. Au-delà de 5 000 pages, il faut l’activer explicitement."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Avec Ctrl-Maj-F (Cmd-Maj-F sous macOS) et le mode Semantic, retrouvez des pages qui disent la même chose autrement.",
          "Connectez Claude Code à un espace serveur : `claude mcp add --transport http silverbullet https://notes.example.com/.mcp`.",
          "Consultez « Related Pages » sous une page pour des liens suggérés entre notes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "Résultats incomplets juste après le démarrage : l’index de recherche est encore en construction (documentation).",
          "Réinitialiser le client web avec `?resetClient=1` avant la synchronisation : les modifications non synchronisées sont perdues.",
          "Une page casse après l’ajout d’un script ou d’un style : rechargez avec `?disableSpaceLua=1` pour isoler la cause (dépannage).",
          "Laisser le MCP de Desktop actif : il n’a pas d’authentification, tout programme de l’ordinateur peut utiliser vos espaces."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la politique de confidentialité, vos notes ne quittent pas votre machine sauf si vous configurez la synchronisation, et le projet ne collecte que des statistiques minimales et des vérifications de mise à jour.** L’exception à garder en tête est le serveur MCP, car il transmet le contenu des pages à un assistant que vous connectez."
        ],
        "items": [
          "La politique de confidentialité indique que SilverBullet stocke votre contenu sous forme de fichiers sur votre système de fichiers et que le créateur n’a pas accès à vos notes ; avec la synchronisation, les notes vont vers le serveur que vous configurez.",
          "Le serveur interroge une fois par jour un serveur de mises à jour pour savoir si une version plus récente existe et envoie sa version, le système d’exploitation, l’architecture du processeur et le mode Docker ou binaire ; selon la politique, on peut le désactiver avec SB_UPDATE_CHECK=0.",
          "Une licence Pro est vérifiée périodiquement et envoie la clé de licence, un identifiant d’installation, le nom de l’ordinateur et la version de l’application ; la politique cite aussi l’analyse du site web et Cloudflare et Paddle comme sous-traitants.",
          "La documentation indique que le contenu de pages lu via MCP parvient à l’assistant et à son fournisseur, que des pages d’espaces partagés peuvent contenir du texte destiné à piloter l’assistant et que le MCP de Desktop n’a pas d’authentification tant qu’il est activé.",
          "Les conditions sont régies par le droit polonais et couvrent Desktop."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SilverBullet face aux alternatives",
        "content": [
          "Ces outils de notes et de connaissances figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "SilverBullet",
            "À choisir si": "Vous voulez un dossier Markdown sous votre contrôle avec scripting, recherche sémantique locale optionnelle et serveur MCP",
            "Prix": "Serveur gratuit, MIT ; Desktop gratuit pour un usage personnel, Pro 50 $ par an"
          },
          {
            "Outil": "[Trilium Notes](/fr/power-local-llm/trilium-notes-review)",
            "À choisir si": "Vous voulez un outil de notes hiérarchique avec un serveur gratuit auto-hébergeable et une IA optionnelle",
            "Prix": "Gratuit ; AGPL-3.0"
          },
          {
            "Outil": "[SiYuan](/fr/power-local-llm/siyuan-review)",
            "À choisir si": "Vous voulez un outil de notes par blocs avec des fonctions d’agent d’IA et une synchronisation payante",
            "Prix": "Freemium ; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SilverBullet est-il gratuit ?",
            "a": "Le serveur est gratuit sous licence MIT. Desktop est gratuit pour un usage personnel et éducatif, et l’usage professionnel demande une licence Pro à 50 $ par utilisateur et par an selon la page des prix. Les prix sont en USD. Les prix en France peuvent varier."
          },
          {
            "q": "SilverBullet a-t-il un assistant d’IA intégré ?",
            "a": "Aucun modèle de chat intégré n’est décrit. La documentation cite une recherche sémantique optionnelle qui s’exécute en local et un serveur MCP qui permet aux assistants que vous connectez de lire et modifier vos pages."
          },
          {
            "q": "La recherche sémantique est-elle locale ?",
            "a": "Oui, selon la documentation : elle est désactivée par défaut, s’exécute sur votre serveur ou votre ordinateur et télécharge un modèle d’embeddings d’environ 220 Mo."
          },
          {
            "q": "Comment installer SilverBullet ?",
            "a": "Installez l’application de bureau sur macOS, Windows ou Linux, ou exploitez le serveur avec Docker ou en binaire unique et ouvrez-le dans un navigateur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SilverBullet convient aux particuliers et aux équipes qui veulent de simples fichiers Markdown, du scripting en Lua et la possibilité d’une recherche sémantique locale, et qui voient MCP comme un choix délibéré de laisser un assistant lire leurs pages.",
          "Les réserves : Desktop est propriétaire et l’usage professionnel demande une licence Pro, il n’y a pas de modèle de chat intégré, MCP est expérimental et expose le contenu des pages à l’assistant que vous connectez."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site du projet](https://silverbullet.md) — fonctions et positionnement.",
          "[Page des prix](https://silverbullet.md/pricing) — éditions et prix.",
          "[FAQ](https://silverbullet.md/faq) — périmètre open source et accès mobile.",
          "[Politique de confidentialité](https://silverbullet.md/privacy) — vérifications de mise à jour et de licence.",
          "[Conditions](https://silverbullet.md/terms) — droit applicable.",
          "[Documentation](https://docs.silverbullet.md) — recherche, MCP et installation.",
          "[Dépôt GitHub](https://github.com/silverbulletmd/silverbullet) — README, licence et versions.",
          "[Documentation: MCP](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Integrations/MCP.md)",
          "[Documentation: Search](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md)",
          "[Documentation: Troubleshooting](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Administration/Troubleshooting.md)",
          "[Desktop download](https://silverbullet.md/desktop/download)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Plugins d’IA pour Obsidian et Logseq](/fr/power-local-llm/obsidian-logseq-ai-plugins) — IA dans les outils de notes et de connaissances.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/silverbullet-review-hero-ja.webp",
    "title": "SilverBulletレビュー：ローカルのセマンティック検索（任意）とMCPサーバーを備えたMarkdownナレッジベース",
    "seoTitle": "SilverBulletレビュー：Markdownと検索、MCP",
    "intro": "SilverBulletは、Markdownファイルのフォルダーを土台にした、Luaでスクリプト化できるナレッジベースです。デスクトップアプリとして、またはセルフホストのサーバーとして動きます。チャットアシスタントは内蔵していませんが、自分のマシンで動く任意のセマンティック検索と、接続したAIアシスタント向けのMCPサーバーがあります。このレビューでは、エディション、セットアップ、AI関連機能、プライバシー、制約を確認します。",
    "metaDescription": "SilverBulletは、デスクトップアプリや自前サーバーで使えるMarkdownナレッジベース。サーバーはMITで、任意のローカル意味検索とAI向けMCPサーバーを備えます。",
    "twitterDescription": "SilverBulletのレビュー：MITのサーバー、個人利用なら無料のデスクトップアプリ、任意のローカルセマンティック検索、接続したアシスタント向けのMCPサーバーを備えたMarkdownナレッジベース。",
    "audience": "自分で管理できるMarkdownファイルを求める個人やチームで、何が無料か、何がローカルで動くか、MCP接続でAIアシスタントに何が見えるかを知りたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "silverbullet review",
    "targetKeywords": [
      "silverbullet レビュー",
      "silverbullet markdown ノート",
      "silverbullet セマンティック検索 ローカル",
      "silverbullet mcp サーバー",
      "silverbullet desktop pro 価格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ドキュメントによれば、SilverBulletは自分のマシンで動くモデルでMarkdownノートを意味から検索でき、MCPサーバーを通じて接続したアシスタントが同じページを扱えます。** ファイルのフォルダーを土台にしたナレッジベースで、デスクトップアプリかセルフホストのサーバーとして使います。セマンティック検索は初期状態でオフで、チャットモデルは内蔵されていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "SilverBulletは自分のコンピューターでAIを動かしますか？",
        "answer": "任意のセマンティック検索については動きます。ドキュメントによれば、約220MBの埋め込みモデルをダウンロードした後、サーバー上、DesktopではPC上で実行されます。チャットモデルは内蔵されておらず、MCPで接続したアシスタントとその提供元には読み取ったページの内容が渡ります。",
        "bullets": [
          "SilverBullet ServerはMIT。Desktopはプロプライエタリで、個人利用と教育利用は無料。",
          "MCPはドキュメントで実験的とされ、初期状態ではオフ。",
          "確認したGitHubの最新リリース：2026年11月26日公開の3.0.1。"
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
        "label": "SilverBulletの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-silverbullet"
      },
      {
        "label": "AI関連機能",
        "anchor": "ai-and-limits"
      },
      {
        "label": "SilverBulletのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "SilverBulletは、ファイルのフォルダー上で動き、Luaでスクリプト化できるMarkdownナレッジベースで、MITのサーバー、デスクトップアプリ、任意のローカルセマンティック検索、接続したAIアシスタント向けのMCPサーバーを備えます。"
          },
          {
            "type": "plain-terms",
            "text": "ノートはフォルダー内の普通のMarkdownファイルです。デスクトップアプリで開くことも、自分で動かすサーバー経由でブラウザーから開くこともできます。セマンティック検索をオンにすると、自分のマシン上の小さなモデルが関連ページを探すのを助けます。MCPサーバーは、自分で接続を選んだAIアシスタント向けの別の入口です。"
          }
        ],
        "items": [
          "サーバーはMITで利用者数無制限に無料。Desktopはプロプライエタリで、個人利用と教育利用は無料、仕事での利用はProで1ユーザー年額50ドル。",
          "ノートはフォルダー内のMarkdownファイル。サーバーはDockerまたは単一バイナリで動き、DesktopはmacOS、Windows、Linuxにインストールします。",
          "セマンティック検索は任意で、初期状態ではオフ。ドキュメントによれば、約220 MBの埋め込みモデルをダウンロードしてローカルで動きます。",
          "MCPサーバー：実験的機能で初期状態はオフ。アシスタントにページを読ませるかは自分で決められます。",
          "確認したGitHubの最新リリースは2026年11月26日公開の3.0.1で、ダウンロードページにはDesktop 3.0.2が表示されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはSilverBulletを実機で検証していません。本レビューはプロジェクトが公開している情報に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SilverBulletを入手する",
        "content": [
          "**macOS、Windows、Linux向けのデスクトップアプリをインストールするか、サーバーをDockerまたは単一バイナリで動かします。** ドキュメントには、macOSのディスクイメージ、Windowsのインストーラー、LinuxのAppImageまたはFlatpak、サーバー用のDockerイメージまたは単体バイナリが挙げられています。スマートフォンでは、サーバーをブラウザーのWebアプリとして使います。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[silverbullet.md](https://silverbullet.md)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://silverbullet.md/desktop/download)"
          },
          {
            "項目": "価格とライセンス",
            "リンク": "[価格とライセンス](https://silverbullet.md/pricing)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docs.silverbullet.md)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/silverbulletmd/silverbullet)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/silverbulletmd/silverbullet/releases)"
          }
        ],
        "note": "料金ページは、仕事での利用向けのDesktop Proを1ユーザー年額50ドルとしています。価格はUSD表記です。価格は地域により異なります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "SilverBullet"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "SilverBullet": "3.0.1（GitHubリリース）。ダウンロードページではDesktop 3.0.2"
          },
          {
            "項目": "公開日",
            "SilverBullet": "2026年11月26日"
          },
          {
            "項目": "最終更新",
            "SilverBullet": "最終コミット 2027年1月1日"
          },
          {
            "項目": "ライセンス",
            "SilverBullet": "サーバーはMIT、Desktopはプロプライエタリ"
          },
          {
            "項目": "プラットフォーム",
            "SilverBullet": "macOS、Windows、Linux（Desktop）、セルフホストのサーバー（Dockerまたはバイナリ）"
          },
          {
            "項目": "価格",
            "SilverBullet": "サーバーは無料。Desktopは個人利用なら無料、仕事での利用はProで1ユーザー年額50ドル"
          },
          {
            "項目": "作者",
            "SilverBullet": "Zef Hemel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-silverbullet",
        "title": "SilverBulletでできること",
        "content": [
          "**SilverBulletは、知識をMarkdownファイルのフォルダーに保管します。** プロジェクトは、リンク、バックリンク、関連ページ、オブジェクトグラフに加え、ページ内でクエリ、コマンド、ウィジェットを書くためのLua方言Space Luaを挙げています。",
          "サーバーはRust製のバックエンドとブラウザークライアントで、チームと共有できます。Desktopはスペースをローカルフォルダーとして保持し、任意のサーバーと同期できます。FAQによれば、スマートフォンではサーバーをブラウザーのWebアプリとして使います。",
          "ドキュメントには、help、read、write、edit、search、lua、screenshotのツールを持つ内蔵MCPサーバーと、単語だけでなく意味でページを探すセマンティック検索が挙げられています。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI関連機能、エディション、前提条件",
        "content": [
          "**SilverBulletにチャットモデルは内蔵されておらず、AI関連の機能は任意のローカルセマンティック検索とMCPサーバーです。** セマンティック検索は初期状態ではオフで、ドキュメントではベータとされています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "セマンティック検索",
            "プロジェクトの説明": "任意、ローカル、約220 MBをダウンロード、メモリ約490 MBを使用"
          },
          {
            "項目": "MCPサーバー",
            "プロジェクトの説明": "実験的、初期状態ではオフ、読み取り・書き込み・編集・検索のツール"
          },
          {
            "項目": "Server版",
            "プロジェクトの説明": "MIT、利用者数無制限に無料"
          },
          {
            "項目": "Desktop版",
            "プロジェクトの説明": "個人利用と教育利用は無料。Proは1ユーザー年額50ドル"
          },
          {
            "項目": "インストール",
            "プロジェクトの説明": "Desktopはインストーラー、サーバーはDockerまたはバイナリ"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "SilverBulletのセットアップ手順",
        "numberedItems": [
          "ダウンロードページからSilverBullet Desktopを入手するか、Dockerまたは単体バイナリでサーバーを起動します。",
          "Desktopではスターターキットから「New space」を作るか、「Open space」で既存のMarkdownフォルダーを開きます。",
          "意味検索を使うには、Settings、Searchで「Enable semantic search」にチェックを入れます（サーバーでは管理者の設定です）。",
          "アシスタントを接続するにはMCPをオンにします。DesktopはSettings、Advanced、MCP、サーバーはダッシュボードのSettings、APIsです。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作要件",
        "items": [
          "ダウンロードページによると、Desktopは64ビットのWindows 10以降、IntelまたはARM64のUbuntu 22.04以降、Apple siliconまたはIntelのmacOSに対応します。",
          "セマンティック検索は初回に220MBをダウンロードし、メモリを約490MB使います。5,000ページを超える場合は明示的な有効化が必要です。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "Ctrl-Shift-F（macOSはCmd-Shift-F）でSemanticモードを選ぶと、別の言い回しで同じことを書いたページが見つかります。",
          "`claude mcp add --transport http silverbullet https://notes.example.com/.mcp`でClaude Codeをサーバーのスペースに接続します。",
          "ページ下の「Related Pages」で、ノート同士のリンク候補を確認します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "起動直後に結果が不完全：検索インデックスを構築中です（ドキュメント）。",
          "同期前に`?resetClient=1`でブラウザ側をリセットすると、未同期の編集が失われます。",
          "スクリプトやスタイル追加後に表示が崩れる：`?disableSpaceLua=1`で再読み込みして切り分けます（トラブルシューティング）。",
          "DesktopのMCPを有効なままにする：認証がないため、PC上のどのプログラムからもスペースを利用できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プライバシーポリシーは、同期を設定しない限りノートはマシンの外に出ず、収集するのは最小限の分析データと更新確認だけだとしています。** 気をつけたい例外はMCPサーバーで、接続したアシスタントにページの内容を渡すためです。"
        ],
        "items": [
          "プライバシーポリシーは、SilverBulletがコンテンツをファイルシステム上のファイルとして保存し、作者はノートにアクセスできないとしています。同期を使うと、ノートは設定したサーバーに送られます。",
          "サーバーは1日1回、更新サーバーに新しいバージョンがあるか問い合わせ、バージョン、OS、CPUアーキテクチャ、Dockerかバイナリかを送ります。ポリシーによれば、SB_UPDATE_CHECK=0でオフにできます。",
          "Proライセンスは定期的に確認され、ライセンスキー、インストールID、コンピューター名、アプリのバージョンが送られます。ポリシーはほかにWebサイトの分析と、処理者としてCloudflareとPaddleを挙げています。",
          "ドキュメントは、MCP経由で読まれたページの内容がアシスタントとそのプロバイダーに届くこと、共有スペースのページにはアシスタントを誘導するためのテキストが含まれうること、DesktopのMCPはオンの間サインインがないことを述べています。",
          "利用規約はポーランド法に準拠するとされ、Desktopを対象としています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SilverBulletと他のツールの比較",
        "content": [
          "ディレクトリには次のノート・ナレッジツールもあります。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "SilverBullet",
            "こんなときに": "スクリプト、任意のローカルセマンティック検索、MCPサーバーを備え、自分で管理できるMarkdownフォルダーがほしいとき",
            "価格": "サーバーは無料でMIT、Desktopは個人利用なら無料、Proは年額50ドル"
          },
          {
            "ツール": "[Trilium Notes](/ja/power-local-llm/trilium-notes-review)",
            "こんなときに": "無料でセルフホストできるサーバーと任意のAIを備えた階層型のノートツールがほしいとき",
            "価格": "無料、AGPL-3.0"
          },
          {
            "ツール": "[SiYuan](/ja/power-local-llm/siyuan-review)",
            "こんなときに": "AIエージェント機能と有料の同期オプションを備えたブロック型のノートツールがほしいとき",
            "価格": "フリーミアム、AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "SilverBulletは無料ですか？",
            "a": "サーバーはMITライセンスで無料です。Desktopは個人利用と教育利用なら無料で、仕事での利用には料金ページによれば1ユーザー年額50ドルのProライセンスが必要です。価格はUSD表記です。価格は地域により異なります。"
          },
          {
            "q": "SilverBulletにAIアシスタントは内蔵されていますか？",
            "a": "内蔵のチャットモデルは説明されていません。ドキュメントには、ローカルで動く任意のセマンティック検索と、接続したアシスタントがページを読んだり編集したりできるMCPサーバーが挙げられています。"
          },
          {
            "q": "セマンティック検索はローカルですか？",
            "a": "ドキュメントによればローカルです。初期状態ではオフで、サーバーまたはコンピューター上で動き、約220 MBの埋め込みモデルを1つダウンロードします。"
          },
          {
            "q": "SilverBulletはどうやってインストールしますか？",
            "a": "macOS、Windows、Linuxにデスクトップアプリをインストールするか、サーバーをDockerまたは単一バイナリで動かしてブラウザーで開きます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "SilverBulletは、普通のMarkdownファイル、Luaでのスクリプト、ローカルのセマンティック検索という選択肢を求め、MCPをアシスタントにページを読ませるための意図的な選択として扱える個人やチームに向いています。",
          "留保点：Desktopはプロプライエタリで仕事での利用にはProライセンスが必要なこと、チャットモデルが内蔵されていないこと、MCPが実験的で接続したアシスタントにページの内容が渡ること。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[プロジェクトのWebサイト](https://silverbullet.md) — 機能と位置づけ。",
          "[料金ページ](https://silverbullet.md/pricing) — エディションと価格。",
          "[FAQ](https://silverbullet.md/faq) — オープンソースの範囲とモバイル利用。",
          "[プライバシーポリシー](https://silverbullet.md/privacy) — 更新確認とライセンス確認。",
          "[利用規約](https://silverbullet.md/terms) — 準拠法。",
          "[ドキュメント](https://docs.silverbullet.md) — 検索、MCP、インストール。",
          "[GitHubリポジトリ](https://github.com/silverbulletmd/silverbullet) — README、ライセンス、リリース。",
          "[Documentation: MCP](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Integrations/MCP.md)",
          "[Documentation: Search](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md)",
          "[Documentation: Troubleshooting](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Administration/Troubleshooting.md)",
          "[Desktop download](https://silverbullet.md/desktop/download)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ObsidianとLogseqのAIプラグイン](/ja/power-local-llm/obsidian-logseq-ai-plugins) — ノート・ナレッジツールでのAI。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/silverbullet-review-hero-zh.webp",
    "title": "SilverBullet 评测：带可选本地语义搜索和 MCP 服务器的 Markdown 知识库",
    "seoTitle": "SilverBullet 评测：Markdown、本地搜索",
    "intro": "SilverBullet 是建立在 Markdown 文件夹之上、可用 Lua 编写脚本的知识库，既可作为桌面应用运行，也可作为自托管服务器运行。它没有内置聊天助手，但提供在你自己机器上运行的可选语义搜索，以及供你所连接的 AI 助手使用的 MCP 服务器。本评测涵盖版本、安装、AI 相关功能、隐私和限制。",
    "metaDescription": "SilverBullet 是 Markdown 知识库，可用桌面应用或自托管服务器：服务器为 MIT，桌面端个人使用免费，提供可选本地语义搜索和面向 AI 助手的 MCP 服务器。已核查安装、价格与隐私。",
    "twitterDescription": "SilverBullet 评测：Markdown 知识库，MIT 服务器，个人使用免费的桌面应用，可选本地语义搜索，并有供所连接助手使用的 MCP 服务器。",
    "audience": "想要自己掌控 Markdown 文件的个人和团队，需要了解哪些免费、哪些在本地运行，以及 MCP 连接会让 AI 助手看到什么。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "silverbullet review",
    "targetKeywords": [
      "silverbullet 评测",
      "silverbullet markdown 笔记",
      "silverbullet 本地语义搜索",
      "silverbullet mcp 服务器",
      "silverbullet desktop pro 价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据文档，SilverBullet 能用在你自己机器上运行的模型按语义搜索 Markdown 笔记，其 MCP 服务器还能让你连接的助手处理同样的页面。** 它是建立在文件夹上的知识库，可作桌面应用或自托管服务器。语义搜索默认关闭，没有内置聊天模型。",
    "quickAnswerTop": {
      "zh": {
        "question": "SilverBullet 会在我的电脑上运行 AI 吗？",
        "answer": "就可选的语义搜索而言是的：据文档，下载约 220 MB 的嵌入模型后，它在你的服务器上运行，Desktop 则在你的电脑上运行。没有内置聊天模型；通过 MCP 连接的助手及其服务商会收到它读取的页面内容。",
        "bullets": [
          "SilverBullet Server 为 MIT 许可；Desktop 为专有软件，个人和教育使用免费。",
          "文档将 MCP 描述为实验性功能，默认关闭。",
          "已查看的 GitHub 最新发行版：2026 年 11 月 26 日发布的 3.0.1。"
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
        "label": "获取 SilverBullet",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-silverbullet"
      },
      {
        "label": "AI 相关功能",
        "anchor": "ai-and-limits"
      },
      {
        "label": "SilverBullet 安装与设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "SilverBullet 是建立在文件夹之上、可用 Lua 编写脚本的 Markdown 知识库，提供 MIT 服务器、桌面应用、可选本地语义搜索，以及供你所连接 AI 助手使用的 MCP 服务器。"
          },
          {
            "type": "plain-terms",
            "text": "你的笔记是文件夹里的普通 Markdown 文件。你可以在桌面应用中打开，也可以通过自己运行的服务器在浏览器中打开。开启语义搜索后，你自己机器上的小模型会帮助查找相关页面；MCP 服务器则是为你主动连接的 AI 助手开的另一扇门。"
          }
        ],
        "items": [
          "服务器：MIT 许可，用户数不限，免费；Desktop：专有软件，个人和教育使用免费，工作使用的 Pro 为每用户每年 50 美元。",
          "笔记是文件夹里的 Markdown 文件；服务器可用 Docker 或单个二进制文件运行，Desktop 可安装在 macOS、Windows 和 Linux 上。",
          "语义搜索是可选功能，默认关闭，据文档会下载约 220 MB 的嵌入模型并在本地运行。",
          "MCP 服务器：实验性功能，默认关闭，是否让助手读取页面由你决定。",
          "已查看的 GitHub 最新发行版为 2026 年 11 月 26 日发布的 3.0.1；下载页列出 Desktop 3.0.2。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 SilverBullet 做实机测试。本评测依据项目自己发布的页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 SilverBullet",
        "content": [
          "**安装适用于 macOS、Windows 或 Linux 的桌面应用，或用 Docker 或单个二进制文件运行服务器。** 文档列出了 macOS 的磁盘映像、Windows 的安装程序、Linux 的 AppImage 或 Flatpak，以及服务器的 Docker 镜像或独立二进制文件；在手机上，把服务器当作网页应用在浏览器中使用。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[silverbullet.md](https://silverbullet.md)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://silverbullet.md/desktop/download)"
          },
          {
            "项目": "价格与许可证",
            "链接": "[价格与许可证](https://silverbullet.md/pricing)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docs.silverbullet.md)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/silverbulletmd/silverbullet)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/silverbulletmd/silverbullet/releases)"
          }
        ],
        "note": "定价页列出工作使用的 Desktop Pro 为每用户每年 50 美元；价格以美元计。你所在地区的价格可能不同。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "SilverBullet"
        ],
        "rows": [
          {
            "项目": "版本",
            "SilverBullet": "3.0.1（GitHub 发行版）；下载页显示 Desktop 3.0.2"
          },
          {
            "项目": "发布日期",
            "SilverBullet": "2026 年 11 月 26 日"
          },
          {
            "项目": "最近更新",
            "SilverBullet": "最后一次提交：2026 年 12 月 22 日"
          },
          {
            "项目": "许可证",
            "SilverBullet": "服务器 MIT；Desktop 为专有软件"
          },
          {
            "项目": "平台",
            "SilverBullet": "macOS、Windows、Linux（Desktop）；自托管服务器（Docker 或二进制文件）"
          },
          {
            "项目": "价格",
            "SilverBullet": "服务器免费；Desktop 个人使用免费，工作使用的 Pro 为每用户每年 50 美元"
          },
          {
            "项目": "作者",
            "SilverBullet": "Zef Hemel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-silverbullet",
        "title": "SilverBullet 能做什么",
        "content": [
          "**SilverBullet 把你的知识保存在 Markdown 文件夹中。** 项目介绍了链接、反向链接、相关页面和对象图，以及 Space Lua，这是一种用于在页面内编写查询、命令和小组件的 Lua 方言。",
          "服务器是带浏览器客户端的 Rust 后端，可与团队共享；Desktop 把空间保存为本地文件夹，并可与任意服务器同步。据 FAQ，手机上通过浏览器把服务器当作网页应用使用。",
          "文档列出了带有 help、read、write、edit、search、lua 和 screenshot 工具的内置 MCP 服务器，以及不仅按词、也按含义查找页面的语义搜索。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 相关功能、版本与要求",
        "content": [
          "**SilverBullet 没有内置聊天模型；与 AI 相关的部分是可选的本地语义搜索和 MCP 服务器。** 语义搜索默认关闭，文档将其标为 beta。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "语义搜索",
            "项目的说法": "可选，本地，下载约 220 MB，占用约 490 MB 内存"
          },
          {
            "项目": "MCP 服务器",
            "项目的说法": "实验性，默认关闭，提供读取、写入、编辑和搜索工具"
          },
          {
            "项目": "Server 版",
            "项目的说法": "MIT，用户数不限，免费"
          },
          {
            "项目": "Desktop 版",
            "项目的说法": "个人和教育使用免费；Pro 每用户每年 50 美元"
          },
          {
            "项目": "安装",
            "项目的说法": "Desktop 安装程序，或服务器的 Docker 或二进制文件"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "SilverBullet 安装与设置步骤",
        "numberedItems": [
          "从下载页获取 SilverBullet Desktop，或用 Docker 或单一二进制文件运行服务器。",
          "在 Desktop 中用起步套件“New space”，或用“Open space”打开已有的 Markdown 文件夹。",
          "要按语义搜索，打开 Settings、Search，勾选“Enable semantic search”（服务器上需管理员设置）。",
          "要连接助手，开启 MCP：Desktop 中为 Settings、Advanced、MCP；服务器在面板的 Settings、APIs。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "下载页称 Desktop 支持 64 位 Windows 10 或更高版本、Intel 或 ARM64 上的 Ubuntu 22.04 或更高版本，以及 Apple silicon 或 Intel 的 macOS。",
          "语义搜索需一次性下载 220 MB，占用约 490 MB 内存。超过 5,000 页的空间需手动启用。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "按 Ctrl-Shift-F（macOS 为 Cmd-Shift-F）并选择 Semantic 模式，找出用不同说法表达同一内容的页面。",
          "用 `claude mcp add --transport http silverbullet https://notes.example.com/.mcp` 把 Claude Code 连到服务器空间。",
          "在页面下方查看“Related Pages”的笔记关联建议。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "刚启动时结果不全：搜索索引仍在构建（文档）。",
          "同步前用 `?resetClient=1` 重置浏览器端：未同步的编辑会丢失。",
          "添加脚本或样式后页面异常：用 `?disableSpaceLua=1` 重新加载排查（故障排除页）。",
          "一直开着 Desktop 的 MCP：它没有登录验证，本机任何程序都能使用你的空间。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**隐私政策称，除非你设置同步，否则笔记不会离开你的机器，项目只收集最少的分析数据和更新检查。** 需要留意的例外是 MCP 服务器，因为它会把页面内容交给你所连接的助手。"
        ],
        "items": [
          "隐私政策称，SilverBullet 把你的内容保存为文件系统上的文件，作者无法访问你的笔记；启用同步后，笔记会发送到你配置的服务器。",
          "服务器每天向更新服务器查询一次是否有新版本，并发送其版本、操作系统、CPU 架构以及是 Docker 还是二进制文件模式；据政策，可用 SB_UPDATE_CHECK=0 关闭。",
          "Pro 许可证会被定期检查，发送许可证密钥、安装 ID、计算机名称和应用版本；政策还列出了网站分析，以及作为处理方的 Cloudflare 和 Paddle。",
          "文档称，通过 MCP 读取的页面内容会到达助手及其提供商，共享空间中的页面可能含有意图操控助手的文字，且 Desktop 的 MCP 在开启期间没有登录。",
          "条款受波兰法律管辖，适用于 Desktop。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SilverBullet 与其他工具对比",
        "content": [
          "目录中还有下面这些笔记和知识工具。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "SilverBullet",
            "适合选它的情况": "想要自己掌控的 Markdown 文件夹，带脚本、可选本地语义搜索和 MCP 服务器",
            "价格": "服务器免费，MIT；Desktop 个人使用免费，Pro 每年 50 美元"
          },
          {
            "工具": "[Trilium Notes](/zh/power-local-llm/trilium-notes-review)",
            "适合选它的情况": "想要层级式笔记工具，带免费可自托管的服务器和可选 AI",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[SiYuan](/zh/power-local-llm/siyuan-review)",
            "适合选它的情况": "想要基于块的笔记工具，带 AI 代理功能和付费同步选项",
            "价格": "免费增值；AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SilverBullet 免费吗？",
            "a": "服务器在 MIT 许可下免费。Desktop 个人和教育使用免费，据定价页，工作使用需要每用户每年 50 美元的 Pro 许可证。价格以美元计。你所在地区的价格可能不同。"
          },
          {
            "q": "SilverBullet 有内置 AI 助手吗？",
            "a": "文档没有描述内置聊天模型。文档列出了在本地运行的可选语义搜索，以及让你所连接的助手读取和编辑页面的 MCP 服务器。"
          },
          {
            "q": "语义搜索是本地的吗？",
            "a": "据文档是的：它默认关闭，在你的服务器或电脑上运行，并下载一个约 220 MB 的嵌入模型。"
          },
          {
            "q": "如何安装 SilverBullet？",
            "a": "在 macOS、Windows 或 Linux 上安装桌面应用，或用 Docker 或单个二进制文件运行服务器并在浏览器中打开。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "SilverBullet 适合想要普通 Markdown 文件、Lua 脚本和本地语义搜索选项，并把 MCP 视为有意让助手读取页面的个人和团队。",
          "需要保留的地方：Desktop 是专有软件，工作使用需要 Pro 许可证，没有内置聊天模型，MCP 为实验性功能并会向所连接的助手暴露页面内容。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[项目网站](https://silverbullet.md) — 功能与定位。",
          "[定价页](https://silverbullet.md/pricing) — 版本与价格。",
          "[FAQ](https://silverbullet.md/faq) — 开源范围与移动访问。",
          "[隐私政策](https://silverbullet.md/privacy) — 更新检查与许可证检查。",
          "[条款](https://silverbullet.md/terms) — 适用法律。",
          "[文档](https://docs.silverbullet.md) — 搜索、MCP 与安装。",
          "[GitHub 仓库](https://github.com/silverbulletmd/silverbullet) — README、许可证和发行版。",
          "[Documentation: MCP](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Integrations/MCP.md)",
          "[Documentation: Search](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md)",
          "[Documentation: Troubleshooting](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Administration/Troubleshooting.md)",
          "[Desktop download](https://silverbullet.md/desktop/download)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Obsidian 与 Logseq 的 AI 插件](/zh/power-local-llm/obsidian-logseq-ai-plugins) — 笔记与知识工具中的 AI。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/silverbullet-review-hero-pt.webp",
    "title": "Análise do SilverBullet: base de conhecimento em Markdown com busca semântica local opcional e servidor MCP",
    "seoTitle": "Análise do SilverBullet: notas Markdown, busca local, MCP",
    "intro": "O SilverBullet é uma base de conhecimento construída sobre uma pasta de arquivos Markdown e programável em Lua. Funciona como app de desktop ou como servidor auto-hospedado. Não tem assistente de chat integrado, mas oferece uma busca semântica opcional que roda no seu próprio computador e um servidor MCP para os assistentes de IA que você conectar. Esta análise cobre edições, instalação, recursos de IA, privacidade e limites.",
    "metaDescription": "O SilverBullet é uma base de conhecimento em Markdown, como app de desktop ou servidor próprio: servidor MIT, busca local opcional e MCP para IA.",
    "twitterDescription": "Análise do SilverBullet: base de conhecimento em Markdown com servidor MIT, app de desktop grátis para uso pessoal, busca semântica local opcional e servidor MCP para assistentes conectados.",
    "audience": "Pessoas e equipes que querem arquivos Markdown sob seu controle e precisam saber o que é grátis, o que roda localmente e o que uma conexão MCP expõe a um assistente de IA.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "silverbullet review",
    "targetKeywords": [
      "análise silverbullet",
      "silverbullet notas markdown",
      "silverbullet busca semântica local",
      "silverbullet servidor mcp",
      "silverbullet desktop pro preço"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Segundo a documentação, o SilverBullet pesquisa suas notas Markdown por significado com um modelo que roda na sua própria máquina, e o servidor MCP permite que um assistente conectado trabalhe com as mesmas páginas.** É uma base de conhecimento sobre uma pasta de arquivos, como app de desktop ou servidor auto-hospedado. A busca semântica vem desligada e não há modelo de chat embutido.",
    "quickAnswerTop": {
      "pt": {
        "question": "O SilverBullet executa IA no meu computador?",
        "answer": "Sim, para a busca semântica opcional: segundo a documentação ela roda no seu servidor ou, no Desktop, no seu computador, depois de baixar um modelo de cerca de 220 MB. Não há modelo de chat embutido; um assistente conectado por MCP recebe o conteúdo das páginas que lê, assim como o provedor dele.",
        "bullets": [
          "O SilverBullet Server tem licença MIT; o Desktop é proprietário e grátis para uso pessoal e educacional.",
          "A documentação descreve o MCP como experimental, e ele vem desativado.",
          "Última versão do GitHub lida: 3.0.1, publicada em 26 de novembro de 2026."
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
        "label": "Obter o SilverBullet",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-silverbullet"
      },
      {
        "label": "Recursos de IA",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Como configurar o SilverBullet",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O SilverBullet é uma base de conhecimento em Markdown sobre uma pasta de arquivos, programável em Lua, com servidor MIT, app de desktop, busca semântica local opcional e um servidor MCP para os assistentes de IA que você conectar."
          },
          {
            "type": "plain-terms",
            "text": "Suas notas são arquivos Markdown comuns em uma pasta. Você os abre no app de desktop ou no navegador, por meio de um servidor que você mesmo executa. Se ativar a busca semântica, um modelo pequeno no seu próprio computador ajuda a achar páginas relacionadas; o servidor MCP é outra porta para os assistentes de IA que você decidir conectar."
          }
        ],
        "items": [
          "Servidor: licença MIT, grátis para qualquer número de usuários; Desktop: proprietário, grátis para uso pessoal e educacional, Pro a US$ 50 por usuário por ano para uso profissional.",
          "As notas são arquivos Markdown em uma pasta; o servidor roda com Docker ou como um único binário, e o Desktop instala em macOS, Windows e Linux.",
          "A busca semântica é opcional, vem desativada e, segundo a documentação, roda localmente com um modelo de embeddings baixado de cerca de 220 MB.",
          "Servidor MCP: experimental e desativado por padrão, então você decide se um assistente pode ler suas páginas.",
          "Última versão do GitHub lida: 3.0.1, publicada em 26 de novembro de 2026; a página de download lista o Desktop 3.0.2."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o SilverBullet na prática. Esta análise se baseia nas páginas publicadas pelo projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o SilverBullet",
        "content": [
          "**Instale o app de desktop para macOS, Windows ou Linux, ou execute o servidor com Docker ou como um único binário.** A documentação cita uma imagem de disco para macOS, um instalador para Windows, AppImage ou Flatpak para Linux e uma imagem Docker ou um binário independente para o servidor; no celular, o servidor é usado no navegador como app web."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[silverbullet.md](https://silverbullet.md)"
          },
          {
            "Item": "Download para desktop",
            "Link": "[Download para desktop](https://silverbullet.md/desktop/download)"
          },
          {
            "Item": "Preço e licenças",
            "Link": "[Preço e licenças](https://silverbullet.md/pricing)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://docs.silverbullet.md)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/silverbulletmd/silverbullet)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/silverbulletmd/silverbullet/releases)"
          }
        ],
        "note": "A página de preços lista o Desktop Pro a US$ 50 por usuário por ano para uso profissional; os preços estão em USD. Os preços no Brasil podem variar."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "SilverBullet"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "SilverBullet": "3.0.1 (versão do GitHub); Desktop 3.0.2 na página de download"
          },
          {
            "Atributo": "Publicada em",
            "SilverBullet": "26 de novembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "SilverBullet": "Último commit em 1 de janeiro de 2027"
          },
          {
            "Atributo": "Licença",
            "SilverBullet": "Servidor MIT; Desktop proprietário"
          },
          {
            "Atributo": "Plataforma",
            "SilverBullet": "macOS, Windows, Linux (Desktop); servidor auto-hospedado (Docker ou binário)"
          },
          {
            "Atributo": "Preço",
            "SilverBullet": "Servidor grátis; Desktop grátis para uso pessoal, Pro US$ 50 por usuário por ano para uso profissional"
          },
          {
            "Atributo": "Autor",
            "SilverBullet": "Zef Hemel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-silverbullet",
        "title": "O que o SilverBullet faz",
        "content": [
          "**O SilverBullet guarda seu conhecimento em uma pasta de arquivos Markdown.** O projeto descreve links, backlinks, páginas relacionadas e um grafo de objetos, além do Space Lua, um dialeto de Lua para consultas, comandos e widgets dentro das suas páginas.",
          "O servidor é um backend em Rust com cliente de navegador e pode ser compartilhado com uma equipe; o Desktop mantém um espaço como pasta local e pode sincronizar com qualquer servidor. Segundo o FAQ, no celular o servidor é usado pelo navegador como app web.",
          "A documentação cita um servidor MCP integrado com as ferramentas help, read, write, edit, search, lua e screenshot, e uma busca semântica que encontra páginas pelo significado e não só pelas palavras."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Recursos de IA, edições e requisitos",
        "content": [
          "**O SilverBullet não tem modelo de chat integrado; suas partes ligadas à IA são a busca semântica local opcional e o servidor MCP.** A busca semântica vem desativada e a documentação a marca como beta."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Busca semântica",
            "O que o projeto diz": "Opcional, local, baixa cerca de 220 MB, usa cerca de 490 MB de memória"
          },
          {
            "Item": "Servidor MCP",
            "O que o projeto diz": "Experimental, desativado por padrão, ferramentas para ler, escrever, editar e buscar"
          },
          {
            "Item": "Edição Server",
            "O que o projeto diz": "MIT, grátis para qualquer número de usuários"
          },
          {
            "Item": "Edição Desktop",
            "O que o projeto diz": "Grátis para uso pessoal e educacional; Pro US$ 50 por usuário por ano"
          },
          {
            "Item": "Instalação",
            "O que o projeto diz": "Instalador do Desktop, ou Docker ou binário para o servidor"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o SilverBullet",
        "numberedItems": [
          "Baixe o SilverBullet Desktop na página de download, ou rode o servidor com Docker ou o binário único.",
          "No Desktop, escolha “New space” a partir de um kit inicial, ou “Open space” para uma pasta Markdown existente.",
          "Para buscar por significado, abra Settings, Search, e marque “Enable semantic search” (no servidor é um ajuste de administrador).",
          "Para conectar um assistente, ative o MCP: Settings, Advanced, MCP no Desktop, ou Settings, APIs no painel do servidor."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "Desktop, segundo a página de download: Windows 10 ou mais recente (64 bits), Ubuntu 22.04 ou mais recente em Intel ou ARM64, e macOS em Apple silicon ou Intel.",
          "Busca semântica: um download único de 220 MB e cerca de 490 MB de memória. Acima de 5.000 páginas é preciso ativar explicitamente."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Pressione Ctrl-Shift-F (Cmd-Shift-F no macOS) e escolha o modo Semantic para achar páginas que dizem o mesmo com outras palavras.",
          "Conecte o Claude Code a um espaço do servidor com `claude mcp add --transport http silverbullet https://notes.example.com/.mcp`.",
          "Veja “Related Pages” abaixo de uma página para links sugeridos entre notas."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "Resultados incompletos logo após iniciar: o índice de busca ainda está sendo criado (documentação).",
          "Redefinir o cliente web com `?resetClient=1` antes de sincronizar: edições não sincronizadas se perdem.",
          "Uma página quebra após adicionar script ou estilo: recarregue com `?disableSpaceLua=1` para isolar (solução de problemas).",
          "Deixar o MCP do Desktop ligado: ele não tem login e qualquer programa do computador pode usar seus espaços."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, suas notas não saem do seu computador a menos que você configure a sincronização, e o projeto coleta apenas análises mínimas e verificações de atualização.** A exceção a ter em mente é o servidor MCP, porque ele entrega o conteúdo das páginas a um assistente que você conecta."
        ],
        "items": [
          "A política de privacidade diz que o SilverBullet guarda seu conteúdo como arquivos no seu sistema de arquivos e que o criador não tem acesso às suas notas; com a sincronização, as notas vão para o servidor que você configurar.",
          "O servidor pergunta uma vez por dia a um servidor de atualizações se existe versão mais nova e envia sua versão, o sistema operacional, a arquitetura da CPU e se roda em Docker ou como binário; segundo a política, dá para desativar com SB_UPDATE_CHECK=0.",
          "Uma licença Pro é verificada periodicamente e envia a chave de licença, um ID de instalação, o nome do computador e a versão do app; a política também lista a análise do site e a Cloudflare e a Paddle como operadoras.",
          "A documentação diz que o conteúdo de páginas lido via MCP chega ao assistente e ao seu provedor, que páginas de espaços compartilhados podem conter texto feito para direcionar o assistente e que o MCP do Desktop não tem login enquanto está ativado.",
          "Os termos são regidos pelas leis da Polônia e cobrem o Desktop."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SilverBullet x alternativas",
        "content": [
          "Estas ferramentas de notas e conhecimento também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "SilverBullet",
            "Escolha quando": "Você quer uma pasta Markdown sob seu controle com scripts, busca semântica local opcional e servidor MCP",
            "Preço": "Servidor grátis, MIT; Desktop grátis para uso pessoal, Pro US$ 50 por ano"
          },
          {
            "Ferramenta": "[Trilium Notes](/pt/power-local-llm/trilium-notes-review)",
            "Escolha quando": "Você quer uma ferramenta de notas hierárquica com servidor grátis e auto-hospedável e IA opcional",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            "Ferramenta": "[SiYuan](/pt/power-local-llm/siyuan-review)",
            "Escolha quando": "Você quer uma ferramenta de notas em blocos com recursos de agente de IA e sincronização paga",
            "Preço": "Freemium; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SilverBullet é gratuito?",
            "a": "O servidor é grátis sob a licença MIT. O Desktop é grátis para uso pessoal e educacional, e o uso profissional exige uma licença Pro a US$ 50 por usuário por ano, segundo a página de preços. Os preços estão em USD. Os preços no Brasil podem variar."
          },
          {
            "q": "O SilverBullet tem um assistente de IA integrado?",
            "a": "Não se descreve um modelo de chat integrado. A documentação cita uma busca semântica opcional que roda localmente e um servidor MCP que permite aos assistentes que você conectar ler e editar suas páginas."
          },
          {
            "q": "A busca semântica é local?",
            "a": "Sim, segundo a documentação: vem desativada, roda no seu servidor ou computador e baixa um modelo de embeddings de cerca de 220 MB."
          },
          {
            "q": "Como instalo o SilverBullet?",
            "a": "Instale o app de desktop em macOS, Windows ou Linux, ou execute o servidor com Docker ou como um único binário e abra-o no navegador."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O SilverBullet serve a pessoas e equipes que querem arquivos Markdown simples, scripts em Lua e a opção de uma busca semântica local, e que veem o MCP como uma escolha deliberada de deixar um assistente ler suas páginas.",
          "As ressalvas: o Desktop é proprietário e o uso profissional exige uma licença Pro, não há modelo de chat integrado, o MCP é experimental e expõe o conteúdo das páginas ao assistente que você conectar."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do projeto](https://silverbullet.md) — recursos e posicionamento.",
          "[Página de preços](https://silverbullet.md/pricing) — edições e preços.",
          "[FAQ](https://silverbullet.md/faq) — alcance do código aberto e acesso móvel.",
          "[Política de privacidade](https://silverbullet.md/privacy) — verificações de atualização e de licença.",
          "[Termos](https://silverbullet.md/terms) — lei aplicável.",
          "[Documentação](https://docs.silverbullet.md) — busca, MCP e instalação.",
          "[Repositório no GitHub](https://github.com/silverbulletmd/silverbullet) — README, licença e versões.",
          "[Documentation: MCP](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Integrations/MCP.md)",
          "[Documentation: Search](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md)",
          "[Documentation: Troubleshooting](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Administration/Troubleshooting.md)",
          "[Desktop download](https://silverbullet.md/desktop/download)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Plugins de IA para Obsidian e Logseq](/pt/power-local-llm/obsidian-logseq-ai-plugins) — IA em ferramentas de notas e conhecimento.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/silverbullet-review-hero-ar.webp",
    "title": "مراجعة SilverBullet: قاعدة معرفة بصيغة Markdown ببحث دلالي محلي اختياري وخادم MCP",
    "seoTitle": "مراجعة SilverBullet: ملاحظات Markdown وبحث محلي وMCP",
    "intro": "SilverBullet قاعدة معرفة مبنية على مجلد من ملفات Markdown وقابلة للبرمجة بلغة Lua. تعمل كتطبيق سطح مكتب أو كخادم ذاتي الاستضافة. ليس فيها مساعد دردشة مدمج، لكنها تقدم بحثًا دلاليًا اختياريًا يعمل على جهازك أنت وخادم MCP لمساعدي الذكاء الاصطناعي الذين تربطهم. تغطي المراجعة الإصدارات والإعداد وميزات الذكاء الاصطناعي والخصوصية والحدود.",
    "metaDescription": "SilverBullet قاعدة معرفة Markdown كتطبيق سطح مكتب أو خادم ذاتي الاستضافة: خادم برخصة MIT وبحث دلالي محلي اختياري وخادم MCP لمساعدي الذكاء الاصطناعي.",
    "twitterDescription": "مراجعة SilverBullet: قاعدة معرفة Markdown بخادم MIT وتطبيق سطح مكتب مجاني للاستخدام الشخصي وبحث دلالي محلي اختياري وخادم MCP للمساعدين الذين تربطهم.",
    "audience": "الأفراد والفرق الذين يريدون ملفات Markdown تحت سيطرتهم ويحتاجون إلى معرفة ما هو مجاني وما يعمل محليًا وما الذي يكشفه اتصال MCP لمساعد ذكاء اصطناعي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "silverbullet review",
    "targetKeywords": [
      "مراجعة silverbullet",
      "silverbullet ملاحظات markdown",
      "silverbullet بحث دلالي محلي",
      "silverbullet خادم mcp",
      "silverbullet desktop pro السعر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**بحسب وثائقه يبحث SilverBullet في ملاحظات Markdown بالمعنى عبر نموذج يعمل على جهازك، ويتيح خادم MCP لمساعد تربطه العمل على الصفحات نفسها.** وهو قاعدة معرفة مبنية على مجلد ملفات، كتطبيق سطح مكتب أو خادم ذاتي الاستضافة. البحث الدلالي معطّل افتراضيًا ولا يوجد نموذج دردشة مدمج.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل SilverBullet الذكاء الاصطناعي على جهازي؟",
        "answer": "نعم فيما يخص البحث الدلالي الاختياري: بحسب الوثائق يعمل على خادمك، وفي Desktop على حاسوبك، بعد تنزيل نموذج تضمين بحجم نحو 220 MB. لا يوجد نموذج دردشة مدمج، والمساعد المربوط عبر MCP ومزوّده يتلقيان محتوى الصفحات التي يقرؤها.",
        "bullets": [
          "SilverBullet Server برخصة MIT؛ أما Desktop فبرنامج مملوك ومجاني للاستخدام الشخصي والتعليمي.",
          "تصف الوثائق MCP بأنه تجريبي وهو معطّل افتراضيًا.",
          "آخر إصدار على GitHub قُرئ: 3.0.1 المنشور في 26 نوفمبر 2026."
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
        "label": "الحصول على SilverBullet",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-silverbullet"
      },
      {
        "label": "ميزات الذكاء الاصطناعي",
        "anchor": "ai-and-limits"
      },
      {
        "label": "خطوات إعداد SilverBullet",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "SilverBullet قاعدة معرفة Markdown فوق مجلد ملفات، قابلة للبرمجة بلغة Lua، بخادم MIT وتطبيق سطح مكتب وبحث دلالي محلي اختياري وخادم MCP لمساعدي الذكاء الاصطناعي الذين تربطهم."
          },
          {
            "type": "plain-terms",
            "text": "ملاحظاتك ملفات Markdown عادية في مجلد. تفتحها في تطبيق سطح المكتب أو في المتصفح عبر خادم تشغّله بنفسك. وإذا شغّلت البحث الدلالي ساعدك نموذج صغير على جهازك في العثور على الصفحات ذات الصلة؛ أما خادم MCP فهو باب آخر لمساعدي الذكاء الاصطناعي الذين تختار ربطهم."
          }
        ],
        "items": [
          "الخادم: برخصة MIT ومجاني لأي عدد من المستخدمين؛ وDesktop: برنامج مملوك مجاني للاستخدام الشخصي والتعليمي، وPro للعمل بسعر 50 دولارًا للمستخدم سنويًا.",
          "الملاحظات ملفات Markdown في مجلد؛ ويعمل الخادم بواسطة Docker أو كملف تنفيذي واحد، ويُثبَّت Desktop على macOS وWindows وLinux.",
          "البحث الدلالي اختياري ومعطّل افتراضيًا، ويعمل محليًا بحسب الوثائق بنموذج تضمين محمَّل بحجم نحو 220 ميغابايت.",
          "خادم MCP: تجريبي ومعطَّل افتراضيًا، فأنت من يقرر هل يقرأ المساعد صفحاتك.",
          "آخر إصدار على GitHub قُرئ هو 3.0.1 المنشور في 26 نوفمبر 2026؛ وتذكر صفحة التنزيل Desktop 3.0.2."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum ‏SilverBullet اختبارًا عمليًا. تعتمد هذه المراجعة على الصفحات التي ينشرها المشروع."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على SilverBullet",
        "content": [
          "**ثبّت تطبيق سطح المكتب لنظام macOS أو Windows أو Linux، أو شغّل الخادم بواسطة Docker أو كملف تنفيذي واحد.** تذكر الوثائق صورة قرص لـ macOS ومثبّتًا لـ Windows وAppImage أو Flatpak لـ Linux، وصورة Docker أو ملفًا تنفيذيًا مستقلًا للخادم؛ وعلى الهاتف يُستخدم الخادم في المتصفح كتطبيق ويب."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[silverbullet.md](https://silverbullet.md)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://silverbullet.md/desktop/download)"
          },
          {
            "البند": "السعر والتراخيص",
            "الرابط": "[السعر والتراخيص](https://silverbullet.md/pricing)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://docs.silverbullet.md)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/silverbulletmd/silverbullet)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/silverbulletmd/silverbullet/releases)"
          }
        ],
        "note": "تدرج صفحة الأسعار Desktop Pro للعمل بسعر 50 دولارًا للمستخدم سنويًا؛ والأسعار بالدولار الأمريكي. وقد تختلف الأسعار في بلدك."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "SilverBullet"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "SilverBullet": "3.0.1 (إصدار GitHub)؛ وDesktop 3.0.2 بحسب صفحة التنزيل"
          },
          {
            "البند": "تاريخ النشر",
            "SilverBullet": "26 نوفمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "SilverBullet": "آخر commit في 1 يناير 2027"
          },
          {
            "البند": "الترخيص",
            "SilverBullet": "الخادم MIT؛ وDesktop برنامج مملوك"
          },
          {
            "البند": "المنصة",
            "SilverBullet": "macOS وWindows وLinux (Desktop)؛ وخادم ذاتي الاستضافة (Docker أو ملف تنفيذي)"
          },
          {
            "البند": "السعر",
            "SilverBullet": "الخادم مجاني؛ وDesktop مجاني للاستخدام الشخصي، وPro للعمل بسعر 50 دولارًا للمستخدم سنويًا"
          },
          {
            "البند": "المطوّر",
            "SilverBullet": "Zef Hemel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-silverbullet",
        "title": "ما الذي يفعله SilverBullet",
        "content": [
          "**يحفظ SilverBullet معرفتك في مجلد من ملفات Markdown.** يصف المشروع الروابط والروابط الخلفية والصفحات ذات الصلة ومخطط الكائنات، إضافة إلى Space Lua، وهي لهجة من Lua للاستعلامات والأوامر والعناصر داخل صفحاتك.",
          "الخادم واجهة خلفية بلغة Rust مع عميل متصفح ويمكن مشاركته مع فريق؛ ويحتفظ Desktop بالمساحة مجلدًا محليًا ويمكنه المزامنة مع أي خادم. بحسب الأسئلة الشائعة يُستخدم الخادم على الهاتف عبر المتصفح كتطبيق ويب.",
          "تذكر الوثائق خادم MCP مدمجًا بأدوات help وread وwrite وedit وsearch وlua وscreenshot، وبحثًا دلاليًا يجد الصفحات بالمعنى لا بالكلمات وحدها."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "ميزات الذكاء الاصطناعي والإصدارات والمتطلبات",
        "content": [
          "**ليس في SilverBullet نموذج دردشة مدمج؛ والأجزاء المتصلة بالذكاء الاصطناعي هي البحث الدلالي المحلي الاختياري وخادم MCP.** البحث الدلالي معطّل افتراضيًا وتصنّفه الوثائق تجريبيًا بيتا."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "البحث الدلالي",
            "ما يقوله المشروع": "اختياري ومحلي، يحمّل نحو 220 ميغابايت ويستخدم نحو 490 ميغابايت من الذاكرة"
          },
          {
            "البند": "خادم MCP",
            "ما يقوله المشروع": "تجريبي ومعطّل افتراضيًا، أدوات للقراءة والكتابة والتعديل والبحث"
          },
          {
            "البند": "إصدار Server",
            "ما يقوله المشروع": "MIT، مجاني لأي عدد من المستخدمين"
          },
          {
            "البند": "إصدار Desktop",
            "ما يقوله المشروع": "مجاني للاستخدام الشخصي والتعليمي؛ وPro بسعر 50 دولارًا للمستخدم سنويًا"
          },
          {
            "البند": "التثبيت",
            "ما يقوله المشروع": "مثبّت Desktop، أو Docker أو ملف تنفيذي للخادم"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد SilverBullet",
        "numberedItems": [
          "نزّل SilverBullet Desktop من صفحة التنزيل، أو شغّل الخادم عبر Docker أو الملف التنفيذي الواحد.",
          "في Desktop اختر «New space» من حزمة بدء، أو «Open space» لمجلد Markdown موجود.",
          "للبحث بالمعنى افتح Settings ثم Search وفعّل «Enable semantic search» (على الخادم إعداد للمدير).",
          "لربط مساعد فعّل MCP: في Desktop عبر Settings ثم Advanced ثم MCP، وفي الخادم عبر Settings ثم APIs في لوحة التحكم."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "يدعم Desktop بحسب صفحة التنزيل Windows 10 أو أحدث (64 بت) وUbuntu 22.04 أو أحدث على Intel أو ARM64 وmacOS على Apple silicon أو Intel.",
          "البحث الدلالي: تنزيل لمرة واحدة بحجم 220 MB ونحو 490 MB من الذاكرة. والمساحات التي تتجاوز 5,000 صفحة تتطلب تفعيلًا صريحًا."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "اضغط Ctrl-Shift-F (أو Cmd-Shift-F على macOS) واختر وضع Semantic للعثور على صفحات تقول المعنى نفسه بألفاظ أخرى.",
          "اربط Claude Code بمساحة على الخادم: `claude mcp add --transport http silverbullet https://notes.example.com/.mcp`.",
          "راجع «Related Pages» أسفل الصفحة لاقتراحات الربط بين الملاحظات."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "نتائج ناقصة بعد التشغيل مباشرة: فهرس البحث ما زال قيد البناء (الوثائق).",
          "إعادة ضبط عميل المتصفح بـ`?resetClient=1` قبل المزامنة: تضيع التعديلات غير المتزامنة.",
          "تعطّل صفحة بعد إضافة سكربت أو نمط: أعد التحميل بـ`?disableSpaceLua=1` لعزل السبب (صفحة حل المشكلات).",
          "ترك MCP في Desktop مفعّلًا: لا يتطلب تسجيل دخول، فيستطيع أي برنامج على الحاسوب استخدام مساحاتك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**تقول سياسة الخصوصية إن ملاحظاتك لا تغادر جهازك ما لم تُعدّ المزامنة، وإن المشروع لا يجمع سوى تحليلات دنيا وفحوص التحديث.** والاستثناء الذي ينبغي تذكّره هو خادم MCP، لأنه يمرّر محتوى الصفحات إلى مساعد تربطه."
        ],
        "items": [
          "تقول سياسة الخصوصية إن SilverBullet يخزّن محتواك ملفاتٍ على نظام ملفاتك وإن صانعه لا يملك وصولًا إلى ملاحظاتك؛ ومع المزامنة تنتقل الملاحظات إلى الخادم الذي تضبطه.",
          "يسأل الخادم مرة في اليوم خادم التحديثات عن وجود إصدار أحدث ويرسل إصداره ونظام التشغيل ومعمارية المعالج وما إذا كان يعمل بـ Docker أو كملف تنفيذي؛ وبحسب السياسة يمكن إيقاف ذلك بـ SB_UPDATE_CHECK=0.",
          "يُفحص ترخيص Pro دوريًا فيُرسل مفتاح الترخيص ومعرّف التثبيت واسم الحاسوب وإصدار التطبيق؛ وتذكر السياسة أيضًا تحليلات الموقع وCloudflare وPaddle جهتي معالجة.",
          "تقول الوثائق إن محتوى الصفحات المقروء عبر MCP يصل إلى المساعد ومزوّده، وإن صفحات المساحات المشتركة قد تحوي نصًا يهدف إلى توجيه المساعد، وإن MCP في Desktop بلا تسجيل دخول ما دام مفعّلًا.",
          "تخضع الشروط لقوانين بولندا وتشمل Desktop."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SilverBullet مقابل البدائل",
        "content": [
          "توجد في الدليل أيضًا أدوات الملاحظات والمعرفة التالية."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "SilverBullet",
            "اختَرها عندما": "تريد مجلد Markdown تحت سيطرتك مع برمجة وبحث دلالي محلي اختياري وخادم MCP",
            "السعر": "الخادم مجاني، MIT؛ وDesktop مجاني للاستخدام الشخصي، وPro بسعر 50 دولارًا سنويًا"
          },
          {
            "الأداة": "[Trilium Notes](/ar/power-local-llm/trilium-notes-review)",
            "اختَرها عندما": "تريد أداة ملاحظات هرمية بخادم مجاني قابل للاستضافة الذاتية وذكاء اصطناعي اختياري",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[SiYuan](/ar/power-local-llm/siyuan-review)",
            "اختَرها عندما": "تريد أداة ملاحظات قائمة على الكتل بميزات وكيل ذكاء اصطناعي ومزامنة مدفوعة",
            "السعر": "فريميوم؛ AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SilverBullet مجاني؟",
            "a": "الخادم مجاني برخصة MIT. وDesktop مجاني للاستخدام الشخصي والتعليمي، ويحتاج الاستخدام في العمل إلى ترخيص Pro بسعر 50 دولارًا للمستخدم سنويًا بحسب صفحة الأسعار. الأسعار بالدولار الأمريكي. وقد تختلف الأسعار في بلدك."
          },
          {
            "q": "هل في SilverBullet مساعد ذكاء اصطناعي مدمج؟",
            "a": "لا يوصف نموذج دردشة مدمج. تذكر الوثائق بحثًا دلاليًا اختياريًا يعمل محليًا وخادم MCP يتيح للمساعدين الذين تربطهم قراءة صفحاتك وتعديلها."
          },
          {
            "q": "هل البحث الدلالي محلي؟",
            "a": "نعم بحسب الوثائق: هو معطّل افتراضيًا، ويعمل على خادمك أو حاسوبك، ويحمّل نموذج تضمين واحدًا بحجم نحو 220 ميغابايت."
          },
          {
            "q": "كيف أثبّت SilverBullet؟",
            "a": "ثبّت تطبيق سطح المكتب على macOS أو Windows أو Linux، أو شغّل الخادم بواسطة Docker أو كملف تنفيذي واحد وافتحه في المتصفح."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب SilverBullet الأفراد والفرق الذين يريدون ملفات Markdown عادية وبرمجة بلغة Lua وخيار بحث دلالي محلي، ويعدّون MCP قرارًا مقصودًا بالسماح لمساعد بقراءة صفحاتهم.",
          "التحفظات: Desktop برنامج مملوك ويحتاج الاستخدام في العمل إلى ترخيص Pro، ولا يوجد نموذج دردشة مدمج، وMCP تجريبي ويكشف محتوى الصفحات للمساعد الذي تربطه، ولم يُجرَّب عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع المشروع](https://silverbullet.md) — الميزات والتموضع.",
          "[صفحة الأسعار](https://silverbullet.md/pricing) — الإصدارات والأسعار.",
          "[الأسئلة الشائعة](https://silverbullet.md/faq) — نطاق المصدر المفتوح والوصول من الهاتف.",
          "[سياسة الخصوصية](https://silverbullet.md/privacy) — فحوص التحديث والترخيص.",
          "[الشروط](https://silverbullet.md/terms) — القانون المطبق.",
          "[الوثائق](https://docs.silverbullet.md) — البحث وMCP والتثبيت.",
          "[مستودع GitHub](https://github.com/silverbulletmd/silverbullet) — README والرخصة والإصدارات.",
          "[Documentation: MCP](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Integrations/MCP.md)",
          "[Documentation: Search](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md)",
          "[Documentation: Troubleshooting](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Administration/Troubleshooting.md)",
          "[Desktop download](https://silverbullet.md/desktop/download)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[إضافات الذكاء الاصطناعي لـ Obsidian وLogseq](/ar/power-local-llm/obsidian-logseq-ai-plugins) — الذكاء الاصطناعي في أدوات الملاحظات والمعرفة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/silverbullet-review-hero-ko.webp",
    "title": "SilverBullet 리뷰: 선택형 로컬 시맨틱 검색과 MCP 서버를 갖춘 Markdown 지식 베이스",
    "seoTitle": "SilverBullet 리뷰: Markdown, 로컬 검색, MCP",
    "intro": "SilverBullet은 Markdown 파일 폴더를 바탕으로 하며 Lua로 스크립트할 수 있는 지식 베이스입니다. 데스크톱 앱으로도, 자체 호스팅 서버로도 실행됩니다. 내장 채팅 어시스턴트는 없지만, 내 컴퓨터에서 실행되는 선택형 시맨틱 검색과 연결한 AI 어시스턴트를 위한 MCP 서버를 제공합니다. 이 리뷰는 에디션, 설치, AI 관련 기능, 개인정보, 한계를 다룹니다.",
    "metaDescription": "SilverBullet은 데스크톱 앱이나 자체 서버로 쓰는 Markdown 지식 베이스입니다. MIT 서버, 선택형 로컬 검색, AI용 MCP 서버.",
    "twitterDescription": "SilverBullet 리뷰: MIT 서버, 개인용 무료 데스크톱 앱, 선택형 로컬 시맨틱 검색, 연결한 어시스턴트를 위한 MCP 서버를 갖춘 Markdown 지식 베이스.",
    "audience": "직접 관리하는 Markdown 파일을 원하는 개인과 팀으로, 무엇이 무료인지, 무엇이 로컬에서 실행되는지, MCP 연결이 AI 어시스턴트에 무엇을 노출하는지 알고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "silverbullet review",
    "targetKeywords": [
      "silverbullet 리뷰",
      "silverbullet markdown 노트",
      "silverbullet 로컬 시맨틱 검색",
      "silverbullet mcp 서버",
      "silverbullet desktop pro 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**문서에 따르면 SilverBullet은 내 컴퓨터에서 실행되는 모델로 Markdown 노트를 의미 기반 검색할 수 있고, MCP 서버를 통해 연결한 어시스턴트가 같은 페이지를 다룰 수 있습니다.** 파일 폴더를 바탕으로 한 지식 베이스로, 데스크톱 앱이나 자체 호스팅 서버로 씁니다. 의미 검색은 기본적으로 꺼져 있고 내장 채팅 모델은 없습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "SilverBullet은 내 컴퓨터에서 AI를 실행합니까?",
        "answer": "선택형 의미 검색은 그렇습니다. 문서에 따르면 약 220MB의 임베딩 모델을 내려받은 뒤 서버에서, Desktop은 내 컴퓨터에서 실행됩니다. 내장 채팅 모델은 없으며, MCP로 연결한 어시스턴트와 그 제공업체는 읽은 페이지 내용을 받습니다.",
        "bullets": [
          "SilverBullet Server는 MIT 라이선스이고, Desktop은 독점 소프트웨어이며 개인용과 교육용은 무료입니다.",
          "문서는 MCP를 실험적 기능으로 설명하며 기본값은 꺼짐입니다.",
          "확인한 GitHub 최신 릴리스: 2026년 11월 26일 공개된 3.0.1."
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
        "label": "SilverBullet 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-silverbullet"
      },
      {
        "label": "AI 관련 기능",
        "anchor": "ai-and-limits"
      },
      {
        "label": "SilverBullet 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "SilverBullet은 파일 폴더 위에서 동작하고 Lua로 스크립트할 수 있는 Markdown 지식 베이스로, MIT 서버, 데스크톱 앱, 선택형 로컬 시맨틱 검색, 연결한 AI 어시스턴트를 위한 MCP 서버를 갖췄습니다."
          },
          {
            "type": "plain-terms",
            "text": "노트는 폴더 안의 평범한 Markdown 파일입니다. 데스크톱 앱에서 열거나, 직접 운영하는 서버를 통해 브라우저에서 열 수 있습니다. 시맨틱 검색을 켜면 내 컴퓨터의 작은 모델이 관련 페이지를 찾는 것을 돕고, MCP 서버는 내가 연결하기로 한 AI 어시스턴트를 위한 별도의 통로입니다."
          }
        ],
        "items": [
          "서버는 MIT 라이선스로 사용자 수 제한 없이 무료이고, Desktop은 독점 소프트웨어로 개인용과 교육용은 무료, 업무용 Pro는 사용자당 연 50달러입니다.",
          "노트는 폴더 안의 Markdown 파일이며, 서버는 Docker 또는 단일 바이너리로 실행하고 Desktop은 macOS, Windows, Linux에 설치합니다.",
          "시맨틱 검색은 선택 사항이며 기본값은 꺼짐이고, 문서에 따르면 약 220 MB의 임베딩 모델을 내려받아 로컬에서 실행됩니다.",
          "MCP 서버: 실험 기능이며 기본적으로 꺼져 있어, 어시스턴트가 페이지를 읽게 할지 직접 정합니다.",
          "확인한 GitHub 최신 릴리스는 2026년 11월 26일 공개된 3.0.1이며, 다운로드 페이지에는 Desktop 3.0.2가 표시됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 SilverBullet를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트가 공개한 자료를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SilverBullet 받기",
        "content": [
          "**macOS, Windows, Linux용 데스크톱 앱을 설치하거나, 서버를 Docker 또는 단일 바이너리로 실행합니다.** 문서에는 macOS용 디스크 이미지, Windows용 설치 프로그램, Linux용 AppImage 또는 Flatpak, 서버용 Docker 이미지 또는 독립 실행 바이너리가 나와 있으며, 휴대폰에서는 서버를 브라우저의 웹 앱으로 씁니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[silverbullet.md](https://silverbullet.md)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://silverbullet.md/desktop/download)"
          },
          {
            "항목": "가격과 라이선스",
            "링크": "[가격과 라이선스](https://silverbullet.md/pricing)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docs.silverbullet.md)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/silverbulletmd/silverbullet)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/silverbulletmd/silverbullet/releases)"
          }
        ],
        "note": "가격 페이지는 업무용 Desktop Pro를 사용자당 연 50달러로 표시합니다. 가격은 USD 기준입니다. 한국에서의 가격은 다를 수 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "SilverBullet"
        ],
        "rows": [
          {
            "항목": "버전",
            "SilverBullet": "3.0.1(GitHub 릴리스), 다운로드 페이지에는 Desktop 3.0.2"
          },
          {
            "항목": "공개일",
            "SilverBullet": "2026년 11월 26일"
          },
          {
            "항목": "최근 업데이트",
            "SilverBullet": "마지막 커밋 2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            "SilverBullet": "서버는 MIT, Desktop은 독점"
          },
          {
            "항목": "플랫폼",
            "SilverBullet": "macOS, Windows, Linux(Desktop), 자체 호스팅 서버(Docker 또는 바이너리)"
          },
          {
            "항목": "가격",
            "SilverBullet": "서버는 무료, Desktop은 개인용 무료, 업무용 Pro는 사용자당 연 50달러"
          },
          {
            "항목": "개발자",
            "SilverBullet": "Zef Hemel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-silverbullet",
        "title": "SilverBullet가 하는 일",
        "content": [
          "**SilverBullet은 지식을 Markdown 파일 폴더에 보관합니다.** 프로젝트는 링크, 백링크, 관련 페이지, 객체 그래프와 함께, 페이지 안에서 쿼리, 명령, 위젯을 쓰는 Lua 방언인 Space Lua를 설명합니다.",
          "서버는 브라우저 클라이언트를 가진 Rust 백엔드로 팀과 공유할 수 있고, Desktop은 스페이스를 로컬 폴더로 두며 어떤 서버와도 동기화할 수 있습니다. FAQ에 따르면 휴대폰에서는 서버를 브라우저의 웹 앱으로 사용합니다.",
          "문서에는 help, read, write, edit, search, lua, screenshot 도구를 가진 내장 MCP 서버와, 단어뿐 아니라 의미로 페이지를 찾는 시맨틱 검색이 나와 있습니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 관련 기능, 에디션, 요구 사항",
        "content": [
          "**SilverBullet에는 내장 채팅 모델이 없으며, AI 관련 부분은 선택형 로컬 시맨틱 검색과 MCP 서버입니다.** 시맨틱 검색은 기본값이 꺼짐이고 문서는 이를 베타로 표시합니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "시맨틱 검색",
            "프로젝트의 설명": "선택 사항, 로컬, 약 220 MB 다운로드, 메모리 약 490 MB 사용"
          },
          {
            "항목": "MCP 서버",
            "프로젝트의 설명": "실험적, 기본값 꺼짐, 읽기·쓰기·편집·검색 도구"
          },
          {
            "항목": "Server 에디션",
            "프로젝트의 설명": "MIT, 사용자 수 제한 없이 무료"
          },
          {
            "항목": "Desktop 에디션",
            "프로젝트의 설명": "개인용과 교육용은 무료, Pro는 사용자당 연 50달러"
          },
          {
            "항목": "설치",
            "프로젝트의 설명": "Desktop 설치 프로그램, 또는 서버용 Docker나 바이너리"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "SilverBullet 설정 방법",
        "numberedItems": [
          "다운로드 페이지에서 SilverBullet Desktop을 받거나 Docker 또는 단일 바이너리로 서버를 실행합니다.",
          "Desktop에서 스타터 키트로 “New space”를 만들거나 “Open space”로 기존 Markdown 폴더를 엽니다.",
          "의미 검색을 쓰려면 Settings, Search에서 “Enable semantic search”를 선택합니다(서버에서는 관리자 설정).",
          "어시스턴트를 연결하려면 MCP를 켭니다. Desktop은 Settings, Advanced, MCP, 서버는 대시보드의 Settings, APIs입니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "다운로드 페이지에 따르면 Desktop은 64비트 Windows 10 이상, Intel 또는 ARM64의 Ubuntu 22.04 이상, Apple silicon 또는 Intel macOS를 지원합니다.",
          "의미 검색은 한 번 220MB를 내려받고 메모리를 약 490MB 사용합니다. 5,000페이지를 넘으면 직접 켜야 합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "Ctrl-Shift-F(macOS는 Cmd-Shift-F)를 눌러 Semantic 모드를 고르면 다른 표현으로 같은 내용을 쓴 페이지를 찾습니다.",
          "`claude mcp add --transport http silverbullet https://notes.example.com/.mcp`로 Claude Code를 서버 스페이스에 연결합니다.",
          "페이지 아래 “Related Pages”에서 노트 간 연결 제안을 확인합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "시작 직후 결과가 불완전함: 검색 색인을 만드는 중입니다(문서).",
          "동기화 전에 `?resetClient=1`로 브라우저 클라이언트를 초기화하면 동기화되지 않은 편집이 사라집니다.",
          "스크립트나 스타일 추가 후 페이지가 깨짐: `?disableSpaceLua=1`로 다시 불러와 원인을 좁힙니다(문제 해결 문서).",
          "Desktop MCP를 켜 둔 채 두기: 로그인이 없어 컴퓨터의 어떤 프로그램이든 스페이스를 사용할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침은 동기화를 설정하지 않는 한 노트가 내 컴퓨터를 떠나지 않으며, 프로젝트는 최소한의 분석 데이터와 업데이트 확인만 수집한다고 설명합니다.** 염두에 둘 예외는 MCP 서버로, 연결한 어시스턴트에 페이지 내용을 전달하기 때문입니다."
        ],
        "items": [
          "개인정보 처리방침은 SilverBullet이 콘텐츠를 파일 시스템의 파일로 저장하며 제작자가 노트에 접근할 수 없다고 설명합니다. 동기화를 쓰면 노트는 내가 설정한 서버로 전송됩니다.",
          "서버는 하루에 한 번 업데이트 서버에 새 버전이 있는지 묻고 서버 버전, 운영 체제, CPU 아키텍처, Docker인지 바이너리인지를 보냅니다. 정책에 따르면 SB_UPDATE_CHECK=0으로 끌 수 있습니다.",
          "Pro 라이선스는 주기적으로 확인되며 라이선스 키, 설치 ID, 컴퓨터 이름, 앱 버전이 전송됩니다. 정책은 그 밖에 웹사이트 분석과 처리자로서의 Cloudflare, Paddle을 언급합니다.",
          "문서는 MCP를 통해 읽은 페이지 내용이 어시스턴트와 그 제공업체에 전달되고, 공유 스페이스의 페이지에는 어시스턴트를 유도하려는 텍스트가 있을 수 있으며, Desktop의 MCP는 켜져 있는 동안 로그인이 없다고 설명합니다.",
          "약관은 폴란드 법을 준거법으로 하며 Desktop에 적용됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SilverBullet와 대안 비교",
        "content": [
          "디렉터리에는 다음 노트·지식 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "SilverBullet",
            "이럴 때 선택": "스크립트, 선택형 로컬 시맨틱 검색, MCP 서버를 갖추고 직접 관리하는 Markdown 폴더가 필요할 때",
            "가격": "서버 무료(MIT), Desktop은 개인용 무료, Pro는 연 50달러"
          },
          {
            "도구": "[Trilium Notes](/ko/power-local-llm/trilium-notes-review)",
            "이럴 때 선택": "무료로 자체 호스팅할 수 있는 서버와 선택형 AI를 갖춘 계층형 노트 도구가 필요할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[SiYuan](/ko/power-local-llm/siyuan-review)",
            "이럴 때 선택": "AI 에이전트 기능과 유료 동기화 옵션을 갖춘 블록형 노트 도구가 필요할 때",
            "가격": "프리미엄, AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SilverBullet은 무료입니까?",
            "a": "서버는 MIT 라이선스로 무료입니다. Desktop은 개인용과 교육용은 무료이고, 가격 페이지에 따르면 업무용에는 사용자당 연 50달러의 Pro 라이선스가 필요합니다. 가격은 USD 기준입니다. 한국에서의 가격은 다를 수 있습니다."
          },
          {
            "q": "SilverBullet에 내장 AI 어시스턴트가 있습니까?",
            "a": "내장 채팅 모델은 설명되어 있지 않습니다. 문서에는 로컬에서 실행되는 선택형 시맨틱 검색과, 연결한 어시스턴트가 페이지를 읽고 편집할 수 있게 하는 MCP 서버가 나와 있습니다."
          },
          {
            "q": "시맨틱 검색은 로컬입니까?",
            "a": "문서에 따르면 그렇습니다. 기본값은 꺼짐이고, 서버나 컴퓨터에서 실행되며 약 220 MB의 임베딩 모델 하나를 내려받습니다."
          },
          {
            "q": "SilverBullet은 어떻게 설치합니까?",
            "a": "macOS, Windows, Linux에 데스크톱 앱을 설치하거나, 서버를 Docker 또는 단일 바이너리로 실행해 브라우저에서 엽니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "SilverBullet은 평범한 Markdown 파일, Lua 스크립트, 로컬 시맨틱 검색이라는 선택지를 원하고, MCP를 어시스턴트에 페이지를 읽게 하는 의도적 선택으로 보는 개인과 팀에 맞습니다.",
          "유의할 점: Desktop은 독점 소프트웨어이며 업무용에는 Pro 라이선스가 필요하고, 내장 채팅 모델이 없으며, MCP는 실험적이고 연결한 어시스턴트에 페이지 내용을 노출합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[프로젝트 웹사이트](https://silverbullet.md) — 기능과 포지셔닝.",
          "[가격 페이지](https://silverbullet.md/pricing) — 에디션과 가격.",
          "[FAQ](https://silverbullet.md/faq) — 오픈소스 범위와 모바일 사용.",
          "[개인정보 처리방침](https://silverbullet.md/privacy) — 업데이트 및 라이선스 확인.",
          "[약관](https://silverbullet.md/terms) — 준거법.",
          "[문서](https://docs.silverbullet.md) — 검색, MCP, 설치.",
          "[GitHub 저장소](https://github.com/silverbulletmd/silverbullet) — README, 라이선스, 릴리스.",
          "[Documentation: MCP](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Integrations/MCP.md)",
          "[Documentation: Search](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Features/Search.md)",
          "[Documentation: Troubleshooting](https://github.com/silverbulletmd/silverbullet/blob/main/docs/Administration/Troubleshooting.md)",
          "[Desktop download](https://silverbullet.md/desktop/download)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Obsidian·Logseq AI 플러그인](/ko/power-local-llm/obsidian-logseq-ai-plugins) — 노트·지식 도구에서의 AI.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
