// NoteDiscovery Review: free self-hosted markdown notes app with an MCP server and an Ollama stack
// Slug: notediscovery-review
// Facts read 2026-12-22/23 from notediscovery.com (home page and FAQ) and github.com/gamosoft/NoteDiscovery (README, OLLAMA-STACK.md, documentation/MCP.md and AUTHENTICATION.md, locales folder, GitHub API, releases, commits). Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest default-branch commit and release v0.37.0 on 2026-12-18). No HQ flag: individual maker, no imprint, privacy policy or terms page found.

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
    "heroImage": "/images/notediscovery-review-hero-en.webp",
    "title": "NoteDiscovery Review: Self-Hosted Markdown Notes with MCP and Ollama",
    "seoTitle": "NoteDiscovery Review: Self-Hosted Markdown Notes App",
    "intro": "NoteDiscovery is a free, MIT-licensed markdown notes app that you host yourself, with folders, tags, a graph view and kanban boards. It has no built-in AI model, but a built-in MCP server lets tools such as Claude Desktop or Cursor search and edit your notes, and an official Docker stack adds Ollama. This review covers installation, the AI options, security defaults and what to compare.",
    "metaDescription": "NoteDiscovery is a free, MIT-licensed, self-hosted markdown notes app with a built-in MCP server and an official Ollama stack. Setup, AI and security.",
    "twitterDescription": "NoteDiscovery review: free self-hosted markdown notes with graph view, kanban and an MCP server; local AI through an official Ollama stack. Sources checked, not hands-on tested.",
    "audience": "Self-hosters who want plain markdown notes on their own server, optionally with AI assistants or a local model, and who need to know the security defaults.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notediscovery review",
    "targetKeywords": [
      "notediscovery review",
      "notediscovery ollama",
      "notediscovery mcp",
      "self hosted markdown notes",
      "private notes app docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NoteDiscovery is a free, self-hosted markdown notes app whose built-in MCP server lets AI assistants search and edit your notes; it has no built-in model, and an official Docker stack adds Ollama for local AI.** Notes stay as plain files on your server. This review is based on the repository, the website and the documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does NoteDiscovery include AI?",
        "answer": "Not by itself. It has no built-in model; its MCP server lets external assistants such as Claude Desktop or Cursor use your notes, and an official compose file starts NoteDiscovery, Ollama and Open WebUI together. A cloud assistant connected through MCP sees the notes it reads.",
        "bullets": [
          "MIT licence; the website states there are no paid tiers, no accounts and no telemetry.",
          "One Docker command starts it on port 8000, with notes saved as files in a `data` folder.",
          "Password protection is off by default and the default password is `admin`; do not expose it to the internet as it is."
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
        "label": "Get NoteDiscovery",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-notediscovery"
      },
      {
        "label": "AI Options",
        "anchor": "local-setup"
      },
      {
        "label": "Privacy and Security",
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
            "text": "NoteDiscovery is a free, self-hosted markdown notes app with a built-in MCP server for AI assistants."
          },
          {
            "type": "plain-terms",
            "text": "You write notes as plain markdown files in folders through a web interface on your own server, and AI tools you connect can search and edit them."
          }
        ],
        "items": [
          "Tags, templates, favorites, an outline panel, full-text search, backlinks and a graph view of linked notes.",
          "Kanban boards from folders, Mermaid diagrams, LaTeX math and a drawing editor that saves PNG files beside your notes.",
          "Built-in MCP server for Claude Desktop, Cursor and other clients, plus an official Ollama and Open WebUI stack.",
          "Version 0.37.0 was released on 18 December 2026.",
          "Fourteen interface locale files are bundled, including German, Spanish, French, Japanese, Chinese and Arabic; there is no Korean or Portuguese file."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get NoteDiscovery",
        "content": [
          "**Run one Docker command, then open `http://localhost:8000`:** `docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest`"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[notediscovery.com](https://www.notediscovery.com)"
          },
          {
            "Item": "Source code",
            "Link": "[NoteDiscovery on GitHub](https://github.com/gamosoft/NoteDiscovery)"
          },
          {
            "Item": "Live demo",
            "Link": "[Public demo](https://gamosoft-notediscovery-demo.hf.space)"
          },
          {
            "Item": "Ollama stack guide",
            "Link": "[OLLAMA-STACK.md](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md)"
          },
          {
            "Item": "MCP guide",
            "Link": "[MCP integration](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md)"
          },
          {
            "Item": "Hosted option",
            "Link": "[PikaPods](https://www.pikapods.com/pods?run=notediscovery)"
          }
        ],
        "note": "Docker is needed for the one-command route. Alternatives are the provided Docker Compose file or `pip install -r requirements.txt` and `python run.py` with Python 3.8 or newer. The demo resets daily and is for demonstration only. PikaPods is a third-party hosting service."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "NoteDiscovery"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "NoteDiscovery": "0.37.0"
          },
          {
            "Attribute": "Last updated",
            "NoteDiscovery": "18 December 2026"
          },
          {
            "Attribute": "Licence",
            "NoteDiscovery": "MIT"
          },
          {
            "Attribute": "Platform",
            "NoteDiscovery": "Self-hosted: Docker, or Python 3.8 and newer"
          },
          {
            "Attribute": "Built-in model",
            "NoteDiscovery": "None"
          },
          {
            "Attribute": "AI options",
            "NoteDiscovery": "Built-in MCP server; official Ollama and Open WebUI stack"
          },
          {
            "Attribute": "Price",
            "NoteDiscovery": "Free"
          },
          {
            "Attribute": "Maintainer",
            "NoteDiscovery": "Individual developer (GitHub user gamosoft)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notediscovery",
        "title": "What NoteDiscovery Does",
        "content": [
          "**NoteDiscovery keeps your notes as plain markdown files in folders on your server and gives you a web interface to write, organize and find them.**",
          "Notes can carry tags in YAML frontmatter, start from templates with placeholders and be starred as favorites. An outline panel jumps between headings, and the graph view and backlinks show how notes link to each other.",
          "Any folder can open as a kanban board, with the folders inside it as columns and the notes as cards. Mermaid diagrams, LaTeX math, code highlighting and a drawing editor are built in, and notes can be exported as HTML.",
          "A plugin system, themes, a REST API and optional password protection round it out, and the app serves its browser libraries locally."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI Options: MCP and the Ollama Stack",
        "content": [
          "**NoteDiscovery does not run a model itself; AI comes through its MCP server or the optional Ollama stack.**"
        ],
        "columns": [
          "Option",
          "What it does",
          "Where the model runs"
        ],
        "rows": [
          {
            "Option": "MCP server",
            "What it does": "Lets an assistant search, read, create, append to and organize notes, use templates and explore the graph and backlinks; runs from the Docker image or Python, or as a URL at `/mcp` when `MCP_ENABLED=true`",
            "Where the model runs": "In the assistant you connect, such as Claude Desktop or Cursor"
          },
          {
            "Option": "Ollama stack",
            "What it does": "A compose file starts NoteDiscovery, Ollama and Open WebUI; the default model is `qwen2.5:1.5b` (about 1 GB), with about 5 GB of disk and 2 GB of RAM listed",
            "Where the model runs": "On your machine, through Ollama"
          },
          {
            "Option": "Cursor with a local model",
            "What it does": "The guide adds Ollama’s OpenAI-compatible address as a custom chat model in Cursor; Cursor Tab and background jobs still use Cursor’s cloud models",
            "Where the model runs": "Chat on your machine, other features in Cursor’s cloud"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Security",
        "content": [
          "**Notes stay on your server as plain files, but a cloud assistant connected through MCP sees whatever it reads.** PromptQuorum did not capture the traffic or audit the code."
        ],
        "items": [
          "The website states that there are no paid tiers, no accounts and no telemetry.",
          "The README says the app and its shared links serve every browser library locally, so they work on air-gapped networks.",
          "Password protection is disabled by default and the default password is `admin`; the README says to enable authentication and change it before exposing the app to a network.",
          "By default the app listens on all network interfaces at port 8000, and the README says not to expose it directly to the internet; use a reverse proxy with HTTPS, a local network or a VPN.",
          "Authentication is a single password, which the guide describes as suited to single-user or small-team use.",
          "A local model in Ollama keeps prompts on your machine; a cloud assistant connected through MCP receives the notes it searches or reads.",
          "On PikaPods, a third-party host, the instance runs on that provider’s servers, and the public demo is for demonstration only.",
          "Check your rights before storing other people’s personal data in notes you share."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NoteDiscovery vs. Alternatives",
        "content": [
          "These are other notes and wiki tools you can run yourself."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "NoteDiscovery",
            "Pick it when": "You want a light, self-hosted markdown notes app with an MCP server and an official Ollama stack",
            "Price": "Free"
          },
          {
            "Tool": "[Logseq](/power-local-llm/logseq-review)",
            "Pick it when": "You want a local-first outliner on the desktop",
            "Price": "Free for personal use; paid Sync"
          },
          {
            "Tool": "[Blinko](/power-local-llm/blinko-review)",
            "Pick it when": "You want a self-hosted card-style notes app with built-in AI features",
            "Price": "Free, self-hosted"
          },
          {
            "Tool": "[Trilium Notes](/power-local-llm/trilium-notes-review)",
            "Pick it when": "You want a self-hosted hierarchical notes app with deep structure",
            "Price": "Free"
          },
          {
            "Tool": "[Docmost](/power-local-llm/docmost-review)",
            "Pick it when": "You want a team wiki with real-time editing",
            "Price": "Open-source edition free; paid tiers"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is NoteDiscovery free?",
            "a": "Yes. It is MIT-licensed and the website states there are no paid tiers and no accounts. Third-party hosting such as PikaPods is a separate service."
          },
          {
            "q": "Which languages does the interface support?",
            "a": "The bundled locale files cover Arabic, German, English, Spanish, French, Hungarian, Italian, Japanese, Polish, Russian, Slovenian, Swedish and Chinese. There is no Korean or Portuguese file; you can add your own translation."
          },
          {
            "q": "How do I connect Claude or Cursor?",
            "a": "Add the NoteDiscovery MCP server to the client’s MCP configuration, either through the Docker image or Python, or point a client at `/mcp` after setting `MCP_ENABLED=true`."
          },
          {
            "q": "Can I use only local models?",
            "a": "Yes. The official stack runs Ollama and Open WebUI beside NoteDiscovery, and the guide describes using the local model for chat. NoteDiscovery itself contains no model."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "NoteDiscovery suits self-hosters who want plain markdown notes with a graph, kanban boards and an MCP server, and who can run Docker and put it behind a reverse proxy.",
          "The reservations: it has no built-in AI, authentication is off by default with a default password, it is a one-developer project and the local AI stack is a separate set of services."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://www.notediscovery.com) — features and FAQ.",
          "[GitHub](https://github.com/gamosoft/NoteDiscovery) — README, licence and quick start.",
          "[Ollama stack](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md) — the local AI compose stack.",
          "[MCP guide](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md) — the built-in MCP server.",
          "[Authentication guide](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/AUTHENTICATION.md) — password protection and the default password.",
          "[Releases](https://github.com/gamosoft/NoteDiscovery/releases) — version 0.37.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Logseq Review](/power-local-llm/logseq-review) — a local-first outliner.",
          "[Docmost Review](/power-local-llm/docmost-review) — a self-hosted team wiki.",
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
    "heroImage": "/images/notediscovery-review-hero-de.webp",
    "title": "NoteDiscovery Test: Selbst gehostete Markdown-Notizen mit MCP und Ollama",
    "seoTitle": "NoteDiscovery Test: Markdown-Notizen selbst hosten",
    "intro": "NoteDiscovery ist eine kostenlose Markdown-Notiz-App unter MIT-Lizenz, die Sie selbst hosten, mit Ordnern, Tags, Graphansicht und Kanban-Boards. Sie hat kein eingebautes KI-Modell, doch ein integrierter MCP-Server lässt Werkzeuge wie Claude Desktop oder Cursor Ihre Notizen durchsuchen und bearbeiten, und ein offizieller Docker-Stack ergänzt Ollama. Dieser Test zeigt Installation, KI-Optionen, Sicherheitsvorgaben und Alternativen.",
    "metaDescription": "NoteDiscovery ist eine kostenlose, selbst gehostete Markdown-Notiz-App (MIT) mit MCP-Server und offiziellem Ollama-Stack. Einrichtung, KI und Sicherheit.",
    "twitterDescription": "NoteDiscovery im Test: kostenlose selbst gehostete Markdown-Notizen mit Graph, Kanban und MCP-Server; lokale KI über einen offiziellen Ollama-Stack. Quellen geprüft, nicht selbst getestet.",
    "audience": "Selbsthoster, die schlichte Markdown-Notizen auf dem eigenen Server wollen, optional mit KI-Assistenten oder lokalem Modell, und die Sicherheitsvorgaben kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notediscovery review",
    "targetKeywords": [
      "notediscovery test",
      "notediscovery ollama",
      "notediscovery mcp",
      "markdown notizen selbst hosten",
      "private notiz app docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NoteDiscovery ist eine kostenlose, selbst gehostete Markdown-Notiz-App, deren integrierter MCP-Server KI-Assistenten das Durchsuchen und Bearbeiten Ihrer Notizen erlaubt; sie hat kein eingebautes Modell, und ein offizieller Docker-Stack ergänzt Ollama für lokale KI.** Notizen bleiben als einfache Dateien auf Ihrem Server. Dieser Test stützt sich auf Repository, Website und Dokumentation, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Enthält NoteDiscovery KI?",
        "answer": "Nicht von sich aus. Es hat kein eingebautes Modell; der MCP-Server lässt externe Assistenten wie Claude Desktop oder Cursor Ihre Notizen nutzen, und eine offizielle Compose-Datei startet NoteDiscovery, Ollama und Open WebUI zusammen. Ein über MCP verbundener Cloud-Assistent sieht die Notizen, die er liest.",
        "bullets": [
          "MIT-Lizenz; laut Website gibt es keine Bezahlstufen, keine Konten und keine Telemetrie.",
          "Ein Docker-Befehl startet die App auf Port 8000, Notizen liegen als Dateien im Ordner `data`.",
          "Der Passwortschutz ist standardmäßig aus und das Standardpasswort lautet `admin`; so nicht ins Internet stellen."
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
        "label": "NoteDiscovery holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-notediscovery"
      },
      {
        "label": "KI-Optionen",
        "anchor": "local-setup"
      },
      {
        "label": "Datenschutz und Sicherheit",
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
            "text": "NoteDiscovery ist eine kostenlose, selbst gehostete Markdown-Notiz-App mit integriertem MCP-Server für KI-Assistenten."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben Notizen als einfache Markdown-Dateien in Ordnern über eine Weboberfläche auf Ihrem eigenen Server, und verbundene KI-Werkzeuge können sie durchsuchen und bearbeiten."
          }
        ],
        "items": [
          "Tags, Vorlagen, Favoriten, Gliederungsleiste, Volltextsuche, Backlinks und eine Graphansicht verlinkter Notizen.",
          "Kanban-Boards aus Ordnern, Mermaid-Diagramme, LaTeX-Formeln und ein Zeichen-Editor, der PNG-Dateien neben Ihren Notizen speichert.",
          "Integrierter MCP-Server für Claude Desktop, Cursor und andere Clients sowie ein offizieller Stack mit Ollama und Open WebUI.",
          "Version 0.37.0 erschien am 18. Dezember 2026.",
          "Vierzehn Sprachdateien für die Oberfläche sind enthalten, darunter Deutsch, Spanisch, Französisch, Japanisch, Chinesisch und Arabisch; Koreanisch und Portugiesisch fehlen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "NoteDiscovery holen",
        "content": [
          "**Führen Sie einen Docker-Befehl aus und öffnen Sie dann `http://localhost:8000`:** `docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest`"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[notediscovery.com](https://www.notediscovery.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[NoteDiscovery auf GitHub](https://github.com/gamosoft/NoteDiscovery)"
          },
          {
            "Angebot": "Live-Demo",
            "Link": "[Öffentliche Demo](https://gamosoft-notediscovery-demo.hf.space)"
          },
          {
            "Angebot": "Anleitung Ollama-Stack",
            "Link": "[OLLAMA-STACK.md](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md)"
          },
          {
            "Angebot": "MCP-Anleitung",
            "Link": "[MCP-Integration](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md)"
          },
          {
            "Angebot": "Gehostete Option",
            "Link": "[PikaPods](https://www.pikapods.com/pods?run=notediscovery)"
          }
        ],
        "note": "Für den Ein-Befehl-Weg wird Docker gebraucht. Alternativen sind die mitgelieferte Docker-Compose-Datei oder `pip install -r requirements.txt` und `python run.py` mit Python 3.8 oder neuer. Die Demo wird täglich zurückgesetzt und dient nur zur Vorführung. PikaPods ist ein Hosting-Dienst eines Drittanbieters."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "NoteDiscovery"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "NoteDiscovery": "0.37.0"
          },
          {
            "Merkmal": "Letztes Update",
            "NoteDiscovery": "18. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "NoteDiscovery": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "NoteDiscovery": "Selbst gehostet: Docker oder Python ab 3.8"
          },
          {
            "Merkmal": "Eingebautes Modell",
            "NoteDiscovery": "Keines"
          },
          {
            "Merkmal": "KI-Optionen",
            "NoteDiscovery": "Integrierter MCP-Server; offizieller Stack mit Ollama und Open WebUI"
          },
          {
            "Merkmal": "Preis",
            "NoteDiscovery": "Kostenlos"
          },
          {
            "Merkmal": "Betreiber",
            "NoteDiscovery": "Einzelner Entwickler (GitHub-Nutzer gamosoft)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notediscovery",
        "title": "Was NoteDiscovery macht",
        "content": [
          "**NoteDiscovery speichert Ihre Notizen als einfache Markdown-Dateien in Ordnern auf Ihrem Server und bietet eine Weboberfläche zum Schreiben, Ordnen und Finden.**",
          "Notizen können Tags im YAML-Frontmatter tragen, aus Vorlagen mit Platzhaltern entstehen und als Favoriten markiert werden. Eine Gliederungsleiste springt zwischen Überschriften, und Graphansicht und Backlinks zeigen, wie Notizen verknüpft sind.",
          "Jeder Ordner lässt sich als Kanban-Board öffnen, mit den Unterordnern als Spalten und den Notizen als Karten. Mermaid-Diagramme, LaTeX-Formeln, Code-Hervorhebung und ein Zeichen-Editor sind eingebaut, und Notizen lassen sich als HTML exportieren.",
          "Ein Plugin-System, Themes, eine REST-API und optionaler Passwortschutz runden das ab, und die App liefert ihre Browser-Bibliotheken lokal aus."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "KI-Optionen: MCP und Ollama-Stack",
        "content": [
          "**NoteDiscovery führt selbst kein Modell aus; KI kommt über den MCP-Server oder den optionalen Ollama-Stack.**"
        ],
        "columns": [
          "Option",
          "Was sie tut",
          "Wo das Modell läuft"
        ],
        "rows": [
          {
            "Option": "MCP-Server",
            "Was sie tut": "Lässt einen Assistenten Notizen durchsuchen, lesen, anlegen, ergänzen und ordnen, Vorlagen nutzen sowie Graph und Backlinks erkunden; läuft aus dem Docker-Image oder mit Python, oder als URL unter `/mcp`, wenn `MCP_ENABLED=true` gesetzt ist",
            "Wo das Modell läuft": "Im angebundenen Assistenten, etwa Claude Desktop oder Cursor"
          },
          {
            "Option": "Ollama-Stack",
            "Was sie tut": "Eine Compose-Datei startet NoteDiscovery, Ollama und Open WebUI; das Standardmodell ist `qwen2.5:1.5b` (etwa 1 GB), genannt werden rund 5 GB Speicher und 2 GB RAM",
            "Wo das Modell läuft": "Auf Ihrem Rechner, über Ollama"
          },
          {
            "Option": "Cursor mit lokalem Modell",
            "Was sie tut": "Die Anleitung trägt die OpenAI-kompatible Adresse von Ollama als eigenes Chat-Modell in Cursor ein; Cursor Tab und Hintergrundaufgaben nutzen weiter die Cloud-Modelle von Cursor",
            "Wo das Modell läuft": "Chat auf Ihrem Rechner, andere Funktionen in der Cursor-Cloud"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Sicherheit",
        "content": [
          "**Notizen bleiben als einfache Dateien auf Ihrem Server, doch ein über MCP verbundener Cloud-Assistent sieht alles, was er liest.** PromptQuorum hat weder den Datenverkehr mitgeschnitten noch den Code geprüft."
        ],
        "items": [
          "Laut Website gibt es keine Bezahlstufen, keine Konten und keine Telemetrie.",
          "Die README sagt, die App und ihre geteilten Links liefern alle Browser-Bibliotheken lokal aus und funktionieren daher in abgeschotteten Netzen.",
          "Der Passwortschutz ist standardmäßig aus, und das Standardpasswort lautet `admin`; die README verlangt, die Anmeldung zu aktivieren und das Passwort zu ändern, bevor die App in einem Netzwerk erreichbar ist.",
          "Standardmäßig lauscht die App auf allen Netzwerkschnittstellen an Port 8000, und die README rät, sie nicht direkt ins Internet zu stellen; nutzen Sie einen Reverse-Proxy mit HTTPS, ein lokales Netz oder ein VPN.",
          "Die Anmeldung besteht aus einem einzelnen Passwort, das die Anleitung für Einzelnutzer oder kleine Teams als geeignet beschreibt.",
          "Ein lokales Modell in Ollama hält Eingaben auf Ihrem Rechner; ein über MCP verbundener Cloud-Assistent erhält die Notizen, die er durchsucht oder liest.",
          "Bei PikaPods, einem Drittanbieter, läuft die Instanz auf den Servern dieses Anbieters, und die öffentliche Demo dient nur der Vorführung.",
          "Prüfen Sie Ihre Berechtigung, bevor Sie personenbezogene Daten Dritter in geteilten Notizen speichern."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NoteDiscovery im Vergleich mit Alternativen",
        "content": [
          "Das sind weitere Notiz- und Wiki-Werkzeuge, die Sie selbst betreiben können."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "NoteDiscovery",
            "Sinnvoll, wenn": "Sie eine leichte, selbst gehostete Markdown-Notiz-App mit MCP-Server und offiziellem Ollama-Stack wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Logseq](/de/power-local-llm/logseq-review)",
            "Sinnvoll, wenn": "Sie einen Local-first-Outliner für den Desktop wollen",
            "Preis": "Kostenlos für den privaten Gebrauch; Sync kostenpflichtig"
          },
          {
            "Werkzeug": "[Blinko](/de/power-local-llm/blinko-review)",
            "Sinnvoll, wenn": "Sie eine selbst gehostete Karten-Notiz-App mit eingebauten KI-Funktionen wollen",
            "Preis": "Kostenlos, selbst gehostet"
          },
          {
            "Werkzeug": "[Trilium Notes](/de/power-local-llm/trilium-notes-review)",
            "Sinnvoll, wenn": "Sie eine selbst gehostete hierarchische Notiz-App mit tiefer Struktur wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Docmost](/de/power-local-llm/docmost-review)",
            "Sinnvoll, wenn": "Sie ein Team-Wiki mit Echtzeit-Bearbeitung wollen",
            "Preis": "Open-Source-Edition kostenlos; bezahlte Stufen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist NoteDiscovery kostenlos?",
            "a": "Ja. Es steht unter MIT-Lizenz, und laut Website gibt es keine Bezahlstufen und keine Konten. Hosting durch Dritte wie PikaPods ist ein eigener Dienst."
          },
          {
            "q": "Welche Sprachen unterstützt die Oberfläche?",
            "a": "Die mitgelieferten Sprachdateien umfassen Arabisch, Deutsch, Englisch, Spanisch, Französisch, Ungarisch, Italienisch, Japanisch, Polnisch, Russisch, Slowenisch, Schwedisch und Chinesisch. Eine koreanische oder portugiesische Datei gibt es nicht; eigene Übersetzungen lassen sich ergänzen."
          },
          {
            "q": "Wie verbinde ich Claude oder Cursor?",
            "a": "Tragen Sie den NoteDiscovery-MCP-Server in die MCP-Konfiguration des Clients ein, entweder über das Docker-Image oder Python, oder richten Sie einen Client nach `MCP_ENABLED=true` auf `/mcp`."
          },
          {
            "q": "Kann ich nur lokale Modelle nutzen?",
            "a": "Ja. Der offizielle Stack betreibt Ollama und Open WebUI neben NoteDiscovery, und die Anleitung beschreibt die Nutzung des lokalen Modells für den Chat. NoteDiscovery selbst enthält kein Modell."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "NoteDiscovery passt zu Selbsthostern, die schlichte Markdown-Notizen mit Graph, Kanban-Boards und MCP-Server wollen und Docker betreiben und hinter einen Reverse-Proxy stellen können.",
          "Die Vorbehalte: Es hat keine eingebaute KI, die Anmeldung ist standardmäßig aus und hat ein Standardpasswort, es ist ein Ein-Entwickler-Projekt, und der lokale KI-Stack ist eine eigene Gruppe von Diensten."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://www.notediscovery.com) — Funktionen und FAQ.",
          "[GitHub](https://github.com/gamosoft/NoteDiscovery) — README, Lizenz und Schnellstart.",
          "[Ollama-Stack](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md) — der Compose-Stack für lokale KI.",
          "[MCP-Anleitung](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md) — der integrierte MCP-Server.",
          "[Anleitung zur Anmeldung](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/AUTHENTICATION.md) — Passwortschutz und Standardpasswort.",
          "[Releases](https://github.com/gamosoft/NoteDiscovery/releases) — Version 0.37.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Logseq Test](/de/power-local-llm/logseq-review) — ein Local-first-Outliner.",
          "[Docmost Test](/de/power-local-llm/docmost-review) — ein selbst gehostetes Team-Wiki.",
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
    "heroImage": "/images/notediscovery-review-hero-es.webp",
    "title": "Reseña de NoteDiscovery: notas Markdown autoalojadas con MCP y Ollama",
    "seoTitle": "Reseña de NoteDiscovery: notas Markdown autoalojadas",
    "intro": "NoteDiscovery es una aplicación de notas Markdown gratuita, con licencia MIT, que alojas tú mismo, con carpetas, etiquetas, vista de grafo y tableros kanban. No incluye ningún modelo de IA, pero un servidor MCP integrado permite que herramientas como Claude Desktop o Cursor busquen y editen tus notas, y una pila oficial de Docker añade Ollama. Esta reseña cubre la instalación, las opciones de IA, la seguridad por defecto y las alternativas.",
    "metaDescription": "NoteDiscovery es una app de notas Markdown gratuita y autoalojada (MIT) con servidor MCP y pila oficial de Ollama. Instalación, opciones de IA y seguridad.",
    "twitterDescription": "Reseña de NoteDiscovery: notas Markdown gratuitas y autoalojadas con grafo, kanban y servidor MCP; IA local con una pila oficial de Ollama. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas que autoalojan y quieren notas Markdown sencillas en su propio servidor, con asistentes de IA o un modelo local si lo desean, y necesitan conocer la seguridad por defecto.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notediscovery review",
    "targetKeywords": [
      "reseña notediscovery",
      "notediscovery ollama",
      "notediscovery mcp",
      "notas markdown autoalojadas",
      "app de notas privada docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NoteDiscovery es una app de notas Markdown gratuita y autoalojada cuyo servidor MCP integrado permite que asistentes de IA busquen y editen tus notas; no incluye modelo propio, y una pila oficial de Docker añade Ollama para IA local.** Las notas siguen siendo archivos sencillos en tu servidor. Esta reseña se basa en el repositorio, el sitio web y la documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Incluye NoteDiscovery IA?",
        "answer": "Por sí sola no. No tiene modelo integrado; su servidor MCP permite que asistentes externos como Claude Desktop o Cursor usen tus notas, y un archivo compose oficial inicia NoteDiscovery, Ollama y Open WebUI juntos. Un asistente en la nube conectado por MCP ve las notas que lee.",
        "bullets": [
          "Licencia MIT; el sitio web indica que no hay niveles de pago, ni cuentas ni telemetría.",
          "Un comando de Docker la inicia en el puerto 8000, y las notas se guardan como archivos en la carpeta `data`.",
          "La protección con contraseña viene desactivada y la contraseña por defecto es `admin`; no la expongas a internet tal cual."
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
        "label": "Obtener NoteDiscovery",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-notediscovery"
      },
      {
        "label": "Opciones de IA",
        "anchor": "local-setup"
      },
      {
        "label": "Privacidad y seguridad",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "NoteDiscovery es una app de notas Markdown gratuita y autoalojada con un servidor MCP integrado para asistentes de IA."
          },
          {
            "type": "plain-terms",
            "text": "Escribes notas como archivos Markdown sencillos en carpetas, con una interfaz web en tu propio servidor, y las herramientas de IA que conectes pueden buscarlas y editarlas."
          }
        ],
        "items": [
          "Etiquetas, plantillas, favoritos, panel de esquema, búsqueda de texto completo, retroenlaces y una vista de grafo de las notas enlazadas.",
          "Tableros kanban a partir de carpetas, diagramas Mermaid, fórmulas LaTeX y un editor de dibujo que guarda archivos PNG junto a tus notas.",
          "Servidor MCP integrado para Claude Desktop, Cursor y otros clientes, además de una pila oficial con Ollama y Open WebUI.",
          "La versión 0.37.0 se publicó el 18 de diciembre de 2026.",
          "Incluye catorce archivos de idioma para la interfaz, entre ellos alemán, español, francés, japonés, chino y árabe; no hay archivo de coreano ni de portugués."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener NoteDiscovery",
        "content": [
          "**Ejecuta un comando de Docker y abre `http://localhost:8000`:** `docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest`"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[notediscovery.com](https://www.notediscovery.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[NoteDiscovery en GitHub](https://github.com/gamosoft/NoteDiscovery)"
          },
          {
            "Elemento": "Demo en vivo",
            "Enlace": "[Demo pública](https://gamosoft-notediscovery-demo.hf.space)"
          },
          {
            "Elemento": "Guía de la pila de Ollama",
            "Enlace": "[OLLAMA-STACK.md](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md)"
          },
          {
            "Elemento": "Guía de MCP",
            "Enlace": "[Integración MCP](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md)"
          },
          {
            "Elemento": "Opción alojada",
            "Enlace": "[PikaPods](https://www.pikapods.com/pods?run=notediscovery)"
          }
        ],
        "note": "Para la vía de un solo comando hace falta Docker. Las alternativas son el archivo Docker Compose incluido o `pip install -r requirements.txt` y `python run.py` con Python 3.8 o superior. La demo se reinicia a diario y es solo para demostración. PikaPods es un servicio de alojamiento de terceros."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "NoteDiscovery"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "NoteDiscovery": "0.37.0"
          },
          {
            "Atributo": "Última actualización",
            "NoteDiscovery": "18 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "NoteDiscovery": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "NoteDiscovery": "Autoalojada: Docker o Python 3.8 y superior"
          },
          {
            "Atributo": "Modelo integrado",
            "NoteDiscovery": "Ninguno"
          },
          {
            "Atributo": "Opciones de IA",
            "NoteDiscovery": "Servidor MCP integrado; pila oficial con Ollama y Open WebUI"
          },
          {
            "Atributo": "Precio",
            "NoteDiscovery": "Gratis"
          },
          {
            "Atributo": "Responsable",
            "NoteDiscovery": "Desarrollador individual (usuario de GitHub gamosoft)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notediscovery",
        "title": "Qué hace NoteDiscovery",
        "content": [
          "**NoteDiscovery guarda tus notas como archivos Markdown sencillos en carpetas de tu servidor y ofrece una interfaz web para escribirlas, organizarlas y encontrarlas.**",
          "Las notas pueden llevar etiquetas en el frontmatter YAML, partir de plantillas con marcadores y marcarse como favoritas. Un panel de esquema salta entre encabezados, y la vista de grafo y los retroenlaces muestran cómo se enlazan las notas.",
          "Cualquier carpeta puede abrirse como tablero kanban, con las subcarpetas como columnas y las notas como tarjetas. Incluye diagramas Mermaid, fórmulas LaTeX, resaltado de código y un editor de dibujo, y las notas se pueden exportar a HTML.",
          "Un sistema de plugins, temas, una API REST y protección opcional con contraseña lo completan, y la app sirve sus bibliotecas del navegador en local."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Opciones de IA: MCP y la pila de Ollama",
        "content": [
          "**NoteDiscovery no ejecuta ningún modelo por sí misma; la IA llega por su servidor MCP o por la pila opcional de Ollama.**"
        ],
        "columns": [
          "Opción",
          "Qué hace",
          "Dónde se ejecuta el modelo"
        ],
        "rows": [
          {
            "Opción": "Servidor MCP",
            "Qué hace": "Permite que un asistente busque, lea, cree, añada y organice notas, use plantillas y explore el grafo y los retroenlaces; se ejecuta desde la imagen de Docker o con Python, o como URL en `/mcp` si `MCP_ENABLED=true`",
            "Dónde se ejecuta el modelo": "En el asistente que conectes, como Claude Desktop o Cursor"
          },
          {
            "Opción": "Pila de Ollama",
            "Qué hace": "Un archivo compose inicia NoteDiscovery, Ollama y Open WebUI; el modelo por defecto es `qwen2.5:1.5b` (unos 1 GB), con unos 5 GB de disco y 2 GB de RAM indicados",
            "Dónde se ejecuta el modelo": "En tu equipo, mediante Ollama"
          },
          {
            "Opción": "Cursor con un modelo local",
            "Qué hace": "La guía añade la dirección compatible con OpenAI de Ollama como modelo de chat personalizado en Cursor; Cursor Tab y las tareas en segundo plano siguen usando los modelos en la nube de Cursor",
            "Dónde se ejecuta el modelo": "El chat en tu equipo, el resto de funciones en la nube de Cursor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y seguridad",
        "content": [
          "**Las notas se quedan en tu servidor como archivos sencillos, pero un asistente en la nube conectado por MCP ve todo lo que lee.** PromptQuorum no capturó el tráfico ni auditó el código."
        ],
        "items": [
          "El sitio web indica que no hay niveles de pago, ni cuentas ni telemetría.",
          "El README dice que la app y sus enlaces compartidos sirven en local todas las bibliotecas del navegador, por lo que funcionan en redes aisladas.",
          "La protección con contraseña está desactivada por defecto y la contraseña por defecto es `admin`; el README indica que se active la autenticación y se cambie antes de exponer la app a una red.",
          "Por defecto la app escucha en todas las interfaces de red en el puerto 8000, y el README dice que no se exponga directamente a internet; usa un proxy inverso con HTTPS, una red local o una VPN.",
          "La autenticación es una única contraseña, que la guía describe como adecuada para un usuario o equipos pequeños.",
          "Un modelo local en Ollama mantiene las consultas en tu equipo; un asistente en la nube conectado por MCP recibe las notas que busca o lee.",
          "En PikaPods, un proveedor de alojamiento externo, la instancia se ejecuta en los servidores de ese proveedor, y la demo pública es solo para demostración.",
          "Comprueba tus derechos antes de guardar datos personales de terceros en notas que compartas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NoteDiscovery frente a las alternativas",
        "content": [
          "Son otras herramientas de notas y wiki que puedes alojar tú mismo."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "NoteDiscovery",
            "Elígela si": "Quieres una app de notas Markdown ligera y autoalojada con servidor MCP y pila oficial de Ollama",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Logseq](/es/power-local-llm/logseq-review)",
            "Elígela si": "Quieres un organizador en esquema local-first para el escritorio",
            "Precio": "Gratis para uso personal; Sync de pago"
          },
          {
            "Herramienta": "[Blinko](/es/power-local-llm/blinko-review)",
            "Elígela si": "Quieres una app de notas en tarjetas autoalojada con funciones de IA integradas",
            "Precio": "Gratis, autoalojada"
          },
          {
            "Herramienta": "[Trilium Notes](/es/power-local-llm/trilium-notes-review)",
            "Elígela si": "Quieres una app de notas jerárquica autoalojada con estructura profunda",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Docmost](/es/power-local-llm/docmost-review)",
            "Elígela si": "Quieres un wiki de equipo con edición en tiempo real",
            "Precio": "Edición de código abierto gratuita; niveles de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis NoteDiscovery?",
            "a": "Sí. Tiene licencia MIT y el sitio web indica que no hay niveles de pago ni cuentas. El alojamiento de terceros, como PikaPods, es un servicio aparte."
          },
          {
            "q": "¿Qué idiomas admite la interfaz?",
            "a": "Los archivos de idioma incluidos cubren árabe, alemán, inglés, español, francés, húngaro, italiano, japonés, polaco, ruso, esloveno, sueco y chino. No hay archivo de coreano ni de portugués; puedes añadir tu propia traducción."
          },
          {
            "q": "¿Cómo conecto Claude o Cursor?",
            "a": "Añade el servidor MCP de NoteDiscovery a la configuración MCP del cliente, con la imagen de Docker o con Python, o apunta un cliente a `/mcp` tras definir `MCP_ENABLED=true`."
          },
          {
            "q": "¿Puedo usar solo modelos locales?",
            "a": "Sí. La pila oficial ejecuta Ollama y Open WebUI junto a NoteDiscovery, y la guía describe cómo usar el modelo local para el chat. NoteDiscovery en sí no contiene ningún modelo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "NoteDiscovery encaja con quienes autoalojan y quieren notas Markdown sencillas con grafo, tableros kanban y servidor MCP, y saben ejecutar Docker y ponerlo tras un proxy inverso.",
          "Las reservas: no tiene IA integrada, la autenticación viene desactivada y con contraseña por defecto, es un proyecto de un solo desarrollador y la pila de IA local es un conjunto aparte de servicios."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web](https://www.notediscovery.com) — funciones y preguntas frecuentes.",
          "[GitHub](https://github.com/gamosoft/NoteDiscovery) — README, licencia e inicio rápido.",
          "[Pila de Ollama](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md) — la pila compose de IA local.",
          "[Guía de MCP](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md) — el servidor MCP integrado.",
          "[Guía de autenticación](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/AUTHENTICATION.md) — protección con contraseña y contraseña por defecto.",
          "[Versiones](https://github.com/gamosoft/NoteDiscovery/releases) — versión 0.37.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Logseq](/es/power-local-llm/logseq-review) — un organizador en esquema local-first.",
          "[Reseña de Docmost](/es/power-local-llm/docmost-review) — un wiki de equipo autoalojado.",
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
    "heroImage": "/images/notediscovery-review-hero-fr.webp",
    "title": "Test de NoteDiscovery : notes Markdown auto-hébergées avec MCP et Ollama",
    "seoTitle": "Test de NoteDiscovery : notes Markdown auto-hébergées",
    "intro": "NoteDiscovery est une application de notes Markdown gratuite, sous licence MIT, que vous hébergez vous-même, avec dossiers, étiquettes, vue en graphe et tableaux kanban. Elle n’intègre aucun modèle d’IA, mais un serveur MCP intégré permet à des outils comme Claude Desktop ou Cursor de chercher et modifier vos notes, et une pile Docker officielle ajoute Ollama. Ce test couvre l’installation, les options d’IA, la sécurité par défaut et les alternatives.",
    "metaDescription": "NoteDiscovery est une appli de notes Markdown gratuite et auto-hébergée (MIT) avec serveur MCP et pile Ollama officielle. Installation, IA, sécurité.",
    "twitterDescription": "Test de NoteDiscovery : notes Markdown gratuites et auto-hébergées avec graphe, kanban et serveur MCP ; IA locale via une pile Ollama officielle. Sources vérifiées, sans test pratique.",
    "audience": "Personnes qui auto-hébergent et veulent des notes Markdown simples sur leur propre serveur, éventuellement avec des assistants IA ou un modèle local, et doivent connaître la sécurité par défaut.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notediscovery review",
    "targetKeywords": [
      "test notediscovery",
      "notediscovery ollama",
      "notediscovery mcp",
      "notes markdown auto-hébergées",
      "appli de notes privée docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NoteDiscovery est une appli de notes Markdown gratuite et auto-hébergée dont le serveur MCP intégré permet à des assistants IA de chercher et modifier vos notes ; elle n’a pas de modèle intégré, et une pile Docker officielle ajoute Ollama pour l’IA locale.** Les notes restent de simples fichiers sur votre serveur. Ce test s’appuie sur le dépôt, le site web et la documentation, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "NoteDiscovery inclut-il de l’IA ?",
        "answer": "Pas par elle-même. Elle n’a pas de modèle intégré ; son serveur MCP permet à des assistants externes comme Claude Desktop ou Cursor d’utiliser vos notes, et un fichier compose officiel lance NoteDiscovery, Ollama et Open WebUI ensemble. Un assistant cloud connecté par MCP voit les notes qu’il lit.",
        "bullets": [
          "Licence MIT ; le site indique qu’il n’y a ni offre payante, ni comptes, ni télémétrie.",
          "Une commande Docker la lance sur le port 8000, et les notes sont enregistrées comme fichiers dans le dossier `data`.",
          "La protection par mot de passe est désactivée par défaut et le mot de passe par défaut est `admin` ; ne l’exposez pas à Internet en l’état."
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
        "label": "Obtenir NoteDiscovery",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’elle fait",
        "anchor": "what-is-notediscovery"
      },
      {
        "label": "Options d’IA",
        "anchor": "local-setup"
      },
      {
        "label": "Confidentialité et sécurité",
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
            "text": "NoteDiscovery est une appli de notes Markdown gratuite et auto-hébergée, avec un serveur MCP intégré pour les assistants IA."
          },
          {
            "type": "plain-terms",
            "text": "Vous écrivez des notes comme de simples fichiers Markdown dans des dossiers, via une interface web sur votre propre serveur, et les outils d’IA que vous connectez peuvent les chercher et les modifier."
          }
        ],
        "items": [
          "Étiquettes, modèles, favoris, panneau de plan, recherche en texte intégral, rétroliens et vue en graphe des notes liées.",
          "Tableaux kanban à partir de dossiers, diagrammes Mermaid, formules LaTeX et éditeur de dessin qui enregistre des fichiers PNG à côté de vos notes.",
          "Serveur MCP intégré pour Claude Desktop, Cursor et d’autres clients, ainsi qu’une pile officielle avec Ollama et Open WebUI.",
          "La version 0.37.0 est sortie le 18 décembre 2026.",
          "Quatorze fichiers de langue pour l’interface sont fournis, dont l’allemand, l’espagnol, le français, le japonais, le chinois et l’arabe ; il n’y a pas de fichier coréen ni portugais."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir NoteDiscovery",
        "content": [
          "**Lancez une commande Docker, puis ouvrez `http://localhost:8000` :** `docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest`"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[notediscovery.com](https://www.notediscovery.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[NoteDiscovery sur GitHub](https://github.com/gamosoft/NoteDiscovery)"
          },
          {
            "Élément": "Démo en ligne",
            "Lien": "[Démo publique](https://gamosoft-notediscovery-demo.hf.space)"
          },
          {
            "Élément": "Guide de la pile Ollama",
            "Lien": "[OLLAMA-STACK.md](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md)"
          },
          {
            "Élément": "Guide MCP",
            "Lien": "[Intégration MCP](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md)"
          },
          {
            "Élément": "Option hébergée",
            "Lien": "[PikaPods](https://www.pikapods.com/pods?run=notediscovery)"
          }
        ],
        "note": "Docker est nécessaire pour la voie en une commande. Les autres voies sont le fichier Docker Compose fourni, ou `pip install -r requirements.txt` et `python run.py` avec Python 3.8 ou plus. La démo est réinitialisée chaque jour et ne sert qu’à la démonstration. PikaPods est un service d’hébergement tiers."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "NoteDiscovery"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "NoteDiscovery": "0.37.0"
          },
          {
            "Attribut": "Dernière mise à jour",
            "NoteDiscovery": "18 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "NoteDiscovery": "MIT"
          },
          {
            "Attribut": "Plateforme",
            "NoteDiscovery": "Auto-hébergée : Docker, ou Python 3.8 et plus"
          },
          {
            "Attribut": "Modèle intégré",
            "NoteDiscovery": "Aucun"
          },
          {
            "Attribut": "Options d’IA",
            "NoteDiscovery": "Serveur MCP intégré ; pile officielle avec Ollama et Open WebUI"
          },
          {
            "Attribut": "Prix",
            "NoteDiscovery": "Gratuit"
          },
          {
            "Attribut": "Éditeur",
            "NoteDiscovery": "Développeur individuel (utilisateur GitHub gamosoft)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notediscovery",
        "title": "Ce que fait NoteDiscovery",
        "content": [
          "**NoteDiscovery conserve vos notes sous forme de simples fichiers Markdown dans des dossiers de votre serveur et offre une interface web pour les écrire, les organiser et les retrouver.**",
          "Les notes peuvent porter des étiquettes dans le frontmatter YAML, partir de modèles avec des champs à remplir et être marquées comme favorites. Un panneau de plan saute d’un titre à l’autre, et la vue en graphe et les rétroliens montrent comment les notes sont liées.",
          "Tout dossier peut s’ouvrir comme tableau kanban, avec les sous-dossiers en colonnes et les notes en cartes. Diagrammes Mermaid, formules LaTeX, coloration du code et éditeur de dessin sont intégrés, et les notes s’exportent en HTML.",
          "Un système de plugins, des thèmes, une API REST et une protection par mot de passe facultative complètent l’ensemble, et l’appli sert ses bibliothèques de navigateur en local."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Options d’IA : MCP et pile Ollama",
        "content": [
          "**NoteDiscovery n’exécute aucun modèle elle-même ; l’IA passe par son serveur MCP ou par la pile Ollama facultative.**"
        ],
        "columns": [
          "Option",
          "Ce qu’elle fait",
          "Où tourne le modèle"
        ],
        "rows": [
          {
            "Option": "Serveur MCP",
            "Ce qu’elle fait": "Permet à un assistant de chercher, lire, créer, compléter et organiser des notes, d’utiliser des modèles et d’explorer le graphe et les rétroliens ; fonctionne depuis l’image Docker ou avec Python, ou comme URL sur `/mcp` quand `MCP_ENABLED=true`",
            "Où tourne le modèle": "Dans l’assistant que vous connectez, comme Claude Desktop ou Cursor"
          },
          {
            "Option": "Pile Ollama",
            "Ce qu’elle fait": "Un fichier compose lance NoteDiscovery, Ollama et Open WebUI ; le modèle par défaut est `qwen2.5:1.5b` (environ 1 Go), avec environ 5 Go de disque et 2 Go de RAM indiqués",
            "Où tourne le modèle": "Sur votre machine, via Ollama"
          },
          {
            "Option": "Cursor avec un modèle local",
            "Ce qu’elle fait": "Le guide ajoute l’adresse compatible OpenAI d’Ollama comme modèle de chat personnalisé dans Cursor ; Cursor Tab et les tâches en arrière-plan utilisent toujours les modèles cloud de Cursor",
            "Où tourne le modèle": "Le chat sur votre machine, les autres fonctions dans le cloud de Cursor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et sécurité",
        "content": [
          "**Les notes restent sur votre serveur sous forme de simples fichiers, mais un assistant cloud connecté par MCP voit tout ce qu’il lit.** PromptQuorum n’a ni capturé le trafic ni audité le code."
        ],
        "items": [
          "Le site indique qu’il n’y a ni offre payante, ni comptes, ni télémétrie.",
          "Le README indique que l’appli et ses liens partagés servent toutes les bibliothèques de navigateur en local, et fonctionnent donc sur des réseaux isolés.",
          "La protection par mot de passe est désactivée par défaut et le mot de passe par défaut est `admin` ; le README demande d’activer l’authentification et de le changer avant d’exposer l’appli à un réseau.",
          "Par défaut, l’appli écoute sur toutes les interfaces réseau au port 8000, et le README déconseille de l’exposer directement à Internet ; utilisez un proxy inverse avec HTTPS, un réseau local ou un VPN.",
          "L’authentification se limite à un seul mot de passe, que le guide décrit comme adapté à un utilisateur unique ou à de petites équipes.",
          "Un modèle local dans Ollama garde les requêtes sur votre machine ; un assistant cloud connecté par MCP reçoit les notes qu’il cherche ou lit.",
          "Chez PikaPods, un hébergeur tiers, l’instance tourne sur les serveurs de ce prestataire, et la démo publique ne sert qu’à la démonstration.",
          "Vérifiez vos droits avant d’enregistrer des données personnelles de tiers dans des notes que vous partagez."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NoteDiscovery face aux alternatives",
        "content": [
          "Voici d’autres outils de notes et de wiki que vous pouvez héberger vous-même."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "NoteDiscovery",
            "À choisir si": "Vous voulez une appli de notes Markdown légère et auto-hébergée avec serveur MCP et pile Ollama officielle",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Logseq](/fr/power-local-llm/logseq-review)",
            "À choisir si": "Vous voulez un éditeur en plan local-first pour le poste de travail",
            "Prix": "Gratuit à usage personnel ; Sync payant"
          },
          {
            "Outil": "[Blinko](/fr/power-local-llm/blinko-review)",
            "À choisir si": "Vous voulez une appli de notes en cartes auto-hébergée avec des fonctions d’IA intégrées",
            "Prix": "Gratuit, auto-hébergé"
          },
          {
            "Outil": "[Trilium Notes](/fr/power-local-llm/trilium-notes-review)",
            "À choisir si": "Vous voulez une appli de notes hiérarchique auto-hébergée à structure profonde",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Docmost](/fr/power-local-llm/docmost-review)",
            "À choisir si": "Vous voulez un wiki d’équipe avec édition en temps réel",
            "Prix": "Édition open source gratuite ; offres payantes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "NoteDiscovery est-elle gratuite ?",
            "a": "Oui. Elle est sous licence MIT et le site indique qu’il n’y a ni offre payante ni comptes. L’hébergement par un tiers comme PikaPods est un service à part."
          },
          {
            "q": "Quelles langues l’interface prend-elle en charge ?",
            "a": "Les fichiers de langue fournis couvrent l’arabe, l’allemand, l’anglais, l’espagnol, le français, le hongrois, l’italien, le japonais, le polonais, le russe, le slovène, le suédois et le chinois. Il n’y a pas de fichier coréen ni portugais ; vous pouvez ajouter votre propre traduction."
          },
          {
            "q": "Comment connecter Claude ou Cursor ?",
            "a": "Ajoutez le serveur MCP de NoteDiscovery à la configuration MCP du client, avec l’image Docker ou Python, ou pointez un client vers `/mcp` après avoir défini `MCP_ENABLED=true`."
          },
          {
            "q": "Puis-je n’utiliser que des modèles locaux ?",
            "a": "Oui. La pile officielle fait tourner Ollama et Open WebUI à côté de NoteDiscovery, et le guide décrit l’usage du modèle local pour le chat. NoteDiscovery elle-même ne contient aucun modèle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "NoteDiscovery convient aux personnes qui auto-hébergent et veulent des notes Markdown simples avec graphe, tableaux kanban et serveur MCP, et qui savent faire tourner Docker et le placer derrière un proxy inverse.",
          "Les réserves : pas d’IA intégrée, authentification désactivée par défaut avec un mot de passe par défaut, projet d’un seul développeur, et pile d’IA locale constituée de services distincts."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site web](https://www.notediscovery.com) — fonctions et FAQ.",
          "[GitHub](https://github.com/gamosoft/NoteDiscovery) — README, licence et démarrage rapide.",
          "[Pile Ollama](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md) — la pile compose d’IA locale.",
          "[Guide MCP](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md) — le serveur MCP intégré.",
          "[Guide d’authentification](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/AUTHENTICATION.md) — protection par mot de passe et mot de passe par défaut.",
          "[Versions](https://github.com/gamosoft/NoteDiscovery/releases) — version 0.37.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Logseq](/fr/power-local-llm/logseq-review) — un éditeur en plan local-first.",
          "[Test de Docmost](/fr/power-local-llm/docmost-review) — un wiki d’équipe auto-hébergé.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/notediscovery-review-hero-ja.webp",
    "title": "NoteDiscoveryレビュー：MCPサーバーとOllamaスタックを備えたセルフホストMarkdownノート",
    "seoTitle": "NoteDiscoveryレビュー：セルフホストMarkdownノートアプリ",
    "intro": "NoteDiscoveryは、自分でホストする無料のMITライセンスのMarkdownノートアプリで、フォルダ、タグ、グラフ表示、かんばんボードを備えます。AIモデルは内蔵していませんが、組み込みのMCPサーバーでClaude DesktopやCursorなどからノートを検索・編集でき、公式のDockerスタックでOllamaも加えられます。このレビューでは、導入方法、AIの選択肢、セキュリティの初期設定、比較対象を整理します。",
    "metaDescription": "NoteDiscoveryは無料でMITライセンスのセルフホスト型Markdownノートアプリ。MCPサーバーと公式Ollamaスタックを備えます。導入、AI、セキュリティを確認しました。",
    "twitterDescription": "NoteDiscoveryレビュー：グラフ表示・かんばん・MCPサーバー付きの無料セルフホストMarkdownノート。公式OllamaスタックでローカルAI。情報源は確認済み、実機検証は未実施です。",
    "audience": "自分のサーバーでシンプルなMarkdownノートを運用したく、必要ならAIアシスタントやローカルモデルも使いたい、セキュリティの初期設定を知りたいセルフホスト利用者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notediscovery review",
    "targetKeywords": [
      "notediscovery レビュー",
      "notediscovery ollama",
      "notediscovery mcp",
      "markdown ノート セルフホスト",
      "プライベート ノートアプリ docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NoteDiscoveryは無料のセルフホスト型Markdownノートアプリで、組み込みのMCPサーバーによりAIアシスタントがノートを検索・編集できます。モデルは内蔵せず、公式のDockerスタックでOllamaを加えてローカルAIも使えます。** ノートは自分のサーバー上の通常のファイルのままです。このレビューはリポジトリ、公式サイト、ドキュメントに基づき、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "NoteDiscoveryにはAIが含まれますか。",
        "answer": "それ自体には含まれません。モデルは内蔵しておらず、MCPサーバーによってClaude DesktopやCursorなどの外部アシスタントがノートを使えます。公式のcomposeファイルでNoteDiscovery、Ollama、Open WebUIをまとめて起動することもできます。MCPでつないだクラウドのアシスタントは、読み取ったノートの内容を見ます。",
        "bullets": [
          "MITライセンス。公式サイトには、有料プランもアカウントもテレメトリもないと書かれています。",
          "Dockerコマンド1つでポート8000に起動し、ノートは`data`フォルダにファイルとして保存されます。",
          "パスワード保護は初期状態で無効で、初期パスワードは`admin`です。そのままインターネットに公開しないでください。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "NoteDiscoveryの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-notediscovery"
      },
      {
        "label": "AIの選択肢",
        "anchor": "local-setup"
      },
      {
        "label": "プライバシーとセキュリティ",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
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
            "text": "NoteDiscoveryは、AIアシスタント向けのMCPサーバーを組み込んだ、無料のセルフホスト型Markdownノートアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "自分のサーバー上のWeb画面で、フォルダ内の通常のMarkdownファイルとしてノートを書き、接続したAIツールがそれを検索・編集できます。"
          }
        ],
        "items": [
          "タグ、テンプレート、お気に入り、アウトラインパネル、全文検索、バックリンク、リンクされたノートのグラフ表示。",
          "フォルダから作るかんばんボード、Mermaid図、LaTeX数式、ノートの横にPNGを保存する描画エディター。",
          "Claude DesktopやCursorなど向けの組み込みMCPサーバーと、OllamaとOpen WebUIを使う公式スタック。",
          "バージョン0.37.0は2026年12月18日に公開されました。",
          "画面用の言語ファイルが14個同梱され、ドイツ語、スペイン語、フランス語、日本語、中国語、アラビア語を含みます。韓国語とポルトガル語のファイルはありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "NoteDiscoveryの入手",
        "content": [
          "**Dockerコマンドを1つ実行し、`http://localhost:8000`を開きます。** `docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest`"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[notediscovery.com](https://www.notediscovery.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのNoteDiscovery](https://github.com/gamosoft/NoteDiscovery)"
          },
          {
            "項目": "ライブデモ",
            "リンク": "[公開デモ](https://gamosoft-notediscovery-demo.hf.space)"
          },
          {
            "項目": "Ollamaスタックのガイド",
            "リンク": "[OLLAMA-STACK.md](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md)"
          },
          {
            "項目": "MCPガイド",
            "リンク": "[MCP連携](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md)"
          },
          {
            "項目": "ホスティング",
            "リンク": "[PikaPods](https://www.pikapods.com/pods?run=notediscovery)"
          }
        ],
        "note": "1コマンドで始めるにはDockerが必要です。代わりに、付属のDocker Composeファイル、またはPython 3.8以上で`pip install -r requirements.txt`と`python run.py`を使えます。デモは毎日リセットされ、デモ用途のみです。PikaPodsはサードパーティのホスティングサービスです。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "NoteDiscovery"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "NoteDiscovery": "0.37.0"
          },
          {
            "項目": "最終更新",
            "NoteDiscovery": "2026年12月18日"
          },
          {
            "項目": "ライセンス",
            "NoteDiscovery": "MIT"
          },
          {
            "項目": "プラットフォーム",
            "NoteDiscovery": "セルフホスト：DockerまたはPython 3.8以上"
          },
          {
            "項目": "内蔵モデル",
            "NoteDiscovery": "なし"
          },
          {
            "項目": "AIの選択肢",
            "NoteDiscovery": "組み込みMCPサーバー、OllamaとOpen WebUIの公式スタック"
          },
          {
            "項目": "価格",
            "NoteDiscovery": "無料"
          },
          {
            "項目": "開発元",
            "NoteDiscovery": "個人開発者（GitHubユーザーgamosoft）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notediscovery",
        "title": "NoteDiscoveryの主な機能",
        "content": [
          "**NoteDiscoveryは、ノートを自分のサーバー上のフォルダに通常のMarkdownファイルとして保存し、書く・整理する・探すためのWeb画面を提供します。**",
          "ノートにはYAMLフロントマターでタグを付けられ、プレースホルダー付きのテンプレートから作成でき、お気に入りにもできます。アウトラインパネルで見出し間を移動でき、グラフ表示とバックリンクでノート同士のつながりを確認できます。",
          "任意のフォルダをかんばんボードとして開け、中のフォルダが列、ノートがカードになります。Mermaid図、LaTeX数式、コードの強調表示、描画エディターを備え、ノートをHTMLで書き出せます。",
          "プラグイン機構、テーマ、REST API、任意のパスワード保護も備え、ブラウザ用ライブラリはアプリ自身が配信します。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AIの選択肢：MCPとOllamaスタック",
        "content": [
          "**NoteDiscovery自体はモデルを実行しません。AIはMCPサーバー、または任意のOllamaスタックを通じて使います。**"
        ],
        "columns": [
          "選択肢",
          "内容",
          "モデルが動く場所"
        ],
        "rows": [
          {
            "選択肢": "MCPサーバー",
            "内容": "アシスタントがノートの検索、閲覧、作成、追記、整理、テンプレートの利用、グラフとバックリンクの探索をできます。Dockerイメージ、Python、または`MCP_ENABLED=true`のときの`/mcp`のURLで動きます",
            "モデルが動く場所": "接続したアシスタント側（Claude Desktop、Cursorなど）"
          },
          {
            "選択肢": "Ollamaスタック",
            "内容": "composeファイルでNoteDiscovery、Ollama、Open WebUIを起動します。既定のモデルは`qwen2.5:1.5b`（約1 GB）で、ディスク約5 GB、RAM約2 GBと記載されています",
            "モデルが動く場所": "自分のマシン上（Ollama経由）"
          },
          {
            "選択肢": "Cursorとローカルモデル",
            "内容": "ガイドは、OllamaのOpenAI互換アドレスをCursorのカスタムチャットモデルとして追加する方法を示します。Cursor Tabやバックグラウンド処理は引き続きCursorのクラウドモデルを使います",
            "モデルが動く場所": "チャットは自分のマシン、他の機能はCursorのクラウド"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとセキュリティ",
        "content": [
          "**ノートは自分のサーバーに通常のファイルとして残りますが、MCPでつないだクラウドのアシスタントは読み取った内容を見ます。** PromptQuorumは通信を記録しておらず、コードの監査も行っていません。"
        ],
        "items": [
          "公式サイトには、有料プランもアカウントもテレメトリもないと書かれています。",
          "READMEによると、アプリと共有リンクはブラウザ用ライブラリをすべて自前で配信するため、外部に接続できないネットワークでも動作します。",
          "パスワード保護は初期状態で無効で、初期パスワードは`admin`です。READMEは、ネットワークに公開する前に認証を有効にしてパスワードを変更するよう求めています。",
          "既定ではすべてのネットワークインターフェースのポート8000で待ち受けます。READMEはインターネットへ直接公開しないよう述べており、HTTPS付きのリバースプロキシ、ローカルネットワーク、VPNの利用を勧めています。",
          "認証は単一のパスワードで、ガイドは1人または小規模チーム向けと説明しています。",
          "Ollamaのローカルモデルなら入力は自分のマシンに留まります。MCPでつないだクラウドのアシスタントは、検索・閲覧したノートを受け取ります。",
          "サードパーティのホストであるPikaPodsでは、インスタンスはその事業者のサーバー上で動き、公開デモはデモ用途のみです。",
          "共有するノートに他人の個人データを保存する前に、権利を確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NoteDiscoveryと代替ツールの比較",
        "content": [
          "自分で運用できるほかのノート・Wikiツールです。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        "rows": [
          {
            "ツール": "NoteDiscovery",
            "選ぶ場面": "MCPサーバーと公式Ollamaスタックを備えた、軽量なセルフホストMarkdownノートがほしい",
            "価格": "無料"
          },
          {
            "ツール": "[Logseq](/ja/power-local-llm/logseq-review)",
            "選ぶ場面": "デスクトップ向けのローカルファーストなアウトライナーがほしい",
            "価格": "個人利用は無料。Syncは有料"
          },
          {
            "ツール": "[Blinko](/ja/power-local-llm/blinko-review)",
            "選ぶ場面": "AI機能を内蔵したセルフホストのカード型ノートがほしい",
            "価格": "無料（セルフホスト）"
          },
          {
            "ツール": "[Trilium Notes](/ja/power-local-llm/trilium-notes-review)",
            "選ぶ場面": "深い階層構造を持つセルフホストのノートアプリがほしい",
            "価格": "無料"
          },
          {
            "ツール": "[Docmost](/ja/power-local-llm/docmost-review)",
            "選ぶ場面": "リアルタイム編集のチームWikiがほしい",
            "価格": "オープンソース版は無料。有料プランあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "NoteDiscoveryは無料ですか。",
            "a": "はい。MITライセンスで、公式サイトには有料プランもアカウントもないと書かれています。PikaPodsなどのサードパーティのホスティングは別のサービスです。"
          },
          {
            "q": "画面は何語に対応していますか。",
            "a": "同梱の言語ファイルは、アラビア語、ドイツ語、英語、スペイン語、フランス語、ハンガリー語、イタリア語、日本語（ja-JP）、ポーランド語、ロシア語、スロベニア語、スウェーデン語、中国語です。韓国語とポルトガル語のファイルはなく、独自の翻訳を追加できます。"
          },
          {
            "q": "ClaudeやCursorはどうつなぎますか。",
            "a": "クライアントのMCP設定にNoteDiscoveryのMCPサーバーをDockerイメージまたはPythonで追加するか、`MCP_ENABLED=true`にしたうえでクライアントを`/mcp`に向けます。"
          },
          {
            "q": "ローカルモデルだけで使えますか。",
            "a": "はい。公式スタックはNoteDiscoveryと並べてOllamaとOpen WebUIを動かし、ガイドにはローカルモデルをチャットに使う方法があります。NoteDiscovery自体にモデルは含まれません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "NoteDiscoveryは、グラフ、かんばんボード、MCPサーバーを備えたシンプルなMarkdownノートを自前で運用したく、Dockerを動かしてリバースプロキシの背後に置ける人に向きます。",
          "注意点は、AIを内蔵しないこと、認証が初期状態で無効かつ初期パスワードがあること、開発者が1人のプロジェクトであること、ローカルAIのスタックが別のサービス群であることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[公式サイト](https://www.notediscovery.com) — 機能とFAQ。",
          "[GitHub](https://github.com/gamosoft/NoteDiscovery) — README、ライセンス、クイックスタート。",
          "[Ollamaスタック](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md) — ローカルAI用のcomposeスタック。",
          "[MCPガイド](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md) — 組み込みのMCPサーバー。",
          "[認証ガイド](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/AUTHENTICATION.md) — パスワード保護と初期パスワード。",
          "[リリース](https://github.com/gamosoft/NoteDiscovery/releases) — バージョン0.37.0。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Logseqレビュー](/ja/power-local-llm/logseq-review) — ローカルファーストのアウトライナー。",
          "[Docmostレビュー](/ja/power-local-llm/docmost-review) — セルフホスト型のチームWiki。",
          "[ローカルAIアプリ一覧](/ja/directory) — 他のローカルAIツール。"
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
    "heroImage": "/images/notediscovery-review-hero-zh.webp",
    "title": "NoteDiscovery 评测：带 MCP 服务器和 Ollama 套件的自托管 Markdown 笔记",
    "seoTitle": "NoteDiscovery 评测：自托管 Markdown 笔记应用",
    "intro": "NoteDiscovery 是一款免费、MIT 许可、可自己托管的 Markdown 笔记应用，提供文件夹、标签、图谱视图和看板。它不内置 AI 模型，但内置的 MCP 服务器能让 Claude Desktop、Cursor 等工具搜索和编辑你的笔记，官方 Docker 套件还可加入 Ollama。本评测涵盖安装、AI 选项、默认安全设置，以及可比较的替代方案。",
    "metaDescription": "NoteDiscovery 是免费、MIT 许可的自托管 Markdown 笔记应用，内置 MCP 服务器，并有官方 Ollama 套件。本文介绍安装、AI 选项和安全设置。",
    "twitterDescription": "NoteDiscovery 评测：免费自托管 Markdown 笔记，带图谱、看板和 MCP 服务器；通过官方 Ollama 套件使用本地 AI。已核对来源，未做实测。",
    "audience": "想在自己的服务器上用简单 Markdown 笔记、可选搭配 AI 助手或本地模型，并需要了解默认安全设置的自托管用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notediscovery review",
    "targetKeywords": [
      "notediscovery 评测",
      "notediscovery ollama",
      "notediscovery mcp",
      "markdown 笔记 自托管",
      "私有笔记应用 docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NoteDiscovery 是免费的自托管 Markdown 笔记应用，内置 MCP 服务器，AI 助手可搜索和编辑你的笔记；它不内置模型，官方 Docker 套件可加入 Ollama 来使用本地 AI。** 笔记仍是你服务器上的普通文件。本评测依据代码仓库、官网和文档，未做实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "NoteDiscovery 自带 AI 吗？",
        "answer": "本身不带。它没有内置模型；其 MCP 服务器让 Claude Desktop、Cursor 等外部助手可以使用你的笔记，官方 compose 文件则会一起启动 NoteDiscovery、Ollama 和 Open WebUI。通过 MCP 连接的云端助手会看到它所读取的笔记。",
        "bullets": [
          "MIT 许可；官网称没有付费版本、没有账号、没有遥测。",
          "一条 Docker 命令即可在 8000 端口启动，笔记以文件形式保存在 `data` 文件夹。",
          "密码保护默认关闭，默认密码是 `admin`；不要就这样暴露到互联网。"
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
        "label": "获取 NoteDiscovery",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能介绍",
        "anchor": "what-is-notediscovery"
      },
      {
        "label": "AI 选项",
        "anchor": "local-setup"
      },
      {
        "label": "隐私与安全",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
            "text": "NoteDiscovery 是免费的自托管 Markdown 笔记应用，内置面向 AI 助手的 MCP 服务器。"
          },
          {
            "type": "plain-terms",
            "text": "你在自己服务器上的网页界面里，把笔记写成文件夹中的普通 Markdown 文件，连接的 AI 工具可以搜索和编辑它们。"
          }
        ],
        "items": [
          "标签、模板、收藏、大纲面板、全文搜索、反向链接，以及笔记链接的图谱视图。",
          "由文件夹生成的看板、Mermaid 图表、LaTeX 公式，以及把 PNG 文件保存在笔记旁的绘图编辑器。",
          "面向 Claude Desktop、Cursor 等客户端的内置 MCP 服务器，以及使用 Ollama 和 Open WebUI 的官方套件。",
          "0.37.0 版发布于 2026年12月18日。",
          "内置 14 个界面语言文件，包括德语、西班牙语、法语、日语、中文和阿拉伯语；没有韩语和葡萄牙语文件。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 NoteDiscovery",
        "content": [
          "**运行一条 Docker 命令，然后打开 `http://localhost:8000`：** `docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest`"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[notediscovery.com](https://www.notediscovery.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 NoteDiscovery](https://github.com/gamosoft/NoteDiscovery)"
          },
          {
            "项目": "在线演示",
            "链接": "[公开演示](https://gamosoft-notediscovery-demo.hf.space)"
          },
          {
            "项目": "Ollama 套件指南",
            "链接": "[OLLAMA-STACK.md](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md)"
          },
          {
            "项目": "MCP 指南",
            "链接": "[MCP 集成](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md)"
          },
          {
            "项目": "托管选项",
            "链接": "[PikaPods](https://www.pikapods.com/pods?run=notediscovery)"
          }
        ],
        "note": "一条命令的方式需要 Docker。替代方式是随附的 Docker Compose 文件，或在 Python 3.8 及以上版本中运行 `pip install -r requirements.txt` 和 `python run.py`。演示每天重置，仅供演示。PikaPods 是第三方托管服务。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "NoteDiscovery"
        ],
        "rows": [
          {
            "属性": "版本",
            "NoteDiscovery": "0.37.0"
          },
          {
            "属性": "最近更新",
            "NoteDiscovery": "2026年12月18日"
          },
          {
            "属性": "许可证",
            "NoteDiscovery": "MIT"
          },
          {
            "属性": "平台",
            "NoteDiscovery": "自托管：Docker，或 Python 3.8 及以上"
          },
          {
            "属性": "内置模型",
            "NoteDiscovery": "无"
          },
          {
            "属性": "AI 选项",
            "NoteDiscovery": "内置 MCP 服务器；使用 Ollama 和 Open WebUI 的官方套件"
          },
          {
            "属性": "价格",
            "NoteDiscovery": "免费"
          },
          {
            "属性": "开发者",
            "NoteDiscovery": "个人开发者（GitHub 用户 gamosoft）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notediscovery",
        "title": "NoteDiscovery 的功能",
        "content": [
          "**NoteDiscovery 把笔记以普通 Markdown 文件保存在你服务器的文件夹中，并提供用于书写、整理和查找的网页界面。**",
          "笔记可以在 YAML 前置信息中带标签，可从带占位符的模板创建，也可以加星收藏。大纲面板可在标题间跳转，图谱视图和反向链接显示笔记之间的链接关系。",
          "任何文件夹都可作为看板打开，其中的子文件夹是列，笔记是卡片。内置 Mermaid 图表、LaTeX 公式、代码高亮和绘图编辑器，笔记可导出为 HTML。",
          "此外还有插件系统、主题、REST API 和可选的密码保护，应用会在本地提供所需的浏览器库。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI 选项：MCP 与 Ollama 套件",
        "content": [
          "**NoteDiscovery 自己不运行模型；AI 通过其 MCP 服务器或可选的 Ollama 套件接入。**"
        ],
        "columns": [
          "选项",
          "作用",
          "模型运行位置"
        ],
        "rows": [
          {
            "选项": "MCP 服务器",
            "作用": "让助手搜索、阅读、创建、追加和整理笔记，使用模板，并探索图谱和反向链接；可通过 Docker 镜像或 Python 运行，或在 `MCP_ENABLED=true` 时用 `/mcp` 的网址",
            "模型运行位置": "在你连接的助手中，例如 Claude Desktop 或 Cursor"
          },
          {
            "选项": "Ollama 套件",
            "作用": "compose 文件一起启动 NoteDiscovery、Ollama 和 Open WebUI；默认模型为 `qwen2.5:1.5b`（约 1 GB），文档列出约 5 GB 磁盘和 2 GB 内存",
            "模型运行位置": "在你的机器上，通过 Ollama"
          },
          {
            "选项": "Cursor 搭配本地模型",
            "作用": "指南把 Ollama 的 OpenAI 兼容地址添加为 Cursor 的自定义聊天模型；Cursor Tab 和后台任务仍使用 Cursor 的云端模型",
            "模型运行位置": "聊天在你的机器上，其他功能在 Cursor 云端"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与安全",
        "content": [
          "**笔记以普通文件留在你的服务器上，但通过 MCP 连接的云端助手会看到它读取的内容。** PromptQuorum 没有抓取网络流量，也没有审计代码。"
        ],
        "items": [
          "官网称没有付费版本、没有账号、没有遥测。",
          "README 称应用及其分享链接都在本地提供所有浏览器库，因此可在隔离网络中使用。",
          "密码保护默认关闭，默认密码是 `admin`；README 要求在把应用暴露到网络之前启用认证并更改密码。",
          "默认情况下，应用在所有网络接口的 8000 端口监听，README 说不要直接暴露到互联网；请使用带 HTTPS 的反向代理、局域网或 VPN。",
          "认证只是一个单一密码，指南称其适合单用户或小团队。",
          "Ollama 中的本地模型让提问内容留在你的机器上；通过 MCP 连接的云端助手会收到它搜索或读取的笔记。",
          "在第三方托管方 PikaPods 上，实例运行在该服务商的服务器上，公开演示仅供演示。",
          "在你分享的笔记中保存他人的个人数据之前，请先确认你有相应权利。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NoteDiscovery 与替代方案对比",
        "content": [
          "以下是同样可以自己运行的笔记和 Wiki 工具。"
        ],
        "columns": [
          "工具",
          "适合在以下情况选择",
          "价格"
        ],
        "rows": [
          {
            "工具": "NoteDiscovery",
            "适合在以下情况选择": "想要带 MCP 服务器和官方 Ollama 套件的轻量自托管 Markdown 笔记应用",
            "价格": "免费"
          },
          {
            "工具": "[Logseq](/zh/power-local-llm/logseq-review)",
            "适合在以下情况选择": "想要桌面端的本地优先大纲笔记",
            "价格": "个人使用免费；Sync 付费"
          },
          {
            "工具": "[Blinko](/zh/power-local-llm/blinko-review)",
            "适合在以下情况选择": "想要内置 AI 功能的自托管卡片式笔记应用",
            "价格": "免费，自托管"
          },
          {
            "工具": "[Trilium Notes](/zh/power-local-llm/trilium-notes-review)",
            "适合在以下情况选择": "想要层级很深的自托管笔记应用",
            "价格": "免费"
          },
          {
            "工具": "[Docmost](/zh/power-local-llm/docmost-review)",
            "适合在以下情况选择": "想要支持实时编辑的团队 Wiki",
            "价格": "开源版免费；有付费版本"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "NoteDiscovery 免费吗？",
            "a": "免费。它采用 MIT 许可，官网称没有付费版本和账号。PikaPods 等第三方托管是另外的服务。"
          },
          {
            "q": "界面支持哪些语言？",
            "a": "随附的语言文件包括阿拉伯语、德语、英语、西班牙语、法语、匈牙利语、意大利语、日语、波兰语、俄语、斯洛文尼亚语、瑞典语和中文。没有韩语和葡萄牙语文件，你可以自行添加翻译。"
          },
          {
            "q": "如何连接 Claude 或 Cursor？",
            "a": "把 NoteDiscovery 的 MCP 服务器通过 Docker 镜像或 Python 添加到客户端的 MCP 配置中，或在设置 `MCP_ENABLED=true` 后让客户端指向 `/mcp`。"
          },
          {
            "q": "能只用本地模型吗？",
            "a": "可以。官方套件在 NoteDiscovery 旁边运行 Ollama 和 Open WebUI，指南也介绍了用本地模型聊天。NoteDiscovery 本身不含模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "NoteDiscovery 适合想自己运行带图谱、看板和 MCP 服务器的简单 Markdown 笔记，并能运行 Docker 和配置反向代理的用户。",
          "需要注意：它没有内置 AI，认证默认关闭且有默认密码，是单人开发的项目，本地 AI 套件是另一组独立的服务。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官网](https://www.notediscovery.com) — 功能和常见问题。",
          "[GitHub](https://github.com/gamosoft/NoteDiscovery) — README、许可证和快速上手。",
          "[Ollama 套件](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md) — 本地 AI 的 compose 套件。",
          "[MCP 指南](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md) — 内置的 MCP 服务器。",
          "[认证指南](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/AUTHENTICATION.md) — 密码保护和默认密码。",
          "[发布页](https://github.com/gamosoft/NoteDiscovery/releases) — 0.37.0 版。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Logseq 评测](/zh/power-local-llm/logseq-review) — 本地优先的大纲笔记。",
          "[Docmost 评测](/zh/power-local-llm/docmost-review) — 可自托管的团队 Wiki。",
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
    "heroImage": "/images/notediscovery-review-hero-pt.webp",
    "title": "Análise do NoteDiscovery: notas Markdown auto-hospedadas com MCP e Ollama",
    "seoTitle": "Análise do NoteDiscovery: notas Markdown auto-hospedadas",
    "intro": "O NoteDiscovery é um aplicativo de notas Markdown gratuito, com licença MIT, que você hospeda por conta própria, com pastas, etiquetas, visão em grafo e quadros kanban. Ele não inclui modelo de IA, mas um servidor MCP integrado permite que ferramentas como Claude Desktop ou Cursor pesquisem e editem suas notas, e uma pilha oficial do Docker acrescenta o Ollama. Esta análise cobre a instalação, as opções de IA, a segurança padrão e as alternativas.",
    "metaDescription": "O NoteDiscovery é um app de notas Markdown gratuito e auto-hospedado (MIT) com servidor MCP e pilha oficial do Ollama. Instalação, IA e segurança.",
    "twitterDescription": "Análise do NoteDiscovery: notas Markdown gratuitas e auto-hospedadas com grafo, kanban e servidor MCP; IA local por uma pilha oficial do Ollama. Fontes conferidas, sem testes próprios.",
    "audience": "Quem auto-hospeda e quer notas Markdown simples no próprio servidor, opcionalmente com assistentes de IA ou um modelo local, e precisa conhecer a segurança padrão.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notediscovery review",
    "targetKeywords": [
      "análise notediscovery",
      "notediscovery ollama",
      "notediscovery mcp",
      "notas markdown auto-hospedadas",
      "app de notas privado docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O NoteDiscovery é um app de notas Markdown gratuito e auto-hospedado cujo servidor MCP integrado permite que assistentes de IA pesquisem e editem suas notas; ele não tem modelo próprio, e uma pilha oficial do Docker acrescenta o Ollama para IA local.** As notas continuam sendo arquivos simples no seu servidor. Esta análise se baseia no repositório, no site e na documentação, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O NoteDiscovery inclui IA?",
        "answer": "Por si só, não. Ele não tem modelo integrado; o servidor MCP permite que assistentes externos como Claude Desktop ou Cursor usem suas notas, e um arquivo compose oficial inicia NoteDiscovery, Ollama e Open WebUI juntos. Um assistente em nuvem conectado por MCP vê as notas que lê.",
        "bullets": [
          "Licença MIT; o site informa que não há planos pagos, contas nem telemetria.",
          "Um comando do Docker o inicia na porta 8000, e as notas ficam como arquivos na pasta `data`.",
          "A proteção por senha vem desativada e a senha padrão é `admin`; não o exponha à internet assim."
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
        "label": "Obter o NoteDiscovery",
        "anchor": "get-it"
      },
      {
        "label": "Em resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-notediscovery"
      },
      {
        "label": "Opções de IA",
        "anchor": "local-setup"
      },
      {
        "label": "Privacidade e segurança",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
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
            "text": "O NoteDiscovery é um app de notas Markdown gratuito e auto-hospedado, com servidor MCP integrado para assistentes de IA."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve notas como arquivos Markdown simples em pastas, por uma interface web no seu próprio servidor, e as ferramentas de IA que conectar podem pesquisá-las e editá-las."
          }
        ],
        "items": [
          "Etiquetas, modelos, favoritos, painel de estrutura, busca em texto completo, backlinks e uma visão em grafo das notas ligadas.",
          "Quadros kanban a partir de pastas, diagramas Mermaid, fórmulas LaTeX e um editor de desenho que salva arquivos PNG ao lado das notas.",
          "Servidor MCP integrado para Claude Desktop, Cursor e outros clientes, além de uma pilha oficial com Ollama e Open WebUI.",
          "A versão 0.37.0 foi lançada em 18 de dezembro de 2026.",
          "Há catorze arquivos de idioma da interface, incluindo alemão, espanhol, francês, japonês, chinês e árabe; não há arquivo de coreano nem de português."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o NoteDiscovery",
        "content": [
          "**Execute um comando do Docker e abra `http://localhost:8000`:** `docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest`"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[notediscovery.com](https://www.notediscovery.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[NoteDiscovery no GitHub](https://github.com/gamosoft/NoteDiscovery)"
          },
          {
            "Item": "Demonstração ao vivo",
            "Link": "[Demo pública](https://gamosoft-notediscovery-demo.hf.space)"
          },
          {
            "Item": "Guia da pilha do Ollama",
            "Link": "[OLLAMA-STACK.md](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md)"
          },
          {
            "Item": "Guia do MCP",
            "Link": "[Integração MCP](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md)"
          },
          {
            "Item": "Opção hospedada",
            "Link": "[PikaPods](https://www.pikapods.com/pods?run=notediscovery)"
          }
        ],
        "note": "Para o caminho de um único comando é preciso ter o Docker. As alternativas são o arquivo Docker Compose incluído, ou `pip install -r requirements.txt` e `python run.py` com Python 3.8 ou superior. A demo é reiniciada todo dia e serve só para demonstração. O PikaPods é um serviço de hospedagem de terceiros."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Em resumo",
        "columns": [
          "Atributo",
          "NoteDiscovery"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "NoteDiscovery": "0.37.0"
          },
          {
            "Atributo": "Última atualização",
            "NoteDiscovery": "18 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "NoteDiscovery": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "NoteDiscovery": "Auto-hospedado: Docker ou Python 3.8 e superior"
          },
          {
            "Atributo": "Modelo integrado",
            "NoteDiscovery": "Nenhum"
          },
          {
            "Atributo": "Opções de IA",
            "NoteDiscovery": "Servidor MCP integrado; pilha oficial com Ollama e Open WebUI"
          },
          {
            "Atributo": "Preço",
            "NoteDiscovery": "Grátis"
          },
          {
            "Atributo": "Responsável",
            "NoteDiscovery": "Desenvolvedor individual (usuário do GitHub gamosoft)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notediscovery",
        "title": "O que o NoteDiscovery faz",
        "content": [
          "**O NoteDiscovery guarda suas notas como arquivos Markdown simples em pastas no seu servidor e oferece uma interface web para escrevê-las, organizá-las e encontrá-las.**",
          "As notas podem ter etiquetas no frontmatter YAML, partir de modelos com marcadores e ser marcadas como favoritas. Um painel de estrutura salta entre títulos, e a visão em grafo e os backlinks mostram como as notas se ligam.",
          "Qualquer pasta pode abrir como quadro kanban, com as subpastas como colunas e as notas como cartões. Diagramas Mermaid, fórmulas LaTeX, realce de código e um editor de desenho vêm embutidos, e as notas podem ser exportadas em HTML.",
          "Um sistema de plugins, temas, uma API REST e proteção opcional por senha completam o conjunto, e o app serve suas bibliotecas de navegador localmente."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Opções de IA: MCP e a pilha do Ollama",
        "content": [
          "**O NoteDiscovery não executa nenhum modelo por conta própria; a IA chega pelo servidor MCP ou pela pilha opcional do Ollama.**"
        ],
        "columns": [
          "Opção",
          "O que faz",
          "Onde o modelo roda"
        ],
        "rows": [
          {
            "Opção": "Servidor MCP",
            "O que faz": "Permite que um assistente pesquise, leia, crie, acrescente e organize notas, use modelos e explore o grafo e os backlinks; roda pela imagem do Docker ou com Python, ou como URL em `/mcp` com `MCP_ENABLED=true`",
            "Onde o modelo roda": "No assistente que você conectar, como Claude Desktop ou Cursor"
          },
          {
            "Opção": "Pilha do Ollama",
            "O que faz": "Um arquivo compose inicia NoteDiscovery, Ollama e Open WebUI; o modelo padrão é `qwen2.5:1.5b` (cerca de 1 GB), com cerca de 5 GB de disco e 2 GB de RAM indicados",
            "Onde o modelo roda": "Na sua máquina, pelo Ollama"
          },
          {
            "Opção": "Cursor com modelo local",
            "O que faz": "O guia adiciona o endereço compatível com OpenAI do Ollama como modelo de chat personalizado no Cursor; o Cursor Tab e as tarefas em segundo plano continuam usando os modelos em nuvem do Cursor",
            "Onde o modelo roda": "O chat na sua máquina, as demais funções na nuvem do Cursor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e segurança",
        "content": [
          "**As notas ficam no seu servidor como arquivos simples, mas um assistente em nuvem conectado por MCP vê tudo o que lê.** A PromptQuorum não capturou o tráfego nem auditou o código."
        ],
        "items": [
          "O site informa que não há planos pagos, contas nem telemetria.",
          "O README diz que o app e seus links compartilhados servem todas as bibliotecas do navegador localmente, por isso funcionam em redes isoladas.",
          "A proteção por senha está desativada por padrão e a senha padrão é `admin`; o README pede que se ative a autenticação e se troque a senha antes de expor o app a uma rede.",
          "Por padrão o app escuta em todas as interfaces de rede na porta 8000, e o README diz para não expô-lo diretamente à internet; use um proxy reverso com HTTPS, uma rede local ou uma VPN.",
          "A autenticação é uma única senha, que o guia descreve como adequada a um usuário ou a equipes pequenas.",
          "Um modelo local no Ollama mantém as consultas na sua máquina; um assistente em nuvem conectado por MCP recebe as notas que pesquisa ou lê.",
          "No PikaPods, um host de terceiros, a instância roda nos servidores desse provedor, e a demo pública serve só para demonstração.",
          "Verifique seus direitos antes de guardar dados pessoais de terceiros em notas que você compartilha."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NoteDiscovery e as alternativas",
        "content": [
          "Estas são outras ferramentas de notas e wiki que você pode hospedar por conta própria."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "NoteDiscovery",
            "Escolha se": "Você quer um app de notas Markdown leve e auto-hospedado, com servidor MCP e pilha oficial do Ollama",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Logseq](/pt/power-local-llm/logseq-review)",
            "Escolha se": "Você quer um outliner local-first para o computador",
            "Preço": "Grátis para uso pessoal; Sync pago"
          },
          {
            "Ferramenta": "[Blinko](/pt/power-local-llm/blinko-review)",
            "Escolha se": "Você quer um app de notas em cartões auto-hospedado com recursos de IA embutidos",
            "Preço": "Grátis, auto-hospedado"
          },
          {
            "Ferramenta": "[Trilium Notes](/pt/power-local-llm/trilium-notes-review)",
            "Escolha se": "Você quer um app de notas hierárquico auto-hospedado com estrutura profunda",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Docmost](/pt/power-local-llm/docmost-review)",
            "Escolha se": "Você quer um wiki de equipe com edição em tempo real",
            "Preço": "Edição de código aberto gratuita; planos pagos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O NoteDiscovery é gratuito?",
            "a": "Sim. Tem licença MIT e o site informa que não há planos pagos nem contas. A hospedagem de terceiros, como o PikaPods, é um serviço à parte."
          },
          {
            "q": "Quais idiomas a interface aceita?",
            "a": "Os arquivos de idioma incluídos cobrem árabe, alemão, inglês, espanhol, francês, húngaro, italiano, japonês, polonês, russo, esloveno, sueco e chinês. Não há arquivo de coreano nem de português; você pode adicionar a sua própria tradução."
          },
          {
            "q": "Como conecto o Claude ou o Cursor?",
            "a": "Adicione o servidor MCP do NoteDiscovery à configuração MCP do cliente, pela imagem do Docker ou por Python, ou aponte um cliente para `/mcp` depois de definir `MCP_ENABLED=true`."
          },
          {
            "q": "Posso usar só modelos locais?",
            "a": "Sim. A pilha oficial executa Ollama e Open WebUI ao lado do NoteDiscovery, e o guia descreve o uso do modelo local no chat. O NoteDiscovery em si não contém modelo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O NoteDiscovery combina com quem auto-hospeda e quer notas Markdown simples com grafo, quadros kanban e servidor MCP, e sabe rodar o Docker e colocá-lo atrás de um proxy reverso.",
          "As ressalvas: não tem IA integrada, a autenticação vem desativada e com senha padrão, é um projeto de um único desenvolvedor e a pilha de IA local é um conjunto à parte de serviços."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site](https://www.notediscovery.com) — recursos e perguntas frequentes.",
          "[GitHub](https://github.com/gamosoft/NoteDiscovery) — README, licença e início rápido.",
          "[Pilha do Ollama](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md) — a pilha compose de IA local.",
          "[Guia do MCP](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md) — o servidor MCP integrado.",
          "[Guia de autenticação](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/AUTHENTICATION.md) — proteção por senha e senha padrão.",
          "[Versões](https://github.com/gamosoft/NoteDiscovery/releases) — versão 0.37.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Logseq](/pt/power-local-llm/logseq-review) — um outliner local-first.",
          "[Análise do Docmost](/pt/power-local-llm/docmost-review) — um wiki de equipe auto-hospedado.",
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
    "heroImage": "/images/notediscovery-review-hero-ar.webp",
    "title": "مراجعة NoteDiscovery: ملاحظات Markdown مستضافة ذاتيًا مع خادم MCP وحزمة Ollama",
    "seoTitle": "مراجعة NoteDiscovery: ملاحظات Markdown ذاتية الاستضافة",
    "intro": "NoteDiscovery تطبيق ملاحظات Markdown مجاني برخصة MIT تستضيفه بنفسك، مع مجلدات ووسوم وعرض بياني ولوحات كانبان. لا يتضمن نموذج ذكاء اصطناعي، لكن خادم MCP المدمج يتيح لأدوات مثل Claude Desktop وCursor البحث في ملاحظاتك وتحريرها، وتضيف حزمة Docker رسمية أداة Ollama. تغطي هذه المراجعة التثبيت وخيارات الذكاء الاصطناعي والإعدادات الأمنية الافتراضية وما يمكن مقارنته به.",
    "metaDescription": "NoteDiscovery تطبيق ملاحظات Markdown مجاني ذاتي الاستضافة برخصة MIT مع خادم MCP وحزمة Ollama رسمية. التثبيت وخيارات الذكاء الاصطناعي والأمان.",
    "twitterDescription": "مراجعة NoteDiscovery: ملاحظات Markdown مجانية ذاتية الاستضافة مع عرض بياني وكانبان وخادم MCP؛ ذكاء اصطناعي محلي عبر حزمة Ollama رسمية. المصادر موثّقة دون اختبار عملي.",
    "audience": "لمن يستضيفون ذاتيًا ويريدون ملاحظات Markdown بسيطة على خادمهم، مع مساعدي ذكاء اصطناعي أو نموذج محلي اختياريًا، ويحتاجون إلى معرفة الإعدادات الأمنية الافتراضية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notediscovery review",
    "targetKeywords": [
      "مراجعة notediscovery",
      "notediscovery ollama",
      "notediscovery mcp",
      "ملاحظات markdown استضافة ذاتية",
      "تطبيق ملاحظات خاص docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NoteDiscovery تطبيق ملاحظات Markdown مجاني ومستضاف ذاتيًا، يتيح خادم MCP المدمج فيه لمساعدي الذكاء الاصطناعي البحث في ملاحظاتك وتحريرها؛ ولا يتضمن نموذجًا مدمجًا، وتضيف حزمة Docker رسمية أداة Ollama للذكاء الاصطناعي المحلي.** تبقى الملاحظات ملفات عادية على خادمك. تستند هذه المراجعة إلى المستودع والموقع والوثائق، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يتضمن NoteDiscovery ذكاءً اصطناعيًا؟",
        "answer": "ليس بذاته. لا يحتوي على نموذج مدمج؛ يتيح خادم MCP لمساعدين خارجيين مثل Claude Desktop وCursor استخدام ملاحظاتك، وتشغّل ملف compose رسمي NoteDiscovery وOllama وOpen WebUI معًا. ويرى المساعد السحابي المتصل عبر MCP الملاحظات التي يقرؤها.",
        "bullets": [
          "رخصة MIT؛ ويذكر الموقع أنه لا توجد مستويات مدفوعة ولا حسابات ولا قياس عن بُعد.",
          "أمر Docker واحد يشغّله على المنفذ 8000، وتُحفظ الملاحظات ملفات في مجلد `data`.",
          "حماية كلمة المرور معطّلة افتراضيًا وكلمة المرور الافتراضية هي `admin`؛ فلا تعرضه للإنترنت كما هو."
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
        "label": "الحصول على NoteDiscovery",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-notediscovery"
      },
      {
        "label": "خيارات الذكاء الاصطناعي",
        "anchor": "local-setup"
      },
      {
        "label": "الخصوصية والأمان",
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
            "text": "NoteDiscovery تطبيق ملاحظات Markdown مجاني ومستضاف ذاتيًا مع خادم MCP مدمج لمساعدي الذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تكتب الملاحظات ملفات Markdown عادية في مجلدات عبر واجهة ويب على خادمك، ويمكن لأدوات الذكاء الاصطناعي التي تربطها البحث فيها وتحريرها."
          }
        ],
        "items": [
          "وسوم وقوالب ومفضلة ولوحة مخطط وبحث نصي كامل وروابط خلفية وعرض بياني للملاحظات المترابطة.",
          "لوحات كانبان من المجلدات ومخططات Mermaid ومعادلات LaTeX ومحرر رسم يحفظ ملفات PNG بجانب ملاحظاتك.",
          "خادم MCP مدمج لـ Claude Desktop وCursor وعملاء آخرين، وحزمة رسمية تضم Ollama وOpen WebUI.",
          "صدر الإصدار 0.37.0 في 18 ديسمبر 2026.",
          "يضم 14 ملف لغة للواجهة، منها الألمانية والإسبانية والفرنسية واليابانية والصينية والعربية؛ ولا يوجد ملف للكورية أو البرتغالية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على NoteDiscovery",
        "content": [
          "**شغّل أمر Docker واحدًا ثم افتح `http://localhost:8000`:** `docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest`"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[notediscovery.com](https://www.notediscovery.com)"
          },
          {
            "العنصر": "الكود المصدري",
            "الرابط": "[NoteDiscovery على GitHub](https://github.com/gamosoft/NoteDiscovery)"
          },
          {
            "العنصر": "عرض تجريبي مباشر",
            "الرابط": "[العرض العام](https://gamosoft-notediscovery-demo.hf.space)"
          },
          {
            "العنصر": "دليل حزمة Ollama",
            "الرابط": "[OLLAMA-STACK.md](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md)"
          },
          {
            "العنصر": "دليل MCP",
            "الرابط": "[تكامل MCP](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md)"
          },
          {
            "العنصر": "خيار مُستضاف",
            "الرابط": "[PikaPods](https://www.pikapods.com/pods?run=notediscovery)"
          }
        ],
        "note": "يلزم Docker لطريقة الأمر الواحد. والبدائل هي ملف Docker Compose المرفق، أو `pip install -r requirements.txt` ثم `python run.py` مع Python 3.8 أو أحدث. يُعاد ضبط العرض التجريبي يوميًا وهو للعرض فقط. وPikaPods خدمة استضافة من طرف ثالث."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "NoteDiscovery"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "NoteDiscovery": "0.37.0"
          },
          {
            "السمة": "آخر تحديث",
            "NoteDiscovery": "18 ديسمبر 2026"
          },
          {
            "السمة": "الرخصة",
            "NoteDiscovery": "MIT"
          },
          {
            "السمة": "المنصة",
            "NoteDiscovery": "ذاتي الاستضافة: Docker أو Python 3.8 وأحدث"
          },
          {
            "السمة": "النموذج المدمج",
            "NoteDiscovery": "لا يوجد"
          },
          {
            "السمة": "خيارات الذكاء الاصطناعي",
            "NoteDiscovery": "خادم MCP مدمج؛ حزمة رسمية مع Ollama وOpen WebUI"
          },
          {
            "السمة": "السعر",
            "NoteDiscovery": "مجاني"
          },
          {
            "السمة": "الجهة المطوّرة",
            "NoteDiscovery": "مطوّر فرد (مستخدم GitHub باسم gamosoft)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notediscovery",
        "title": "ما يفعله NoteDiscovery",
        "content": [
          "**يحفظ NoteDiscovery ملاحظاتك ملفات Markdown عادية في مجلدات على خادمك، ويوفّر واجهة ويب لكتابتها وتنظيمها والعثور عليها.**",
          "يمكن أن تحمل الملاحظات وسومًا في الواجهة الأمامية بصيغة YAML، وأن تُنشأ من قوالب بعناصر نائبة، وأن تُضاف إلى المفضلة. وتنتقل لوحة المخطط بين العناوين، ويُظهر العرض البياني والروابط الخلفية كيف ترتبط الملاحظات.",
          "يمكن فتح أي مجلد كلوحة كانبان، تكون المجلدات داخله أعمدة والملاحظات بطاقات. وتتوفر مخططات Mermaid ومعادلات LaTeX وتمييز الشيفرة ومحرر رسم، ويمكن تصدير الملاحظات بصيغة HTML.",
          "ويكتمل ذلك بنظام إضافات وسمات وواجهة REST وحماية اختيارية بكلمة مرور، ويقدّم التطبيق مكتبات المتصفح محليًا."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "خيارات الذكاء الاصطناعي: MCP وحزمة Ollama",
        "content": [
          "**لا يشغّل NoteDiscovery أي نموذج بنفسه؛ يأتي الذكاء الاصطناعي عبر خادم MCP أو حزمة Ollama الاختيارية.**"
        ],
        "columns": [
          "الخيار",
          "ما يفعله",
          "أين يعمل النموذج"
        ],
        "rows": [
          {
            "الخيار": "خادم MCP",
            "ما يفعله": "يتيح لمساعد البحث في الملاحظات وقراءتها وإنشاءها وإلحاق نص بها وتنظيمها، واستخدام القوالب، واستكشاف الرسم البياني والروابط الخلفية؛ ويعمل من صورة Docker أو بـ Python، أو كعنوان في `/mcp` عند ضبط `MCP_ENABLED=true`",
            "أين يعمل النموذج": "في المساعد الذي تربطه، مثل Claude Desktop أو Cursor"
          },
          {
            "الخيار": "حزمة Ollama",
            "ما يفعله": "ملف compose يشغّل NoteDiscovery وOllama وOpen WebUI؛ والنموذج الافتراضي `qwen2.5:1.5b` (نحو 1 غيغابايت)، مع ذكر نحو 5 غيغابايت من القرص و2 غيغابايت من الذاكرة",
            "أين يعمل النموذج": "على جهازك، عبر Ollama"
          },
          {
            "الخيار": "Cursor مع نموذج محلي",
            "ما يفعله": "يضيف الدليل عنوان Ollama المتوافق مع OpenAI نموذجَ محادثة مخصصًا في Cursor؛ ويظل Cursor Tab والمهام الخلفية يستخدمان نماذج Cursor السحابية",
            "أين يعمل النموذج": "المحادثة على جهازك وبقية الميزات في سحابة Cursor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والأمان",
        "content": [
          "**تبقى الملاحظات على خادمك ملفات عادية، لكن المساعد السحابي المتصل عبر MCP يرى كل ما يقرؤه.** لم تلتقط PromptQuorum حركة الشبكة ولم تدقق الكود."
        ],
        "items": [
          "يذكر الموقع أنه لا توجد مستويات مدفوعة ولا حسابات ولا قياس عن بُعد.",
          "يقول README إن التطبيق وروابطه المشاركة يقدّمان كل مكتبات المتصفح محليًا، فيعملان في الشبكات المعزولة.",
          "حماية كلمة المرور معطّلة افتراضيًا وكلمة المرور الافتراضية `admin`؛ ويطلب README تفعيل المصادقة وتغيير كلمة المرور قبل إتاحة التطبيق على شبكة.",
          "يستمع التطبيق افتراضيًا على جميع واجهات الشبكة عند المنفذ 8000، ويقول README ألا يُعرَّض مباشرة للإنترنت؛ استخدم وكيلًا عكسيًا مع HTTPS أو شبكة محلية أو VPN.",
          "المصادقة كلمة مرور واحدة، ويصفها الدليل بأنها تناسب مستخدمًا واحدًا أو فرقًا صغيرة.",
          "يُبقي النموذج المحلي في Ollama المدخلات على جهازك؛ أما المساعد السحابي المتصل عبر MCP فيتلقى الملاحظات التي يبحث فيها أو يقرؤها.",
          "في PikaPods، وهو مضيف من طرف ثالث، تعمل النسخة على خوادم ذلك المزوّد، والعرض التجريبي العام للعرض فقط.",
          "تحقق من حقوقك قبل حفظ بيانات شخصية لأطراف أخرى في ملاحظات تشاركها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NoteDiscovery مقابل البدائل",
        "content": [
          "هذه أدوات ملاحظات وويكي أخرى يمكنك تشغيلها بنفسك."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "NoteDiscovery",
            "اخترها عندما": "تريد تطبيق ملاحظات Markdown خفيفًا ذاتي الاستضافة مع خادم MCP وحزمة Ollama رسمية",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Logseq](/ar/power-local-llm/logseq-review)",
            "اخترها عندما": "تريد أداة مخططات هرمية تعمل محليًا أولًا على سطح المكتب",
            "السعر": "مجاني للاستخدام الشخصي؛ المزامنة مدفوعة"
          },
          {
            "الأداة": "[Blinko](/ar/power-local-llm/blinko-review)",
            "اخترها عندما": "تريد تطبيق ملاحظات ببطاقات ذاتي الاستضافة مع ميزات ذكاء اصطناعي مدمجة",
            "السعر": "مجاني، ذاتي الاستضافة"
          },
          {
            "الأداة": "[Trilium Notes](/ar/power-local-llm/trilium-notes-review)",
            "اخترها عندما": "تريد تطبيق ملاحظات هرميًا ذاتي الاستضافة ببنية عميقة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Docmost](/ar/power-local-llm/docmost-review)",
            "اخترها عندما": "تريد ويكي فريق بتحرير لحظي",
            "السعر": "النسخة المفتوحة المصدر مجانية؛ مستويات مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل NoteDiscovery مجاني؟",
            "a": "نعم. إنه برخصة MIT ويذكر الموقع أنه لا توجد مستويات مدفوعة ولا حسابات. أما الاستضافة من طرف ثالث مثل PikaPods فخدمة منفصلة."
          },
          {
            "q": "ما اللغات التي تدعمها الواجهة؟",
            "a": "تغطي ملفات اللغة المرفقة العربية والألمانية والإنجليزية والإسبانية والفرنسية والمجرية والإيطالية واليابانية والبولندية والروسية والسلوفينية والسويدية والصينية. لا يوجد ملف للكورية أو البرتغالية، ويمكنك إضافة ترجمتك الخاصة."
          },
          {
            "q": "كيف أربط Claude أو Cursor؟",
            "a": "أضف خادم MCP الخاص بـ NoteDiscovery إلى إعدادات MCP في العميل، عبر صورة Docker أو Python، أو وجّه العميل إلى `/mcp` بعد ضبط `MCP_ENABLED=true`."
          },
          {
            "q": "هل يمكنني استخدام نماذج محلية فقط؟",
            "a": "نعم. تشغّل الحزمة الرسمية Ollama وOpen WebUI بجانب NoteDiscovery، ويصف الدليل استخدام النموذج المحلي للمحادثة. أما NoteDiscovery نفسه فلا يحتوي على نموذج."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب NoteDiscovery من يستضيفون ذاتيًا ويريدون ملاحظات Markdown بسيطة مع رسم بياني ولوحات كانبان وخادم MCP، ويستطيعون تشغيل Docker ووضعه خلف وكيل عكسي.",
          "التحفظات: لا يتضمن ذكاءً اصطناعيًا مدمجًا، والمصادقة معطّلة افتراضيًا مع كلمة مرور افتراضية، وهو مشروع لمطوّر واحد، وحزمة الذكاء الاصطناعي المحلي مجموعة خدمات منفصلة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع](https://www.notediscovery.com) — الميزات والأسئلة الشائعة.",
          "[GitHub](https://github.com/gamosoft/NoteDiscovery) — README والرخصة والبدء السريع.",
          "[حزمة Ollama](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md) — حزمة compose للذكاء الاصطناعي المحلي.",
          "[دليل MCP](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md) — خادم MCP المدمج.",
          "[دليل المصادقة](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/AUTHENTICATION.md) — حماية كلمة المرور وكلمة المرور الافتراضية.",
          "[الإصدارات](https://github.com/gamosoft/NoteDiscovery/releases) — الإصدار 0.37.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Logseq](/ar/power-local-llm/logseq-review) — أداة مخططات هرمية تعمل محليًا أولًا.",
          "[مراجعة Docmost](/ar/power-local-llm/docmost-review) — ويكي فريق ذاتي الاستضافة.",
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
    "heroImage": "/images/notediscovery-review-hero-ko.webp",
    "title": "NoteDiscovery 리뷰: MCP 서버와 Ollama 스택을 갖춘 직접 호스팅 마크다운 노트",
    "seoTitle": "NoteDiscovery: 직접 호스팅 마크다운 노트 앱",
    "intro": "NoteDiscovery는 직접 호스팅하는 무료 MIT 라이선스 마크다운 노트 앱으로, 폴더, 태그, 그래프 보기, 칸반 보드를 제공합니다. AI 모델은 내장하지 않지만 내장 MCP 서버로 Claude Desktop이나 Cursor 같은 도구가 노트를 검색하고 편집할 수 있으며, 공식 Docker 스택으로 Ollama를 더할 수 있습니다. 이 리뷰는 설치, AI 선택지, 보안 기본값, 비교 대상을 다룹니다.",
    "metaDescription": "NoteDiscovery는 무료 MIT 라이선스의 직접 호스팅 마크다운 노트 앱으로 MCP 서버와 공식 Ollama 스택을 갖췄습니다. 설치, AI 선택지, 보안을 확인했습니다.",
    "twitterDescription": "NoteDiscovery 리뷰: 그래프 보기, 칸반, MCP 서버를 갖춘 무료 직접 호스팅 마크다운 노트. 공식 Ollama 스택으로 로컬 AI. 출처는 확인했으나 직접 테스트는 하지 않았습니다.",
    "audience": "자기 서버에서 단순한 마크다운 노트를 운영하고, 필요하면 AI 어시스턴트나 로컬 모델도 쓰고 싶으며, 보안 기본값을 알아야 하는 직접 호스팅 사용자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "notediscovery review",
    "targetKeywords": [
      "notediscovery 리뷰",
      "notediscovery ollama",
      "notediscovery mcp",
      "마크다운 노트 직접 호스팅",
      "개인 노트 앱 docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NoteDiscovery는 무료 직접 호스팅 마크다운 노트 앱으로, 내장 MCP 서버를 통해 AI 어시스턴트가 노트를 검색하고 편집할 수 있습니다. 모델은 내장하지 않으며, 공식 Docker 스택으로 Ollama를 더해 로컬 AI를 쓸 수 있습니다.** 노트는 자기 서버의 일반 파일로 남습니다. 이 리뷰는 저장소, 공식 사이트, 문서를 바탕으로 하며 직접 테스트는 하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "NoteDiscovery에는 AI가 포함되어 있나요?",
        "answer": "자체로는 포함되어 있지 않습니다. 모델을 내장하지 않으며, MCP 서버를 통해 Claude Desktop이나 Cursor 같은 외부 어시스턴트가 노트를 쓸 수 있습니다. 공식 compose 파일은 NoteDiscovery, Ollama, Open WebUI를 함께 실행합니다. MCP로 연결한 클라우드 어시스턴트는 읽은 노트의 내용을 보게 됩니다.",
        "bullets": [
          "MIT 라이선스이며, 공식 사이트는 유료 요금제, 계정, 텔레메트리가 없다고 밝힙니다.",
          "Docker 명령 하나로 8000번 포트에서 실행되고, 노트는 `data` 폴더에 파일로 저장됩니다.",
          "비밀번호 보호는 기본적으로 꺼져 있고 기본 비밀번호는 `admin`입니다. 그대로 인터넷에 공개하지 마십시오."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "NoteDiscovery 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-notediscovery"
      },
      {
        "label": "AI 선택지",
        "anchor": "local-setup"
      },
      {
        "label": "프라이버시와 보안",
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
            "text": "NoteDiscovery는 AI 어시스턴트용 MCP 서버를 내장한 무료 직접 호스팅 마크다운 노트 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "자기 서버의 웹 화면에서 폴더 안의 일반 마크다운 파일로 노트를 쓰면, 연결한 AI 도구가 이를 검색하고 편집할 수 있습니다."
          }
        ],
        "items": [
          "태그, 템플릿, 즐겨찾기, 개요 패널, 전체 텍스트 검색, 백링크, 연결된 노트의 그래프 보기를 제공합니다.",
          "폴더로 만드는 칸반 보드, Mermaid 다이어그램, LaTeX 수식, 노트 옆에 PNG를 저장하는 그림 편집기가 있습니다.",
          "Claude Desktop, Cursor 등을 위한 내장 MCP 서버와 Ollama·Open WebUI를 쓰는 공식 스택이 있습니다.",
          "0.37.0 버전은 2026년 12월 18일에 공개되었습니다.",
          "화면용 언어 파일이 14개 포함되어 있으며 독일어, 스페인어, 프랑스어, 일본어, 중국어, 아랍어가 들어 있지만 한국어와 포르투갈어 파일은 없습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "NoteDiscovery 받기",
        "content": [
          "**Docker 명령 하나를 실행한 뒤 `http://localhost:8000`을 엽니다.** `docker run -d --name notediscovery -p 8000:8000 -v $(pwd)/data:/app/data ghcr.io/gamosoft/notediscovery:latest`"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[notediscovery.com](https://www.notediscovery.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 NoteDiscovery](https://github.com/gamosoft/NoteDiscovery)"
          },
          {
            "항목": "라이브 데모",
            "링크": "[공개 데모](https://gamosoft-notediscovery-demo.hf.space)"
          },
          {
            "항목": "Ollama 스택 가이드",
            "링크": "[OLLAMA-STACK.md](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md)"
          },
          {
            "항목": "MCP 가이드",
            "링크": "[MCP 연동](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md)"
          },
          {
            "항목": "호스팅 옵션",
            "링크": "[PikaPods](https://www.pikapods.com/pods?run=notediscovery)"
          }
        ],
        "note": "명령 하나로 시작하려면 Docker가 필요합니다. 대안은 제공되는 Docker Compose 파일, 또는 Python 3.8 이상에서 `pip install -r requirements.txt`와 `python run.py`입니다. 데모는 매일 초기화되며 시연용입니다. PikaPods는 서드파티 호스팅 서비스입니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "NoteDiscovery"
        ],
        "rows": [
          {
            "항목": "버전",
            "NoteDiscovery": "0.37.0"
          },
          {
            "항목": "마지막 업데이트",
            "NoteDiscovery": "2026년 12월 18일"
          },
          {
            "항목": "라이선스",
            "NoteDiscovery": "MIT"
          },
          {
            "항목": "플랫폼",
            "NoteDiscovery": "직접 호스팅: Docker 또는 Python 3.8 이상"
          },
          {
            "항목": "내장 모델",
            "NoteDiscovery": "없음"
          },
          {
            "항목": "AI 선택지",
            "NoteDiscovery": "내장 MCP 서버, Ollama·Open WebUI 공식 스택"
          },
          {
            "항목": "가격",
            "NoteDiscovery": "무료"
          },
          {
            "항목": "개발 주체",
            "NoteDiscovery": "개인 개발자(GitHub 사용자 gamosoft)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-notediscovery",
        "title": "NoteDiscovery의 주요 기능",
        "content": [
          "**NoteDiscovery는 노트를 자기 서버의 폴더에 일반 마크다운 파일로 저장하고, 쓰고 정리하고 찾는 웹 화면을 제공합니다.**",
          "노트에는 YAML 프런트매터로 태그를 달 수 있고, 자리 표시자가 있는 템플릿에서 만들 수 있으며, 즐겨찾기에 추가할 수 있습니다. 개요 패널로 제목 사이를 이동하고, 그래프 보기와 백링크로 노트 사이의 연결을 확인합니다.",
          "어떤 폴더든 칸반 보드로 열 수 있으며, 안쪽 폴더가 열이 되고 노트가 카드가 됩니다. Mermaid 다이어그램, LaTeX 수식, 코드 강조, 그림 편집기가 내장되어 있고 노트를 HTML로 내보낼 수 있습니다.",
          "플러그인 시스템, 테마, REST API, 선택형 비밀번호 보호도 갖추었고, 앱이 브라우저 라이브러리를 직접 제공합니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI 선택지: MCP와 Ollama 스택",
        "content": [
          "**NoteDiscovery는 모델을 직접 실행하지 않습니다. AI는 MCP 서버나 선택형 Ollama 스택으로 연결합니다.**"
        ],
        "columns": [
          "선택지",
          "기능",
          "모델이 실행되는 곳"
        ],
        "rows": [
          {
            "선택지": "MCP 서버",
            "기능": "어시스턴트가 노트를 검색, 열람, 작성, 추가, 정리하고 템플릿을 쓰며 그래프와 백링크를 탐색할 수 있습니다. Docker 이미지나 Python으로 실행하거나 `MCP_ENABLED=true`일 때 `/mcp` URL로 씁니다",
            "모델이 실행되는 곳": "연결한 어시스턴트 안(Claude Desktop, Cursor 등)"
          },
          {
            "선택지": "Ollama 스택",
            "기능": "compose 파일이 NoteDiscovery, Ollama, Open WebUI를 함께 실행합니다. 기본 모델은 `qwen2.5:1.5b`(약 1 GB)이며 디스크 약 5 GB, RAM 약 2 GB가 안내되어 있습니다",
            "모델이 실행되는 곳": "내 컴퓨터(Ollama 경유)"
          },
          {
            "선택지": "Cursor와 로컬 모델",
            "기능": "가이드는 Ollama의 OpenAI 호환 주소를 Cursor의 사용자 지정 채팅 모델로 추가하는 방법을 안내합니다. Cursor Tab과 백그라운드 작업은 계속 Cursor의 클라우드 모델을 씁니다",
            "모델이 실행되는 곳": "채팅은 내 컴퓨터, 다른 기능은 Cursor 클라우드"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "프라이버시와 보안",
        "content": [
          "**노트는 자기 서버에 일반 파일로 남지만, MCP로 연결한 클라우드 어시스턴트는 읽은 내용을 봅니다.** PromptQuorum은 네트워크 트래픽을 캡처하지 않았고 코드를 감사하지도 않았습니다."
        ],
        "items": [
          "공식 사이트는 유료 요금제, 계정, 텔레메트리가 없다고 밝힙니다.",
          "README에 따르면 앱과 공유 링크는 모든 브라우저 라이브러리를 직접 제공하므로 외부와 단절된 네트워크에서도 동작합니다.",
          "비밀번호 보호는 기본적으로 꺼져 있고 기본 비밀번호는 `admin`입니다. README는 앱을 네트워크에 공개하기 전에 인증을 켜고 비밀번호를 바꾸라고 합니다.",
          "기본적으로 앱은 모든 네트워크 인터페이스의 8000번 포트에서 수신하며, README는 인터넷에 직접 공개하지 말라고 합니다. HTTPS가 있는 리버스 프록시, 로컬 네트워크, VPN을 쓰십시오.",
          "인증은 단일 비밀번호 방식이며, 가이드는 1인 또는 소규모 팀에 적합하다고 설명합니다.",
          "Ollama의 로컬 모델은 입력을 내 컴퓨터에 두며, MCP로 연결한 클라우드 어시스턴트는 검색하거나 읽은 노트를 받습니다.",
          "서드파티 호스트인 PikaPods에서는 인스턴스가 그 제공업체의 서버에서 실행되며, 공개 데모는 시연용입니다.",
          "공유하는 노트에 타인의 개인정보를 저장하기 전에 권리를 확인하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NoteDiscovery와 대안 비교",
        "content": [
          "직접 운영할 수 있는 다른 노트·위키 도구입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "NoteDiscovery",
            "이럴 때 선택": "MCP 서버와 공식 Ollama 스택을 갖춘 가벼운 직접 호스팅 마크다운 노트 앱을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Logseq](/ko/power-local-llm/logseq-review)",
            "이럴 때 선택": "데스크톱용 로컬 우선 아웃라이너를 원할 때",
            "가격": "개인 사용 무료, Sync는 유료"
          },
          {
            "도구": "[Blinko](/ko/power-local-llm/blinko-review)",
            "이럴 때 선택": "AI 기능이 내장된 직접 호스팅 카드형 노트 앱을 원할 때",
            "가격": "무료, 직접 호스팅"
          },
          {
            "도구": "[Trilium Notes](/ko/power-local-llm/trilium-notes-review)",
            "이럴 때 선택": "깊은 계층 구조의 직접 호스팅 노트 앱을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Docmost](/ko/power-local-llm/docmost-review)",
            "이럴 때 선택": "실시간 편집이 되는 팀 위키를 원할 때",
            "가격": "오픈소스 에디션 무료, 유료 요금제 있음"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "NoteDiscovery는 무료인가요?",
            "a": "네. MIT 라이선스이며 공식 사이트는 유료 요금제와 계정이 없다고 밝힙니다. PikaPods 같은 서드파티 호스팅은 별도의 서비스입니다."
          },
          {
            "q": "화면은 어떤 언어를 지원하나요?",
            "a": "포함된 언어 파일은 아랍어, 독일어, 영어, 스페인어, 프랑스어, 헝가리어, 이탈리아어, 일본어, 폴란드어, 러시아어, 슬로베니아어, 스웨덴어, 중국어입니다. 한국어와 포르투갈어 파일은 없으며 직접 번역을 추가할 수 있습니다."
          },
          {
            "q": "Claude나 Cursor는 어떻게 연결하나요?",
            "a": "클라이언트의 MCP 설정에 NoteDiscovery MCP 서버를 Docker 이미지나 Python으로 추가하거나, `MCP_ENABLED=true`로 설정한 뒤 클라이언트를 `/mcp`로 연결합니다."
          },
          {
            "q": "로컬 모델만 쓸 수 있나요?",
            "a": "네. 공식 스택은 NoteDiscovery 옆에서 Ollama와 Open WebUI를 실행하며, 가이드에는 로컬 모델을 채팅에 쓰는 방법이 있습니다. NoteDiscovery 자체에는 모델이 들어 있지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "NoteDiscovery는 그래프, 칸반 보드, MCP 서버를 갖춘 단순한 마크다운 노트를 직접 운영하고 싶고, Docker를 실행해 리버스 프록시 뒤에 둘 수 있는 사용자에게 맞습니다.",
          "유의할 점은 AI를 내장하지 않고, 인증이 기본적으로 꺼져 있으며 기본 비밀번호가 있고, 개발자 한 명의 프로젝트이며, 로컬 AI 스택이 별도의 서비스 묶음이라는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[웹사이트](https://www.notediscovery.com) — 기능과 FAQ.",
          "[GitHub](https://github.com/gamosoft/NoteDiscovery) — README, 라이선스, 빠른 시작.",
          "[Ollama 스택](https://github.com/gamosoft/NoteDiscovery/blob/main/OLLAMA-STACK.md) — 로컬 AI용 compose 스택.",
          "[MCP 가이드](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/MCP.md) — 내장 MCP 서버.",
          "[인증 가이드](https://github.com/gamosoft/NoteDiscovery/blob/main/documentation/AUTHENTICATION.md) — 비밀번호 보호와 기본 비밀번호.",
          "[릴리스](https://github.com/gamosoft/NoteDiscovery/releases) — 0.37.0 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Logseq 리뷰](/ko/power-local-llm/logseq-review) — 로컬 우선 아웃라이너.",
          "[Docmost 리뷰](/ko/power-local-llm/docmost-review) — 직접 호스팅하는 팀 위키.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
