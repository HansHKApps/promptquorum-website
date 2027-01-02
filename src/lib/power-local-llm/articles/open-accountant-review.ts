// Open Accountant Review: terminal AI bookkeeping with a local Ollama option
// Slug: open-accountant-review
// Facts read 2027-01-02 from openaccountant.ai, docs.openaccountant.ai and github.com/openaccountant/wilson. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 2026-11-08). No HQ flag: no company or country named.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://openaccountant.ai",
    "nugget": {"angle": "bank statement categorisation in a terminal with a local Ollama model", "fact": "The README says the LLM provider can be Ollama running locally and that data is stored in a local SQLite database.", "sourceUrl": "https://github.com/openaccountant/wilson", "readDate": "2027-01-02"},
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-accountant-review-hero-en.webp",
    "title": "Open Accountant Review: AI Bookkeeping for Bank Statements on Your Own Computer",
    "seoTitle": "Open Accountant Review: Local AI Bookkeeping With Ollama",
    "intro": "Open Accountant is an open-source AI bookkeeper that runs in your terminal, under the command name Wilson. You import a bank statement, it sorts the transactions into categories and you ask questions about your spending. This review covers installation, local models, what can leave your machine and what it costs.",
    "metaDescription": "Open Accountant is an MIT-licensed AI bookkeeper that imports bank statements and categorises spending with local Ollama models. Setup and limits.",
    "twitterDescription": "Open Accountant review: a terminal AI bookkeeper with a local Ollama option, what stays on your machine and what does not. Not hands-on tested.",
    "audience": "People comfortable in a terminal who want to analyse bank statements without handing them to a hosted bookkeeping service.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open accountant review",
    "targetKeywords": [
      "open accountant review",
      "open accountant wilson",
      "local ai bookkeeping",
      "ollama bookkeeping",
      "bank statement categorization local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Open Accountant is a terminal app that imports bank statements and categorises your spending with an AI model you choose, including a local one through Ollama.** The core is free and MIT-licensed; cloud models and a paid tier are optional. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Open Accountant work without sending my bank data to the cloud?",
        "answer": "Yes, if you keep it on a local model. The README says the data is stored in a SQLite database on your computer and that Ollama needs no API key. Cloud model providers, web search, bank sync and some paid features send data elsewhere.",
        "bullets": [
          "MIT licence; the CLI is free, Pro costs $99 a year or $20 a month.",
          "Install commands for macOS, Linux and Windows.",
          "Your data is kept in a SQLite database on your own computer."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-it-does"
      },
      {
        "label": "Data and Limits",
        "anchor": "data-and-limits"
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
            "text": "Open Accountant is an open-source AI bookkeeper for the terminal that imports bank statements and categorises spending, with a local Ollama option."
          },
          {
            "type": "plain-terms",
            "text": "You give it a bank export, an AI model labels each payment, and you ask where the money went."
          }
        ],
        "items": [
          "Imports CSV exports from Chase and American Express plus generic CSV, according to the README.",
          "Flags duplicate charges, unusual spikes and forgotten subscriptions.",
          "Keeps data in a local SQLite database and offers a dashboard in the browser on your own machine.",
          "Version 0.11.1 was released on 8 November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Open Accountant",
        "content": [
          "**On macOS or Linux, run `curl -fsSL https://openaccountant.ai/install.sh | sh`, then start it with `wilson`.** Read the script before running it."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[openaccountant.ai](https://openaccountant.ai)"
          },
          {
            "Item": "Source code",
            "Link": "[Source on GitHub](https://github.com/openaccountant/wilson)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Installation guide](https://docs.openaccountant.ai/getting-started/installation/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://openaccountant.ai/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms](https://openaccountant.ai/terms)"
          }
        ],
        "note": "A terminal is required. For a local model, install [Ollama](https://ollama.com) as well. Windows has a PowerShell command in the installation guide, and the releases include a file for Claude Desktop."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Local is a choice:** the README lists nine model providers, most of them cloud services. Pick an `ollama:` model to keep AI requests on your computer.",
          "**Paid features differ:** the homepage says bank data never touches a server, while the privacy policy says the Pro tier processes anonymised transaction data remotely for AI categorisation.",
          "**Default model:** the project’s pages name different Ollama defaults, so check which model your install uses with `/model`.",
          "**Dashboard copy:** the README says the browser copy of your transactions is not encrypted; use full-disk encryption.",
          "**Who runs it:** the pages we read name no company, address or country."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Open Accountant"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Open Accountant": "0.11.1"
          },
          {
            "Attribute": "Last updated",
            "Open Accountant": "8 November 2026 (release)"
          },
          {
            "Attribute": "Licence",
            "Open Accountant": "MIT"
          },
          {
            "Attribute": "Platforms",
            "Open Accountant": "macOS, Linux, Windows, Docker"
          },
          {
            "Attribute": "AI models",
            "Open Accountant": "Ollama, in-browser models or cloud APIs"
          },
          {
            "Attribute": "Price",
            "Open Accountant": "Free; Pro $99/year"
          },
          {
            "Attribute": "Interface",
            "Open Accountant": "Terminal and local web dashboard"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "What Open Accountant Does",
        "content": [
          "**You import transactions, the model sorts them into 18 spending categories, and you query them in plain language.** Summaries break spending down by category, merchant or period.",
          "Budgets, savings goals and export to CSV or XLSX are included. Multi-step workflows called skills cover jobs such as a subscription audit.",
          "It can connect to external tools through the Model Context Protocol (MCP), and it asks for approval before a tool call unless you mark the tool as read-only."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Data and Limits",
        "content": [
          "**With a local model, categorisation runs on your hardware; several optional features connect to outside services.** PromptQuorum did not inspect the network traffic."
        ],
        "items": [
          "Cloud model providers such as OpenAI, Anthropic or Google receive what is needed to answer your request.",
          "Web search and bank sync through services such as Plaid or Monarch are online connections; bank sync is part of the paid Pro tier.",
          "The skills repository lists its 44 skills as free under MIT, while the website also describes paid premium skills; check the price before you run one.",
          "The terms give no warranty for the accuracy of AI categorisation, and the project says it does not provide financial advice. Check figures yourself or ask a qualified accountant before filing taxes."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Accountant vs. Alternatives",
        "content": [
          "These two cover neighbouring money jobs with self-hosted tools."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Open Accountant",
            "Pick it when": "You want to analyse bank statements in a terminal",
            "Price": "Free; paid Pro tier"
          },
          {
            "Tool": "[TaxHacker](/power-local-llm/taxhacker-review)",
            "Pick it when": "You want receipts and invoices turned into transactions",
            "Price": "Free to self-host"
          },
          {
            "Tool": "[BankMCP](/power-local-llm/bankmcp-review)",
            "Pick it when": "You want your AI assistant to read European bank accounts over MCP",
            "Price": "Free software"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which local models can I use?",
            "a": "The project’s Ollama page recommends small models of 2 to 7 billion parameters. It lists gemma2:2b as working on 8 GB of RAM. An in-process option with smaller models is marked as beta."
          },
          {
            "q": "Can it read PDF bank statements?",
            "a": "The pages we read describe CSV import, and the documentation also names OFX and QIF files. We found no statement that it reads PDF statements, so export from your bank in one of those formats."
          },
          {
            "q": "What does the Pro tier add?",
            "a": "According to the pricing page, Pro adds bank and crypto sync, premium skills and priority support for $99 a year or $20 a month. Another page on the site states a different price for Plaid sync, so confirm it at checkout."
          },
          {
            "q": "Is there a graphical app?",
            "a": "There is no separate desktop app on the pages we read. The main interface is the terminal, with a web dashboard that runs on your machine."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Open Accountant suits people who live in a terminal and want spending analysis on their own computer with an open licence and a local model.",
          "The reservations: you have to keep it on a local provider yourself, the site names no operator, and the paid tier processes some data online."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Open Accountant](https://openaccountant.ai) — project website",
          "[README](https://github.com/openaccountant/wilson) — features, installation, providers",
          "[Pricing](https://openaccountant.ai/pricing) — plans",
          "[Privacy policy](https://openaccountant.ai/privacy) — data handling",
          "[Terms](https://openaccountant.ai/terms) — warranty and subscriptions",
          "[Ollama](https://openaccountant.ai/integrations/ollama) — local setup and models",
          "[Releases](https://github.com/openaccountant/wilson/releases/tag/v0.11.1) — version 0.11.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[TaxHacker Review](/power-local-llm/taxhacker-review) — a self-hosted app for receipts and invoices",
          "[BankMCP Review](/power-local-llm/bankmcp-review) — bank accounts for AI assistants over MCP",
          "[Local AI App Directory](/directory) — more local AI tools"
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-accountant-review-hero-de.webp",
    "title": "Open Accountant Test: KI-Buchhaltung für Kontoauszüge auf dem eigenen Rechner",
    "seoTitle": "Open Accountant Test: Lokale KI-Buchhaltung mit Ollama",
    "intro": "Open Accountant ist ein quelloffener KI-Buchhalter, der im Terminal läuft; der Befehl heißt Wilson. Sie importieren einen Kontoauszug, das Programm ordnet die Buchungen Kategorien zu, und Sie stellen Fragen zu Ihren Ausgaben. Dieser Test behandelt Installation, lokale Modelle, Datenabflüsse und Kosten.",
    "metaDescription": "Open Accountant ist ein KI-Buchhalter unter MIT-Lizenz: Er importiert Kontoauszüge und kategorisiert Ausgaben mit lokalen Ollama-Modellen. Mit Grenzen.",
    "twitterDescription": "Open Accountant im Test: KI-Buchhalter im Terminal mit lokaler Ollama-Option, was auf dem Rechner bleibt und was nicht. Ohne Praxistest.",
    "audience": "Für alle, die im Terminal arbeiten und Kontoauszüge auswerten wollen, ohne sie einem gehosteten Buchhaltungsdienst zu übergeben.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open accountant test",
    "targetKeywords": [
      "open accountant test",
      "open accountant wilson",
      "lokale ki buchhaltung",
      "ollama buchhaltung",
      "kontoauszug kategorisieren lokal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Open Accountant ist eine Terminal-App, die Kontoauszüge importiert und Ausgaben mit einem KI-Modell Ihrer Wahl kategorisiert, auch lokal über Ollama.** Der Kern ist kostenlos und steht unter MIT-Lizenz; Cloud-Modelle und ein Bezahltarif sind optional. Dieser Test beruht auf Website, Dokumentation und Repository, nicht auf eigener Erprobung.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Open Accountant arbeiten, ohne Bankdaten in die Cloud zu senden?",
        "answer": "Ja, wenn Sie bei einem lokalen Modell bleiben. Laut README liegen die Daten in einer SQLite-Datenbank auf Ihrem Rechner, und Ollama braucht keinen API-Schlüssel. Cloud-Anbieter, Websuche, Bank-Synchronisation und manche Bezahlfunktionen übertragen Daten nach außen.",
        "bullets": [
          "MIT-Lizenz; die CLI ist kostenlos, Pro kostet 99 $ im Jahr oder 20 $ im Monat.",
          "Installationsbefehle für macOS, Linux und Windows.",
          "Ihre Daten liegen in einer SQLite-Datenbank auf dem eigenen Rechner."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-it-does"
      },
      {
        "label": "Daten und Grenzen",
        "anchor": "data-and-limits"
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
            "text": "Open Accountant ist ein quelloffener KI-Buchhalter fürs Terminal, der Kontoauszüge importiert und Ausgaben kategorisiert, mit lokaler Ollama-Option."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben ihm einen Export Ihrer Bank, ein KI-Modell beschriftet jede Zahlung, und Sie fragen, wohin das Geld ging."
          }
        ],
        "items": [
          "Importiert laut README CSV-Exporte von Chase und American Express sowie allgemeine CSV-Dateien.",
          "Markiert doppelte Abbuchungen, ungewöhnliche Ausreißer und vergessene Abos.",
          "Speichert Daten in einer lokalen SQLite-Datenbank und bietet ein Dashboard im Browser auf dem eigenen Rechner.",
          "Version 0.11.1 erschien am 8. November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Open Accountant herunterladen",
        "content": [
          "**Unter macOS oder Linux führen Sie `curl -fsSL https://openaccountant.ai/install.sh | sh` aus und starten das Programm mit `wilson`.** Lesen Sie das Skript vor dem Ausführen."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[openaccountant.ai](https://openaccountant.ai)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[Quellcode auf GitHub](https://github.com/openaccountant/wilson)"
          },
          {
            "Eintrag": "Installationsanleitung",
            "Link": "[Installationsanleitung](https://docs.openaccountant.ai/getting-started/installation/)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://openaccountant.ai/privacy)"
          },
          {
            "Eintrag": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://openaccountant.ai/terms)"
          }
        ],
        "note": "Ein Terminal ist erforderlich. Für ein lokales Modell installieren Sie zusätzlich [Ollama](https://ollama.com). Für Windows nennt die Anleitung einen PowerShell-Befehl, und die Releases enthalten eine Datei für Claude Desktop."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Lokal ist eine Wahl:** Das README nennt neun Modellanbieter, die meisten davon Cloud-Dienste. Wählen Sie ein `ollama:`-Modell, damit KI-Anfragen auf Ihrem Rechner bleiben.",
          "**Bezahlfunktionen sind anders:** Laut Startseite berühren Bankdaten nie einen Server; laut Datenschutzerklärung verarbeitet der Pro-Tarif anonymisierte Buchungsdaten zur KI-Kategorisierung extern.",
          "**Standardmodell:** Die Projektseiten nennen unterschiedliche Ollama-Standards. Prüfen Sie mit `/model`, welches Ihre Installation nutzt.",
          "**Dashboard-Kopie:** Laut README ist die Browser-Kopie Ihrer Buchungen nicht verschlüsselt; nutzen Sie Festplattenverschlüsselung.",
          "**Betreiber:** Die gelesenen Seiten nennen weder Firma noch Anschrift oder Land."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Open Accountant"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Open Accountant": "0.11.1"
          },
          {
            "Merkmal": "Letzte Aktualisierung",
            "Open Accountant": "8. November 2026 (Release)"
          },
          {
            "Merkmal": "Lizenz",
            "Open Accountant": "MIT"
          },
          {
            "Merkmal": "Plattformen",
            "Open Accountant": "macOS, Linux, Windows, Docker"
          },
          {
            "Merkmal": "KI-Modelle",
            "Open Accountant": "Ollama, Modelle im Browser oder Cloud-APIs"
          },
          {
            "Merkmal": "Preis",
            "Open Accountant": "Kostenlos; Pro 99 $/Jahr"
          },
          {
            "Merkmal": "Oberfläche",
            "Open Accountant": "Terminal und lokales Web-Dashboard"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Was Open Accountant kann",
        "content": [
          "**Sie importieren Buchungen, das Modell sortiert sie in 18 Ausgabenkategorien, und Sie fragen in normaler Sprache nach.** Übersichten schlüsseln Ausgaben nach Kategorie, Händler oder Zeitraum auf.",
          "Budgets, Sparziele und der Export nach CSV oder XLSX sind enthalten. Mehrstufige Abläufe namens Skills übernehmen Aufgaben wie eine Abo-Prüfung.",
          "Über das Model Context Protocol (MCP) lassen sich externe Werkzeuge anbinden; vor jedem Aufruf wird Ihre Zustimmung verlangt, sofern Sie das Werkzeug nicht als nur lesend markieren."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Daten und Grenzen",
        "content": [
          "**Mit lokalem Modell läuft die Kategorisierung auf Ihrer Hardware; mehrere optionale Funktionen verbinden sich mit externen Diensten.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Cloud-Anbieter wie OpenAI, Anthropic oder Google erhalten, was zur Beantwortung Ihrer Anfrage nötig ist.",
          "Websuche und Bank-Synchronisation über Dienste wie Plaid oder Monarch sind Online-Verbindungen; die Bank-Synchronisation gehört zum Bezahltarif Pro.",
          "Das Skills-Repository führt seine 44 Skills als kostenlos unter MIT, die Website beschreibt zudem kostenpflichtige Premium-Skills; prüfen Sie den Preis vor dem Start.",
          "Die Bedingungen übernehmen keine Gewähr für die Richtigkeit der KI-Kategorien, und das Projekt bietet nach eigenen Angaben keine Finanzberatung. Prüfen Sie Zahlen selbst oder fragen Sie vor der Steuererklärung eine Steuerberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Accountant und Alternativen",
        "content": [
          "Diese zwei decken benachbarte Geldaufgaben mit selbst betriebenen Werkzeugen ab."
        ],
        "columns": [
          "Werkzeug",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Open Accountant",
            "Passt, wenn": "Sie Kontoauszüge im Terminal auswerten wollen",
            "Preis": "Kostenlos; Pro kostenpflichtig"
          },
          {
            "Werkzeug": "[TaxHacker](/de/power-local-llm/taxhacker-review)",
            "Passt, wenn": "Sie Belege und Rechnungen zu Buchungen machen wollen",
            "Preis": "Selbst gehostet kostenlos"
          },
          {
            "Werkzeug": "[BankMCP](/de/power-local-llm/bankmcp-review)",
            "Passt, wenn": "Ihr KI-Assistent europäische Bankkonten per MCP lesen soll",
            "Preis": "Kostenlose Software"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welche lokalen Modelle kann ich nutzen?",
            "a": "Die Ollama-Seite des Projekts empfiehlt kleine Modelle mit 2 bis 7 Milliarden Parametern. gemma2:2b läuft laut Seite mit 8 GB RAM. Eine eingebaute Variante mit kleineren Modellen ist als Beta gekennzeichnet."
          },
          {
            "q": "Liest es Kontoauszüge als PDF?",
            "a": "Die gelesenen Seiten beschreiben den CSV-Import, die Dokumentation nennt auch OFX und QIF. Eine Aussage zu PDF-Auszügen haben wir nicht gefunden; exportieren Sie bei Ihrer Bank in einem dieser Formate."
          },
          {
            "q": "Was bringt der Pro-Tarif?",
            "a": "Laut Preisseite ergänzt Pro die Bank- und Krypto-Synchronisation, Premium-Skills und bevorzugten Support für 99 $ im Jahr oder 20 $ im Monat. Eine andere Seite nennt für die Plaid-Synchronisation einen abweichenden Preis; prüfen Sie ihn beim Kauf."
          },
          {
            "q": "Gibt es eine grafische App?",
            "a": "Eine eigene Desktop-App nennen die gelesenen Seiten nicht. Bedient wird im Terminal, dazu gibt es ein Web-Dashboard auf dem eigenen Rechner."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Open Accountant passt zu Menschen, die im Terminal arbeiten und Ausgabenanalysen auf dem eigenen Rechner mit offener Lizenz und lokalem Modell wollen.",
          "Die Vorbehalte: Für lokalen Betrieb müssen Sie selbst sorgen, die Website nennt keinen Betreiber, und der Bezahltarif verarbeitet manche Daten online."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Open Accountant](https://openaccountant.ai) — Projektwebsite",
          "[README](https://github.com/openaccountant/wilson) — Funktionen, Installation, Anbieter",
          "[Pricing](https://openaccountant.ai/pricing) — Tarife",
          "[Datenschutzerklärung](https://openaccountant.ai/privacy) — Umgang mit Daten",
          "[Nutzungsbedingungen](https://openaccountant.ai/terms) — Gewährleistung und Abos",
          "[Ollama](https://openaccountant.ai/integrations/ollama) — lokale Einrichtung und Modelle",
          "[Releases](https://github.com/openaccountant/wilson/releases/tag/v0.11.1) — Version 0.11.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[TaxHacker Test](/de/power-local-llm/taxhacker-review) — selbst gehostete App für Belege und Rechnungen",
          "[BankMCP Test](/de/power-local-llm/bankmcp-review) — Bankkonten für KI-Assistenten per MCP",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-accountant-review-hero-es.webp",
    "title": "Análisis de Open Accountant: contabilidad con IA de tus extractos en tu ordenador",
    "seoTitle": "Open Accountant: análisis de contabilidad local con IA",
    "intro": "Open Accountant es un contable con IA de código abierto que funciona en la terminal, con el comando Wilson. Importas un extracto bancario, ordena los movimientos por categorías y le preguntas por tus gastos. Este análisis explica la instalación, los modelos locales, qué datos pueden salir de tu equipo y cuánto cuesta.",
    "metaDescription": "Open Accountant es un contable con IA bajo licencia MIT: importa extractos y clasifica gastos con modelos locales de Ollama. Instalación y límites.",
    "twitterDescription": "Análisis de Open Accountant: contable con IA en la terminal con opción local de Ollama, qué se queda en tu equipo y qué no. Sin prueba práctica.",
    "audience": "Para quien se maneja en la terminal y quiere analizar extractos sin entregarlos a un servicio de contabilidad alojado.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open accountant análisis",
    "targetKeywords": [
      "open accountant análisis",
      "open accountant wilson",
      "contabilidad con ia local",
      "contabilidad ollama",
      "clasificar extracto bancario local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Open Accountant es una aplicación de terminal que importa extractos y clasifica tus gastos con el modelo de IA que elijas, también local mediante Ollama.** El núcleo es gratuito y tiene licencia MIT; los modelos en la nube y el plan de pago son opcionales. El análisis se basa en la web, la documentación y el repositorio, sin prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede funcionar Open Accountant sin enviar mis datos bancarios a la nube?",
        "answer": "Sí, si usas un modelo local. Según el README, los datos se guardan en una base SQLite en tu ordenador y Ollama no necesita clave de API. Los proveedores en la nube, la búsqueda web, la sincronización bancaria y algunas funciones de pago envían datos fuera.",
        "bullets": [
          "Licencia MIT; la CLI es gratis y Pro cuesta 99 $ al año o 20 $ al mes.",
          "Comandos de instalación para macOS, Linux y Windows.",
          "Tus datos se guardan en una base SQLite en tu propio ordenador."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-it-does"
      },
      {
        "label": "Datos y límites",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas",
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
            "text": "Open Accountant es un contable con IA de código abierto para la terminal que importa extractos y clasifica gastos, con opción local de Ollama."
          },
          {
            "type": "plain-terms",
            "text": "Le das una exportación de tu banco, un modelo de IA etiqueta cada pago y preguntas en qué se fue el dinero."
          }
        ],
        "items": [
          "Importa, según el README, exportaciones CSV de Chase y American Express y CSV genéricos.",
          "Marca cargos duplicados, picos inusuales y suscripciones olvidadas.",
          "Guarda los datos en una base SQLite local y ofrece un panel en el navegador de tu propio equipo.",
          "La versión 0.11.1 se publicó el 8 de noviembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Open Accountant",
        "content": [
          "**En macOS o Linux, ejecuta `curl -fsSL https://openaccountant.ai/install.sh | sh` y arráncalo con `wilson`.** Lee el script antes de ejecutarlo."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[openaccountant.ai](https://openaccountant.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código en GitHub](https://github.com/openaccountant/wilson)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Guía de instalación](https://docs.openaccountant.ai/getting-started/installation/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://openaccountant.ai/privacy)"
          },
          {
            "Elemento": "Condiciones",
            "Enlace": "[Condiciones](https://openaccountant.ai/terms)"
          }
        ],
        "note": "Hace falta una terminal. Para un modelo local, instala además [Ollama](https://ollama.com). La guía incluye un comando de PowerShell para Windows y las versiones publicadas traen un archivo para Claude Desktop."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Lo local se elige:** el README enumera nueve proveedores de modelos, la mayoría en la nube. Elige un modelo `ollama:` para que las peticiones de IA se queden en tu ordenador.",
          "**Las funciones de pago cambian:** la portada dice que los datos bancarios nunca pasan por un servidor, pero la política de privacidad indica que el plan Pro procesa fuera datos anonimizados de movimientos para clasificarlos.",
          "**Modelo por defecto:** las páginas del proyecto nombran modelos de Ollama distintos; comprueba el tuyo con `/model`.",
          "**Copia del panel:** según el README, la copia de tus movimientos en el navegador no está cifrada; usa cifrado de disco.",
          "**Quién lo gestiona:** las páginas consultadas no indican empresa, dirección ni país."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "Open Accountant"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "Open Accountant": "0.11.1"
          },
          {
            "Característica": "Última actualización",
            "Open Accountant": "8 de noviembre de 2026 (versión)"
          },
          {
            "Característica": "Licencia",
            "Open Accountant": "MIT"
          },
          {
            "Característica": "Plataformas",
            "Open Accountant": "macOS, Linux, Windows, Docker"
          },
          {
            "Característica": "Modelos de IA",
            "Open Accountant": "Ollama, modelos en el navegador o API en la nube"
          },
          {
            "Característica": "Precio",
            "Open Accountant": "Gratis; Pro 99 $/año"
          },
          {
            "Característica": "Interfaz",
            "Open Accountant": "Terminal y panel web local"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Qué hace Open Accountant",
        "content": [
          "**Importas los movimientos, el modelo los reparte en 18 categorías de gasto y preguntas en lenguaje normal.** Los resúmenes desglosan el gasto por categoría, comercio o periodo.",
          "Incluye presupuestos, metas de ahorro y exportación a CSV o XLSX. Unos flujos llamados skills resuelven tareas como revisar suscripciones.",
          "Se conecta a herramientas externas con el Model Context Protocol (MCP) y pide tu aprobación antes de cada llamada, salvo que marques la herramienta como de solo lectura."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Datos y límites",
        "content": [
          "**Con un modelo local, la clasificación se ejecuta en tu hardware; varias funciones opcionales se conectan a servicios externos.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "Los proveedores en la nube como OpenAI, Anthropic o Google reciben lo necesario para responder a tu petición.",
          "La búsqueda web y la sincronización bancaria mediante servicios como Plaid o Monarch son conexiones en línea; la sincronización es del plan de pago Pro.",
          "El repositorio de skills presenta sus 44 skills como gratuitos con licencia MIT, y la web describe además skills premium de pago; comprueba el precio antes de usarlos.",
          "Las condiciones no garantizan la exactitud de la clasificación con IA y el proyecto dice que no ofrece asesoramiento financiero. Revisa las cifras o consulta a un asesor antes de declarar impuestos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Accountant y alternativas",
        "content": [
          "Estas dos herramientas autoalojables cubren tareas de dinero cercanas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Open Accountant",
            "Elígela si": "Quieres analizar extractos en una terminal",
            "Precio": "Gratis; plan Pro de pago"
          },
          {
            "Herramienta": "[TaxHacker](/es/power-local-llm/taxhacker-review)",
            "Elígela si": "Quieres convertir recibos y facturas en movimientos",
            "Precio": "Gratis si la alojas"
          },
          {
            "Herramienta": "[BankMCP](/es/power-local-llm/bankmcp-review)",
            "Elígela si": "Tu asistente de IA debe leer cuentas bancarias europeas por MCP",
            "Precio": "Software gratuito"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué modelos locales puedo usar?",
            "a": "La página de Ollama del proyecto recomienda modelos pequeños de 2 a 7 mil millones de parámetros. Indica que gemma2:2b funciona con 8 GB de RAM. Una opción integrada con modelos menores figura como beta."
          },
          {
            "q": "¿Lee extractos en PDF?",
            "a": "Las páginas consultadas describen la importación CSV y la documentación cita también OFX y QIF. No encontramos ninguna mención a extractos PDF; expórtalos desde tu banco en uno de esos formatos."
          },
          {
            "q": "¿Qué añade el plan Pro?",
            "a": "Según la página de precios, Pro añade sincronización bancaria y de criptomonedas, skills premium y soporte prioritario por 99 $ al año o 20 $ al mes. Otra página indica un precio distinto para la sincronización con Plaid; confírmalo al pagar."
          },
          {
            "q": "¿Hay una aplicación gráfica?",
            "a": "Las páginas consultadas no mencionan una aplicación de escritorio propia. Se usa en la terminal, con un panel web en tu equipo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Open Accountant encaja con quien trabaja en la terminal y quiere analizar sus gastos en su ordenador con licencia abierta y modelo local.",
          "Las reservas: debes mantener tú el proveedor local, la web no nombra a ningún responsable y el plan de pago procesa algunos datos en línea."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Open Accountant](https://openaccountant.ai) — web del proyecto",
          "[README](https://github.com/openaccountant/wilson) — funciones, instalación, proveedores",
          "[Pricing](https://openaccountant.ai/pricing) — planes",
          "[Política de privacidad](https://openaccountant.ai/privacy) — tratamiento de datos",
          "[Condiciones](https://openaccountant.ai/terms) — garantía y suscripciones",
          "[Ollama](https://openaccountant.ai/integrations/ollama) — configuración local y modelos",
          "[Releases](https://github.com/openaccountant/wilson/releases/tag/v0.11.1) — versión 0.11.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[TaxHacker Análisis](/es/power-local-llm/taxhacker-review) — app autoalojada para recibos y facturas",
          "[BankMCP Análisis](/es/power-local-llm/bankmcp-review) — cuentas bancarias para asistentes de IA por MCP",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-accountant-review-hero-fr.webp",
    "title": "Test d’Open Accountant : une comptabilité IA de vos relevés sur votre ordinateur",
    "seoTitle": "Test Open Accountant : comptabilité IA locale via Ollama",
    "intro": "Open Accountant est un comptable IA open source qui fonctionne dans le terminal, sous la commande Wilson. Vous importez un relevé bancaire, il classe les opérations par catégories et vous l’interrogez sur vos dépenses. Ce test présente l’installation, les modèles locaux, les données qui peuvent sortir et le coût.",
    "metaDescription": "Open Accountant est un comptable IA sous licence MIT : il importe vos relevés et classe vos dépenses avec Ollama en local. Installation et limites.",
    "twitterDescription": "Test d’Open Accountant : un comptable IA en terminal avec option Ollama locale, ce qui reste sur la machine et ce qui en sort. Sans essai pratique.",
    "audience": "Pour les personnes à l’aise avec un terminal qui veulent analyser leurs relevés sans les confier à un service de comptabilité hébergé.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test open accountant",
    "targetKeywords": [
      "test open accountant",
      "open accountant wilson",
      "comptabilité ia locale",
      "comptabilité ollama",
      "catégoriser relevé bancaire local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Open Accountant est une application en terminal qui importe vos relevés et classe vos dépenses avec un modèle d’IA de votre choix, y compris local via Ollama.** Le cœur est gratuit et sous licence MIT ; les modèles cloud et l’offre payante sont facultatifs. Ce test repose sur le site, la documentation et le dépôt, sans essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Open Accountant peut-il fonctionner sans envoyer mes données bancaires dans le cloud ?",
        "answer": "Oui, si vous restez sur un modèle local. Selon le README, les données sont dans une base SQLite sur votre ordinateur et Ollama ne demande aucune clé API. Les fournisseurs cloud, la recherche web, la synchronisation bancaire et certaines fonctions payantes envoient des données ailleurs.",
        "bullets": [
          "Licence MIT ; la CLI est gratuite, Pro coûte 99 $ par an ou 20 $ par mois.",
          "Commandes d’installation pour macOS, Linux et Windows.",
          "Vos données sont conservées dans une base SQLite sur votre ordinateur."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-it-does"
      },
      {
        "label": "Données et limites",
        "anchor": "data-and-limits"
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
            "text": "Open Accountant est un comptable IA open source en terminal qui importe les relevés bancaires et classe les dépenses, avec une option Ollama locale."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez un export de votre banque, un modèle d’IA étiquette chaque paiement, et vous demandez où est passé l’argent."
          }
        ],
        "items": [
          "Importe, selon le README, les exports CSV de Chase et American Express ainsi que des CSV génériques.",
          "Signale les prélèvements en double, les pics inhabituels et les abonnements oubliés.",
          "Conserve les données dans une base SQLite locale et propose un tableau de bord dans le navigateur de votre machine.",
          "La version 0.11.1 est sortie le 8 novembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger Open Accountant",
        "content": [
          "**Sous macOS ou Linux, lancez `curl -fsSL https://openaccountant.ai/install.sh | sh`, puis démarrez avec `wilson`.** Lisez le script avant de l’exécuter."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[openaccountant.ai](https://openaccountant.ai)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source sur GitHub](https://github.com/openaccountant/wilson)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Guide d’installation](https://docs.openaccountant.ai/getting-started/installation/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://openaccountant.ai/privacy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions](https://openaccountant.ai/terms)"
          }
        ],
        "note": "Un terminal est nécessaire. Pour un modèle local, installez aussi [Ollama](https://ollama.com). Le guide donne une commande PowerShell pour Windows, et les versions publiées incluent un fichier pour Claude Desktop."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Le local est un choix :** le README cite neuf fournisseurs de modèles, surtout des services cloud. Choisissez un modèle `ollama:` pour garder les requêtes d’IA sur votre ordinateur.",
          "**Les fonctions payantes diffèrent :** la page d’accueil dit que les données bancaires ne touchent jamais un serveur, alors que la politique de confidentialité indique que l’offre Pro traite à distance des transactions anonymisées pour les classer.",
          "**Modèle par défaut :** les pages du projet citent des modèles Ollama différents ; vérifiez le vôtre avec `/model`.",
          "**Copie du tableau de bord :** selon le README, la copie de vos opérations dans le navigateur n’est pas chiffrée ; activez le chiffrement du disque.",
          "**Éditeur :** les pages consultées ne nomment ni société, ni adresse, ni pays."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Open Accountant"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Open Accountant": "0.11.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "Open Accountant": "8 novembre 2026 (version)"
          },
          {
            "Critère": "Licence",
            "Open Accountant": "MIT"
          },
          {
            "Critère": "Plateformes",
            "Open Accountant": "macOS, Linux, Windows, Docker"
          },
          {
            "Critère": "Modèles d’IA",
            "Open Accountant": "Ollama, modèles dans le navigateur ou API cloud"
          },
          {
            "Critère": "Prix",
            "Open Accountant": "Gratuit ; Pro 99 $/an"
          },
          {
            "Critère": "Interface",
            "Open Accountant": "Terminal et tableau de bord web local"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Ce que fait Open Accountant",
        "content": [
          "**Vous importez les opérations, le modèle les répartit en 18 catégories de dépenses, et vous les interrogez en langage courant.** Les synthèses détaillent les dépenses par catégorie, commerçant ou période.",
          "Les budgets, les objectifs d’épargne et l’export en CSV ou XLSX sont inclus. Des enchaînements appelés skills traitent des tâches comme l’audit des abonnements.",
          "Il se connecte à des outils externes par le Model Context Protocol (MCP) et demande votre accord avant chaque appel, sauf si vous déclarez l’outil en lecture seule."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Données et limites",
        "content": [
          "**Avec un modèle local, le classement s’exécute sur votre matériel ; plusieurs fonctions facultatives se connectent à des services externes.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Les fournisseurs cloud comme OpenAI, Anthropic ou Google reçoivent ce qu’il faut pour répondre à votre demande.",
          "La recherche web et la synchronisation bancaire via des services comme Plaid ou Monarch sont des connexions en ligne ; la synchronisation fait partie de l’offre payante Pro.",
          "Le dépôt des skills présente ses 44 skills comme gratuits sous licence MIT, tandis que le site décrit aussi des skills premium payants ; vérifiez le prix avant de lancer.",
          "Les conditions ne garantissent pas l’exactitude du classement par IA, et le projet indique ne pas fournir de conseil financier. Vérifiez les chiffres ou consultez un expert-comptable avant une déclaration fiscale."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Accountant et ses alternatives",
        "content": [
          "Ces deux outils auto-hébergés couvrent des tâches voisines."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Open Accountant",
            "À choisir si": "Vous voulez analyser des relevés dans un terminal",
            "Prix": "Gratuit ; offre Pro payante"
          },
          {
            "Outil": "[TaxHacker](/fr/power-local-llm/taxhacker-review)",
            "À choisir si": "Vous voulez transformer reçus et factures en opérations",
            "Prix": "Gratuit en auto-hébergement"
          },
          {
            "Outil": "[BankMCP](/fr/power-local-llm/bankmcp-review)",
            "À choisir si": "Votre assistant IA doit lire des comptes bancaires européens via MCP",
            "Prix": "Logiciel gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quels modèles locaux puis-je utiliser ?",
            "a": "La page Ollama du projet recommande de petits modèles de 2 à 7 milliards de paramètres. Elle indique que gemma2:2b fonctionne avec 8 Go de RAM. Une option intégrée avec des modèles plus petits est marquée bêta."
          },
          {
            "q": "Lit-il les relevés en PDF ?",
            "a": "Les pages consultées décrivent l’import CSV, et la documentation cite aussi les fichiers OFX et QIF. Nous n’avons trouvé aucune mention des relevés PDF ; exportez depuis votre banque dans l’un de ces formats."
          },
          {
            "q": "Qu’apporte l’offre Pro ?",
            "a": "Selon la page des tarifs, Pro ajoute la synchronisation bancaire et crypto, des skills premium et un support prioritaire pour 99 $ par an ou 20 $ par mois. Une autre page indique un prix différent pour la synchronisation Plaid ; confirmez-le au moment de payer."
          },
          {
            "q": "Existe-t-il une application graphique ?",
            "a": "Les pages consultées ne citent pas d’application de bureau distincte. Tout passe par le terminal, avec un tableau de bord web sur votre machine."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Open Accountant convient aux habitués du terminal qui veulent analyser leurs dépenses sur leur ordinateur, avec une licence ouverte et un modèle local.",
          "Les réserves : c’est à vous de rester sur un fournisseur local, le site ne nomme aucun exploitant, et l’offre payante traite certaines données en ligne."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Open Accountant](https://openaccountant.ai) — site du projet",
          "[README](https://github.com/openaccountant/wilson) — fonctions, installation, fournisseurs",
          "[Pricing](https://openaccountant.ai/pricing) — offres",
          "[Politique de confidentialité](https://openaccountant.ai/privacy) — traitement des données",
          "[Conditions](https://openaccountant.ai/terms) — garantie et abonnements",
          "[Ollama](https://openaccountant.ai/integrations/ollama) — configuration locale et modèles",
          "[Releases](https://github.com/openaccountant/wilson/releases/tag/v0.11.1) — version 0.11.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[TaxHacker Test](/fr/power-local-llm/taxhacker-review) — application auto-hébergée pour reçus et factures",
          "[BankMCP Test](/fr/power-local-llm/bankmcp-review) — comptes bancaires pour assistants IA via MCP",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-accountant-review-hero-ja.webp",
    "title": "Open Accountantレビュー：銀行明細を自分のPCで扱うAI記帳ツール",
    "seoTitle": "Open Accountantレビュー：ローカルAI記帳",
    "intro": "Open Accountantは、ターミナルで動くオープンソースのAI記帳ツールで、コマンド名はWilsonです。銀行明細を取り込むと取引をカテゴリに分け、支出について質問できます。本レビューでは導入方法、ローカルモデル、外部に送られうるデータ、費用を扱います。",
    "metaDescription": "Open AccountantはMITライセンスのAI記帳ツール。銀行明細を取り込み、ローカルのOllamaモデルで支出を分類します。導入方法と注意点を解説。",
    "twitterDescription": "Open Accountantレビュー：ローカルのOllamaも選べるターミナル型AI記帳。手元に残るデータと外に出るデータを解説。実機検証はしていません。",
    "audience": "ターミナル操作に慣れていて、明細をホスト型の会計サービスに預けずに分析したい人向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open accountant レビュー",
    "targetKeywords": [
      "open accountant レビュー",
      "open accountant wilson",
      "ローカルAI 家計簿",
      "ollama 記帳",
      "銀行明細 分類 ローカル"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Open Accountantは銀行明細を取り込み、Ollama経由のローカルモデルを含む好きなAIモデルで支出を分類するターミナルアプリです。** 本体は無料のMITライセンスで、クラウドモデルと有料プランは任意です。本レビューは公式サイト、ドキュメント、リポジトリに基づくもので、実機検証はしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "銀行データをクラウドに送らずに使えますか？",
        "answer": "ローカルモデルを使い続ければ可能です。READMEによると、データは手元のSQLiteデータベースに保存され、OllamaにはAPIキーが不要です。クラウドのモデル提供元、Web検索、銀行同期、一部の有料機能はデータを外部に送ります。",
        "bullets": [
          "MITライセンス。CLIは無料、Proは年99ドルまたは月20ドル。",
          "macOS・Linux・Windows向けのインストールコマンドがあります。",
          "データは手元のコンピューターのSQLiteに保存されます。"
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "導入前に確認",
        "anchor": "before-you-install"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-it-does"
      },
      {
        "label": "データと制限",
        "anchor": "data-and-limits"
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
            "text": "Open Accountantは、銀行明細を取り込んで支出を分類する、ローカルのOllamaにも対応したターミナル向けオープンソースAI記帳ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "銀行の出力ファイルを渡すとAIが各支払いに分類を付け、お金の使い道を質問できます。"
          }
        ],
        "items": [
          "READMEによると、ChaseとAmerican ExpressのCSVおよび汎用CSVを取り込めます。",
          "二重請求、異常な支出の急増、忘れていた定期支払いを指摘します。",
          "データはローカルのSQLiteに保存し、手元のブラウザで見るダッシュボードも備えます。",
          "バージョン0.11.1は2026年11月8日に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Open Accountantの入手",
        "content": [
          "**macOSまたはLinuxでは `curl -fsSL https://openaccountant.ai/install.sh | sh` を実行し、`wilson` で起動します。** 実行前にスクリプトの内容を確認してください。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[openaccountant.ai](https://openaccountant.ai)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのソースコード](https://github.com/openaccountant/wilson)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[インストールガイド](https://docs.openaccountant.ai/getting-started/installation/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://openaccountant.ai/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://openaccountant.ai/terms)"
          }
        ],
        "note": "ターミナルが必要です。ローカルモデルを使うには[Ollama](https://ollama.com)も導入します。Windows向けのPowerShellコマンドはガイドにあり、リリースにはClaude Desktop用のファイルも含まれます。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "導入前に確認",
        "items": [
          "**ローカル利用は自分で選ぶ：**READMEは9つのモデル提供元を挙げ、多くはクラウドです。`ollama:` のモデルを選べばAIへの要求は手元に残ります。",
          "**有料機能は扱いが異なる：**トップページは銀行データがサーバーに触れないとしていますが、プライバシーポリシーではProプランが匿名化した取引データを分類のため外部で処理するとしています。",
          "**既定モデル：**ページによって挙げられるOllamaの既定モデルが違います。`/model` で確認してください。",
          "**ダッシュボードの複製：**READMEによると、ブラウザ内の取引データの複製は暗号化されません。ディスク暗号化を使ってください。",
          "**運営者：**確認したページには会社名、住所、国の記載がありません。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "Open Accountant"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Open Accountant": "0.11.1"
          },
          {
            "項目": "最終更新",
            "Open Accountant": "2026年11月8日（リリース）"
          },
          {
            "項目": "ライセンス",
            "Open Accountant": "MIT"
          },
          {
            "項目": "対応環境",
            "Open Accountant": "macOS、Linux、Windows、Docker"
          },
          {
            "項目": "AIモデル",
            "Open Accountant": "Ollama、ブラウザ内モデル、クラウドAPI"
          },
          {
            "項目": "価格",
            "Open Accountant": "無料、Proは年99ドル"
          },
          {
            "項目": "操作画面",
            "Open Accountant": "ターミナルとローカルWeb画面"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Open Accountantでできること",
        "content": [
          "**取引を取り込むとモデルが18の支出カテゴリに分け、自然な言葉で質問できます。** カテゴリ別、店舗別、期間別の集計も出せます。",
          "予算、貯蓄目標、CSV・XLSXへの書き出しに対応します。スキルと呼ぶ複数手順の処理で、定期支払いの点検などができます。",
          "Model Context Protocol（MCP）で外部ツールに接続でき、読み取り専用に指定していないツールは呼び出し前に承認を求めます。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "データと制限",
        "content": [
          "**ローカルモデルなら分類は自分の機器で実行されますが、任意機能のいくつかは外部サービスに接続します。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "OpenAI、Anthropic、Googleなどのクラウド提供元には、回答に必要な情報が送られます。",
          "Web検索と、PlaidやMonarchなどを使う銀行同期はオンライン接続です。銀行同期は有料のProプランの機能です。",
          "スキルのリポジトリは44個すべてをMITの無料としていますが、サイトには有料のプレミアムスキルの記載もあります。実行前に料金を確認してください。",
          "利用規約はAIによる分類の正確性を保証せず、プロジェクトは金融助言ではないとしています。申告前に数値を自分で確認するか、税理士に相談してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Accountantと代替ツール",
        "content": [
          "次の2つは、近い用途の自己ホスト型ツールです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Open Accountant",
            "向いている場合": "ターミナルで銀行明細を分析したい",
            "価格": "無料、Proは有料"
          },
          {
            "ツール": "[TaxHacker](/ja/power-local-llm/taxhacker-review)",
            "向いている場合": "レシートや請求書を取引データにしたい",
            "価格": "自己ホストは無料"
          },
          {
            "ツール": "[BankMCP](/ja/power-local-llm/bankmcp-review)",
            "向いている場合": "AIアシスタントに欧州の銀行口座をMCPで読ませたい",
            "価格": "ソフトは無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "どのローカルモデルが使えますか？",
            "a": "プロジェクトのOllamaページは20億〜70億パラメータの小型モデルを勧めており、gemma2:2bは8GBのRAMで動くとしています。より小さいモデルを内蔵で動かす方式はベータ版です。"
          },
          {
            "q": "PDFの明細は読めますか？",
            "a": "確認したページはCSV取り込みを説明し、ドキュメントはOFXとQIFも挙げています。PDF明細への対応は記載が見つからないため、銀行からこれらの形式で出力してください。"
          },
          {
            "q": "Proプランで何が増えますか？",
            "a": "料金ページによると、銀行・暗号資産の同期、プレミアムスキル、優先サポートが加わり、年99ドルまたは月20ドルです。別のページはPlaid同期に異なる価格を示しているので、支払い時に確認してください。"
          },
          {
            "q": "GUIアプリはありますか？",
            "a": "確認したページに専用のデスクトップアプリの記載はありません。操作はターミナルが中心で、手元で動くWebダッシュボードがあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Open Accountantは、ターミナルに慣れ、オープンなライセンスとローカルモデルで支出を自分のPC上で分析したい人に向いています。",
          "留意点は、ローカル提供元の維持は利用者次第であること、運営者の記載がないこと、有料プランが一部のデータをオンラインで処理することです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Open Accountant](https://openaccountant.ai) — 公式サイト",
          "[README](https://github.com/openaccountant/wilson) — 機能、導入、提供元",
          "[Pricing](https://openaccountant.ai/pricing) — 料金プラン",
          "[プライバシーポリシー](https://openaccountant.ai/privacy) — データの扱い",
          "[利用規約](https://openaccountant.ai/terms) — 保証と定期課金",
          "[Ollama](https://openaccountant.ai/integrations/ollama) — ローカル設定とモデル",
          "[Releases](https://github.com/openaccountant/wilson/releases/tag/v0.11.1) — バージョン0.11.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[TaxHacker レビュー](/ja/power-local-llm/taxhacker-review) — レシートと請求書向けの自己ホストアプリ",
          "[BankMCP レビュー](/ja/power-local-llm/bankmcp-review) — MCPでAIに銀行口座をつなぐツール",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-accountant-review-hero-pt.webp",
    "title": "Análise do Open Accountant: contabilidade com IA dos extratos no seu computador",
    "seoTitle": "Open Accountant: análise da contabilidade local com IA",
    "intro": "O Open Accountant é um contador com IA de código aberto que roda no terminal, pelo comando Wilson. Você importa um extrato bancário, ele separa as transações por categoria e você pergunta sobre seus gastos. Esta análise cobre a instalação, os modelos locais, o que pode sair do computador e o custo.",
    "metaDescription": "O Open Accountant é um contador com IA sob licença MIT: importa extratos e categoriza gastos com modelos locais do Ollama. Instalação e limites.",
    "twitterDescription": "Análise do Open Accountant: contador com IA no terminal com opção local via Ollama, o que fica no computador e o que sai. Sem teste prático.",
    "audience": "Para quem se sente à vontade no terminal e quer analisar extratos sem entregá-los a um serviço de contabilidade hospedado.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open accountant análise",
    "targetKeywords": [
      "open accountant análise",
      "open accountant wilson",
      "contabilidade com ia local",
      "contabilidade ollama",
      "categorizar extrato bancário local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Open Accountant é um app de terminal que importa extratos e categoriza seus gastos com o modelo de IA que você escolher, inclusive local pelo Ollama.** O núcleo é gratuito e tem licença MIT; modelos em nuvem e o plano pago são opcionais. A análise se baseia no site, na documentação e no repositório, sem teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Open Accountant funciona sem enviar meus dados bancários para a nuvem?",
        "answer": "Sim, se você ficar em um modelo local. Segundo o README, os dados ficam em um banco SQLite no seu computador e o Ollama não exige chave de API. Provedores em nuvem, busca na web, sincronização bancária e algumas funções pagas enviam dados para fora.",
        "bullets": [
          "Licença MIT; a CLI é gratuita e o Pro custa US$ 99 por ano ou US$ 20 por mês.",
          "Comandos de instalação para macOS, Linux e Windows.",
          "Seus dados ficam em um banco SQLite no seu próprio computador."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-it-does"
      },
      {
        "label": "Dados e limites",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas",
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
        "label": "Leia também",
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
            "text": "O Open Accountant é um contador com IA de código aberto para o terminal que importa extratos e categoriza gastos, com opção local via Ollama."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega a exportação do banco, um modelo de IA rotula cada pagamento e você pergunta para onde foi o dinheiro."
          }
        ],
        "items": [
          "Importa, segundo o README, exportações CSV do Chase e da American Express e CSVs genéricos.",
          "Aponta cobranças duplicadas, picos incomuns e assinaturas esquecidas.",
          "Guarda os dados em um banco SQLite local e oferece um painel no navegador da própria máquina.",
          "A versão 0.11.1 saiu em 8 de novembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Open Accountant",
        "content": [
          "**No macOS ou Linux, rode `curl -fsSL https://openaccountant.ai/install.sh | sh` e inicie com `wilson`.** Leia o script antes de executar."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[openaccountant.ai](https://openaccountant.ai)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código no GitHub](https://github.com/openaccountant/wilson)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Guia de instalação](https://docs.openaccountant.ai/getting-started/installation/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://openaccountant.ai/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos](https://openaccountant.ai/terms)"
          }
        ],
        "note": "É preciso usar o terminal. Para um modelo local, instale também o [Ollama](https://ollama.com). O guia traz um comando do PowerShell para Windows, e as versões publicadas incluem um arquivo para o Claude Desktop."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Local é uma escolha:** o README lista nove provedores de modelos, a maioria em nuvem. Escolha um modelo `ollama:` para manter as solicitações de IA no seu computador.",
          "**Funções pagas são diferentes:** a página inicial diz que os dados bancários nunca passam por um servidor, mas a política de privacidade informa que o plano Pro processa remotamente dados anonimizados de transações para categorizá-los.",
          "**Modelo padrão:** as páginas do projeto citam modelos Ollama diferentes; confira o seu com `/model`.",
          "**Cópia do painel:** segundo o README, a cópia das transações no navegador não é criptografada; use criptografia de disco.",
          "**Quem mantém:** as páginas lidas não informam empresa, endereço nem país."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Item",
          "Open Accountant"
        ],
        "rows": [
          {
            "Item": "Versão",
            "Open Accountant": "0.11.1"
          },
          {
            "Item": "Última atualização",
            "Open Accountant": "8 de novembro de 2026 (versão)"
          },
          {
            "Item": "Licença",
            "Open Accountant": "MIT"
          },
          {
            "Item": "Plataformas",
            "Open Accountant": "macOS, Linux, Windows, Docker"
          },
          {
            "Item": "Modelos de IA",
            "Open Accountant": "Ollama, modelos no navegador ou APIs em nuvem"
          },
          {
            "Item": "Preço",
            "Open Accountant": "Grátis; Pro US$ 99/ano"
          },
          {
            "Item": "Interface",
            "Open Accountant": "Terminal e painel web local"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "O que o Open Accountant faz",
        "content": [
          "**Você importa as transações, o modelo as divide em 18 categorias de gasto e você pergunta em linguagem comum.** Os resumos mostram gastos por categoria, estabelecimento ou período.",
          "Orçamentos, metas de poupança e exportação para CSV ou XLSX estão incluídos. Fluxos chamados skills cuidam de tarefas como revisar assinaturas.",
          "Conecta-se a ferramentas externas pelo Model Context Protocol (MCP) e pede sua aprovação antes de cada chamada, a menos que você marque a ferramenta como somente leitura."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Dados e limites",
        "content": [
          "**Com um modelo local, a categorização roda no seu hardware; várias funções opcionais se conectam a serviços externos.** A PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "Provedores em nuvem como OpenAI, Anthropic ou Google recebem o necessário para responder à sua solicitação.",
          "A busca na web e a sincronização bancária por serviços como Plaid ou Monarch são conexões online; a sincronização faz parte do plano pago Pro.",
          "O repositório de skills apresenta suas 44 skills como gratuitas sob MIT, e o site também descreve skills premium pagas; confira o preço antes de usar.",
          "Os termos não garantem a exatidão da categorização por IA, e o projeto diz não oferecer consultoria financeira. Confira os números ou consulte um contador antes de declarar impostos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Accountant e alternativas",
        "content": [
          "Estas duas ferramentas auto-hospedáveis cobrem tarefas financeiras próximas."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Open Accountant",
            "Escolha se": "Você quer analisar extratos no terminal",
            "Preço": "Grátis; plano Pro pago"
          },
          {
            "Ferramenta": "[TaxHacker](/pt/power-local-llm/taxhacker-review)",
            "Escolha se": "Você quer transformar recibos e faturas em transações",
            "Preço": "Grátis se auto-hospedado"
          },
          {
            "Ferramenta": "[BankMCP](/pt/power-local-llm/bankmcp-review)",
            "Escolha se": "Seu assistente de IA precisa ler contas bancárias europeias via MCP",
            "Preço": "Software gratuito"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais modelos locais posso usar?",
            "a": "A página de Ollama do projeto recomenda modelos pequenos de 2 a 7 bilhões de parâmetros. Segundo ela, o gemma2:2b funciona com 8 GB de RAM. Uma opção embutida com modelos menores está marcada como beta."
          },
          {
            "q": "Ele lê extratos em PDF?",
            "a": "As páginas lidas descrevem a importação de CSV, e a documentação também cita OFX e QIF. Não encontramos menção a extratos em PDF; exporte do seu banco em um desses formatos."
          },
          {
            "q": "O que o plano Pro acrescenta?",
            "a": "Segundo a página de preços, o Pro acrescenta sincronização bancária e de criptomoedas, skills premium e suporte prioritário por US$ 99 por ano ou US$ 20 por mês. Outra página informa um preço diferente para a sincronização Plaid; confirme no pagamento."
          },
          {
            "q": "Existe um app gráfico?",
            "a": "As páginas lidas não citam um app de desktop próprio. O uso é pelo terminal, com um painel web na sua máquina."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Open Accountant serve a quem trabalha no terminal e quer analisar gastos no próprio computador, com licença aberta e modelo local.",
          "As ressalvas: manter o provedor local depende de você, o site não identifica um responsável e o plano pago processa alguns dados online."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Open Accountant](https://openaccountant.ai) — site do projeto",
          "[README](https://github.com/openaccountant/wilson) — funções, instalação, provedores",
          "[Pricing](https://openaccountant.ai/pricing) — planos",
          "[Política de privacidade](https://openaccountant.ai/privacy) — tratamento de dados",
          "[Termos](https://openaccountant.ai/terms) — garantia e assinaturas",
          "[Ollama](https://openaccountant.ai/integrations/ollama) — configuração local e modelos",
          "[Releases](https://github.com/openaccountant/wilson/releases/tag/v0.11.1) — versão 0.11.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[TaxHacker Análise](/pt/power-local-llm/taxhacker-review) — app auto-hospedado para recibos e faturas",
          "[BankMCP Análise](/pt/power-local-llm/bankmcp-review) — contas bancárias para assistentes de IA via MCP",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-accountant-review-hero-ar.webp",
    "title": "مراجعة Open Accountant: محاسبة بالذكاء الاصطناعي لكشوف البنك على حاسوبك",
    "seoTitle": "مراجعة Open Accountant: محاسبة محلية بنماذج Ollama",
    "intro": "‏Open Accountant محاسب ذكاء اصطناعي مفتوح المصدر يعمل في الطرفية تحت الأمر Wilson. تستورد كشف حساب بنكي فيوزّع العمليات على فئات، ثم تسأله عن مصروفاتك. تتناول هذه المراجعة التثبيت والنماذج المحلية والبيانات التي قد تغادر جهازك والتكلفة.",
    "metaDescription": "‏Open Accountant محاسب ذكاء اصطناعي برخصة MIT يستورد كشوف البنك ويصنّف المصروفات بنماذج Ollama المحلية. التثبيت ومسار البيانات والقيود.",
    "twitterDescription": "مراجعة Open Accountant: محاسب في الطرفية مع خيار Ollama المحلي، وما يبقى على جهازك وما يخرج منه. دون اختبار عملي.",
    "audience": "لمن يجيد استخدام الطرفية ويريد تحليل كشوفه دون تسليمها إلى خدمة محاسبة مستضافة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة open accountant",
    "targetKeywords": [
      "مراجعة open accountant",
      "open accountant wilson",
      "محاسبة بالذكاء الاصطناعي محلياً",
      "محاسبة ollama",
      "تصنيف كشف الحساب محلياً"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**‏Open Accountant تطبيق طرفية يستورد كشوف البنك ويصنّف مصروفاتك بنموذج ذكاء اصطناعي تختاره، ومنه نموذج محلي عبر Ollama.** الأساس مجاني برخصة MIT، والنماذج السحابية والخطة المدفوعة اختيارية. تعتمد المراجعة على الموقع والوثائق والمستودع، دون اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل دون إرسال بياناتي البنكية إلى السحابة؟",
        "answer": "نعم إذا التزمت بنموذج محلي. وفق ملف README تُحفظ البيانات في قاعدة SQLite على حاسوبك، ولا يحتاج Ollama إلى مفتاح API. أما المزوّدون السحابيون والبحث على الويب ومزامنة البنك وبعض المزايا المدفوعة فترسل بيانات إلى الخارج.",
        "bullets": [
          "رخصة MIT؛ أداة سطر الأوامر مجانية وخطة Pro بسعر 99 دولاراً سنوياً أو 20 دولاراً شهرياً.",
          "أوامر تثبيت لأنظمة macOS وLinux وWindows.",
          "تُحفظ بياناتك في قاعدة SQLite على حاسوبك."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-it-does"
      },
      {
        "label": "البيانات والقيود",
        "anchor": "data-and-limits"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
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
            "text": "‏Open Accountant محاسب ذكاء اصطناعي مفتوح المصدر للطرفية يستورد كشوف البنك ويصنّف المصروفات مع خيار Ollama المحلي."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه ملفاً صدّرته من البنك، فيضع نموذج الذكاء الاصطناعي فئة لكل دفعة، ثم تسأل أين ذهب المال."
          }
        ],
        "items": [
          "يستورد وفق README ملفات CSV من Chase وAmerican Express وملفات CSV العامة.",
          "ينبّه إلى الخصومات المكررة والارتفاعات غير المعتادة والاشتراكات المنسية.",
          "يحفظ البيانات في قاعدة SQLite محلية ويوفّر لوحة تحكم في متصفح جهازك.",
          "صدر الإصدار 0.11.1 في 8 نوفمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Open Accountant",
        "content": [
          "**على macOS أو Linux شغّل `curl -fsSL https://openaccountant.ai/install.sh | sh` ثم ابدأ بالأمر `wilson`.** اقرأ السكربت قبل تشغيله."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[openaccountant.ai](https://openaccountant.ai)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة على GitHub](https://github.com/openaccountant/wilson)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[دليل التثبيت](https://docs.openaccountant.ai/getting-started/installation/)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://openaccountant.ai/privacy)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[الشروط](https://openaccountant.ai/terms)"
          }
        ],
        "note": "تحتاج إلى الطرفية. ولنموذج محلي ثبّت أيضاً [Ollama](https://ollama.com). يتضمن الدليل أمر PowerShell لنظام Windows، وتشمل الإصدارات ملفاً لتطبيق Claude Desktop."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**التشغيل المحلي اختيارك:** يذكر README تسعة مزوّدين للنماذج معظمهم سحابيون. اختر نموذج `ollama:` لتبقى طلبات الذكاء الاصطناعي على حاسوبك.",
          "**المزايا المدفوعة مختلفة:** تقول الصفحة الرئيسية إن بياناتك البنكية لا تمر بأي خادم، بينما تذكر سياسة الخصوصية أن خطة Pro تعالج بيانات عمليات مُجهَّلة عن بُعد لتصنيفها.",
          "**النموذج الافتراضي:** تذكر صفحات المشروع نماذج Ollama افتراضية مختلفة؛ تحقق من نموذجك بالأمر `/model`.",
          "**نسخة لوحة التحكم:** وفق README نسخة عملياتك في المتصفح غير مشفّرة؛ فعّل تشفير القرص.",
          "**الجهة المشغّلة:** لا تذكر الصفحات التي قرأناها شركة ولا عنواناً ولا بلداً."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Open Accountant"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Open Accountant": "0.11.1"
          },
          {
            "الخاصية": "آخر تحديث",
            "Open Accountant": "8 نوفمبر 2026 (إصدار)"
          },
          {
            "الخاصية": "الرخصة",
            "Open Accountant": "MIT"
          },
          {
            "الخاصية": "المنصات",
            "Open Accountant": "macOS وLinux وWindows وDocker"
          },
          {
            "الخاصية": "نماذج الذكاء الاصطناعي",
            "Open Accountant": "Ollama أو نماذج في المتصفح أو واجهات سحابية"
          },
          {
            "الخاصية": "السعر",
            "Open Accountant": "مجاني؛ Pro بسعر 99 دولاراً سنوياً"
          },
          {
            "الخاصية": "الواجهة",
            "Open Accountant": "الطرفية ولوحة ويب محلية"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "ماذا يفعل Open Accountant",
        "content": [
          "**تستورد العمليات فيوزعها النموذج على 18 فئة إنفاق، وتسأل عنها بلغة عادية.** تعرض الملخصات الإنفاق حسب الفئة أو التاجر أو الفترة.",
          "يشمل الميزانيات وأهداف الادخار والتصدير إلى CSV أو XLSX. وتتولى مسارات متعددة الخطوات تُسمى skills مهام مثل مراجعة الاشتراكات.",
          "يتصل بأدوات خارجية عبر Model Context Protocol ‏(MCP)، ويطلب موافقتك قبل كل استدعاء ما لم تُعرِّف الأداة على أنها للقراءة فقط."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "البيانات والقيود",
        "content": [
          "**مع نموذج محلي يجري التصنيف على عتادك، وتتصل مزايا اختيارية عدة بخدمات خارجية.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يتلقى المزوّدون السحابيون مثل OpenAI وAnthropic وGoogle ما يلزم للرد على طلبك.",
          "البحث على الويب ومزامنة البنك عبر خدمات مثل Plaid أو Monarch اتصالات عبر الإنترنت؛ والمزامنة ضمن خطة Pro المدفوعة.",
          "يصف مستودع المهارات مهاراته الأربع والأربعين بأنها مجانية برخصة MIT، بينما يذكر الموقع أيضاً مهارات متقدمة مدفوعة؛ تحقق من السعر قبل تشغيلها.",
          "لا تضمن الشروط دقة التصنيف بالذكاء الاصطناعي، ويقول المشروع إنه لا يقدم مشورة مالية. راجع الأرقام بنفسك أو استشر محاسباً قبل تقديم الإقرار الضريبي."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "‏Open Accountant وبدائله",
        "content": [
          "تغطي هاتان الأداتان القابلتان للاستضافة الذاتية مهام مالية قريبة."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Open Accountant",
            "اخترها إذا": "أردت تحليل كشوف البنك في الطرفية",
            "السعر": "مجاني؛ خطة Pro مدفوعة"
          },
          {
            "الأداة": "[TaxHacker](/ar/power-local-llm/taxhacker-review)",
            "اخترها إذا": "أردت تحويل الإيصالات والفواتير إلى عمليات",
            "السعر": "مجاني عند الاستضافة الذاتية"
          },
          {
            "الأداة": "[BankMCP](/ar/power-local-llm/bankmcp-review)",
            "اخترها إذا": "أردت أن يقرأ مساعدك الذكي حسابات بنكية أوروبية عبر MCP",
            "السعر": "برنامج مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "ما النماذج المحلية التي يمكنني استخدامها؟",
            "a": "توصي صفحة Ollama في المشروع بنماذج صغيرة من 2 إلى 7 مليارات معامل، وتقول إن gemma2:2b يعمل بذاكرة 8 غيغابايت. وهناك خيار مدمج بنماذج أصغر موسوم بأنه تجريبي."
          },
          {
            "q": "هل يقرأ كشوف PDF؟",
            "a": "تصف الصفحات التي قرأناها استيراد CSV، وتذكر الوثائق أيضاً ملفات OFX وQIF. لم نجد ذكراً لكشوف PDF، فصدّرها من بنكك بإحدى هذه الصيغ."
          },
          {
            "q": "ماذا تضيف خطة Pro؟",
            "a": "وفق صفحة الأسعار تضيف Pro مزامنة البنك والعملات المشفرة ومهارات متقدمة ودعماً ذا أولوية بسعر 99 دولاراً سنوياً أو 20 دولاراً شهرياً. وتذكر صفحة أخرى سعراً مختلفاً لمزامنة Plaid، فتأكد عند الدفع."
          },
          {
            "q": "هل يوجد تطبيق رسومي؟",
            "a": "لا تذكر الصفحات التي قرأناها تطبيق سطح مكتب مستقلاً. الاستخدام في الطرفية، مع لوحة ويب تعمل على جهازك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Open Accountant من يعمل في الطرفية ويريد تحليل مصروفاته على حاسوبه برخصة مفتوحة ونموذج محلي.",
          "التحفظات: الإبقاء على مزوّد محلي مسؤوليتك، ولا يذكر الموقع جهة مشغّلة، وتعالج الخطة المدفوعة بعض البيانات عبر الإنترنت."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Open Accountant](https://openaccountant.ai) — موقع المشروع",
          "[README](https://github.com/openaccountant/wilson) — المزايا والتثبيت والمزوّدون",
          "[Pricing](https://openaccountant.ai/pricing) — الخطط",
          "[سياسة الخصوصية](https://openaccountant.ai/privacy) — التعامل مع البيانات",
          "[الشروط](https://openaccountant.ai/terms) — الضمان والاشتراكات",
          "[Ollama](https://openaccountant.ai/integrations/ollama) — الإعداد المحلي والنماذج",
          "[Releases](https://github.com/openaccountant/wilson/releases/tag/v0.11.1) — الإصدار 0.11.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[TaxHacker مراجعة](/ar/power-local-llm/taxhacker-review) — تطبيق مستضاف ذاتياً للإيصالات والفواتير",
          "[BankMCP مراجعة](/ar/power-local-llm/bankmcp-review) — حسابات بنكية لمساعدي الذكاء الاصطناعي عبر MCP",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلية"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-accountant-review-hero-zh.webp",
    "title": "Open Accountant 评测：在自己电脑上处理银行流水的 AI 记账工具",
    "seoTitle": "Open Accountant 评测：本地 AI 记账工具",
    "intro": "Open Accountant 是一款在终端运行的开源 AI 记账工具，命令名为 Wilson。导入银行流水后，它会把交易归类，你可以就支出提问。本评测介绍安装、本地模型、可能离开电脑的数据以及费用。",
    "metaDescription": "Open Accountant 是采用 MIT 许可的 AI 记账工具，可导入银行流水，并用本地 Ollama 模型为支出分类。本文介绍安装方法、数据去向与使用限制。",
    "twitterDescription": "Open Accountant 评测：支持本地 Ollama 的终端 AI 记账工具，哪些数据留在本机、哪些会发出。未做实机测试。",
    "audience": "适合熟悉终端、希望分析银行流水但不想交给托管记账服务的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open accountant 评测",
    "targetKeywords": [
      "open accountant 评测",
      "open accountant wilson",
      "本地 AI 记账",
      "ollama 记账",
      "银行流水 本地分类"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Open Accountant 是一款终端应用，可导入银行流水，并用你选择的 AI 模型（包括通过 Ollama 运行的本地模型）为支出分类。** 核心免费且采用 MIT 许可，云端模型和付费版均为可选。本评测依据官网、文档和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "能否在不把银行数据发到云端的情况下使用？",
        "answer": "只要一直使用本地模型即可。README 称数据保存在你电脑上的 SQLite 数据库中，Ollama 无需 API 密钥。云端模型服务、网页搜索、银行同步和部分付费功能会把数据发到外部。",
        "bullets": [
          "MIT 许可；CLI 免费，Pro 版每年 99 美元或每月 20 美元。",
          "提供适用于 macOS、Linux 和 Windows 的安装命令。",
          "数据保存在你自己电脑上的 SQLite 数据库中。"
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-it-does"
      },
      {
        "label": "数据与限制",
        "anchor": "data-and-limits"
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
            "text": "Open Accountant 是一款终端里的开源 AI 记账工具，可导入银行流水并为支出分类，支持本地 Ollama。"
          },
          {
            "type": "plain-terms",
            "text": "把银行导出的文件交给它，AI 模型给每笔付款打上类别，你就能问钱花到哪里了。"
          }
        ],
        "items": [
          "据 README，可导入 Chase、American Express 的 CSV 以及通用 CSV。",
          "标出重复扣款、异常支出高峰和遗忘的订阅。",
          "数据存于本地 SQLite 数据库，并提供在本机浏览器查看的仪表板。",
          "0.11.1 版于 2026年11月8日发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Open Accountant",
        "content": [
          "**在 macOS 或 Linux 上运行 `curl -fsSL https://openaccountant.ai/install.sh | sh`，然后用 `wilson` 启动。** 运行前请先阅读脚本。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[openaccountant.ai](https://openaccountant.ai)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 源代码](https://github.com/openaccountant/wilson)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装指南](https://docs.openaccountant.ai/getting-started/installation/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://openaccountant.ai/privacy)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://openaccountant.ai/terms)"
          }
        ],
        "note": "需要使用终端。使用本地模型还需安装 [Ollama](https://ollama.com)。安装指南给出了 Windows 的 PowerShell 命令，发布版本中还包含供 Claude Desktop 使用的文件。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**本地运行需要自己选择：**README 列出九家模型服务，多数为云端。选择 `ollama:` 模型，AI 请求才会留在本机。",
          "**付费功能不同：**首页称银行数据从不经过服务器，而隐私政策说明 Pro 版会在远端处理匿名化交易数据以做分类。",
          "**默认模型：**项目各页面给出的 Ollama 默认模型不一致，请用 `/model` 查看。",
          "**仪表板副本：**README 称浏览器中的交易副本未加密，请启用全盘加密。",
          "**运营方：**所查页面未写明公司、地址或国家。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "Open Accountant"
        ],
        "rows": [
          {
            "项目": "版本",
            "Open Accountant": "0.11.1"
          },
          {
            "项目": "最近更新",
            "Open Accountant": "2026年11月8日（版本发布）"
          },
          {
            "项目": "许可证",
            "Open Accountant": "MIT"
          },
          {
            "项目": "支持平台",
            "Open Accountant": "macOS、Linux、Windows、Docker"
          },
          {
            "项目": "AI 模型",
            "Open Accountant": "Ollama、浏览器内模型或云端 API"
          },
          {
            "项目": "价格",
            "Open Accountant": "免费；Pro 每年 99 美元"
          },
          {
            "项目": "操作界面",
            "Open Accountant": "终端与本地网页仪表板"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Open Accountant 能做什么",
        "content": [
          "**导入交易后，模型将其分入 18 个支出类别，你可以用日常语言提问。** 汇总可按类别、商户或时间段拆分支出。",
          "内置预算、储蓄目标以及 CSV、XLSX 导出。名为 skills 的多步流程可完成订阅核查等任务。",
          "可通过 Model Context Protocol（MCP）连接外部工具；除非标记为只读，每次调用前都会征求你的同意。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "数据与限制",
        "content": [
          "**使用本地模型时分类在你的硬件上运行，但若干可选功能会连接外部服务。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "OpenAI、Anthropic、Google 等云端服务会收到回答请求所需的内容。",
          "网页搜索以及通过 Plaid、Monarch 等服务的银行同步都是在线连接；银行同步属于付费 Pro 版。",
          "skills 仓库称其 44 项技能以 MIT 免费提供，而官网还提到付费高级技能；运行前请确认价格。",
          "服务条款不保证 AI 分类的准确性，项目也声明不提供财务建议。报税前请自行核对数字或咨询会计师。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Accountant 与替代工具",
        "content": [
          "下面两款自托管工具处理相近的财务任务。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Open Accountant",
            "适合场景": "想在终端分析银行流水",
            "价格": "免费；Pro 版收费"
          },
          {
            "工具": "[TaxHacker](/zh/power-local-llm/taxhacker-review)",
            "适合场景": "想把收据和发票变成交易记录",
            "价格": "自托管免费"
          },
          {
            "工具": "[BankMCP](/zh/power-local-llm/bankmcp-review)",
            "适合场景": "想让 AI 助手通过 MCP 读取欧洲银行账户",
            "价格": "软件免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以用哪些本地模型？",
            "a": "项目的 Ollama 页面推荐 20 亿到 70 亿参数的小模型，并称 gemma2:2b 在 8 GB 内存上可用。另有内置运行更小模型的方式，标注为测试版。"
          },
          {
            "q": "能读取 PDF 流水吗？",
            "a": "所查页面介绍了 CSV 导入，文档还提到 OFX 和 QIF 文件。未找到支持 PDF 流水的说明，请从银行导出上述格式。"
          },
          {
            "q": "Pro 版增加了什么？",
            "a": "据价格页面，Pro 版增加银行和加密货币同步、高级技能和优先支持，每年 99 美元或每月 20 美元。另一页面给出的 Plaid 同步价格不同，请在付款时确认。"
          },
          {
            "q": "有图形界面应用吗？",
            "a": "所查页面未提到独立的桌面应用。主要在终端操作，另有在本机运行的网页仪表板。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Open Accountant 适合习惯终端、希望用开放许可和本地模型在自己电脑上分析支出的人。",
          "需要留意：是否保持本地服务由你决定，网站未写明运营方，付费版会在线处理部分数据。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Open Accountant](https://openaccountant.ai) — 项目官网",
          "[README](https://github.com/openaccountant/wilson) — 功能、安装与模型服务",
          "[Pricing](https://openaccountant.ai/pricing) — 价格方案",
          "[隐私政策](https://openaccountant.ai/privacy) — 数据处理",
          "[服务条款](https://openaccountant.ai/terms) — 担保与订阅",
          "[Ollama](https://openaccountant.ai/integrations/ollama) — 本地配置与模型",
          "[Releases](https://github.com/openaccountant/wilson/releases/tag/v0.11.1) — 0.11.1 版"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[TaxHacker 评测](/zh/power-local-llm/taxhacker-review) — 处理收据和发票的自托管应用",
          "[BankMCP 评测](/zh/power-local-llm/bankmcp-review) — 通过 MCP 为 AI 助手连接银行账户",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-accountant-review-hero-ko.webp",
    "title": "Open Accountant 리뷰: 은행 명세서를 내 PC에서 처리하는 AI 장부 도구",
    "seoTitle": "Open Accountant 리뷰: 로컬 AI 장부 도구",
    "intro": "Open Accountant는 터미널에서 실행하는 오픈소스 AI 장부 도구로, 명령어 이름은 Wilson입니다. 은행 명세서를 가져오면 거래를 분류하고 지출에 대해 질문할 수 있습니다. 이 리뷰는 설치, 로컬 모델, 밖으로 나갈 수 있는 데이터, 비용을 다룹니다.",
    "metaDescription": "Open Accountant는 MIT 라이선스의 AI 장부 도구입니다. 은행 명세서를 가져와 로컬 Ollama 모델로 지출을 분류합니다. 설치법과 데이터 흐름, 한계를 정리했습니다.",
    "twitterDescription": "Open Accountant 리뷰: 로컬 Ollama를 선택할 수 있는 터미널 AI 장부. 내 PC에 남는 것과 나가는 것. 직접 사용 테스트는 하지 않았습니다.",
    "audience": "터미널에 익숙하고, 명세서를 호스팅형 회계 서비스에 맡기지 않고 분석하려는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open accountant 리뷰",
    "targetKeywords": [
      "open accountant 리뷰",
      "open accountant wilson",
      "로컬 AI 가계부",
      "ollama 장부",
      "은행 명세서 로컬 분류"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Open Accountant는 은행 명세서를 가져와 Ollama를 통한 로컬 모델을 포함해 원하는 AI 모델로 지출을 분류하는 터미널 앱입니다.** 핵심 기능은 MIT 라이선스로 무료이며, 클라우드 모델과 유료 요금제는 선택 사항입니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 했고 직접 사용 테스트는 하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "은행 데이터를 클라우드로 보내지 않고 쓸 수 있나요?",
        "answer": "로컬 모델만 사용하면 가능합니다. README에 따르면 데이터는 내 컴퓨터의 SQLite 데이터베이스에 저장되고 Ollama는 API 키가 필요 없습니다. 클라우드 모델 제공사, 웹 검색, 은행 동기화, 일부 유료 기능은 데이터를 외부로 보냅니다.",
        "bullets": [
          "MIT 라이선스. CLI는 무료, Pro는 연 99달러 또는 월 20달러.",
          "macOS, Linux, Windows용 설치 명령 제공.",
          "데이터는 내 컴퓨터의 SQLite 데이터베이스에 저장됩니다."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치하기",
        "anchor": "get-it"
      },
      {
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-it-does"
      },
      {
        "label": "데이터와 한계",
        "anchor": "data-and-limits"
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
            "text": "Open Accountant는 은행 명세서를 가져와 지출을 분류하며 로컬 Ollama를 지원하는 터미널용 오픈소스 AI 장부 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "은행에서 내보낸 파일을 주면 AI 모델이 결제마다 분류를 붙이고, 돈이 어디로 갔는지 물어볼 수 있습니다."
          }
        ],
        "items": [
          "README에 따르면 Chase, American Express의 CSV와 일반 CSV를 가져옵니다.",
          "중복 결제, 비정상적인 지출 급증, 잊고 있던 구독을 알려 줍니다.",
          "데이터를 로컬 SQLite에 저장하고 내 PC의 브라우저에서 보는 대시보드를 제공합니다.",
          "0.11.1 버전은 2026년 11월 8일에 출시되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Open Accountant 설치하기",
        "content": [
          "**macOS나 Linux에서는 `curl -fsSL https://openaccountant.ai/install.sh | sh`를 실행한 뒤 `wilson`으로 시작합니다.** 실행 전에 스크립트를 읽어 보세요."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[openaccountant.ai](https://openaccountant.ai)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub 소스 코드](https://github.com/openaccountant/wilson)"
          },
          {
            "항목": "설치 안내",
            "링크": "[설치 안내](https://docs.openaccountant.ai/getting-started/installation/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://openaccountant.ai/privacy)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관](https://openaccountant.ai/terms)"
          }
        ],
        "note": "터미널이 필요합니다. 로컬 모델을 쓰려면 [Ollama](https://ollama.com)도 설치하세요. 안내 문서에 Windows용 PowerShell 명령이 있고, 릴리스에는 Claude Desktop용 파일도 포함됩니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**로컬 실행은 직접 선택해야 합니다:** README에는 모델 제공사 아홉 곳이 있고 대부분 클라우드입니다. `ollama:` 모델을 고르면 AI 요청이 내 컴퓨터에 남습니다.",
          "**유료 기능은 다릅니다:** 첫 화면은 은행 데이터가 서버를 거치지 않는다고 하지만, 개인정보 처리방침은 Pro 요금제가 분류를 위해 익명화한 거래 데이터를 원격에서 처리한다고 밝힙니다.",
          "**기본 모델:** 프로젝트 페이지마다 Ollama 기본 모델이 다르게 적혀 있으니 `/model`로 확인하세요.",
          "**대시보드 사본:** README에 따르면 브라우저의 거래 사본은 암호화되지 않습니다. 디스크 암호화를 사용하세요.",
          "**운영 주체:** 확인한 페이지에는 회사, 주소, 국가가 없습니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Open Accountant"
        ],
        "rows": [
          {
            "항목": "버전",
            "Open Accountant": "0.11.1"
          },
          {
            "항목": "최근 업데이트",
            "Open Accountant": "2026년 11월 8일(릴리스)"
          },
          {
            "항목": "라이선스",
            "Open Accountant": "MIT"
          },
          {
            "항목": "플랫폼",
            "Open Accountant": "macOS, Linux, Windows, Docker"
          },
          {
            "항목": "AI 모델",
            "Open Accountant": "Ollama, 브라우저 내 모델 또는 클라우드 API"
          },
          {
            "항목": "가격",
            "Open Accountant": "무료, Pro 연 99달러"
          },
          {
            "항목": "인터페이스",
            "Open Accountant": "터미널과 로컬 웹 대시보드"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Open Accountant가 하는 일",
        "content": [
          "**거래를 가져오면 모델이 18개 지출 범주로 나누고, 일상 언어로 질문할 수 있습니다.** 범주, 가맹점, 기간별 지출 요약을 제공합니다.",
          "예산, 저축 목표, CSV·XLSX 내보내기가 포함됩니다. skills라는 여러 단계의 작업으로 구독 점검 등을 할 수 있습니다.",
          "Model Context Protocol(MCP)로 외부 도구에 연결하며, 읽기 전용으로 지정하지 않은 도구는 호출 전에 승인을 요청합니다."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "데이터와 한계",
        "content": [
          "**로컬 모델을 쓰면 분류는 내 하드웨어에서 실행되지만, 여러 선택 기능은 외부 서비스에 연결됩니다.** PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "items": [
          "OpenAI, Anthropic, Google 같은 클라우드 제공사는 요청에 답하는 데 필요한 내용을 받습니다.",
          "웹 검색과 Plaid, Monarch 등을 통한 은행 동기화는 온라인 연결이며, 은행 동기화는 유료 Pro 기능입니다.",
          "skills 저장소는 44개 스킬을 MIT 무료로 소개하지만 웹사이트에는 유료 프리미엄 스킬도 있으니 실행 전에 가격을 확인하세요.",
          "약관은 AI 분류의 정확성을 보증하지 않으며, 프로젝트는 재무 자문이 아니라고 밝힙니다. 세금 신고 전에 수치를 직접 확인하거나 세무사와 상담하세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Accountant와 대안",
        "content": [
          "다음 두 가지 셀프 호스팅 도구는 비슷한 금융 작업을 다룹니다."
        ],
        "columns": [
          "도구",
          "선택 기준",
          "가격"
        ],
        "rows": [
          {
            "도구": "Open Accountant",
            "선택 기준": "터미널에서 은행 명세서를 분석하려는 경우",
            "가격": "무료, Pro는 유료"
          },
          {
            "도구": "[TaxHacker](/ko/power-local-llm/taxhacker-review)",
            "선택 기준": "영수증과 청구서를 거래 기록으로 만들려는 경우",
            "가격": "셀프 호스팅 무료"
          },
          {
            "도구": "[BankMCP](/ko/power-local-llm/bankmcp-review)",
            "선택 기준": "AI 비서가 MCP로 유럽 은행 계좌를 읽게 하려는 경우",
            "가격": "무료 소프트웨어"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "어떤 로컬 모델을 쓸 수 있나요?",
            "a": "프로젝트의 Ollama 페이지는 매개변수 20억~70억 개의 작은 모델을 권장하며, gemma2:2b는 RAM 8GB에서 동작한다고 적습니다. 더 작은 모델을 내장 실행하는 방식은 베타입니다."
          },
          {
            "q": "PDF 명세서도 읽나요?",
            "a": "확인한 페이지는 CSV 가져오기를 설명하고 문서는 OFX와 QIF도 언급합니다. PDF 명세서 지원 설명은 찾지 못했으니 은행에서 위 형식으로 내보내세요."
          },
          {
            "q": "Pro 요금제에는 무엇이 추가되나요?",
            "a": "가격 페이지에 따르면 은행·암호화폐 동기화, 프리미엄 스킬, 우선 지원이 연 99달러 또는 월 20달러에 추가됩니다. 다른 페이지는 Plaid 동기화 가격을 다르게 표시하므로 결제할 때 확인하세요."
          },
          {
            "q": "그래픽 앱이 있나요?",
            "a": "확인한 페이지에는 별도의 데스크톱 앱이 없습니다. 주로 터미널에서 쓰고, 내 PC에서 실행되는 웹 대시보드가 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Open Accountant는 터미널에 익숙하고 개방형 라이선스와 로컬 모델로 내 컴퓨터에서 지출을 분석하려는 사람에게 맞습니다.",
          "유의할 점: 로컬 제공사를 유지하는 것은 사용자 몫이고, 운영 주체가 적혀 있지 않으며, 유료 요금제는 일부 데이터를 온라인에서 처리합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Open Accountant](https://openaccountant.ai) — 프로젝트 웹사이트",
          "[README](https://github.com/openaccountant/wilson) — 기능, 설치, 제공사",
          "[Pricing](https://openaccountant.ai/pricing) — 요금제",
          "[개인정보 처리방침](https://openaccountant.ai/privacy) — 데이터 처리",
          "[이용약관](https://openaccountant.ai/terms) — 보증과 구독",
          "[Ollama](https://openaccountant.ai/integrations/ollama) — 로컬 설정과 모델",
          "[Releases](https://github.com/openaccountant/wilson/releases/tag/v0.11.1) — 0.11.1 버전"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[TaxHacker 리뷰](/ko/power-local-llm/taxhacker-review) — 영수증과 청구서용 셀프 호스팅 앱",
          "[BankMCP 리뷰](/ko/power-local-llm/bankmcp-review) — MCP로 AI 비서에 은행 계좌 연결",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 다른 로컬 AI 도구"
        ]
      }
    }
  },
}
