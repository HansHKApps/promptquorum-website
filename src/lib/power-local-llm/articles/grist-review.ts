// Grist Review: open-source relational spreadsheet with a cloud-based AI Assistant
// Slug: grist-review
// Facts read 2026-12-22 from the grist-core repository (README, LICENSE, releases, commits), grist-desktop releases, support.getgrist.com (AI Assistant, legacy formula assistant), getgrist.com (pricing, privacy policy, terms). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last substantive commit 2026-12-17, release 2026-11-28).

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
    "heroImage": "/images/grist-review-hero-en.webp",
    "title": "Grist Review: Open-Source Relational Spreadsheet",
    "seoTitle": "Grist Review: Open-Source Self-Hosted Airtable Alternative",
    "intro": "Grist is an open-source relational spreadsheet that mixes typed database columns with spreadsheet formulas. You can use it hosted, self-host the Community edition or run a desktop app. This review covers editions, downloads, how the AI Assistant works, privacy and alternatives.",
    "metaDescription": "Grist is an open-source relational spreadsheet with Python formulas, self-hosting and an AI Assistant that sends data to OpenAI. Editions, prices, AI.",
    "twitterDescription": "Grist review: open-source relational spreadsheet, self-hostable, AI Assistant through OpenAI. Sources checked, not hands-on tested.",
    "audience": "People who want an Airtable-style spreadsheet-database they can host themselves, and who accept that its AI Assistant is cloud-based by default.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "grist review",
    "targetKeywords": [
      "grist review",
      "grist self hosted",
      "grist ai assistant",
      "airtable alternative open source",
      "open source spreadsheet database"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Grist is an open-source relational spreadsheet: columns are typed like a database, formulas are Python and each document is a SQLite file.** It runs as a hosted service, as a self-hosted server or as a desktop app. Its AI Assistant is cloud-based by default. This review is based on the repository, documentation and policies, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Grist run AI models locally?",
        "answer": "Not by default. The hosted Assistant sends your question, schema and data to OpenAI. Self-hosters can set another endpoint for the legacy formula assistant, but the docs name no local engine.",
        "bullets": [
          "The Community edition, desktop app and static build are Apache-2.0.",
          "A free hosted plan exists; the Community edition costs nothing.",
          "Run it hosted, with Docker or as a desktop app."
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
        "label": "Get Grist",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-grist"
      },
      {
        "label": "AI and Endpoints",
        "anchor": "ai-assistant"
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
            "text": "Grist is a spreadsheet whose columns behave like database columns."
          },
          {
            "type": "plain-terms",
            "text": "You get spreadsheet-style formulas, linked tables and dashboards, and your data sits in a portable SQLite file."
          }
        ],
        "items": [
          "Formulas are written in Python, and many Excel functions also work.",
          "Widgets, forms, access rules, a REST API and webhooks come with the open-source core.",
          "The newer AI Assistant needs the hosted service or the full edition; the Community edition has the legacy formula assistant.",
          "The full edition is free for individuals and organisations under US$1 million in annual income, via an activation key.",
          "Self-hosting works with one Docker command."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Grist",
        "content": [
          "**Open the hosted app, install the desktop app from GitHub Releases or self-host the Community edition with Docker.** The desktop app has installers for macOS, Windows and Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[getgrist.com](https://www.getgrist.com)"
          },
          {
            "Item": "Hosted app",
            "Link": "[docs.getgrist.com](https://docs.getgrist.com)"
          },
          {
            "Item": "Desktop app",
            "Link": "[Grist Desktop releases](https://github.com/gristlabs/grist-desktop/releases)"
          },
          {
            "Item": "Self-hosting",
            "Link": "[Self-managed Grist guide](https://support.getgrist.com/self-managed/)"
          },
          {
            "Item": "Source code",
            "Link": "[grist-core on GitHub](https://github.com/gristlabs/grist-core)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[Pricing page](https://www.getgrist.com/pricing/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://www.getgrist.com/privacy/)"
          }
        ],
        "note": "Docker: `docker run -p 8484:8484 -it gristlabs/grist`, then open localhost:8484. The first-run Quick setup asks for a boot key shown in the startup log. The desktop app views and edits spreadsheets stored on your own computer."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Grist"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Grist": "1.7.23 (grist-core, released 28 November 2026); desktop app 0.3.18"
          },
          {
            "Attribute": "Last updated",
            "Grist": "17 December 2026"
          },
          {
            "Attribute": "Licence",
            "Grist": "Apache-2.0 (Community edition, desktop, static); the full edition adds features"
          },
          {
            "Attribute": "Platform",
            "Grist": "Hosted web app, Docker, desktop app for macOS, Windows and Linux"
          },
          {
            "Attribute": "AI",
            "Grist": "Assistant through OpenAI (hosted, full edition); legacy formula assistant with a configurable endpoint (Community)"
          },
          {
            "Attribute": "Price",
            "Grist": "Free hosted plan; Pro from $10 and Business from $30 per user and month; Community free"
          },
          {
            "Attribute": "Company",
            "Grist": "Grist Labs, Inc., New York, United States"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-grist",
        "title": "What Grist Does",
        "content": [
          "**Grist combines the flexibility of a spreadsheet with the structure of a database.** The README says columns are named and hold one kind of data, while formulas fill whole columns and update when referenced cells change.",
          "Formulas are Python with the standard library, and many Excel functions are available. A document is a SQLite file, so other tools that read SQLite can read its numbers and text.",
          "A page can link widgets such as tables, cards, charts and a calendar. Forms feed tables directly, access rules can limit rows, columns and tables, and an API and webhooks connect other tools.",
          "The Community edition (grist-core), grist-desktop and grist-static are Apache-2.0. Grist Labs also sells a full edition with extras such as audit log streaming and advanced admin controls."
        ]
      },
      "details": {
        "id": "ai-assistant",
        "title": "AI: OpenAI by Default, Other Endpoints for Self-Hosters",
        "content": [
          "**Grist AI is cloud-based by default.** On the hosted service the Assistant answers questions about your data and can create or change records, tables, pages and most widgets. It cannot create or change charts, forms, access rules or page layout.",
          "Self-hosters on the Community edition get the legacy Formula Assistant, which only writes formulas. Environment variables set its endpoint. The README says it works with OpenAI, Llama and many other models through OpenRouter or any OpenAI-compatible endpoint. No local engine such as Ollama is named, and PromptQuorum did not test one."
        ],
        "columns": [
          "Setting",
          "What the docs say"
        ],
        "rows": [
          {
            "Setting": "Hosted Assistant",
            "What the docs say": "Sends question, schema and data to OpenAI; the docs name the gpt-5.6-luna model"
          },
          {
            "Setting": "Credits",
            "What the docs say": "Pro includes 100 a month, Business 2,000; extra packs: 500 for $10 or 2,000 for $29 a month per team"
          },
          {
            "Setting": "Newer Assistant, self-hosted",
            "What the docs say": "Needs the full edition enabled"
          },
          {
            "Setting": "Legacy formula assistant",
            "What the docs say": "Community edition; writes formulas only"
          },
          {
            "Setting": "Endpoint settings",
            "What the docs say": "`ASSISTANT_CHAT_COMPLETION_ENDPOINT`, `ASSISTANT_API_KEY`, `ASSISTANT_MODEL`"
          },
          {
            "Setting": "Other models",
            "What the docs say": "OpenRouter or any OpenAI-compatible endpoint; the docs mention self-hostable models"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Self-hosted documents stay on your server, but AI requests go to the provider you configure or, on the hosted service, to OpenAI.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The hosted Assistant sends your question, the schema and your data to OpenAI. The docs say neither Grist nor OpenAI uses document content or prompts to train AI models, and some Grist Labs employees may read a request log when a problem is reported.",
          "With the legacy assistant on a self-hosted install, the question and the schema, in part or whole, go to the provider your administrator chose, under that provider's terms.",
          "The privacy policy says Grist Labs is based in the United States. getgrist.com hosts documents in the US, getgrist.eu in the EU, and the pricing page lists the EU region as early access.",
          "The terms say the software may contact Grist Labs servers for updates, error reports and anonymised usage data. The help centre has a Telemetry page; read it before deploying.",
          "Several features, including the newer AI Assistant, are not in the Community edition. Compare the README's feature list before choosing."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Grist vs. Alternatives",
        "content": [
          "These database and data tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Grist",
            "Pick it when": "You want a relational spreadsheet with Python formulas",
            "Price": "Free plan; paid per user"
          },
          {
            "Tool": "[Baserow](/power-local-llm/baserow-review)",
            "Pick it when": "You want a no-code database whose AI field can use local Ollama",
            "Price": "Freemium"
          },
          {
            "Tool": "[LibreDB Studio](/power-local-llm/libredb-studio-review)",
            "Pick it when": "You want a SQL editor with an AI agent that can use local Ollama",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Grist open source?",
            "a": "The Community edition (grist-core), grist-desktop and grist-static are Apache-2.0. The hosted service and the full edition include features that are not in grist-core."
          },
          {
            "q": "Can I get the full edition for free?",
            "a": "Grist says individuals and organisations with less than US$1 million in total annual income, revenue and funding can request a free activation key for self-hosting."
          },
          {
            "q": "Can I use a local model with the Assistant?",
            "a": "Custom endpoints are documented for the legacy formula assistant. Any OpenAI-compatible URL can be set, but local engines are not named and PromptQuorum did not test one."
          },
          {
            "q": "Does it work offline?",
            "a": "The desktop app is described as a self-contained app for viewing and editing spreadsheets stored locally. The hosted service and the AI Assistant need a connection."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Grist suits people who want a relational spreadsheet they can host themselves, with Python formulas and a portable SQLite file, and who accept that the newer AI Assistant is cloud-based.",
          "The reservations: the Community edition lacks some features of the full edition, the AI sends data to OpenAI by default and the docs read name no local model engine."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/gristlabs/grist-core) — README and licence.",
          "[Releases](https://github.com/gristlabs/grist-core/releases) — version 1.7.23.",
          "[Desktop releases](https://github.com/gristlabs/grist-desktop/releases) — installers for version 0.3.18.",
          "[AI Assistant docs](https://support.getgrist.com/assistant/) — data use and credits.",
          "[Legacy formula assistant](https://support.getgrist.com/ai-assistant-legacy/) — self-hosted setup.",
          "[Pricing](https://www.getgrist.com/pricing/) — plans and editions.",
          "[Privacy policy](https://www.getgrist.com/privacy/) — hosting regions.",
          "[Terms](https://www.getgrist.com/terms/) — company address and governing law."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AFFiNE Review](/power-local-llm/affine-review) — another open-source workspace with databases.",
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
    "heroImage": "/images/grist-review-hero-de.webp",
    "title": "Grist im Test: Quelloffene relationale Tabellenkalkulation",
    "seoTitle": "Grist im Test: Open-Source-Alternative zu Airtable",
    "intro": "Grist ist eine quelloffene relationale Tabellenkalkulation, die typisierte Datenbankspalten mit Tabellenformeln verbindet. Sie lässt sich gehostet nutzen, als Community-Edition selbst betreiben oder als Desktop-App starten. Der Test behandelt Editionen, Downloads, den KI-Assistenten, Datenschutz und Alternativen.",
    "metaDescription": "Grist ist eine quelloffene relationale Tabellenkalkulation mit Python-Formeln, Selbsthosting und einem KI-Assistenten über OpenAI. Editionen, Preise, KI.",
    "twitterDescription": "Grist im Test: quelloffene relationale Tabellenkalkulation, selbst hostbar, KI-Assistent über OpenAI. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die eine Airtable-ähnliche Tabellen-Datenbank selbst betreiben möchten und akzeptieren, dass der KI-Assistent standardmäßig in der Cloud läuft.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "grist review",
    "targetKeywords": [
      "grist test",
      "grist selbst hosten",
      "grist ki-assistent",
      "airtable alternative open source",
      "open source tabellenkalkulation datenbank"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Grist ist eine quelloffene relationale Tabellenkalkulation: Spalten sind wie in einer Datenbank typisiert, Formeln sind Python und jedes Dokument ist eine SQLite-Datei.** Es läuft als gehosteter Dienst, als selbst betriebener Server oder als Desktop-App. Der KI-Assistent arbeitet standardmäßig in der Cloud. Der Test beruht auf Repository, Dokumentation und Richtlinien, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Grist KI-Modelle lokal aus?",
        "answer": "Standardmäßig nicht. Der gehostete Assistent sendet Frage, Schema und Daten an OpenAI. Selbst-Hoster können für den älteren Formel-Assistenten einen anderen Endpunkt setzen, die Doku nennt aber keine lokale Engine.",
        "bullets": [
          "Community-Edition, Desktop-App und statischer Build stehen unter Apache-2.0.",
          "Es gibt einen kostenlosen gehosteten Tarif; die Community-Edition kostet nichts.",
          "Nutzbar gehostet, mit Docker oder als Desktop-App."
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
        "label": "Grist holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-grist"
      },
      {
        "label": "KI und Endpunkte",
        "anchor": "ai-assistant"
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
            "text": "Grist ist eine Tabellenkalkulation, deren Spalten sich wie Datenbankspalten verhalten."
          },
          {
            "type": "plain-terms",
            "text": "Sie erhalten Tabellenformeln, verknüpfte Tabellen und Dashboards, und die Daten liegen in einer portablen SQLite-Datei."
          }
        ],
        "items": [
          "Formeln schreibt man in Python, viele Excel-Funktionen funktionieren ebenfalls.",
          "Widgets, Formulare, Zugriffsregeln, eine REST-API und Webhooks gehören zum quelloffenen Kern.",
          "Der neuere KI-Assistent braucht den gehosteten Dienst oder die Vollversion; die Community-Edition hat den älteren Formel-Assistenten.",
          "Die Vollversion ist für Einzelpersonen und Organisationen unter 1 Mio. US-Dollar Jahreseinkommen per Aktivierungsschlüssel kostenlos.",
          "Selbsthosting klappt mit einem Docker-Befehl."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Grist herunterladen",
        "content": [
          "**Öffnen Sie die gehostete App, installieren Sie die Desktop-App von GitHub Releases oder betreiben Sie die Community-Edition mit Docker selbst.** Die Desktop-App gibt es als Installer für macOS, Windows und Linux."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[getgrist.com](https://www.getgrist.com)"
          },
          {
            "Angebot": "Gehostete App",
            "Link": "[docs.getgrist.com](https://docs.getgrist.com)"
          },
          {
            "Angebot": "Desktop-App",
            "Link": "[Grist-Desktop-Releases](https://github.com/gristlabs/grist-desktop/releases)"
          },
          {
            "Angebot": "Selbsthosting",
            "Link": "[Anleitung für selbst betriebenes Grist](https://support.getgrist.com/self-managed/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[grist-core auf GitHub](https://github.com/gristlabs/grist-core)"
          },
          {
            "Angebot": "Tarife und Preise",
            "Link": "[Preisseite](https://www.getgrist.com/pricing/)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://www.getgrist.com/privacy/)"
          }
        ],
        "note": "Docker: `docker run -p 8484:8484 -it gristlabs/grist`, dann localhost:8484 öffnen. Die Schnellkonfiguration beim ersten Start fragt nach einem Boot-Schlüssel aus dem Start-Log. Die Desktop-App zeigt und bearbeitet Tabellen auf Ihrem eigenen Rechner."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Grist"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Grist": "1.7.23 (grist-core, veröffentlicht am 28. November 2026); Desktop-App 0.3.18"
          },
          {
            "Merkmal": "Letztes Update",
            "Grist": "17. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Grist": "Apache-2.0 (Community-Edition, Desktop, statisch); die Vollversion bringt weitere Funktionen"
          },
          {
            "Merkmal": "Plattform",
            "Grist": "Gehostete Web-App, Docker, Desktop-App für macOS, Windows und Linux"
          },
          {
            "Merkmal": "KI",
            "Grist": "Assistent über OpenAI (gehostet, Vollversion); älterer Formel-Assistent mit konfigurierbarem Endpunkt (Community)"
          },
          {
            "Merkmal": "Preis",
            "Grist": "Kostenloser gehosteter Tarif; Pro ab 10 $ und Business ab 30 $ pro Nutzer und Monat; Community kostenlos"
          },
          {
            "Merkmal": "Firma",
            "Grist": "Grist Labs, Inc., New York, USA"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-grist",
        "title": "Was Grist macht",
        "content": [
          "**Grist verbindet die Flexibilität einer Tabellenkalkulation mit der Struktur einer Datenbank.** Laut README haben Spalten Namen und enthalten eine Datenart, während Formeln ganze Spalten füllen und sich aktualisieren, wenn sich referenzierte Zellen ändern.",
          "Formeln sind Python mit Standardbibliothek, außerdem stehen viele Excel-Funktionen bereit. Ein Dokument ist eine SQLite-Datei, daher können andere Werkzeuge, die SQLite lesen, Zahlen und Text auslesen.",
          "Eine Seite kann Widgets wie Tabellen, Karten, Diagramme und einen Kalender verknüpfen. Formulare speisen Tabellen direkt, Zugriffsregeln begrenzen Zeilen, Spalten und Tabellen, und eine API sowie Webhooks binden andere Werkzeuge an.",
          "Die Community-Edition (grist-core), grist-desktop und grist-static stehen unter Apache-2.0. Grist Labs verkauft außerdem eine Vollversion mit Extras wie Audit-Log-Streaming und erweiterten Admin-Kontrollen."
        ]
      },
      "details": {
        "id": "ai-assistant",
        "title": "KI: Standardmäßig OpenAI, andere Endpunkte für Selbst-Hoster",
        "content": [
          "**Die KI von Grist läuft standardmäßig in der Cloud.** Im gehosteten Dienst beantwortet der Assistent Fragen zu Ihren Daten und kann Datensätze, Tabellen, Seiten und die meisten Widgets anlegen oder ändern. Diagramme, Formulare, Zugriffsregeln und das Seitenlayout kann er weder anlegen noch ändern.",
          "Selbst-Hoster der Community-Edition erhalten den älteren Formel-Assistenten, der nur Formeln schreibt. Umgebungsvariablen legen den Endpunkt fest. Laut README funktioniert er mit OpenAI, Llama und vielen weiteren Modellen über OpenRouter oder jeden OpenAI-kompatiblen Endpunkt. Eine lokale Engine wie Ollama wird nicht genannt, und PromptQuorum hat keine getestet."
        ],
        "columns": [
          "Einstellung",
          "Laut Doku"
        ],
        "rows": [
          {
            "Einstellung": "Gehosteter Assistent",
            "Laut Doku": "Sendet Frage, Schema und Daten an OpenAI; die Doku nennt das Modell gpt-5.6-luna"
          },
          {
            "Einstellung": "Credits",
            "Laut Doku": "Pro enthält 100 im Monat, Business 2.000; Zusatzpakete: 500 für 10 $ oder 2.000 für 29 $ im Monat pro Team"
          },
          {
            "Einstellung": "Neuerer Assistent, selbst gehostet",
            "Laut Doku": "Braucht die aktivierte Vollversion"
          },
          {
            "Einstellung": "Älterer Formel-Assistent",
            "Laut Doku": "Community-Edition; schreibt nur Formeln"
          },
          {
            "Einstellung": "Endpunkt-Einstellungen",
            "Laut Doku": "`ASSISTANT_CHAT_COMPLETION_ENDPOINT`, `ASSISTANT_API_KEY`, `ASSISTANT_MODEL`"
          },
          {
            "Einstellung": "Andere Modelle",
            "Laut Doku": "OpenRouter oder jeder OpenAI-kompatible Endpunkt; die Doku erwähnt selbst hostbare Modelle"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Selbst gehostete Dokumente bleiben auf Ihrem Server, KI-Anfragen gehen aber an den konfigurierten Anbieter oder im gehosteten Dienst an OpenAI.** PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Der gehostete Assistent sendet Ihre Frage, das Schema und Ihre Daten an OpenAI. Laut Doku nutzen weder Grist noch OpenAI Dokumentinhalte oder Prompts zum Training von KI-Modellen, und einige Mitarbeitende von Grist Labs können bei gemeldeten Problemen ein Anfrageprotokoll einsehen.",
          "Beim älteren Assistenten auf einer selbst gehosteten Installation gehen Frage und Schema, ganz oder teilweise, an den vom Administrator gewählten Anbieter, nach dessen Bedingungen.",
          "Die Datenschutzerklärung sagt, dass Grist Labs seinen Sitz in den USA hat. getgrist.com hostet Dokumente in den USA, getgrist.eu in der EU, und die Preisseite führt die EU-Region als Early Access.",
          "Laut Nutzungsbedingungen kann die Software Grist-Labs-Server für Updates, Fehlerberichte und anonymisierte Nutzungsdaten kontaktieren. Das Hilfecenter hat eine Telemetrie-Seite; lesen Sie sie vor dem Einsatz.",
          "Mehrere Funktionen, darunter der neuere KI-Assistent, fehlen in der Community-Edition. Vergleichen Sie vor der Wahl die Funktionsliste im README."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Grist im Vergleich mit Alternativen",
        "content": [
          "Auch diese Datenbank- und Datenwerkzeuge stehen im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Grist",
            "Sinnvoll, wenn": "Sie eine relationale Tabellenkalkulation mit Python-Formeln wollen",
            "Preis": "Kostenloser Tarif; bezahlt pro Nutzer"
          },
          {
            "Werkzeug": "[Baserow](/de/power-local-llm/baserow-review)",
            "Sinnvoll, wenn": "Sie eine No-Code-Datenbank wollen, deren KI-Feld lokales Ollama nutzen kann",
            "Preis": "Freemium"
          },
          {
            "Werkzeug": "[LibreDB Studio](/de/power-local-llm/libredb-studio-review)",
            "Sinnvoll, wenn": "Sie einen SQL-Editor mit KI-Agent wollen, der lokales Ollama nutzen kann",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Grist Open Source?",
            "a": "Die Community-Edition (grist-core), grist-desktop und grist-static stehen unter Apache-2.0. Der gehostete Dienst und die Vollversion enthalten Funktionen, die nicht in grist-core sind."
          },
          {
            "q": "Kann ich die Vollversion kostenlos bekommen?",
            "a": "Laut Grist können Einzelpersonen und Organisationen mit weniger als 1 Mio. US-Dollar Gesamtjahreseinkommen aus Umsatz und Finanzierung einen kostenlosen Aktivierungsschlüssel für das Selbsthosting anfordern."
          },
          {
            "q": "Kann ich ein lokales Modell mit dem Assistenten nutzen?",
            "a": "Eigene Endpunkte sind für den älteren Formel-Assistenten dokumentiert. Jede OpenAI-kompatible URL lässt sich setzen, lokale Engines werden aber nicht genannt, und PromptQuorum hat keine getestet."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Die Desktop-App wird als eigenständige App zum Ansehen und Bearbeiten lokal gespeicherter Tabellen beschrieben. Der gehostete Dienst und der KI-Assistent brauchen eine Verbindung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Grist eignet sich für Menschen, die eine relationale Tabellenkalkulation selbst betreiben möchten, mit Python-Formeln und portabler SQLite-Datei, und die akzeptieren, dass der neuere KI-Assistent in der Cloud läuft.",
          "Die Vorbehalte: Der Community-Edition fehlen einige Funktionen der Vollversion, die KI sendet standardmäßig Daten an OpenAI und die gelesene Doku nennt keine lokale Modell-Engine."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/gristlabs/grist-core) — README und Lizenz.",
          "[Releases](https://github.com/gristlabs/grist-core/releases) — Version 1.7.23.",
          "[Desktop-Releases](https://github.com/gristlabs/grist-desktop/releases) — Installer für Version 0.3.18.",
          "[Doku zum KI-Assistenten](https://support.getgrist.com/assistant/) — Datennutzung und Credits.",
          "[Älterer Formel-Assistent](https://support.getgrist.com/ai-assistant-legacy/) — Einrichtung beim Selbsthosting.",
          "[Preise](https://www.getgrist.com/pricing/) — Tarife und Editionen.",
          "[Datenschutzerklärung](https://www.getgrist.com/privacy/) — Hosting-Regionen.",
          "[Nutzungsbedingungen](https://www.getgrist.com/terms/) — Firmenadresse und anwendbares Recht."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AFFiNE im Test](/de/power-local-llm/affine-review) — ein weiterer quelloffener Arbeitsbereich mit Datenbanken.",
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
    "heroImage": "/images/grist-review-hero-es.webp",
    "title": "Grist: hoja de cálculo relacional de código abierto",
    "seoTitle": "Grist: alternativa abierta a Airtable que puedes alojar",
    "intro": "Grist es una hoja de cálculo relacional de código abierto que mezcla columnas tipadas de base de datos con fórmulas de hoja de cálculo. Se puede usar alojada, autoalojar la edición Community o instalar una app de escritorio. Este análisis cubre ediciones, descargas, el asistente de IA, privacidad y alternativas.",
    "metaDescription": "Grist es una hoja de cálculo relacional de código abierto con fórmulas Python, autoalojamiento y un asistente de IA que usa OpenAI. Ediciones, precios, IA.",
    "twitterDescription": "Grist: hoja de cálculo relacional de código abierto, autoalojable, asistente de IA vía OpenAI. Fuentes revisadas, sin prueba práctica.",
    "audience": "Personas que quieren una base de datos tipo hoja de cálculo al estilo Airtable alojada por ellas mismas y que aceptan que su asistente de IA funciona en la nube por defecto.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "grist review",
    "targetKeywords": [
      "grist análisis",
      "grist autoalojado",
      "grist asistente ia",
      "alternativa airtable código abierto",
      "hoja de cálculo base de datos código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Grist es una hoja de cálculo relacional de código abierto: las columnas tienen tipo como en una base de datos, las fórmulas son Python y cada documento es un archivo SQLite.** Funciona como servicio alojado, como servidor autoalojado o como app de escritorio. Su asistente de IA funciona en la nube por defecto. Este análisis se basa en el repositorio, la documentación y las políticas, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Grist ejecuta modelos de IA en local?",
        "answer": "No por defecto. El asistente alojado envía tu pregunta, el esquema y los datos a OpenAI. Quien autoaloja puede fijar otro endpoint para el asistente de fórmulas heredado, pero la documentación no nombra ningún motor local.",
        "bullets": [
          "La edición Community, la app de escritorio y la versión estática son Apache-2.0.",
          "Hay un plan alojado gratuito; la edición Community no cuesta nada.",
          "Se usa alojado, con Docker o como app de escritorio."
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
        "label": "Obtener Grist",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-grist"
      },
      {
        "label": "IA y endpoints",
        "anchor": "ai-assistant"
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
            "text": "Grist es una hoja de cálculo cuyas columnas se comportan como columnas de base de datos."
          },
          {
            "type": "plain-terms",
            "text": "Obtienes fórmulas de hoja de cálculo, tablas enlazadas y paneles, y tus datos viven en un archivo SQLite portátil."
          }
        ],
        "items": [
          "Las fórmulas se escriben en Python y muchas funciones de Excel también funcionan.",
          "Widgets, formularios, reglas de acceso, una API REST y webhooks vienen con el núcleo de código abierto.",
          "El asistente de IA nuevo requiere el servicio alojado o la edición completa; la edición Community tiene el asistente de fórmulas heredado.",
          "La edición completa es gratuita para particulares y organizaciones con menos de 1 millón de dólares de ingresos anuales, mediante una clave de activación.",
          "El autoalojamiento funciona con un solo comando de Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Grist",
        "content": [
          "**Abre la app alojada, instala la app de escritorio desde GitHub Releases o autoaloja la edición Community con Docker.** La app de escritorio tiene instaladores para macOS, Windows y Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[getgrist.com](https://www.getgrist.com)"
          },
          {
            "Elemento": "App alojada",
            "Enlace": "[docs.getgrist.com](https://docs.getgrist.com)"
          },
          {
            "Elemento": "App de escritorio",
            "Enlace": "[Versiones de Grist Desktop](https://github.com/gristlabs/grist-desktop/releases)"
          },
          {
            "Elemento": "Autoalojamiento",
            "Enlace": "[Guía de Grist autogestionado](https://support.getgrist.com/self-managed/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[grist-core en GitHub](https://github.com/gristlabs/grist-core)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[Página de precios](https://www.getgrist.com/pricing/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://www.getgrist.com/privacy/)"
          }
        ],
        "note": "Docker: `docker run -p 8484:8484 -it gristlabs/grist` y abre localhost:8484. La configuración rápida del primer inicio pide una clave de arranque que aparece en el registro de inicio. La app de escritorio muestra y edita hojas guardadas en tu propio ordenador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Grist"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Grist": "1.7.23 (grist-core, publicada el 28 de noviembre de 2026); app de escritorio 0.3.18"
          },
          {
            "Atributo": "Última actualización",
            "Grist": "17 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Grist": "Apache-2.0 (edición Community, escritorio, estática); la edición completa añade funciones"
          },
          {
            "Atributo": "Plataforma",
            "Grist": "App web alojada, Docker, app de escritorio para macOS, Windows y Linux"
          },
          {
            "Atributo": "IA",
            "Grist": "Asistente vía OpenAI (alojado, edición completa); asistente de fórmulas heredado con endpoint configurable (Community)"
          },
          {
            "Atributo": "Precio",
            "Grist": "Plan alojado gratuito; Pro desde 10 $ y Business desde 30 $ por usuario al mes; Community gratis"
          },
          {
            "Atributo": "Empresa",
            "Grist": "Grist Labs, Inc., Nueva York, Estados Unidos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-grist",
        "title": "Qué hace Grist",
        "content": [
          "**Grist combina la flexibilidad de una hoja de cálculo con la estructura de una base de datos.** Según el README, las columnas tienen nombre y guardan un solo tipo de dato, mientras que las fórmulas rellenan columnas enteras y se actualizan cuando cambian las celdas a las que hacen referencia.",
          "Las fórmulas son Python con su biblioteca estándar, y hay muchas funciones de Excel. Un documento es un archivo SQLite, así que otras herramientas que lean SQLite pueden leer sus números y texto.",
          "Una página puede enlazar widgets como tablas, tarjetas, gráficos y un calendario. Los formularios alimentan las tablas directamente, las reglas de acceso limitan filas, columnas y tablas, y una API y webhooks conectan otras herramientas.",
          "La edición Community (grist-core), grist-desktop y grist-static son Apache-2.0. Grist Labs también vende una edición completa con extras como streaming del registro de auditoría y controles de administración avanzados."
        ]
      },
      "details": {
        "id": "ai-assistant",
        "title": "IA: OpenAI por defecto, otros endpoints para quien autoaloja",
        "content": [
          "**La IA de Grist funciona en la nube por defecto.** En el servicio alojado, el asistente responde preguntas sobre tus datos y puede crear o modificar registros, tablas, páginas y la mayoría de los widgets. No puede crear ni modificar gráficos, formularios, reglas de acceso ni el diseño de la página.",
          "Quien autoaloja la edición Community recibe el asistente de fórmulas heredado, que solo escribe fórmulas. Variables de entorno fijan su endpoint. Según el README, funciona con OpenAI, Llama y muchos otros modelos mediante OpenRouter o cualquier endpoint compatible con OpenAI. No se nombra ningún motor local como Ollama y PromptQuorum no probó ninguno."
        ],
        "columns": [
          "Ajuste",
          "Según la documentación"
        ],
        "rows": [
          {
            "Ajuste": "Asistente alojado",
            "Según la documentación": "Envía pregunta, esquema y datos a OpenAI; la documentación nombra el modelo gpt-5.6-luna"
          },
          {
            "Ajuste": "Créditos",
            "Según la documentación": "Pro incluye 100 al mes, Business 2.000; paquetes extra: 500 por 10 $ o 2.000 por 29 $ al mes por equipo"
          },
          {
            "Ajuste": "Asistente nuevo, autoalojado",
            "Según la documentación": "Requiere la edición completa activada"
          },
          {
            "Ajuste": "Asistente de fórmulas heredado",
            "Según la documentación": "Edición Community; solo escribe fórmulas"
          },
          {
            "Ajuste": "Ajustes del endpoint",
            "Según la documentación": "`ASSISTANT_CHAT_COMPLETION_ENDPOINT`, `ASSISTANT_API_KEY`, `ASSISTANT_MODEL`"
          },
          {
            "Ajuste": "Otros modelos",
            "Según la documentación": "OpenRouter o cualquier endpoint compatible con OpenAI; la documentación menciona modelos autoalojables"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Los documentos autoalojados permanecen en tu servidor, pero las peticiones de IA van al proveedor que configures o, en el servicio alojado, a OpenAI.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "El asistente alojado envía tu pregunta, el esquema y tus datos a OpenAI. La documentación dice que ni Grist ni OpenAI usan el contenido de los documentos ni los prompts para entrenar modelos de IA, y que algunos empleados de Grist Labs pueden leer el registro de una petición cuando se informa de un problema.",
          "Con el asistente heredado en una instalación autoalojada, la pregunta y el esquema, en parte o completos, van al proveedor que eligió el administrador, bajo las condiciones de ese proveedor.",
          "La política de privacidad indica que Grist Labs tiene su sede en Estados Unidos. getgrist.com aloja documentos en EE. UU., getgrist.eu en la UE, y la página de precios presenta la región de la UE como acceso anticipado.",
          "Los términos dicen que el software puede contactar con servidores de Grist Labs para actualizaciones, informes de errores y datos de uso anonimizados. El centro de ayuda tiene una página de telemetría; léela antes de desplegar.",
          "Varias funciones, incluido el asistente de IA nuevo, no están en la edición Community. Compara la lista de funciones del README antes de elegir."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Grist frente a alternativas",
        "content": [
          "Estas herramientas de bases de datos y datos también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Grist",
            "Elígela si": "Quieres una hoja de cálculo relacional con fórmulas Python",
            "Precio": "Plan gratuito; de pago por usuario"
          },
          {
            "Herramienta": "[Baserow](/es/power-local-llm/baserow-review)",
            "Elígela si": "Quieres una base de datos sin código cuyo campo de IA pueda usar Ollama local",
            "Precio": "Freemium"
          },
          {
            "Herramienta": "[LibreDB Studio](/es/power-local-llm/libredb-studio-review)",
            "Elígela si": "Quieres un editor SQL con un agente de IA que pueda usar Ollama local",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Grist es de código abierto?",
            "a": "La edición Community (grist-core), grist-desktop y grist-static son Apache-2.0. El servicio alojado y la edición completa incluyen funciones que no están en grist-core."
          },
          {
            "q": "¿Puedo conseguir la edición completa gratis?",
            "a": "Grist dice que particulares y organizaciones con menos de 1 millón de dólares de ingresos anuales totales, entre ventas y financiación, pueden solicitar una clave de activación gratuita para autoalojar."
          },
          {
            "q": "¿Puedo usar un modelo local con el asistente?",
            "a": "Los endpoints personalizados están documentados para el asistente de fórmulas heredado. Se puede fijar cualquier URL compatible con OpenAI, pero no se nombran motores locales y PromptQuorum no probó ninguno."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "La app de escritorio se describe como una app autónoma para ver y editar hojas guardadas en local. El servicio alojado y el asistente de IA necesitan conexión."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Grist encaja con quien quiere una hoja de cálculo relacional que pueda alojar por su cuenta, con fórmulas Python y un archivo SQLite portátil, y acepta que el asistente de IA nuevo funciona en la nube.",
          "Las reservas: la edición Community carece de algunas funciones de la completa, la IA envía datos a OpenAI por defecto y la documentación revisada no nombra ningún motor de modelos locales."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/gristlabs/grist-core) — README y licencia.",
          "[Releases](https://github.com/gristlabs/grist-core/releases) — versión 1.7.23.",
          "[Versiones de escritorio](https://github.com/gristlabs/grist-desktop/releases) — instaladores de la versión 0.3.18.",
          "[Documentación del asistente de IA](https://support.getgrist.com/assistant/) — uso de datos y créditos.",
          "[Asistente de fórmulas heredado](https://support.getgrist.com/ai-assistant-legacy/) — configuración al autoalojar.",
          "[Precios](https://www.getgrist.com/pricing/) — planes y ediciones.",
          "[Política de privacidad](https://www.getgrist.com/privacy/) — regiones de alojamiento.",
          "[Términos](https://www.getgrist.com/terms/) — dirección de la empresa y ley aplicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[AFFiNE: análisis](/es/power-local-llm/affine-review) — otro espacio de trabajo de código abierto con bases de datos.",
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
    "heroImage": "/images/grist-review-hero-fr.webp",
    "title": "Grist : tableur relationnel open source, test",
    "seoTitle": "Grist : alternative open source à Airtable à héberger",
    "intro": "Grist est un tableur relationnel open source qui associe des colonnes typées comme dans une base de données à des formules de tableur. On peut l’utiliser en ligne, auto-héberger l’édition Community ou installer une appli de bureau. Ce test couvre les éditions, les téléchargements, l’assistant IA, la confidentialité et les alternatives.",
    "metaDescription": "Grist est un tableur relationnel open source avec formules Python, auto-hébergement et assistant IA via OpenAI. Éditions, prix, IA, alternatives.",
    "twitterDescription": "Test de Grist : tableur relationnel open source, auto-hébergeable, assistant IA via OpenAI. Sources vérifiées, pas de test pratique.",
    "audience": "Les personnes qui veulent une base de données façon tableur proche d’Airtable, hébergée chez elles, et qui acceptent que l’assistant IA tourne par défaut dans le cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "grist review",
    "targetKeywords": [
      "test grist",
      "grist auto-hébergé",
      "grist assistant ia",
      "alternative airtable open source",
      "tableur base de données open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Grist est un tableur relationnel open source : les colonnes sont typées comme dans une base de données, les formules sont en Python et chaque document est un fichier SQLite.** Il existe en service hébergé, en serveur auto-hébergé ou en appli de bureau. Son assistant IA tourne par défaut dans le cloud. Ce test s’appuie sur le dépôt, la documentation et les politiques, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Grist exécute-t-il des modèles d’IA en local ?",
        "answer": "Pas par défaut. L’assistant hébergé envoie votre question, le schéma et les données à OpenAI. Les auto-hébergeurs peuvent définir un autre point d’accès pour l’ancien assistant de formules, mais la documentation ne nomme aucun moteur local.",
        "bullets": [
          "L’édition Community, l’appli de bureau et la version statique sont sous Apache-2.0.",
          "Une offre hébergée gratuite existe ; l’édition Community ne coûte rien.",
          "Utilisable en ligne, avec Docker ou en appli de bureau."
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
        "label": "Obtenir Grist",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-grist"
      },
      {
        "label": "IA et points d’accès",
        "anchor": "ai-assistant"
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
            "text": "Grist est un tableur dont les colonnes se comportent comme celles d’une base de données."
          },
          {
            "type": "plain-terms",
            "text": "Vous avez des formules de tableur, des tables liées et des tableaux de bord, et vos données tiennent dans un fichier SQLite portable."
          }
        ],
        "items": [
          "Les formules s’écrivent en Python, et de nombreuses fonctions Excel marchent aussi.",
          "Widgets, formulaires, règles d’accès, API REST et webhooks font partie du cœur open source.",
          "Le nouvel assistant IA exige le service hébergé ou l’édition complète ; l’édition Community garde l’ancien assistant de formules.",
          "L’édition complète est gratuite pour les particuliers et les organisations sous 1 million de dollars de revenus annuels, via une clé d’activation.",
          "L’auto-hébergement tient en une commande Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Grist",
        "content": [
          "**Ouvrez l’appli hébergée, installez l’appli de bureau depuis GitHub Releases ou auto-hébergez l’édition Community avec Docker.** L’appli de bureau propose des installateurs pour macOS, Windows et Linux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[getgrist.com](https://www.getgrist.com)"
          },
          {
            "Élément": "Appli hébergée",
            "Lien": "[docs.getgrist.com](https://docs.getgrist.com)"
          },
          {
            "Élément": "Appli de bureau",
            "Lien": "[Versions de Grist Desktop](https://github.com/gristlabs/grist-desktop/releases)"
          },
          {
            "Élément": "Auto-hébergement",
            "Lien": "[Guide de Grist auto-géré](https://support.getgrist.com/self-managed/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[grist-core sur GitHub](https://github.com/gristlabs/grist-core)"
          },
          {
            "Élément": "Offres et prix",
            "Lien": "[Page des tarifs](https://www.getgrist.com/pricing/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://www.getgrist.com/privacy/)"
          }
        ],
        "note": "Docker : `docker run -p 8484:8484 -it gristlabs/grist`, puis ouvrez localhost:8484. La configuration rapide du premier lancement demande une clé de démarrage affichée dans le journal. L’appli de bureau affiche et modifie des tableurs stockés sur votre ordinateur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Grist"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Grist": "1.7.23 (grist-core, publiée le 28 novembre 2026) ; appli de bureau 0.3.18"
          },
          {
            "Critère": "Dernière mise à jour",
            "Grist": "17 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Grist": "Apache-2.0 (édition Community, bureau, statique) ; l’édition complète ajoute des fonctions"
          },
          {
            "Critère": "Plateforme",
            "Grist": "Appli web hébergée, Docker, appli de bureau pour macOS, Windows et Linux"
          },
          {
            "Critère": "IA",
            "Grist": "Assistant via OpenAI (hébergé, édition complète) ; ancien assistant de formules à point d’accès configurable (Community)"
          },
          {
            "Critère": "Prix",
            "Grist": "Offre hébergée gratuite ; Pro dès 10 $ et Business dès 30 $ par utilisateur et par mois ; Community gratuite"
          },
          {
            "Critère": "Entreprise",
            "Grist": "Grist Labs, Inc., New York, États-Unis"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-grist",
        "title": "Ce que fait Grist",
        "content": [
          "**Grist allie la souplesse d’un tableur à la structure d’une base de données.** Selon le README, les colonnes ont un nom et contiennent un seul type de données, tandis que les formules remplissent des colonnes entières et se mettent à jour quand les cellules référencées changent.",
          "Les formules sont en Python avec sa bibliothèque standard, et de nombreuses fonctions Excel sont disponibles. Un document est un fichier SQLite : d’autres outils qui lisent SQLite peuvent en lire les nombres et le texte.",
          "Une page peut relier des widgets comme des tables, des cartes, des graphiques et un calendrier. Les formulaires alimentent directement les tables, les règles d’accès limitent lignes, colonnes et tables, et une API ainsi que des webhooks relient d’autres outils.",
          "L’édition Community (grist-core), grist-desktop et grist-static sont sous Apache-2.0. Grist Labs vend aussi une édition complète avec des extras comme la diffusion du journal d’audit et des contrôles d’administration avancés."
        ]
      },
      "details": {
        "id": "ai-assistant",
        "title": "IA : OpenAI par défaut, autres points d’accès pour l’auto-hébergement",
        "content": [
          "**L’IA de Grist tourne par défaut dans le cloud.** Sur le service hébergé, l’assistant répond à des questions sur vos données et peut créer ou modifier des enregistrements, des tables, des pages et la plupart des widgets. Il ne peut ni créer ni modifier les graphiques, les formulaires, les règles d’accès ou la mise en page.",
          "Les auto-hébergeurs de l’édition Community reçoivent l’ancien assistant de formules, qui écrit uniquement des formules. Des variables d’environnement fixent son point d’accès. Selon le README, il fonctionne avec OpenAI, Llama et de nombreux autres modèles via OpenRouter ou tout point d’accès compatible OpenAI. Aucun moteur local comme Ollama n’est nommé, et PromptQuorum n’en a pas testé."
        ],
        "columns": [
          "Réglage",
          "Selon la documentation"
        ],
        "rows": [
          {
            "Réglage": "Assistant hébergé",
            "Selon la documentation": "Envoie question, schéma et données à OpenAI ; la documentation nomme le modèle gpt-5.6-luna"
          },
          {
            "Réglage": "Crédits",
            "Selon la documentation": "Pro en inclut 100 par mois, Business 2 000 ; packs en plus : 500 pour 10 $ ou 2 000 pour 29 $ par mois et par équipe"
          },
          {
            "Réglage": "Nouvel assistant, auto-hébergé",
            "Selon la documentation": "Exige l’édition complète activée"
          },
          {
            "Réglage": "Ancien assistant de formules",
            "Selon la documentation": "Édition Community ; écrit uniquement des formules"
          },
          {
            "Réglage": "Réglages du point d’accès",
            "Selon la documentation": "`ASSISTANT_CHAT_COMPLETION_ENDPOINT`, `ASSISTANT_API_KEY`, `ASSISTANT_MODEL`"
          },
          {
            "Réglage": "Autres modèles",
            "Selon la documentation": "OpenRouter ou tout point d’accès compatible OpenAI ; la documentation mentionne des modèles auto-hébergeables"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Les documents auto-hébergés restent sur votre serveur, mais les requêtes d’IA partent vers le fournisseur configuré ou, sur le service hébergé, vers OpenAI.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "L’assistant hébergé envoie votre question, le schéma et vos données à OpenAI. La documentation indique que ni Grist ni OpenAI n’utilisent le contenu des documents ou les prompts pour entraîner des modèles, et que certains employés de Grist Labs peuvent lire le journal d’une requête quand un problème est signalé.",
          "Avec l’ancien assistant sur une installation auto-hébergée, la question et le schéma, en partie ou en entier, vont au fournisseur choisi par l’administrateur, selon les conditions de ce fournisseur.",
          "La politique de confidentialité indique que Grist Labs est basée aux États-Unis. getgrist.com héberge les documents aux États-Unis, getgrist.eu dans l’UE, et la page des tarifs classe la région UE en accès anticipé.",
          "Les conditions disent que le logiciel peut contacter les serveurs de Grist Labs pour les mises à jour, les rapports d’erreurs et des données d’usage anonymisées. Le centre d’aide a une page sur la télémétrie ; lisez-la avant de déployer.",
          "Plusieurs fonctions, dont le nouvel assistant IA, ne sont pas dans l’édition Community. Comparez la liste des fonctions du README avant de choisir."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Grist face aux alternatives",
        "content": [
          "Ces outils de bases de données et de données figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Grist",
            "À choisir si": "Vous voulez un tableur relationnel avec formules Python",
            "Prix": "Offre gratuite ; payant par utilisateur"
          },
          {
            "Outil": "[Baserow](/fr/power-local-llm/baserow-review)",
            "À choisir si": "Vous voulez une base de données sans code dont le champ IA peut utiliser Ollama en local",
            "Prix": "Freemium"
          },
          {
            "Outil": "[LibreDB Studio](/fr/power-local-llm/libredb-studio-review)",
            "À choisir si": "Vous voulez un éditeur SQL avec un agent IA pouvant utiliser Ollama en local",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Grist est-il open source ?",
            "a": "L’édition Community (grist-core), grist-desktop et grist-static sont sous Apache-2.0. Le service hébergé et l’édition complète incluent des fonctions absentes de grist-core."
          },
          {
            "q": "Puis-je obtenir l’édition complète gratuitement ?",
            "a": "Grist indique que les particuliers et les organisations dont les revenus annuels totaux, ventes et financements compris, sont inférieurs à 1 million de dollars peuvent demander une clé d’activation gratuite pour l’auto-hébergement."
          },
          {
            "q": "Puis-je utiliser un modèle local avec l’assistant ?",
            "a": "Les points d’accès personnalisés sont documentés pour l’ancien assistant de formules. Toute URL compatible OpenAI peut être définie, mais aucun moteur local n’est nommé et PromptQuorum n’en a pas testé."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "L’appli de bureau est décrite comme une appli autonome pour afficher et modifier des tableurs stockés en local. Le service hébergé et l’assistant IA exigent une connexion."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Grist convient à ceux qui veulent un tableur relationnel qu’ils peuvent héberger eux-mêmes, avec des formules Python et un fichier SQLite portable, et qui acceptent que le nouvel assistant IA tourne dans le cloud.",
          "Les réserves : l’édition Community manque de certaines fonctions de l’édition complète, l’IA envoie des données à OpenAI par défaut et la documentation lue ne nomme aucun moteur de modèles locaux."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/gristlabs/grist-core) — README et licence.",
          "[Releases](https://github.com/gristlabs/grist-core/releases) — version 1.7.23.",
          "[Versions de bureau](https://github.com/gristlabs/grist-desktop/releases) — installateurs de la version 0.3.18.",
          "[Documentation de l’assistant IA](https://support.getgrist.com/assistant/) — usage des données et crédits.",
          "[Ancien assistant de formules](https://support.getgrist.com/ai-assistant-legacy/) — configuration en auto-hébergement.",
          "[Tarifs](https://www.getgrist.com/pricing/) — offres et éditions.",
          "[Politique de confidentialité](https://www.getgrist.com/privacy/) — régions d’hébergement.",
          "[Conditions](https://www.getgrist.com/terms/) — adresse de l’entreprise et droit applicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[AFFiNE : test](/fr/power-local-llm/affine-review) — un autre espace de travail open source avec bases de données.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/grist-review-hero-ja.webp",
    "title": "Grist レビュー：オープンソースのリレーショナル表計算",
    "seoTitle": "Grist レビュー：セルフホストできるAirtable代替のOSS",
    "intro": "Gristは、データベースのような型付きの列と表計算の数式を組み合わせた、オープンソースのリレーショナル表計算です。ホスト版の利用、Community版のセルフホスト、デスクトップアプリのいずれも選べます。このレビューでは、エディション、ダウンロード、AIアシスタント、プライバシー、代替ツールを取り上げます。",
    "metaDescription": "Gristは、Python数式とセルフホストに対応し、AIアシスタントがOpenAIを使うオープンソースのリレーショナル表計算です。エディション、料金、AI設定を解説します。",
    "twitterDescription": "Gristレビュー：セルフホスト可能なオープンソースのリレーショナル表計算。AIアシスタントはOpenAI経由。情報源は確認済みで、実機テストはしていません。",
    "audience": "Airtableのような表計算データベースを自分で運用したい人で、AIアシスタントが標準でクラウド上で動く点を受け入れられる人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "grist review",
    "targetKeywords": [
      "grist レビュー",
      "grist セルフホスト",
      "grist aiアシスタント",
      "airtable 代替 オープンソース",
      "オープンソース 表計算 データベース"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Gristは、列がデータベースのように型付けされ、数式はPython、各ドキュメントがSQLiteファイルになるオープンソースのリレーショナル表計算です。** ホスト型サービス、セルフホストのサーバー、デスクトップアプリのいずれでも使えます。AIアシスタントは標準でクラウド上で動きます。このレビューは、リポジトリ、ドキュメント、各種ポリシーに基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "GristはAIモデルをローカルで動かしますか？",
        "answer": "標準ではローカルで動きません。ホスト版アシスタントは、質問、スキーマ、データをOpenAIに送ります。セルフホストでは旧式の数式アシスタントに別のエンドポイントを設定できますが、ドキュメントにローカルエンジンの記載はありません。",
        "bullets": [
          "Community版、デスクトップアプリ、静的ビルドはApache-2.0です。",
          "無料のホスト版プランがあり、Community版は無料です。",
          "ホスト版、Docker、デスクトップアプリで使えます。"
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
        "label": "Gristの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-grist"
      },
      {
        "label": "AIとエンドポイント",
        "anchor": "ai-assistant"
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
            "text": "Gristは、列がデータベースの列のように働く表計算です。"
          },
          {
            "type": "plain-terms",
            "text": "表計算の数式、連携したテーブル、ダッシュボードが使え、データは持ち運びやすいSQLiteファイルに入ります。"
          }
        ],
        "items": [
          "数式はPythonで書き、Excelの多くの関数も使えます。",
          "ウィジェット、フォーム、アクセスルール、REST API、Webhookはオープンソースの中核に含まれます。",
          "新しいAIアシスタントはホスト版またはフルエディションが必要で、Community版には旧式の数式アシスタントがあります。",
          "フルエディションは、年間収入が100万米ドル未満の個人や組織なら、アクティベーションキーで無料です。",
          "セルフホストはDockerコマンド1つで動きます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Gristの入手",
        "content": [
          "**ホスト版アプリを開くか、GitHub Releasesからデスクトップアプリを入れるか、DockerでCommunity版をセルフホストします。** デスクトップアプリにはmacOS、Windows、Linux用のインストーラーがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[getgrist.com](https://www.getgrist.com)"
          },
          {
            "項目": "ホスト版アプリ",
            "リンク": "[docs.getgrist.com](https://docs.getgrist.com)"
          },
          {
            "項目": "デスクトップアプリ",
            "リンク": "[Grist Desktopのリリース](https://github.com/gristlabs/grist-desktop/releases)"
          },
          {
            "項目": "セルフホスト",
            "リンク": "[セルフマネージドGristガイド](https://support.getgrist.com/self-managed/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのgrist-core](https://github.com/gristlabs/grist-core)"
          },
          {
            "項目": "プランと料金",
            "リンク": "[料金ページ](https://www.getgrist.com/pricing/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://www.getgrist.com/privacy/)"
          }
        ],
        "note": "Docker：`docker run -p 8484:8484 -it gristlabs/grist` を実行し、localhost:8484 を開きます。初回のクイックセットアップでは、起動ログに表示されるブートキーを入力します。デスクトップアプリは、自分のPCに保存した表計算を開いて編集します。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Grist"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Grist": "1.7.23（grist-core、2026年11月28日リリース）、デスクトップアプリ0.3.18"
          },
          {
            "項目": "最終更新",
            "Grist": "2026年12月17日"
          },
          {
            "項目": "ライセンス",
            "Grist": "Apache-2.0（Community版、デスクトップ、静的版）。フルエディションは機能が追加されます"
          },
          {
            "項目": "対応環境",
            "Grist": "ホスト型Webアプリ、Docker、macOS・Windows・Linux用デスクトップアプリ"
          },
          {
            "項目": "AI",
            "Grist": "OpenAI経由のアシスタント（ホスト版、フルエディション）。Community版は設定可能なエンドポイントの旧式数式アシスタント"
          },
          {
            "項目": "料金",
            "Grist": "無料のホスト版プランあり。Proは1ユーザー月額10ドルから、Businessは30ドルから。Community版は無料"
          },
          {
            "項目": "運営会社",
            "Grist": "Grist Labs, Inc.（米国ニューヨーク）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-grist",
        "title": "Gristでできること",
        "content": [
          "**Gristは、表計算の柔軟さとデータベースの構造を組み合わせています。** READMEによると、列には名前があり1種類のデータを持ちます。数式は列全体を埋め、参照先のセルが変わると自動で更新されます。",
          "数式はPythonで、標準ライブラリも使えます。Excelの関数も多数あります。ドキュメントはSQLiteファイルなので、SQLiteを読める他のツールで数値やテキストを読み出せます。",
          "1ページに、テーブル、カード、グラフ、カレンダーなどのウィジェットを連携させて配置できます。フォームはテーブルに直接入力され、アクセスルールで行・列・テーブルを制限でき、APIとWebhookで他のツールとつなげます。",
          "Community版（grist-core）、grist-desktop、grist-staticはApache-2.0です。Grist Labsは、監査ログのストリーミングや高度な管理コントロールなどを加えたフルエディションも販売しています。"
        ]
      },
      "details": {
        "id": "ai-assistant",
        "title": "AI：標準はOpenAI、セルフホストでは別のエンドポイントも",
        "content": [
          "**GristのAIは標準でクラウド型です。** ホスト版では、アシスタントがデータに関する質問に答え、レコード、テーブル、ページ、ほとんどのウィジェットを作成・変更できます。グラフ、フォーム、アクセスルール、ページレイアウトは作成も変更もできません。",
          "Community版をセルフホストする場合は、数式だけを書く旧式の数式アシスタントが使えます。エンドポイントは環境変数で設定します。READMEによると、OpenAI、Llamaなど多くのモデルに、OpenRouterまたはOpenAI互換のエンドポイント経由で対応します。Ollamaのようなローカルエンジンの記載はなく、PromptQuorumも検証していません。"
        ],
        "columns": [
          "設定",
          "ドキュメントの記載"
        ],
        "rows": [
          {
            "設定": "ホスト版アシスタント",
            "ドキュメントの記載": "質問、スキーマ、データをOpenAIに送信。ドキュメントはgpt-5.6-lunaモデルと記載"
          },
          {
            "設定": "クレジット",
            "ドキュメントの記載": "Proは月100、Businessは月2,000を含む。追加パックは月額10ドルで500、29ドルで2,000（チーム単位）"
          },
          {
            "設定": "新アシスタント（セルフホスト）",
            "ドキュメントの記載": "フルエディションの有効化が必要"
          },
          {
            "設定": "旧式の数式アシスタント",
            "ドキュメントの記載": "Community版。数式のみ作成"
          },
          {
            "設定": "エンドポイント設定",
            "ドキュメントの記載": "`ASSISTANT_CHAT_COMPLETION_ENDPOINT`、`ASSISTANT_API_KEY`、`ASSISTANT_MODEL`"
          },
          {
            "設定": "その他のモデル",
            "ドキュメントの記載": "OpenRouterまたはOpenAI互換エンドポイント。ドキュメントはセルフホスト可能なモデルにも言及"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**セルフホストしたドキュメントは自分のサーバーに残りますが、AIのリクエストは設定したプロバイダーへ、ホスト版ではOpenAIへ送られます。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "ホスト版アシスタントは、質問、スキーマ、データをOpenAIに送ります。ドキュメントによると、GristもOpenAIも、ドキュメントの内容やプロンプトをAIモデルの学習に使わず、問題の報告があったときは一部のGrist Labs従業員がリクエストのログを見ることがあります。",
          "セルフホスト環境で旧式アシスタントを使う場合、質問とスキーマ（一部または全体）は、管理者が選んだプロバイダーに、そのプロバイダーの規約のもとで送られます。",
          "プライバシーポリシーは、Grist Labsが米国を拠点とすると述べています。getgrist.comは米国、getgrist.euはEUでドキュメントをホストし、料金ページはEUリージョンを早期アクセスとしています。",
          "利用規約によると、ソフトウェアは更新、エラーレポート、匿名化された利用データのためにGrist Labsのサーバーと通信することがあります。ヘルプセンターにテレメトリーのページがあるので、導入前にお読みください。",
          "新しいAIアシスタントなど、Community版にない機能がいくつかあります。選ぶ前にREADMEの機能一覧を比較してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Gristと代替ツールの比較",
        "content": [
          "次のデータベース系ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Grist",
            "選ぶ場面": "Python数式を使えるリレーショナル表計算がほしい",
            "料金": "無料プランあり。有料はユーザー単位"
          },
          {
            "ツール": "[Baserow](/ja/power-local-llm/baserow-review)",
            "選ぶ場面": "AIフィールドでローカルのOllamaを使えるノーコードデータベースがほしい",
            "料金": "フリーミアム"
          },
          {
            "ツール": "[LibreDB Studio](/ja/power-local-llm/libredb-studio-review)",
            "選ぶ場面": "ローカルのOllamaを使えるAIエージェント付きSQLエディタがほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Gristはオープンソースですか？",
            "a": "Community版（grist-core）、grist-desktop、grist-staticはApache-2.0です。ホスト版サービスとフルエディションには、grist-coreにない機能が含まれます。"
          },
          {
            "q": "フルエディションを無料で使えますか？",
            "a": "Gristによると、売上と資金調達を合わせた年間総収入が100万米ドル未満の個人や組織は、セルフホスト用の無料アクティベーションキーを申請できます。"
          },
          {
            "q": "アシスタントでローカルモデルを使えますか？",
            "a": "カスタムエンドポイントは旧式の数式アシスタントについて記載があります。OpenAI互換のURLなら設定できますが、ローカルエンジンの記載はなく、PromptQuorumも検証していません。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "デスクトップアプリは、ローカルに保存した表計算を開いて編集できる自己完結型のアプリと説明されています。ホスト版サービスとAIアシスタントには接続が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Gristは、自分で運用できるリレーショナル表計算を、Python数式と持ち運びやすいSQLiteファイルで使いたく、新しいAIアシスタントがクラウド型であることを受け入れられる人に向いています。",
          "留意点は、Community版にフルエディションの機能が一部ないこと、AIが標準でOpenAIにデータを送ること、確認したドキュメントにローカルのモデルエンジンの記載がないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/gristlabs/grist-core) — READMEとライセンス。",
          "[Releases](https://github.com/gristlabs/grist-core/releases) — バージョン1.7.23。",
          "[デスクトップのリリース](https://github.com/gristlabs/grist-desktop/releases) — バージョン0.3.18のインストーラー。",
          "[AIアシスタントのドキュメント](https://support.getgrist.com/assistant/) — データの扱いとクレジット。",
          "[旧式の数式アシスタント](https://support.getgrist.com/ai-assistant-legacy/) — セルフホストでの設定。",
          "[料金](https://www.getgrist.com/pricing/) — プランとエディション。",
          "[プライバシーポリシー](https://www.getgrist.com/privacy/) — ホスティングリージョン。",
          "[利用規約](https://www.getgrist.com/terms/) — 会社の住所と準拠法。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AFFiNEレビュー](/ja/power-local-llm/affine-review) — データベースも扱うもう1つのオープンソースのワークスペース。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/grist-review-hero-zh.webp",
    "title": "Grist 评测：开源关系型电子表格",
    "seoTitle": "Grist 评测：可自托管的开源 Airtable 替代品",
    "intro": "Grist 是一款开源的关系型电子表格，把数据库式的类型化列与电子表格公式结合在一起。可以使用托管版、自托管社区版，或安装桌面应用。本文涵盖版本、下载、AI 助手、隐私和同类工具。",
    "metaDescription": "Grist 是开源关系型电子表格，支持 Python 公式和自托管，AI 助手会把数据发送给 OpenAI。本文介绍版本、价格、AI 设置和替代方案。",
    "twitterDescription": "Grist 评测：开源关系型电子表格，可自托管，AI 助手通过 OpenAI 运行。来源已核对，未做实际测试。",
    "audience": "想自己托管类似 Airtable 的表格数据库，并接受 AI 助手默认在云端运行的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "grist review",
    "targetKeywords": [
      "grist 评测",
      "grist 自托管",
      "grist ai 助手",
      "airtable 开源替代",
      "开源 电子表格 数据库"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Grist 是开源的关系型电子表格：列像数据库一样有类型，公式用 Python 编写，每个文档是一个 SQLite 文件。** 它可以作为托管服务、自托管服务器或桌面应用使用。AI 助手默认在云端运行。本文基于代码仓库、文档和政策，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Grist 会在本地运行 AI 模型吗？",
        "answer": "默认不会。托管版助手会把你的提问、表结构和数据发送给 OpenAI。自托管用户可以为旧版公式助手设置其他端点，但文档没有提到本地引擎。",
        "bullets": [
          "社区版、桌面应用和静态版本采用 Apache-2.0。",
          "有免费的托管方案；社区版免费。",
          "可托管使用、用 Docker 部署或作为桌面应用。"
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
        "label": "获取 Grist",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-grist"
      },
      {
        "label": "AI 与端点",
        "anchor": "ai-assistant"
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
            "text": "Grist 是一款列的行为像数据库列的电子表格。"
          },
          {
            "type": "plain-terms",
            "text": "你得到电子表格式公式、关联表和仪表板，数据保存在便于迁移的 SQLite 文件中。"
          }
        ],
        "items": [
          "公式用 Python 编写，许多 Excel 函数也可使用。",
          "组件、表单、访问规则、REST API 和 Webhook 都属于开源核心。",
          "新版 AI 助手需要托管服务或完整版；社区版带有旧版公式助手。",
          "年收入低于 100 万美元的个人和组织，可通过激活密钥免费使用完整版。",
          "自托管只需一条 Docker 命令。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Grist",
        "content": [
          "**打开托管版应用，从 GitHub Releases 安装桌面应用，或用 Docker 自托管社区版。** 桌面应用提供 macOS、Windows 和 Linux 安装包。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[getgrist.com](https://www.getgrist.com)"
          },
          {
            "项目": "托管版应用",
            "链接": "[docs.getgrist.com](https://docs.getgrist.com)"
          },
          {
            "项目": "桌面应用",
            "链接": "[Grist Desktop 发布页](https://github.com/gristlabs/grist-desktop/releases)"
          },
          {
            "项目": "自托管",
            "链接": "[自管理 Grist 指南](https://support.getgrist.com/self-managed/)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 grist-core](https://github.com/gristlabs/grist-core)"
          },
          {
            "项目": "方案与价格",
            "链接": "[价格页面](https://www.getgrist.com/pricing/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://www.getgrist.com/privacy/)"
          }
        ],
        "note": "Docker：`docker run -p 8484:8484 -it gristlabs/grist`，然后打开 localhost:8484。首次运行的快速设置会要求输入启动日志中显示的引导密钥。桌面应用用于查看和编辑保存在你自己电脑上的表格。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Grist"
        ],
        "rows": [
          {
            "项目": "版本",
            "Grist": "1.7.23（grist-core，2026 年 11 月 28 日发布）；桌面应用 0.3.18"
          },
          {
            "项目": "最近更新",
            "Grist": "2026 年 12 月 17 日"
          },
          {
            "项目": "许可证",
            "Grist": "Apache-2.0（社区版、桌面、静态版）；完整版增加更多功能"
          },
          {
            "项目": "平台",
            "Grist": "托管 Web 应用、Docker、适用于 macOS、Windows 和 Linux 的桌面应用"
          },
          {
            "项目": "AI",
            "Grist": "通过 OpenAI 的助手（托管版、完整版）；社区版为端点可配置的旧版公式助手"
          },
          {
            "项目": "价格",
            "Grist": "有免费托管方案；Pro 每用户每月 10 美元起，Business 30 美元起；社区版免费"
          },
          {
            "项目": "公司",
            "Grist": "Grist Labs, Inc.，美国纽约"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-grist",
        "title": "Grist 能做什么",
        "content": [
          "**Grist 把电子表格的灵活性与数据库的结构结合在一起。** README 说明，列有名称并只存放一种数据，公式会填充整列，并在被引用的单元格变化时自动更新。",
          "公式是 Python，可用标准库，也提供许多 Excel 函数。文档是 SQLite 文件，因此其他能读取 SQLite 的工具也能读出其中的数字和文本。",
          "一个页面可以联动表格、卡片、图表和日历等组件。表单直接写入表格，访问规则可限制行、列和表，API 与 Webhook 可连接其他工具。",
          "社区版（grist-core）、grist-desktop 和 grist-static 采用 Apache-2.0。Grist Labs 还销售完整版，附带审计日志流式传输和高级管理控制等功能。"
        ]
      },
      "details": {
        "id": "ai-assistant",
        "title": "AI：默认使用 OpenAI，自托管可换其他端点",
        "content": [
          "**Grist 的 AI 默认在云端运行。** 在托管服务上，助手可以回答有关数据的问题，并能创建或修改记录、表、页面和大多数组件。它不能创建或修改图表、表单、访问规则和页面布局。",
          "自托管社区版的用户得到只写公式的旧版公式助手，端点通过环境变量设置。README 称它可通过 OpenRouter 或任何 OpenAI 兼容端点使用 OpenAI、Llama 等许多模型。文档未提及 Ollama 等本地引擎，PromptQuorum 也没有测试过。"
        ],
        "columns": [
          "设置",
          "文档说明"
        ],
        "rows": [
          {
            "设置": "托管版助手",
            "文档说明": "把提问、表结构和数据发送给 OpenAI；文档给出的模型名为 gpt-5.6-luna"
          },
          {
            "设置": "额度",
            "文档说明": "Pro 每月含 100，Business 含 2,000；额外套餐：每团队每月 10 美元 500 次或 29 美元 2,000 次"
          },
          {
            "设置": "新版助手（自托管）",
            "文档说明": "需要启用完整版"
          },
          {
            "设置": "旧版公式助手",
            "文档说明": "社区版；只写公式"
          },
          {
            "设置": "端点设置",
            "文档说明": "`ASSISTANT_CHAT_COMPLETION_ENDPOINT`、`ASSISTANT_API_KEY`、`ASSISTANT_MODEL`"
          },
          {
            "设置": "其他模型",
            "文档说明": "OpenRouter 或任何 OpenAI 兼容端点；文档提到可自托管的模型"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**自托管的文档留在你的服务器上，但 AI 请求会发往你配置的服务商，托管服务则发往 OpenAI。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "托管版助手会把你的提问、表结构和数据发送给 OpenAI。文档称 Grist 和 OpenAI 都不会用文档内容或提示词训练 AI 模型，有问题被反馈时，部分 Grist Labs 员工可能会查看请求日志。",
          "在自托管环境中使用旧版助手时，提问和表结构（部分或全部）会按管理员选定服务商的条款发送给该服务商。",
          "隐私政策称 Grist Labs 总部位于美国。getgrist.com 在美国托管文档，getgrist.eu 在欧盟托管，价格页面把欧盟区域列为抢先体验。",
          "条款称软件可能为更新、错误报告和匿名使用数据联系 Grist Labs 的服务器。帮助中心有遥测页面，部署前请先阅读。",
          "包括新版 AI 助手在内，若干功能不在社区版中。选择前请对照 README 的功能列表。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Grist 与同类工具对比",
        "content": [
          "下列数据库和数据工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Grist",
            "适合场景": "想要带 Python 公式的关系型电子表格",
            "价格": "有免费方案；付费按用户计"
          },
          {
            "工具": "[Baserow](/zh/power-local-llm/baserow-review)",
            "适合场景": "想要 AI 字段可使用本地 Ollama 的无代码数据库",
            "价格": "免费增值"
          },
          {
            "工具": "[LibreDB Studio](/zh/power-local-llm/libredb-studio-review)",
            "适合场景": "想要 AI 智能体可使用本地 Ollama 的 SQL 编辑器",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Grist 是开源的吗？",
            "a": "社区版（grist-core）、grist-desktop 和 grist-static 采用 Apache-2.0。托管服务和完整版包含 grist-core 中没有的功能。"
          },
          {
            "q": "能免费获得完整版吗？",
            "a": "Grist 表示，营收与融资合计的年总收入低于 100 万美元的个人和组织，可申请用于自托管的免费激活密钥。"
          },
          {
            "q": "助手能用本地模型吗？",
            "a": "文档介绍了旧版公式助手的自定义端点。可以设置任何 OpenAI 兼容的 URL，但文档未提及本地引擎，PromptQuorum 也没有测试过。"
          },
          {
            "q": "能离线使用吗？",
            "a": "桌面应用被描述为用于查看和编辑本地表格的独立应用。托管服务和 AI 助手需要联网。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Grist 适合想自己托管关系型电子表格、使用 Python 公式和便于迁移的 SQLite 文件，并接受新版 AI 助手在云端运行的用户。",
          "需要注意：社区版缺少完整版的部分功能，AI 默认把数据发送给 OpenAI，且已阅读的文档没有提到本地模型引擎。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/gristlabs/grist-core) — README 与许可证。",
          "[Releases](https://github.com/gristlabs/grist-core/releases) — 1.7.23 版本。",
          "[桌面版发布页](https://github.com/gristlabs/grist-desktop/releases) — 0.3.18 版本安装包。",
          "[AI 助手文档](https://support.getgrist.com/assistant/) — 数据使用与额度。",
          "[旧版公式助手](https://support.getgrist.com/ai-assistant-legacy/) — 自托管设置。",
          "[价格](https://www.getgrist.com/pricing/) — 方案与版本。",
          "[隐私政策](https://www.getgrist.com/privacy/) — 托管区域。",
          "[条款](https://www.getgrist.com/terms/) — 公司地址与适用法律。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AFFiNE 评测](/zh/power-local-llm/affine-review) — 另一款带数据库的开源工作区。",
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
    "heroImage": "/images/grist-review-hero-pt.webp",
    "title": "Grist: planilha relacional de código aberto",
    "seoTitle": "Grist: alternativa aberta ao Airtable que você hospeda",
    "intro": "O Grist é uma planilha relacional de código aberto que une colunas tipadas de banco de dados a fórmulas de planilha. Dá para usá-lo hospedado, rodar a edição Community por conta própria ou instalar um app de desktop. Esta análise cobre edições, downloads, o assistente de IA, privacidade e alternativas.",
    "metaDescription": "O Grist é uma planilha relacional de código aberto com fórmulas Python, hospedagem própria e assistente de IA via OpenAI. Edições, preços e IA.",
    "twitterDescription": "Grist: planilha relacional de código aberto, hospedável por conta própria, assistente de IA via OpenAI. Fontes verificadas, sem teste prático.",
    "audience": "Pessoas que querem um banco de dados em formato de planilha, no estilo Airtable, hospedado por elas mesmas, e que aceitam que o assistente de IA roda na nuvem por padrão.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "grist review",
    "targetKeywords": [
      "grist análise",
      "grist hospedagem própria",
      "grist assistente ia",
      "alternativa airtable código aberto",
      "planilha banco de dados código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Grist é uma planilha relacional de código aberto: as colunas têm tipo como em um banco de dados, as fórmulas são em Python e cada documento é um arquivo SQLite.** Funciona como serviço hospedado, servidor próprio ou app de desktop. O assistente de IA roda na nuvem por padrão. Esta análise se baseia no repositório, na documentação e nas políticas, não em um teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Grist executa modelos de IA localmente?",
        "answer": "Não por padrão. O assistente hospedado envia sua pergunta, o esquema e os dados à OpenAI. Quem hospeda por conta própria pode definir outro endpoint para o assistente de fórmulas antigo, mas a documentação não cita nenhum motor local.",
        "bullets": [
          "A edição Community, o app de desktop e a versão estática são Apache-2.0.",
          "Existe um plano hospedado gratuito; a edição Community não custa nada.",
          "Pode ser usado hospedado, com Docker ou como app de desktop."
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
        "label": "Obter o Grist",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-grist"
      },
      {
        "label": "IA e endpoints",
        "anchor": "ai-assistant"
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
            "text": "O Grist é uma planilha cujas colunas se comportam como colunas de banco de dados."
          },
          {
            "type": "plain-terms",
            "text": "Você tem fórmulas de planilha, tabelas vinculadas e painéis, e os dados ficam em um arquivo SQLite portátil."
          }
        ],
        "items": [
          "As fórmulas são escritas em Python, e muitas funções do Excel também funcionam.",
          "Widgets, formulários, regras de acesso, uma API REST e webhooks fazem parte do núcleo de código aberto.",
          "O novo assistente de IA exige o serviço hospedado ou a edição completa; a edição Community tem o assistente de fórmulas antigo.",
          "A edição completa é gratuita para pessoas e organizações com menos de US$ 1 milhão de receita anual, por meio de uma chave de ativação.",
          "A hospedagem própria funciona com um único comando Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Grist",
        "content": [
          "**Abra o app hospedado, instale o app de desktop pelo GitHub Releases ou hospede a edição Community com Docker.** O app de desktop tem instaladores para macOS, Windows e Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[getgrist.com](https://www.getgrist.com)"
          },
          {
            "Item": "App hospedado",
            "Link": "[docs.getgrist.com](https://docs.getgrist.com)"
          },
          {
            "Item": "App de desktop",
            "Link": "[Versões do Grist Desktop](https://github.com/gristlabs/grist-desktop/releases)"
          },
          {
            "Item": "Hospedagem própria",
            "Link": "[Guia do Grist autogerenciado](https://support.getgrist.com/self-managed/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[grist-core no GitHub](https://github.com/gristlabs/grist-core)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[Página de preços](https://www.getgrist.com/pricing/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://www.getgrist.com/privacy/)"
          }
        ],
        "note": "Docker: `docker run -p 8484:8484 -it gristlabs/grist` e abra localhost:8484. A configuração rápida da primeira execução pede uma chave de inicialização exibida no log de partida. O app de desktop abre e edita planilhas guardadas no seu próprio computador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Grist"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Grist": "1.7.23 (grist-core, lançada em 28 de novembro de 2026); app de desktop 0.3.18"
          },
          {
            "Atributo": "Última atualização",
            "Grist": "17 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Grist": "Apache-2.0 (edição Community, desktop, estática); a edição completa acrescenta recursos"
          },
          {
            "Atributo": "Plataforma",
            "Grist": "App web hospedado, Docker, app de desktop para macOS, Windows e Linux"
          },
          {
            "Atributo": "IA",
            "Grist": "Assistente via OpenAI (hospedado, edição completa); assistente de fórmulas antigo com endpoint configurável (Community)"
          },
          {
            "Atributo": "Preço",
            "Grist": "Plano hospedado gratuito; Pro a partir de US$ 10 e Business a partir de US$ 30 por usuário ao mês; Community grátis"
          },
          {
            "Atributo": "Empresa",
            "Grist": "Grist Labs, Inc., Nova York, Estados Unidos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-grist",
        "title": "O que o Grist faz",
        "content": [
          "**O Grist combina a flexibilidade de uma planilha com a estrutura de um banco de dados.** Segundo o README, as colunas têm nome e guardam um único tipo de dado, enquanto as fórmulas preenchem colunas inteiras e se atualizam quando as células referenciadas mudam.",
          "As fórmulas são em Python com a biblioteca padrão, e há muitas funções do Excel. Um documento é um arquivo SQLite, então outras ferramentas que leem SQLite conseguem ler seus números e textos.",
          "Uma página pode vincular widgets como tabelas, cartões, gráficos e um calendário. Formulários alimentam as tabelas diretamente, regras de acesso limitam linhas, colunas e tabelas, e uma API e webhooks conectam outras ferramentas.",
          "A edição Community (grist-core), o grist-desktop e o grist-static são Apache-2.0. A Grist Labs também vende uma edição completa com extras como streaming do log de auditoria e controles de administração avançados."
        ]
      },
      "details": {
        "id": "ai-assistant",
        "title": "IA: OpenAI por padrão, outros endpoints para quem hospeda",
        "content": [
          "**A IA do Grist roda na nuvem por padrão.** No serviço hospedado, o assistente responde a perguntas sobre seus dados e pode criar ou alterar registros, tabelas, páginas e a maioria dos widgets. Ele não consegue criar nem alterar gráficos, formulários, regras de acesso ou o layout da página.",
          "Quem hospeda a edição Community por conta própria recebe o assistente de fórmulas antigo, que só escreve fórmulas. Variáveis de ambiente definem o endpoint. Segundo o README, ele funciona com OpenAI, Llama e muitos outros modelos via OpenRouter ou qualquer endpoint compatível com a OpenAI. Nenhum motor local como o Ollama é citado, e a PromptQuorum não testou nenhum."
        ],
        "columns": [
          "Configuração",
          "Segundo a documentação"
        ],
        "rows": [
          {
            "Configuração": "Assistente hospedado",
            "Segundo a documentação": "Envia pergunta, esquema e dados à OpenAI; a documentação cita o modelo gpt-5.6-luna"
          },
          {
            "Configuração": "Créditos",
            "Segundo a documentação": "O Pro inclui 100 por mês, o Business 2.000; pacotes extras: 500 por US$ 10 ou 2.000 por US$ 29 ao mês por equipe"
          },
          {
            "Configuração": "Novo assistente, hospedagem própria",
            "Segundo a documentação": "Exige a edição completa ativada"
          },
          {
            "Configuração": "Assistente de fórmulas antigo",
            "Segundo a documentação": "Edição Community; só escreve fórmulas"
          },
          {
            "Configuração": "Configurações do endpoint",
            "Segundo a documentação": "`ASSISTANT_CHAT_COMPLETION_ENDPOINT`, `ASSISTANT_API_KEY`, `ASSISTANT_MODEL`"
          },
          {
            "Configuração": "Outros modelos",
            "Segundo a documentação": "OpenRouter ou qualquer endpoint compatível com a OpenAI; a documentação menciona modelos que podem ser hospedados por conta própria"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Documentos em hospedagem própria ficam no seu servidor, mas as solicitações de IA vão ao provedor configurado ou, no serviço hospedado, à OpenAI.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "O assistente hospedado envia sua pergunta, o esquema e seus dados à OpenAI. A documentação diz que nem a Grist nem a OpenAI usam o conteúdo dos documentos ou os prompts para treinar modelos de IA, e que alguns funcionários da Grist Labs podem ler o log de uma solicitação quando um problema é relatado.",
          "Com o assistente antigo em uma instalação própria, a pergunta e o esquema, em parte ou por inteiro, vão ao provedor escolhido pelo administrador, sob os termos desse provedor.",
          "A política de privacidade diz que a Grist Labs fica nos Estados Unidos. O getgrist.com hospeda documentos nos EUA, o getgrist.eu na UE, e a página de preços lista a região da UE como acesso antecipado.",
          "Os termos dizem que o software pode contatar servidores da Grist Labs para atualizações, relatórios de erros e dados de uso anonimizados. A central de ajuda tem uma página de telemetria; leia-a antes de implantar.",
          "Vários recursos, incluindo o novo assistente de IA, não estão na edição Community. Compare a lista de recursos do README antes de escolher."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Grist e alternativas",
        "content": [
          "Estas ferramentas de bancos de dados e dados também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Grist",
            "Escolha se": "Você quer uma planilha relacional com fórmulas Python",
            "Preço": "Plano gratuito; pago por usuário"
          },
          {
            "Ferramenta": "[Baserow](/pt/power-local-llm/baserow-review)",
            "Escolha se": "Você quer um banco de dados sem código cujo campo de IA possa usar Ollama local",
            "Preço": "Freemium"
          },
          {
            "Ferramenta": "[LibreDB Studio](/pt/power-local-llm/libredb-studio-review)",
            "Escolha se": "Você quer um editor SQL com agente de IA que possa usar Ollama local",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Grist é de código aberto?",
            "a": "A edição Community (grist-core), o grist-desktop e o grist-static são Apache-2.0. O serviço hospedado e a edição completa incluem recursos que não estão no grist-core."
          },
          {
            "q": "Posso obter a edição completa de graça?",
            "a": "A Grist diz que pessoas e organizações com menos de US$ 1 milhão de receita anual total, entre vendas e financiamento, podem pedir uma chave de ativação gratuita para hospedagem própria."
          },
          {
            "q": "Posso usar um modelo local com o assistente?",
            "a": "Endpoints personalizados estão documentados para o assistente de fórmulas antigo. Qualquer URL compatível com a OpenAI pode ser definida, mas motores locais não são citados e a PromptQuorum não testou nenhum."
          },
          {
            "q": "Funciona offline?",
            "a": "O app de desktop é descrito como um app independente para abrir e editar planilhas guardadas localmente. O serviço hospedado e o assistente de IA precisam de conexão."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Grist serve para quem quer uma planilha relacional que possa hospedar por conta própria, com fórmulas Python e um arquivo SQLite portátil, e aceita que o novo assistente de IA roda na nuvem.",
          "As ressalvas: a edição Community não tem alguns recursos da edição completa, a IA envia dados à OpenAI por padrão e a documentação lida não cita nenhum motor de modelos locais."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/gristlabs/grist-core) — README e licença.",
          "[Releases](https://github.com/gristlabs/grist-core/releases) — versão 1.7.23.",
          "[Versões de desktop](https://github.com/gristlabs/grist-desktop/releases) — instaladores da versão 0.3.18.",
          "[Documentação do assistente de IA](https://support.getgrist.com/assistant/) — uso de dados e créditos.",
          "[Assistente de fórmulas antigo](https://support.getgrist.com/ai-assistant-legacy/) — configuração na hospedagem própria.",
          "[Preços](https://www.getgrist.com/pricing/) — planos e edições.",
          "[Política de privacidade](https://www.getgrist.com/privacy/) — regiões de hospedagem.",
          "[Termos](https://www.getgrist.com/terms/) — endereço da empresa e lei aplicável."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[AFFiNE: análise](/pt/power-local-llm/affine-review) — outro espaço de trabalho de código aberto com bancos de dados.",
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
    "heroImage": "/images/grist-review-hero-ar.webp",
    "title": "مراجعة Grist: جدول بيانات علائقي مفتوح المصدر",
    "seoTitle": "مراجعة Grist: بديل Airtable مفتوح المصدر قابل للاستضافة الذاتية",
    "intro": "Grist جدول بيانات علائقي مفتوح المصدر يجمع بين أعمدة محددة النوع كما في قواعد البيانات وصيغ جداول البيانات. يمكن استخدامه مستضافًا، أو استضافة إصدار Community ذاتيًا، أو تثبيت تطبيق سطح المكتب. تتناول المراجعة الإصدارات والتنزيلات ومساعد الذكاء الاصطناعي والخصوصية والبدائل.",
    "metaDescription": "Grist جدول بيانات علائقي مفتوح المصدر بصيغ Python واستضافة ذاتية ومساعد ذكاء اصطناعي يرسل البيانات إلى OpenAI. الإصدارات والأسعار وإعداد الذكاء الاصطناعي.",
    "twitterDescription": "مراجعة Grist: جدول بيانات علائقي مفتوح المصدر وقابل للاستضافة الذاتية، ومساعده الذكي يعمل عبر OpenAI. المصادر مراجَعة دون اختبار عملي.",
    "audience": "من يريد قاعدة بيانات بشكل جدول على طراز Airtable يستضيفها بنفسه، ويقبل أن مساعد الذكاء الاصطناعي يعمل افتراضيًا في السحابة.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "grist review",
    "targetKeywords": [
      "مراجعة grist",
      "grist استضافة ذاتية",
      "مساعد grist الذكي",
      "بديل airtable مفتوح المصدر",
      "جدول بيانات قاعدة بيانات مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Grist جدول بيانات علائقي مفتوح المصدر: الأعمدة محددة النوع كما في قواعد البيانات، والصيغ بلغة Python، وكل مستند ملف SQLite.** يعمل كخدمة مستضافة أو خادم مستضاف ذاتيًا أو تطبيق سطح مكتب. ومساعده الذكي يعمل افتراضيًا في السحابة. تعتمد المراجعة على المستودع والوثائق والسياسات، لا على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Grist نماذج الذكاء الاصطناعي محليًا؟",
        "answer": "ليس افتراضيًا. يرسل المساعد المستضاف سؤالك ومخطط البيانات والبيانات إلى OpenAI. يمكن لمن يستضيف ذاتيًا ضبط نقطة نهاية أخرى لمساعد الصيغ القديم، لكن الوثائق لا تذكر محركًا محليًا.",
        "bullets": [
          "إصدار Community وتطبيق سطح المكتب والنسخة الثابتة بترخيص Apache-2.0.",
          "توجد خطة مستضافة مجانية، وإصدار Community مجاني.",
          "يمكن استخدامه مستضافًا أو عبر Docker أو كتطبيق سطح مكتب."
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
        "label": "الحصول على Grist",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-grist"
      },
      {
        "label": "الذكاء الاصطناعي ونقاط النهاية",
        "anchor": "ai-assistant"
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
            "text": "Grist جدول بيانات تتصرف أعمدته كأعمدة قاعدة بيانات."
          },
          {
            "type": "plain-terms",
            "text": "تحصل على صيغ جداول بيانات وجداول مترابطة ولوحات معلومات، وتُحفظ بياناتك في ملف SQLite سهل النقل."
          }
        ],
        "items": [
          "تُكتب الصيغ بلغة Python، وتعمل أيضًا دوال Excel كثيرة.",
          "المكونات والنماذج وقواعد الوصول وواجهة REST وخطافات الويب ضمن النواة المفتوحة المصدر.",
          "المساعد الذكي الأحدث يحتاج إلى الخدمة المستضافة أو الإصدار الكامل، أما إصدار Community ففيه مساعد الصيغ القديم.",
          "الإصدار الكامل مجاني للأفراد والمؤسسات التي يقل دخلها السنوي عن مليون دولار أمريكي عبر مفتاح تفعيل.",
          "الاستضافة الذاتية تعمل بأمر Docker واحد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Grist",
        "content": [
          "**افتح التطبيق المستضاف، أو ثبّت تطبيق سطح المكتب من GitHub Releases، أو استضف إصدار Community ذاتيًا عبر Docker.** يتوفر لتطبيق سطح المكتب مثبّتات لأنظمة macOS وWindows وLinux."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[getgrist.com](https://www.getgrist.com)"
          },
          {
            "البند": "التطبيق المستضاف",
            "الرابط": "[docs.getgrist.com](https://docs.getgrist.com)"
          },
          {
            "البند": "تطبيق سطح المكتب",
            "الرابط": "[إصدارات Grist Desktop](https://github.com/gristlabs/grist-desktop/releases)"
          },
          {
            "البند": "الاستضافة الذاتية",
            "الرابط": "[دليل Grist المُدار ذاتيًا](https://support.getgrist.com/self-managed/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[grist-core على GitHub](https://github.com/gristlabs/grist-core)"
          },
          {
            "البند": "الخطط والأسعار",
            "الرابط": "[صفحة الأسعار](https://www.getgrist.com/pricing/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://www.getgrist.com/privacy/)"
          }
        ],
        "note": "Docker: `docker run -p 8484:8484 -it gristlabs/grist` ثم افتح localhost:8484. يطلب الإعداد السريع عند أول تشغيل مفتاح إقلاع يظهر في سجل البدء. يعرض تطبيق سطح المكتب جداول محفوظة على حاسوبك ويحررها."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Grist"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Grist": "1.7.23 (grist-core، صدر في 28 نوفمبر 2026)؛ تطبيق سطح المكتب 0.3.18"
          },
          {
            "البند": "آخر تحديث",
            "Grist": "17 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Grist": "Apache-2.0 (إصدار Community وسطح المكتب والنسخة الثابتة)؛ الإصدار الكامل يضيف ميزات"
          },
          {
            "البند": "المنصات",
            "Grist": "تطبيق ويب مستضاف وDocker وتطبيق سطح مكتب لأنظمة macOS وWindows وLinux"
          },
          {
            "البند": "الذكاء الاصطناعي",
            "Grist": "مساعد عبر OpenAI (مستضاف، الإصدار الكامل)؛ مساعد صيغ قديم بنقطة نهاية قابلة للضبط (Community)"
          },
          {
            "البند": "السعر",
            "Grist": "خطة مستضافة مجانية؛ Pro من 10 دولارات وBusiness من 30 دولارًا لكل مستخدم شهريًا؛ Community مجاني"
          },
          {
            "البند": "الشركة",
            "Grist": "Grist Labs, Inc.، نيويورك، الولايات المتحدة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-grist",
        "title": "ماذا يفعل Grist",
        "content": [
          "**يجمع Grist بين مرونة جدول البيانات وبنية قاعدة البيانات.** يقول ملف README إن للأعمدة أسماءً وتحمل نوعًا واحدًا من البيانات، بينما تملأ الصيغ أعمدة كاملة وتتحدث تلقائيًا عند تغيّر الخلايا التي تشير إليها.",
          "الصيغ بلغة Python مع مكتبتها القياسية، وتتوفر دوال Excel كثيرة. المستند ملف SQLite، لذا تستطيع أدوات أخرى تقرأ SQLite قراءة أرقامه ونصوصه.",
          "يمكن للصفحة ربط مكونات مثل الجداول والبطاقات والمخططات والتقويم. تغذي النماذج الجداول مباشرة، وتحدّ قواعد الوصول من الصفوف والأعمدة والجداول، وتربط واجهة API وخطافات الويب أدوات أخرى.",
          "إصدار Community (grist-core) وgrist-desktop وgrist-static بترخيص Apache-2.0. وتبيع Grist Labs أيضًا إصدارًا كاملًا بإضافات مثل بث سجل التدقيق وضوابط الإدارة المتقدمة."
        ]
      },
      "details": {
        "id": "ai-assistant",
        "title": "الذكاء الاصطناعي: OpenAI افتراضيًا ونقاط نهاية أخرى لمن يستضيف ذاتيًا",
        "content": [
          "**الذكاء الاصطناعي في Grist سحابي افتراضيًا.** في الخدمة المستضافة يجيب المساعد عن أسئلة حول بياناتك ويمكنه إنشاء السجلات والجداول والصفحات ومعظم المكونات أو تعديلها. لا يستطيع إنشاء المخططات والنماذج وقواعد الوصول وتخطيط الصفحة أو تعديلها.",
          "من يستضيف إصدار Community ذاتيًا يحصل على مساعد الصيغ القديم الذي يكتب الصيغ فقط، وتحدد متغيرات البيئة نقطة نهايته. يقول README إنه يعمل مع OpenAI وLlama ونماذج كثيرة أخرى عبر OpenRouter أو أي نقطة نهاية متوافقة مع OpenAI. لا يُذكر محرك محلي مثل Ollama، ولم تختبر PromptQuorum أيًّا منها."
        ],
        "columns": [
          "الإعداد",
          "ما تقوله الوثائق"
        ],
        "rows": [
          {
            "الإعداد": "المساعد المستضاف",
            "ما تقوله الوثائق": "يرسل السؤال والمخطط والبيانات إلى OpenAI؛ وتذكر الوثائق النموذج gpt-5.6-luna"
          },
          {
            "الإعداد": "الأرصدة",
            "ما تقوله الوثائق": "تتضمن Pro مئة شهريًا وBusiness ألفين؛ حزم إضافية: 500 مقابل 10 دولارات أو 2000 مقابل 29 دولارًا شهريًا لكل فريق"
          },
          {
            "الإعداد": "المساعد الأحدث، استضافة ذاتية",
            "ما تقوله الوثائق": "يحتاج إلى تفعيل الإصدار الكامل"
          },
          {
            "الإعداد": "مساعد الصيغ القديم",
            "ما تقوله الوثائق": "إصدار Community؛ يكتب الصيغ فقط"
          },
          {
            "الإعداد": "إعدادات نقطة النهاية",
            "ما تقوله الوثائق": "`ASSISTANT_CHAT_COMPLETION_ENDPOINT` و`ASSISTANT_API_KEY` و`ASSISTANT_MODEL`"
          },
          {
            "الإعداد": "نماذج أخرى",
            "ما تقوله الوثائق": "OpenRouter أو أي نقطة نهاية متوافقة مع OpenAI؛ وتذكر الوثائق نماذج يمكن استضافتها ذاتيًا"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تبقى المستندات المستضافة ذاتيًا على خادمك، لكن طلبات الذكاء الاصطناعي تذهب إلى المزوّد الذي تضبطه، أو إلى OpenAI في الخدمة المستضافة.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يرسل المساعد المستضاف سؤالك والمخطط وبياناتك إلى OpenAI. تقول الوثائق إن Grist وOpenAI لا تستخدمان محتوى المستندات أو الأوامر لتدريب نماذج الذكاء الاصطناعي، وإن بعض موظفي Grist Labs قد يطّلعون على سجل الطلب عند الإبلاغ عن مشكلة.",
          "عند استخدام المساعد القديم في تثبيت مستضاف ذاتيًا يذهب السؤال والمخطط، كليًا أو جزئيًا، إلى المزوّد الذي اختاره المسؤول، وفق شروط ذلك المزوّد.",
          "تقول سياسة الخصوصية إن مقر Grist Labs في الولايات المتحدة. يستضيف getgrist.com المستندات في الولايات المتحدة وgetgrist.eu في الاتحاد الأوروبي، وتصنّف صفحة الأسعار منطقة الاتحاد الأوروبي في مرحلة الوصول المبكر.",
          "تقول الشروط إن البرنامج قد يتصل بخوادم Grist Labs للتحديثات وتقارير الأخطاء وبيانات استخدام مجهولة الهوية. في مركز المساعدة صفحة للقياس عن بُعد، فاقرأها قبل النشر.",
          "عدة ميزات، منها المساعد الذكي الأحدث، غير موجودة في إصدار Community. قارن قائمة ميزات README قبل الاختيار."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Grist مقابل البدائل",
        "content": [
          "هذه الأدوات الخاصة بقواعد البيانات والبيانات موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Grist",
            "اختره إذا": "تريد جدول بيانات علائقيًا بصيغ Python",
            "السعر": "خطة مجانية؛ المدفوع لكل مستخدم"
          },
          {
            "الأداة": "[Baserow](/ar/power-local-llm/baserow-review)",
            "اختره إذا": "تريد قاعدة بيانات بلا برمجة يمكن لحقل الذكاء الاصطناعي فيها استخدام Ollama محلي",
            "السعر": "مجاني جزئيًا"
          },
          {
            "الأداة": "[LibreDB Studio](/ar/power-local-llm/libredb-studio-review)",
            "اختره إذا": "تريد محرر SQL بوكيل ذكاء اصطناعي يمكنه استخدام Ollama محلي",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Grist مفتوح المصدر؟",
            "a": "إصدار Community (grist-core) وgrist-desktop وgrist-static بترخيص Apache-2.0. تتضمن الخدمة المستضافة والإصدار الكامل ميزات غير موجودة في grist-core."
          },
          {
            "q": "هل يمكنني الحصول على الإصدار الكامل مجانًا؟",
            "a": "تقول Grist إن الأفراد والمؤسسات التي يقل إجمالي دخلها السنوي، من إيرادات وتمويل، عن مليون دولار أمريكي يمكنهم طلب مفتاح تفعيل مجاني للاستضافة الذاتية."
          },
          {
            "q": "هل يمكنني استخدام نموذج محلي مع المساعد؟",
            "a": "نقاط النهاية المخصصة موثقة لمساعد الصيغ القديم. يمكن ضبط أي عنوان متوافق مع OpenAI، لكن المحركات المحلية غير مذكورة ولم تختبر PromptQuorum أيًّا منها."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "يوصف تطبيق سطح المكتب بأنه تطبيق مستقل لعرض الجداول المحفوظة محليًا وتحريرها. أما الخدمة المستضافة والمساعد الذكي فيحتاجان إلى اتصال."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Grist من يريد جدول بيانات علائقيًا يستضيفه بنفسه، بصيغ Python وملف SQLite سهل النقل، ويقبل أن المساعد الذكي الأحدث يعمل في السحابة.",
          "التحفظات: إصدار Community تنقصه بعض ميزات الإصدار الكامل، والذكاء الاصطناعي يرسل البيانات إلى OpenAI افتراضيًا، والوثائق المقروءة لا تذكر محرك نماذج محلية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/gristlabs/grist-core) — README والترخيص.",
          "[Releases](https://github.com/gristlabs/grist-core/releases) — الإصدار 1.7.23.",
          "[إصدارات سطح المكتب](https://github.com/gristlabs/grist-desktop/releases) — مثبّتات الإصدار 0.3.18.",
          "[وثائق مساعد الذكاء الاصطناعي](https://support.getgrist.com/assistant/) — استخدام البيانات والأرصدة.",
          "[مساعد الصيغ القديم](https://support.getgrist.com/ai-assistant-legacy/) — الإعداد عند الاستضافة الذاتية.",
          "[الأسعار](https://www.getgrist.com/pricing/) — الخطط والإصدارات.",
          "[سياسة الخصوصية](https://www.getgrist.com/privacy/) — مناطق الاستضافة.",
          "[الشروط](https://www.getgrist.com/terms/) — عنوان الشركة والقانون المطبق."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة AFFiNE](/ar/power-local-llm/affine-review) — مساحة عمل مفتوحة المصدر أخرى تضم قواعد بيانات.",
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
    "heroImage": "/images/grist-review-hero-ko.webp",
    "title": "Grist 리뷰: 오픈소스 관계형 스프레드시트",
    "seoTitle": "Grist 리뷰: 직접 호스팅하는 오픈소스 Airtable 대안",
    "intro": "Grist는 데이터베이스처럼 형식이 정해진 열과 스프레드시트 수식을 결합한 오픈소스 관계형 스프레드시트입니다. 호스팅 서비스로 쓰거나 Community 에디션을 직접 호스팅하거나 데스크톱 앱을 설치할 수 있습니다. 이 리뷰는 에디션, 다운로드, AI 어시스턴트, 개인정보, 대안 도구를 다룹니다.",
    "metaDescription": "Grist는 Python 수식과 셀프 호스팅을 지원하고 AI 어시스턴트가 OpenAI를 사용하는 오픈소스 관계형 스프레드시트입니다. 에디션, 가격, AI 설정을 다룹니다.",
    "twitterDescription": "Grist 리뷰: 직접 호스팅할 수 있는 오픈소스 관계형 스프레드시트, AI 어시스턴트는 OpenAI 경유. 출처를 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "Airtable 같은 스프레드시트형 데이터베이스를 직접 운영하고 싶고, AI 어시스턴트가 기본적으로 클라우드에서 동작한다는 점을 받아들일 수 있는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "grist review",
    "targetKeywords": [
      "grist 리뷰",
      "grist 셀프 호스팅",
      "grist ai 어시스턴트",
      "airtable 오픈소스 대안",
      "오픈소스 스프레드시트 데이터베이스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Grist는 열이 데이터베이스처럼 형식을 가지고, 수식은 Python이며, 문서마다 SQLite 파일 하나인 오픈소스 관계형 스프레드시트입니다.** 호스팅 서비스, 직접 운영하는 서버, 데스크톱 앱으로 쓸 수 있습니다. AI 어시스턴트는 기본적으로 클라우드에서 동작합니다. 이 리뷰는 저장소, 문서, 정책을 바탕으로 하며 직접 테스트한 결과가 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Grist는 AI 모델을 로컬에서 실행합니까?",
        "answer": "기본적으로는 아닙니다. 호스팅 어시스턴트는 질문, 스키마, 데이터를 OpenAI로 보냅니다. 직접 호스팅하는 경우 이전 방식의 수식 어시스턴트에 다른 엔드포인트를 지정할 수 있지만, 문서에는 로컬 엔진이 언급되어 있지 않습니다.",
        "bullets": [
          "Community 에디션, 데스크톱 앱, 정적 빌드는 Apache-2.0입니다.",
          "무료 호스팅 요금제가 있고 Community 에디션은 무료입니다.",
          "호스팅, Docker, 데스크톱 앱으로 사용할 수 있습니다."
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
        "label": "Grist 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-grist"
      },
      {
        "label": "AI와 엔드포인트",
        "anchor": "ai-assistant"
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
            "text": "Grist는 열이 데이터베이스 열처럼 동작하는 스프레드시트입니다."
          },
          {
            "type": "plain-terms",
            "text": "스프레드시트 수식, 연결된 테이블, 대시보드를 쓰고, 데이터는 옮기기 쉬운 SQLite 파일에 담깁니다."
          }
        ],
        "items": [
          "수식은 Python으로 작성하며 많은 Excel 함수도 쓸 수 있습니다.",
          "위젯, 양식, 접근 규칙, REST API, 웹훅은 오픈소스 핵심에 포함됩니다.",
          "새 AI 어시스턴트는 호스팅 서비스나 전체 에디션이 필요하고, Community 에디션에는 이전 방식의 수식 어시스턴트가 있습니다.",
          "연 수입이 100만 달러 미만인 개인과 조직은 활성화 키로 전체 에디션을 무료로 쓸 수 있습니다.",
          "셀프 호스팅은 Docker 명령 하나로 됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Grist 받기",
        "content": [
          "**호스팅 앱을 열거나, GitHub Releases에서 데스크톱 앱을 설치하거나, Docker로 Community 에디션을 직접 호스팅하십시오.** 데스크톱 앱은 macOS, Windows, Linux용 설치 파일이 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[getgrist.com](https://www.getgrist.com)"
          },
          {
            "항목": "호스팅 앱",
            "링크": "[docs.getgrist.com](https://docs.getgrist.com)"
          },
          {
            "항목": "데스크톱 앱",
            "링크": "[Grist Desktop 릴리스](https://github.com/gristlabs/grist-desktop/releases)"
          },
          {
            "항목": "셀프 호스팅",
            "링크": "[자체 운영 Grist 가이드](https://support.getgrist.com/self-managed/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 grist-core](https://github.com/gristlabs/grist-core)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[가격 페이지](https://www.getgrist.com/pricing/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://www.getgrist.com/privacy/)"
          }
        ],
        "note": "Docker: `docker run -p 8484:8484 -it gristlabs/grist`를 실행하고 localhost:8484를 엽니다. 처음 실행할 때의 빠른 설정에서는 시작 로그에 표시되는 부트 키를 입력해야 합니다. 데스크톱 앱은 내 컴퓨터에 저장된 스프레드시트를 열고 편집합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Grist"
        ],
        "rows": [
          {
            "항목": "버전",
            "Grist": "1.7.23(grist-core, 2026년 11월 28일 릴리스), 데스크톱 앱 0.3.18"
          },
          {
            "항목": "최근 업데이트",
            "Grist": "2026년 12월 17일"
          },
          {
            "항목": "라이선스",
            "Grist": "Apache-2.0(Community 에디션, 데스크톱, 정적 버전), 전체 에디션은 기능 추가"
          },
          {
            "항목": "플랫폼",
            "Grist": "호스팅 웹 앱, Docker, macOS·Windows·Linux용 데스크톱 앱"
          },
          {
            "항목": "AI",
            "Grist": "OpenAI 경유 어시스턴트(호스팅, 전체 에디션), Community는 엔드포인트를 설정할 수 있는 이전 방식의 수식 어시스턴트"
          },
          {
            "항목": "가격",
            "Grist": "무료 호스팅 요금제 있음, Pro는 사용자당 월 10달러부터, Business는 30달러부터, Community는 무료"
          },
          {
            "항목": "회사",
            "Grist": "Grist Labs, Inc.(미국 뉴욕)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-grist",
        "title": "Grist가 하는 일",
        "content": [
          "**Grist는 스프레드시트의 유연함과 데이터베이스의 구조를 결합합니다.** README에 따르면 열에는 이름이 있고 한 가지 종류의 데이터만 담으며, 수식은 열 전체를 채우고 참조하는 셀이 바뀌면 자동으로 갱신됩니다.",
          "수식은 표준 라이브러리를 포함한 Python이며 Excel 함수도 많이 제공됩니다. 문서는 SQLite 파일이므로 SQLite를 읽는 다른 도구로도 숫자와 텍스트를 읽을 수 있습니다.",
          "한 페이지에 테이블, 카드, 차트, 캘린더 같은 위젯을 연결해 둘 수 있습니다. 양식은 테이블에 바로 입력되고, 접근 규칙으로 행, 열, 테이블을 제한할 수 있으며, API와 웹훅으로 다른 도구와 연결합니다.",
          "Community 에디션(grist-core), grist-desktop, grist-static은 Apache-2.0입니다. Grist Labs는 감사 로그 스트리밍과 고급 관리 제어 같은 기능이 더해진 전체 에디션도 판매합니다."
        ]
      },
      "details": {
        "id": "ai-assistant",
        "title": "AI: 기본은 OpenAI, 직접 호스팅은 다른 엔드포인트도 가능",
        "content": [
          "**Grist의 AI는 기본적으로 클라우드 기반입니다.** 호스팅 서비스에서 어시스턴트는 데이터에 관한 질문에 답하고 레코드, 테이블, 페이지, 대부분의 위젯을 만들거나 수정할 수 있습니다. 차트, 양식, 접근 규칙, 페이지 레이아웃은 만들거나 수정할 수 없습니다.",
          "Community 에디션을 직접 호스팅하면 수식만 작성하는 이전 방식의 수식 어시스턴트를 쓸 수 있으며, 엔드포인트는 환경 변수로 지정합니다. README에 따르면 OpenRouter 또는 OpenAI 호환 엔드포인트를 통해 OpenAI, Llama 등 많은 모델과 함께 동작합니다. Ollama 같은 로컬 엔진은 언급되어 있지 않으며 PromptQuorum도 테스트하지 않았습니다."
        ],
        "columns": [
          "설정",
          "문서 내용"
        ],
        "rows": [
          {
            "설정": "호스팅 어시스턴트",
            "문서 내용": "질문, 스키마, 데이터를 OpenAI로 전송, 문서는 gpt-5.6-luna 모델을 명시"
          },
          {
            "설정": "크레딧",
            "문서 내용": "Pro는 월 100, Business는 월 2,000 포함, 추가 팩은 팀당 월 10달러에 500, 29달러에 2,000"
          },
          {
            "설정": "새 어시스턴트(직접 호스팅)",
            "문서 내용": "전체 에디션 활성화 필요"
          },
          {
            "설정": "이전 방식의 수식 어시스턴트",
            "문서 내용": "Community 에디션, 수식만 작성"
          },
          {
            "설정": "엔드포인트 설정",
            "문서 내용": "`ASSISTANT_CHAT_COMPLETION_ENDPOINT`, `ASSISTANT_API_KEY`, `ASSISTANT_MODEL`"
          },
          {
            "설정": "다른 모델",
            "문서 내용": "OpenRouter 또는 OpenAI 호환 엔드포인트, 문서는 직접 호스팅 가능한 모델도 언급"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**직접 호스팅한 문서는 내 서버에 남지만, AI 요청은 설정한 제공자로, 호스팅 서비스에서는 OpenAI로 전송됩니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "호스팅 어시스턴트는 질문, 스키마, 데이터를 OpenAI로 보냅니다. 문서에 따르면 Grist와 OpenAI 모두 문서 내용이나 프롬프트를 AI 모델 학습에 쓰지 않으며, 문제가 보고되면 일부 Grist Labs 직원이 요청 로그를 볼 수 있습니다.",
          "직접 호스팅한 설치에서 이전 방식의 어시스턴트를 쓰면, 질문과 스키마(일부 또는 전체)가 관리자가 선택한 제공자의 약관에 따라 그 제공자에게 전송됩니다.",
          "개인정보 처리방침은 Grist Labs가 미국에 기반을 두고 있다고 밝힙니다. getgrist.com은 미국에, getgrist.eu는 EU에 문서를 호스팅하며, 가격 페이지는 EU 리전을 얼리 액세스로 안내합니다.",
          "약관에 따르면 소프트웨어는 업데이트, 오류 보고, 익명화된 사용 데이터를 위해 Grist Labs 서버에 접속할 수 있습니다. 도움말 센터에 텔레메트리 페이지가 있으니 배포 전에 읽어 보십시오.",
          "새 AI 어시스턴트를 포함해 여러 기능이 Community 에디션에는 없습니다. 선택하기 전에 README의 기능 목록을 비교하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Grist와 대안 비교",
        "content": [
          "다음 데이터베이스·데이터 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Grist",
            "이럴 때 선택": "Python 수식을 쓰는 관계형 스프레드시트가 필요할 때",
            "가격": "무료 요금제, 유료는 사용자당"
          },
          {
            "도구": "[Baserow](/ko/power-local-llm/baserow-review)",
            "이럴 때 선택": "AI 필드가 로컬 Ollama를 쓸 수 있는 노코드 데이터베이스가 필요할 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[LibreDB Studio](/ko/power-local-llm/libredb-studio-review)",
            "이럴 때 선택": "로컬 Ollama를 쓸 수 있는 AI 에이전트가 있는 SQL 편집기가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Grist는 오픈소스입니까?",
            "a": "Community 에디션(grist-core), grist-desktop, grist-static은 Apache-2.0입니다. 호스팅 서비스와 전체 에디션에는 grist-core에 없는 기능이 포함됩니다."
          },
          {
            "q": "전체 에디션을 무료로 받을 수 있습니까?",
            "a": "Grist에 따르면 매출과 투자를 합한 연간 총수입이 100만 달러 미만인 개인과 조직은 셀프 호스팅용 무료 활성화 키를 신청할 수 있습니다."
          },
          {
            "q": "어시스턴트에 로컬 모델을 쓸 수 있습니까?",
            "a": "사용자 지정 엔드포인트는 이전 방식의 수식 어시스턴트에 대해 문서화되어 있습니다. OpenAI 호환 URL이면 지정할 수 있지만 로컬 엔진은 언급되지 않으며 PromptQuorum도 테스트하지 않았습니다."
          },
          {
            "q": "오프라인에서 작동합니까?",
            "a": "데스크톱 앱은 로컬에 저장된 스프레드시트를 열고 편집하는 독립형 앱으로 설명됩니다. 호스팅 서비스와 AI 어시스턴트에는 연결이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Grist는 직접 호스팅할 수 있는 관계형 스프레드시트를 Python 수식과 옮기기 쉬운 SQLite 파일로 쓰고 싶고, 새 AI 어시스턴트가 클라우드에서 동작한다는 점을 받아들이는 사용자에게 맞습니다.",
          "유의할 점은 Community 에디션에 전체 에디션의 일부 기능이 없고, AI가 기본적으로 OpenAI로 데이터를 보내며, 확인한 문서에 로컬 모델 엔진이 언급되지 않는다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/gristlabs/grist-core) — README와 라이선스.",
          "[Releases](https://github.com/gristlabs/grist-core/releases) — 버전 1.7.23.",
          "[데스크톱 릴리스](https://github.com/gristlabs/grist-desktop/releases) — 버전 0.3.18 설치 파일.",
          "[AI 어시스턴트 문서](https://support.getgrist.com/assistant/) — 데이터 사용과 크레딧.",
          "[이전 방식의 수식 어시스턴트](https://support.getgrist.com/ai-assistant-legacy/) — 셀프 호스팅 설정.",
          "[가격](https://www.getgrist.com/pricing/) — 요금제와 에디션.",
          "[개인정보 처리방침](https://www.getgrist.com/privacy/) — 호스팅 리전.",
          "[약관](https://www.getgrist.com/terms/) — 회사 주소와 준거법."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AFFiNE 리뷰](/ko/power-local-llm/affine-review) — 데이터베이스를 갖춘 또 다른 오픈소스 워크스페이스.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
