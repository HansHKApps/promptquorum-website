// OfinTech Desk Review
// Slug: ofintech-desk-review
// Facts read 2027-01-02 from ofintech.ai (home, /pricing, /privacy, /terms) and github.com/OfinTech/ofinTech-Desk (README, docs, v1.7.0 release notes). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2027-01-02). HQ flag US (privacy policy: OFIN INC, Delaware).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://ofintech.ai",
    "nugget": {
      "angle": "figures traced to their source",
      "fact": "The README says each new figure in a filled file is matched to its source and figures without one are highlighted.",
      "sourceUrl": "https://github.com/OfinTech/ofinTech-Desk",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ofintech-desk-review-hero-en.webp",
    "title": "OfinTech Desk Review: Finance AI That Shows Where Figures Come From",
    "seoTitle": "OfinTech Desk Review: Finance AI With Sourced Figures",
    "intro": "OfinTech Desk is an open-source workspace for finance and accounting teams. It reads ledgers, spreadsheets and documents, calculates in code and links figures back to their source. This review covers installation, local models, data flow, price and limits.",
    "metaDescription": "OfinTech Desk is an Apache-2.0 finance workspace that traces figures to their source and works with Ollama or LM Studio. Setup, data flow and limits.",
    "twitterDescription": "OfinTech Desk review: open-source finance AI with sourced figures and a local model option. Not hands-on tested.",
    "audience": "Finance and accounting staff who want answers from their own ledgers on a computer or server they control.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ofintech desk review",
    "targetKeywords": [
      "ofintech desk review",
      "ofintech desk",
      "local ai accounting",
      "ofintech ollama",
      "finance ai open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OfinTech Desk is a finance workspace that answers questions from your own ledger and shows which entries stand behind a figure.** It is open source under Apache-2.0 and accepts a local model through Ollama or LM Studio. This review rests on the website, documentation and repository; we did not test the app.",
    "quickAnswerTop": {
      "en": {
        "question": "Can OfinTech Desk run with a local model?",
        "answer": "Yes. The README lists Ollama and LM Studio beside cloud providers that use your own key, and the choice is made per workspace, conversation or workflow step.",
        "bullets": [
          "Installers for Windows, Linux and Apple silicon Macs.",
          "The desktop engine keeps its data on your computer.",
          "Running it yourself costs nothing; hosted plans are paid."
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
            "text": "OfinTech Desk is an open-source AI workspace for finance teams that traces figures to their source and can use a local model."
          },
          {
            "type": "plain-terms",
            "text": "You load your books, ask a question in normal words and can click through to the entries behind the answer."
          }
        ],
        "items": [
          "Sums and statements are calculated by the program rather than by the model, according to the README.",
          "It fills your own Excel and Word files and highlights figures that have no source.",
          "Actions that send something or edit your own files wait for a person’s approval.",
          "Release 1.7.0 appeared on 29 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get OfinTech Desk",
        "content": [
          "**Download the installer for your system from the release page, or run the Team Server with Docker.** The one-line server script should be read before you run it."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://ofintech.ai)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/OfinTech/ofinTech-Desk)"
          },
          {
            "Item": "Installation guide",
            "Link": "[v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://ofintech.ai/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms](https://ofintech.ai/terms)"
          }
        ],
        "note": "The release notes say the installers are not code-signed, so macOS and Windows will block or warn at first launch. The macOS build is for Apple silicon only."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Two ways to use it:** you can run the open-source app yourself or sign up for the hosted service. The privacy policy covers the hosted service, not a copy you run.",
          "**Cloud models send data out:** with a cloud provider, what is needed to answer is sent there. The project says IBANs and card numbers are masked first, and an owner can seal a workspace so that data stays inside.",
          "**Accounting is read-only:** connectors do not post entries and the README says there is no live bank connection.",
          "**Young project:** the repository was created in November 2026, and the README says its accounting connectors were tested against mocked responses.",
          "**Not advice:** the project calls tax and accounting output general guidance and claims no certification. Check every figure and ask a qualified accountant before you file anything."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "OfinTech Desk"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "OfinTech Desk": "1.7.0"
          },
          {
            "Attribute": "Last updated",
            "OfinTech Desk": "2 January 2027 (code); release 29 December 2026"
          },
          {
            "Attribute": "Licence",
            "OfinTech Desk": "Apache-2.0"
          },
          {
            "Attribute": "Platforms",
            "OfinTech Desk": "Windows, macOS (Apple silicon), Linux, Docker"
          },
          {
            "Attribute": "AI models",
            "OfinTech Desk": "Ollama, LM Studio or cloud APIs"
          },
          {
            "Attribute": "Price",
            "OfinTech Desk": "Free to self-host; hosted plans"
          },
          {
            "Attribute": "Interface",
            "OfinTech Desk": "Desktop app and web"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "What OfinTech Desk Does",
        "content": [
          "**You import a general ledger as Excel or CSV, or connect a supported accounting system, and ask about it in plain language.** Supported connections include QuickBooks Online, Zoho Books, Xero and Odoo.",
          "It also prepares a month-end close, forecasts cash and reports standard financial ratios. Proposed entries are exported for a person to import.",
          "Agents can run on a schedule; the README says work that would change or send something waits for a person."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Data and Limits",
        "content": [
          "**A copy you run yourself is not covered by the hosted service’s privacy policy, and the policy says OFIN INC does not receive its data.** PromptQuorum did not inspect the network traffic."
        ],
        "items": [
          "Connected services such as email, Google Drive or messaging apps are online connections that you set up yourself.",
          "The hosted service is run on servers in Saudi Arabia, according to the privacy policy.",
          "The company behind it is OFIN INC, registered in Delaware, with a subsidiary in Riyadh."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OfinTech Desk vs. Alternatives",
        "content": [
          "These open-source tools cover neighbouring money jobs."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "OfinTech Desk",
            "Pick it when": "You want statements, drill-down and approvals for a team",
            "Price": "Free to self-host; paid hosting"
          },
          {
            "Tool": "[Open Accountant](/power-local-llm/open-accountant-review)",
            "Pick it when": "You want to sort bank statements in a terminal",
            "Price": "Free; paid Pro tier"
          },
          {
            "Tool": "[TaxHacker](/power-local-llm/taxhacker-review)",
            "Pick it when": "You want receipts and invoices turned into transactions",
            "Price": "Free to self-host"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What does the hosted version cost?",
            "a": "The pricing page lists a free plan, Team at $99 a month, Business at $249 a month and Enterprise by agreement. Check the page for current limits."
          },
          {
            "q": "Does it book entries into my accounting system?",
            "a": "No. The README says connectors read data and that approved entries become a journal file for you to import."
          },
          {
            "q": "Which local model do I need?",
            "a": "We found no model or size named by the maker. Try your own model on a copy of your data and check the answers."
          },
          {
            "q": "Can it read scanned documents?",
            "a": "The README says search reads scans with built-in OCR. Desktop OCR from source needs Tesseract installed."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OfinTech Desk suits finance teams that want to see the entries behind an answer and keep the work on their own hardware.",
          "The points to weigh: the project is young, installers are unsigned, and its output is guidance that a qualified person should check."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OfinTech Desk](https://ofintech.ai) — project website",
          "[README](https://github.com/OfinTech/ofinTech-Desk) — features, setup and stated limits",
          "[Release v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0) — downloads and signing note",
          "[Data boundaries](https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/DATA_BOUNDARIES.md) — what stays inside",
          "[Pricing](https://ofintech.ai/pricing) — hosted plans",
          "[Privacy policy](https://ofintech.ai/privacy) — hosted service data handling"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Open Accountant Review](/power-local-llm/open-accountant-review) — terminal bookkeeping with a local option",
          "[TaxHacker Review](/power-local-llm/taxhacker-review) — self-hosted receipts and invoices",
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
    "heroImage": "/images/ofintech-desk-review-hero-de.webp",
    "title": "OfinTech Desk Test: Finanz-KI, die die Herkunft von Zahlen zeigt",
    "seoTitle": "OfinTech Desk Test: Finanz-KI mit belegten Zahlen",
    "intro": "OfinTech Desk ist ein quelloffener Arbeitsbereich für Finanz- und Buchhaltungsteams. Er liest Hauptbücher, Tabellen und Dokumente, rechnet im Programmcode und verknüpft Zahlen mit ihrer Quelle. Dieser Test behandelt Installation, lokale Modelle, Datenfluss, Preis und Grenzen.",
    "metaDescription": "OfinTech Desk ist ein Finanz-Arbeitsbereich unter Apache-2.0, der Zahlen bis zur Quelle verfolgt und mit Ollama oder LM Studio läuft. Mit Grenzen.",
    "twitterDescription": "OfinTech Desk im Test: quelloffene Finanz-KI mit belegten Zahlen und lokaler Modelloption. Ohne Praxistest.",
    "audience": "Für Finanz- und Buchhaltungsmitarbeitende, die Antworten aus eigenen Hauptbüchern auf selbst kontrollierten Rechnern wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ofintech desk test",
    "targetKeywords": [
      "ofintech desk test",
      "ofintech desk",
      "lokale ki buchhaltung",
      "ofintech ollama",
      "finanz ki open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OfinTech Desk ist ein Finanz-Arbeitsbereich, der Fragen aus Ihrem eigenen Hauptbuch beantwortet und zeigt, welche Buchungen hinter einer Zahl stehen.** Er ist unter Apache-2.0 quelloffen und akzeptiert ein lokales Modell über Ollama oder LM Studio. Dieser Test beruht auf Website, Dokumentation und Repository; wir haben die App nicht erprobt.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft OfinTech Desk mit einem lokalen Modell?",
        "answer": "Ja. Die README nennt Ollama und LM Studio neben Cloud-Anbietern mit eigenem Schlüssel; gewählt wird je Arbeitsbereich, Unterhaltung oder Workflow-Schritt.",
        "bullets": [
          "Installationsdateien für Windows, Linux und Macs mit Apple Silicon.",
          "Die Desktop-Engine speichert ihre Daten auf Ihrem Rechner.",
          "Selbst betrieben kostet es nichts; das Hosting ist kostenpflichtig."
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
            "text": "OfinTech Desk ist ein quelloffener KI-Arbeitsbereich für Finanzteams, der Zahlen bis zur Quelle verfolgt und ein lokales Modell nutzen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden Ihre Bücher, fragen in normalen Worten und können sich bis zu den Buchungen hinter der Antwort durchklicken."
          }
        ],
        "items": [
          "Summen und Abschlüsse berechnet laut README das Programm, nicht das Modell.",
          "Es füllt Ihre eigenen Excel- und Word-Dateien aus und markiert Zahlen ohne Quelle.",
          "Aktionen, die etwas versenden oder Ihre Dateien ändern, warten auf die Freigabe einer Person.",
          "Version 1.7.0 erschien am 29. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OfinTech Desk herunterladen",
        "content": [
          "**Laden Sie die Installationsdatei für Ihr System von der Release-Seite oder betreiben Sie den Team-Server mit Docker.** Lesen Sie das einzeilige Server-Skript, bevor Sie es ausführen."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[Website](https://ofintech.ai)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[Quellcode](https://github.com/OfinTech/ofinTech-Desk)"
          },
          {
            "Eintrag": "Installationsanleitung",
            "Link": "[v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://ofintech.ai/privacy)"
          },
          {
            "Eintrag": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://ofintech.ai/terms)"
          }
        ],
        "note": "Laut Release-Notizen sind die Installationsdateien nicht signiert; macOS und Windows blockieren oder warnen beim ersten Start. Für macOS gibt es nur den Apple-Silicon-Build."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Zwei Wege:** Sie betreiben die quelloffene App selbst oder melden sich beim gehosteten Dienst an. Die Datenschutzerklärung gilt für den Dienst, nicht für eine selbst betriebene Kopie.",
          "**Cloud-Modelle senden Daten nach außen:** Bei einem Cloud-Anbieter wird übertragen, was für die Antwort nötig ist. Laut Projekt werden IBANs und Kartennummern vorher maskiert, und Inhaber können einen Arbeitsbereich abriegeln.",
          "**Buchhaltung nur lesend:** Die Konnektoren buchen nichts, und laut README gibt es keine Live-Bankanbindung.",
          "**Junges Projekt:** Das Repository entstand im November 2026; laut README wurden die Buchhaltungs-Konnektoren gegen nachgebildete Antworten getestet.",
          "**Keine Beratung:** Das Projekt bezeichnet Steuer- und Buchhaltungsausgaben als allgemeine Orientierung und beansprucht keine Zertifizierung. Prüfen Sie jede Zahl und fragen Sie vor Abgaben eine Steuerberatung."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "OfinTech Desk"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "OfinTech Desk": "1.7.0"
          },
          {
            "Merkmal": "Letzte Aktualisierung",
            "OfinTech Desk": "2. Januar 2027 (Code); Release 29. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "OfinTech Desk": "Apache-2.0"
          },
          {
            "Merkmal": "Plattformen",
            "OfinTech Desk": "Windows, macOS (Apple Silicon), Linux, Docker"
          },
          {
            "Merkmal": "KI-Modelle",
            "OfinTech Desk": "Ollama, LM Studio oder Cloud-APIs"
          },
          {
            "Merkmal": "Preis",
            "OfinTech Desk": "Selbst betrieben kostenlos; Hosting-Tarife"
          },
          {
            "Merkmal": "Oberfläche",
            "OfinTech Desk": "Desktop-App und Web"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Was OfinTech Desk kann",
        "content": [
          "**Sie importieren ein Hauptbuch als Excel oder CSV oder verbinden ein unterstütztes Buchhaltungssystem und fragen in normaler Sprache.** Unterstützt werden unter anderem QuickBooks Online, Zoho Books, Xero und Odoo.",
          "Außerdem bereitet es den Monatsabschluss vor, prognostiziert die Liquidität und zeigt übliche Kennzahlen. Vorgeschlagene Buchungen werden zum manuellen Import exportiert.",
          "Agenten können zeitgesteuert laufen; laut README wartet alles, was etwas ändert oder versendet, auf eine Person."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Daten und Grenzen",
        "content": [
          "**Eine selbst betriebene Kopie fällt nicht unter die Datenschutzerklärung des Dienstes, und laut Erklärung erhält OFIN INC deren Daten nicht.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Angebundene Dienste wie E-Mail, Google Drive oder Messenger sind Online-Verbindungen, die Sie selbst einrichten.",
          "Der gehostete Dienst läuft laut Datenschutzerklärung auf Servern in Saudi-Arabien.",
          "Anbieter ist die OFIN INC mit Sitz in Delaware und einer Tochter in Riad."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OfinTech Desk und Alternativen",
        "content": [
          "Diese quelloffenen Werkzeuge decken benachbarte Geldaufgaben ab."
        ],
        "columns": [
          "Werkzeug",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "OfinTech Desk",
            "Passt, wenn": "Sie Abschlüsse, Detailansicht und Freigaben im Team wollen",
            "Preis": "Selbst betrieben kostenlos; Hosting kostenpflichtig"
          },
          {
            "Werkzeug": "[Open Accountant](/de/power-local-llm/open-accountant-review)",
            "Passt, wenn": "Sie Kontoauszüge im Terminal sortieren wollen",
            "Preis": "Kostenlos; Pro kostenpflichtig"
          },
          {
            "Werkzeug": "[TaxHacker](/de/power-local-llm/taxhacker-review)",
            "Passt, wenn": "Aus Belegen und Rechnungen Buchungen werden sollen",
            "Preis": "Selbst betrieben kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Was kostet die gehostete Version?",
            "a": "Die Preisseite nennt einen Gratistarif, Team für 99 $ im Monat, Business für 249 $ im Monat und Enterprise nach Vereinbarung. Prüfen Sie dort die aktuellen Grenzen."
          },
          {
            "q": "Bucht es in mein Buchhaltungssystem?",
            "a": "Nein. Laut README lesen die Konnektoren nur, und freigegebene Buchungen werden zu einer Journaldatei, die Sie selbst importieren."
          },
          {
            "q": "Welches lokale Modell brauche ich?",
            "a": "Wir fanden kein vom Anbieter genanntes Modell und keine Größe. Probieren Sie Ihr Modell an einer Datenkopie und prüfen Sie die Antworten."
          },
          {
            "q": "Liest es gescannte Dokumente?",
            "a": "Laut README liest die Suche Scans mit eingebauter Texterkennung. Wer die Desktop-App aus dem Quellcode baut, installiert dafür Tesseract."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "OfinTech Desk passt zu Finanzteams, die die Buchungen hinter einer Antwort sehen und auf eigener Hardware arbeiten wollen.",
          "Zu bedenken: Das Projekt ist jung, die Installationsdateien sind nicht signiert, und die Ergebnisse sind Orientierung, die eine fachkundige Person prüfen sollte."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[OfinTech Desk](https://ofintech.ai) — Projektwebsite",
          "[README](https://github.com/OfinTech/ofinTech-Desk) — Funktionen, Einrichtung und genannte Grenzen",
          "[Release v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0) — Downloads und Signaturhinweis",
          "[Data boundaries](https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/DATA_BOUNDARIES.md) — was intern bleibt",
          "[Pricing](https://ofintech.ai/pricing) — Hosting-Tarife",
          "[Privacy policy](https://ofintech.ai/privacy) — Datenverarbeitung im Dienst"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Open Accountant Review](/de/power-local-llm/open-accountant-review) — Buchhaltung im Terminal mit lokaler Option",
          "[TaxHacker Review](/de/power-local-llm/taxhacker-review) — selbst gehostete Belege und Rechnungen",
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
    "heroImage": "/images/ofintech-desk-review-hero-es.webp",
    "title": "OfinTech Desk: IA financiera que muestra el origen de las cifras",
    "seoTitle": "Reseña de OfinTech Desk: IA financiera con fuentes",
    "intro": "OfinTech Desk es un espacio de trabajo de código abierto para equipos de finanzas y contabilidad. Lee libros mayores, hojas de cálculo y documentos, calcula en código y enlaza las cifras con su origen. Esta reseña cubre instalación, modelos locales, datos, precio y límites.",
    "metaDescription": "OfinTech Desk es un espacio financiero Apache-2.0 que rastrea cifras hasta su origen y funciona con Ollama o LM Studio. Instalación, datos y límites.",
    "twitterDescription": "Reseña de OfinTech Desk: IA financiera de código abierto con cifras trazables y opción de modelo local. Sin pruebas prácticas.",
    "audience": "Personal de finanzas y contabilidad que quiere respuestas de sus propios libros en un equipo o servidor que controla.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ofintech desk reseña",
    "targetKeywords": [
      "ofintech desk reseña",
      "ofintech desk",
      "contabilidad ia local",
      "ofintech ollama",
      "ia financiera código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OfinTech Desk responde preguntas a partir de tu propio libro mayor y muestra qué asientos hay detrás de una cifra.** Es de código abierto bajo Apache-2.0 y admite un modelo local con Ollama o LM Studio. La reseña se basa en la web, la documentación y el repositorio; no hemos probado la app.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede OfinTech Desk usar un modelo local?",
        "answer": "Sí. El README cita Ollama y LM Studio junto a proveedores en la nube con tu propia clave, y se elige por espacio de trabajo, conversación o paso de un flujo.",
        "bullets": [
          "Instaladores para Windows, Linux y Mac con Apple silicon.",
          "El motor de escritorio guarda los datos en tu equipo.",
          "Alojarlo tú no cuesta nada; el servicio alojado es de pago."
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
            "text": "OfinTech Desk es un espacio de trabajo con IA de código abierto para finanzas que rastrea cifras hasta su origen y puede usar un modelo local."
          },
          {
            "type": "plain-terms",
            "text": "Cargas tus libros, preguntas con palabras normales y puedes abrir los asientos que hay detrás de la respuesta."
          }
        ],
        "items": [
          "Según el README, las sumas y los estados los calcula el programa, no el modelo.",
          "Rellena tus propios archivos de Excel y Word y resalta las cifras sin origen.",
          "Lo que envíe algo o modifique tus archivos espera la aprobación de una persona.",
          "La versión 1.7.0 salió el 29 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar OfinTech Desk",
        "content": [
          "**Descarga el instalador de tu sistema desde la página de versiones o ejecuta el Team Server con Docker.** Lee el script de una línea antes de ejecutarlo."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://ofintech.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/OfinTech/ofinTech-Desk)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://ofintech.ai/privacy)"
          },
          {
            "Elemento": "Condiciones",
            "Enlace": "[Condiciones](https://ofintech.ai/terms)"
          }
        ],
        "note": "Las notas de la versión indican que los instaladores no están firmados, así que macOS y Windows bloquean o avisan en el primer arranque. La versión para macOS es solo para Apple silicon."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Dos formas de uso:** puedes ejecutar la app de código abierto o registrarte en el servicio alojado. La política de privacidad cubre el servicio, no tu propia copia.",
          "**Los modelos en la nube reciben datos:** con un proveedor en la nube se envía lo necesario para responder. El proyecto dice que antes oculta los IBAN y números de tarjeta, y el propietario puede sellar un espacio.",
          "**Contabilidad en solo lectura:** los conectores no registran asientos y el README indica que no hay conexión bancaria en vivo.",
          "**Proyecto joven:** el repositorio se creó en noviembre de 2026 y el README dice que los conectores contables se probaron con respuestas simuladas.",
          "**No es asesoramiento:** el proyecto llama orientación general a sus resultados fiscales y contables y no declara certificaciones. Revisa cada cifra y consulta a un profesional antes de presentar nada."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "OfinTech Desk"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "OfinTech Desk": "1.7.0"
          },
          {
            "Característica": "Última actualización",
            "OfinTech Desk": "2 de enero de 2027 (código); versión del 29 de diciembre de 2026"
          },
          {
            "Característica": "Licencia",
            "OfinTech Desk": "Apache-2.0"
          },
          {
            "Característica": "Plataformas",
            "OfinTech Desk": "Windows, macOS (Apple silicon), Linux, Docker"
          },
          {
            "Característica": "Modelos de IA",
            "OfinTech Desk": "Ollama, LM Studio o API en la nube"
          },
          {
            "Característica": "Precio",
            "OfinTech Desk": "Gratis si lo alojas; planes alojados"
          },
          {
            "Característica": "Interfaz",
            "OfinTech Desk": "App de escritorio y web"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Qué hace OfinTech Desk",
        "content": [
          "**Importas un libro mayor en Excel o CSV, o conectas un programa contable compatible, y preguntas en lenguaje normal.** Entre ellos, QuickBooks Online, Zoho Books, Xero y Odoo.",
          "También prepara el cierre mensual, prevé la tesorería y muestra ratios habituales. Los asientos propuestos se exportan para que una persona los importe.",
          "Los agentes pueden ejecutarse de forma programada; según el README, lo que cambie o envíe algo espera a una persona."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Datos y límites",
        "content": [
          "**Una copia que ejecutes tú no está cubierta por la política del servicio alojado, y la política dice que OFIN INC no recibe sus datos.** PromptQuorum no analizó el tráfico de red."
        ],
        "items": [
          "Los servicios conectados, como correo, Google Drive o mensajería, son conexiones en línea que configuras tú.",
          "Según la política de privacidad, el servicio alojado funciona en servidores de Arabia Saudí.",
          "La empresa es OFIN INC, registrada en Delaware, con una filial en Riad."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OfinTech Desk y alternativas",
        "content": [
          "Estas herramientas de código abierto cubren tareas cercanas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "OfinTech Desk",
            "Elígela si": "Quieres estados, detalle y aprobaciones en equipo",
            "Precio": "Gratis en tu servidor; alojado de pago"
          },
          {
            "Herramienta": "[Open Accountant](/es/power-local-llm/open-accountant-review)",
            "Elígela si": "Quieres clasificar extractos en la terminal",
            "Precio": "Gratis; nivel Pro de pago"
          },
          {
            "Herramienta": "[TaxHacker](/es/power-local-llm/taxhacker-review)",
            "Elígela si": "Quieres convertir recibos y facturas en movimientos",
            "Precio": "Gratis en tu servidor"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cuánto cuesta la versión alojada?",
            "a": "La página de precios muestra un plan gratuito, Team por $99 al mes, Business por $249 al mes y Enterprise bajo acuerdo. Consulta allí los límites actuales."
          },
          {
            "q": "¿Registra asientos en mi programa contable?",
            "a": "No. Según el README, los conectores solo leen y los asientos aprobados se convierten en un diario que importas tú."
          },
          {
            "q": "¿Qué modelo local necesito?",
            "a": "No encontramos ningún modelo ni tamaño indicado por el autor. Prueba el tuyo con una copia de los datos y revisa las respuestas."
          },
          {
            "q": "¿Lee documentos escaneados?",
            "a": "El README dice que la búsqueda lee escaneos con OCR integrado. Al compilar la app de escritorio desde el código hace falta Tesseract."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "OfinTech Desk encaja en equipos financieros que quieren ver los asientos detrás de cada respuesta y trabajar en su propio hardware.",
          "A tener en cuenta: el proyecto es joven, los instaladores no están firmados y los resultados son orientativos y deben revisarlos profesionales."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[OfinTech Desk](https://ofintech.ai) — web del proyecto",
          "[README](https://github.com/OfinTech/ofinTech-Desk) — funciones, instalación y límites declarados",
          "[Release v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0) — descargas y aviso de firma",
          "[Data boundaries](https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/DATA_BOUNDARIES.md) — qué se queda dentro",
          "[Pricing](https://ofintech.ai/pricing) — planes alojados",
          "[Privacy policy](https://ofintech.ai/privacy) — tratamiento de datos del servicio"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Open Accountant Review](/es/power-local-llm/open-accountant-review) — contabilidad en terminal con opción local",
          "[TaxHacker Review](/es/power-local-llm/taxhacker-review) — recibos y facturas autoalojados",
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
    "heroImage": "/images/ofintech-desk-review-hero-fr.webp",
    "title": "OfinTech Desk : une IA financière qui montre l’origine des chiffres",
    "seoTitle": "Avis OfinTech Desk : IA financière à chiffres sourcés",
    "intro": "OfinTech Desk est un espace de travail open source pour les équipes finance et comptabilité. Il lit grands livres, tableurs et documents, calcule dans le code et relie les chiffres à leur source. Cet avis couvre l’installation, les modèles locaux, les données, le prix et les limites.",
    "metaDescription": "OfinTech Desk est un espace finance sous Apache-2.0 qui relie les chiffres à leur source et fonctionne avec Ollama ou LM Studio. Données et limites.",
    "twitterDescription": "Avis OfinTech Desk : IA financière open source à chiffres tracés, avec option de modèle local. Sans test pratique.",
    "audience": "Aux équipes finance et comptables qui veulent des réponses tirées de leurs propres écritures, sur une machine qu’elles contrôlent.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ofintech desk avis",
    "targetKeywords": [
      "ofintech desk avis",
      "ofintech desk",
      "comptabilité ia locale",
      "ofintech ollama",
      "ia finance open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OfinTech Desk répond à partir de votre grand livre et montre les écritures derrière un chiffre.** Il est open source sous Apache-2.0 et accepte un modèle local via Ollama ou LM Studio. Cet avis repose sur le site, la documentation et le dépôt ; nous n’avons pas testé l’application.",
    "quickAnswerTop": {
      "fr": {
        "question": "OfinTech Desk fonctionne-t-il avec un modèle local ?",
        "answer": "Oui. Le README cite Ollama et LM Studio à côté de fournisseurs cloud utilisant votre clé, au choix par espace de travail, conversation ou étape.",
        "bullets": [
          "Installateurs pour Windows, Linux et Mac Apple Silicon.",
          "Le moteur de bureau conserve ses données sur votre ordinateur.",
          "L’héberger soi-même est gratuit ; le service hébergé est payant."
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
            "text": "OfinTech Desk est un espace de travail IA open source pour la finance, qui relie les chiffres à leur source et peut utiliser un modèle local."
          },
          {
            "type": "plain-terms",
            "text": "Vous chargez vos comptes, posez une question simple et remontez jusqu’aux écritures derrière la réponse."
          }
        ],
        "items": [
          "Selon le README, les totaux et états sont calculés par le programme et non par le modèle.",
          "Il remplit vos fichiers Excel et Word et signale les chiffres sans source.",
          "Tout envoi ou modification de vos fichiers attend l’accord d’une personne.",
          "La version 1.7.0 est parue le 29 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger OfinTech Desk",
        "content": [
          "**Téléchargez l’installateur depuis la page des versions, ou lancez le Team Server avec Docker.** Lisez le script d’une ligne avant de l’exécuter."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://ofintech.ai)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/OfinTech/ofinTech-Desk)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://ofintech.ai/privacy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions](https://ofintech.ai/terms)"
          }
        ],
        "note": "D’après les notes de version, les installateurs ne sont pas signés : macOS et Windows bloquent ou avertissent au premier lancement. La version macOS est réservée à Apple Silicon."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Deux usages :** vous exécutez l’application open source ou vous vous inscrivez au service hébergé. La politique de confidentialité vise le service, pas votre propre copie.",
          "**Les modèles cloud reçoivent des données :** ce qui est nécessaire à la réponse leur est envoyé. Le projet indique masquer d’abord les IBAN et numéros de carte, et le propriétaire peut sceller un espace.",
          "**Comptabilité en lecture seule :** les connecteurs n’enregistrent rien et le README précise qu’il n’y a pas de liaison bancaire en direct.",
          "**Projet jeune :** le dépôt date de novembre 2026 et le README indique que les connecteurs comptables ont été testés sur des réponses simulées.",
          "**Pas un conseil :** le projet qualifie ses résultats fiscaux et comptables d’indications générales et ne revendique aucune certification. Vérifiez chaque chiffre et consultez un expert-comptable avant tout dépôt."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "OfinTech Desk"
        ],
        "rows": [
          {
            "Critère": "Version",
            "OfinTech Desk": "1.7.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "OfinTech Desk": "2 janvier 2027 (code) ; version du 29 décembre 2026"
          },
          {
            "Critère": "Licence",
            "OfinTech Desk": "Apache-2.0"
          },
          {
            "Critère": "Plateformes",
            "OfinTech Desk": "Windows, macOS (Apple Silicon), Linux, Docker"
          },
          {
            "Critère": "Modèles d’IA",
            "OfinTech Desk": "Ollama, LM Studio ou API cloud"
          },
          {
            "Critère": "Prix",
            "OfinTech Desk": "Gratuit en auto-hébergement ; offres hébergées"
          },
          {
            "Critère": "Interface",
            "OfinTech Desk": "Application de bureau et web"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Ce que fait OfinTech Desk",
        "content": [
          "**Vous importez un grand livre en Excel ou CSV, ou reliez un logiciel comptable pris en charge, puis posez vos questions.** Par exemple QuickBooks Online, Zoho Books, Xero ou Odoo.",
          "L’outil prépare aussi la clôture mensuelle, prévoit la trésorerie et affiche des ratios courants. Les écritures proposées sont exportées pour un import manuel.",
          "Des agents peuvent tourner selon un planning ; d’après le README, toute modification ou tout envoi attend une personne."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Données et limites",
        "content": [
          "**La politique du service hébergé ne couvre pas une copie que vous exploitez, et elle indique qu’OFIN INC n’en reçoit pas les données.** PromptQuorum n’a pas analysé le trafic réseau."
        ],
        "items": [
          "Les services reliés (e-mail, Google Drive, messageries) sont des connexions en ligne que vous configurez.",
          "Selon la politique de confidentialité, le service hébergé tourne sur des serveurs en Arabie saoudite.",
          "L’éditeur est OFIN INC, immatriculée dans le Delaware, avec une filiale à Riyad."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OfinTech Desk et ses alternatives",
        "content": [
          "Ces outils open source couvrent des tâches voisines."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "OfinTech Desk",
            "À choisir si": "Vous voulez états, détail et validations en équipe",
            "Prix": "Gratuit chez vous ; hébergement payant"
          },
          {
            "Outil": "[Open Accountant](/fr/power-local-llm/open-accountant-review)",
            "À choisir si": "Vous voulez trier des relevés dans un terminal",
            "Prix": "Gratuit ; offre Pro payante"
          },
          {
            "Outil": "[TaxHacker](/fr/power-local-llm/taxhacker-review)",
            "À choisir si": "Vous voulez transformer reçus et factures en écritures",
            "Prix": "Gratuit en auto-hébergement"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Combien coûte la version hébergée ?",
            "a": "La page tarifs affiche une offre gratuite, Team à 99 $ par mois, Business à 249 $ par mois et Enterprise sur accord. Vérifiez-y les limites actuelles."
          },
          {
            "q": "Passe-t-il des écritures dans mon logiciel comptable ?",
            "a": "Non. Selon le README, les connecteurs lisent seulement et les écritures approuvées forment un journal que vous importez."
          },
          {
            "q": "Quel modèle local faut-il ?",
            "a": "Nous n’avons trouvé aucun modèle ni taille indiqués par l’éditeur. Essayez le vôtre sur une copie des données et vérifiez les réponses."
          },
          {
            "q": "Lit-il les documents numérisés ?",
            "a": "Le README indique que la recherche lit les numérisations avec un OCR intégré. La compilation de l’application de bureau demande Tesseract."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OfinTech Desk convient aux équipes finance qui veulent voir les écritures derrière une réponse et travailler sur leur propre matériel.",
          "À peser : le projet est jeune, les installateurs ne sont pas signés et les résultats sont des indications à faire vérifier par une personne qualifiée."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OfinTech Desk](https://ofintech.ai) — site du projet",
          "[README](https://github.com/OfinTech/ofinTech-Desk) — fonctions, installation et limites annoncées",
          "[Release v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0) — téléchargements et note de signature",
          "[Data boundaries](https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/DATA_BOUNDARIES.md) — ce qui reste en interne",
          "[Pricing](https://ofintech.ai/pricing) — offres hébergées",
          "[Privacy policy](https://ofintech.ai/privacy) — données du service hébergé"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Open Accountant Review](/fr/power-local-llm/open-accountant-review) — comptabilité en terminal avec option locale",
          "[TaxHacker Review](/fr/power-local-llm/taxhacker-review) — reçus et factures auto-hébergés",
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
    "heroImage": "/images/ofintech-desk-review-hero-ja.webp",
    "title": "OfinTech Deskレビュー：数字の出どころを示す財務向けAI",
    "seoTitle": "OfinTech Deskレビュー：根拠を示す財務AI",
    "intro": "OfinTech Deskは、財務・経理チーム向けのオープンソース作業環境です。総勘定元帳や表計算ファイル、文書を読み取り、計算はプログラム側で行い、数字を情報源に結び付けます。このレビューでは導入、ローカルモデル、データの流れ、価格、制限をまとめます。",
    "metaDescription": "OfinTech DeskはApache-2.0の財務向けAIです。数字を元の仕訳までたどれ、OllamaやLM Studioでも動きます。導入方法、データの流れ、制限を解説します。",
    "twitterDescription": "OfinTech Deskレビュー：数字の根拠をたどれるオープンソースの財務AI。ローカルモデル対応。実機テストはしていません。",
    "audience": "自分で管理するPCやサーバーで、自社の帳簿から答えを得たい財務・経理担当者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ofintech desk レビュー",
    "targetKeywords": [
      "ofintech desk レビュー",
      "ofintech desk",
      "ローカルai 経理",
      "ofintech ollama",
      "財務ai オープンソース"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OfinTech Deskは、自社の総勘定元帳をもとに質問に答え、数字の裏にある仕訳を示す財務向けの作業環境です。** Apache-2.0のオープンソースで、OllamaやLM Studio経由のローカルモデルを使えます。本レビューは公式サイト、文書、リポジトリに基づくもので、アプリは試していません。",
    "quickAnswerTop": {
      "ja": {
        "question": "OfinTech Deskはローカルモデルで動きますか？",
        "answer": "動きます。READMEは、自分のAPIキーを使うクラウド事業者と並んでOllamaとLM Studioを挙げています。ワークスペースや会話、ワークフローの手順ごとに選べます。",
        "bullets": [
          "Windows、Linux、Appleシリコン搭載Mac向けのインストーラーがあります。",
          "デスクトップ版のエンジンはデータを手元のPCに保存します。",
          "自分で運用すれば無料で、ホスト版には有料プランがあります。"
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
            "text": "OfinTech Deskは、数字を情報源までたどれてローカルモデルも使える、財務チーム向けのオープンソースAI作業環境です。"
          },
          {
            "type": "plain-terms",
            "text": "帳簿を読み込み、普段の言葉で質問し、答えの根拠となる仕訳まで開けます。"
          }
        ],
        "items": [
          "READMEによると、合計や財務諸表はモデルではなくプログラムが計算します。",
          "手持ちのExcelやWordに記入し、根拠のない数字は強調表示します。",
          "何かを送信する操作や自分のファイルの編集は、人の承認を待ちます。",
          "バージョン1.7.0は2026年12月29日に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OfinTech Deskの入手",
        "content": [
          "**リリースページから環境に合うインストーラーを入手するか、DockerでTeam Serverを動かします。** 1行のサーバー用スクリプトは、実行前に内容を確認してください。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://ofintech.ai)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/OfinTech/ofinTech-Desk)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://ofintech.ai/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://ofintech.ai/terms)"
          }
        ],
        "note": "リリースノートによるとインストーラーはコード署名されていないため、初回起動時にmacOSやWindowsがブロックまたは警告します。macOS版はAppleシリコン専用です。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "導入前に確認",
        "items": [
          "**使い方は2通り：** オープンソース版を自分で動かすか、ホスト版に登録します。プライバシーポリシーはホスト版が対象で、自分で動かすコピーは対象外です。",
          "**クラウドモデルにはデータが送られます：** 回答に必要な内容が送信されます。IBANやカード番号は事前にマスクすると説明されており、所有者はワークスペースを外部遮断にできます。",
          "**会計連携は読み取り専用：** コネクタは仕訳を登録せず、READMEはリアルタイムの銀行接続はないとしています。",
          "**新しいプロジェクト：** リポジトリは2026年11月の作成で、会計コネクタは模擬応答で検証したとREADMEにあります。",
          "**助言ではありません：** 税務・会計の出力は一般的な参考情報とされ、認証は主張されていません。数字は必ず確認し、申告前に税理士などの専門家に相談してください。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "OfinTech Desk"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "OfinTech Desk": "1.7.0"
          },
          {
            "項目": "最終更新",
            "OfinTech Desk": "2027年1月2日（コード）、リリースは2026年12月29日"
          },
          {
            "項目": "ライセンス",
            "OfinTech Desk": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "OfinTech Desk": "Windows、macOS（Appleシリコン）、Linux、Docker"
          },
          {
            "項目": "AIモデル",
            "OfinTech Desk": "Ollama、LM Studio、クラウドAPI"
          },
          {
            "項目": "価格",
            "OfinTech Desk": "自己運用は無料、ホスト版プランあり"
          },
          {
            "項目": "操作画面",
            "OfinTech Desk": "デスクトップアプリとウェブ"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "OfinTech Deskでできること",
        "content": [
          "**総勘定元帳をExcelやCSVで取り込むか、対応する会計ソフトを接続し、普段の言葉で質問します。** 対応先にはQuickBooks Online、Zoho Books、Xero、Odooがあります。",
          "月次決算の準備、資金繰り予測、一般的な財務指標の表示にも対応します。提案された仕訳は、人が取り込むためのファイルとして出力されます。",
          "エージェントは定期実行できます。READMEによると、変更や送信を伴う作業は人の確認を待ちます。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "データと制限",
        "content": [
          "**自分で運用するコピーはホスト版のプライバシーポリシーの対象外で、同ポリシーはOFIN INCがそのデータを受け取らないとしています。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "メール、Google Drive、メッセージアプリなどの連携は、利用者が設定するオンライン接続です。",
          "プライバシーポリシーによると、ホスト版はサウジアラビア国内のサーバーで稼働します。",
          "運営はデラウェア州で登記されたOFIN INCで、リヤドに子会社があります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OfinTech Deskと代替ツール",
        "content": [
          "次のオープンソースツールは近い用途を扱います。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "OfinTech Desk",
            "向いている場合": "財務諸表、内訳の確認、承認をチームで使いたい",
            "価格": "自己運用は無料、ホスト版は有料"
          },
          {
            "ツール": "[Open Accountant](/ja/power-local-llm/open-accountant-review)",
            "向いている場合": "ターミナルで銀行明細を分類したい",
            "価格": "無料、有料のProあり"
          },
          {
            "ツール": "[TaxHacker](/ja/power-local-llm/taxhacker-review)",
            "向いている場合": "領収書や請求書を取引データにしたい",
            "価格": "自己運用は無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ホスト版はいくらですか？",
            "a": "料金ページには無料プラン、Teamが月$99、Businessが月$249、Enterpriseは個別契約と記載されています。最新の上限は同ページで確認してください。"
          },
          {
            "q": "会計ソフトに仕訳を登録しますか？",
            "a": "登録しません。READMEによるとコネクタは読み取り専用で、承認した仕訳は自分で取り込む仕訳帳ファイルになります。"
          },
          {
            "q": "どのローカルモデルが必要ですか？",
            "a": "開発元が挙げるモデル名やサイズは見つかりませんでした。データのコピーで試し、回答を確認してください。"
          },
          {
            "q": "スキャンした文書は読めますか？",
            "a": "READMEによると検索は内蔵OCRでスキャンを読み取ります。ソースからデスクトップ版を作る場合はTesseractが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "OfinTech Deskは、答えの裏にある仕訳を確認しながら、自分の機器で作業したい財務チームに向いています。",
          "考慮点は、プロジェクトが新しいこと、インストーラーが未署名であること、出力は参考情報で専門知識のある人の確認が必要なことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[OfinTech Desk](https://ofintech.ai) — 公式サイト",
          "[README](https://github.com/OfinTech/ofinTech-Desk) — 機能、導入方法、明記された制限",
          "[Release v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0) — ダウンロードと署名の注意",
          "[Data boundaries](https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/DATA_BOUNDARIES.md) — 外部に出ない範囲",
          "[Pricing](https://ofintech.ai/pricing) — ホスト版の料金",
          "[Privacy policy](https://ofintech.ai/privacy) — ホスト版のデータの扱い"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Open Accountant Review](/ja/power-local-llm/open-accountant-review) — ローカル対応のターミナル記帳",
          "[TaxHacker Review](/ja/power-local-llm/taxhacker-review) — 自己ホスト型の領収書・請求書管理",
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
    "heroImage": "/images/ofintech-desk-review-hero-pt.webp",
    "title": "OfinTech Desk: IA financeira que mostra a origem dos números",
    "seoTitle": "Análise do OfinTech Desk: IA financeira com fontes",
    "intro": "OfinTech Desk é um espaço de trabalho de código aberto para equipes de finanças e contabilidade. Ele lê razão contábil, planilhas e documentos, calcula em código e liga os números à origem. Esta análise cobre instalação, modelos locais, dados, preço e limites.",
    "metaDescription": "OfinTech Desk é um espaço financeiro Apache-2.0 que rastreia números até a origem e funciona com Ollama ou LM Studio. Instalação, dados e limites.",
    "twitterDescription": "Análise do OfinTech Desk: IA financeira de código aberto com números rastreáveis e opção de modelo local. Sem teste prático.",
    "audience": "Profissionais de finanças e contabilidade que querem respostas dos próprios lançamentos em um computador ou servidor que controlam.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ofintech desk análise",
    "targetKeywords": [
      "ofintech desk análise",
      "ofintech desk",
      "contabilidade ia local",
      "ofintech ollama",
      "ia financeira código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O OfinTech Desk responde perguntas a partir do seu próprio razão e mostra quais lançamentos sustentam um número.** É de código aberto sob Apache-2.0 e aceita um modelo local via Ollama ou LM Studio. Esta análise se baseia no site, na documentação e no repositório; não testamos o app.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OfinTech Desk funciona com um modelo local?",
        "answer": "Sim. O README cita Ollama e LM Studio ao lado de provedores em nuvem com a sua chave, e a escolha é feita por espaço de trabalho, conversa ou etapa de fluxo.",
        "bullets": [
          "Instaladores para Windows, Linux e Macs com Apple silicon.",
          "O motor do app de desktop guarda os dados no seu computador.",
          "Rodar por conta própria não custa nada; a versão hospedada é paga."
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
            "text": "OfinTech Desk é um espaço de trabalho com IA de código aberto para finanças que rastreia números até a origem e pode usar um modelo local."
          },
          {
            "type": "plain-terms",
            "text": "Você carrega sua contabilidade, pergunta com palavras simples e abre os lançamentos por trás da resposta."
          }
        ],
        "items": [
          "Segundo o README, somas e demonstrativos são calculados pelo programa, não pelo modelo.",
          "Ele preenche seus arquivos do Excel e do Word e destaca números sem origem.",
          "Envios e alterações nos seus arquivos esperam a aprovação de uma pessoa.",
          "A versão 1.7.0 saiu em 29 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o OfinTech Desk",
        "content": [
          "**Baixe o instalador do seu sistema na página de versões ou rode o Team Server com Docker.** Leia o script de uma linha antes de executá-lo."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://ofintech.ai)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/OfinTech/ofinTech-Desk)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://ofintech.ai/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos](https://ofintech.ai/terms)"
          }
        ],
        "note": "As notas da versão dizem que os instaladores não têm assinatura digital, então macOS e Windows bloqueiam ou avisam na primeira abertura. A versão para macOS é só para Apple silicon."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Duas formas de uso:** você roda o app de código aberto ou se cadastra no serviço hospedado. A política de privacidade cobre o serviço, não a sua cópia.",
          "**Modelos em nuvem recebem dados:** o necessário para responder é enviado ao provedor. O projeto diz mascarar antes IBANs e números de cartão, e o dono pode isolar um espaço de trabalho.",
          "**Contabilidade somente leitura:** os conectores não fazem lançamentos e o README informa que não há conexão bancária ao vivo.",
          "**Projeto novo:** o repositório foi criado em novembro de 2026 e o README diz que os conectores contábeis foram testados com respostas simuladas.",
          "**Não é consultoria:** o projeto chama os resultados fiscais e contábeis de orientação geral e não alega certificação. Confira cada número e consulte um contador antes de entregar qualquer coisa."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Item",
          "OfinTech Desk"
        ],
        "rows": [
          {
            "Item": "Versão",
            "OfinTech Desk": "1.7.0"
          },
          {
            "Item": "Última atualização",
            "OfinTech Desk": "2 de janeiro de 2027 (código); versão de 29 de dezembro de 2026"
          },
          {
            "Item": "Licença",
            "OfinTech Desk": "Apache-2.0"
          },
          {
            "Item": "Plataformas",
            "OfinTech Desk": "Windows, macOS (Apple silicon), Linux, Docker"
          },
          {
            "Item": "Modelos de IA",
            "OfinTech Desk": "Ollama, LM Studio ou APIs em nuvem"
          },
          {
            "Item": "Preço",
            "OfinTech Desk": "Grátis se auto-hospedado; planos hospedados"
          },
          {
            "Item": "Interface",
            "OfinTech Desk": "App de desktop e web"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "O que o OfinTech Desk faz",
        "content": [
          "**Você importa o razão em Excel ou CSV, ou conecta um sistema contábil compatível, e pergunta em linguagem comum.** Entre eles, QuickBooks Online, Zoho Books, Xero e Odoo.",
          "Também prepara o fechamento mensal, projeta o caixa e mostra indicadores usuais. Os lançamentos propostos são exportados para uma pessoa importar.",
          "Agentes podem rodar em horários programados; segundo o README, o que altera ou envia algo espera uma pessoa."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Dados e limites",
        "content": [
          "**Uma cópia que você opera não é coberta pela política do serviço hospedado, e a política diz que a OFIN INC não recebe os dados dela.** A PromptQuorum não analisou o tráfego de rede."
        ],
        "items": [
          "Serviços conectados, como e-mail, Google Drive ou mensageiros, são conexões online que você configura.",
          "Segundo a política de privacidade, o serviço hospedado roda em servidores na Arábia Saudita.",
          "A empresa é a OFIN INC, registrada em Delaware, com uma subsidiária em Riad."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OfinTech Desk e alternativas",
        "content": [
          "Estas ferramentas de código aberto cobrem tarefas próximas."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "OfinTech Desk",
            "Escolha se": "Você quer demonstrativos, detalhamento e aprovações em equipe",
            "Preço": "Grátis no seu servidor; hospedado é pago"
          },
          {
            "Ferramenta": "[Open Accountant](/pt/power-local-llm/open-accountant-review)",
            "Escolha se": "Você quer classificar extratos no terminal",
            "Preço": "Grátis; nível Pro pago"
          },
          {
            "Ferramenta": "[TaxHacker](/pt/power-local-llm/taxhacker-review)",
            "Escolha se": "Você quer transformar recibos e notas em lançamentos",
            "Preço": "Grátis auto-hospedado"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quanto custa a versão hospedada?",
            "a": "A página de preços lista um plano grátis, Team por US$ 99 por mês, Business por US$ 249 por mês e Enterprise sob acordo. Confira lá os limites atuais."
          },
          {
            "q": "Ele lança no meu sistema contábil?",
            "a": "Não. Segundo o README, os conectores só leem, e os lançamentos aprovados viram um diário que você importa."
          },
          {
            "q": "Qual modelo local eu preciso?",
            "a": "Não encontramos modelo nem tamanho indicados pelo autor. Teste o seu em uma cópia dos dados e confira as respostas."
          },
          {
            "q": "Ele lê documentos digitalizados?",
            "a": "O README diz que a busca lê digitalizações com OCR embutido. Para compilar o app de desktop é preciso o Tesseract."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O OfinTech Desk serve a equipes financeiras que querem ver os lançamentos por trás de cada resposta e trabalhar no próprio hardware.",
          "Pontos a pesar: o projeto é novo, os instaladores não são assinados e os resultados são orientação a ser conferida por um profissional."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[OfinTech Desk](https://ofintech.ai) — site do projeto",
          "[README](https://github.com/OfinTech/ofinTech-Desk) — recursos, instalação e limites declarados",
          "[Release v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0) — downloads e aviso de assinatura",
          "[Data boundaries](https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/DATA_BOUNDARIES.md) — o que fica dentro",
          "[Pricing](https://ofintech.ai/pricing) — planos hospedados",
          "[Privacy policy](https://ofintech.ai/privacy) — dados no serviço hospedado"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Open Accountant Review](/pt/power-local-llm/open-accountant-review) — contabilidade no terminal com opção local",
          "[TaxHacker Review](/pt/power-local-llm/taxhacker-review) — recibos e notas auto-hospedados",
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
    "heroImage": "/images/ofintech-desk-review-hero-ar.webp",
    "title": "مراجعة OfinTech Desk: ذكاء اصطناعي مالي يُظهر مصادر الأرقام",
    "seoTitle": "مراجعة OfinTech Desk: ذكاء مالي بأرقام موثقة المصدر",
    "intro": "OfinTech Desk مساحة عمل مفتوحة المصدر لفرق المالية والمحاسبة. تقرأ دفاتر الأستاذ والجداول والمستندات، وتجري الحساب داخل البرنامج، وتربط الأرقام بمصادرها. تتناول هذه المراجعة التثبيت والنماذج المحلية وتدفق البيانات والسعر والقيود.",
    "metaDescription": "OfinTech Desk مساحة عمل مالية برخصة Apache-2.0 تتتبّع الأرقام إلى مصادرها وتعمل مع Ollama أو LM Studio. التثبيت والبيانات والقيود.",
    "twitterDescription": "مراجعة OfinTech Desk: ذكاء اصطناعي مالي مفتوح المصدر بأرقام قابلة للتتبّع وخيار نموذج محلي. دون اختبار عملي.",
    "audience": "لموظفي المالية والمحاسبة الذين يريدون إجابات من دفاترهم على جهاز أو خادم يتحكمون فيه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OfinTech Desk",
    "targetKeywords": [
      "مراجعة OfinTech Desk",
      "OfinTech Desk",
      "محاسبة بالذكاء الاصطناعي محلياً",
      "OfinTech Ollama",
      "ذكاء مالي مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OfinTech Desk يجيب عن الأسئلة من دفتر الأستاذ الخاص بك ويُظهر القيود التي تقف خلف الرقم.** وهو مفتوح المصدر برخصة Apache-2.0 ويقبل نموذجًا محليًا عبر Ollama أو LM Studio. تستند المراجعة إلى الموقع والتوثيق والمستودع، ولم نجرّب التطبيق.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OfinTech Desk مع نموذج محلي؟",
        "answer": "نعم. يذكر ملف README ‏Ollama وLM Studio إلى جانب مزوّدين سحابيين بمفتاحك الخاص، ويُحدَّد الاختيار لكل مساحة عمل أو محادثة أو خطوة.",
        "bullets": [
          "ملفات تثبيت لأنظمة Windows وLinux وأجهزة Mac بمعالج Apple.",
          "يحفظ محرك تطبيق سطح المكتب بياناته على جهازك.",
          "تشغيله بنفسك بلا تكلفة، والخدمة المستضافة مدفوعة."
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
            "text": "OfinTech Desk مساحة عمل مفتوحة المصدر بالذكاء الاصطناعي لفرق المالية، تتتبّع الأرقام إلى مصادرها ويمكنها استخدام نموذج محلي."
          },
          {
            "type": "plain-terms",
            "text": "تحمّل دفاترك وتسأل بكلمات عادية ثم تفتح القيود التي بُنيت عليها الإجابة."
          }
        ],
        "items": [
          "وفق ملف README يحسب البرنامج المجاميع والقوائم المالية لا النموذج.",
          "يملأ ملفات Excel وWord الخاصة بك ويبرز الأرقام التي لا مصدر لها.",
          "ما يرسل شيئًا أو يعدّل ملفاتك ينتظر موافقة شخص.",
          "صدر الإصدار 1.7.0 في 29 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على OfinTech Desk",
        "content": [
          "**نزّل ملف التثبيت المناسب من صفحة الإصدارات، أو شغّل Team Server عبر Docker.** اقرأ سكربت السطر الواحد قبل تشغيله."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[الموقع](https://ofintech.ai)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/OfinTech/ofinTech-Desk)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://ofintech.ai/privacy)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[الشروط](https://ofintech.ai/terms)"
          }
        ],
        "note": "تذكر ملاحظات الإصدار أن ملفات التثبيت غير موقّعة رقميًا، لذا يمنعها macOS أو يحذّر منها Windows عند أول تشغيل. إصدار macOS مخصص لمعالجات Apple فقط."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**طريقتان للاستخدام:** تشغّل التطبيق المفتوح المصدر بنفسك أو تسجّل في الخدمة المستضافة. سياسة الخصوصية تخص الخدمة لا نسختك.",
          "**النماذج السحابية تتلقى بيانات:** يُرسل إليها ما يلزم للإجابة. يقول المشروع إنه يحجب أرقام IBAN والبطاقات أولًا، ويستطيع المالك عزل مساحة العمل.",
          "**المحاسبة للقراءة فقط:** الموصلات لا تسجّل قيودًا، ويذكر README أنه لا يوجد ربط مصرفي مباشر.",
          "**مشروع حديث:** أُنشئ المستودع في نوفمبر 2026، ويقول README إن موصلات المحاسبة اختُبرت على ردود محاكاة.",
          "**ليست استشارة:** يصف المشروع مخرجات الضرائب والمحاسبة بأنها إرشاد عام ولا يدّعي أي اعتماد. تحقّق من كل رقم واستشر محاسبًا مؤهلًا قبل تقديم أي إقرار."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "OfinTech Desk"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "OfinTech Desk": "1.7.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "OfinTech Desk": "2 يناير 2027 (الشيفرة)؛ الإصدار في 29 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "OfinTech Desk": "Apache-2.0"
          },
          {
            "الخاصية": "المنصات",
            "OfinTech Desk": "Windows وmacOS (معالج Apple) وLinux وDocker"
          },
          {
            "الخاصية": "نماذج الذكاء الاصطناعي",
            "OfinTech Desk": "Ollama أو LM Studio أو واجهات سحابية"
          },
          {
            "الخاصية": "السعر",
            "OfinTech Desk": "مجاني عند استضافته بنفسك؛ وخطط مستضافة"
          },
          {
            "الخاصية": "الواجهة",
            "OfinTech Desk": "تطبيق سطح مكتب وويب"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "ماذا يفعل OfinTech Desk",
        "content": [
          "**تستورد دفتر الأستاذ بصيغة Excel أو CSV، أو تربط برنامج محاسبة مدعومًا، ثم تسأل بلغة عادية.** من البرامج المدعومة QuickBooks Online وZoho Books وXero وOdoo.",
          "ويجهّز أيضًا إقفال الشهر ويتوقع السيولة ويعرض النسب المالية المعتادة. تُصدَّر القيود المقترحة ليستوردها شخص.",
          "يمكن للوكلاء العمل وفق جدول؛ وبحسب README ينتظر كل ما يغيّر أو يرسل شيئًا موافقة شخص."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "البيانات والقيود",
        "content": [
          "**النسخة التي تشغّلها بنفسك لا تشملها سياسة الخدمة المستضافة، وتقول السياسة إن OFIN INC لا تتلقى بياناتها.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "الخدمات المرتبطة مثل البريد وGoogle Drive وتطبيقات المراسلة اتصالات عبر الإنترنت تعدّها بنفسك.",
          "وفق سياسة الخصوصية تعمل الخدمة المستضافة على خوادم في المملكة العربية السعودية.",
          "الشركة المشغّلة هي OFIN INC المسجّلة في ديلاوير، ولها شركة تابعة في الرياض."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "‏OfinTech Desk وبدائله",
        "content": [
          "تغطي هذه الأدوات المفتوحة المصدر مهامًا مالية قريبة."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "OfinTech Desk",
            "اخترها إذا": "تريد قوائم مالية وتفاصيل وموافقات للفريق",
            "السعر": "مجاني على خادمك؛ الاستضافة مدفوعة"
          },
          {
            "الأداة": "[Open Accountant](/ar/power-local-llm/open-accountant-review)",
            "اخترها إذا": "تريد تصنيف كشوف البنك في الطرفية",
            "السعر": "مجاني؛ مع فئة Pro مدفوعة"
          },
          {
            "الأداة": "[TaxHacker](/ar/power-local-llm/taxhacker-review)",
            "اخترها إذا": "تريد تحويل الإيصالات والفواتير إلى معاملات",
            "السعر": "مجاني عند استضافته بنفسك"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "كم تكلّف النسخة المستضافة؟",
            "a": "تعرض صفحة الأسعار خطة مجانية، وTeam مقابل $99 شهريًا، وBusiness مقابل $249 شهريًا، وEnterprise باتفاق. راجع الصفحة للحدود الحالية."
          },
          {
            "q": "هل يسجّل القيود في برنامج المحاسبة؟",
            "a": "لا. وفق README تقرأ الموصلات فقط، وتتحول القيود المعتمدة إلى ملف يومية تستورده بنفسك."
          },
          {
            "q": "أي نموذج محلي أحتاج؟",
            "a": "لم نجد اسم نموذج أو حجمًا يذكره المطوّر. جرّب نموذجك على نسخة من البيانات وراجع الإجابات."
          },
          {
            "q": "هل يقرأ المستندات الممسوحة ضوئيًا؟",
            "a": "يقول README إن البحث يقرأ الصور الممسوحة بتقنية OCR مدمجة. يتطلب بناء تطبيق سطح المكتب من المصدر أداة Tesseract."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب OfinTech Desk فرق المالية التي تريد رؤية القيود خلف كل إجابة والعمل على أجهزتها.",
          "ما يجب وزنه: المشروع حديث، وملفات التثبيت غير موقّعة، ومخرجاته إرشاد ينبغي أن يراجعه مختص."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[OfinTech Desk](https://ofintech.ai) — موقع المشروع",
          "[README](https://github.com/OfinTech/ofinTech-Desk) — الميزات والإعداد والقيود المعلنة",
          "[Release v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0) — التنزيلات وملاحظة التوقيع",
          "[Data boundaries](https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/DATA_BOUNDARIES.md) — ما يبقى داخليًا",
          "[Pricing](https://ofintech.ai/pricing) — الخطط المستضافة",
          "[Privacy policy](https://ofintech.ai/privacy) — معالجة البيانات في الخدمة"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Open Accountant Review](/ar/power-local-llm/open-accountant-review) — محاسبة في الطرفية مع خيار محلي",
          "[TaxHacker Review](/ar/power-local-llm/taxhacker-review) — إيصالات وفواتير مستضافة ذاتيًا",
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
    "heroImage": "/images/ofintech-desk-review-hero-zh.webp",
    "title": "OfinTech Desk 评测：数字可查到出处的财务 AI",
    "seoTitle": "OfinTech Desk 评测：数字可追溯出处的财务 AI",
    "intro": "OfinTech Desk 是面向财务与会计团队的开源工作区。它读取总账、电子表格和文档，由程序完成计算，并把数字链接到来源。本评测介绍安装、本地模型、数据流向、价格和限制。",
    "metaDescription": "OfinTech Desk 是 Apache-2.0 开源的财务 AI 工作区，数字可追溯到出处，支持 Ollama 和 LM Studio。介绍安装方式、数据流向与限制。",
    "twitterDescription": "OfinTech Desk 评测：数字可追溯的开源财务 AI，支持本地模型。未做实机测试。",
    "audience": "适合希望在自己掌控的电脑或服务器上，从自家账目中得到答案的财务和会计人员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ofintech desk 评测",
    "targetKeywords": [
      "ofintech desk 评测",
      "ofintech desk",
      "本地 ai 记账",
      "ofintech ollama",
      "开源财务 ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OfinTech Desk 根据你自己的总账回答问题，并显示某个数字背后的分录。** 它以 Apache-2.0 协议开源，可通过 Ollama 或 LM Studio 使用本地模型。本评测依据官网、文档和代码仓库，未实际试用该应用。",
    "quickAnswerTop": {
      "zh": {
        "question": "OfinTech Desk 能用本地模型运行吗？",
        "answer": "可以。README 在使用自有密钥的云端服务商之外列出了 Ollama 和 LM Studio，可按工作区、会话或工作流步骤选择。",
        "bullets": [
          "提供 Windows、Linux 和 Apple 芯片 Mac 的安装包。",
          "桌面版引擎把数据保存在你的电脑上。",
          "自行运行免费，托管版本收费。"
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
            "text": "OfinTech Desk 是面向财务团队的开源 AI 工作区，数字可追溯到来源，并可使用本地模型。"
          },
          {
            "type": "plain-terms",
            "text": "导入账目，用日常语言提问，还能点开答案背后的分录。"
          }
        ],
        "items": [
          "据 README，合计与报表由程序计算，而不是由模型计算。",
          "可填写你自己的 Excel 和 Word 文件，并标出没有来源的数字。",
          "发送内容或修改你的文件的操作，需要有人批准。",
          "1.7.0 版于2026年12月29日发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 OfinTech Desk",
        "content": [
          "**从发布页下载适合系统的安装包，或用 Docker 运行 Team Server。** 执行一行式服务器脚本前请先阅读内容。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[官方网站](https://ofintech.ai)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/OfinTech/ofinTech-Desk)"
          },
          {
            "项目": "安装指南",
            "链接": "[v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://ofintech.ai/privacy)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://ofintech.ai/terms)"
          }
        ],
        "note": "发布说明称安装包未做代码签名，首次启动时 macOS 或 Windows 会拦截或警告。macOS 版本仅支持 Apple 芯片。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**两种使用方式：** 自行运行开源应用，或注册托管服务。隐私政策针对托管服务，不涉及你自己运行的副本。",
          "**云端模型会收到数据：** 回答所需的内容会发给服务商。项目称会先遮蔽 IBAN 和银行卡号，所有者还可将工作区封闭。",
          "**会计连接为只读：** 连接器不会记账，README 称没有实时银行连接。",
          "**项目较新：** 仓库创建于2026年11月，README 称会计连接器是用模拟响应测试的。",
          "**不构成专业意见：** 项目称税务和会计输出仅为一般参考，也未声称获得任何认证。请核对每个数字，申报前咨询专业会计师。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "OfinTech Desk"
        ],
        "rows": [
          {
            "项目": "版本",
            "OfinTech Desk": "1.7.0"
          },
          {
            "项目": "最近更新",
            "OfinTech Desk": "2027年1月2日（代码）；版本发布于2026年12月29日"
          },
          {
            "项目": "许可证",
            "OfinTech Desk": "Apache-2.0"
          },
          {
            "项目": "支持平台",
            "OfinTech Desk": "Windows、macOS（Apple 芯片）、Linux、Docker"
          },
          {
            "项目": "AI 模型",
            "OfinTech Desk": "Ollama、LM Studio 或云端 API"
          },
          {
            "项目": "价格",
            "OfinTech Desk": "自行托管免费；另有托管套餐"
          },
          {
            "项目": "操作界面",
            "OfinTech Desk": "桌面应用和网页"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "OfinTech Desk 能做什么",
        "content": [
          "**以 Excel 或 CSV 导入总账，或连接受支持的会计软件，然后用日常语言提问。** 支持 QuickBooks Online、Zoho Books、Xero 和 Odoo 等。",
          "它还能准备月末结账、预测现金流并展示常用财务比率。建议的分录会导出，由人工导入。",
          "代理可按计划运行；据 README，凡是会修改或发送内容的操作都要等人确认。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "数据与限制",
        "content": [
          "**你自行运行的副本不在托管服务隐私政策范围内，该政策称 OFIN INC 不会收到其中的数据。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "邮件、Google Drive、即时通讯等连接属于需要自行设置的在线连接。",
          "据隐私政策，托管服务运行在沙特阿拉伯境内的服务器上。",
          "运营方为在特拉华州注册的 OFIN INC，在利雅得设有子公司。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OfinTech Desk 与替代工具",
        "content": [
          "以下开源工具覆盖相近的财务任务。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "OfinTech Desk",
            "适合场景": "需要团队使用报表、明细下钻和审批",
            "价格": "自行托管免费；托管收费"
          },
          {
            "工具": "[Open Accountant](/zh/power-local-llm/open-accountant-review)",
            "适合场景": "想在终端里整理银行流水",
            "价格": "免费；Pro 版收费"
          },
          {
            "工具": "[TaxHacker](/zh/power-local-llm/taxhacker-review)",
            "适合场景": "想把收据和发票变成记录",
            "价格": "自行托管免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "托管版本多少钱？",
            "a": "价格页列出免费套餐、每月 $99 的 Team、每月 $249 的 Business，以及按协议定价的 Enterprise。当前限额请以该页为准。"
          },
          {
            "q": "它会向会计软件记账吗？",
            "a": "不会。据 README，连接器只读取数据，批准的分录会生成日记账文件，由你自行导入。"
          },
          {
            "q": "需要哪种本地模型？",
            "a": "我们没有找到开发方指定的模型或规模。请用数据副本试用自己的模型并核对回答。"
          },
          {
            "q": "能读取扫描文档吗？",
            "a": "README 称搜索功能内置 OCR 读取扫描件。从源码构建桌面版时需要安装 Tesseract。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "OfinTech Desk 适合想看到答案背后分录、并在自有硬件上工作的财务团队。",
          "需要权衡的是：项目较新，安装包未签名，输出仅供参考，应由专业人员核对。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OfinTech Desk](https://ofintech.ai) — 项目官网",
          "[README](https://github.com/OfinTech/ofinTech-Desk) — 功能、安装与自述限制",
          "[Release v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0) — 下载与签名说明",
          "[Data boundaries](https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/DATA_BOUNDARIES.md) — 数据保留范围",
          "[Pricing](https://ofintech.ai/pricing) — 托管套餐",
          "[Privacy policy](https://ofintech.ai/privacy) — 托管服务的数据处理"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Open Accountant Review](/zh/power-local-llm/open-accountant-review) — 支持本地模型的终端记账",
          "[TaxHacker Review](/zh/power-local-llm/taxhacker-review) — 自托管的收据与发票管理",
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
    "heroImage": "/images/ofintech-desk-review-hero-ko.webp",
    "title": "OfinTech Desk 리뷰: 숫자의 출처를 보여 주는 재무 AI",
    "seoTitle": "OfinTech Desk 리뷰: 출처가 보이는 재무 AI",
    "intro": "OfinTech Desk는 재무·회계 팀을 위한 오픈소스 작업 공간입니다. 총계정원장, 스프레드시트, 문서를 읽고 계산은 프로그램이 수행하며 숫자를 출처와 연결합니다. 이 리뷰는 설치, 로컬 모델, 데이터 흐름, 가격, 한계를 다룹니다.",
    "metaDescription": "OfinTech Desk는 Apache-2.0 재무 AI 작업 공간으로, 숫자를 출처까지 추적하며 Ollama나 LM Studio와 작동합니다. 설치, 데이터 흐름, 한계를 정리합니다.",
    "twitterDescription": "OfinTech Desk 리뷰: 숫자를 추적할 수 있는 오픈소스 재무 AI, 로컬 모델 지원. 직접 테스트하지 않았습니다.",
    "audience": "직접 관리하는 PC나 서버에서 자사 장부로부터 답을 얻고 싶은 재무·회계 담당자에게 적합합니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ofintech desk 리뷰",
    "targetKeywords": [
      "ofintech desk 리뷰",
      "ofintech desk",
      "로컬 ai 회계",
      "ofintech ollama",
      "오픈소스 재무 ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OfinTech Desk는 자사 총계정원장을 바탕으로 질문에 답하고 숫자 뒤의 전표를 보여 줍니다.** Apache-2.0 오픈소스이며 Ollama 또는 LM Studio로 로컬 모델을 사용할 수 있습니다. 이 리뷰는 웹사이트, 문서, 저장소에 근거하며 앱을 직접 사용해 보지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OfinTech Desk는 로컬 모델로 작동합니까?",
        "answer": "작동합니다. README는 자체 키를 쓰는 클라우드 업체와 함께 Ollama와 LM Studio를 제시하며, 작업 공간·대화·워크플로 단계별로 선택합니다.",
        "bullets": [
          "Windows, Linux, Apple 실리콘 Mac용 설치 파일이 있습니다.",
          "데스크톱 엔진은 데이터를 사용자 PC에 저장합니다.",
          "직접 운영하면 무료이며 호스팅 버전은 유료 요금제가 있습니다."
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
            "text": "OfinTech Desk는 숫자를 출처까지 추적하고 로컬 모델을 쓸 수 있는 재무 팀용 오픈소스 AI 작업 공간입니다."
          },
          {
            "type": "plain-terms",
            "text": "장부를 불러와 평소 말로 질문하고 답의 근거가 된 전표를 열어 볼 수 있습니다."
          }
        ],
        "items": [
          "README에 따르면 합계와 재무제표는 모델이 아니라 프로그램이 계산합니다.",
          "사용자의 Excel·Word 파일을 채우고 출처 없는 숫자를 강조합니다.",
          "무언가를 보내거나 파일을 수정하는 작업은 사람의 승인을 기다립니다.",
          "1.7.0 버전은 2026년 12월 29일에 공개되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OfinTech Desk 설치하기",
        "content": [
          "**릴리스 페이지에서 운영체제에 맞는 설치 파일을 받거나 Docker로 Team Server를 실행합니다.** 한 줄 서버 스크립트는 실행 전에 내용을 확인하십시오."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://ofintech.ai)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/OfinTech/ofinTech-Desk)"
          },
          {
            "항목": "설치 안내",
            "링크": "[v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://ofintech.ai/privacy)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관](https://ofintech.ai/terms)"
          }
        ],
        "note": "릴리스 노트에 따르면 설치 파일은 코드 서명이 되어 있지 않아 첫 실행 때 macOS나 Windows가 차단하거나 경고합니다. macOS 빌드는 Apple 실리콘 전용입니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**두 가지 사용 방식:** 오픈소스 앱을 직접 운영하거나 호스팅 서비스에 가입합니다. 개인정보 처리방침은 호스팅 서비스에 적용되며 직접 운영하는 사본은 대상이 아닙니다.",
          "**클라우드 모델에는 데이터가 전송됩니다:** 답변에 필요한 내용이 전달됩니다. 프로젝트는 IBAN과 카드 번호를 먼저 가린다고 밝히며, 소유자는 작업 공간을 봉쇄할 수 있습니다.",
          "**회계 연동은 읽기 전용:** 커넥터는 전표를 입력하지 않으며 README는 실시간 은행 연결이 없다고 밝힙니다.",
          "**신생 프로젝트:** 저장소는 2026년 11월에 생성되었고, README는 회계 커넥터를 모의 응답으로 시험했다고 밝힙니다.",
          "**자문이 아닙니다:** 프로젝트는 세무·회계 결과를 일반 참고 정보라고 하며 인증을 주장하지 않습니다. 모든 숫자를 확인하고 신고 전에 세무 전문가와 상담하십시오."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "OfinTech Desk"
        ],
        "rows": [
          {
            "항목": "버전",
            "OfinTech Desk": "1.7.0"
          },
          {
            "항목": "최근 업데이트",
            "OfinTech Desk": "2027년 1월 2일(코드), 릴리스 2026년 12월 29일"
          },
          {
            "항목": "라이선스",
            "OfinTech Desk": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "OfinTech Desk": "Windows, macOS(Apple 실리콘), Linux, Docker"
          },
          {
            "항목": "AI 모델",
            "OfinTech Desk": "Ollama, LM Studio 또는 클라우드 API"
          },
          {
            "항목": "가격",
            "OfinTech Desk": "직접 운영 무료, 호스팅 요금제"
          },
          {
            "항목": "인터페이스",
            "OfinTech Desk": "데스크톱 앱과 웹"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "OfinTech Desk가 하는 일",
        "content": [
          "**총계정원장을 Excel이나 CSV로 가져오거나 지원되는 회계 프로그램을 연결한 뒤 평소 말로 묻습니다.** QuickBooks Online, Zoho Books, Xero, Odoo 등을 지원합니다.",
          "월 결산 준비, 자금 전망, 일반적인 재무 비율 표시도 제공합니다. 제안된 전표는 사람이 가져올 수 있도록 내보냅니다.",
          "에이전트는 일정에 따라 실행할 수 있으며, README에 따르면 변경하거나 전송하는 작업은 사람을 기다립니다."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "데이터와 한계",
        "content": [
          "**직접 운영하는 사본은 호스팅 서비스 처리방침의 대상이 아니며, 방침은 OFIN INC가 그 데이터를 받지 않는다고 밝힙니다.** PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "items": [
          "이메일, Google Drive, 메신저 같은 연동은 사용자가 설정하는 온라인 연결입니다.",
          "개인정보 처리방침에 따르면 호스팅 서비스는 사우디아라비아의 서버에서 운영됩니다.",
          "운영사는 델라웨어에 등록된 OFIN INC이며 리야드에 자회사가 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OfinTech Desk와 대안",
        "content": [
          "다음 오픈소스 도구는 비슷한 재무 작업을 다룹니다."
        ],
        "columns": [
          "도구",
          "선택 기준",
          "가격"
        ],
        "rows": [
          {
            "도구": "OfinTech Desk",
            "선택 기준": "재무제표, 상세 조회, 승인을 팀에서 쓰려는 경우",
            "가격": "직접 운영 무료, 호스팅 유료"
          },
          {
            "도구": "[Open Accountant](/ko/power-local-llm/open-accountant-review)",
            "선택 기준": "터미널에서 은행 명세서를 분류하려는 경우",
            "가격": "무료, 유료 Pro 있음"
          },
          {
            "도구": "[TaxHacker](/ko/power-local-llm/taxhacker-review)",
            "선택 기준": "영수증과 청구서를 거래 데이터로 바꾸려는 경우",
            "가격": "직접 운영 무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "호스팅 버전 가격은 얼마입니까?",
            "a": "요금 페이지에는 무료 요금제, 월 $99의 Team, 월 $249의 Business, 별도 계약의 Enterprise가 있습니다. 현재 한도는 해당 페이지에서 확인하십시오."
          },
          {
            "q": "회계 프로그램에 전표를 입력합니까?",
            "a": "입력하지 않습니다. README에 따르면 커넥터는 읽기만 하며, 승인한 전표는 직접 가져오는 분개장 파일이 됩니다."
          },
          {
            "q": "어떤 로컬 모델이 필요합니까?",
            "a": "개발사가 지정한 모델이나 크기는 찾지 못했습니다. 데이터 사본으로 시험하고 답변을 확인하십시오."
          },
          {
            "q": "스캔 문서를 읽을 수 있습니까?",
            "a": "README는 검색이 내장 OCR로 스캔본을 읽는다고 밝힙니다. 데스크톱 앱을 소스에서 빌드하려면 Tesseract가 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "OfinTech Desk는 답 뒤의 전표를 확인하며 자체 장비에서 일하려는 재무 팀에 적합합니다.",
          "고려할 점은 프로젝트가 신생이고, 설치 파일이 서명되지 않았으며, 결과는 전문가 확인이 필요한 참고 정보라는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OfinTech Desk](https://ofintech.ai) — 프로젝트 웹사이트",
          "[README](https://github.com/OfinTech/ofinTech-Desk) — 기능, 설치, 명시된 한계",
          "[Release v1.7.0](https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0) — 다운로드와 서명 안내",
          "[Data boundaries](https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/DATA_BOUNDARIES.md) — 내부에 남는 범위",
          "[Pricing](https://ofintech.ai/pricing) — 호스팅 요금제",
          "[Privacy policy](https://ofintech.ai/privacy) — 호스팅 서비스의 데이터 처리"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Open Accountant Review](/ko/power-local-llm/open-accountant-review) — 로컬 옵션이 있는 터미널 장부",
          "[TaxHacker Review](/ko/power-local-llm/taxhacker-review) — 셀프 호스팅 영수증·청구서 관리",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 다른 로컬 AI 도구"
        ]
      }
    }
  },
}
