// Chat2DB Review: AI database client and SQL workspace with bring-your-own-model AI
// Slug: chat2db-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE, SECURITY.md, releases, API), chat2db.ai (home, pricing, download) and ottermind.ai (privacy, terms). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-11-11, release 2026-10-29).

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
    "heroImage": "/images/chat2db-review-hero-en.webp",
    "title": "Chat2DB Review: AI Database Client and SQL Workspace",
    "seoTitle": "Chat2DB Review: Free AI Database Client, Source-Available",
    "intro": "Chat2DB is a database client and SQL workspace for Windows, macOS and Linux, with an AI assistant that works with a model you connect yourself. This review covers downloads, the licence, how the AI is set up, privacy limits and which tools to compare.",
    "metaDescription": "Chat2DB is a free Community database client for 40+ databases with a bring-your-own-model AI assistant and a modified Apache 2.0 licence. Downloads, AI setup, limits.",
    "twitterDescription": "Chat2DB review: AI database client and SQL workspace, free Community edition, bring your own AI model. Sources checked, not hands-on tested.",
    "audience": "Developers, DBAs and analysts who want one desktop SQL workspace for many databases and are willing to connect their own AI provider.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chat2db review",
    "targetKeywords": [
      "chat2db review",
      "chat2db community edition",
      "ai database client",
      "text to sql tool",
      "chat2db license"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chat2DB is a database client and SQL workspace that adds an AI assistant to writing, explaining and optimizing SQL.** The free Community edition runs on Windows, macOS and Linux, or as a Docker web interface. The AI is not built in: you connect a model of your own, and the code names cloud providers. This review is based on the repository, licence and websites, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Chat2DB run AI models locally?",
        "answer": "The app runs on your own computer, but it ships no model. The AI assistant calls a model you connect, and the code lists OpenAI, Claude, Gemini and MiniMax. The sources read do not name local engines such as Ollama.",
        "bullets": [
          "The Community licence is a modified Apache 2.0, so it is source-available, not plain open source.",
          "The Community edition is free; Pro, Local and Enterprise are paid editions.",
          "Installers for macOS, Windows and Linux, a Docker image and a CLI with MCP support."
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
        "label": "Get Chat2DB",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-chat2db"
      },
      {
        "label": "AI and Your Own Model",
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
            "text": "Chat2DB is a database client and SQL workspace for more than 40 databases, with an AI assistant for SQL."
          },
          {
            "type": "plain-terms",
            "text": "You connect your databases, write and run SQL, and ask the assistant to generate, explain or optimize queries with the AI model you supply."
          }
        ],
        "items": [
          "The Community edition is free and runs on your machine; Pro, Local and Enterprise are commercial editions.",
          "Licence from version 5.3.0: modified Apache 2.0 with limits on offering it to others as a product or service.",
          "The AI uses a model you connect; the code lists OpenAI, Claude, Gemini and MiniMax.",
          "Stable version 5.3.8 came out on 9 October 2026; the last commit is from 11 November 2026.",
          "A separate CLI with MCP support lets coding agents work with your databases."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Chat2DB",
        "content": [
          "**Download the Community installer from GitHub Releases, or run the Docker image for a browser interface.** The download page of the official site also offers the paid Pro and Local editions."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[chat2db.ai](https://chat2db.ai)"
          },
          {
            "Item": "Download page",
            "Link": "[chat2db.ai/download](https://chat2db.ai/download)"
          },
          {
            "Item": "Releases (installers)",
            "Link": "[GitHub Releases](https://github.com/OtterMind/Chat2DB/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB)"
          },
          {
            "Item": "Documentation",
            "Link": "[Chat2DB docs](https://chat2db-ai.com/resources/docs/start-guide/getting-started)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[chat2db.ai/pricing](https://chat2db.ai/pricing)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[OtterMind](https://ottermind.ai/privacy)"
          }
        ],
        "note": "The installers are .dmg for macOS, .msi for Windows and .AppImage, .deb or .rpm for Linux. The Docker route needs 2 CPU cores and 4 GiB of RAM, and the README says the web interface must stay bound to 127.0.0.1."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Chat2DB"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Chat2DB": "5.3.8 (stable)"
          },
          {
            "Attribute": "Released",
            "Chat2DB": "9 October 2026"
          },
          {
            "Attribute": "Last update",
            "Chat2DB": "11 November 2026"
          },
          {
            "Attribute": "Licence",
            "Chat2DB": "Modified Apache 2.0 (5.3.0 and later)"
          },
          {
            "Attribute": "Platform",
            "Chat2DB": "macOS, Windows, Linux; Docker"
          },
          {
            "Attribute": "AI",
            "Chat2DB": "Your own model; no model included"
          },
          {
            "Attribute": "Price",
            "Chat2DB": "Community free; Pro, Local, Enterprise paid"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chat2db",
        "title": "What Chat2DB Does",
        "content": [
          "**Chat2DB combines a SQL editor, a data browser and an AI assistant in one client.** The README lists 40+ databases, including MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB and Redis, plus more through plugins.",
          "You can edit, complete, format and run SQL, browse metadata, edit table data in place, import and export data, and build dashboards and charts.",
          "The project also publishes an open-source CLI with MCP support. The 5.4.0 early preview adds an optional local agent runtime with skills and file and terminal tools, which downloads its runtime after you confirm."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "AI: Bring Your Own Model",
        "content": [
          "**The Community edition does not include an AI model; you connect your own.** The README describes generating, explaining and optimizing SQL in natural language with a model of your choice.",
          "The hosted AI belongs to the paid editions. PromptQuorum found no statement about running a local model such as Ollama and did not test one."
        ],
        "columns": [
          "Setting",
          "What the sources say"
        ],
        "rows": [
          {
            "Setting": "Providers in the code",
            "What the sources say": "OpenAI, Claude, Gemini, MiniMax"
          },
          {
            "Setting": "Other endpoints",
            "What the sources say": "An OpenAI-compatible adapter exists in the code"
          },
          {
            "Setting": "Stored API keys",
            "What the sources say": "Encrypted with AES-256-GCM (README)"
          },
          {
            "Setting": "Hosted AI",
            "What the sources say": "Pro and Local editions, not Community"
          },
          {
            "Setting": "Local engines",
            "What the sources say": "Not named in the sources read"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Chat2DB Community stores its data on your machine, but AI requests go to the provider you choose.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The README calls Community a single-user, local-first app with no user accounts; the web interface must stay on 127.0.0.1 and must not face untrusted networks.",
          "Datasource passwords and AI keys are encrypted with a per-installation key; losing the key file makes them unreadable.",
          "What the AI provider receives depends on your prompts and that provider's terms; the sources read do not describe the data flow.",
          "The licence bars offering Chat2DB to outside parties as a product or service, managed delivery, OEM and white-label use without written authorisation. Internal use by your own organisation is allowed under the licence text; this is not legal advice.",
          "The licence names a company in Hangzhou, China, while OtterMind's privacy policy names a Singapore company and does not mention Chat2DB, so the company's home country is not shown here."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chat2DB vs. Alternatives",
        "content": [
          "These database tools with AI are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Chat2DB",
            "Pick it when": "You want a desktop SQL workspace with your own AI model",
            "Price": "Community free"
          },
          {
            "Tool": "[LibreDB Studio](/power-local-llm/libredb-studio-review)",
            "Pick it when": "You want a browser-based SQL editor under the MIT licence whose AI can use Ollama",
            "Price": "Free"
          },
          {
            "Tool": "[Baserow](/power-local-llm/baserow-review)",
            "Pick it when": "You want a no-code database with an AI field instead of a SQL client",
            "Price": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Chat2DB free?",
            "a": "The Community edition is free. Pro, Local and Enterprise are paid editions with hosted AI, accounts, sync and team features."
          },
          {
            "q": "Is Chat2DB open source?",
            "a": "Versions before 5.3.0 are Apache 2.0. From 5.3.0 the licence is a modified Apache 2.0 with extra conditions, so it is source-available."
          },
          {
            "q": "Can I use a local model?",
            "a": "The sources read name OpenAI, Claude, Gemini and MiniMax and an OpenAI-compatible adapter. They do not name Ollama or other local engines."
          },
          {
            "q": "Which databases does it support?",
            "a": "The README lists 40+, including MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB and Redis, with more through plugins."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Chat2DB suits people who want one SQL workspace for many databases and are happy to connect their own AI provider.",
          "The reservations: no model is included, the licence limits offering it to others, local models are not documented, and the company's home country is unclear."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/OtterMind/Chat2DB) — README and repository.",
          "[Releases](https://github.com/OtterMind/Chat2DB/releases) — version 5.3.8 and installers.",
          "[Licence](https://github.com/OtterMind/Chat2DB/blob/main/LICENSE) — licence terms.",
          "[Security policy](https://github.com/OtterMind/Chat2DB/blob/main/SECURITY.md) — single-user security model.",
          "[chat2db.ai](https://chat2db.ai) — product overview.",
          "[Pricing](https://chat2db.ai/pricing) — editions.",
          "[OtterMind privacy policy](https://ottermind.ai/privacy) — company policies."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LibreDB Studio Review](/power-local-llm/libredb-studio-review) — a browser-based SQL editor with optional local AI.",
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
    "heroImage": "/images/chat2db-review-hero-de.webp",
    "title": "Chat2DB Test: KI-Datenbank-Client und SQL-Arbeitsbereich",
    "seoTitle": "Chat2DB Test: KI-Datenbank-Client, quelloffen mit Auflagen",
    "intro": "Chat2DB ist ein Datenbank-Client und SQL-Arbeitsbereich für Windows, macOS und Linux mit einem KI-Assistenten, der ein von Ihnen angebundenes Modell nutzt. Der Test behandelt Downloads, Lizenz, KI-Einrichtung, Datenschutzgrenzen und Vergleichstools.",
    "metaDescription": "Chat2DB ist ein kostenloser Datenbank-Client für über 40 Datenbanken mit KI-Assistent über ein eigenes Modell und geänderter Apache-2.0-Lizenz. Downloads, KI, Grenzen.",
    "twitterDescription": "Chat2DB im Test: KI-Datenbank-Client und SQL-Arbeitsbereich, kostenlose Community-Edition, eigenes KI-Modell. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Entwickler, DBAs und Analysten, die einen SQL-Arbeitsbereich für viele Datenbanken auf dem Desktop möchten und bereit sind, einen eigenen KI-Anbieter anzubinden.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chat2db review",
    "targetKeywords": [
      "chat2db test",
      "chat2db community edition",
      "ki datenbank client",
      "text to sql tool",
      "chat2db lizenz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chat2DB ist ein Datenbank-Client und SQL-Arbeitsbereich, der das Schreiben, Erklären und Optimieren von SQL um einen KI-Assistenten ergänzt.** Die kostenlose Community-Edition läuft unter Windows, macOS und Linux oder als Docker-Weboberfläche. Die KI ist nicht eingebaut: Sie binden ein eigenes Modell an, und im Code stehen Cloud-Anbieter. Der Test beruht auf Repository, Lizenz und Websites, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Chat2DB KI-Modelle lokal aus?",
        "answer": "Die App läuft auf Ihrem Rechner, bringt aber kein Modell mit. Der KI-Assistent ruft ein von Ihnen angebundenes Modell auf; im Code stehen OpenAI, Claude, Gemini und MiniMax. Lokale Engines wie Ollama nennen die gelesenen Quellen nicht.",
        "bullets": [
          "Die Community-Lizenz ist eine geänderte Apache 2.0, also quelloffen mit Auflagen und nicht schlicht Open Source.",
          "Die Community-Edition ist kostenlos; Pro, Local und Enterprise sind kostenpflichtig.",
          "Installer für macOS, Windows und Linux, ein Docker-Image und eine CLI mit MCP-Unterstützung."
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
        "label": "Chat2DB holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-chat2db"
      },
      {
        "label": "KI und eigenes Modell",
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
            "text": "Chat2DB ist ein Datenbank-Client und SQL-Arbeitsbereich für über 40 Datenbanken mit einem KI-Assistenten für SQL."
          },
          {
            "type": "plain-terms",
            "text": "Sie verbinden Ihre Datenbanken, schreiben und führen SQL aus und lassen den Assistenten Abfragen mit dem von Ihnen gelieferten KI-Modell erzeugen, erklären oder optimieren."
          }
        ],
        "items": [
          "Die Community-Edition ist kostenlos und läuft auf Ihrem Rechner; Pro, Local und Enterprise sind kommerzielle Editionen.",
          "Lizenz ab Version 5.3.0: geänderte Apache 2.0 mit Grenzen für das Anbieten als Produkt oder Dienst für Dritte.",
          "Die KI nutzt ein von Ihnen angebundenes Modell; im Code stehen OpenAI, Claude, Gemini und MiniMax.",
          "Die stabile Version 5.3.8 erschien am 9. Oktober 2026; der letzte Commit stammt vom 11. November 2026.",
          "Eine eigene CLI mit MCP-Unterstützung lässt Coding-Agenten mit Ihren Datenbanken arbeiten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Chat2DB bekommen",
        "content": [
          "**Laden Sie den Community-Installer von GitHub Releases herunter oder starten Sie das Docker-Image für eine Browser-Oberfläche.** Die Download-Seite der offiziellen Website bietet zusätzlich die kostenpflichtigen Editionen Pro und Local an."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[chat2db.ai](https://chat2db.ai)"
          },
          {
            "Angebot": "Download-Seite",
            "Link": "[chat2db.ai/download](https://chat2db.ai/download)"
          },
          {
            "Angebot": "Releases (Installer)",
            "Link": "[GitHub Releases](https://github.com/OtterMind/Chat2DB/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Chat2DB docs](https://chat2db-ai.com/resources/docs/start-guide/getting-started)"
          },
          {
            "Angebot": "Pläne und Preise",
            "Link": "[chat2db.ai/pricing](https://chat2db.ai/pricing)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[OtterMind](https://ottermind.ai/privacy)"
          }
        ],
        "note": "Die Installer sind .dmg für macOS, .msi für Windows sowie .AppImage, .deb oder .rpm für Linux. Der Docker-Weg braucht 2 CPU-Kerne und 4 GiB RAM, und laut README muss die Weboberfläche an 127.0.0.1 gebunden bleiben."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Chat2DB"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Chat2DB": "5.3.8 (stabil)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Chat2DB": "9. Oktober 2026"
          },
          {
            "Merkmal": "Letztes Update",
            "Chat2DB": "11. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Chat2DB": "Geänderte Apache 2.0 (ab 5.3.0)"
          },
          {
            "Merkmal": "Plattform",
            "Chat2DB": "macOS, Windows, Linux; Docker"
          },
          {
            "Merkmal": "KI",
            "Chat2DB": "Eigenes Modell; keines enthalten"
          },
          {
            "Merkmal": "Preis",
            "Chat2DB": "Community kostenlos; Pro, Local, Enterprise kostenpflichtig"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chat2db",
        "title": "Was Chat2DB kann",
        "content": [
          "**Chat2DB vereint SQL-Editor, Datenbrowser und KI-Assistent in einem Client.** Das README nennt über 40 Datenbanken, darunter MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB und Redis, weitere über Plugins.",
          "Sie können SQL bearbeiten, vervollständigen, formatieren und ausführen, Metadaten durchsuchen, Tabellendaten direkt bearbeiten, Daten importieren und exportieren sowie Dashboards und Diagramme bauen.",
          "Das Projekt veröffentlicht außerdem eine quelloffene CLI mit MCP-Unterstützung. Die frühe Vorschau 5.4.0 bringt eine optionale lokale Agent-Laufzeit mit Skills sowie Datei- und Terminal-Werkzeugen, die ihre Laufzeit nach Ihrer Bestätigung herunterlädt."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "KI: Ihr eigenes Modell",
        "content": [
          "**Die Community-Edition enthält kein KI-Modell; Sie binden Ihr eigenes an.** Das README beschreibt, wie SQL mit einem Modell Ihrer Wahl in natürlicher Sprache erzeugt, erklärt und optimiert wird.",
          "Die gehostete KI gehört zu den kostenpflichtigen Editionen. PromptQuorum fand keine Aussage zum Betrieb eines lokalen Modells wie Ollama und hat keines getestet."
        ],
        "columns": [
          "Einstellung",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Einstellung": "Anbieter im Code",
            "Was die Quellen sagen": "OpenAI, Claude, Gemini, MiniMax"
          },
          {
            "Einstellung": "Andere Endpunkte",
            "Was die Quellen sagen": "Im Code gibt es einen OpenAI-kompatiblen Adapter"
          },
          {
            "Einstellung": "Gespeicherte API-Schlüssel",
            "Was die Quellen sagen": "Mit AES-256-GCM verschlüsselt (README)"
          },
          {
            "Einstellung": "Gehostete KI",
            "Was die Quellen sagen": "Editionen Pro und Local, nicht Community"
          },
          {
            "Einstellung": "Lokale Engines",
            "Was die Quellen sagen": "In den gelesenen Quellen nicht genannt"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Chat2DB Community speichert seine Daten auf Ihrem Rechner, KI-Anfragen gehen aber an den von Ihnen gewählten Anbieter.** PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Laut README ist Community eine Einzelnutzer-App mit Local-First-Ansatz und ohne Benutzerkonten; die Weboberfläche muss auf 127.0.0.1 bleiben und darf nicht in unsichere Netze zeigen.",
          "Datenquellen-Passwörter und KI-Schlüssel werden mit einem Schlüssel pro Installation verschlüsselt; geht die Schlüsseldatei verloren, sind sie nicht mehr lesbar.",
          "Was der KI-Anbieter erhält, hängt von Ihren Prompts und dessen Bedingungen ab; die gelesenen Quellen beschreiben den Datenfluss nicht.",
          "Die Lizenz untersagt ohne schriftliche Genehmigung, Chat2DB Dritten als Produkt oder Dienst anzubieten, Managed Delivery, OEM- und White-Label-Nutzung. Interne Nutzung im eigenen Unternehmen ist nach dem Lizenztext erlaubt; das ist keine Rechtsberatung.",
          "Die Lizenz nennt eine Firma in Hangzhou, China, die Datenschutzerklärung von OtterMind eine Firma in Singapur und erwähnt Chat2DB nicht; deshalb wird hier kein Firmenland angezeigt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chat2DB im Vergleich",
        "content": [
          "Diese Datenbank-Tools mit KI stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Chat2DB",
            "Wählen, wenn": "Sie einen SQL-Arbeitsbereich auf dem Desktop mit eigenem KI-Modell möchten",
            "Preis": "Community kostenlos"
          },
          {
            "Tool": "[LibreDB Studio](/de/power-local-llm/libredb-studio-review)",
            "Wählen, wenn": "Sie einen browserbasierten SQL-Editor unter MIT-Lizenz möchten, dessen KI Ollama nutzen kann",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Baserow](/de/power-local-llm/baserow-review)",
            "Wählen, wenn": "Sie statt eines SQL-Clients eine No-Code-Datenbank mit KI-Feld möchten",
            "Preis": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Chat2DB kostenlos?",
            "a": "Die Community-Edition ist kostenlos. Pro, Local und Enterprise sind kostenpflichtige Editionen mit gehosteter KI, Konten, Synchronisierung und Teamfunktionen."
          },
          {
            "q": "Ist Chat2DB Open Source?",
            "a": "Versionen vor 5.3.0 stehen unter Apache 2.0. Ab 5.3.0 gilt eine geänderte Apache 2.0 mit zusätzlichen Bedingungen, also quelloffen mit Auflagen."
          },
          {
            "q": "Kann ich ein lokales Modell nutzen?",
            "a": "Die gelesenen Quellen nennen OpenAI, Claude, Gemini und MiniMax sowie einen OpenAI-kompatiblen Adapter. Ollama oder andere lokale Engines nennen sie nicht."
          },
          {
            "q": "Welche Datenbanken werden unterstützt?",
            "a": "Das README nennt über 40, darunter MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB und Redis, weitere über Plugins."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Chat2DB eignet sich für Nutzer, die einen SQL-Arbeitsbereich für viele Datenbanken möchten und gern einen eigenen KI-Anbieter anbinden.",
          "Die Vorbehalte: Es ist kein Modell enthalten, die Lizenz begrenzt das Anbieten an Dritte, lokale Modelle sind nicht dokumentiert und das Land der Firma ist unklar."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/OtterMind/Chat2DB) — README und Repository.",
          "[Releases](https://github.com/OtterMind/Chat2DB/releases) — Version 5.3.8 und Installer.",
          "[Licence](https://github.com/OtterMind/Chat2DB/blob/main/LICENSE) — Lizenzbedingungen.",
          "[Security policy](https://github.com/OtterMind/Chat2DB/blob/main/SECURITY.md) — Einzelnutzer-Sicherheitsmodell.",
          "[chat2db.ai](https://chat2db.ai) — Produktüberblick.",
          "[Pricing](https://chat2db.ai/pricing) — Editionen.",
          "[OtterMind privacy policy](https://ottermind.ai/privacy) — Richtlinien der Firma."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LibreDB Studio Test](/de/power-local-llm/libredb-studio-review) — ein browserbasierter SQL-Editor mit optionaler lokaler KI.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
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
    "heroImage": "/images/chat2db-review-hero-es.webp",
    "title": "Chat2DB: cliente de bases de datos con IA y espacio SQL",
    "seoTitle": "Chat2DB: cliente de bases de datos con IA, código disponible",
    "intro": "Chat2DB es un cliente de bases de datos y espacio de trabajo SQL para Windows, macOS y Linux, con un asistente de IA que usa un modelo que conectas tú mismo. Esta reseña cubre descargas, licencia, configuración de la IA, límites de privacidad y herramientas para comparar.",
    "metaDescription": "Chat2DB es un cliente gratuito para más de 40 bases de datos con asistente de IA mediante tu propio modelo y licencia Apache 2.0 modificada. Descargas, IA y límites.",
    "twitterDescription": "Reseña de Chat2DB: cliente de bases de datos con IA y espacio SQL, edición Community gratuita, tu propio modelo de IA. Fuentes revisadas, sin prueba práctica.",
    "audience": "Desarrolladores, administradores de bases de datos y analistas que quieren un espacio SQL de escritorio para muchas bases y están dispuestos a conectar su propio proveedor de IA.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chat2db review",
    "targetKeywords": [
      "reseña chat2db",
      "chat2db community edition",
      "cliente de base de datos con ia",
      "herramienta text to sql",
      "licencia chat2db"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chat2DB es un cliente de bases de datos y espacio SQL que añade un asistente de IA para escribir, explicar y optimizar SQL.** La edición Community gratuita funciona en Windows, macOS y Linux, o como interfaz web en Docker. La IA no viene incluida: conectas un modelo propio, y el código nombra proveedores en la nube. Esta reseña se basa en el repositorio, la licencia y los sitios web, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Chat2DB ejecuta modelos de IA en local?",
        "answer": "La aplicación se ejecuta en tu equipo, pero no incluye ningún modelo. El asistente de IA llama a un modelo que conectas tú; el código enumera OpenAI, Claude, Gemini y MiniMax. Las fuentes leídas no nombran motores locales como Ollama.",
        "bullets": [
          "La licencia Community es una Apache 2.0 modificada: código disponible, no simple código abierto.",
          "La edición Community es gratuita; Pro, Local y Enterprise son de pago.",
          "Instaladores para macOS, Windows y Linux, imagen de Docker y una CLI con compatibilidad con MCP."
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
        "label": "Obtener Chat2DB",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-chat2db"
      },
      {
        "label": "IA y tu propio modelo",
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
            "text": "Chat2DB es un cliente de bases de datos y espacio SQL para más de 40 bases, con un asistente de IA para SQL."
          },
          {
            "type": "plain-terms",
            "text": "Conectas tus bases de datos, escribes y ejecutas SQL, y pides al asistente que genere, explique u optimice consultas con el modelo de IA que aportes."
          }
        ],
        "items": [
          "La edición Community es gratuita y se ejecuta en tu equipo; Pro, Local y Enterprise son ediciones comerciales.",
          "Licencia desde la versión 5.3.0: Apache 2.0 modificada, con límites para ofrecerla a terceros como producto o servicio.",
          "La IA usa un modelo que conectas; el código enumera OpenAI, Claude, Gemini y MiniMax.",
          "La versión estable 5.3.8 salió el 9 de octubre de 2026; el último commit es del 11 de noviembre de 2026.",
          "Una CLI aparte con compatibilidad con MCP permite que agentes de código trabajen con tus bases de datos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Chat2DB",
        "content": [
          "**Descarga el instalador Community desde GitHub Releases o ejecuta la imagen de Docker para una interfaz en el navegador.** La página de descargas del sitio oficial ofrece además las ediciones de pago Pro y Local."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[chat2db.ai](https://chat2db.ai)"
          },
          {
            "Elemento": "Página de descargas",
            "Enlace": "[chat2db.ai/download](https://chat2db.ai/download)"
          },
          {
            "Elemento": "Releases (instaladores)",
            "Enlace": "[GitHub Releases](https://github.com/OtterMind/Chat2DB/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Chat2DB docs](https://chat2db-ai.com/resources/docs/start-guide/getting-started)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[chat2db.ai/pricing](https://chat2db.ai/pricing)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[OtterMind](https://ottermind.ai/privacy)"
          }
        ],
        "note": "Los instaladores son .dmg para macOS, .msi para Windows y .AppImage, .deb o .rpm para Linux. La vía Docker requiere 2 núcleos de CPU y 4 GiB de RAM, y el README indica que la interfaz web debe permanecer vinculada a 127.0.0.1."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Chat2DB"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Chat2DB": "5.3.8 (estable)"
          },
          {
            "Atributo": "Publicada",
            "Chat2DB": "9 de octubre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Chat2DB": "11 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Chat2DB": "Apache 2.0 modificada (5.3.0 y posteriores)"
          },
          {
            "Atributo": "Plataforma",
            "Chat2DB": "macOS, Windows, Linux; Docker"
          },
          {
            "Atributo": "IA",
            "Chat2DB": "Tu propio modelo; ninguno incluido"
          },
          {
            "Atributo": "Precio",
            "Chat2DB": "Community gratis; Pro, Local, Enterprise de pago"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chat2db",
        "title": "Qué hace Chat2DB",
        "content": [
          "**Chat2DB reúne un editor SQL, un explorador de datos y un asistente de IA en un solo cliente.** El README enumera más de 40 bases de datos, entre ellas MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB y Redis, y más mediante plugins.",
          "Puedes editar, autocompletar, formatear y ejecutar SQL, explorar metadatos, editar los datos de las tablas directamente, importar y exportar datos y crear paneles y gráficos.",
          "El proyecto también publica una CLI de código abierto con compatibilidad con MCP. La vista previa temprana 5.4.0 añade un entorno de agente local opcional con skills y herramientas de archivos y terminal, que descarga su entorno tras tu confirmación."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "IA: tu propio modelo",
        "content": [
          "**La edición Community no incluye ningún modelo de IA; conectas el tuyo.** El README describe cómo generar, explicar y optimizar SQL en lenguaje natural con un modelo de tu elección.",
          "La IA alojada pertenece a las ediciones de pago. PromptQuorum no encontró ninguna indicación sobre ejecutar un modelo local como Ollama y no probó ninguno."
        ],
        "columns": [
          "Ajuste",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Ajuste": "Proveedores en el código",
            "Qué dicen las fuentes": "OpenAI, Claude, Gemini, MiniMax"
          },
          {
            "Ajuste": "Otros endpoints",
            "Qué dicen las fuentes": "Hay un adaptador compatible con OpenAI en el código"
          },
          {
            "Ajuste": "Claves de API guardadas",
            "Qué dicen las fuentes": "Cifradas con AES-256-GCM (README)"
          },
          {
            "Ajuste": "IA alojada",
            "Qué dicen las fuentes": "Ediciones Pro y Local, no Community"
          },
          {
            "Ajuste": "Motores locales",
            "Qué dicen las fuentes": "No nombrados en las fuentes leídas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Chat2DB Community guarda sus datos en tu equipo, pero las solicitudes de IA van al proveedor que elijas.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "El README describe Community como una aplicación de un solo usuario, local-first y sin cuentas; la interfaz web debe permanecer en 127.0.0.1 y no exponerse a redes no fiables.",
          "Las contraseñas de las fuentes de datos y las claves de IA se cifran con una clave por instalación; si pierdes el archivo de clave, quedan ilegibles.",
          "Lo que recibe el proveedor de IA depende de tus prompts y de sus condiciones; las fuentes leídas no describen el flujo de datos.",
          "Sin autorización escrita, la licencia prohíbe ofrecer Chat2DB a terceros como producto o servicio, la entrega gestionada y el uso OEM o de marca blanca. El uso interno en tu propia organización está permitido según el texto de la licencia; esto no es asesoramiento legal.",
          "La licencia nombra una empresa de Hangzhou (China), mientras que la política de privacidad de OtterMind nombra una de Singapur y no menciona Chat2DB; por eso aquí no se muestra el país de la empresa."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chat2DB frente a alternativas",
        "content": [
          "Estas herramientas de bases de datos con IA también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Chat2DB",
            "Elígela si": "Quieres un espacio SQL de escritorio con tu propio modelo de IA",
            "Precio": "Community gratis"
          },
          {
            "Herramienta": "[LibreDB Studio](/es/power-local-llm/libredb-studio-review)",
            "Elígela si": "Quieres un editor SQL en el navegador con licencia MIT cuya IA pueda usar Ollama",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Baserow](/es/power-local-llm/baserow-review)",
            "Elígela si": "Quieres una base de datos sin código con un campo de IA en vez de un cliente SQL",
            "Precio": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Chat2DB es gratis?",
            "a": "La edición Community es gratuita. Pro, Local y Enterprise son ediciones de pago con IA alojada, cuentas, sincronización y funciones de equipo."
          },
          {
            "q": "¿Chat2DB es de código abierto?",
            "a": "Las versiones anteriores a 5.3.0 usan Apache 2.0. Desde la 5.3.0 la licencia es una Apache 2.0 modificada con condiciones adicionales: código disponible, no simple código abierto."
          },
          {
            "q": "¿Puedo usar un modelo local?",
            "a": "Las fuentes leídas nombran OpenAI, Claude, Gemini y MiniMax y un adaptador compatible con OpenAI. No nombran Ollama ni otros motores locales."
          },
          {
            "q": "¿Qué bases de datos admite?",
            "a": "El README enumera más de 40, entre ellas MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB y Redis, y más mediante plugins."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Chat2DB encaja con quienes quieren un único espacio SQL para muchas bases de datos y no les importa conectar su propio proveedor de IA.",
          "Las reservas: no incluye ningún modelo, la licencia limita ofrecerlo a terceros, los modelos locales no están documentados y el país de la empresa no está claro."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/OtterMind/Chat2DB) — README y repositorio.",
          "[Releases](https://github.com/OtterMind/Chat2DB/releases) — versión 5.3.8 e instaladores.",
          "[Licence](https://github.com/OtterMind/Chat2DB/blob/main/LICENSE) — condiciones de la licencia.",
          "[Security policy](https://github.com/OtterMind/Chat2DB/blob/main/SECURITY.md) — modelo de seguridad de un solo usuario.",
          "[chat2db.ai](https://chat2db.ai) — resumen del producto.",
          "[Pricing](https://chat2db.ai/pricing) — ediciones.",
          "[OtterMind privacy policy](https://ottermind.ai/privacy) — políticas de la empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de LibreDB Studio](/es/power-local-llm/libredb-studio-review) — un editor SQL en el navegador con IA local opcional.",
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
    "heroImage": "/images/chat2db-review-hero-fr.webp",
    "title": "Test de Chat2DB : client de bases de données avec IA et espace SQL",
    "seoTitle": "Chat2DB : client de bases de données IA, code source ouvert",
    "intro": "Chat2DB est un client de bases de données et un espace de travail SQL pour Windows, macOS et Linux, avec un assistant IA qui utilise un modèle que vous connectez vous-même. Ce test couvre les téléchargements, la licence, la configuration de l’IA, les limites de confidentialité et les outils à comparer.",
    "metaDescription": "Chat2DB est un client gratuit pour plus de 40 bases de données, avec assistant IA via votre propre modèle et licence Apache 2.0 modifiée. Téléchargements, IA, limites.",
    "twitterDescription": "Test de Chat2DB : client de bases de données IA et espace SQL, édition Community gratuite, votre propre modèle d’IA. Sources vérifiées, non testé en pratique.",
    "audience": "Développeurs, administrateurs de bases et analystes qui veulent un espace SQL de bureau pour de nombreuses bases et acceptent de connecter leur propre fournisseur d’IA.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chat2db review",
    "targetKeywords": [
      "test chat2db",
      "chat2db community edition",
      "client base de données ia",
      "outil text to sql",
      "licence chat2db"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chat2DB est un client de bases de données et un espace SQL qui ajoute un assistant IA à l’écriture, à l’explication et à l’optimisation du SQL.** L’édition Community gratuite fonctionne sous Windows, macOS et Linux, ou comme interface web Docker. L’IA n’est pas intégrée : vous connectez votre propre modèle, et le code nomme des fournisseurs cloud. Ce test repose sur le dépôt, la licence et les sites, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Chat2DB exécute-t-il des modèles d’IA en local ?",
        "answer": "L’application tourne sur votre ordinateur, mais elle ne fournit aucun modèle. L’assistant IA appelle un modèle que vous connectez ; le code cite OpenAI, Claude, Gemini et MiniMax. Les sources lues ne nomment pas de moteurs locaux comme Ollama.",
        "bullets": [
          "La licence Community est une Apache 2.0 modifiée : code source disponible, pas du simple open source.",
          "L’édition Community est gratuite ; Pro, Local et Enterprise sont payantes.",
          "Installateurs pour macOS, Windows et Linux, image Docker et CLI avec prise en charge de MCP."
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
        "label": "Obtenir Chat2DB",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-chat2db"
      },
      {
        "label": "IA et votre propre modèle",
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
            "text": "Chat2DB est un client de bases de données et un espace SQL pour plus de 40 bases, avec un assistant IA pour le SQL."
          },
          {
            "type": "plain-terms",
            "text": "Vous connectez vos bases, écrivez et exécutez du SQL, et demandez à l’assistant de générer, d’expliquer ou d’optimiser des requêtes avec le modèle d’IA que vous fournissez."
          }
        ],
        "items": [
          "L’édition Community est gratuite et tourne sur votre machine ; Pro, Local et Enterprise sont des éditions commerciales.",
          "Licence depuis la version 5.3.0 : Apache 2.0 modifiée, avec des limites pour l’offrir à des tiers comme produit ou service.",
          "L’IA utilise un modèle que vous connectez ; le code cite OpenAI, Claude, Gemini et MiniMax.",
          "La version stable 5.3.8 est sortie le 9 octobre 2026 ; le dernier commit date du 11 novembre 2026.",
          "Une CLI distincte avec prise en charge de MCP permet à des agents de code de travailler avec vos bases."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Chat2DB",
        "content": [
          "**Téléchargez l’installateur Community depuis GitHub Releases, ou lancez l’image Docker pour une interface dans le navigateur.** La page de téléchargement du site officiel propose aussi les éditions payantes Pro et Local."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[chat2db.ai](https://chat2db.ai)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[chat2db.ai/download](https://chat2db.ai/download)"
          },
          {
            "Élément": "Releases (installateurs)",
            "Lien": "[GitHub Releases](https://github.com/OtterMind/Chat2DB/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Chat2DB docs](https://chat2db-ai.com/resources/docs/start-guide/getting-started)"
          },
          {
            "Élément": "Offres et tarifs",
            "Lien": "[chat2db.ai/pricing](https://chat2db.ai/pricing)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[OtterMind](https://ottermind.ai/privacy)"
          }
        ],
        "note": "Les installateurs sont .dmg pour macOS, .msi pour Windows et .AppImage, .deb ou .rpm pour Linux. La voie Docker demande 2 cœurs de processeur et 4 Gio de RAM, et le README indique que l’interface web doit rester liée à 127.0.0.1."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Chat2DB"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Chat2DB": "5.3.8 (stable)"
          },
          {
            "Critère": "Publiée",
            "Chat2DB": "9 octobre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "Chat2DB": "11 novembre 2026"
          },
          {
            "Critère": "Licence",
            "Chat2DB": "Apache 2.0 modifiée (5.3.0 et suivantes)"
          },
          {
            "Critère": "Plateforme",
            "Chat2DB": "macOS, Windows, Linux ; Docker"
          },
          {
            "Critère": "IA",
            "Chat2DB": "Votre propre modèle ; aucun inclus"
          },
          {
            "Critère": "Prix",
            "Chat2DB": "Community gratuite ; Pro, Local, Enterprise payantes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chat2db",
        "title": "Ce que fait Chat2DB",
        "content": [
          "**Chat2DB réunit un éditeur SQL, un navigateur de données et un assistant IA dans un seul client.** Le README cite plus de 40 bases, dont MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB et Redis, et d’autres via des plugins.",
          "Vous pouvez modifier, compléter, formater et exécuter du SQL, parcourir les métadonnées, modifier les données des tables sur place, importer et exporter des données et créer des tableaux de bord et des graphiques.",
          "Le projet publie aussi une CLI open source avec prise en charge de MCP. L’aperçu précoce 5.4.0 ajoute un environnement d’agent local optionnel avec des skills et des outils de fichiers et de terminal, qui télécharge son environnement après votre confirmation."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "IA : votre propre modèle",
        "content": [
          "**L’édition Community n’inclut aucun modèle d’IA ; vous connectez le vôtre.** Le README décrit la génération, l’explication et l’optimisation du SQL en langage naturel avec un modèle de votre choix.",
          "L’IA hébergée relève des éditions payantes. PromptQuorum n’a trouvé aucune indication sur l’exécution d’un modèle local comme Ollama et n’en a testé aucun."
        ],
        "columns": [
          "Réglage",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Réglage": "Fournisseurs dans le code",
            "Ce que disent les sources": "OpenAI, Claude, Gemini, MiniMax"
          },
          {
            "Réglage": "Autres points d’accès",
            "Ce que disent les sources": "Un adaptateur compatible OpenAI existe dans le code"
          },
          {
            "Réglage": "Clés d’API stockées",
            "Ce que disent les sources": "Chiffrées en AES-256-GCM (README)"
          },
          {
            "Réglage": "IA hébergée",
            "Ce que disent les sources": "Éditions Pro et Local, pas Community"
          },
          {
            "Réglage": "Moteurs locaux",
            "Ce que disent les sources": "Non nommés dans les sources lues"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Chat2DB Community stocke ses données sur votre machine, mais les requêtes d’IA partent vers le fournisseur que vous choisissez.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Le README décrit Community comme une application mono-utilisateur, local-first et sans comptes ; l’interface web doit rester sur 127.0.0.1 et ne pas être exposée à des réseaux non fiables.",
          "Les mots de passe des sources de données et les clés d’IA sont chiffrés avec une clé propre à l’installation ; perdre le fichier de clé les rend illisibles.",
          "Ce que reçoit le fournisseur d’IA dépend de vos prompts et de ses conditions ; les sources lues ne décrivent pas le flux de données.",
          "Sans autorisation écrite, la licence interdit d’offrir Chat2DB à des tiers comme produit ou service, la prestation gérée, l’usage OEM et en marque blanche. L’usage interne dans votre propre organisation est autorisé selon le texte de la licence ; ceci ne constitue pas un conseil juridique.",
          "La licence nomme une société de Hangzhou (Chine), la politique de confidentialité d’OtterMind une société de Singapour sans mentionner Chat2DB ; aucun pays d’entreprise n’est donc affiché ici."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chat2DB face aux alternatives",
        "content": [
          "Ces outils de bases de données avec IA figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Chat2DB",
            "À choisir si": "Vous voulez un espace SQL de bureau avec votre propre modèle d’IA",
            "Prix": "Community gratuite"
          },
          {
            "Outil": "[LibreDB Studio](/fr/power-local-llm/libredb-studio-review)",
            "À choisir si": "Vous voulez un éditeur SQL dans le navigateur sous licence MIT dont l’IA peut utiliser Ollama",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Baserow](/fr/power-local-llm/baserow-review)",
            "À choisir si": "Vous voulez une base no-code avec un champ IA plutôt qu’un client SQL",
            "Prix": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Chat2DB est-il gratuit ?",
            "a": "L’édition Community est gratuite. Pro, Local et Enterprise sont des éditions payantes avec IA hébergée, comptes, synchronisation et fonctions d’équipe."
          },
          {
            "q": "Chat2DB est-il open source ?",
            "a": "Les versions antérieures à 5.3.0 sont sous Apache 2.0. Depuis la 5.3.0, la licence est une Apache 2.0 modifiée avec des conditions supplémentaires : le code est disponible, sans être du simple open source."
          },
          {
            "q": "Puis-je utiliser un modèle local ?",
            "a": "Les sources lues citent OpenAI, Claude, Gemini et MiniMax ainsi qu’un adaptateur compatible OpenAI. Elles ne nomment ni Ollama ni d’autres moteurs locaux."
          },
          {
            "q": "Quelles bases de données sont prises en charge ?",
            "a": "Le README en cite plus de 40, dont MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB et Redis, et d’autres via des plugins."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Chat2DB convient à ceux qui veulent un seul espace SQL pour de nombreuses bases et acceptent de connecter leur propre fournisseur d’IA.",
          "Les réserves : aucun modèle n’est inclus, la licence limite l’offre à des tiers, les modèles locaux ne sont pas documentés et le pays de la société n’est pas clair."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/OtterMind/Chat2DB) — README et dépôt.",
          "[Releases](https://github.com/OtterMind/Chat2DB/releases) — version 5.3.8 et installateurs.",
          "[Licence](https://github.com/OtterMind/Chat2DB/blob/main/LICENSE) — conditions de licence.",
          "[Security policy](https://github.com/OtterMind/Chat2DB/blob/main/SECURITY.md) — modèle de sécurité mono-utilisateur.",
          "[chat2db.ai](https://chat2db.ai) — présentation du produit.",
          "[Pricing](https://chat2db.ai/pricing) — éditions.",
          "[OtterMind privacy policy](https://ottermind.ai/privacy) — politiques de l’entreprise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de LibreDB Studio](/fr/power-local-llm/libredb-studio-review) — un éditeur SQL dans le navigateur avec IA locale en option.",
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
    "heroImage": "/images/chat2db-review-hero-ja.webp",
    "title": "Chat2DBレビュー：AI対応データベースクライアントとSQLワークスペース",
    "seoTitle": "Chat2DBレビュー：AI対応DBクライアント、ソース公開型",
    "intro": "Chat2DBは、Windows・macOS・Linux向けのデータベースクライアント兼SQLワークスペースで、自分で接続したモデルを使うAIアシスタントを備えています。ダウンロード、ライセンス、AIの設定、プライバシー上の制限、比較対象のツールを解説します。",
    "metaDescription": "Chat2DBは40以上のデータベースに対応する無料のCommunity版DBクライアント。自分のAIモデルを使い、ライセンスは改変Apache 2.0。入手方法とAI設定、制限を解説。",
    "twitterDescription": "Chat2DBレビュー：AI対応DBクライアントとSQLワークスペース。Community版は無料で、AIモデルは自分で用意。情報源を確認済み、実機テストなし。",
    "audience": "多数のデータベースを1つのデスクトップSQLワークスペースで扱いたく、自分のAIプロバイダーを接続してもよい開発者、DBA、アナリスト。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chat2db review",
    "targetKeywords": [
      "chat2db レビュー",
      "chat2db community版",
      "AI データベースクライアント",
      "text to sql ツール",
      "chat2db ライセンス"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chat2DBは、SQLの作成・説明・最適化にAIアシスタントを加えたデータベースクライアント兼SQLワークスペースです。** 無料のCommunity版はWindows、macOS、Linuxで動作し、DockerのWebインターフェースとしても使えます。AIは内蔵されておらず、自分のモデルを接続します。コードにはクラウドのプロバイダーが記載されています。このレビューはリポジトリ、ライセンス、公式サイトに基づいており、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Chat2DBはAIモデルをローカルで実行しますか？",
        "answer": "アプリ自体は自分のコンピューターで動きますが、モデルは同梱されていません。AIアシスタントは自分で接続したモデルを呼び出し、コードにはOpenAI、Claude、Gemini、MiniMaxが記載されています。確認した情報源にOllamaなどのローカルエンジンの記載はありません。",
        "bullets": [
          "Communityのライセンスは改変Apache 2.0で、通常のオープンソースではなくソース公開型です。",
          "Community版は無料で、Pro・Local・Enterpriseは有料版です。",
          "macOS・Windows・Linux用インストーラー、Dockerイメージ、MCP対応のCLIがあります。"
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
        "label": "Chat2DBの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "機能",
        "anchor": "what-is-chat2db"
      },
      {
        "label": "AIと自分のモデル",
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
            "text": "Chat2DBは、40以上のデータベースに対応し、SQL向けAIアシスタントを備えたデータベースクライアント兼SQLワークスペースです。"
          },
          {
            "type": "plain-terms",
            "text": "データベースに接続してSQLを書いて実行し、自分で用意したAIモデルでクエリの生成・説明・最適化をアシスタントに任せられます。"
          }
        ],
        "items": [
          "Community版は無料で自分のPC上で動作し、Pro・Local・Enterpriseは商用版です。",
          "バージョン5.3.0以降のライセンスは改変Apache 2.0で、製品やサービスとして他者に提供することに制限があります。",
          "AIは自分で接続したモデルを使い、コードにはOpenAI、Claude、Gemini、MiniMaxが記載されています。",
          "安定版5.3.8は2026年10月9日に公開され、最後のコミットは2026年11月11日です。",
          "別のMCP対応CLIにより、コーディングエージェントがデータベースを扱えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Chat2DBを入手する",
        "content": [
          "**Community版のインストーラーはGitHub Releasesから入手するか、ブラウザで使うならDockerイメージを実行します。** 公式サイトのダウンロードページには有料のPro版とLocal版もあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[chat2db.ai](https://chat2db.ai)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[chat2db.ai/download](https://chat2db.ai/download)"
          },
          {
            "項目": "Releases（インストーラー）",
            "リンク": "[GitHub Releases](https://github.com/OtterMind/Chat2DB/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Chat2DB docs](https://chat2db-ai.com/resources/docs/start-guide/getting-started)"
          },
          {
            "項目": "プランと料金",
            "リンク": "[chat2db.ai/pricing](https://chat2db.ai/pricing)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[OtterMind](https://ottermind.ai/privacy)"
          }
        ],
        "note": "インストーラーはmacOS用.dmg、Windows用.msi、Linux用.AppImage・.deb・.rpmです。Dockerでは2 CPUコアと4 GiBのRAMが必要で、READMEはWebインターフェースを127.0.0.1に限定するよう求めています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Chat2DB"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Chat2DB": "5.3.8（安定版）"
          },
          {
            "項目": "公開日",
            "Chat2DB": "2026年10月9日"
          },
          {
            "項目": "最終更新",
            "Chat2DB": "2026年11月11日"
          },
          {
            "項目": "ライセンス",
            "Chat2DB": "改変Apache 2.0（5.3.0以降）"
          },
          {
            "項目": "対応環境",
            "Chat2DB": "macOS、Windows、Linux、Docker"
          },
          {
            "項目": "AI",
            "Chat2DB": "自分のモデル（同梱なし）"
          },
          {
            "項目": "価格",
            "Chat2DB": "Community版は無料、Pro・Local・Enterpriseは有料"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chat2db",
        "title": "Chat2DBでできること",
        "content": [
          "**Chat2DBは、SQLエディター、データブラウザー、AIアシスタントを1つのクライアントにまとめたツールです。** READMEにはMySQL、PostgreSQL、Oracle、SQL Server、ClickHouse、MongoDB、Redisなど40以上のデータベースが挙げられ、プラグインでさらに追加できます。",
          "SQLの編集・補完・整形・実行、メタデータの閲覧、テーブルデータのその場編集、データのインポートとエクスポート、ダッシュボードとグラフの作成ができます。",
          "プロジェクトはMCP対応のオープンソースCLIも公開しています。5.4.0の早期プレビューには、スキルやファイル・ターミナルツールを備えた任意のローカルエージェント実行環境が加わり、確認後に実行環境をダウンロードします。"
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "AI：自分のモデルを使う",
        "content": [
          "**Community版にAIモデルは含まれず、自分のモデルを接続します。** READMEには、選んだモデルで自然言語からSQLを生成・説明・最適化すると書かれています。",
          "ホスト型AIは有料版の機能です。OllamaなどのローカルモデルについてPromptQuorumは記載を見つけられず、試してもいません。"
        ],
        "columns": [
          "設定",
          "情報源の記載"
        ],
        "rows": [
          {
            "設定": "コード内のプロバイダー",
            "情報源の記載": "OpenAI、Claude、Gemini、MiniMax"
          },
          {
            "設定": "その他のエンドポイント",
            "情報源の記載": "コードにOpenAI互換アダプターあり"
          },
          {
            "設定": "保存されるAPIキー",
            "情報源の記載": "AES-256-GCMで暗号化（README）"
          },
          {
            "設定": "ホスト型AI",
            "情報源の記載": "ProとLocal版のみ、Communityは対象外"
          },
          {
            "設定": "ローカルエンジン",
            "情報源の記載": "確認した情報源に記載なし"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**Chat2DB Communityはデータを自分のPCに保存しますが、AIへのリクエストは選んだプロバイダーに送られます。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "READMEはCommunityを、アカウントのない単一ユーザー向けのローカルファーストアプリと説明しています。Webインターフェースは127.0.0.1に限定し、信頼できないネットワークに公開してはいけません。",
          "データソースのパスワードとAIキーはインストールごとの鍵で暗号化され、鍵ファイルを失うと読めなくなります。",
          "AIプロバイダーが受け取る内容はプロンプトと提供元の規約によって決まり、確認した情報源にデータの流れの説明はありません。",
          "ライセンスは、書面による許可なしにChat2DBを製品やサービスとして他者へ提供すること、マネージド提供、OEM、ホワイトラベル利用を禁じています。社内利用はライセンス本文上は認められていますが、法的助言ではありません。",
          "ライセンスは中国・杭州の会社を、OtterMindのプライバシーポリシーはシンガポールの会社を挙げ、Chat2DBには触れていないため、ここでは会社の所在国を表示しません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chat2DBと代替ツールの比較",
        "content": [
          "AI対応のデータベースツールとして、次のものもディレクトリに載っています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Chat2DB",
            "選ぶ場面": "自分のAIモデルを使うデスクトップのSQLワークスペースがほしい",
            "価格": "Community版は無料"
          },
          {
            "ツール": "[LibreDB Studio](/ja/power-local-llm/libredb-studio-review)",
            "選ぶ場面": "AIでOllamaを使えるMITライセンスのブラウザ型SQLエディターがほしい",
            "価格": "無料"
          },
          {
            "ツール": "[Baserow](/ja/power-local-llm/baserow-review)",
            "選ぶ場面": "SQLクライアントではなく、AIフィールド付きのノーコードデータベースがほしい",
            "価格": "フリーミアム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Chat2DBは無料ですか？",
            "a": "Community版は無料です。Pro・Local・Enterpriseは、ホスト型AI、アカウント、同期、チーム機能を備えた有料版です。"
          },
          {
            "q": "Chat2DBはオープンソースですか？",
            "a": "5.3.0より前のバージョンはApache 2.0です。5.3.0以降は追加条件付きの改変Apache 2.0で、通常のオープンソースではなくソース公開型です。"
          },
          {
            "q": "ローカルモデルは使えますか？",
            "a": "確認した情報源にはOpenAI、Claude、Gemini、MiniMaxとOpenAI互換アダプターが載っています。Ollamaなどのローカルエンジンの記載はありません。"
          },
          {
            "q": "どのデータベースに対応していますか？",
            "a": "READMEにはMySQL、PostgreSQL、Oracle、SQL Server、ClickHouse、MongoDB、Redisなど40以上が挙げられ、プラグインでさらに追加できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Chat2DBは、多数のデータベースを1つのSQLワークスペースで扱いたく、自分のAIプロバイダーを接続してもよい人に向いています。",
          "留意点：モデルは同梱されず、ライセンスは他者への提供を制限し、ローカルモデルの記載はなく、会社の所在国も不明です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/OtterMind/Chat2DB) — READMEとリポジトリ。",
          "[Releases](https://github.com/OtterMind/Chat2DB/releases) — バージョン5.3.8とインストーラー。",
          "[Licence](https://github.com/OtterMind/Chat2DB/blob/main/LICENSE) — ライセンス条項。",
          "[Security policy](https://github.com/OtterMind/Chat2DB/blob/main/SECURITY.md) — 単一ユーザー前提のセキュリティモデル。",
          "[chat2db.ai](https://chat2db.ai) — 製品概要。",
          "[Pricing](https://chat2db.ai/pricing) — エディション。",
          "[OtterMind privacy policy](https://ottermind.ai/privacy) — 会社のポリシー。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LibreDB Studioレビュー](/ja/power-local-llm/libredb-studio-review) — ローカルAIも使えるブラウザ型SQLエディター。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/chat2db-review-hero-zh.webp",
    "title": "Chat2DB 评测：AI 数据库客户端与 SQL 工作区",
    "seoTitle": "Chat2DB 评测：AI 数据库客户端，源码可用",
    "intro": "Chat2DB 是适用于 Windows、macOS 和 Linux 的数据库客户端和 SQL 工作区，AI 助手使用你自己接入的模型。本文介绍下载方式、许可证、AI 设置、隐私限制以及可对比的工具。",
    "metaDescription": "Chat2DB 是支持 40 多种数据库的免费 Community 版客户端，AI 使用你自己的模型，许可证为修改版 Apache 2.0。下载、AI 设置与限制。",
    "twitterDescription": "Chat2DB 评测：AI 数据库客户端与 SQL 工作区，Community 版免费，需自带 AI 模型。已核对来源，未做实际测试。",
    "audience": "想用一个桌面 SQL 工作区管理多种数据库、并愿意接入自己的 AI 服务商的开发者、DBA 和分析师。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chat2db review",
    "targetKeywords": [
      "chat2db 评测",
      "chat2db community 版",
      "ai 数据库客户端",
      "text to sql 工具",
      "chat2db 许可证"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chat2DB 是一款数据库客户端和 SQL 工作区，用 AI 助手辅助编写、解释和优化 SQL。** 免费的 Community 版可在 Windows、macOS 和 Linux 上运行，也可作为 Docker 网页界面使用。AI 并非内置：你需要接入自己的模型，代码中列出的是云端服务商。本文基于代码仓库、许可证和官方网站，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Chat2DB 会在本地运行 AI 模型吗？",
        "answer": "应用运行在你自己的电脑上，但不附带任何模型。AI 助手调用你接入的模型，代码中列出 OpenAI、Claude、Gemini 和 MiniMax。已阅读的来源没有提到 Ollama 等本地引擎。",
        "bullets": [
          "Community 许可证是修改版 Apache 2.0，属于源码可用，而非普通开源。",
          "Community 版免费；Pro、Local 和 Enterprise 为付费版本。",
          "提供 macOS、Windows、Linux 安装包、Docker 镜像和支持 MCP 的 CLI。"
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
        "label": "获取 Chat2DB",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-chat2db"
      },
      {
        "label": "AI 与自带模型",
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
            "text": "Chat2DB 是支持 40 多种数据库的数据库客户端和 SQL 工作区，带有 SQL 的 AI 助手。"
          },
          {
            "type": "plain-terms",
            "text": "你连接数据库、编写并运行 SQL，再让助手用你提供的 AI 模型生成、解释或优化查询。"
          }
        ],
        "items": [
          "Community 版免费并在你的电脑上运行；Pro、Local 和 Enterprise 是商业版本。",
          "5.3.0 起的许可证：修改版 Apache 2.0，对作为产品或服务提供给他人有限制。",
          "AI 使用你接入的模型；代码中列出 OpenAI、Claude、Gemini 和 MiniMax。",
          "稳定版 5.3.8 发布于 2026 年 10 月 9 日；最后一次提交是 2026 年 11 月 11 日。",
          "另有支持 MCP 的 CLI，可让编码智能体操作你的数据库。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Chat2DB",
        "content": [
          "**从 GitHub Releases 下载 Community 安装包，或运行 Docker 镜像以使用浏览器界面。** 官网下载页还提供付费的 Pro 和 Local 版本。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[chat2db.ai](https://chat2db.ai)"
          },
          {
            "项目": "下载页面",
            "链接": "[chat2db.ai/download](https://chat2db.ai/download)"
          },
          {
            "项目": "Releases（安装包）",
            "链接": "[GitHub Releases](https://github.com/OtterMind/Chat2DB/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB)"
          },
          {
            "项目": "文档",
            "链接": "[Chat2DB docs](https://chat2db-ai.com/resources/docs/start-guide/getting-started)"
          },
          {
            "项目": "方案与价格",
            "链接": "[chat2db.ai/pricing](https://chat2db.ai/pricing)"
          },
          {
            "项目": "隐私政策",
            "链接": "[OtterMind](https://ottermind.ai/privacy)"
          }
        ],
        "note": "安装包格式：macOS 为 .dmg，Windows 为 .msi，Linux 为 .AppImage、.deb 或 .rpm。Docker 方式需要 2 个 CPU 核心和 4 GiB 内存，README 说明网页界面必须绑定在 127.0.0.1。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Chat2DB"
        ],
        "rows": [
          {
            "项目": "版本",
            "Chat2DB": "5.3.8（稳定版）"
          },
          {
            "项目": "发布日期",
            "Chat2DB": "2026 年 10 月 9 日"
          },
          {
            "项目": "最近更新",
            "Chat2DB": "2026 年 11 月 11 日"
          },
          {
            "项目": "许可证",
            "Chat2DB": "修改版 Apache 2.0（5.3.0 及以后）"
          },
          {
            "项目": "平台",
            "Chat2DB": "macOS、Windows、Linux；Docker"
          },
          {
            "项目": "AI",
            "Chat2DB": "自带模型；不含模型"
          },
          {
            "项目": "价格",
            "Chat2DB": "Community 免费；Pro、Local、Enterprise 付费"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chat2db",
        "title": "Chat2DB 能做什么",
        "content": [
          "**Chat2DB 把 SQL 编辑器、数据浏览器和 AI 助手合在一个客户端里。** README 列出 40 多种数据库，包括 MySQL、PostgreSQL、Oracle、SQL Server、ClickHouse、MongoDB 和 Redis，还可通过插件扩展。",
          "你可以编辑、补全、格式化并运行 SQL，浏览元数据，就地编辑表数据，导入导出数据，并创建仪表盘和图表。",
          "项目还发布了支持 MCP 的开源 CLI。5.4.0 早期预览版增加了可选的本地智能体运行时，带有技能以及文件和终端工具，确认后才会下载运行时。"
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "AI：使用自己的模型",
        "content": [
          "**Community 版不含 AI 模型，需要接入你自己的模型。** README 说明可用你选择的模型，以自然语言生成、解释和优化 SQL。",
          "托管 AI 属于付费版本。PromptQuorum 没有找到关于运行 Ollama 等本地模型的说明，也没有测试过。"
        ],
        "columns": [
          "设置",
          "来源所述"
        ],
        "rows": [
          {
            "设置": "代码中的服务商",
            "来源所述": "OpenAI、Claude、Gemini、MiniMax"
          },
          {
            "设置": "其他端点",
            "来源所述": "代码中有兼容 OpenAI 的适配器"
          },
          {
            "设置": "保存的 API 密钥",
            "来源所述": "使用 AES-256-GCM 加密（README）"
          },
          {
            "设置": "托管 AI",
            "来源所述": "Pro 和 Local 版，不含 Community"
          },
          {
            "设置": "本地引擎",
            "来源所述": "已读来源中未提及"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**Chat2DB Community 把数据存放在你的电脑上，但 AI 请求会发送给你选择的服务商。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "README 称 Community 是没有用户账号的单用户本地优先应用；网页界面必须保持在 127.0.0.1，不能暴露给不受信任的网络。",
          "数据源密码和 AI 密钥用每次安装独有的密钥加密；密钥文件丢失后它们将无法读取。",
          "AI 服务商会收到什么取决于你的提示词和该服务商的条款；已读来源没有描述数据流向。",
          "未经书面授权，许可证禁止把 Chat2DB 作为产品或服务提供给外部方、托管交付、OEM 和白标使用。按许可证文本，在自己组织内部使用是允许的；这不构成法律建议。",
          "许可证提到一家中国杭州的公司，而 OtterMind 的隐私政策提到一家新加坡公司且未提及 Chat2DB，因此这里不显示公司所在国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chat2DB 与替代工具",
        "content": [
          "以下带 AI 的数据库工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选择的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Chat2DB",
            "适合选择的情况": "你想要使用自带 AI 模型的桌面 SQL 工作区",
            "价格": "Community 免费"
          },
          {
            "工具": "[LibreDB Studio](/zh/power-local-llm/libredb-studio-review)",
            "适合选择的情况": "你想要 MIT 许可、基于浏览器、AI 可用 Ollama 的 SQL 编辑器",
            "价格": "免费"
          },
          {
            "工具": "[Baserow](/zh/power-local-llm/baserow-review)",
            "适合选择的情况": "你想要带 AI 字段的无代码数据库，而不是 SQL 客户端",
            "价格": "免费增值"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Chat2DB 免费吗？",
            "a": "Community 版免费。Pro、Local 和 Enterprise 是付费版本，带有托管 AI、账号、同步和团队功能。"
          },
          {
            "q": "Chat2DB 是开源的吗？",
            "a": "5.3.0 之前的版本使用 Apache 2.0。从 5.3.0 起许可证是附加条件的修改版 Apache 2.0，属于源码可用，而非普通开源。"
          },
          {
            "q": "可以使用本地模型吗？",
            "a": "已读来源列出 OpenAI、Claude、Gemini、MiniMax 和一个兼容 OpenAI 的适配器，没有提到 Ollama 或其他本地引擎。"
          },
          {
            "q": "支持哪些数据库？",
            "a": "README 列出 40 多种，包括 MySQL、PostgreSQL、Oracle、SQL Server、ClickHouse、MongoDB 和 Redis，还可通过插件扩展。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Chat2DB 适合想用一个 SQL 工作区管理多种数据库、并愿意接入自己的 AI 服务商的人。",
          "需要注意：不含模型，许可证限制向他人提供，本地模型没有文档说明，公司所在国家也不明确。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/OtterMind/Chat2DB) — README 与代码仓库。",
          "[Releases](https://github.com/OtterMind/Chat2DB/releases) — 5.3.8 版本与安装包。",
          "[Licence](https://github.com/OtterMind/Chat2DB/blob/main/LICENSE) — 许可条款。",
          "[Security policy](https://github.com/OtterMind/Chat2DB/blob/main/SECURITY.md) — 单用户安全模型。",
          "[chat2db.ai](https://chat2db.ai) — 产品概览。",
          "[Pricing](https://chat2db.ai/pricing) — 版本方案。",
          "[OtterMind privacy policy](https://ottermind.ai/privacy) — 公司政策。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LibreDB Studio 评测](/zh/power-local-llm/libredb-studio-review) — 可选本地 AI 的浏览器端 SQL 编辑器。",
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
    "heroImage": "/images/chat2db-review-hero-pt.webp",
    "title": "Chat2DB: cliente de bancos de dados com IA e espaço SQL",
    "seoTitle": "Chat2DB: cliente de bancos de dados com IA, código disponível",
    "intro": "O Chat2DB é um cliente de bancos de dados e espaço de trabalho SQL para Windows, macOS e Linux, com um assistente de IA que usa um modelo que você mesmo conecta. Esta análise cobre downloads, licença, configuração da IA, limites de privacidade e ferramentas para comparar.",
    "metaDescription": "O Chat2DB é um cliente gratuito para mais de 40 bancos de dados, com assistente de IA via seu próprio modelo e licença Apache 2.0 modificada. Downloads, IA e limites.",
    "twitterDescription": "Análise do Chat2DB: cliente de bancos de dados com IA e espaço SQL, edição Community gratuita, seu próprio modelo de IA. Fontes verificadas, sem teste prático.",
    "audience": "Desenvolvedores, DBAs e analistas que querem um espaço SQL de desktop para muitos bancos de dados e aceitam conectar o próprio provedor de IA.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chat2db review",
    "targetKeywords": [
      "análise chat2db",
      "chat2db community edition",
      "cliente de banco de dados com ia",
      "ferramenta text to sql",
      "licença chat2db"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Chat2DB é um cliente de bancos de dados e espaço SQL que adiciona um assistente de IA para escrever, explicar e otimizar SQL.** A edição Community gratuita roda no Windows, macOS e Linux, ou como interface web no Docker. A IA não vem embutida: você conecta um modelo próprio, e o código cita provedores na nuvem. Esta análise se baseia no repositório, na licença e nos sites, não em um teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Chat2DB executa modelos de IA localmente?",
        "answer": "O aplicativo roda no seu computador, mas não inclui nenhum modelo. O assistente de IA chama um modelo que você conecta; o código lista OpenAI, Claude, Gemini e MiniMax. As fontes lidas não citam mecanismos locais como o Ollama.",
        "bullets": [
          "A licença Community é uma Apache 2.0 modificada: código disponível, não simples código aberto.",
          "A edição Community é gratuita; Pro, Local e Enterprise são pagas.",
          "Instaladores para macOS, Windows e Linux, imagem Docker e uma CLI com suporte a MCP."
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
        "label": "Obter o Chat2DB",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-chat2db"
      },
      {
        "label": "IA e seu próprio modelo",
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
            "text": "O Chat2DB é um cliente de bancos de dados e espaço SQL para mais de 40 bancos, com um assistente de IA para SQL."
          },
          {
            "type": "plain-terms",
            "text": "Você conecta seus bancos de dados, escreve e executa SQL e pede ao assistente que gere, explique ou otimize consultas com o modelo de IA que você fornecer."
          }
        ],
        "items": [
          "A edição Community é gratuita e roda na sua máquina; Pro, Local e Enterprise são edições comerciais.",
          "Licença desde a versão 5.3.0: Apache 2.0 modificada, com limites para oferecê-la a terceiros como produto ou serviço.",
          "A IA usa um modelo que você conecta; o código lista OpenAI, Claude, Gemini e MiniMax.",
          "A versão estável 5.3.8 saiu em 9 de outubro de 2026; o último commit é de 11 de novembro de 2026.",
          "Uma CLI separada com suporte a MCP permite que agentes de código trabalhem com seus bancos de dados."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Chat2DB",
        "content": [
          "**Baixe o instalador Community no GitHub Releases ou rode a imagem Docker para uma interface no navegador.** A página de download do site oficial também oferece as edições pagas Pro e Local."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site oficial",
            "Link": "[chat2db.ai](https://chat2db.ai)"
          },
          {
            "Item": "Página de download",
            "Link": "[chat2db.ai/download](https://chat2db.ai/download)"
          },
          {
            "Item": "Releases (instaladores)",
            "Link": "[GitHub Releases](https://github.com/OtterMind/Chat2DB/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB)"
          },
          {
            "Item": "Documentação",
            "Link": "[Chat2DB docs](https://chat2db-ai.com/resources/docs/start-guide/getting-started)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[chat2db.ai/pricing](https://chat2db.ai/pricing)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[OtterMind](https://ottermind.ai/privacy)"
          }
        ],
        "note": "Os instaladores são .dmg para macOS, .msi para Windows e .AppImage, .deb ou .rpm para Linux. O caminho Docker exige 2 núcleos de CPU e 4 GiB de RAM, e o README diz que a interface web deve permanecer vinculada a 127.0.0.1."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Chat2DB"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Chat2DB": "5.3.8 (estável)"
          },
          {
            "Atributo": "Lançada",
            "Chat2DB": "9 de outubro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Chat2DB": "11 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Chat2DB": "Apache 2.0 modificada (5.3.0 em diante)"
          },
          {
            "Atributo": "Plataforma",
            "Chat2DB": "macOS, Windows, Linux; Docker"
          },
          {
            "Atributo": "IA",
            "Chat2DB": "Seu próprio modelo; nenhum incluído"
          },
          {
            "Atributo": "Preço",
            "Chat2DB": "Community grátis; Pro, Local, Enterprise pagas"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chat2db",
        "title": "O que o Chat2DB faz",
        "content": [
          "**O Chat2DB reúne um editor SQL, um navegador de dados e um assistente de IA em um só cliente.** O README lista mais de 40 bancos de dados, entre eles MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB e Redis, e mais por meio de plugins.",
          "Você pode editar, completar, formatar e executar SQL, navegar pelos metadados, editar os dados das tabelas diretamente, importar e exportar dados e montar painéis e gráficos.",
          "O projeto também publica uma CLI de código aberto com suporte a MCP. A prévia antecipada 5.4.0 adiciona um ambiente de agente local opcional com skills e ferramentas de arquivos e terminal, que baixa seu ambiente depois da sua confirmação."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "IA: seu próprio modelo",
        "content": [
          "**A edição Community não inclui nenhum modelo de IA; você conecta o seu.** O README descreve como gerar, explicar e otimizar SQL em linguagem natural com um modelo de sua escolha.",
          "A IA hospedada pertence às edições pagas. O PromptQuorum não encontrou nenhuma indicação sobre executar um modelo local como o Ollama e não testou nenhum."
        ],
        "columns": [
          "Configuração",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Configuração": "Provedores no código",
            "O que as fontes dizem": "OpenAI, Claude, Gemini, MiniMax"
          },
          {
            "Configuração": "Outros endpoints",
            "O que as fontes dizem": "Há um adaptador compatível com OpenAI no código"
          },
          {
            "Configuração": "Chaves de API armazenadas",
            "O que as fontes dizem": "Criptografadas com AES-256-GCM (README)"
          },
          {
            "Configuração": "IA hospedada",
            "O que as fontes dizem": "Edições Pro e Local, não Community"
          },
          {
            "Configuração": "Mecanismos locais",
            "O que as fontes dizem": "Não citados nas fontes lidas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O Chat2DB Community guarda seus dados na sua máquina, mas as solicitações de IA vão para o provedor que você escolher.** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "O README descreve o Community como um aplicativo de usuário único, local-first e sem contas; a interface web deve ficar em 127.0.0.1 e não ser exposta a redes não confiáveis.",
          "As senhas das fontes de dados e as chaves de IA são criptografadas com uma chave por instalação; perder o arquivo da chave as torna ilegíveis.",
          "O que o provedor de IA recebe depende dos seus prompts e dos termos dele; as fontes lidas não descrevem o fluxo de dados.",
          "Sem autorização por escrito, a licença proíbe oferecer o Chat2DB a terceiros como produto ou serviço, a entrega gerenciada e o uso OEM ou white-label. O uso interno na sua própria organização é permitido segundo o texto da licença; isto não é aconselhamento jurídico.",
          "A licença cita uma empresa em Hangzhou, na China, e a política de privacidade da OtterMind cita uma empresa em Singapura sem mencionar o Chat2DB; por isso nenhum país da empresa é exibido aqui."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chat2DB e alternativas",
        "content": [
          "Estas ferramentas de bancos de dados com IA também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Chat2DB",
            "Escolha se": "Você quer um espaço SQL de desktop com seu próprio modelo de IA",
            "Preço": "Community grátis"
          },
          {
            "Ferramenta": "[LibreDB Studio](/pt/power-local-llm/libredb-studio-review)",
            "Escolha se": "Você quer um editor SQL no navegador com licença MIT cuja IA pode usar o Ollama",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Baserow](/pt/power-local-llm/baserow-review)",
            "Escolha se": "Você quer um banco de dados sem código com um campo de IA em vez de um cliente SQL",
            "Preço": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Chat2DB é gratuito?",
            "a": "A edição Community é gratuita. Pro, Local e Enterprise são edições pagas com IA hospedada, contas, sincronização e recursos de equipe."
          },
          {
            "q": "O Chat2DB é de código aberto?",
            "a": "As versões anteriores à 5.3.0 usam Apache 2.0. A partir da 5.3.0 a licença é uma Apache 2.0 modificada com condições adicionais: código disponível, não simples código aberto."
          },
          {
            "q": "Posso usar um modelo local?",
            "a": "As fontes lidas citam OpenAI, Claude, Gemini e MiniMax e um adaptador compatível com OpenAI. Elas não citam o Ollama nem outros mecanismos locais."
          },
          {
            "q": "Quais bancos de dados ele suporta?",
            "a": "O README lista mais de 40, entre eles MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB e Redis, e mais por meio de plugins."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Chat2DB serve para quem quer um único espaço SQL para muitos bancos de dados e aceita conectar o próprio provedor de IA.",
          "As ressalvas: nenhum modelo vem incluído, a licença limita a oferta a terceiros, modelos locais não estão documentados e o país da empresa não está claro."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/OtterMind/Chat2DB) — README e repositório.",
          "[Releases](https://github.com/OtterMind/Chat2DB/releases) — versão 5.3.8 e instaladores.",
          "[Licence](https://github.com/OtterMind/Chat2DB/blob/main/LICENSE) — termos da licença.",
          "[Security policy](https://github.com/OtterMind/Chat2DB/blob/main/SECURITY.md) — modelo de segurança de usuário único.",
          "[chat2db.ai](https://chat2db.ai) — visão geral do produto.",
          "[Pricing](https://chat2db.ai/pricing) — edições.",
          "[OtterMind privacy policy](https://ottermind.ai/privacy) — políticas da empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do LibreDB Studio](/pt/power-local-llm/libredb-studio-review) — um editor SQL no navegador com IA local opcional.",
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
    "heroImage": "/images/chat2db-review-hero-ar.webp",
    "title": "مراجعة Chat2DB: عميل قواعد بيانات بالذكاء الاصطناعي ومساحة SQL",
    "seoTitle": "مراجعة Chat2DB: عميل قواعد بيانات مع ذكاء اصطناعي",
    "intro": "Chat2DB عميل قواعد بيانات ومساحة عمل SQL لأنظمة Windows وmacOS وLinux، مع مساعد ذكاء اصطناعي يستخدم نموذجًا تربطه بنفسك. تغطي هذه المراجعة التنزيل والترخيص وإعداد الذكاء الاصطناعي وحدود الخصوصية والأدوات التي يمكن مقارنتها.",
    "metaDescription": "Chat2DB عميل مجاني لأكثر من 40 قاعدة بيانات مع مساعد ذكاء اصطناعي بنموذجك الخاص وترخيص Apache 2.0 معدّل. التنزيل والإعداد والحدود.",
    "twitterDescription": "مراجعة Chat2DB: عميل قواعد بيانات ومساحة SQL بنسخة Community مجانية ونموذج ذكاء اصطناعي من اختيارك. المصادر مراجعة دون تجربة عملية.",
    "audience": "المطورون ومديرو قواعد البيانات والمحللون الذين يريدون مساحة SQL مكتبية لقواعد بيانات كثيرة ولا مانع لديهم من ربط مزوّد الذكاء الاصطناعي الخاص بهم.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chat2db review",
    "targetKeywords": [
      "مراجعة chat2db",
      "نسخة chat2db community",
      "عميل قواعد بيانات بالذكاء الاصطناعي",
      "أداة text to sql",
      "ترخيص chat2db"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chat2DB عميل قواعد بيانات ومساحة SQL تضيف مساعد ذكاء اصطناعي لكتابة SQL وشرحه وتحسينه.** تعمل نسخة Community المجانية على Windows وmacOS وLinux أو كواجهة ويب عبر Docker. الذكاء الاصطناعي غير مدمج: تربط نموذجًا خاصًا بك، وتذكر الشيفرة مزوّدين سحابيين. تستند هذه المراجعة إلى المستودع والترخيص والمواقع الرسمية لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Chat2DB نماذج الذكاء الاصطناعي محليًا؟",
        "answer": "يعمل التطبيق على جهازك لكنه لا يتضمن أي نموذج. يستدعي المساعد نموذجًا تربطه بنفسك، وتسرد الشيفرة OpenAI وClaude وGemini وMiniMax. لا تذكر المصادر المقروءة محركات محلية مثل Ollama.",
        "bullets": [
          "ترخيص Community هو Apache 2.0 معدّل، أي أن الشيفرة متاحة وليست مفتوحة المصدر بالمعنى المعتاد.",
          "نسخة Community مجانية، أما Pro وLocal وEnterprise فمدفوعة.",
          "مثبّتات لأنظمة macOS وWindows وLinux وصورة Docker وأداة CLI تدعم MCP."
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
        "label": "الحصول على Chat2DB",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يقدمه",
        "anchor": "what-is-chat2db"
      },
      {
        "label": "الذكاء الاصطناعي ونموذجك الخاص",
        "anchor": "ai-setup"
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
            "text": "Chat2DB عميل قواعد بيانات ومساحة SQL لأكثر من 40 قاعدة بيانات، مع مساعد ذكاء اصطناعي لـ SQL."
          },
          {
            "type": "plain-terms",
            "text": "تربط قواعد بياناتك وتكتب SQL وتنفذه، ثم تطلب من المساعد توليد الاستعلامات أو شرحها أو تحسينها بنموذج الذكاء الاصطناعي الذي توفره."
          }
        ],
        "items": [
          "نسخة Community مجانية وتعمل على جهازك، أما Pro وLocal وEnterprise فنسخ تجارية.",
          "الترخيص منذ الإصدار 5.3.0: Apache 2.0 معدّل مع قيود على تقديمه للآخرين كمنتج أو خدمة.",
          "يستخدم الذكاء الاصطناعي نموذجًا تربطه بنفسك، وتسرد الشيفرة OpenAI وClaude وGemini وMiniMax.",
          "صدر الإصدار المستقر 5.3.8 في 9 أكتوبر 2026، وآخر commit في 11 نوفمبر 2026.",
          "تتيح أداة CLI منفصلة تدعم MCP لوكلاء البرمجة العمل مع قواعد بياناتك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Chat2DB",
        "content": [
          "**نزّل مثبّت Community من GitHub Releases أو شغّل صورة Docker للحصول على واجهة في المتصفح.** وتعرض صفحة التنزيل في الموقع الرسمي أيضًا النسختين المدفوعتين Pro وLocal."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع الرسمي",
            "الرابط": "[chat2db.ai](https://chat2db.ai)"
          },
          {
            "البند": "صفحة التنزيل",
            "الرابط": "[chat2db.ai/download](https://chat2db.ai/download)"
          },
          {
            "البند": "Releases (المثبّتات)",
            "الرابط": "[GitHub Releases](https://github.com/OtterMind/Chat2DB/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[Chat2DB docs](https://chat2db-ai.com/resources/docs/start-guide/getting-started)"
          },
          {
            "البند": "الخطط والأسعار",
            "الرابط": "[chat2db.ai/pricing](https://chat2db.ai/pricing)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[OtterMind](https://ottermind.ai/privacy)"
          }
        ],
        "note": "صيغ المثبّتات: ‏.dmg لنظام macOS و‏.msi لنظام Windows و‏.AppImage أو ‏.deb أو ‏.rpm لنظام Linux. يتطلب مسار Docker نواتين للمعالج و4 GiB من الذاكرة، ويذكر README أن واجهة الويب يجب أن تبقى مرتبطة بالعنوان 127.0.0.1."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Chat2DB"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Chat2DB": "5.3.8 (مستقر)"
          },
          {
            "البند": "تاريخ الإصدار",
            "Chat2DB": "9 أكتوبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "Chat2DB": "11 نوفمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Chat2DB": "Apache 2.0 معدّل (من 5.3.0)"
          },
          {
            "البند": "المنصة",
            "Chat2DB": "macOS وWindows وLinux؛ Docker"
          },
          {
            "البند": "الذكاء الاصطناعي",
            "Chat2DB": "نموذجك الخاص؛ لا يتضمن نموذجًا"
          },
          {
            "البند": "السعر",
            "Chat2DB": "Community مجانية؛ Pro وLocal وEnterprise مدفوعة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chat2db",
        "title": "ما الذي يفعله Chat2DB",
        "content": [
          "**يجمع Chat2DB محرر SQL ومتصفح بيانات ومساعد ذكاء اصطناعي في عميل واحد.** يسرد README أكثر من 40 قاعدة بيانات منها MySQL وPostgreSQL وOracle وSQL Server وClickHouse وMongoDB وRedis، ويمكن إضافة المزيد عبر الإضافات.",
          "يمكنك تحرير SQL وإكماله وتنسيقه وتنفيذه، وتصفح البيانات الوصفية، وتعديل بيانات الجداول مباشرة، واستيراد البيانات وتصديرها، وبناء لوحات معلومات ورسوم بيانية.",
          "ينشر المشروع أيضًا أداة CLI مفتوحة المصدر تدعم MCP. وتضيف المعاينة المبكرة 5.4.0 بيئة تشغيل وكيل محلية اختيارية مع مهارات وأدوات للملفات والطرفية، وتنزّل بيئتها بعد تأكيدك."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "الذكاء الاصطناعي: نموذجك الخاص",
        "content": [
          "**لا تتضمن نسخة Community أي نموذج ذكاء اصطناعي، بل تربط نموذجك.** يصف README توليد SQL وشرحه وتحسينه باللغة الطبيعية بنموذج من اختيارك.",
          "الذكاء الاصطناعي المستضاف جزء من النسخ المدفوعة. لم يجد PromptQuorum أي إشارة إلى تشغيل نموذج محلي مثل Ollama ولم يجرّب أيًا منها."
        ],
        "columns": [
          "الإعداد",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "الإعداد": "المزوّدون في الشيفرة",
            "ما تقوله المصادر": "OpenAI وClaude وGemini وMiniMax"
          },
          {
            "الإعداد": "نقاط اتصال أخرى",
            "ما تقوله المصادر": "يوجد في الشيفرة محوّل متوافق مع OpenAI"
          },
          {
            "الإعداد": "مفاتيح API المخزنة",
            "ما تقوله المصادر": "مشفّرة بـ AES-256-GCM (README)"
          },
          {
            "الإعداد": "الذكاء الاصطناعي المستضاف",
            "ما تقوله المصادر": "نسختا Pro وLocal وليس Community"
          },
          {
            "الإعداد": "المحركات المحلية",
            "ما تقوله المصادر": "غير مذكورة في المصادر المقروءة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يخزّن Chat2DB Community بياناته على جهازك، لكن طلبات الذكاء الاصطناعي تذهب إلى المزوّد الذي تختاره.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يصف README نسخة Community بأنها تطبيق لمستخدم واحد يعطي الأولوية للبيانات المحلية بلا حسابات مستخدمين؛ ويجب أن تبقى واجهة الويب على 127.0.0.1 وألا تُعرَّض لشبكات غير موثوقة.",
          "تُشفَّر كلمات مرور مصادر البيانات ومفاتيح الذكاء الاصطناعي بمفتاح خاص بكل تثبيت؛ وفقدان ملف المفتاح يجعلها غير قابلة للقراءة.",
          "ما يتلقاه مزوّد الذكاء الاصطناعي يعتمد على مطالباتك وشروطه؛ ولا تصف المصادر المقروءة تدفق البيانات.",
          "يمنع الترخيص دون إذن كتابي تقديم Chat2DB لأطراف خارجية كمنتج أو خدمة، والتسليم المُدار، والاستخدام OEM وبعلامة بيضاء. الاستخدام الداخلي داخل مؤسستك مسموح وفق نص الترخيص؛ وهذا لا يُعد استشارة قانونية.",
          "يذكر الترخيص شركة في هانغتشو بالصين، وتذكر سياسة خصوصية OtterMind شركة في سنغافورة دون أن تذكر Chat2DB، لذلك لا يُعرض هنا بلد الشركة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chat2DB والبدائل",
        "content": [
          "هذه أدوات قواعد البيانات المزوّدة بالذكاء الاصطناعي موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Chat2DB",
            "اختَرها إذا": "تريد مساحة SQL مكتبية بنموذج ذكاء اصطناعي خاص بك",
            "السعر": "Community مجانية"
          },
          {
            "الأداة": "[LibreDB Studio](/ar/power-local-llm/libredb-studio-review)",
            "اختَرها إذا": "تريد محرر SQL في المتصفح بترخيص MIT يمكن لذكائه الاصطناعي استخدام Ollama",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Baserow](/ar/power-local-llm/baserow-review)",
            "اختَرها إذا": "تريد قاعدة بيانات بلا كود مع حقل ذكاء اصطناعي بدل عميل SQL",
            "السعر": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Chat2DB مجاني؟",
            "a": "نسخة Community مجانية. أما Pro وLocal وEnterprise فنسخ مدفوعة تتضمن ذكاءً اصطناعيًا مستضافًا وحسابات ومزامنة وميزات للفرق."
          },
          {
            "q": "هل Chat2DB مفتوح المصدر؟",
            "a": "الإصدارات السابقة لـ 5.3.0 بترخيص Apache 2.0. ومنذ 5.3.0 الترخيص هو Apache 2.0 معدّل بشروط إضافية، أي أن الشيفرة متاحة وليست مفتوحة المصدر بالمعنى المعتاد."
          },
          {
            "q": "هل يمكنني استخدام نموذج محلي؟",
            "a": "تذكر المصادر المقروءة OpenAI وClaude وGemini وMiniMax ومحوّلًا متوافقًا مع OpenAI. ولا تذكر Ollama أو محركات محلية أخرى."
          },
          {
            "q": "ما قواعد البيانات المدعومة؟",
            "a": "يسرد README أكثر من 40 منها MySQL وPostgreSQL وOracle وSQL Server وClickHouse وMongoDB وRedis، ويمكن إضافة المزيد عبر الإضافات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Chat2DB من يريد مساحة SQL واحدة لقواعد بيانات كثيرة ولا مانع لديه من ربط مزوّد الذكاء الاصطناعي الخاص به.",
          "التحفظات: لا يتضمن نموذجًا، والترخيص يقيّد تقديمه للآخرين، والنماذج المحلية غير موثقة، وبلد الشركة غير واضح."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/OtterMind/Chat2DB) — README والمستودع.",
          "[Releases](https://github.com/OtterMind/Chat2DB/releases) — الإصدار 5.3.8 والمثبّتات.",
          "[Licence](https://github.com/OtterMind/Chat2DB/blob/main/LICENSE) — شروط الترخيص.",
          "[Security policy](https://github.com/OtterMind/Chat2DB/blob/main/SECURITY.md) — نموذج الأمان لمستخدم واحد.",
          "[chat2db.ai](https://chat2db.ai) — نظرة عامة على المنتج.",
          "[Pricing](https://chat2db.ai/pricing) — النسخ والخطط.",
          "[OtterMind privacy policy](https://ottermind.ai/privacy) — سياسات الشركة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة LibreDB Studio](/ar/power-local-llm/libredb-studio-review) — محرر SQL في المتصفح مع ذكاء اصطناعي محلي اختياري.",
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
    "heroImage": "/images/chat2db-review-hero-ko.webp",
    "title": "Chat2DB 리뷰: AI 데이터베이스 클라이언트와 SQL 워크스페이스",
    "seoTitle": "Chat2DB 리뷰: AI DB 클라이언트, 소스 공개형",
    "intro": "Chat2DB는 Windows, macOS, Linux용 데이터베이스 클라이언트이자 SQL 워크스페이스이며, 직접 연결한 모델을 사용하는 AI 어시스턴트를 갖추고 있습니다. 다운로드, 라이선스, AI 설정, 개인정보 제한, 비교할 도구를 다룹니다.",
    "metaDescription": "Chat2DB는 40개 이상의 DB를 지원하는 무료 Community 클라이언트로, AI는 직접 연결한 모델을 쓰며 라이선스는 수정된 Apache 2.0입니다. 다운로드와 AI 설정, 제한.",
    "twitterDescription": "Chat2DB 리뷰: AI 데이터베이스 클라이언트와 SQL 워크스페이스, Community 무료, AI 모델은 직접 연결. 출처 확인, 직접 테스트하지 않음.",
    "audience": "여러 데이터베이스를 하나의 데스크톱 SQL 워크스페이스로 다루고 싶고, 자신의 AI 제공자를 연결해도 괜찮은 개발자, DBA, 분석가.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chat2db review",
    "targetKeywords": [
      "chat2db 리뷰",
      "chat2db community 에디션",
      "ai 데이터베이스 클라이언트",
      "text to sql 도구",
      "chat2db 라이선스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Chat2DB는 SQL 작성, 설명, 최적화에 AI 어시스턴트를 더한 데이터베이스 클라이언트이자 SQL 워크스페이스입니다.** 무료 Community 에디션은 Windows, macOS, Linux에서 실행되며 Docker 웹 인터페이스로도 쓸 수 있습니다. AI는 내장되어 있지 않으며 직접 모델을 연결해야 하고, 코드에는 클라우드 제공자가 나열되어 있습니다. 이 리뷰는 저장소, 라이선스, 공식 웹사이트를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Chat2DB는 AI 모델을 로컬에서 실행합니까?",
        "answer": "앱은 내 컴퓨터에서 실행되지만 모델은 포함되어 있지 않습니다. AI 어시스턴트는 직접 연결한 모델을 호출하며, 코드에는 OpenAI, Claude, Gemini, MiniMax가 나열되어 있습니다. 확인한 출처에는 Ollama 같은 로컬 엔진이 언급되지 않습니다.",
        "bullets": [
          "Community 라이선스는 수정된 Apache 2.0으로, 일반적인 오픈소스가 아니라 소스 공개형입니다.",
          "Community 에디션은 무료이며 Pro, Local, Enterprise는 유료입니다.",
          "macOS, Windows, Linux 설치 파일, Docker 이미지, MCP를 지원하는 CLI가 있습니다."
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
        "label": "Chat2DB 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is-chat2db"
      },
      {
        "label": "AI와 직접 연결하는 모델",
        "anchor": "ai-setup"
      },
      {
        "label": "개인정보와 제한",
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
            "text": "Chat2DB는 40개 이상의 데이터베이스를 지원하며 SQL용 AI 어시스턴트를 갖춘 데이터베이스 클라이언트이자 SQL 워크스페이스입니다."
          },
          {
            "type": "plain-terms",
            "text": "데이터베이스를 연결해 SQL을 작성하고 실행하며, 직접 제공한 AI 모델로 어시스턴트에게 쿼리 생성, 설명, 최적화를 맡길 수 있습니다."
          }
        ],
        "items": [
          "Community 에디션은 무료이며 내 컴퓨터에서 실행되고, Pro, Local, Enterprise는 상용 에디션입니다.",
          "5.3.0 이후 라이선스는 수정된 Apache 2.0이며, 다른 사람에게 제품이나 서비스로 제공하는 데 제한이 있습니다.",
          "AI는 직접 연결한 모델을 사용하며, 코드에는 OpenAI, Claude, Gemini, MiniMax가 나열되어 있습니다.",
          "안정 버전 5.3.8은 2026년 10월 9일에 출시되었고, 마지막 커밋은 2026년 11월 11일입니다.",
          "별도의 MCP 지원 CLI로 코딩 에이전트가 데이터베이스를 다룰 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Chat2DB 받기",
        "content": [
          "**Community 설치 파일은 GitHub Releases에서 받거나, 브라우저 인터페이스를 쓰려면 Docker 이미지를 실행합니다.** 공식 사이트의 다운로드 페이지에는 유료 Pro와 Local 에디션도 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[chat2db.ai](https://chat2db.ai)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[chat2db.ai/download](https://chat2db.ai/download)"
          },
          {
            "항목": "Releases(설치 파일)",
            "링크": "[GitHub Releases](https://github.com/OtterMind/Chat2DB/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB)"
          },
          {
            "항목": "문서",
            "링크": "[Chat2DB docs](https://chat2db-ai.com/resources/docs/start-guide/getting-started)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[chat2db.ai/pricing](https://chat2db.ai/pricing)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[OtterMind](https://ottermind.ai/privacy)"
          }
        ],
        "note": "설치 파일은 macOS용 .dmg, Windows용 .msi, Linux용 .AppImage, .deb, .rpm입니다. Docker 방식에는 CPU 코어 2개와 RAM 4 GiB가 필요하며, README는 웹 인터페이스를 127.0.0.1에 바인딩해 두라고 안내합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Chat2DB"
        ],
        "rows": [
          {
            "항목": "버전",
            "Chat2DB": "5.3.8(안정)"
          },
          {
            "항목": "출시일",
            "Chat2DB": "2026년 10월 9일"
          },
          {
            "항목": "마지막 업데이트",
            "Chat2DB": "2026년 11월 11일"
          },
          {
            "항목": "라이선스",
            "Chat2DB": "수정된 Apache 2.0(5.3.0 이후)"
          },
          {
            "항목": "플랫폼",
            "Chat2DB": "macOS, Windows, Linux, Docker"
          },
          {
            "항목": "AI",
            "Chat2DB": "직접 연결하는 모델(미포함)"
          },
          {
            "항목": "가격",
            "Chat2DB": "Community 무료, Pro·Local·Enterprise 유료"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chat2db",
        "title": "Chat2DB의 기능",
        "content": [
          "**Chat2DB는 SQL 편집기, 데이터 브라우저, AI 어시스턴트를 하나의 클라이언트로 묶었습니다.** README에는 MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB, Redis를 포함해 40개 이상의 데이터베이스가 나열되어 있으며 플러그인으로 더 추가할 수 있습니다.",
          "SQL을 편집, 자동 완성, 서식 지정, 실행하고, 메타데이터를 탐색하며, 테이블 데이터를 제자리에서 수정하고, 데이터를 가져오고 내보내며, 대시보드와 차트를 만들 수 있습니다.",
          "프로젝트는 MCP를 지원하는 오픈소스 CLI도 공개합니다. 5.4.0 얼리 프리뷰에는 스킬과 파일, 터미널 도구를 갖춘 선택형 로컬 에이전트 런타임이 추가되며, 확인 후 런타임을 내려받습니다."
        ]
      },
      "details": {
        "id": "ai-setup",
        "title": "AI: 직접 연결하는 모델",
        "content": [
          "**Community 에디션에는 AI 모델이 포함되어 있지 않으며 직접 모델을 연결합니다.** README는 선택한 모델로 자연어를 이용해 SQL을 생성, 설명, 최적화한다고 설명합니다.",
          "호스팅 AI는 유료 에디션에 속합니다. PromptQuorum은 Ollama 같은 로컬 모델 실행에 대한 설명을 찾지 못했고 직접 시험하지도 않았습니다."
        ],
        "columns": [
          "설정",
          "출처의 설명"
        ],
        "rows": [
          {
            "설정": "코드의 제공자",
            "출처의 설명": "OpenAI, Claude, Gemini, MiniMax"
          },
          {
            "설정": "기타 엔드포인트",
            "출처의 설명": "코드에 OpenAI 호환 어댑터 있음"
          },
          {
            "설정": "저장된 API 키",
            "출처의 설명": "AES-256-GCM으로 암호화(README)"
          },
          {
            "설정": "호스팅 AI",
            "출처의 설명": "Pro와 Local 에디션, Community 제외"
          },
          {
            "설정": "로컬 엔진",
            "출처의 설명": "확인한 출처에 언급 없음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제한",
        "content": [
          "**Chat2DB Community는 데이터를 내 컴퓨터에 저장하지만, AI 요청은 선택한 제공자에게 전송됩니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "README는 Community를 사용자 계정이 없는 단일 사용자용 로컬 우선 앱으로 설명하며, 웹 인터페이스는 127.0.0.1에 두고 신뢰할 수 없는 네트워크에 노출해서는 안 됩니다.",
          "데이터 소스 비밀번호와 AI 키는 설치마다 고유한 키로 암호화되며, 키 파일을 잃으면 읽을 수 없게 됩니다.",
          "AI 제공자가 받는 내용은 프롬프트와 해당 제공자의 약관에 따라 달라지며, 확인한 출처에는 데이터 흐름 설명이 없습니다.",
          "라이선스는 서면 허가 없이 Chat2DB를 외부에 제품이나 서비스로 제공하는 것, 관리형 제공, OEM 및 화이트라벨 사용을 금지합니다. 내부 사용은 라이선스 본문상 허용되지만, 법률 자문이 아닙니다.",
          "라이선스는 중국 항저우의 회사를, OtterMind의 개인정보 처리방침은 싱가포르의 회사를 언급하며 Chat2DB는 언급하지 않으므로, 여기서는 회사 소재 국가를 표시하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Chat2DB와 대안 비교",
        "content": [
          "AI를 갖춘 다음 데이터베이스 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Chat2DB",
            "이럴 때 선택": "직접 연결한 AI 모델을 쓰는 데스크톱 SQL 워크스페이스가 필요할 때",
            "가격": "Community 무료"
          },
          {
            "도구": "[LibreDB Studio](/ko/power-local-llm/libredb-studio-review)",
            "이럴 때 선택": "AI가 Ollama를 쓸 수 있는 MIT 라이선스의 브라우저 기반 SQL 편집기가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Baserow](/ko/power-local-llm/baserow-review)",
            "이럴 때 선택": "SQL 클라이언트 대신 AI 필드가 있는 노코드 데이터베이스가 필요할 때",
            "가격": "프리미엄"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Chat2DB는 무료입니까?",
            "a": "Community 에디션은 무료입니다. Pro, Local, Enterprise는 호스팅 AI, 계정, 동기화, 팀 기능을 갖춘 유료 에디션입니다."
          },
          {
            "q": "Chat2DB는 오픈소스입니까?",
            "a": "5.3.0 이전 버전은 Apache 2.0입니다. 5.3.0부터는 추가 조건이 붙은 수정된 Apache 2.0으로, 일반적인 오픈소스가 아니라 소스 공개형입니다."
          },
          {
            "q": "로컬 모델을 쓸 수 있습니까?",
            "a": "확인한 출처에는 OpenAI, Claude, Gemini, MiniMax와 OpenAI 호환 어댑터가 나옵니다. Ollama나 다른 로컬 엔진은 언급되지 않습니다."
          },
          {
            "q": "어떤 데이터베이스를 지원합니까?",
            "a": "README에는 MySQL, PostgreSQL, Oracle, SQL Server, ClickHouse, MongoDB, Redis를 포함해 40개 이상이 나열되어 있으며 플러그인으로 더 추가할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Chat2DB는 많은 데이터베이스를 하나의 SQL 워크스페이스로 다루고 싶고 자신의 AI 제공자를 연결해도 괜찮은 사람에게 적합합니다.",
          "유의할 점: 모델이 포함되어 있지 않고, 라이선스가 타인에게 제공하는 것을 제한하며, 로컬 모델은 문서화되어 있지 않고, 회사 소재 국가도 불분명합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/OtterMind/Chat2DB) — README와 저장소.",
          "[Releases](https://github.com/OtterMind/Chat2DB/releases) — 5.3.8 버전과 설치 파일.",
          "[Licence](https://github.com/OtterMind/Chat2DB/blob/main/LICENSE) — 라이선스 조건.",
          "[Security policy](https://github.com/OtterMind/Chat2DB/blob/main/SECURITY.md) — 단일 사용자 보안 모델.",
          "[chat2db.ai](https://chat2db.ai) — 제품 개요.",
          "[Pricing](https://chat2db.ai/pricing) — 에디션과 요금제.",
          "[OtterMind privacy policy](https://ottermind.ai/privacy) — 회사 정책."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LibreDB Studio 리뷰](/ko/power-local-llm/libredb-studio-review) — 로컬 AI를 선택할 수 있는 브라우저 기반 SQL 편집기.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
