// AFFiNE Review: local-first docs and whiteboard workspace with cloud AI
// Slug: affine-review
// Facts read 2026-12-21 from the repository, README, LICENSE files, release assets, docs.affine.pro (self-hosting, AI), affine.pro (pricing, privacy, terms). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release and push 2026-12-21).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/affine-review-hero-en.webp",
    "title": "AFFiNE Review: Local-First Docs and Whiteboard Workspace",
    "seoTitle": "AFFiNE Review: Open-Source Notion and Miro Alternative",
    "intro": "AFFiNE is an open-source workspace that combines documents, whiteboards and databases, with local workspaces and optional cloud sync. Its AI features run through cloud providers. This review covers downloads, licences, self-hosting, how the AI works and which notes tools to compare.",
    "metaDescription": "AFFiNE is a local-first docs and whiteboard workspace with an MIT editor and a separate server licence. Downloads, self-hosting, AI keys, prices, alternatives.",
    "twitterDescription": "AFFiNE review: local-first docs and whiteboards, AI through cloud providers. Sources checked, not hands-on tested.",
    "audience": "People who want a Notion- or Miro-style workspace that can stay on their own device or server, and who accept cloud AI or can set up their own API keys.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "affine review",
    "targetKeywords": [
      "affine review",
      "affine self hosted",
      "affine ai",
      "notion alternative open source",
      "local first notes app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AFFiNE is a local-first workspace for documents, whiteboards and databases, with desktop, mobile, web and self-hosted versions.** Its AI is not local: it calls cloud providers such as OpenAI, Anthropic or Gemini. This review is based on the repository, documentation and policies, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does AFFiNE run AI models locally?",
        "answer": "No. Documents and workspaces can stay on your device, but the AI features call cloud providers such as OpenAI, Anthropic or Gemini.",
        "bullets": [
          "The editor is MIT-licensed; the server code has a separate enterprise licence.",
          "Local workspaces are free; cloud Pro is listed from $6.75 a month.",
          "Apps for macOS, Windows, Linux, iOS and Android, plus a web app and Docker."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get AFFiNE",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-affine"
      },
      {
        "label": "AI and Your Own Keys",
        "anchor": "ai-setup"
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
            "text": "AFFiNE is an open-source workspace that merges documents, whiteboards and databases in one app."
          },
          {
            "type": "plain-terms",
            "text": "You write docs, draw on an endless canvas and plan in tables, and your data can stay in local workspaces."
          }
        ],
        "items": [
          "Apps for macOS, Windows and Linux, plus iOS, Android and a web app.",
          "Local workspaces are free; AFFiNE Cloud adds sync and sharing.",
          "AI writing, chat and image tools need a cloud provider; self-hosters add their own API keys.",
          "Stable version 0.27.4 was released on 18 August 2026; newer beta and canary builds appear often.",
          "Self-hosting needs Docker, PostgreSQL and Redis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get AFFiNE",
        "content": [
          "**Download the desktop app from the official download page, install the iOS or Android app, or open the web app.** Stable desktop builds for macOS, Windows and Linux are also on GitHub Releases."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[affine.pro](https://affine.pro)"
          },
          {
            "Item": "Download",
            "Link": "[Download page](https://affine.pro/download)"
          },
          {
            "Item": "Web app",
            "Link": "[app.affine.pro](https://app.affine.pro)"
          },
          {
            "Item": "iOS",
            "Link": "[App Store listing](https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980)"
          },
          {
            "Item": "Android",
            "Link": "[Google Play listing](https://play.google.com/store/apps/details?id=app.affine.pro)"
          },
          {
            "Item": "Source code",
            "Link": "[AFFiNE on GitHub](https://github.com/toeverything/AFFiNE)"
          },
          {
            "Item": "Self-hosting",
            "Link": "[Self-host guide](https://docs.affine.pro/self-host-affine)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[Pricing page](https://affine.pro/pricing)"
          }
        ],
        "note": "For self-hosting, the docs list about 1.5 GB of free disk space for the server and recommend 4 CPU cores and 2 GB RAM for basic use (4 GB for large documents)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "AFFiNE"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "AFFiNE": "0.27.4 (stable)"
          },
          {
            "Attribute": "Last updated",
            "AFFiNE": "21 December 2026"
          },
          {
            "Attribute": "Licence",
            "AFFiNE": "MIT editor; server under the AFFiNE EE licence"
          },
          {
            "Attribute": "Platform",
            "AFFiNE": "macOS, Windows, Linux, iOS, Android, web; Docker"
          },
          {
            "Attribute": "AI",
            "AFFiNE": "Cloud providers; AFFiNE AI $8.9 a month, billed annually"
          },
          {
            "Attribute": "Price",
            "AFFiNE": "Local free; Cloud Pro from $6.75 a month"
          },
          {
            "Attribute": "Company",
            "AFFiNE": "TOEVERYTHING PTE. LTD., Singapore"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-affine",
        "title": "What AFFiNE Does",
        "content": [
          "**AFFiNE puts documents, an endless whiteboard and databases in one workspace.** The README says blocks such as rich text, sticky notes, embedded pages, databases, shapes and slides can sit on the same canvas.",
          "A workspace can be local only, synced through AFFiNE Cloud or served from your own server. The README calls the product local-first: you keep your data on your own disk, independent of the cloud.",
          "Real-time collaboration works on the web and in the clients, and the project offers ready-made templates."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "AI: Cloud Providers and Your Own Keys",
        "content": [
          "**AFFiNE AI is a cloud feature.** On AFFiNE Cloud it is a paid add-on. On a self-hosted server an administrator turns on bring-your-own-key (BYOK) mode and adds provider keys.",
          "A local model server on your own network would count as a private endpoint. The pages read do not name Ollama or other local engines, and PromptQuorum did not test one."
        ],
        "columns": [
          "Setting",
          "What the docs say"
        ],
        "rows": [
          {
            "Setting": "Providers",
            "What the docs say": "OpenAI, Anthropic, Gemini; FAL for images"
          },
          {
            "Setting": "Writing and chat",
            "What the docs say": "Needs an OpenAI, Anthropic or Gemini key"
          },
          {
            "Setting": "Indexing, transcription",
            "What the docs say": "Needs a Gemini key stored on the server"
          },
          {
            "Setting": "Custom endpoints",
            "What the docs say": "OpenAI-compatible URLs, only if an admin allows"
          },
          {
            "Setting": "Private-network URLs",
            "What the docs say": "Off by default (`allowPrivateEndpoint`)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Local workspaces keep your documents on your device, but AI requests leave it.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The privacy policy says AI input data goes to a third-party AI provider and names OpenAI or Anthropic.",
          "The policy states that AI input data is not used to train, retrain or fine-tune foundation models.",
          "On a self-hosted server, the provider you configure receives your prompts under that provider's own terms.",
          "The server code is under a separate AFFiNE Enterprise Edition licence that ties production use to its terms; the pricing page says licensing depends on release and component. Read both before deploying for a team.",
          "The newest stable build is from 18 August 2026, while beta and canary builds ship more often."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AFFiNE vs. Alternatives",
        "content": [
          "These notes and knowledge tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "AFFiNE",
            "Pick it when": "You want docs, whiteboards and databases together",
            "Price": "Local free; Cloud from $6.75"
          },
          {
            "Tool": "[Atomic](/power-local-llm/atomic-review)",
            "Pick it when": "You want an AI-tagged Markdown knowledge base",
            "Price": "Free desktop, optional cloud"
          },
          {
            "Tool": "[SiYuan](/power-local-llm/siyuan-review)",
            "Pick it when": "You want a self-hosted, block-based workspace",
            "Price": "Core free, sync paid"
          },
          {
            "Tool": "[Logseq](/power-local-llm/logseq-review)",
            "Pick it when": "You want a local-first outliner",
            "Price": "Free, sync paid"
          },
          {
            "Tool": "[Trilium Notes](/power-local-llm/trilium-notes-review)",
            "Pick it when": "You want free notes with optional Ollama chat",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is AFFiNE free?",
            "a": "Local workspaces are free. AFFiNE Cloud has a free tier with 10 GB of storage and up to 3 members per workspace; paid plans and the AI add-on cost extra."
          },
          {
            "q": "Is AFFiNE open source?",
            "a": "The editor is MIT-licensed. The server code carries a separate enterprise licence, so it is source-available rather than plain MIT."
          },
          {
            "q": "Can I use my own AI model?",
            "a": "Self-hosters can add keys for OpenAI, Anthropic, Gemini or FAL. Custom OpenAI-compatible endpoints need an admin setting, and local engines are not named in the docs."
          },
          {
            "q": "Does it work offline?",
            "a": "Local workspaces are stored on your device, and the README describes AFFiNE as local-first. Sync, sharing and AI need a connection."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AFFiNE suits people who want a Notion- and Miro-style workspace with the option to keep data local or self-host it, and who accept that its AI uses cloud providers.",
          "The reservations: the AI is cloud-based, the server has a separate licence and the newest stable build is from August 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/toeverything/AFFiNE) — README and licence files.",
          "[Releases](https://github.com/toeverything/AFFiNE/releases) — version 0.27.4 and builds.",
          "[Self-host guide](https://docs.affine.pro/self-host-affine) — requirements and installation.",
          "[AI setup](https://docs.affine.pro/self-host-affine/administer/ai) — provider keys and endpoints.",
          "[Pricing](https://affine.pro/pricing) — plans.",
          "[Privacy policy](https://affine.pro/privacy) — AI data handling.",
          "[Terms](https://affine.pro/terms) — company address."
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
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/affine-review-hero-de.webp",
    "title": "AFFiNE Test: Local-First-Arbeitsbereich für Dokumente und Whiteboards",
    "seoTitle": "AFFiNE Test: Open-Source-Alternative zu Notion und Miro",
    "intro": "AFFiNE ist ein Open-Source-Arbeitsbereich, der Dokumente, Whiteboards und Datenbanken verbindet, mit lokalen Arbeitsbereichen und optionaler Cloud-Synchronisierung. Die KI-Funktionen laufen über Cloud-Anbieter. Dieser Test zeigt Downloads, Lizenzen, Selbsthosting, die KI-Anbindung und Alternativen.",
    "metaDescription": "AFFiNE ist ein Local-First-Arbeitsbereich für Dokumente und Whiteboards: MIT-Editor, separate Serverlizenz. Downloads, Selbsthosting, KI-Schlüssel, Preise.",
    "twitterDescription": "AFFiNE im Test: Local-First-Dokumente und Whiteboards, KI über Cloud-Anbieter. Quellen geprüft, nicht selbst getestet.",
    "audience": "Menschen, die einen Arbeitsbereich im Stil von Notion oder Miro wollen, der auf dem eigenen Gerät oder Server bleiben kann, und die Cloud-KI akzeptieren oder eigene API-Schlüssel einrichten können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "affine review",
    "targetKeywords": [
      "affine test",
      "affine selbst hosten",
      "affine ki",
      "notion alternative open source",
      "local first notiz app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AFFiNE ist ein Local-First-Arbeitsbereich für Dokumente, Whiteboards und Datenbanken, mit Desktop-, Mobil-, Web- und Selbsthosting-Version.** Die KI läuft nicht lokal: Sie ruft Cloud-Anbieter wie OpenAI, Anthropic oder Gemini auf. Dieser Test stützt sich auf Repository, Dokumentation und Richtlinien, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt AFFiNE KI-Modelle lokal aus?",
        "answer": "Nein. Dokumente und Arbeitsbereiche können auf Ihrem Gerät bleiben, doch die KI-Funktionen rufen Cloud-Anbieter wie OpenAI, Anthropic oder Gemini auf.",
        "bullets": [
          "Der Editor steht unter MIT-Lizenz; der Servercode hat eine eigene Enterprise-Lizenz.",
          "Lokale Arbeitsbereiche sind kostenlos; Cloud Pro ist ab 6,75 USD im Monat gelistet.",
          "Apps für macOS, Windows, Linux, iOS und Android, dazu Web-App und Docker."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "AFFiNE holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-affine"
      },
      {
        "label": "KI und eigene Schlüssel",
        "anchor": "ai-setup"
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
            "text": "AFFiNE ist ein Open-Source-Arbeitsbereich, der Dokumente, Whiteboards und Datenbanken in einer App vereint."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben Dokumente, zeichnen auf einer endlosen Fläche und planen in Tabellen; Ihre Daten können in lokalen Arbeitsbereichen bleiben."
          }
        ],
        "items": [
          "Apps für macOS, Windows und Linux sowie iOS, Android und eine Web-App.",
          "Lokale Arbeitsbereiche sind kostenlos; AFFiNE Cloud ergänzt Synchronisierung und Freigabe.",
          "KI-Schreiben, Chat und Bildfunktionen brauchen einen Cloud-Anbieter; Selbsthoster tragen eigene API-Schlüssel ein.",
          "Die stabile Version 0.27.4 erschien am 18. August 2026; neuere Beta- und Canary-Builds folgen oft.",
          "Selbsthosting braucht Docker, PostgreSQL und Redis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AFFiNE herunterladen",
        "content": [
          "**Laden Sie die Desktop-App von der offiziellen Download-Seite, installieren Sie die iOS- oder Android-App oder öffnen Sie die Web-App.** Stabile Desktop-Builds für macOS, Windows und Linux gibt es auch auf GitHub Releases."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[affine.pro](https://affine.pro)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download-Seite](https://affine.pro/download)"
          },
          {
            "Angebot": "Web-App",
            "Link": "[app.affine.pro](https://app.affine.pro)"
          },
          {
            "Angebot": "iOS",
            "Link": "[App-Store-Eintrag](https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980)"
          },
          {
            "Angebot": "Android",
            "Link": "[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=app.affine.pro)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[AFFiNE auf GitHub](https://github.com/toeverything/AFFiNE)"
          },
          {
            "Angebot": "Selbsthosting",
            "Link": "[Anleitung zum Selbsthosting](https://docs.affine.pro/self-host-affine)"
          },
          {
            "Angebot": "Tarife und Preise",
            "Link": "[Preisseite](https://affine.pro/pricing)"
          }
        ],
        "note": "Fürs Selbsthosting nennt die Doku etwa 1,5 GB freien Speicherplatz für den Server und empfiehlt 4 CPU-Kerne und 2 GB RAM für die Basisnutzung (4 GB bei großen Dokumenten)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "AFFiNE"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "AFFiNE": "0.27.4 (stabil)"
          },
          {
            "Merkmal": "Letztes Update",
            "AFFiNE": "21. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "AFFiNE": "MIT-Editor; Server unter AFFiNE-EE-Lizenz"
          },
          {
            "Merkmal": "Plattform",
            "AFFiNE": "macOS, Windows, Linux, iOS, Android, Web; Docker"
          },
          {
            "Merkmal": "KI",
            "AFFiNE": "Cloud-Anbieter; AFFiNE AI 8,9 USD im Monat, jährlich abgerechnet"
          },
          {
            "Merkmal": "Preis",
            "AFFiNE": "Lokal kostenlos; Cloud Pro ab 6,75 USD im Monat"
          },
          {
            "Merkmal": "Firma",
            "AFFiNE": "TOEVERYTHING PTE. LTD., Singapur"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-affine",
        "title": "Was AFFiNE macht",
        "content": [
          "**AFFiNE vereint Dokumente, ein endloses Whiteboard und Datenbanken in einem Arbeitsbereich.** Laut README können Blöcke wie formatierter Text, Haftnotizen, eingebettete Seiten, Datenbanken, Formen und Folien auf derselben Fläche liegen.",
          "Ein Arbeitsbereich kann rein lokal sein, über AFFiNE Cloud synchronisiert oder von Ihrem eigenen Server bereitgestellt werden. Das README nennt das Produkt Local-First: Ihre Daten bleiben auf Ihrer Festplatte, unabhängig von der Cloud.",
          "Zusammenarbeit in Echtzeit funktioniert im Web und in den Clients; außerdem bietet das Projekt fertige Vorlagen."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "KI: Cloud-Anbieter und eigene Schlüssel",
        "content": [
          "**AFFiNE AI ist eine Cloud-Funktion.** In AFFiNE Cloud ist sie ein kostenpflichtiges Zusatzpaket. Auf einem selbst gehosteten Server aktiviert ein Administrator den Bring-your-own-key-Modus (BYOK) und trägt Anbieterschlüssel ein.",
          "Ein lokaler Modellserver in Ihrem Netzwerk gälte als privater Endpunkt. Die gelesenen Seiten nennen weder Ollama noch andere lokale Engines, und PromptQuorum hat keinen getestet."
        ],
        "columns": [
          "Einstellung",
          "Laut Doku"
        ],
        "rows": [
          {
            "Einstellung": "Anbieter",
            "Laut Doku": "OpenAI, Anthropic, Gemini; FAL für Bilder"
          },
          {
            "Einstellung": "Schreiben und Chat",
            "Laut Doku": "Braucht einen Schlüssel von OpenAI, Anthropic oder Gemini"
          },
          {
            "Einstellung": "Indexierung, Transkription",
            "Laut Doku": "Braucht einen Gemini-Schlüssel auf dem Server"
          },
          {
            "Einstellung": "Eigene Endpunkte",
            "Laut Doku": "OpenAI-kompatible URLs, nur wenn ein Admin es erlaubt"
          },
          {
            "Einstellung": "URLs im privaten Netz",
            "Laut Doku": "Standardmäßig aus (`allowPrivateEndpoint`)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Lokale Arbeitsbereiche halten Ihre Dokumente auf Ihrem Gerät, doch KI-Anfragen verlassen es.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Laut Datenschutzerklärung gehen KI-Eingaben an einen externen KI-Anbieter; genannt werden OpenAI oder Anthropic.",
          "Die Erklärung sagt, dass KI-Eingaben nicht zum Training, Nachtrainieren oder Feinabstimmen von Basismodellen verwendet werden.",
          "Auf einem selbst gehosteten Server erhält der konfigurierte Anbieter Ihre Prompts nach seinen eigenen Bedingungen.",
          "Der Servercode steht unter einer eigenen AFFiNE-Enterprise-Edition-Lizenz, die den Produktivbetrieb an ihre Bedingungen knüpft; die Preisseite sagt, die Lizenz hänge von Version und Komponente ab. Lesen Sie beides, bevor Sie für ein Team einsetzen.",
          "Der neueste stabile Build stammt vom 18. August 2026, während Beta- und Canary-Builds häufiger erscheinen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AFFiNE im Vergleich mit Alternativen",
        "content": [
          "Diese Notiz- und Wissenswerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "AFFiNE",
            "Sinnvoll, wenn": "Sie Dokumente, Whiteboards und Datenbanken zusammen wollen",
            "Preis": "Lokal kostenlos; Cloud ab 6,75 USD"
          },
          {
            "Werkzeug": "[Atomic](/de/power-local-llm/atomic-review)",
            "Sinnvoll, wenn": "Sie eine Markdown-Wissensdatenbank mit KI-Tags wollen",
            "Preis": "Desktop kostenlos, Cloud optional"
          },
          {
            "Werkzeug": "[SiYuan](/de/power-local-llm/siyuan-review)",
            "Sinnvoll, wenn": "Sie einen selbst gehosteten, blockbasierten Arbeitsbereich wollen",
            "Preis": "Kern kostenlos, Sync bezahlt"
          },
          {
            "Werkzeug": "[Logseq](/de/power-local-llm/logseq-review)",
            "Sinnvoll, wenn": "Sie einen Local-First-Outliner wollen",
            "Preis": "Kostenlos, Sync bezahlt"
          },
          {
            "Werkzeug": "[Trilium Notes](/de/power-local-llm/trilium-notes-review)",
            "Sinnvoll, wenn": "Sie kostenlose Notizen mit optionalem Ollama-Chat wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist AFFiNE kostenlos?",
            "a": "Lokale Arbeitsbereiche sind kostenlos. AFFiNE Cloud hat eine kostenlose Stufe mit 10 GB Speicher und bis zu 3 Mitgliedern pro Arbeitsbereich; bezahlte Tarife und das KI-Zusatzpaket kosten extra."
          },
          {
            "q": "Ist AFFiNE Open Source?",
            "a": "Der Editor steht unter MIT-Lizenz. Der Servercode trägt eine eigene Enterprise-Lizenz und ist daher quelloffen einsehbar, aber nicht schlicht MIT."
          },
          {
            "q": "Kann ich ein eigenes KI-Modell nutzen?",
            "a": "Selbsthoster können Schlüssel für OpenAI, Anthropic, Gemini oder FAL eintragen. Eigene OpenAI-kompatible Endpunkte brauchen eine Admin-Einstellung, und lokale Engines nennt die Doku nicht."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Lokale Arbeitsbereiche liegen auf Ihrem Gerät, und das README beschreibt AFFiNE als Local-First. Synchronisierung, Freigabe und KI brauchen eine Verbindung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "AFFiNE passt zu Menschen, die einen Arbeitsbereich im Stil von Notion und Miro wollen, die Daten lokal halten oder selbst hosten möchten und akzeptieren, dass die KI Cloud-Anbieter nutzt.",
          "Die Vorbehalte: Die KI ist cloudbasiert, der Server hat eine eigene Lizenz und der neueste stabile Build stammt vom August 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/toeverything/AFFiNE) — README und Lizenzdateien.",
          "[Releases](https://github.com/toeverything/AFFiNE/releases) — Version 0.27.4 und Builds.",
          "[Self-host guide](https://docs.affine.pro/self-host-affine) — Anforderungen und Installation.",
          "[AI setup](https://docs.affine.pro/self-host-affine/administer/ai) — Anbieterschlüssel und Endpunkte.",
          "[Pricing](https://affine.pro/pricing) — Tarife.",
          "[Privacy policy](https://affine.pro/privacy) — Umgang mit KI-Daten.",
          "[Terms](https://affine.pro/terms) — Firmenadresse."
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
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/affine-review-hero-es.webp",
    "title": "Reseña de AFFiNE: espacio de documentos y pizarras con enfoque local",
    "seoTitle": "AFFiNE: alternativa open source a Notion y Miro",
    "intro": "AFFiNE es un espacio de trabajo de código abierto que reúne documentos, pizarras y bases de datos, con espacios locales y sincronización en la nube opcional. Sus funciones de IA pasan por proveedores en la nube. Esta reseña cubre descargas, licencias, autoalojamiento, cómo funciona la IA y qué herramientas de notas comparar.",
    "metaDescription": "AFFiNE es un espacio de documentos y pizarras local-first: editor MIT y licencia aparte para el servidor. Descargas, autoalojamiento, claves de IA y precios.",
    "twitterDescription": "Reseña de AFFiNE: documentos y pizarras local-first, IA mediante proveedores en la nube. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Personas que quieren un espacio de trabajo al estilo de Notion o Miro que pueda quedarse en su dispositivo o servidor, y que aceptan IA en la nube o pueden configurar sus propias claves de API.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "affine review",
    "targetKeywords": [
      "reseña affine",
      "affine autoalojado",
      "affine ia",
      "alternativa a notion open source",
      "app de notas local-first"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AFFiNE es un espacio local-first para documentos, pizarras y bases de datos, con versiones de escritorio, móvil, web y autoalojada.** Su IA no es local: llama a proveedores en la nube como OpenAI, Anthropic o Gemini. Esta reseña se basa en el repositorio, la documentación y las políticas, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿AFFiNE ejecuta modelos de IA en local?",
        "answer": "No. Los documentos y espacios pueden quedarse en tu dispositivo, pero las funciones de IA llaman a proveedores en la nube como OpenAI, Anthropic o Gemini.",
        "bullets": [
          "El editor usa licencia MIT; el código del servidor tiene una licencia empresarial aparte.",
          "Los espacios locales son gratis; Cloud Pro figura desde 6.75 USD al mes.",
          "Apps para macOS, Windows, Linux, iOS y Android, además de app web y Docker."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener AFFiNE",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-affine"
      },
      {
        "label": "IA y claves propias",
        "anchor": "ai-setup"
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
            "text": "AFFiNE es un espacio de trabajo de código abierto que une documentos, pizarras y bases de datos en una sola app."
          },
          {
            "type": "plain-terms",
            "text": "Escribes documentos, dibujas en un lienzo infinito y planificas en tablas, y tus datos pueden quedarse en espacios locales."
          }
        ],
        "items": [
          "Apps para macOS, Windows y Linux, además de iOS, Android y una app web.",
          "Los espacios locales son gratis; AFFiNE Cloud añade sincronización y uso compartido.",
          "Las funciones de IA para escribir, chatear y generar imágenes requieren un proveedor en la nube; quien autoaloja añade sus propias claves de API.",
          "La versión estable 0.27.4 salió el 18 de agosto de 2026; con frecuencia aparecen compilaciones beta y canary más nuevas.",
          "El autoalojamiento necesita Docker, PostgreSQL y Redis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener AFFiNE",
        "content": [
          "**Descarga la app de escritorio desde la página oficial de descargas, instala la app de iOS o Android o abre la app web.** Las compilaciones estables de escritorio para macOS, Windows y Linux también están en GitHub Releases."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[affine.pro](https://affine.pro)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Página de descargas](https://affine.pro/download)"
          },
          {
            "Elemento": "App web",
            "Enlace": "[app.affine.pro](https://app.affine.pro)"
          },
          {
            "Elemento": "iOS",
            "Enlace": "[Ficha de la App Store](https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980)"
          },
          {
            "Elemento": "Android",
            "Enlace": "[Ficha de Google Play](https://play.google.com/store/apps/details?id=app.affine.pro)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[AFFiNE en GitHub](https://github.com/toeverything/AFFiNE)"
          },
          {
            "Elemento": "Autoalojamiento",
            "Enlace": "[Guía de autoalojamiento](https://docs.affine.pro/self-host-affine)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[Página de precios](https://affine.pro/pricing)"
          }
        ],
        "note": "Para autoalojar, la documentación indica cerca de 1.5 GB de disco libre para el servidor y recomienda 4 núcleos de CPU y 2 GB de RAM para uso básico (4 GB con documentos grandes)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "AFFiNE"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "AFFiNE": "0.27.4 (estable)"
          },
          {
            "Atributo": "Última actualización",
            "AFFiNE": "21 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "AFFiNE": "Editor MIT; servidor con licencia AFFiNE EE"
          },
          {
            "Atributo": "Plataforma",
            "AFFiNE": "macOS, Windows, Linux, iOS, Android, web; Docker"
          },
          {
            "Atributo": "IA",
            "AFFiNE": "Proveedores en la nube; AFFiNE AI 8.9 USD al mes, facturado anualmente"
          },
          {
            "Atributo": "Precio",
            "AFFiNE": "Local gratis; Cloud Pro desde 6.75 USD al mes"
          },
          {
            "Atributo": "Empresa",
            "AFFiNE": "TOEVERYTHING PTE. LTD., Singapur"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-affine",
        "title": "Qué hace AFFiNE",
        "content": [
          "**AFFiNE reúne documentos, una pizarra infinita y bases de datos en un solo espacio.** Según el README, bloques como texto enriquecido, notas adhesivas, páginas incrustadas, bases de datos, formas y diapositivas pueden convivir en el mismo lienzo.",
          "Un espacio puede ser solo local, sincronizarse con AFFiNE Cloud o servirse desde tu propio servidor. El README define el producto como local-first: tus datos quedan en tu disco, con independencia de la nube.",
          "La colaboración en tiempo real funciona en la web y en los clientes, y el proyecto ofrece plantillas ya hechas."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "IA: proveedores en la nube y tus claves",
        "content": [
          "**AFFiNE AI es una función en la nube.** En AFFiNE Cloud es un complemento de pago. En un servidor autoalojado, un administrador activa el modo de claves propias (BYOK) y añade claves de proveedores.",
          "Un servidor de modelos local en tu red contaría como punto de conexión privado. Las páginas leídas no mencionan Ollama ni otros motores locales, y PromptQuorum no probó ninguno."
        ],
        "columns": [
          "Ajuste",
          "Según la documentación"
        ],
        "rows": [
          {
            "Ajuste": "Proveedores",
            "Según la documentación": "OpenAI, Anthropic, Gemini; FAL para imágenes"
          },
          {
            "Ajuste": "Escritura y chat",
            "Según la documentación": "Requiere clave de OpenAI, Anthropic o Gemini"
          },
          {
            "Ajuste": "Indexado, transcripción",
            "Según la documentación": "Requiere clave de Gemini guardada en el servidor"
          },
          {
            "Ajuste": "Puntos personalizados",
            "Según la documentación": "URL compatibles con OpenAI, solo si el admin lo permite"
          },
          {
            "Ajuste": "URL de red privada",
            "Según la documentación": "Desactivado por defecto (`allowPrivateEndpoint`)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Los espacios locales mantienen tus documentos en tu dispositivo, pero las solicitudes de IA salen de él.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La política de privacidad dice que los datos de entrada de IA van a un proveedor de IA externo y nombra a OpenAI o Anthropic.",
          "La política afirma que esos datos no se usan para entrenar, reentrenar ni ajustar modelos base.",
          "En un servidor autoalojado, el proveedor que configures recibe tus prompts bajo sus propios términos.",
          "El código del servidor tiene una licencia aparte, AFFiNE Enterprise Edition, que vincula el uso en producción a sus términos; la página de precios dice que la licencia depende de la versión y del componente. Lee ambas antes de desplegarlo para un equipo.",
          "La compilación estable más reciente es del 18 de agosto de 2026, mientras que las beta y canary salen con más frecuencia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AFFiNE frente a alternativas",
        "content": [
          "Estas herramientas de notas y conocimiento también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "AFFiNE",
            "Elígela si": "Quieres documentos, pizarras y bases de datos juntos",
            "Precio": "Local gratis; Cloud desde 6.75 USD"
          },
          {
            "Herramienta": "[Atomic](/es/power-local-llm/atomic-review)",
            "Elígela si": "Quieres una base de conocimiento Markdown con etiquetas de IA",
            "Precio": "Escritorio gratis, nube opcional"
          },
          {
            "Herramienta": "[SiYuan](/es/power-local-llm/siyuan-review)",
            "Elígela si": "Quieres un espacio autoalojado basado en bloques",
            "Precio": "Base gratis, sincronización de pago"
          },
          {
            "Herramienta": "[Logseq](/es/power-local-llm/logseq-review)",
            "Elígela si": "Quieres un organizador por esquemas local-first",
            "Precio": "Gratis, sincronización de pago"
          },
          {
            "Herramienta": "[Trilium Notes](/es/power-local-llm/trilium-notes-review)",
            "Elígela si": "Quieres notas gratis con chat opcional con Ollama",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿AFFiNE es gratis?",
            "a": "Los espacios locales son gratis. AFFiNE Cloud tiene un nivel gratuito con 10 GB de almacenamiento y hasta 3 miembros por espacio; los planes de pago y el complemento de IA cuestan aparte."
          },
          {
            "q": "¿AFFiNE es de código abierto?",
            "a": "El editor tiene licencia MIT. El código del servidor lleva una licencia empresarial aparte, así que su código es consultable pero no es simplemente MIT."
          },
          {
            "q": "¿Puedo usar mi propio modelo de IA?",
            "a": "Quien autoaloja puede añadir claves de OpenAI, Anthropic, Gemini o FAL. Los puntos de conexión propios compatibles con OpenAI requieren un ajuste de administrador, y la documentación no nombra motores locales."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "Los espacios locales se guardan en tu dispositivo y el README describe AFFiNE como local-first. La sincronización, el uso compartido y la IA necesitan conexión."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "AFFiNE encaja con quien quiere un espacio al estilo de Notion y Miro, con la opción de mantener los datos en local o autoalojarlo, y acepta que su IA use proveedores en la nube.",
          "Las reservas: la IA es en la nube, el servidor tiene una licencia aparte y la compilación estable más reciente es de agosto de 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/toeverything/AFFiNE) — README y archivos de licencia.",
          "[Releases](https://github.com/toeverything/AFFiNE/releases) — versión 0.27.4 y compilaciones.",
          "[Self-host guide](https://docs.affine.pro/self-host-affine) — requisitos e instalación.",
          "[AI setup](https://docs.affine.pro/self-host-affine/administer/ai) — claves de proveedores y puntos de conexión.",
          "[Pricing](https://affine.pro/pricing) — planes.",
          "[Privacy policy](https://affine.pro/privacy) — tratamiento de datos de IA.",
          "[Terms](https://affine.pro/terms) — dirección de la empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Búsqueda de conocimiento con IA local, comparada](/es/power-local-llm/local-llm-knowledge-retrieval-compared) — herramientas de notas y documentos lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/affine-review-hero-fr.webp",
    "title": "Test d’AFFiNE : espace de documents et tableaux blancs local-first",
    "seoTitle": "AFFiNE : alternative open source à Notion et Miro",
    "intro": "AFFiNE est un espace de travail open source qui réunit documents, tableaux blancs et bases de données, avec des espaces locaux et une synchronisation cloud facultative. Ses fonctions d’IA passent par des fournisseurs cloud. Ce test couvre les téléchargements, les licences, l’auto-hébergement, le fonctionnement de l’IA et les outils de notes à comparer.",
    "metaDescription": "AFFiNE est un espace de documents et tableaux blancs local-first : éditeur MIT, licence distincte pour le serveur. Téléchargements, auto-hébergement, clés d’IA, prix.",
    "twitterDescription": "Test d’AFFiNE : documents et tableaux blancs local-first, IA via des fournisseurs cloud. Sources vérifiées, pas d’essai pratique.",
    "audience": "Personnes qui veulent un espace de travail à la Notion ou Miro pouvant rester sur leur appareil ou leur serveur, et qui acceptent l’IA cloud ou savent configurer leurs propres clés d’API.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "affine review",
    "targetKeywords": [
      "test affine",
      "affine auto-hébergé",
      "affine ia",
      "alternative notion open source",
      "application de notes local-first"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AFFiNE est un espace local-first pour documents, tableaux blancs et bases de données, avec des versions bureau, mobile, web et auto-hébergée.** Son IA n’est pas locale : elle appelle des fournisseurs cloud comme OpenAI, Anthropic ou Gemini. Ce test s’appuie sur le dépôt, la documentation et les politiques, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "AFFiNE exécute-t-il des modèles d’IA en local ?",
        "answer": "Non. Les documents et espaces peuvent rester sur votre appareil, mais les fonctions d’IA appellent des fournisseurs cloud comme OpenAI, Anthropic ou Gemini.",
        "bullets": [
          "L’éditeur est sous licence MIT ; le code du serveur a une licence entreprise distincte.",
          "Les espaces locaux sont gratuits ; Cloud Pro est affiché à partir de 6.75 USD par mois.",
          "Applications pour macOS, Windows, Linux, iOS et Android, plus une appli web et Docker."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir AFFiNE",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-affine"
      },
      {
        "label": "IA et clés personnelles",
        "anchor": "ai-setup"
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
            "text": "AFFiNE est un espace de travail open source qui fusionne documents, tableaux blancs et bases de données dans une seule appli."
          },
          {
            "type": "plain-terms",
            "text": "Vous rédigez des documents, dessinez sur un canevas infini et planifiez dans des tableaux, et vos données peuvent rester dans des espaces locaux."
          }
        ],
        "items": [
          "Applications pour macOS, Windows et Linux, ainsi que iOS, Android et une appli web.",
          "Les espaces locaux sont gratuits ; AFFiNE Cloud ajoute la synchronisation et le partage.",
          "Les fonctions d’IA (rédaction, chat, images) exigent un fournisseur cloud ; les auto-hébergeurs ajoutent leurs propres clés d’API.",
          "La version stable 0.27.4 est sortie le 18 août 2026 ; des builds bêta et canary plus récents paraissent souvent.",
          "L’auto-hébergement nécessite Docker, PostgreSQL et Redis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir AFFiNE",
        "content": [
          "**Téléchargez l’appli de bureau depuis la page officielle de téléchargement, installez l’appli iOS ou Android, ou ouvrez l’appli web.** Les builds de bureau stables pour macOS, Windows et Linux sont aussi sur GitHub Releases."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[affine.pro](https://affine.pro)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Page de téléchargement](https://affine.pro/download)"
          },
          {
            "Élément": "Appli web",
            "Lien": "[app.affine.pro](https://app.affine.pro)"
          },
          {
            "Élément": "iOS",
            "Lien": "[Fiche App Store](https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980)"
          },
          {
            "Élément": "Android",
            "Lien": "[Fiche Google Play](https://play.google.com/store/apps/details?id=app.affine.pro)"
          },
          {
            "Élément": "Code source",
            "Lien": "[AFFiNE sur GitHub](https://github.com/toeverything/AFFiNE)"
          },
          {
            "Élément": "Auto-hébergement",
            "Lien": "[Guide d’auto-hébergement](https://docs.affine.pro/self-host-affine)"
          },
          {
            "Élément": "Offres et prix",
            "Lien": "[Page des tarifs](https://affine.pro/pricing)"
          }
        ],
        "note": "Pour l’auto-hébergement, la documentation indique environ 1.5 Go d’espace disque libre pour le serveur et recommande 4 cœurs de CPU et 2 Go de RAM pour un usage de base (4 Go pour de gros documents)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "AFFiNE"
        ],
        "rows": [
          {
            "Critère": "Version",
            "AFFiNE": "0.27.4 (stable)"
          },
          {
            "Critère": "Dernière mise à jour",
            "AFFiNE": "21 décembre 2026"
          },
          {
            "Critère": "Licence",
            "AFFiNE": "Éditeur MIT ; serveur sous licence AFFiNE EE"
          },
          {
            "Critère": "Plateforme",
            "AFFiNE": "macOS, Windows, Linux, iOS, Android, web ; Docker"
          },
          {
            "Critère": "IA",
            "AFFiNE": "Fournisseurs cloud ; AFFiNE AI 8.9 USD par mois, facturé annuellement"
          },
          {
            "Critère": "Prix",
            "AFFiNE": "Local gratuit ; Cloud Pro dès 6.75 USD par mois"
          },
          {
            "Critère": "Entreprise",
            "AFFiNE": "TOEVERYTHING PTE. LTD., Singapour"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-affine",
        "title": "Ce que fait AFFiNE",
        "content": [
          "**AFFiNE réunit documents, tableau blanc infini et bases de données dans un même espace.** Selon le README, des blocs comme le texte enrichi, les notes adhésives, les pages intégrées, les bases de données, les formes et les diapositives peuvent cohabiter sur le même canevas.",
          "Un espace peut être uniquement local, synchronisé via AFFiNE Cloud ou servi depuis votre propre serveur. Le README qualifie le produit de local-first : vos données restent sur votre disque, indépendamment du cloud.",
          "La collaboration en temps réel fonctionne sur le web et dans les clients, et le projet propose des modèles prêts à l’emploi."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "IA : fournisseurs cloud et clés personnelles",
        "content": [
          "**AFFiNE AI est une fonction cloud.** Sur AFFiNE Cloud, c’est une option payante. Sur un serveur auto-hébergé, un administrateur active le mode « apportez votre clé » (BYOK) et ajoute des clés de fournisseurs.",
          "Un serveur de modèles local sur votre réseau compterait comme point d’accès privé. Les pages lues ne citent ni Ollama ni d’autres moteurs locaux, et PromptQuorum n’en a testé aucun."
        ],
        "columns": [
          "Réglage",
          "Selon la documentation"
        ],
        "rows": [
          {
            "Réglage": "Fournisseurs",
            "Selon la documentation": "OpenAI, Anthropic, Gemini ; FAL pour les images"
          },
          {
            "Réglage": "Rédaction et chat",
            "Selon la documentation": "Exige une clé OpenAI, Anthropic ou Gemini"
          },
          {
            "Réglage": "Indexation, transcription",
            "Selon la documentation": "Exige une clé Gemini stockée sur le serveur"
          },
          {
            "Réglage": "Points d’accès perso",
            "Selon la documentation": "URL compatibles OpenAI, si un admin l’autorise"
          },
          {
            "Réglage": "URL en réseau privé",
            "Selon la documentation": "Désactivé par défaut (`allowPrivateEndpoint`)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Les espaces locaux gardent vos documents sur votre appareil, mais les requêtes d’IA le quittent.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "La politique de confidentialité indique que les données saisies pour l’IA vont à un fournisseur d’IA tiers et cite OpenAI ou Anthropic.",
          "Elle précise que ces données ne servent pas à entraîner, réentraîner ni affiner des modèles de base.",
          "Sur un serveur auto-hébergé, le fournisseur que vous configurez reçoit vos prompts selon ses propres conditions.",
          "Le code du serveur relève d’une licence distincte, AFFiNE Enterprise Edition, qui lie l’usage en production à ses conditions ; la page des tarifs indique que la licence dépend de la version et du composant. Lisez les deux avant un déploiement pour une équipe.",
          "Le build stable le plus récent date du 18 août 2026, alors que les builds bêta et canary sortent plus souvent."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AFFiNE face aux alternatives",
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
            "Outil": "AFFiNE",
            "À choisir si": "Vous voulez documents, tableaux blancs et bases de données ensemble",
            "Prix": "Local gratuit ; Cloud dès 6.75 USD"
          },
          {
            "Outil": "[Atomic](/fr/power-local-llm/atomic-review)",
            "À choisir si": "Vous voulez une base Markdown avec étiquettes d’IA",
            "Prix": "Bureau gratuit, cloud facultatif"
          },
          {
            "Outil": "[SiYuan](/fr/power-local-llm/siyuan-review)",
            "À choisir si": "Vous voulez un espace auto-hébergé fondé sur des blocs",
            "Prix": "Cœur gratuit, synchro payante"
          },
          {
            "Outil": "[Logseq](/fr/power-local-llm/logseq-review)",
            "À choisir si": "Vous voulez un outliner local-first",
            "Prix": "Gratuit, synchro payante"
          },
          {
            "Outil": "[Trilium Notes](/fr/power-local-llm/trilium-notes-review)",
            "À choisir si": "Vous voulez des notes gratuites avec chat Ollama facultatif",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "AFFiNE est-il gratuit ?",
            "a": "Les espaces locaux sont gratuits. AFFiNE Cloud propose une offre gratuite avec 10 Go de stockage et jusqu’à 3 membres par espace ; les offres payantes et l’option d’IA sont en supplément."
          },
          {
            "q": "AFFiNE est-il open source ?",
            "a": "L’éditeur est sous licence MIT. Le code du serveur porte une licence entreprise distincte : il est consultable, mais ce n’est pas du simple MIT."
          },
          {
            "q": "Puis-je utiliser mon propre modèle d’IA ?",
            "a": "Les auto-hébergeurs peuvent ajouter des clés OpenAI, Anthropic, Gemini ou FAL. Les points d’accès personnalisés compatibles OpenAI demandent un réglage d’administrateur, et la documentation ne cite pas de moteurs locaux."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Les espaces locaux sont stockés sur votre appareil et le README décrit AFFiNE comme local-first. La synchronisation, le partage et l’IA exigent une connexion."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AFFiNE convient à ceux qui veulent un espace à la Notion et Miro, avec la possibilité de garder les données en local ou de l’auto-héberger, et qui acceptent que son IA passe par des fournisseurs cloud.",
          "Les réserves : l’IA est dans le cloud, le serveur a une licence distincte et le build stable le plus récent date d’août 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/toeverything/AFFiNE) — README et fichiers de licence.",
          "[Releases](https://github.com/toeverything/AFFiNE/releases) — version 0.27.4 et builds.",
          "[Self-host guide](https://docs.affine.pro/self-host-affine) — prérequis et installation.",
          "[AI setup](https://docs.affine.pro/self-host-affine/administer/ai) — clés de fournisseurs et points d’accès.",
          "[Pricing](https://affine.pro/pricing) — offres.",
          "[Privacy policy](https://affine.pro/privacy) — traitement des données d’IA.",
          "[Terms](https://affine.pro/terms) — adresse de l’entreprise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Recherche de connaissances en IA locale : comparatif](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) — outils de notes et de documents côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/affine-review-hero-ja.webp",
    "title": "AFFiNEレビュー：ローカルファーストの文書・ホワイトボード環境",
    "seoTitle": "AFFiNEレビュー：NotionとMiroのオープンソース代替",
    "intro": "AFFiNEは、文書・ホワイトボード・データベースを一つにまとめたオープンソースのワークスペースです。ローカルのワークスペースと任意のクラウド同期に対応し、AI機能はクラウド事業者を経由します。このレビューでは、ダウンロード、ライセンス、セルフホスト、AIの仕組み、比較対象を整理します。",
    "metaDescription": "AFFiNEはローカルファーストの文書・ホワイトボード環境です。エディタはMIT、サーバーは別ライセンス。ダウンロード、セルフホスト、AIキー、料金、代替ツールを解説します。",
    "twitterDescription": "AFFiNEレビュー：ローカルファーストの文書とホワイトボード、AIはクラウド経由。出典を確認済みで、実機テストはしていません。",
    "audience": "NotionやMiroのようなワークスペースを自分の端末やサーバーに置きたい方で、クラウドAIを許容するか、自分のAPIキーを設定できる方向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "affine review",
    "targetKeywords": [
      "AFFiNE レビュー",
      "AFFiNE セルフホスト",
      "AFFiNE AI",
      "Notion 代替 オープンソース",
      "ローカルファースト メモアプリ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AFFiNEは、文書・ホワイトボード・データベースのためのローカルファーストなワークスペースで、デスクトップ、モバイル、Web、セルフホスト版があります。** AIはローカルではなく、OpenAI、Anthropic、Geminiなどのクラウド事業者を呼び出します。このレビューはリポジトリ、ドキュメント、各種ポリシーに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "AFFiNEはAIモデルをローカルで実行しますか？",
        "answer": "いいえ。文書やワークスペースは端末に置けますが、AI機能はOpenAI、Anthropic、Geminiなどのクラウド事業者を呼び出します。",
        "bullets": [
          "エディタはMITライセンス、サーバーコードは別のエンタープライズライセンスです。",
          "ローカルのワークスペースは無料で、クラウドのProは月額6.75ドルからと表示されています。",
          "macOS、Windows、Linux、iOS、Androidのアプリに加え、Webアプリとdockerがあります。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "AFFiNEの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-affine"
      },
      {
        "label": "AIと自分のキー",
        "anchor": "ai-setup"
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
            "text": "AFFiNEは、文書・ホワイトボード・データベースを一つのアプリにまとめたオープンソースのワークスペースです。"
          },
          {
            "type": "plain-terms",
            "text": "文書を書き、無限のキャンバスに描き、表で計画でき、データはローカルのワークスペースに置けます。"
          }
        ],
        "items": [
          "macOS、Windows、Linux向けのアプリに加え、iOS、Android、Webアプリがあります。",
          "ローカルのワークスペースは無料で、AFFiNE Cloudは同期と共有を追加します。",
          "AIの文章作成、チャット、画像機能にはクラウド事業者が必要で、セルフホストでは自分のAPIキーを追加します。",
          "安定版0.27.4は2026年8月18日に公開され、新しいベータ版やcanary版は頻繁に出ています。",
          "セルフホストにはDocker、PostgreSQL、Redisが必要です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AFFiNEの入手",
        "content": [
          "**公式のダウンロードページからデスクトップアプリを入手するか、iOS／Androidアプリを入れるか、Webアプリを開きます。** macOS、Windows、Linuxの安定版デスクトップビルドはGitHub Releasesにもあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[affine.pro](https://affine.pro)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロードページ](https://affine.pro/download)"
          },
          {
            "項目": "Webアプリ",
            "リンク": "[app.affine.pro](https://app.affine.pro)"
          },
          {
            "項目": "iOS",
            "リンク": "[App Storeの掲載ページ](https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980)"
          },
          {
            "項目": "Android",
            "リンク": "[Google Playの掲載ページ](https://play.google.com/store/apps/details?id=app.affine.pro)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのAFFiNE](https://github.com/toeverything/AFFiNE)"
          },
          {
            "項目": "セルフホスト",
            "リンク": "[セルフホストガイド](https://docs.affine.pro/self-host-affine)"
          },
          {
            "項目": "プランと料金",
            "リンク": "[料金ページ](https://affine.pro/pricing)"
          }
        ],
        "note": "セルフホストでは、ドキュメントがサーバー用に約1.5 GBの空き容量を挙げ、基本的な利用に4コアCPUと2 GB RAM（大きな文書では4 GB）を推奨しています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "AFFiNE"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "AFFiNE": "0.27.4（安定版）"
          },
          {
            "項目": "最終更新",
            "AFFiNE": "2026年12月21日"
          },
          {
            "項目": "ライセンス",
            "AFFiNE": "エディタはMIT、サーバーはAFFiNE EEライセンス"
          },
          {
            "項目": "対応環境",
            "AFFiNE": "macOS、Windows、Linux、iOS、Android、Web、Docker"
          },
          {
            "項目": "AI",
            "AFFiNE": "クラウド事業者経由。AFFiNE AIは月額8.9ドル（年払い）"
          },
          {
            "項目": "料金",
            "AFFiNE": "ローカルは無料、Cloud Proは月額6.75ドルから"
          },
          {
            "項目": "運営会社",
            "AFFiNE": "TOEVERYTHING PTE. LTD.（シンガポール）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-affine",
        "title": "AFFiNEでできること",
        "content": [
          "**AFFiNEは、文書、無限のホワイトボード、データベースを一つのワークスペースに収めます。** READMEによると、リッチテキスト、付箋、埋め込みページ、データベース、図形、スライドなどのブロックを同じキャンバスに置けます。",
          "ワークスペースは、ローカルのみ、AFFiNE Cloud経由の同期、自分のサーバーからの提供のいずれにもできます。READMEはローカルファーストをうたい、データはクラウドとは別に自分のディスクに置かれると説明しています。",
          "リアルタイムの共同編集はWebとクライアントで使え、すぐ使えるテンプレートも用意されています。"
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "AI：クラウド事業者と自分のキー",
        "content": [
          "**AFFiNE AIはクラウド機能です。** AFFiNE Cloudでは有料のアドオンで、セルフホストのサーバーでは管理者が自分のキーを使うBYOKモードを有効にし、事業者のキーを追加します。",
          "自分のネットワーク内のローカルモデルサーバーは、プライベートエンドポイントに当たります。確認したページにはOllamaなどのローカルエンジンの記載がなく、PromptQuorumも試していません。"
        ],
        "columns": [
          "設定",
          "ドキュメントの記載"
        ],
        "rows": [
          {
            "設定": "事業者",
            "ドキュメントの記載": "OpenAI、Anthropic、Gemini、画像はFAL"
          },
          {
            "設定": "文章作成とチャット",
            "ドキュメントの記載": "OpenAI、Anthropic、Geminiのキーが必要"
          },
          {
            "設定": "索引化・文字起こし",
            "ドキュメントの記載": "サーバー保存のGeminiキーが必要"
          },
          {
            "設定": "カスタムエンドポイント",
            "ドキュメントの記載": "OpenAI互換URL。管理者が許可した場合のみ"
          },
          {
            "設定": "プライベートネットワークURL",
            "ドキュメントの記載": "初期状態はオフ（`allowPrivateEndpoint`）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ローカルのワークスペースでは文書は端末に残りますが、AIへのリクエストは端末の外に出ます。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "プライバシーポリシーは、AIへの入力データが外部のAI事業者に送られると述べ、OpenAIまたはAnthropicを挙げています。",
          "ポリシーは、AI入力データを基盤モデルの学習、再学習、微調整に使わないと明記しています。",
          "セルフホストのサーバーでは、設定した事業者がそのプロバイダー自身の規約に基づいてプロンプトを受け取ります。",
          "サーバーコードは別のAFFiNE Enterprise Editionライセンスの対象で、本番利用をその条件に結びつけています。料金ページは、ライセンスはリリースとコンポーネントで異なると述べています。チームで導入する前に両方をお読みください。",
          "最新の安定版ビルドは2026年8月18日のもので、ベータ版とcanary版はそれより頻繁に出ています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AFFiNEと代替ツールの比較",
        "content": [
          "ディレクトリには、次のメモ・ナレッジツールも掲載されています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "ツール": "AFFiNE",
            "選ぶ場面": "文書、ホワイトボード、データベースをまとめたい",
            "料金": "ローカル無料、Cloudは6.75ドルから"
          },
          {
            "ツール": "[Atomic](/ja/power-local-llm/atomic-review)",
            "選ぶ場面": "AIでタグ付けするMarkdownの知識ベースがほしい",
            "料金": "デスクトップ無料、クラウドは任意"
          },
          {
            "ツール": "[SiYuan](/ja/power-local-llm/siyuan-review)",
            "選ぶ場面": "セルフホストできるブロック型の環境がほしい",
            "料金": "基本無料、同期は有料"
          },
          {
            "ツール": "[Logseq](/ja/power-local-llm/logseq-review)",
            "選ぶ場面": "ローカルファーストのアウトライナーがほしい",
            "料金": "無料、同期は有料"
          },
          {
            "ツール": "[Trilium Notes](/ja/power-local-llm/trilium-notes-review)",
            "選ぶ場面": "無料のメモとOllamaチャット（任意）がほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AFFiNEは無料ですか？",
            "a": "ローカルのワークスペースは無料です。AFFiNE Cloudには、ストレージ10 GB、1ワークスペースあたり最大3メンバーの無料枠があり、有料プランとAIアドオンは別料金です。"
          },
          {
            "q": "AFFiNEはオープンソースですか？",
            "a": "エディタはMITライセンスです。サーバーコードは別のエンタープライズライセンスで、ソースは公開されていますが単純なMITではありません。"
          },
          {
            "q": "自分のAIモデルを使えますか？",
            "a": "セルフホストでは、OpenAI、Anthropic、Gemini、FALのキーを追加できます。OpenAI互換のカスタムエンドポイントは管理者設定が必要で、ドキュメントにローカルエンジンの記載はありません。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "ローカルのワークスペースは端末に保存され、READMEはAFFiNEをローカルファーストと説明しています。同期、共有、AIには接続が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "AFFiNEは、NotionやMiroのようなワークスペースを使いつつ、データをローカルに置くかセルフホストする選択肢がほしく、AIがクラウド事業者を使うことを受け入れられる方に向いています。",
          "留意点は、AIがクラウド型であること、サーバーが別ライセンスであること、最新の安定版が2026年8月のものであることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/toeverything/AFFiNE) — READMEとライセンスファイル。",
          "[Releases](https://github.com/toeverything/AFFiNE/releases) — バージョン0.27.4とビルド。",
          "[Self-host guide](https://docs.affine.pro/self-host-affine) — 要件とインストール。",
          "[AI setup](https://docs.affine.pro/self-host-affine/administer/ai) — 事業者キーとエンドポイント。",
          "[Pricing](https://affine.pro/pricing) — プラン。",
          "[Privacy policy](https://affine.pro/privacy) — AIデータの扱い。",
          "[Terms](https://affine.pro/terms) — 会社の所在地。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIのナレッジ検索ツール比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared) — メモ・文書ツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/affine-review-hero-zh.webp",
    "title": "AFFiNE 评测：本地优先的文档与白板工作区",
    "seoTitle": "AFFiNE 评测：Notion 与 Miro 的开源替代",
    "intro": "AFFiNE 是一款开源工作区，把文档、白板和数据库放在一起，支持本地工作区和可选的云同步。它的 AI 功能通过云端服务商运行。本文介绍下载、许可证、自托管、AI 的工作方式以及可对比的笔记工具。",
    "metaDescription": "AFFiNE 是本地优先的文档与白板工作区：编辑器为 MIT，服务器另有许可证。下载、自托管、AI 密钥、价格与同类工具一文讲清。",
    "twitterDescription": "AFFiNE 评测：本地优先的文档与白板，AI 经由云端服务商。已核对来源，未亲自上手测试。",
    "audience": "想要 Notion 或 Miro 式工作区、希望数据留在自己设备或服务器上的用户，需接受云端 AI 或能自行配置 API 密钥。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "affine review",
    "targetKeywords": [
      "AFFiNE 评测",
      "AFFiNE 自托管",
      "AFFiNE AI",
      "开源 Notion 替代",
      "本地优先 笔记应用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AFFiNE 是面向文档、白板和数据库的本地优先工作区，提供桌面、移动、网页和自托管版本。** 它的 AI 并非本地运行，而是调用 OpenAI、Anthropic 或 Gemini 等云端服务商。本文依据代码仓库、文档和政策撰写，未亲自上手测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "AFFiNE 会在本地运行 AI 模型吗？",
        "answer": "不会。文档和工作区可以留在你的设备上，但 AI 功能会调用 OpenAI、Anthropic 或 Gemini 等云端服务商。",
        "bullets": [
          "编辑器采用 MIT 许可证；服务器代码另有企业版许可证。",
          "本地工作区免费；云端 Pro 标价为每月 6.75 美元起。",
          "提供 macOS、Windows、Linux、iOS 和 Android 应用，另有网页版和 Docker。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 AFFiNE",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-affine"
      },
      {
        "label": "AI 与自备密钥",
        "anchor": "ai-setup"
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
            "text": "AFFiNE 是一款开源工作区，把文档、白板和数据库合并在一个应用里。"
          },
          {
            "type": "plain-terms",
            "text": "你可以写文档、在无限画布上绘制、用表格做规划，数据可以保留在本地工作区。"
          }
        ],
        "items": [
          "提供 macOS、Windows 和 Linux 应用，以及 iOS、Android 和网页版。",
          "本地工作区免费；AFFiNE Cloud 增加同步与分享。",
          "AI 写作、聊天和图像功能需要云端服务商；自托管用户自行添加 API 密钥。",
          "稳定版 0.27.4 发布于 2026 年 8 月 18 日；更新的 beta 与 canary 构建经常出现。",
          "自托管需要 Docker、PostgreSQL 和 Redis。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 AFFiNE",
        "content": [
          "**从官方下载页获取桌面应用，安装 iOS 或 Android 应用，或直接打开网页版。** macOS、Windows 和 Linux 的稳定版桌面构建也可在 GitHub Releases 找到。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[affine.pro](https://affine.pro)"
          },
          {
            "项目": "下载",
            "链接": "[下载页面](https://affine.pro/download)"
          },
          {
            "项目": "网页版",
            "链接": "[app.affine.pro](https://app.affine.pro)"
          },
          {
            "项目": "iOS",
            "链接": "[App Store 页面](https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980)"
          },
          {
            "项目": "Android",
            "链接": "[Google Play 页面](https://play.google.com/store/apps/details?id=app.affine.pro)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 AFFiNE](https://github.com/toeverything/AFFiNE)"
          },
          {
            "项目": "自托管",
            "链接": "[自托管指南](https://docs.affine.pro/self-host-affine)"
          },
          {
            "项目": "方案与价格",
            "链接": "[价格页面](https://affine.pro/pricing)"
          }
        ],
        "note": "自托管方面，文档列出服务器约需 1.5 GB 可用磁盘空间，并建议基础使用配 4 核 CPU 和 2 GB 内存（大文档需 4 GB）。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "AFFiNE"
        ],
        "rows": [
          {
            "项目": "版本",
            "AFFiNE": "0.27.4（稳定版）"
          },
          {
            "项目": "最近更新",
            "AFFiNE": "2026 年 12 月 21 日"
          },
          {
            "项目": "许可证",
            "AFFiNE": "编辑器 MIT；服务器采用 AFFiNE EE 许可证"
          },
          {
            "项目": "平台",
            "AFFiNE": "macOS、Windows、Linux、iOS、Android、网页；Docker"
          },
          {
            "项目": "AI",
            "AFFiNE": "云端服务商；AFFiNE AI 每月 8.9 美元，按年计费"
          },
          {
            "项目": "价格",
            "AFFiNE": "本地免费；云端 Pro 每月 6.75 美元起"
          },
          {
            "项目": "公司",
            "AFFiNE": "TOEVERYTHING PTE. LTD.，新加坡"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-affine",
        "title": "AFFiNE 能做什么",
        "content": [
          "**AFFiNE 把文档、无限白板和数据库放进同一个工作区。** 据 README，富文本、便签、嵌入页面、数据库、形状和幻灯片等块可以放在同一块画布上。",
          "工作区可以只在本地，也可以通过 AFFiNE Cloud 同步，或由你自己的服务器提供。README 称其为本地优先：数据保存在你自己的磁盘上，不依赖云。",
          "网页和客户端支持实时协作，项目还提供现成的模板。"
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "AI：云端服务商与自备密钥",
        "content": [
          "**AFFiNE AI 是云端功能。** 在 AFFiNE Cloud 上它是付费附加项；在自托管服务器上，管理员开启自带密钥（BYOK）模式并添加服务商密钥。",
          "你自己网络里的本地模型服务器会被视为私有端点。所读页面没有提到 Ollama 或其他本地引擎，PromptQuorum 也未测试。"
        ],
        "columns": [
          "设置",
          "文档说明"
        ],
        "rows": [
          {
            "设置": "服务商",
            "文档说明": "OpenAI、Anthropic、Gemini；图像用 FAL"
          },
          {
            "设置": "写作与聊天",
            "文档说明": "需要 OpenAI、Anthropic 或 Gemini 密钥"
          },
          {
            "设置": "索引、转录",
            "文档说明": "需要存放在服务器上的 Gemini 密钥"
          },
          {
            "设置": "自定义端点",
            "文档说明": "兼容 OpenAI 的 URL，需管理员允许"
          },
          {
            "设置": "私有网络 URL",
            "文档说明": "默认关闭（`allowPrivateEndpoint`）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**本地工作区让文档留在你的设备上，但 AI 请求会离开设备。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "隐私政策称，AI 输入数据会发送给第三方 AI 服务商，并提到 OpenAI 或 Anthropic。",
          "政策声明，AI 输入数据不会用于训练、再训练或微调基础模型。",
          "在自托管服务器上，你配置的服务商会按其自身条款接收你的提示词。",
          "服务器代码适用单独的 AFFiNE Enterprise Edition 许可证，该许可证把生产使用与其条款挂钩；价格页称许可取决于版本和组件。为团队部署前请两者都读。",
          "最新的稳定版构建来自 2026 年 8 月 18 日，而 beta 和 canary 构建更新更频繁。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AFFiNE 与同类工具对比",
        "content": [
          "以下笔记与知识工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "AFFiNE",
            "适合场景": "想把文档、白板和数据库放在一起",
            "价格": "本地免费；云端 6.75 美元起"
          },
          {
            "工具": "[Atomic](/zh/power-local-llm/atomic-review)",
            "适合场景": "想要用 AI 打标签的 Markdown 知识库",
            "价格": "桌面免费，云端可选"
          },
          {
            "工具": "[SiYuan](/zh/power-local-llm/siyuan-review)",
            "适合场景": "想要可自托管的块式工作区",
            "价格": "核心免费，同步付费"
          },
          {
            "工具": "[Logseq](/zh/power-local-llm/logseq-review)",
            "适合场景": "想要本地优先的大纲笔记",
            "价格": "免费，同步付费"
          },
          {
            "工具": "[Trilium Notes](/zh/power-local-llm/trilium-notes-review)",
            "适合场景": "想要免费笔记并可选 Ollama 聊天",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "AFFiNE 免费吗？",
            "a": "本地工作区免费。AFFiNE Cloud 有免费档，提供 10 GB 存储，每个工作区最多 3 名成员；付费方案和 AI 附加项另收费。"
          },
          {
            "q": "AFFiNE 是开源的吗？",
            "a": "编辑器采用 MIT 许可证。服务器代码另有企业版许可证，因此源码可查看，但并非单纯的 MIT。"
          },
          {
            "q": "能用自己的 AI 模型吗？",
            "a": "自托管用户可以添加 OpenAI、Anthropic、Gemini 或 FAL 的密钥。自定义的 OpenAI 兼容端点需要管理员设置，文档中没有提到本地引擎。"
          },
          {
            "q": "可以离线使用吗？",
            "a": "本地工作区保存在你的设备上，README 把 AFFiNE 描述为本地优先。同步、分享和 AI 需要联网。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "AFFiNE 适合想要 Notion 与 Miro 式工作区、希望数据留在本地或自托管、并能接受其 AI 使用云端服务商的用户。",
          "需要注意：AI 基于云端，服务器另有许可证，最新稳定版构建来自 2026 年 8 月。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/toeverything/AFFiNE) — README 与许可证文件。",
          "[Releases](https://github.com/toeverything/AFFiNE/releases) — 0.27.4 版本与构建。",
          "[Self-host guide](https://docs.affine.pro/self-host-affine) — 要求与安装。",
          "[AI setup](https://docs.affine.pro/self-host-affine/administer/ai) — 服务商密钥与端点。",
          "[Pricing](https://affine.pro/pricing) — 方案。",
          "[Privacy policy](https://affine.pro/privacy) — AI 数据处理。",
          "[Terms](https://affine.pro/terms) — 公司地址。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 知识检索工具对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared) — 笔记与文档工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/affine-review-hero-pt.webp",
    "title": "Análise do AFFiNE: espaço local-first para documentos e quadros brancos",
    "seoTitle": "AFFiNE: alternativa open source ao Notion e ao Miro",
    "intro": "O AFFiNE é um espaço de trabalho de código aberto que reúne documentos, quadros brancos e bancos de dados, com espaços locais e sincronização opcional na nuvem. Os recursos de IA passam por provedores na nuvem. Esta análise cobre downloads, licenças, hospedagem própria, como a IA funciona e quais ferramentas de notas comparar.",
    "metaDescription": "O AFFiNE é um espaço local-first de documentos e quadros brancos: editor MIT e licença separada para o servidor. Downloads, hospedagem própria, chaves de IA e preços.",
    "twitterDescription": "Análise do AFFiNE: documentos e quadros brancos local-first, IA por provedores na nuvem. Fontes conferidas, sem teste prático.",
    "audience": "Pessoas que querem um espaço de trabalho no estilo Notion ou Miro que possa ficar no próprio dispositivo ou servidor, e que aceitam IA na nuvem ou sabem configurar suas próprias chaves de API.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "affine review",
    "targetKeywords": [
      "análise affine",
      "affine hospedagem própria",
      "affine ia",
      "alternativa ao notion open source",
      "app de notas local-first"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O AFFiNE é um espaço local-first para documentos, quadros brancos e bancos de dados, com versões para desktop, celular, web e hospedagem própria.** A IA dele não é local: chama provedores na nuvem como OpenAI, Anthropic ou Gemini. Esta análise se baseia no repositório, na documentação e nas políticas, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O AFFiNE executa modelos de IA localmente?",
        "answer": "Não. Documentos e espaços podem ficar no seu dispositivo, mas os recursos de IA chamam provedores na nuvem como OpenAI, Anthropic ou Gemini.",
        "bullets": [
          "O editor usa licença MIT; o código do servidor tem uma licença empresarial separada.",
          "Os espaços locais são gratuitos; o Cloud Pro aparece a partir de 6.75 USD por mês.",
          "Apps para macOS, Windows, Linux, iOS e Android, além de app web e Docker."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o AFFiNE",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-affine"
      },
      {
        "label": "IA e chaves próprias",
        "anchor": "ai-setup"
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
            "text": "O AFFiNE é um espaço de trabalho de código aberto que junta documentos, quadros brancos e bancos de dados em um só app."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve documentos, desenha em uma tela infinita e planeja em tabelas, e seus dados podem ficar em espaços locais."
          }
        ],
        "items": [
          "Apps para macOS, Windows e Linux, além de iOS, Android e um app web.",
          "Os espaços locais são gratuitos; o AFFiNE Cloud acrescenta sincronização e compartilhamento.",
          "Os recursos de IA para escrever, conversar e gerar imagens exigem um provedor na nuvem; quem hospeda por conta própria adiciona suas chaves de API.",
          "A versão estável 0.27.4 saiu em 18 de agosto de 2026; builds beta e canary mais novos aparecem com frequência.",
          "A hospedagem própria exige Docker, PostgreSQL e Redis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o AFFiNE",
        "content": [
          "**Baixe o app de desktop na página oficial de downloads, instale o app de iOS ou Android ou abra o app web.** Os builds estáveis de desktop para macOS, Windows e Linux também estão no GitHub Releases."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[affine.pro](https://affine.pro)"
          },
          {
            "Item": "Download",
            "Link": "[Página de downloads](https://affine.pro/download)"
          },
          {
            "Item": "App web",
            "Link": "[app.affine.pro](https://app.affine.pro)"
          },
          {
            "Item": "iOS",
            "Link": "[Página na App Store](https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980)"
          },
          {
            "Item": "Android",
            "Link": "[Página no Google Play](https://play.google.com/store/apps/details?id=app.affine.pro)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[AFFiNE no GitHub](https://github.com/toeverything/AFFiNE)"
          },
          {
            "Item": "Hospedagem própria",
            "Link": "[Guia de hospedagem própria](https://docs.affine.pro/self-host-affine)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[Página de preços](https://affine.pro/pricing)"
          }
        ],
        "note": "Para hospedar por conta própria, a documentação cita cerca de 1.5 GB de espaço livre em disco para o servidor e recomenda 4 núcleos de CPU e 2 GB de RAM para uso básico (4 GB com documentos grandes)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "AFFiNE"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "AFFiNE": "0.27.4 (estável)"
          },
          {
            "Atributo": "Última atualização",
            "AFFiNE": "21 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "AFFiNE": "Editor MIT; servidor sob a licença AFFiNE EE"
          },
          {
            "Atributo": "Plataforma",
            "AFFiNE": "macOS, Windows, Linux, iOS, Android, web; Docker"
          },
          {
            "Atributo": "IA",
            "AFFiNE": "Provedores na nuvem; AFFiNE AI 8.9 USD por mês, cobrado anualmente"
          },
          {
            "Atributo": "Preço",
            "AFFiNE": "Local grátis; Cloud Pro a partir de 6.75 USD por mês"
          },
          {
            "Atributo": "Empresa",
            "AFFiNE": "TOEVERYTHING PTE. LTD., Singapura"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-affine",
        "title": "O que o AFFiNE faz",
        "content": [
          "**O AFFiNE reúne documentos, um quadro branco infinito e bancos de dados em um único espaço.** Segundo o README, blocos como texto formatado, notas adesivas, páginas incorporadas, bancos de dados, formas e slides podem ficar na mesma tela.",
          "Um espaço pode ser só local, sincronizado pelo AFFiNE Cloud ou servido pelo seu próprio servidor. O README define o produto como local-first: seus dados ficam no seu disco, independentes da nuvem.",
          "A colaboração em tempo real funciona na web e nos clientes, e o projeto oferece modelos prontos."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "IA: provedores na nuvem e suas chaves",
        "content": [
          "**O AFFiNE AI é um recurso na nuvem.** No AFFiNE Cloud, é um complemento pago. Em um servidor próprio, um administrador ativa o modo de chaves próprias (BYOK) e adiciona chaves de provedores.",
          "Um servidor de modelos local na sua rede contaria como endpoint privado. As páginas lidas não citam Ollama nem outros mecanismos locais, e o PromptQuorum não testou nenhum."
        ],
        "columns": [
          "Configuração",
          "Segundo a documentação"
        ],
        "rows": [
          {
            "Configuração": "Provedores",
            "Segundo a documentação": "OpenAI, Anthropic, Gemini; FAL para imagens"
          },
          {
            "Configuração": "Escrita e chat",
            "Segundo a documentação": "Exige chave da OpenAI, Anthropic ou Gemini"
          },
          {
            "Configuração": "Indexação, transcrição",
            "Segundo a documentação": "Exige chave Gemini guardada no servidor"
          },
          {
            "Configuração": "Endpoints próprios",
            "Segundo a documentação": "URLs compatíveis com OpenAI, se o admin permitir"
          },
          {
            "Configuração": "URLs em rede privada",
            "Segundo a documentação": "Desativado por padrão (`allowPrivateEndpoint`)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Os espaços locais mantêm seus documentos no dispositivo, mas as solicitações de IA saem dele.** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "A política de privacidade diz que os dados enviados à IA vão para um provedor de IA terceirizado e cita OpenAI ou Anthropic.",
          "A política afirma que esses dados não são usados para treinar, retreinar ou ajustar modelos de base.",
          "Em um servidor próprio, o provedor que você configura recebe seus prompts sob os termos dele.",
          "O código do servidor está sob uma licença separada, a AFFiNE Enterprise Edition, que vincula o uso em produção aos termos dela; a página de preços diz que a licença depende da versão e do componente. Leia as duas antes de implantar para uma equipe.",
          "O build estável mais recente é de 18 de agosto de 2026, enquanto os builds beta e canary saem com mais frequência."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AFFiNE e alternativas",
        "content": [
          "Estas ferramentas de notas e conhecimento também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "AFFiNE",
            "Escolha se": "Você quer documentos, quadros brancos e bancos de dados juntos",
            "Preço": "Local grátis; Cloud a partir de 6.75 USD"
          },
          {
            "Ferramenta": "[Atomic](/pt/power-local-llm/atomic-review)",
            "Escolha se": "Você quer uma base Markdown com tags de IA",
            "Preço": "Desktop grátis, nuvem opcional"
          },
          {
            "Ferramenta": "[SiYuan](/pt/power-local-llm/siyuan-review)",
            "Escolha se": "Você quer um espaço próprio baseado em blocos",
            "Preço": "Base grátis, sincronização paga"
          },
          {
            "Ferramenta": "[Logseq](/pt/power-local-llm/logseq-review)",
            "Escolha se": "Você quer um outliner local-first",
            "Preço": "Grátis, sincronização paga"
          },
          {
            "Ferramenta": "[Trilium Notes](/pt/power-local-llm/trilium-notes-review)",
            "Escolha se": "Você quer notas grátis com chat opcional via Ollama",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O AFFiNE é gratuito?",
            "a": "Os espaços locais são gratuitos. O AFFiNE Cloud tem um nível gratuito com 10 GB de armazenamento e até 3 membros por espaço; planos pagos e o complemento de IA custam à parte."
          },
          {
            "q": "O AFFiNE é de código aberto?",
            "a": "O editor usa licença MIT. O código do servidor tem uma licença empresarial separada, então o código é consultável, mas não é simplesmente MIT."
          },
          {
            "q": "Posso usar meu próprio modelo de IA?",
            "a": "Quem hospeda por conta própria pode adicionar chaves da OpenAI, Anthropic, Gemini ou FAL. Endpoints próprios compatíveis com OpenAI exigem uma configuração de administrador, e a documentação não cita mecanismos locais."
          },
          {
            "q": "Funciona offline?",
            "a": "Os espaços locais ficam no seu dispositivo e o README descreve o AFFiNE como local-first. Sincronização, compartilhamento e IA precisam de conexão."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O AFFiNE serve para quem quer um espaço no estilo Notion e Miro, com a opção de manter os dados locais ou hospedar por conta própria, e aceita que a IA use provedores na nuvem.",
          "As ressalvas: a IA fica na nuvem, o servidor tem licença separada e o build estável mais recente é de agosto de 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/toeverything/AFFiNE) — README e arquivos de licença.",
          "[Releases](https://github.com/toeverything/AFFiNE/releases) — versão 0.27.4 e builds.",
          "[Self-host guide](https://docs.affine.pro/self-host-affine) — requisitos e instalação.",
          "[AI setup](https://docs.affine.pro/self-host-affine/administer/ai) — chaves de provedores e endpoints.",
          "[Pricing](https://affine.pro/pricing) — planos.",
          "[Privacy policy](https://affine.pro/privacy) — tratamento de dados de IA.",
          "[Terms](https://affine.pro/terms) — endereço da empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Busca de conhecimento com IA local, comparada](/pt/power-local-llm/local-llm-knowledge-retrieval-compared) — ferramentas de notas e documentos lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/affine-review-hero-ar.webp",
    "title": "مراجعة AFFiNE: مساحة عمل للمستندات واللوحات البيضاء تبدأ من جهازك",
    "seoTitle": "مراجعة AFFiNE: بديل مفتوح المصدر لـ Notion وMiro",
    "intro": "AFFiNE مساحة عمل مفتوحة المصدر تجمع المستندات واللوحات البيضاء وقواعد البيانات، مع مساحات محلية ومزامنة سحابية اختيارية. تعمل ميزات الذكاء الاصطناعي فيه عبر مزوّدين سحابيين. تغطي هذه المراجعة التنزيل والتراخيص والاستضافة الذاتية وآلية عمل الذكاء الاصطناعي وأدوات الملاحظات التي تستحق المقارنة.",
    "metaDescription": "AFFiNE مساحة مستندات ولوحات بيضاء تبدأ من جهازك: محرر بترخيص MIT وترخيص منفصل للخادم. التنزيل والاستضافة الذاتية ومفاتيح الذكاء الاصطناعي والأسعار.",
    "twitterDescription": "مراجعة AFFiNE: مستندات ولوحات بيضاء تبدأ من جهازك، والذكاء الاصطناعي عبر مزوّدين سحابيين. المصادر مراجعة دون تجربة عملية.",
    "audience": "من يريدون مساحة عمل على نمط Notion أو Miro تبقى على جهازهم أو خادمهم، ويقبلون الذكاء الاصطناعي السحابي أو يستطيعون إعداد مفاتيح API الخاصة بهم.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "affine review",
    "targetKeywords": [
      "مراجعة AFFiNE",
      "AFFiNE استضافة ذاتية",
      "AFFiNE ذكاء اصطناعي",
      "بديل Notion مفتوح المصدر",
      "تطبيق ملاحظات محلي أولاً"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AFFiNE مساحة عمل للمستندات واللوحات البيضاء وقواعد البيانات تعطي الأولوية للبيانات المحلية، وتتوفر لسطح المكتب والجوال والويب والاستضافة الذاتية.** ذكاؤه الاصطناعي ليس محليًا: فهو يستدعي مزوّدين سحابيين مثل OpenAI وAnthropic وGemini. تستند هذه المراجعة إلى المستودع والوثائق والسياسات، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل AFFiNE نماذج الذكاء الاصطناعي محليًا؟",
        "answer": "لا. يمكن أن تبقى المستندات ومساحات العمل على جهازك، لكن ميزات الذكاء الاصطناعي تستدعي مزوّدين سحابيين مثل OpenAI وAnthropic وGemini.",
        "bullets": [
          "المحرر بترخيص MIT، وللشيفرة الخاصة بالخادم ترخيص مؤسسي منفصل.",
          "المساحات المحلية مجانية، وخطة Cloud Pro مدرجة بسعر يبدأ من 6.75 دولارًا شهريًا.",
          "تطبيقات لـ macOS وWindows وLinux وiOS وAndroid، إضافة إلى تطبيق ويب وDocker."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على AFFiNE",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-affine"
      },
      {
        "label": "الذكاء الاصطناعي ومفاتيحك",
        "anchor": "ai-setup"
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
            "text": "AFFiNE مساحة عمل مفتوحة المصدر تدمج المستندات واللوحات البيضاء وقواعد البيانات في تطبيق واحد."
          },
          {
            "type": "plain-terms",
            "text": "تكتب المستندات وترسم على لوحة لا نهائية وتخطط في جداول، ويمكن أن تبقى بياناتك في مساحات محلية."
          }
        ],
        "items": [
          "تطبيقات لـ macOS وWindows وLinux، إضافة إلى iOS وAndroid وتطبيق ويب.",
          "المساحات المحلية مجانية، ويضيف AFFiNE Cloud المزامنة والمشاركة.",
          "تحتاج ميزات الكتابة والمحادثة والصور بالذكاء الاصطناعي إلى مزوّد سحابي، ويضيف المستضيفون ذاتيًا مفاتيح API الخاصة بهم.",
          "صدر الإصدار المستقر 0.27.4 في 18 أغسطس 2026، وتظهر بإصدارات beta وcanary أحدث بشكل متكرر.",
          "تتطلب الاستضافة الذاتية Docker وPostgreSQL وRedis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على AFFiNE",
        "content": [
          "**نزّل تطبيق سطح المكتب من صفحة التنزيل الرسمية، أو ثبّت تطبيق iOS أو Android، أو افتح تطبيق الويب.** كما تتوفر إصدارات سطح المكتب المستقرة لأنظمة macOS وWindows وLinux على GitHub Releases."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[affine.pro](https://affine.pro)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[صفحة التنزيل](https://affine.pro/download)"
          },
          {
            "البند": "تطبيق الويب",
            "الرابط": "[app.affine.pro](https://app.affine.pro)"
          },
          {
            "البند": "iOS",
            "الرابط": "[صفحة App Store](https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980)"
          },
          {
            "البند": "Android",
            "الرابط": "[صفحة Google Play](https://play.google.com/store/apps/details?id=app.affine.pro)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[AFFiNE على GitHub](https://github.com/toeverything/AFFiNE)"
          },
          {
            "البند": "الاستضافة الذاتية",
            "الرابط": "[دليل الاستضافة الذاتية](https://docs.affine.pro/self-host-affine)"
          },
          {
            "البند": "الخطط والأسعار",
            "الرابط": "[صفحة الأسعار](https://affine.pro/pricing)"
          }
        ],
        "note": "للاستضافة الذاتية، تذكر الوثائق نحو 1.5 GB من المساحة الحرة للخادم، وتوصي بأربع نوى معالج و2 GB من الذاكرة للاستخدام الأساسي (4 GB مع المستندات الكبيرة)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "AFFiNE"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "AFFiNE": "0.27.4 (مستقر)"
          },
          {
            "البند": "آخر تحديث",
            "AFFiNE": "21 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "AFFiNE": "المحرر MIT، والخادم بترخيص AFFiNE EE"
          },
          {
            "البند": "المنصات",
            "AFFiNE": "macOS وWindows وLinux وiOS وAndroid والويب؛ Docker"
          },
          {
            "البند": "الذكاء الاصطناعي",
            "AFFiNE": "مزوّدون سحابيون؛ AFFiNE AI بسعر 8.9 دولارًا شهريًا بفوترة سنوية"
          },
          {
            "البند": "السعر",
            "AFFiNE": "المحلي مجاني؛ Cloud Pro من 6.75 دولارًا شهريًا"
          },
          {
            "البند": "الشركة",
            "AFFiNE": "TOEVERYTHING PTE. LTD.، سنغافورة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-affine",
        "title": "ماذا يفعل AFFiNE",
        "content": [
          "**يضع AFFiNE المستندات ولوحة بيضاء لا نهائية وقواعد البيانات في مساحة عمل واحدة.** وفق ملف README، يمكن وضع كتل مثل النص المنسّق والملاحظات اللاصقة والصفحات المضمّنة وقواعد البيانات والأشكال والشرائح على اللوحة نفسها.",
          "يمكن أن تكون مساحة العمل محلية فقط، أو متزامنة عبر AFFiNE Cloud، أو مقدَّمة من خادمك الخاص. يصف README المنتج بأنه يعطي الأولوية للبيانات المحلية: تبقى بياناتك على قرصك بمعزل عن السحابة.",
          "يعمل التعاون الفوري على الويب وفي التطبيقات، ويوفّر المشروع قوالب جاهزة."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "الذكاء الاصطناعي: مزوّدون سحابيون ومفاتيحك",
        "content": [
          "**AFFiNE AI ميزة سحابية.** في AFFiNE Cloud هو إضافة مدفوعة. وعلى خادم مستضاف ذاتيًا يفعّل المسؤول وضع إحضار المفتاح الخاص (BYOK) ويضيف مفاتيح المزوّدين.",
          "يُعدّ خادم النماذج المحلي على شبكتك نقطة وصول خاصة. لا تذكر الصفحات التي قرأناها Ollama ولا غيره من المحركات المحلية، ولم يختبر PromptQuorum أيًّا منها."
        ],
        "columns": [
          "الإعداد",
          "ما تقوله الوثائق"
        ],
        "rows": [
          {
            "الإعداد": "المزوّدون",
            "ما تقوله الوثائق": "OpenAI وAnthropic وGemini؛ وFAL للصور"
          },
          {
            "الإعداد": "الكتابة والمحادثة",
            "ما تقوله الوثائق": "يتطلب مفتاح OpenAI أو Anthropic أو Gemini"
          },
          {
            "الإعداد": "الفهرسة والتفريغ",
            "ما تقوله الوثائق": "يتطلب مفتاح Gemini مخزنًا على الخادم"
          },
          {
            "الإعداد": "نقاط وصول مخصصة",
            "ما تقوله الوثائق": "عناوين متوافقة مع OpenAI إذا سمح المسؤول"
          },
          {
            "الإعداد": "عناوين الشبكة الخاصة",
            "ما تقوله الوثائق": "معطّلة افتراضيًا (`allowPrivateEndpoint`)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تُبقي المساحات المحلية مستنداتك على جهازك، لكن طلبات الذكاء الاصطناعي تغادره.** لم يفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "تقول سياسة الخصوصية إن بيانات إدخال الذكاء الاصطناعي تُرسل إلى مزوّد ذكاء اصطناعي خارجي، وتذكر OpenAI أو Anthropic.",
          "تنص السياسة على أن هذه البيانات لا تُستخدم لتدريب النماذج الأساسية أو إعادة تدريبها أو ضبطها.",
          "على خادم مستضاف ذاتيًا، يتلقى المزوّد الذي تضبطه موجّهاتك وفق شروطه الخاصة.",
          "شيفرة الخادم خاضعة لترخيص منفصل هو AFFiNE Enterprise Edition، يربط الاستخدام الإنتاجي بشروطه؛ وتقول صفحة الأسعار إن الترخيص يعتمد على الإصدار والمكوّن. اقرأ الاثنين قبل النشر لفريق.",
          "أحدث إصدار مستقر يعود إلى 18 أغسطس 2026، بينما تصدر إصدارات beta وcanary بوتيرة أعلى."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AFFiNE مقابل البدائل",
        "content": [
          "هذه الأدوات للملاحظات والمعرفة مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "AFFiNE",
            "اختره إذا": "تريد المستندات واللوحات وقواعد البيانات معًا",
            "السعر": "المحلي مجاني؛ Cloud من 6.75 دولارًا"
          },
          {
            "الأداة": "[Atomic](/ar/power-local-llm/atomic-review)",
            "اختره إذا": "تريد قاعدة معرفة Markdown بوسوم الذكاء الاصطناعي",
            "السعر": "سطح المكتب مجاني والسحابة اختيارية"
          },
          {
            "الأداة": "[SiYuan](/ar/power-local-llm/siyuan-review)",
            "اختره إذا": "تريد مساحة عمل قائمة على الكتل بالاستضافة الذاتية",
            "السعر": "الأساس مجاني والمزامنة مدفوعة"
          },
          {
            "الأداة": "[Logseq](/ar/power-local-llm/logseq-review)",
            "اختره إذا": "تريد أداة مخططات تبدأ من جهازك",
            "السعر": "مجاني والمزامنة مدفوعة"
          },
          {
            "الأداة": "[Trilium Notes](/ar/power-local-llm/trilium-notes-review)",
            "اختره إذا": "تريد ملاحظات مجانية مع محادثة Ollama اختيارية",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل AFFiNE مجاني؟",
            "a": "المساحات المحلية مجانية. لدى AFFiNE Cloud مستوى مجاني بسعة 10 GB وحتى 3 أعضاء لكل مساحة؛ أما الخطط المدفوعة وإضافة الذكاء الاصطناعي فبمقابل."
          },
          {
            "q": "هل AFFiNE مفتوح المصدر؟",
            "a": "المحرر بترخيص MIT. أما شيفرة الخادم فلها ترخيص مؤسسي منفصل، لذا يمكن الاطلاع على مصدرها لكنها ليست MIT خالصًا."
          },
          {
            "q": "هل يمكنني استخدام نموذج الذكاء الاصطناعي الخاص بي؟",
            "a": "يستطيع المستضيفون ذاتيًا إضافة مفاتيح OpenAI أو Anthropic أو Gemini أو FAL. تحتاج نقاط الوصول المخصصة المتوافقة مع OpenAI إلى إعداد من المسؤول، ولا تذكر الوثائق المحركات المحلية."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "تُخزَّن المساحات المحلية على جهازك، ويصف README منتج AFFiNE بأنه يعطي الأولوية للبيانات المحلية. تحتاج المزامنة والمشاركة والذكاء الاصطناعي إلى اتصال."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب AFFiNE من يريد مساحة عمل على نمط Notion وMiro مع خيار إبقاء البيانات محلية أو استضافتها ذاتيًا، ويقبل أن يستخدم ذكاؤه الاصطناعي مزوّدين سحابيين.",
          "التحفظات: الذكاء الاصطناعي سحابي، وللخادم ترخيص منفصل، وأحدث إصدار مستقر يعود إلى أغسطس 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/toeverything/AFFiNE) — README وملفات الترخيص.",
          "[Releases](https://github.com/toeverything/AFFiNE/releases) — الإصدار 0.27.4 والإصدارات التجريبية.",
          "[Self-host guide](https://docs.affine.pro/self-host-affine) — المتطلبات والتثبيت.",
          "[AI setup](https://docs.affine.pro/self-host-affine/administer/ai) — مفاتيح المزوّدين ونقاط الوصول.",
          "[Pricing](https://affine.pro/pricing) — الخطط.",
          "[Privacy policy](https://affine.pro/privacy) — معالجة بيانات الذكاء الاصطناعي.",
          "[Terms](https://affine.pro/terms) — عنوان الشركة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات البحث في المعرفة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-knowledge-retrieval-compared) — أدوات الملاحظات والمستندات جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/affine-review-hero-ko.webp",
    "title": "AFFiNE 리뷰: 로컬 우선 문서·화이트보드 워크스페이스",
    "seoTitle": "AFFiNE 리뷰: Notion·Miro 오픈소스 대안",
    "intro": "AFFiNE은 문서, 화이트보드, 데이터베이스를 하나로 묶은 오픈소스 워크스페이스로, 로컬 워크스페이스와 선택형 클라우드 동기화를 지원합니다. AI 기능은 클라우드 제공자를 통해 동작합니다. 이 리뷰는 다운로드, 라이선스, 셀프 호스팅, AI 동작 방식, 비교할 노트 도구를 다룹니다.",
    "metaDescription": "AFFiNE은 로컬 우선 문서·화이트보드 워크스페이스입니다. 편집기는 MIT, 서버는 별도 라이선스. 다운로드, 셀프 호스팅, AI 키, 가격, 대안을 정리했습니다.",
    "twitterDescription": "AFFiNE 리뷰: 로컬 우선 문서와 화이트보드, AI는 클라우드 제공자 경유. 출처 확인, 직접 사용 테스트는 하지 않았습니다.",
    "audience": "Notion이나 Miro 같은 워크스페이스를 자신의 기기나 서버에 두고 싶으며, 클라우드 AI를 받아들이거나 직접 API 키를 설정할 수 있는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "affine review",
    "targetKeywords": [
      "AFFiNE 리뷰",
      "AFFiNE 셀프 호스팅",
      "AFFiNE AI",
      "노션 대안 오픈소스",
      "로컬 우선 노트 앱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AFFiNE은 문서, 화이트보드, 데이터베이스를 위한 로컬 우선 워크스페이스로, 데스크톱, 모바일, 웹, 셀프 호스팅 버전이 있습니다.** AI는 로컬이 아니라 OpenAI, Anthropic, Gemini 같은 클라우드 제공자를 호출합니다. 이 리뷰는 저장소, 문서, 정책을 바탕으로 했으며 직접 사용 테스트는 하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "AFFiNE은 AI 모델을 로컬에서 실행합니까?",
        "answer": "아니요. 문서와 워크스페이스는 기기에 둘 수 있지만, AI 기능은 OpenAI, Anthropic, Gemini 같은 클라우드 제공자를 호출합니다.",
        "bullets": [
          "편집기는 MIT 라이선스이고, 서버 코드는 별도의 엔터프라이즈 라이선스입니다.",
          "로컬 워크스페이스는 무료이며, 클라우드 Pro는 월 6.75달러부터로 표시됩니다.",
          "macOS, Windows, Linux, iOS, Android 앱과 웹 앱, Docker를 제공합니다."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "AFFiNE 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-affine"
      },
      {
        "label": "AI와 자체 키",
        "anchor": "ai-setup"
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
            "text": "AFFiNE은 문서, 화이트보드, 데이터베이스를 하나의 앱에 합친 오픈소스 워크스페이스입니다."
          },
          {
            "type": "plain-terms",
            "text": "문서를 쓰고, 무한 캔버스에 그리고, 표로 계획을 세울 수 있으며, 데이터는 로컬 워크스페이스에 둘 수 있습니다."
          }
        ],
        "items": [
          "macOS, Windows, Linux 앱과 iOS, Android, 웹 앱을 제공합니다.",
          "로컬 워크스페이스는 무료이며, AFFiNE Cloud는 동기화와 공유를 더합니다.",
          "AI 글쓰기, 채팅, 이미지 기능에는 클라우드 제공자가 필요하며, 셀프 호스팅 사용자는 자체 API 키를 추가합니다.",
          "안정 버전 0.27.4는 2026년 8월 18일에 나왔고, 더 새로운 베타와 canary 빌드가 자주 올라옵니다.",
          "셀프 호스팅에는 Docker, PostgreSQL, Redis가 필요합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AFFiNE 받기",
        "content": [
          "**공식 다운로드 페이지에서 데스크톱 앱을 받거나, iOS 또는 Android 앱을 설치하거나, 웹 앱을 여십시오.** macOS, Windows, Linux용 안정 데스크톱 빌드는 GitHub Releases에도 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[affine.pro](https://affine.pro)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드 페이지](https://affine.pro/download)"
          },
          {
            "항목": "웹 앱",
            "링크": "[app.affine.pro](https://app.affine.pro)"
          },
          {
            "항목": "iOS",
            "링크": "[App Store 페이지](https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980)"
          },
          {
            "항목": "Android",
            "링크": "[Google Play 페이지](https://play.google.com/store/apps/details?id=app.affine.pro)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 AFFiNE](https://github.com/toeverything/AFFiNE)"
          },
          {
            "항목": "셀프 호스팅",
            "링크": "[셀프 호스팅 가이드](https://docs.affine.pro/self-host-affine)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[가격 페이지](https://affine.pro/pricing)"
          }
        ],
        "note": "셀프 호스팅의 경우 문서는 서버용으로 약 1.5 GB의 여유 디스크 공간을 제시하고, 기본 사용에 CPU 4코어와 RAM 2 GB(큰 문서는 4 GB)를 권장합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "AFFiNE"
        ],
        "rows": [
          {
            "항목": "버전",
            "AFFiNE": "0.27.4 (안정)"
          },
          {
            "항목": "최근 업데이트",
            "AFFiNE": "2026년 12월 21일"
          },
          {
            "항목": "라이선스",
            "AFFiNE": "편집기 MIT, 서버는 AFFiNE EE 라이선스"
          },
          {
            "항목": "플랫폼",
            "AFFiNE": "macOS, Windows, Linux, iOS, Android, 웹, Docker"
          },
          {
            "항목": "AI",
            "AFFiNE": "클라우드 제공자 경유, AFFiNE AI는 월 8.9달러(연 결제)"
          },
          {
            "항목": "가격",
            "AFFiNE": "로컬 무료, Cloud Pro는 월 6.75달러부터"
          },
          {
            "항목": "회사",
            "AFFiNE": "TOEVERYTHING PTE. LTD., 싱가포르"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-affine",
        "title": "AFFiNE이 하는 일",
        "content": [
          "**AFFiNE은 문서, 무한 화이트보드, 데이터베이스를 하나의 워크스페이스에 담습니다.** README에 따르면 서식 있는 텍스트, 스티커 메모, 삽입 페이지, 데이터베이스, 도형, 슬라이드 같은 블록을 같은 캔버스에 놓을 수 있습니다.",
          "워크스페이스는 로컬 전용이거나, AFFiNE Cloud로 동기화하거나, 자체 서버에서 제공할 수 있습니다. README는 이 제품을 로컬 우선이라고 설명하며, 데이터가 클라우드와 별개로 자신의 디스크에 남는다고 말합니다.",
          "실시간 공동 작업은 웹과 클라이언트에서 가능하며, 프로젝트는 바로 쓸 수 있는 템플릿도 제공합니다."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "AI: 클라우드 제공자와 자체 키",
        "content": [
          "**AFFiNE AI는 클라우드 기능입니다.** AFFiNE Cloud에서는 유료 추가 기능이며, 셀프 호스팅 서버에서는 관리자가 자체 키(BYOK) 모드를 켜고 제공자 키를 추가합니다.",
          "자신의 네트워크에 있는 로컬 모델 서버는 사설 엔드포인트에 해당합니다. 확인한 페이지에는 Ollama나 다른 로컬 엔진이 언급되지 않으며, PromptQuorum도 테스트하지 않았습니다."
        ],
        "columns": [
          "설정",
          "문서 내용"
        ],
        "rows": [
          {
            "설정": "제공자",
            "문서 내용": "OpenAI, Anthropic, Gemini, 이미지는 FAL"
          },
          {
            "설정": "글쓰기와 채팅",
            "문서 내용": "OpenAI, Anthropic, Gemini 키 필요"
          },
          {
            "설정": "색인, 전사",
            "문서 내용": "서버에 저장한 Gemini 키 필요"
          },
          {
            "설정": "사용자 지정 엔드포인트",
            "문서 내용": "OpenAI 호환 URL, 관리자가 허용할 때만"
          },
          {
            "설정": "사설망 URL",
            "문서 내용": "기본값은 꺼짐(`allowPrivateEndpoint`)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**로컬 워크스페이스는 문서를 기기에 두지만, AI 요청은 기기를 떠납니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "개인정보 처리방침은 AI 입력 데이터가 외부 AI 제공자에게 전달된다고 밝히며 OpenAI 또는 Anthropic을 언급합니다.",
          "방침은 AI 입력 데이터를 기반 모델의 학습, 재학습, 미세 조정에 쓰지 않는다고 밝힙니다.",
          "셀프 호스팅 서버에서는 설정한 제공자가 해당 제공자의 약관에 따라 프롬프트를 받습니다.",
          "서버 코드는 별도의 AFFiNE Enterprise Edition 라이선스 대상이며, 이 라이선스는 상용 운영 사용을 해당 약관에 연결합니다. 가격 페이지는 라이선스가 릴리스와 구성 요소에 따라 다르다고 밝힙니다. 팀에 배포하기 전에 둘 다 읽어 보십시오.",
          "가장 최근 안정 빌드는 2026년 8월 18일 것이며, 베타와 canary 빌드는 더 자주 나옵니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AFFiNE과 대안 비교",
        "content": [
          "다음 노트·지식 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "AFFiNE",
            "이럴 때 선택": "문서, 화이트보드, 데이터베이스를 함께 쓰고 싶을 때",
            "가격": "로컬 무료, Cloud 6.75달러부터"
          },
          {
            "도구": "[Atomic](/ko/power-local-llm/atomic-review)",
            "이럴 때 선택": "AI 태그가 붙는 Markdown 지식 베이스가 필요할 때",
            "가격": "데스크톱 무료, 클라우드 선택"
          },
          {
            "도구": "[SiYuan](/ko/power-local-llm/siyuan-review)",
            "이럴 때 선택": "셀프 호스팅 가능한 블록 기반 환경이 필요할 때",
            "가격": "핵심 무료, 동기화 유료"
          },
          {
            "도구": "[Logseq](/ko/power-local-llm/logseq-review)",
            "이럴 때 선택": "로컬 우선 아웃라이너가 필요할 때",
            "가격": "무료, 동기화 유료"
          },
          {
            "도구": "[Trilium Notes](/ko/power-local-llm/trilium-notes-review)",
            "이럴 때 선택": "무료 노트와 선택형 Ollama 채팅이 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AFFiNE은 무료입니까?",
            "a": "로컬 워크스페이스는 무료입니다. AFFiNE Cloud에는 저장 공간 10 GB와 워크스페이스당 최대 3명의 구성원을 제공하는 무료 등급이 있으며, 유료 요금제와 AI 추가 기능은 별도입니다."
          },
          {
            "q": "AFFiNE은 오픈소스입니까?",
            "a": "편집기는 MIT 라이선스입니다. 서버 코드는 별도의 엔터프라이즈 라이선스가 적용되어 소스는 볼 수 있지만 단순한 MIT는 아닙니다."
          },
          {
            "q": "내 AI 모델을 쓸 수 있습니까?",
            "a": "셀프 호스팅 사용자는 OpenAI, Anthropic, Gemini, FAL 키를 추가할 수 있습니다. 사용자 지정 OpenAI 호환 엔드포인트는 관리자 설정이 필요하며, 문서에는 로컬 엔진이 언급되지 않습니다."
          },
          {
            "q": "오프라인에서 작동합니까?",
            "a": "로컬 워크스페이스는 기기에 저장되며 README는 AFFiNE을 로컬 우선으로 설명합니다. 동기화, 공유, AI에는 연결이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "AFFiNE은 Notion과 Miro 같은 워크스페이스를 쓰면서 데이터를 로컬에 두거나 셀프 호스팅할 선택지를 원하고, AI가 클라우드 제공자를 쓴다는 점을 받아들이는 분에게 맞습니다.",
          "유의할 점은 AI가 클라우드 기반이라는 것, 서버에 별도 라이선스가 있다는 것, 가장 최근 안정 빌드가 2026년 8월 것이라는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/toeverything/AFFiNE) — README와 라이선스 파일.",
          "[Releases](https://github.com/toeverything/AFFiNE/releases) — 버전 0.27.4와 빌드.",
          "[Self-host guide](https://docs.affine.pro/self-host-affine) — 요구 사항과 설치.",
          "[AI setup](https://docs.affine.pro/self-host-affine/administer/ai) — 제공자 키와 엔드포인트.",
          "[Pricing](https://affine.pro/pricing) — 요금제.",
          "[Privacy policy](https://affine.pro/privacy) — AI 데이터 처리.",
          "[Terms](https://affine.pro/terms) — 회사 주소."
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
