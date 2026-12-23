// TaxHacker Review: self-hosted receipt and invoice extraction with a cloud or local-model option
// Slug: taxhacker-review
// Facts read 2026-12-23 from github.com/vas3k/TaxHacker (README, docs/self-hosted-public-access.md, docker-compose.yml, GitHub API, Releases) and taxhacker.app (/cloud, /docs/privacy_policy, /docs/ai, /docs/terms).
// Not hands-on tested, no network capture. Hybrid: the self-hosted version can use cloud APIs or a local OpenAI-compatible endpoint; the cloud edition uses OpenAI per its own disclosure. Stale-project warning is OFF (last commit 2026-11-20). HQ flag DE from the terms (German law and courts).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/taxhacker-review-hero-en.webp",
    "title": "TaxHacker Review: Self-Hosted Receipt and Invoice Extraction with a Local-Model Option",
    "seoTitle": "TaxHacker Review: Self-Hosted Receipt and Invoice AI",
    "intro": "TaxHacker is an open-source accounting app that you host yourself. You upload receipt photos and invoice PDFs, and an AI model of your choice extracts amounts, dates, merchants and taxes into a searchable database. This review covers installation, which models it can use, what the cloud edition does with your files and where the maker advises caution.",
    "metaDescription": "TaxHacker is an MIT-licensed, self-hosted app that reads receipts and invoices with a cloud or local OpenAI-compatible model. Setup and limits.",
    "twitterDescription": "TaxHacker review: self-hosted receipt and invoice extraction with a cloud or local AI model, plus the cloud edition’s data handling. Sources checked, not hands-on tested.",
    "audience": "Freelancers, indie makers and small businesses who want receipts and invoices in a database they host themselves and can run Docker.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "taxhacker review",
    "targetKeywords": [
      "taxhacker review",
      "taxhacker self hosted",
      "receipt scanner self-hosted",
      "invoice ocr local llm",
      "self-hosted accounting ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TaxHacker is a self-hosted accounting app that reads receipt photos and invoice PDFs with an AI model you choose, including a local one.** It is a hybrid: the README lists OpenAI, Google Gemini and Mistral and says a local model works through an OpenAI-compatible endpoint, with the caveat that results are not guaranteed. This review is based on the website, README and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does TaxHacker keep my receipts on my own machine?",
        "answer": "In the self-hosted version, files and database run on your server, and the README says your documents never leave your control. The AI step goes to whichever provider you configure: a cloud API receives the document, a local OpenAI-compatible model such as one served by Ollama does not. The hosted cloud edition sends documents to OpenAI, according to its own AI Use Disclosure.",
        "bullets": [
          "MIT licence, free to self-host; the cloud edition costs €10 per month on the early-adopter plan.",
          "Docker Compose starts the app and PostgreSQL; you enter the AI provider in the app settings.",
          "The README says the project is still in early development and to use it at your own risk."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get TaxHacker",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-taxhacker"
      },
      {
        "label": "How It Runs",
        "anchor": "how-it-runs"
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
            "text": "TaxHacker is an open-source, self-hosted accounting app that reads receipt photos and invoice PDFs with an AI model you choose and stores the results in a searchable database."
          },
          {
            "type": "plain-terms",
            "text": "You upload a receipt or invoice, an AI model reads the amounts, dates and merchant, and TaxHacker files them as transactions you can filter and export."
          }
        ],
        "items": [
          "Reads store receipts, restaurant bills, invoices, bank statements, letters and handwritten receipts, according to the README.",
          "Detects the currency and converts it with historical exchange rates; the README lists more than 170 currencies and 14 cryptocurrencies.",
          "Supports custom fields, categories, projects and extraction prompts, and exports filtered transactions to CSV with the attached documents.",
          "Version 0.8.5 was released on 20 July 2026; the last commit on the main branch was on 20 November 2026.",
          "The README says the project is still in early development; the self-hosted mode has no built-in login, according to the project documentation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get TaxHacker",
        "content": [
          "**Download the `docker-compose.yml` from the repository with `curl`, run `docker compose up` and open the app on port 7331; then enter an AI provider key or a local endpoint in the settings.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[taxhacker.app](https://taxhacker.app)"
          },
          {
            "Item": "Source code",
            "Link": "[TaxHacker on GitHub](https://github.com/vas3k/TaxHacker)"
          },
          {
            "Item": "Self-hosting guide",
            "Link": "[README on GitHub](https://github.com/vas3k/TaxHacker#-deployment-and-self-hosting)"
          },
          {
            "Item": "Cloud edition",
            "Link": "[TaxHacker Cloud](https://taxhacker.app/cloud)"
          },
          {
            "Item": "AI Use Disclosure",
            "Link": "[AI Use Disclosure](https://taxhacker.app/docs/ai)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[TaxHacker privacy policy](https://taxhacker.app/docs/privacy_policy)"
          }
        ],
        "note": "Docker is required for the quick start. The self-hosted version needs an AI provider: a cloud API key or a local OpenAI-compatible endpoint, entered in the settings. The README says to make sure a local model is good at OCR tasks, because results are not guaranteed."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "TaxHacker"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "TaxHacker": "0.8.5 (released 20 July 2026)"
          },
          {
            "Attribute": "Last updated",
            "TaxHacker": "20 November 2026 (last commit)"
          },
          {
            "Attribute": "Licence",
            "TaxHacker": "MIT"
          },
          {
            "Attribute": "Platform",
            "TaxHacker": "Self-hosted with Docker; hosted cloud edition"
          },
          {
            "Attribute": "AI models",
            "TaxHacker": "OpenAI, Gemini, Mistral or a local endpoint"
          },
          {
            "Attribute": "OCR",
            "TaxHacker": "Done by the connected AI model"
          },
          {
            "Attribute": "Price",
            "TaxHacker": "Free to self-host; cloud edition from €10/month"
          },
          {
            "Attribute": "Maintainer",
            "TaxHacker": "Open-source project by vas3k"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-taxhacker",
        "title": "What TaxHacker Does",
        "content": [
          "**TaxHacker turns receipt photos, invoice PDFs and similar documents into structured transactions with merchant, date, amount, items and taxes.** Documents can wait in an unsorted area until you process them manually or with AI, and the README lists automatic categorisation and the splitting of invoice items into separate transactions.",
          "You can define custom fields, categories and projects and write your own prompts for them; the general system prompt can also be changed in the settings.",
          "Currencies are detected and converted with exchange rates from the transaction date. The README lists support for more than 170 currencies and 14 cryptocurrencies.",
          "Transactions can be filtered by date, category, project, amount and custom fields and searched by the recognised text. Filtered transactions export to CSV with the attached documents, and a full data archive can be downloaded."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "How TaxHacker Runs and Which Models It Can Use",
        "content": [
          "**TaxHacker is a Next.js web app with a PostgreSQL database; the Docker Compose file starts the app, a cron container and the database.** Which AI model reads your documents is a setting, not part of the install."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "App",
            "Purpose": "Web interface on port 7331"
          },
          {
            "Setting": "Database",
            "Purpose": "PostgreSQL 17 or newer, started by Compose"
          },
          {
            "Setting": "AI providers",
            "Purpose": "OpenAI, Google Gemini, Mistral"
          },
          {
            "Setting": "Local models",
            "Purpose": "Ollama, LM Studio, vLLM or LocalAI endpoint"
          },
          {
            "Setting": "`SELF_HOSTED_MODE`",
            "Purpose": "`true` turns off the built-in login"
          },
          {
            "Setting": "`DISABLE_SIGNUP`",
            "Purpose": "Blocks new registrations"
          },
          {
            "Setting": "Uploads",
            "Purpose": "Stored in `UPLOAD_PATH` on a mounted volume"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**In the self-hosted version, files and database stay on your server, and the README says your documents never leave your control; the AI step goes wherever you point it.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "With a cloud provider (OpenAI, Google Gemini or Mistral), each analysed document is sent to that provider; the README says you are responsible for the quality and privacy of your data.",
          "With a local OpenAI-compatible endpoint such as Ollama, LM Studio, vLLM or LocalAI, the model runs on your own hardware; the README warns that results are not guaranteed.",
          "The project documentation says self-hosted mode disables the built-in login and assumes a trusted network or a reverse proxy with its own authentication, so do not expose the instance directly to the internet.",
          "The cloud edition costs €10 per month on the early-adopter plan, with 1 GB of storage and 1,000 AI file analyses per month. Its AI Use Disclosure says documents go to OpenAI (gpt-4o-mini and gpt-4.1-mini) without anonymisation and that AI cannot be switched off.",
          "Its privacy policy says data is stored on Hetzner servers in Germany in unencrypted form, and advises anyone who cares about privacy to use the self-hosted version.",
          "The AI Use Disclosure says there is no human review of AI output and that TaxHacker is not a substitute for a certified accountant or tax advisor.",
          "This review is not tax or legal advice; check extracted amounts, dates and taxes yourself, or ask a qualified accountant, before using them in a tax filing."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TaxHacker vs. Alternatives",
        "content": [
          "These also read documents with local or self-hosted tools."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "TaxHacker",
            "Pick it when": "You want receipts and invoices as structured transactions",
            "Price": "Free to self-host; cloud from €10/month"
          },
          {
            "Tool": "[Docspell](/power-local-llm/docspell-review)",
            "Pick it when": "You want a paper archive with OCR, tags and e-mail import",
            "Price": "Free, self-hosted"
          },
          {
            "Tool": "[Docling](/power-local-llm/docling-review)",
            "Pick it when": "You want to parse PDFs into Markdown or JSON in your own code",
            "Price": "Free, open source"
          },
          {
            "Tool": "[SnapOtter](/power-local-llm/snapotter-review)",
            "Pick it when": "You want OCR and file tools in one self-hosted toolbox",
            "Price": "Free open-source edition"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use a local model instead of OpenAI?",
            "a": "Yes, in the self-hosted version. The README says TaxHacker works with a local OpenAI-compatible endpoint such as Ollama, LM Studio, vLLM or LocalAI, and warns to make sure the model is good at OCR tasks because results are not guaranteed. The cloud edition uses OpenAI, according to its own disclosure."
          },
          {
            "q": "What does the cloud edition cost, and what happens to my files?",
            "a": "The early-adopter plan costs €10 per month with 1 GB of storage and 1,000 AI file analyses per month. According to its AI Use Disclosure, documents are sent to OpenAI without anonymisation and AI cannot be disabled, and the privacy policy says files are stored unencrypted on Hetzner servers in Germany. The same policy advises privacy-minded users to self-host."
          },
          {
            "q": "Which documents and languages does it read?",
            "a": "The README lists store receipts, restaurant bills, invoices, bank statements, letters and handwritten receipts, as photos or PDFs, and says it handles any language and currency. It publishes no accuracy figures, so test a few of your own receipts, for example one in a non-Latin script, with your chosen model."
          },
          {
            "q": "Is it ready for tax filing?",
            "a": "The README says it makes tax filing a bit easier and lists reports for your accountant, but it also calls the project early development. The AI Use Disclosure says AI output can contain errors and that TaxHacker does not replace an accountant, so verify every figure."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TaxHacker suits freelancers and small businesses that want receipts and invoices extracted into a database they host themselves, can run Docker and are willing to choose a cloud model or a local OpenAI-compatible one.",
          "The reservations: the README calls the project early development and says to use it at your own risk, results with local models are not guaranteed, self-hosted mode has no built-in login, and the cloud edition sends documents to OpenAI and cannot turn AI off."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[TaxHacker](https://taxhacker.app) — project website.",
          "[README](https://github.com/vas3k/TaxHacker) — features, Docker setup, local models.",
          "[Self-hosted public access](https://github.com/vas3k/TaxHacker/blob/main/docs/self-hosted-public-access.md) — built-in login in self-hosted mode.",
          "[Cloud edition](https://taxhacker.app/cloud) — plan, storage and analysis limits.",
          "[AI Use Disclosure](https://taxhacker.app/docs/ai) — providers, data sent, limits.",
          "[Privacy policy](https://taxhacker.app/docs/privacy_policy) — hosting and storage.",
          "[Releases](https://github.com/vas3k/TaxHacker/releases) — version 0.8.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Docspell Review](/power-local-llm/docspell-review) — a self-hosted document archive with OCR and tagging.",
          "[Docling Review](/power-local-llm/docling-review) — a document parser that runs on your machine.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/taxhacker-review-hero-de.webp",
    "title": "TaxHacker Test: Selbst gehostete Beleg- und Rechnungserfassung mit lokaler Modelloption",
    "seoTitle": "TaxHacker Test: Belege und Rechnungen selbst auslesen",
    "intro": "TaxHacker ist eine quelloffene Buchhaltungs-App, die Sie selbst hosten. Sie laden Belegfotos und Rechnungs-PDFs hoch, und ein KI-Modell Ihrer Wahl liest Beträge, Daten, Händler und Steuern in eine durchsuchbare Datenbank aus. Dieser Test zeigt Installation, welche Modelle sich nutzen lassen, was die Cloud-Version mit Ihren Dateien macht und wo der Entwickler zur Vorsicht rät.",
    "metaDescription": "TaxHacker ist eine selbst gehostete MIT-App, die Belege und Rechnungen mit Cloud-Modell oder lokalem OpenAI-kompatiblem Modell liest. Setup und Grenzen.",
    "twitterDescription": "TaxHacker im Test: selbst gehostete Beleg- und Rechnungserfassung mit Cloud- oder lokalem KI-Modell, dazu der Datenumgang der Cloud-Version. Quellen geprüft, nicht selbst getestet.",
    "audience": "Freiberufler, Indie-Entwickler und kleine Unternehmen, die Belege und Rechnungen in einer selbst gehosteten Datenbank wollen und Docker betreiben können.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "taxhacker review",
    "targetKeywords": [
      "taxhacker test",
      "taxhacker selbst hosten",
      "belegscanner selbst gehostet",
      "rechnungen ocr lokale ki",
      "buchhaltung ki selbst gehostet"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TaxHacker ist eine selbst gehostete Buchhaltungs-App, die Belegfotos und Rechnungs-PDFs mit einem KI-Modell Ihrer Wahl liest, auch mit einem lokalen.** Sie ist ein Hybrid: Die README nennt OpenAI, Google Gemini und Mistral und sagt, dass ein lokales Modell über einen OpenAI-kompatiblen Endpunkt funktioniert, mit dem Hinweis, dass Ergebnisse nicht garantiert sind. Dieser Test stützt sich auf Website, README und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Belege bei TaxHacker auf meinem eigenen Rechner?",
        "answer": "In der selbst gehosteten Version laufen Dateien und Datenbank auf Ihrem Server, und laut README verlassen Ihre Dokumente nie Ihre Kontrolle. Der KI-Schritt geht an den Anbieter, den Sie einrichten: Eine Cloud-API erhält das Dokument, ein lokales OpenAI-kompatibles Modell, etwa über Ollama, nicht. Die gehostete Cloud-Version sendet Dokumente laut eigener KI-Nutzungserklärung an OpenAI.",
        "bullets": [
          "MIT-Lizenz, Selbsthosting kostenlos; die Cloud-Version kostet im Early-Adopter-Tarif 10 € pro Monat.",
          "Docker Compose startet die App und PostgreSQL; den KI-Anbieter tragen Sie in den App-Einstellungen ein.",
          "Laut README befindet sich das Projekt noch in früher Entwicklung, die Nutzung erfolge auf eigenes Risiko."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "TaxHacker holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-taxhacker"
      },
      {
        "label": "So läuft es",
        "anchor": "how-it-runs"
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
            "text": "TaxHacker ist eine quelloffene, selbst gehostete Buchhaltungs-App, die Belegfotos und Rechnungs-PDFs mit einem KI-Modell Ihrer Wahl liest und die Ergebnisse in einer durchsuchbaren Datenbank speichert."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden einen Beleg oder eine Rechnung hoch, ein KI-Modell liest Beträge, Daten und Händler, und TaxHacker legt sie als Buchungen ab, die Sie filtern und exportieren können."
          }
        ],
        "items": [
          "Liest laut README Kassenbons, Restaurantrechnungen, Rechnungen, Kontoauszüge, Briefe und handschriftliche Belege.",
          "Erkennt die Währung und rechnet mit historischen Wechselkursen um; die README nennt mehr als 170 Währungen und 14 Kryptowährungen.",
          "Unterstützt eigene Felder, Kategorien, Projekte und Extraktions-Prompts und exportiert gefilterte Buchungen als CSV samt angehängter Dokumente.",
          "Version 0.8.5 erschien am 20. Juli 2026; der letzte Commit im Hauptzweig stammt vom 20. November 2026.",
          "Laut README befindet sich das Projekt noch in früher Entwicklung; der selbst gehostete Modus hat laut Projektdokumentation keine eingebaute Anmeldung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "TaxHacker holen",
        "content": [
          "**Laden Sie die Datei `docker-compose.yml` aus dem Repository per `curl`, führen Sie `docker compose up` aus und öffnen Sie die App auf Port 7331; tragen Sie danach in den Einstellungen einen KI-Schlüssel oder einen lokalen Endpunkt ein.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[taxhacker.app](https://taxhacker.app)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[TaxHacker auf GitHub](https://github.com/vas3k/TaxHacker)"
          },
          {
            "Angebot": "Hosting-Anleitung",
            "Link": "[README auf GitHub](https://github.com/vas3k/TaxHacker#-deployment-and-self-hosting)"
          },
          {
            "Angebot": "Cloud-Version",
            "Link": "[TaxHacker Cloud](https://taxhacker.app/cloud)"
          },
          {
            "Angebot": "KI-Nutzungserklärung",
            "Link": "[KI-Nutzungserklärung](https://taxhacker.app/docs/ai)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von TaxHacker](https://taxhacker.app/docs/privacy_policy)"
          }
        ],
        "note": "Für den Schnellstart ist Docker nötig. Die selbst gehostete Version braucht einen KI-Anbieter: einen Cloud-API-Schlüssel oder einen lokalen OpenAI-kompatiblen Endpunkt, einzutragen in den Einstellungen. Die README rät, darauf zu achten, dass ein lokales Modell bei OCR-Aufgaben gut ist, weil Ergebnisse nicht garantiert sind."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "TaxHacker"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "TaxHacker": "0.8.5 (erschienen am 20. Juli 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "TaxHacker": "20. November 2026 (letzter Commit)"
          },
          {
            "Merkmal": "Lizenz",
            "TaxHacker": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "TaxHacker": "Selbst gehostet mit Docker; gehostete Cloud-Version"
          },
          {
            "Merkmal": "KI-Modelle",
            "TaxHacker": "OpenAI, Gemini, Mistral oder lokaler Endpunkt"
          },
          {
            "Merkmal": "OCR",
            "TaxHacker": "Übernimmt das angebundene KI-Modell"
          },
          {
            "Merkmal": "Preis",
            "TaxHacker": "Selbsthosting kostenlos; Cloud ab 10 €/Monat"
          },
          {
            "Merkmal": "Betreiber",
            "TaxHacker": "Open-Source-Projekt von vas3k"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-taxhacker",
        "title": "Was TaxHacker macht",
        "content": [
          "**TaxHacker wandelt Belegfotos, Rechnungs-PDFs und ähnliche Dokumente in strukturierte Buchungen mit Händler, Datum, Betrag, Positionen und Steuern um.** Dokumente können in einem Bereich „unsortiert“ warten, bis Sie sie manuell oder mit KI verarbeiten, und die README nennt automatische Kategorisierung sowie das Aufteilen von Rechnungspositionen in einzelne Buchungen.",
          "Sie können eigene Felder, Kategorien und Projekte definieren und dafür eigene Prompts schreiben; auch der allgemeine System-Prompt lässt sich in den Einstellungen ändern.",
          "Währungen werden erkannt und mit den Wechselkursen vom Buchungstag umgerechnet. Die README nennt Unterstützung für mehr als 170 Währungen und 14 Kryptowährungen.",
          "Buchungen lassen sich nach Datum, Kategorie, Projekt, Betrag und eigenen Feldern filtern und über den erkannten Text durchsuchen. Gefilterte Buchungen werden samt angehängter Dokumente als CSV exportiert, und ein vollständiges Datenarchiv lässt sich herunterladen."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "So läuft TaxHacker und welche Modelle es nutzen kann",
        "content": [
          "**TaxHacker ist eine Next.js-Web-App mit PostgreSQL-Datenbank; die Docker-Compose-Datei startet die App, einen Cron-Container und die Datenbank.** Welches KI-Modell Ihre Dokumente liest, ist eine Einstellung und nicht Teil der Installation."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "App",
            "Zweck": "Weboberfläche auf Port 7331"
          },
          {
            "Einstellung": "Datenbank",
            "Zweck": "PostgreSQL 17 oder neuer, von Compose gestartet"
          },
          {
            "Einstellung": "KI-Anbieter",
            "Zweck": "OpenAI, Google Gemini, Mistral"
          },
          {
            "Einstellung": "Lokale Modelle",
            "Zweck": "Endpunkt von Ollama, LM Studio, vLLM oder LocalAI"
          },
          {
            "Einstellung": "`SELF_HOSTED_MODE`",
            "Zweck": "`true` schaltet die eingebaute Anmeldung ab"
          },
          {
            "Einstellung": "`DISABLE_SIGNUP`",
            "Zweck": "Sperrt neue Registrierungen"
          },
          {
            "Einstellung": "Uploads",
            "Zweck": "Liegen in `UPLOAD_PATH` auf einem eingebundenen Volume"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**In der selbst gehosteten Version bleiben Dateien und Datenbank auf Ihrem Server, und laut README verlassen Ihre Dokumente nie Ihre Kontrolle; der KI-Schritt geht dorthin, wohin Sie ihn lenken.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Bei einem Cloud-Anbieter (OpenAI, Google Gemini oder Mistral) wird jedes analysierte Dokument an diesen Anbieter gesendet; laut README tragen Sie selbst die Verantwortung für Qualität und Datenschutz Ihrer Daten.",
          "Bei einem lokalen OpenAI-kompatiblen Endpunkt wie Ollama, LM Studio, vLLM oder LocalAI läuft das Modell auf Ihrer eigenen Hardware; die README warnt, dass Ergebnisse nicht garantiert sind.",
          "Laut Projektdokumentation schaltet der selbst gehostete Modus die eingebaute Anmeldung ab und setzt ein vertrauenswürdiges Netz oder einen Reverse-Proxy mit eigener Authentifizierung voraus; setzen Sie die Instanz daher nicht direkt dem Internet aus.",
          "Die Cloud-Version kostet im Early-Adopter-Tarif 10 € pro Monat, mit 1 GB Speicher und 1.000 KI-Dateianalysen pro Monat. Laut KI-Nutzungserklärung gehen Dokumente ohne Anonymisierung an OpenAI (gpt-4o-mini und gpt-4.1-mini), und die KI lässt sich nicht abschalten.",
          "Laut Datenschutzerklärung liegen die Daten unverschlüsselt auf Hetzner-Servern in Deutschland; sie rät allen, denen Datenschutz wichtig ist, zur selbst gehosteten Version.",
          "Laut KI-Nutzungserklärung gibt es keine menschliche Prüfung der KI-Ausgaben, und TaxHacker ersetzt keinen zertifizierten Buchhalter oder Steuerberater.",
          "Dieser Test ist keine Steuer- oder Rechtsberatung; prüfen Sie erkannte Beträge, Daten und Steuern selbst oder fragen Sie einen qualifizierten Steuerberater, bevor Sie sie in einer Steuererklärung verwenden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TaxHacker im Vergleich mit Alternativen",
        "content": [
          "Auch diese lesen Dokumente mit lokalen oder selbst gehosteten Werkzeugen."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "TaxHacker",
            "Sinnvoll, wenn": "Sie wollen Belege und Rechnungen als strukturierte Buchungen",
            "Preis": "Selbsthosting kostenlos; Cloud ab 10 €/Monat"
          },
          {
            "Werkzeug": "[Docspell](/de/power-local-llm/docspell-review)",
            "Sinnvoll, wenn": "Sie wollen ein Papierarchiv mit OCR, Tags und E-Mail-Import",
            "Preis": "Kostenlos, selbst gehostet"
          },
          {
            "Werkzeug": "[Docling](/de/power-local-llm/docling-review)",
            "Sinnvoll, wenn": "Sie wollen PDFs im eigenen Code in Markdown oder JSON umwandeln",
            "Preis": "Kostenlos, Open Source"
          },
          {
            "Werkzeug": "[SnapOtter](/de/power-local-llm/snapotter-review)",
            "Sinnvoll, wenn": "Sie wollen OCR und Dateiwerkzeuge in einem selbst gehosteten Werkzeugkasten",
            "Preis": "Open-Source-Edition kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich ein lokales Modell statt OpenAI nutzen?",
            "a": "Ja, in der selbst gehosteten Version. Laut README funktioniert TaxHacker mit einem lokalen OpenAI-kompatiblen Endpunkt wie Ollama, LM Studio, vLLM oder LocalAI und warnt, dass das Modell bei OCR-Aufgaben gut sein muss, weil Ergebnisse nicht garantiert sind. Die Cloud-Version nutzt laut eigener Erklärung OpenAI."
          },
          {
            "q": "Was kostet die Cloud-Version, und was passiert mit meinen Dateien?",
            "a": "Der Early-Adopter-Tarif kostet 10 € pro Monat mit 1 GB Speicher und 1.000 KI-Dateianalysen pro Monat. Laut KI-Nutzungserklärung werden Dokumente ohne Anonymisierung an OpenAI gesendet und die KI lässt sich nicht abschalten; die Datenschutzerklärung sagt, dass Dateien unverschlüsselt auf Hetzner-Servern in Deutschland liegen. Dieselbe Erklärung rät datenschutzbewussten Nutzern zum Selbsthosting."
          },
          {
            "q": "Welche Dokumente und Sprachen liest es?",
            "a": "Die README nennt Kassenbons, Restaurantrechnungen, Rechnungen, Kontoauszüge, Briefe und handschriftliche Belege, als Fotos oder PDFs, und sagt, es komme mit jeder Sprache und Währung zurecht. Genauigkeitswerte veröffentlicht sie nicht; testen Sie daher einige eigene Belege, etwa einen in nichtlateinischer Schrift, mit Ihrem gewählten Modell."
          },
          {
            "q": "Ist es für die Steuererklärung geeignet?",
            "a": "Die README sagt, es mache die Steuererklärung etwas einfacher, und nennt Berichte für Ihren Steuerberater, bezeichnet das Projekt aber zugleich als frühe Entwicklung. Laut KI-Nutzungserklärung können KI-Ausgaben Fehler enthalten und TaxHacker ersetzt keinen Steuerberater; prüfen Sie daher jede Zahl."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "TaxHacker eignet sich für Freiberufler und kleine Unternehmen, die Belege und Rechnungen in eine selbst gehostete Datenbank auslesen lassen wollen, Docker betreiben können und bereit sind, ein Cloud-Modell oder ein lokales OpenAI-kompatibles Modell zu wählen.",
          "Die Vorbehalte: Die README nennt das Projekt frühe Entwicklung und rät zur Nutzung auf eigenes Risiko, Ergebnisse mit lokalen Modellen sind nicht garantiert, der selbst gehostete Modus hat keine eingebaute Anmeldung, und die Cloud-Version sendet Dokumente an OpenAI und lässt sich nicht ohne KI betreiben."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[TaxHacker](https://taxhacker.app) — Projektwebsite.",
          "[README](https://github.com/vas3k/TaxHacker) — Funktionen, Docker-Setup, lokale Modelle.",
          "[Self-hosted public access](https://github.com/vas3k/TaxHacker/blob/main/docs/self-hosted-public-access.md) — eingebaute Anmeldung im selbst gehosteten Modus.",
          "[Cloud-Version](https://taxhacker.app/cloud) — Tarif, Speicher und Analysegrenzen.",
          "[KI-Nutzungserklärung](https://taxhacker.app/docs/ai) — Anbieter, gesendete Daten, Grenzen.",
          "[Datenschutzerklärung](https://taxhacker.app/docs/privacy_policy) — Hosting und Speicherung.",
          "[Releases](https://github.com/vas3k/TaxHacker/releases) — Version 0.8.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Docspell im Test](/de/power-local-llm/docspell-review) — ein selbst gehostetes Dokumentenarchiv mit OCR und Tagging.",
          "[Docling im Test](/de/power-local-llm/docling-review) — ein Dokumentenparser, der auf Ihrem Rechner läuft.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/taxhacker-review-hero-es.webp",
    "title": "Reseña de TaxHacker: extracción autoalojada de recibos y facturas con opción de modelo local",
    "seoTitle": "Reseña de TaxHacker: IA para recibos y facturas propios",
    "intro": "TaxHacker es una app de contabilidad de código abierto que alojas tú mismo. Subes fotos de recibos y facturas en PDF, y un modelo de IA de tu elección extrae importes, fechas, comercios e impuestos a una base de datos con búsqueda. Esta reseña cubre la instalación, qué modelos puede usar, qué hace la edición en la nube con tus archivos y dónde aconseja cautela el autor.",
    "metaDescription": "TaxHacker es una app autoalojada con licencia MIT que lee recibos y facturas con un modelo en la nube o uno local compatible con OpenAI. Instalación.",
    "twitterDescription": "Reseña de TaxHacker: extracción autoalojada de recibos y facturas con un modelo de IA en la nube o local, y el trato de datos de la edición cloud. Fuentes revisadas, sin pruebas propias.",
    "audience": "Autónomos, creadores independientes y pequeñas empresas que quieren recibos y facturas en una base de datos propia y pueden usar Docker.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "taxhacker review",
    "targetKeywords": [
      "reseña taxhacker",
      "taxhacker autoalojado",
      "escáner de recibos autoalojado",
      "ocr facturas ia local",
      "contabilidad ia autoalojada"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TaxHacker es una app de contabilidad autoalojada que lee fotos de recibos y facturas en PDF con un modelo de IA a tu elección, también uno local.** Es un híbrido: el README cita OpenAI, Google Gemini y Mistral y dice que un modelo local funciona mediante un endpoint compatible con OpenAI, con la advertencia de que los resultados no están garantizados. Esta reseña se basa en el sitio web, el README y el repositorio, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿TaxHacker guarda mis recibos en mi propio equipo?",
        "answer": "En la versión autoalojada, los archivos y la base de datos están en tu servidor, y según el README tus documentos nunca salen de tu control. El paso de IA va al proveedor que configures: una API en la nube recibe el documento; un modelo local compatible con OpenAI, por ejemplo servido con Ollama, no. La edición en la nube envía los documentos a OpenAI, según su propia declaración de uso de IA.",
        "bullets": [
          "Licencia MIT, gratis para autoalojar; la edición en la nube cuesta 10 € al mes en el plan para primeros usuarios.",
          "Docker Compose arranca la app y PostgreSQL; el proveedor de IA se indica en los ajustes de la app.",
          "El README dice que el proyecto sigue en desarrollo temprano y que se usa bajo tu propio riesgo."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener TaxHacker",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-taxhacker"
      },
      {
        "label": "Cómo funciona",
        "anchor": "how-it-runs"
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
            "text": "TaxHacker es una app de contabilidad autoalojada y de código abierto que lee fotos de recibos y facturas en PDF con un modelo de IA a tu elección y guarda los resultados en una base de datos con búsqueda."
          },
          {
            "type": "plain-terms",
            "text": "Subes un recibo o una factura, un modelo de IA lee importes, fechas y comercio, y TaxHacker los archiva como transacciones que puedes filtrar y exportar."
          }
        ],
        "items": [
          "Lee tickets de tienda, cuentas de restaurante, facturas, extractos bancarios, cartas y recibos manuscritos, según el README.",
          "Detecta la moneda y la convierte con tipos de cambio históricos; el README cita más de 170 monedas y 14 criptomonedas.",
          "Admite campos, categorías, proyectos y prompts de extracción propios, y exporta las transacciones filtradas a CSV con los documentos adjuntos.",
          "La versión 0.8.5 se publicó el 20 de julio de 2026; el último commit de la rama principal es del 20 de noviembre de 2026.",
          "El README dice que el proyecto sigue en desarrollo temprano; el modo autoalojado no tiene inicio de sesión integrado, según la documentación del proyecto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener TaxHacker",
        "content": [
          "**Descarga el `docker-compose.yml` del repositorio con `curl`, ejecuta `docker compose up` y abre la app en el puerto 7331; después indica en los ajustes una clave de proveedor de IA o un endpoint local.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[taxhacker.app](https://taxhacker.app)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[TaxHacker en GitHub](https://github.com/vas3k/TaxHacker)"
          },
          {
            "Elemento": "Guía de autoalojamiento",
            "Enlace": "[README en GitHub](https://github.com/vas3k/TaxHacker#-deployment-and-self-hosting)"
          },
          {
            "Elemento": "Edición en la nube",
            "Enlace": "[TaxHacker Cloud](https://taxhacker.app/cloud)"
          },
          {
            "Elemento": "Uso de IA",
            "Enlace": "[Declaración de uso de IA](https://taxhacker.app/docs/ai)"
          },
          {
            "Elemento": "Privacidad",
            "Enlace": "[Política de privacidad de TaxHacker](https://taxhacker.app/docs/privacy_policy)"
          }
        ],
        "note": "Para el inicio rápido hace falta Docker. La versión autoalojada necesita un proveedor de IA: una clave de API en la nube o un endpoint local compatible con OpenAI, que se indica en los ajustes. El README recomienda asegurarse de que un modelo local sea bueno en tareas de OCR, porque los resultados no están garantizados."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "TaxHacker"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "TaxHacker": "0.8.5 (publicada el 20 de julio de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "TaxHacker": "20 de noviembre de 2026 (último commit)"
          },
          {
            "Atributo": "Licencia",
            "TaxHacker": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "TaxHacker": "Autoalojado con Docker; edición en la nube"
          },
          {
            "Atributo": "Modelos de IA",
            "TaxHacker": "OpenAI, Gemini, Mistral o endpoint local"
          },
          {
            "Atributo": "OCR",
            "TaxHacker": "Lo hace el modelo de IA conectado"
          },
          {
            "Atributo": "Precio",
            "TaxHacker": "Gratis para autoalojar; nube desde 10 €/mes"
          },
          {
            "Atributo": "Mantenedor",
            "TaxHacker": "Proyecto de código abierto de vas3k"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-taxhacker",
        "title": "Qué hace TaxHacker",
        "content": [
          "**TaxHacker convierte fotos de recibos, facturas en PDF y documentos similares en transacciones estructuradas con comercio, fecha, importe, líneas e impuestos.** Los documentos pueden esperar en una zona «sin clasificar» hasta que los proceses a mano o con IA, y el README cita la categorización automática y la división de las líneas de una factura en transacciones separadas.",
          "Puedes definir campos, categorías y proyectos propios y escribir tus propios prompts para ellos; el prompt general del sistema también se puede cambiar en los ajustes.",
          "Las monedas se detectan y se convierten con los tipos de cambio de la fecha de la transacción. El README cita compatibilidad con más de 170 monedas y 14 criptomonedas.",
          "Las transacciones se filtran por fecha, categoría, proyecto, importe y campos propios, y se buscan por el texto reconocido. Las transacciones filtradas se exportan a CSV con los documentos adjuntos, y se puede descargar un archivo completo de datos."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Cómo funciona TaxHacker y qué modelos puede usar",
        "content": [
          "**TaxHacker es una app web Next.js con base de datos PostgreSQL; el archivo de Docker Compose arranca la app, un contenedor cron y la base de datos.** Qué modelo de IA lee tus documentos es un ajuste, no parte de la instalación."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "App",
            "Para qué sirve": "Interfaz web en el puerto 7331"
          },
          {
            "Ajuste": "Base de datos",
            "Para qué sirve": "PostgreSQL 17 o superior, iniciada por Compose"
          },
          {
            "Ajuste": "Proveedores de IA",
            "Para qué sirve": "OpenAI, Google Gemini, Mistral"
          },
          {
            "Ajuste": "Modelos locales",
            "Para qué sirve": "Endpoint de Ollama, LM Studio, vLLM o LocalAI"
          },
          {
            "Ajuste": "`SELF_HOSTED_MODE`",
            "Para qué sirve": "`true` desactiva el inicio de sesión integrado"
          },
          {
            "Ajuste": "`DISABLE_SIGNUP`",
            "Para qué sirve": "Bloquea nuevos registros"
          },
          {
            "Ajuste": "Subidas",
            "Para qué sirve": "Se guardan en `UPLOAD_PATH` en un volumen montado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**En la versión autoalojada, los archivos y la base de datos se quedan en tu servidor, y según el README tus documentos nunca salen de tu control; el paso de IA va adonde tú lo apuntes.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "Con un proveedor en la nube (OpenAI, Google Gemini o Mistral), cada documento analizado se envía a ese proveedor; según el README, tú eres responsable de la calidad y la privacidad de tus datos.",
          "Con un endpoint local compatible con OpenAI, como Ollama, LM Studio, vLLM o LocalAI, el modelo se ejecuta en tu propio hardware; el README advierte de que los resultados no están garantizados.",
          "La documentación del proyecto dice que el modo autoalojado desactiva el inicio de sesión integrado y presupone una red de confianza o un proxy inverso con su propia autenticación, así que no expongas la instancia directamente a internet.",
          "La edición en la nube cuesta 10 € al mes en el plan para primeros usuarios, con 1 GB de almacenamiento y 1000 análisis de archivos con IA al mes. Su declaración de uso de IA dice que los documentos van a OpenAI (gpt-4o-mini y gpt-4.1-mini) sin anonimizar y que la IA no se puede desactivar.",
          "Su política de privacidad dice que los datos se guardan sin cifrar en servidores de Hetzner en Alemania, y aconseja la versión autoalojada a quien le importe la privacidad.",
          "La declaración de uso de IA dice que no hay revisión humana de lo que produce la IA y que TaxHacker no sustituye a un contable certificado ni a un asesor fiscal.",
          "Esta reseña no es asesoramiento fiscal ni legal; comprueba tú mismo los importes, fechas e impuestos extraídos, o consulta a un profesional cualificado, antes de usarlos en una declaración de impuestos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TaxHacker frente a las alternativas",
        "content": [
          "Estas también leen documentos con herramientas locales o autoalojadas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "TaxHacker",
            "Elígela si": "Quieres recibos y facturas como transacciones estructuradas",
            "Precio": "Gratis para autoalojar; nube desde 10 €/mes"
          },
          {
            "Herramienta": "[Docspell](/es/power-local-llm/docspell-review)",
            "Elígela si": "Quieres un archivo de papeles con OCR, etiquetas e importación de correo",
            "Precio": "Gratis, autoalojado"
          },
          {
            "Herramienta": "[Docling](/es/power-local-llm/docling-review)",
            "Elígela si": "Quieres convertir PDF a Markdown o JSON en tu propio código",
            "Precio": "Gratis, código abierto"
          },
          {
            "Herramienta": "[SnapOtter](/es/power-local-llm/snapotter-review)",
            "Elígela si": "Quieres OCR y herramientas de archivos en una caja autoalojada",
            "Precio": "Edición abierta gratuita"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar un modelo local en lugar de OpenAI?",
            "a": "Sí, en la versión autoalojada. Según el README, TaxHacker funciona con un endpoint local compatible con OpenAI como Ollama, LM Studio, vLLM o LocalAI, y advierte de que el modelo debe ser bueno en tareas de OCR porque los resultados no están garantizados. La edición en la nube usa OpenAI, según su propia declaración."
          },
          {
            "q": "¿Cuánto cuesta la edición en la nube y qué pasa con mis archivos?",
            "a": "El plan para primeros usuarios cuesta 10 € al mes con 1 GB de almacenamiento y 1000 análisis de archivos con IA al mes. Según su declaración de uso de IA, los documentos se envían a OpenAI sin anonimizar y la IA no se puede desactivar, y la política de privacidad dice que los archivos se guardan sin cifrar en servidores de Hetzner en Alemania. La misma política aconseja autoalojar a quien cuide su privacidad."
          },
          {
            "q": "¿Qué documentos e idiomas lee?",
            "a": "El README cita tickets de tienda, cuentas de restaurante, facturas, extractos bancarios, cartas y recibos manuscritos, como fotos o PDF, y dice que maneja cualquier idioma y moneda. No publica cifras de precisión, así que prueba con algunos recibos tuyos, por ejemplo uno en un alfabeto no latino, con el modelo que elijas."
          },
          {
            "q": "¿Sirve para la declaración de impuestos?",
            "a": "El README dice que facilita un poco la declaración de impuestos y cita informes para tu contable, pero también describe el proyecto como desarrollo temprano. Según la declaración de uso de IA, lo que produce la IA puede contener errores y TaxHacker no sustituye a un contable; verifica cada cifra."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "TaxHacker encaja con autónomos y pequeñas empresas que quieren extraer recibos y facturas a una base de datos propia, pueden usar Docker y están dispuestos a elegir un modelo en la nube o uno local compatible con OpenAI.",
          "Las reservas: el README califica el proyecto de desarrollo temprano y dice que se usa bajo tu propio riesgo, los resultados con modelos locales no están garantizados, el modo autoalojado no tiene inicio de sesión integrado, y la edición en la nube envía documentos a OpenAI y no permite desactivar la IA."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[TaxHacker](https://taxhacker.app) — sitio web del proyecto.",
          "[README](https://github.com/vas3k/TaxHacker) — funciones, instalación con Docker, modelos locales.",
          "[Self-hosted public access](https://github.com/vas3k/TaxHacker/blob/main/docs/self-hosted-public-access.md) — inicio de sesión integrado en modo autoalojado.",
          "[Edición en la nube](https://taxhacker.app/cloud) — plan, almacenamiento y límites de análisis.",
          "[Declaración de uso de IA](https://taxhacker.app/docs/ai) — proveedores, datos enviados, límites.",
          "[Política de privacidad](https://taxhacker.app/docs/privacy_policy) — alojamiento y almacenamiento.",
          "[Releases](https://github.com/vas3k/TaxHacker/releases) — versión 0.8.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Docspell](/es/power-local-llm/docspell-review) — un archivo de documentos autoalojado con OCR y etiquetado.",
          "[Reseña de Docling](/es/power-local-llm/docling-review) — un analizador de documentos que se ejecuta en tu equipo.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/taxhacker-review-hero-fr.webp",
    "title": "Test de TaxHacker : extraction auto-hébergée de reçus et factures avec option de modèle local",
    "seoTitle": "Test de TaxHacker : IA auto-hébergée pour les reçus",
    "intro": "TaxHacker est une application de comptabilité open source que vous hébergez vous-même. Vous téléversez des photos de reçus et des factures PDF, et un modèle d’IA de votre choix en extrait montants, dates, commerçants et taxes dans une base consultable. Ce test couvre l’installation, les modèles utilisables, ce que fait l’édition cloud de vos fichiers et les points où l’auteur recommande la prudence.",
    "metaDescription": "TaxHacker est une application auto-hébergée sous licence MIT qui lit reçus et factures avec un modèle cloud ou local compatible OpenAI. Installation.",
    "twitterDescription": "Test de TaxHacker : extraction auto-hébergée de reçus et factures avec un modèle d’IA cloud ou local, et traitement des données de l’édition cloud. Sources vérifiées, non testé par nos soins.",
    "audience": "Indépendants, créateurs solo et petites entreprises qui veulent leurs reçus et factures dans une base qu’ils hébergent eux-mêmes et savent utiliser Docker.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "taxhacker review",
    "targetKeywords": [
      "test taxhacker",
      "taxhacker auto-hébergé",
      "scanner de reçus auto-hébergé",
      "ocr factures ia locale",
      "comptabilité ia auto-hébergée"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TaxHacker est une application de comptabilité auto-hébergée qui lit photos de reçus et factures PDF avec un modèle d’IA de votre choix, y compris local.** C’est un hybride : le README cite OpenAI, Google Gemini et Mistral et indique qu’un modèle local fonctionne via un point d’accès compatible OpenAI, en précisant que les résultats ne sont pas garantis. Ce test s’appuie sur le site, le README et le dépôt, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "TaxHacker garde-t-il mes reçus sur mon propre ordinateur ?",
        "answer": "Dans la version auto-hébergée, les fichiers et la base de données sont sur votre serveur, et selon le README vos documents ne quittent jamais votre contrôle. L’étape d’IA va chez le fournisseur que vous configurez : une API cloud reçoit le document, un modèle local compatible OpenAI, servi par exemple par Ollama, non. L’édition cloud envoie les documents à OpenAI, selon sa propre déclaration d’usage de l’IA.",
        "bullets": [
          "Licence MIT, gratuit à auto-héberger ; l’édition cloud coûte 10 € par mois avec l’offre pour premiers utilisateurs.",
          "Docker Compose lance l’application et PostgreSQL ; le fournisseur d’IA se renseigne dans les réglages.",
          "Le README indique que le projet est encore en développement précoce et à utiliser à vos risques."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir TaxHacker",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-taxhacker"
      },
      {
        "label": "Fonctionnement",
        "anchor": "how-it-runs"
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
            "text": "TaxHacker est une application de comptabilité open source et auto-hébergée qui lit photos de reçus et factures PDF avec un modèle d’IA de votre choix et range les résultats dans une base consultable."
          },
          {
            "type": "plain-terms",
            "text": "Vous téléversez un reçu ou une facture, un modèle d’IA lit montants, dates et commerçant, et TaxHacker les range en transactions que vous pouvez filtrer et exporter."
          }
        ],
        "items": [
          "Lit tickets de caisse, additions de restaurant, factures, relevés bancaires, courriers et reçus manuscrits, selon le README.",
          "Détecte la devise et la convertit avec les taux de change historiques ; le README cite plus de 170 devises et 14 cryptomonnaies.",
          "Gère champs, catégories, projets et prompts d’extraction personnalisés, et exporte les transactions filtrées en CSV avec les documents joints.",
          "La version 0.8.5 est sortie le 20 juillet 2026 ; le dernier commit de la branche principale date du 20 novembre 2026.",
          "Le README indique que le projet est encore en développement précoce ; le mode auto-hébergé n’a pas de connexion intégrée, selon la documentation du projet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir TaxHacker",
        "content": [
          "**Téléchargez le fichier `docker-compose.yml` du dépôt avec `curl`, lancez `docker compose up` et ouvrez l’application sur le port 7331 ; renseignez ensuite dans les réglages une clé de fournisseur d’IA ou un point d’accès local.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[taxhacker.app](https://taxhacker.app)"
          },
          {
            "Élément": "Code source",
            "Lien": "[TaxHacker sur GitHub](https://github.com/vas3k/TaxHacker)"
          },
          {
            "Élément": "Guide d’hébergement",
            "Lien": "[README sur GitHub](https://github.com/vas3k/TaxHacker#-deployment-and-self-hosting)"
          },
          {
            "Élément": "Édition cloud",
            "Lien": "[TaxHacker Cloud](https://taxhacker.app/cloud)"
          },
          {
            "Élément": "Usage de l’IA",
            "Lien": "[Déclaration d’usage de l’IA](https://taxhacker.app/docs/ai)"
          },
          {
            "Élément": "Confidentialité",
            "Lien": "[Politique de confidentialité de TaxHacker](https://taxhacker.app/docs/privacy_policy)"
          }
        ],
        "note": "Docker est nécessaire pour le démarrage rapide. La version auto-hébergée a besoin d’un fournisseur d’IA : une clé d’API cloud ou un point d’accès local compatible OpenAI, à renseigner dans les réglages. Le README recommande de s’assurer qu’un modèle local est bon en OCR, car les résultats ne sont pas garantis."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "TaxHacker"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "TaxHacker": "0.8.5 (sortie le 20 juillet 2026)"
          },
          {
            "Attribut": "Dernière mise à jour",
            "TaxHacker": "20 novembre 2026 (dernier commit)"
          },
          {
            "Attribut": "Licence",
            "TaxHacker": "MIT"
          },
          {
            "Attribut": "Plateforme",
            "TaxHacker": "Auto-hébergé avec Docker ; édition cloud"
          },
          {
            "Attribut": "Modèles d’IA",
            "TaxHacker": "OpenAI, Gemini, Mistral ou point d’accès local"
          },
          {
            "Attribut": "OCR",
            "TaxHacker": "Assuré par le modèle d’IA connecté"
          },
          {
            "Attribut": "Prix",
            "TaxHacker": "Gratuit à auto-héberger ; cloud dès 10 €/mois"
          },
          {
            "Attribut": "Mainteneur",
            "TaxHacker": "Projet open source de vas3k"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-taxhacker",
        "title": "Ce que fait TaxHacker",
        "content": [
          "**TaxHacker transforme photos de reçus, factures PDF et documents similaires en transactions structurées avec commerçant, date, montant, lignes et taxes.** Les documents peuvent attendre dans une zone « non triés » jusqu’à ce que vous les traitiez à la main ou avec l’IA, et le README cite la catégorisation automatique et la division des lignes d’une facture en transactions séparées.",
          "Vous pouvez définir vos propres champs, catégories et projets et écrire vos propres prompts pour eux ; le prompt système général peut aussi être modifié dans les réglages.",
          "Les devises sont détectées et converties avec les taux de change de la date de la transaction. Le README cite la prise en charge de plus de 170 devises et de 14 cryptomonnaies.",
          "Les transactions se filtrent par date, catégorie, projet, montant et champs personnalisés, et se recherchent dans le texte reconnu. Les transactions filtrées s’exportent en CSV avec les documents joints, et une archive complète des données peut être téléchargée."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Comment fonctionne TaxHacker et quels modèles il peut utiliser",
        "content": [
          "**TaxHacker est une application web Next.js avec une base PostgreSQL ; le fichier Docker Compose lance l’application, un conteneur cron et la base de données.** Le modèle d’IA qui lit vos documents est un réglage, pas une partie de l’installation."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "Application",
            "Rôle": "Interface web sur le port 7331"
          },
          {
            "Réglage": "Base de données",
            "Rôle": "PostgreSQL 17 ou plus, lancée par Compose"
          },
          {
            "Réglage": "Fournisseurs d’IA",
            "Rôle": "OpenAI, Google Gemini, Mistral"
          },
          {
            "Réglage": "Modèles locaux",
            "Rôle": "Point d’accès Ollama, LM Studio, vLLM ou LocalAI"
          },
          {
            "Réglage": "`SELF_HOSTED_MODE`",
            "Rôle": "`true` désactive la connexion intégrée"
          },
          {
            "Réglage": "`DISABLE_SIGNUP`",
            "Rôle": "Bloque les nouvelles inscriptions"
          },
          {
            "Réglage": "Téléversements",
            "Rôle": "Stockés dans `UPLOAD_PATH` sur un volume monté"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Dans la version auto-hébergée, fichiers et base de données restent sur votre serveur, et selon le README vos documents ne quittent jamais votre contrôle ; l’étape d’IA va là où vous la dirigez.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Avec un fournisseur cloud (OpenAI, Google Gemini ou Mistral), chaque document analysé est envoyé à ce fournisseur ; selon le README, vous êtes responsable de la qualité et de la confidentialité de vos données.",
          "Avec un point d’accès local compatible OpenAI comme Ollama, LM Studio, vLLM ou LocalAI, le modèle tourne sur votre propre matériel ; le README avertit que les résultats ne sont pas garantis.",
          "La documentation du projet indique que le mode auto-hébergé désactive la connexion intégrée et suppose un réseau de confiance ou un reverse proxy avec sa propre authentification ; n’exposez donc pas l’instance directement à Internet.",
          "L’édition cloud coûte 10 € par mois avec l’offre pour premiers utilisateurs, avec 1 Go de stockage et 1 000 analyses de fichiers par IA par mois. Sa déclaration d’usage de l’IA indique que les documents vont à OpenAI (gpt-4o-mini et gpt-4.1-mini) sans anonymisation et que l’IA ne peut pas être désactivée.",
          "Sa politique de confidentialité indique que les données sont stockées non chiffrées sur des serveurs Hetzner en Allemagne, et conseille la version auto-hébergée à qui tient à la confidentialité.",
          "La déclaration d’usage de l’IA indique qu’il n’y a pas de relecture humaine des résultats de l’IA et que TaxHacker ne remplace pas un comptable certifié ni un conseiller fiscal.",
          "Ce test ne constitue pas un conseil fiscal ni juridique ; vérifiez vous-même les montants, dates et taxes extraits, ou consultez un professionnel qualifié, avant de les utiliser dans une déclaration fiscale."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TaxHacker face aux alternatives",
        "content": [
          "Ces outils lisent aussi des documents avec des outils locaux ou auto-hébergés."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "TaxHacker",
            "À choisir si": "Vous voulez reçus et factures en transactions structurées",
            "Prix": "Gratuit à auto-héberger ; cloud dès 10 €/mois"
          },
          {
            "Outil": "[Docspell](/fr/power-local-llm/docspell-review)",
            "À choisir si": "Vous voulez des archives papier avec OCR, étiquettes et import d’e-mails",
            "Prix": "Gratuit, auto-hébergé"
          },
          {
            "Outil": "[Docling](/fr/power-local-llm/docling-review)",
            "À choisir si": "Vous voulez convertir des PDF en Markdown ou JSON dans votre code",
            "Prix": "Gratuit, open source"
          },
          {
            "Outil": "[SnapOtter](/fr/power-local-llm/snapotter-review)",
            "À choisir si": "Vous voulez OCR et outils de fichiers dans une boîte à outils auto-hébergée",
            "Prix": "Édition open source gratuite"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser un modèle local à la place d’OpenAI ?",
            "a": "Oui, dans la version auto-hébergée. Selon le README, TaxHacker fonctionne avec un point d’accès local compatible OpenAI comme Ollama, LM Studio, vLLM ou LocalAI, et avertit que le modèle doit être bon en OCR car les résultats ne sont pas garantis. L’édition cloud utilise OpenAI, selon sa propre déclaration."
          },
          {
            "q": "Combien coûte l’édition cloud, et que deviennent mes fichiers ?",
            "a": "L’offre pour premiers utilisateurs coûte 10 € par mois avec 1 Go de stockage et 1 000 analyses de fichiers par IA par mois. Selon sa déclaration d’usage de l’IA, les documents sont envoyés à OpenAI sans anonymisation et l’IA ne peut pas être désactivée, et la politique de confidentialité indique que les fichiers sont stockés non chiffrés sur des serveurs Hetzner en Allemagne. Cette même politique conseille l’auto-hébergement aux utilisateurs soucieux de confidentialité."
          },
          {
            "q": "Quels documents et quelles langues lit-il ?",
            "a": "Le README cite tickets de caisse, additions de restaurant, factures, relevés bancaires, courriers et reçus manuscrits, en photo ou en PDF, et indique qu’il gère toutes les langues et devises. Il ne publie aucun chiffre de précision ; testez donc quelques reçus à vous, par exemple un dans une écriture non latine, avec le modèle choisi."
          },
          {
            "q": "Est-il prêt pour la déclaration d’impôts ?",
            "a": "Le README indique qu’il facilite un peu la déclaration d’impôts et cite des rapports pour votre comptable, mais il qualifie aussi le projet de développement précoce. Selon la déclaration d’usage de l’IA, les résultats de l’IA peuvent contenir des erreurs et TaxHacker ne remplace pas un comptable ; vérifiez donc chaque chiffre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TaxHacker convient aux indépendants et petites entreprises qui veulent extraire reçus et factures dans une base qu’ils hébergent, savent utiliser Docker et acceptent de choisir un modèle cloud ou un modèle local compatible OpenAI.",
          "Les réserves : le README qualifie le projet de développement précoce et le dit à utiliser à vos risques, les résultats avec des modèles locaux ne sont pas garantis, le mode auto-hébergé n’a pas de connexion intégrée, et l’édition cloud envoie les documents à OpenAI et ne permet pas de couper l’IA."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[TaxHacker](https://taxhacker.app) — site du projet.",
          "[README](https://github.com/vas3k/TaxHacker) — fonctions, installation Docker, modèles locaux.",
          "[Self-hosted public access](https://github.com/vas3k/TaxHacker/blob/main/docs/self-hosted-public-access.md) — connexion intégrée en mode auto-hébergé.",
          "[Édition cloud](https://taxhacker.app/cloud) — offre, stockage et limites d’analyse.",
          "[Déclaration d’usage de l’IA](https://taxhacker.app/docs/ai) — fournisseurs, données envoyées, limites.",
          "[Politique de confidentialité](https://taxhacker.app/docs/privacy_policy) — hébergement et stockage.",
          "[Releases](https://github.com/vas3k/TaxHacker/releases) — version 0.8.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Docspell](/fr/power-local-llm/docspell-review) — des archives de documents auto-hébergées avec OCR et étiquetage.",
          "[Test de Docling](/fr/power-local-llm/docling-review) — un analyseur de documents qui tourne sur votre machine.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/taxhacker-review-hero-ja.webp",
    "title": "TaxHackerレビュー：ローカルモデルも選べるセルフホスト型のレシート・請求書読み取り",
    "seoTitle": "TaxHackerレビュー：レシート・請求書読み取りAIの導入と注意点",
    "intro": "TaxHackerは、自分でホストするオープンソースの会計アプリです。レシートの写真や請求書PDFをアップロードすると、選んだAIモデルが金額・日付・店名・税額を読み取り、検索できるデータベースに保存します。このレビューでは、導入方法、使えるモデル、クラウド版がファイルをどう扱うか、開発者が注意を促している点を整理します。",
    "metaDescription": "TaxHackerはMITライセンスのセルフホスト型アプリ。レシートと請求書をクラウドモデルまたはOpenAI互換のローカルモデルで読み取ります。導入方法と制約を解説します。",
    "twitterDescription": "TaxHackerレビュー：クラウドまたはローカルのAIモデルで読み取るセルフホスト型レシート・請求書管理と、クラウド版のデータの扱い。情報源を確認、実機テストは未実施。",
    "audience": "レシートや請求書を自分でホストするデータベースに入れたく、Dockerを扱えるフリーランス、個人開発者、小規模事業者向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "taxhacker review",
    "targetKeywords": [
      "taxhacker レビュー",
      "taxhacker セルフホスト",
      "レシート スキャナー セルフホスト",
      "請求書 ocr ローカル llm",
      "会計 ai セルフホスト"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TaxHackerは、レシート写真や請求書PDFを、ローカルモデルも含めて選べるAIモデルで読み取るセルフホスト型の会計アプリです。**クラウドとローカルのハイブリッドで、READMEはOpenAI、Google Gemini、Mistralを挙げ、ローカルモデルはOpenAI互換のエンドポイント経由で使えるとしたうえで、結果は保証されないと注意しています。このレビューはWebサイト、README、リポジトリに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "TaxHackerはレシートを自分のマシンに保存しますか。",
        "answer": "セルフホスト版では、ファイルとデータベースは自分のサーバーにあり、READMEによれば書類は自分の管理下から出ません。AIの処理は設定したプロバイダーに送られます。クラウドAPIには書類が渡り、Ollamaなどで動かすOpenAI互換のローカルモデルには渡りません。ホスト型のクラウド版は、自身のAI利用に関する説明によると書類をOpenAIに送ります。",
        "bullets": [
          "ライセンスはMIT、セルフホストは無料です。クラウド版は初期利用者向けプランで月額10ユーロです。",
          "Docker Composeでアプリ本体とPostgreSQLが起動し、AIプロバイダーはアプリの設定で入力します。",
          "READMEは、プロジェクトがまだ初期開発段階で、自己責任で使うよう述べています。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "TaxHackerの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-taxhacker"
      },
      {
        "label": "動作の仕組み",
        "anchor": "how-it-runs"
      },
      {
        "label": "プライバシーと制約",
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
            "text": "TaxHackerは、レシート写真や請求書PDFを選んだAIモデルで読み取り、結果を検索できるデータベースに保存する、オープンソースのセルフホスト型会計アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "レシートや請求書をアップロードすると、AIモデルが金額・日付・店名を読み取り、TaxHackerが絞り込みや書き出しのできる取引として整理します。"
          }
        ],
        "items": [
          "READMEによれば、店のレシート、飲食店の伝票、請求書、銀行明細、手紙、手書きのレシートを読み取れます。",
          "通貨を検出し、取引日の為替レートで換算します。READMEは170以上の通貨と14種類の暗号資産を挙げています。",
          "独自のフィールド、カテゴリ、プロジェクト、抽出プロンプトを設定でき、絞り込んだ取引を添付書類つきでCSVに書き出せます。",
          "バージョン0.8.5は2026年7月20日に公開され、メインブランチの最新コミットは2026年11月20日です。",
          "READMEはプロジェクトがまだ初期開発段階だとし、プロジェクトのドキュメントによればセルフホストモードには組み込みのログインがありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "TaxHackerの入手",
        "content": [
          "**リポジトリの`docker-compose.yml`を`curl`で取得し、`docker compose up`を実行してポート7331でアプリを開き、設定でAIプロバイダーのキーまたはローカルのエンドポイントを入力します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[taxhacker.app](https://taxhacker.app)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのTaxHacker](https://github.com/vas3k/TaxHacker)"
          },
          {
            "項目": "セルフホストの手順",
            "リンク": "[GitHubのREADME](https://github.com/vas3k/TaxHacker#-deployment-and-self-hosting)"
          },
          {
            "項目": "クラウド版",
            "リンク": "[TaxHacker Cloud](https://taxhacker.app/cloud)"
          },
          {
            "項目": "AI利用の説明",
            "リンク": "[AI利用に関する説明](https://taxhacker.app/docs/ai)"
          },
          {
            "項目": "プライバシー",
            "リンク": "[TaxHackerのプライバシーポリシー](https://taxhacker.app/docs/privacy_policy)"
          }
        ],
        "note": "クイックスタートにはDockerが必要です。セルフホスト版にはAIプロバイダーが必要で、クラウドAPIのキーかOpenAI互換のローカルエンドポイントを設定で入力します。READMEは、結果が保証されないため、ローカルモデルがOCRに強いか確認するよう勧めています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "TaxHacker"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "TaxHacker": "0.8.5（2026年7月20日公開）"
          },
          {
            "項目": "最終更新",
            "TaxHacker": "2026年11月20日（最新コミット）"
          },
          {
            "項目": "ライセンス",
            "TaxHacker": "MIT"
          },
          {
            "項目": "対応環境",
            "TaxHacker": "Dockerでセルフホスト、ホスト型クラウド版"
          },
          {
            "項目": "AIモデル",
            "TaxHacker": "OpenAI、Gemini、Mistral、ローカルエンドポイント"
          },
          {
            "項目": "OCR",
            "TaxHacker": "接続したAIモデルが担当"
          },
          {
            "項目": "価格",
            "TaxHacker": "セルフホストは無料、クラウド版は月額10ユーロから"
          },
          {
            "項目": "開発元",
            "TaxHacker": "vas3kのオープンソースプロジェクト"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-taxhacker",
        "title": "TaxHackerでできること",
        "content": [
          "**TaxHackerは、レシート写真、請求書PDFなどの書類を、店名・日付・金額・明細・税額を持つ構造化された取引に変えます。**書類は「未整理」の置き場で待たせ、手作業またはAIで処理でき、READMEは自動分類と、請求書の明細を別々の取引に分ける機能を挙げています。",
          "独自のフィールド、カテゴリ、プロジェクトを定義し、それぞれにプロンプトを書けます。全体のシステムプロンプトも設定で変更できます。",
          "通貨は検出され、取引日の為替レートで換算されます。READMEは170以上の通貨と14種類の暗号資産への対応を挙げています。",
          "取引は日付、カテゴリ、プロジェクト、金額、独自フィールドで絞り込め、認識したテキストで検索できます。絞り込んだ取引は添付書類つきでCSVに書き出せ、全データのアーカイブもダウンロードできます。"
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "TaxHackerの動作の仕組みと使えるモデル",
        "content": [
          "**TaxHackerはPostgreSQLデータベースを使うNext.jsのWebアプリで、Docker Composeファイルがアプリ、cronコンテナ、データベースを起動します。**書類を読み取るAIモデルはインストールではなく設定で選びます。"
        ],
        "columns": [
          "設定",
          "目的"
        ],
        "rows": [
          {
            "設定": "アプリ",
            "目的": "ポート7331のWeb画面"
          },
          {
            "設定": "データベース",
            "目的": "PostgreSQL 17以降。Composeが起動"
          },
          {
            "設定": "AIプロバイダー",
            "目的": "OpenAI、Google Gemini、Mistral"
          },
          {
            "設定": "ローカルモデル",
            "目的": "Ollama、LM Studio、vLLM、LocalAIのエンドポイント"
          },
          {
            "設定": "`SELF_HOSTED_MODE`",
            "目的": "`true`で組み込みログインが無効になる"
          },
          {
            "設定": "`DISABLE_SIGNUP`",
            "目的": "新規登録を止める"
          },
          {
            "設定": "アップロード",
            "目的": "マウントしたボリュームの`UPLOAD_PATH`に保存"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**セルフホスト版ではファイルとデータベースが自分のサーバーに残り、READMEによれば書類は自分の管理下から出ません。AIの処理は、設定した送信先に送られます。**PromptQuorumは通信を調べていません。"
        ],
        "items": [
          "クラウドのプロバイダー（OpenAI、Google Gemini、Mistral）を使うと、分析する書類ごとにそのプロバイダーへ送られます。READMEは、データの品質とプライバシーの責任は利用者にあるとしています。",
          "Ollama、LM Studio、vLLM、LocalAIなどのOpenAI互換のローカルエンドポイントを使えば、モデルは自分のハードウェアで動きます。READMEは結果が保証されないと警告しています。",
          "プロジェクトのドキュメントによれば、セルフホストモードでは組み込みのログインが無効になり、信頼できるネットワークか、独自の認証を持つリバースプロキシを前提としています。インスタンスをインターネットに直接公開しないでください。",
          "クラウド版は初期利用者向けプランで月額10ユーロ、ストレージ1 GB、AIによるファイル分析は月1,000回です。AI利用に関する説明によれば、書類は匿名化されずにOpenAI（gpt-4o-miniとgpt-4.1-mini）に送られ、AIを無効にすることはできません。",
          "プライバシーポリシーによれば、データはドイツのHetznerのサーバーに暗号化されずに保存され、プライバシーを重視する人にはセルフホスト版を勧めています。",
          "AI利用に関する説明によれば、AIの出力に人による確認はなく、TaxHackerは公認会計士や税理士の代わりにはなりません。",
          "このレビューは税務や法律の助言ではありません。読み取った金額、日付、税額は自分で確認するか、資格のある専門家に相談してから確定申告などに使ってください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TaxHackerと代替ツールの比較",
        "content": [
          "次のツールも、ローカルまたはセルフホストのツールで書類を読み取ります。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "TaxHacker",
            "向いている場合": "レシートと請求書を構造化した取引にしたい",
            "価格": "セルフホストは無料、クラウド版は月額10ユーロから"
          },
          {
            "ツール": "[Docspell](/ja/power-local-llm/docspell-review)",
            "向いている場合": "OCR・タグ・メール取り込み付きの紙書類アーカイブが欲しい",
            "価格": "無料・セルフホスト"
          },
          {
            "ツール": "[Docling](/ja/power-local-llm/docling-review)",
            "向いている場合": "自分のコードでPDFをMarkdownやJSONに変換したい",
            "価格": "無料・オープンソース"
          },
          {
            "ツール": "[SnapOtter](/ja/power-local-llm/snapotter-review)",
            "向いている場合": "OCRとファイルツールをセルフホストの1つにまとめたい",
            "価格": "オープンソース版は無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenAIの代わりにローカルモデルを使えますか。",
            "a": "はい、セルフホスト版で使えます。READMEによれば、TaxHackerはOllama、LM Studio、vLLM、LocalAIなどOpenAI互換のローカルエンドポイントで動作し、結果が保証されないため、モデルがOCRに強いか確認するよう警告しています。クラウド版は、自身の説明によればOpenAIを使います。"
          },
          {
            "q": "クラウド版の料金と、ファイルの扱いは。",
            "a": "初期利用者向けプランは月額10ユーロで、ストレージ1 GB、AIによるファイル分析は月1,000回です。AI利用に関する説明によれば、書類は匿名化されずにOpenAIへ送られ、AIは無効にできません。プライバシーポリシーによれば、ファイルはドイツのHetznerのサーバーに暗号化されずに保存されます。同ポリシーは、プライバシーを重視する人にセルフホストを勧めています。"
          },
          {
            "q": "どんな書類と言語を読み取れますか。",
            "a": "READMEは、店のレシート、飲食店の伝票、請求書、銀行明細、手紙、手書きのレシートを写真またはPDFで読み取れるとし、あらゆる言語と通貨に対応すると述べています。精度の数値は公開されていないため、日本語の領収書など自分のレシートを数枚、選んだモデルで試してください。"
          },
          {
            "q": "確定申告にそのまま使えますか。",
            "a": "READMEは、確定申告を少し楽にするとし、会計士向けのレポートを挙げていますが、プロジェクトは初期開発段階だとも述べています。AI利用に関する説明によれば、AIの出力には誤りがあり得て、TaxHackerは会計士の代わりになりません。すべての数字を確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "TaxHackerは、レシートと請求書を自分でホストするデータベースに読み取りたく、Dockerを扱え、クラウドモデルかOpenAI互換のローカルモデルを選べるフリーランスや小規模事業者に向いています。",
          "留意点は、READMEがプロジェクトを初期開発段階とし自己責任での利用を求めていること、ローカルモデルの結果が保証されないこと、セルフホストモードに組み込みのログインがないこと、クラウド版が書類をOpenAIに送りAIを無効にできないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[TaxHacker](https://taxhacker.app) — プロジェクトのWebサイト。",
          "[README](https://github.com/vas3k/TaxHacker) — 機能、Docker導入、ローカルモデル。",
          "[Self-hosted public access](https://github.com/vas3k/TaxHacker/blob/main/docs/self-hosted-public-access.md) — セルフホストモードの組み込みログイン。",
          "[クラウド版](https://taxhacker.app/cloud) — プラン、ストレージ、分析回数の上限。",
          "[AI利用に関する説明](https://taxhacker.app/docs/ai) — プロバイダー、送信データ、制限。",
          "[プライバシーポリシー](https://taxhacker.app/docs/privacy_policy) — ホスティングと保存。",
          "[Releases](https://github.com/vas3k/TaxHacker/releases) — バージョン0.8.5。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Docspellレビュー](/ja/power-local-llm/docspell-review) — OCRとタグ付けを備えたセルフホスト文書アーカイブ。",
          "[Doclingレビュー](/ja/power-local-llm/docling-review) — 自分のマシンで動く文書パーサー。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/taxhacker-review-hero-zh.webp",
    "title": "TaxHacker 评测：可选本地模型的自托管收据与发票提取工具",
    "seoTitle": "TaxHacker 评测：自托管收据发票 AI 工具详解",
    "intro": "TaxHacker 是一款开源、需要自己托管的记账应用。你上传收据照片和发票 PDF，由你选择的 AI 模型提取金额、日期、商户和税额，存入可搜索的数据库。本评测介绍安装方式、可用的模型、云端版如何处理你的文件，以及开发者提醒要谨慎的地方。",
    "metaDescription": "TaxHacker 是采用 MIT 许可的自托管应用，可用云端模型或兼容 OpenAI 的本地模型读取收据和发票。介绍安装方式、云端版与使用限制。",
    "twitterDescription": "TaxHacker 评测：用云端或本地 AI 模型读取收据和发票的自托管工具，以及云端版的数据处理方式。来源已核对，未经实测。",
    "audience": "想把收据和发票放进自己托管的数据库、并能使用 Docker 的自由职业者、独立开发者和小型企业。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "taxhacker review",
    "targetKeywords": [
      "taxhacker 评测",
      "taxhacker 自托管",
      "收据扫描 自托管",
      "发票 ocr 本地模型",
      "自托管 记账 ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TaxHacker 是一款自托管记账应用，用你选择的 AI 模型（包括本地模型）读取收据照片和发票 PDF。**它是云端与本地的混合方案：README 列出 OpenAI、Google Gemini 和 Mistral，并称本地模型可通过兼容 OpenAI 的端点使用，同时提醒结果不作保证。本评测依据网站、README 和代码仓库，未经实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "TaxHacker 会把我的收据留在自己的电脑上吗？",
        "answer": "在自托管版本中，文件和数据库运行在你的服务器上，README 称你的文档不会离开你的掌控。AI 这一步会发往你配置的提供方：云端 API 会收到文档，而兼容 OpenAI 的本地模型（例如通过 Ollama 提供的）不会。托管的云端版会把文档发送给 OpenAI，这是其自己的 AI 使用说明所述。",
        "bullets": [
          "采用 MIT 许可，自托管免费；云端版的早期用户方案为每月 10 欧元。",
          "Docker Compose 会启动应用和 PostgreSQL；AI 提供方在应用设置中填写。",
          "README 称该项目仍处于早期开发阶段，使用风险自负。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 TaxHacker",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能介绍",
        "anchor": "what-is-taxhacker"
      },
      {
        "label": "运行方式",
        "anchor": "how-it-runs"
      },
      {
        "label": "隐私与限制",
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
            "text": "TaxHacker 是一款开源的自托管记账应用，用你选择的 AI 模型读取收据照片和发票 PDF，并把结果存入可搜索的数据库。"
          },
          {
            "type": "plain-terms",
            "text": "你上传收据或发票，AI 模型读取金额、日期和商户，TaxHacker 把它们整理成可以筛选和导出的交易记录。"
          }
        ],
        "items": [
          "据 README，可读取商店小票、餐厅账单、发票、银行对账单、信函和手写收据。",
          "识别币种并按交易日的历史汇率换算；README 列出 170 多种货币和 14 种加密货币。",
          "支持自定义字段、类别、项目和提取提示词，并可把筛选后的交易连同附件导出为 CSV。",
          "0.8.5 版发布于 2026 年 7 月 20 日；主分支最近一次提交是 2026 年 11 月 20 日。",
          "README 称项目仍处于早期开发阶段；据项目文档，自托管模式没有内置登录。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 TaxHacker",
        "content": [
          "**用 `curl` 从仓库下载 `docker-compose.yml`，运行 `docker compose up`，在 7331 端口打开应用；然后在设置中填入 AI 提供方的密钥或本地端点。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[taxhacker.app](https://taxhacker.app)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 TaxHacker](https://github.com/vas3k/TaxHacker)"
          },
          {
            "项目": "自托管指南",
            "链接": "[GitHub 上的 README](https://github.com/vas3k/TaxHacker#-deployment-and-self-hosting)"
          },
          {
            "项目": "云端版",
            "链接": "[TaxHacker Cloud](https://taxhacker.app/cloud)"
          },
          {
            "项目": "AI 使用说明",
            "链接": "[AI 使用说明](https://taxhacker.app/docs/ai)"
          },
          {
            "项目": "隐私政策",
            "链接": "[TaxHacker 隐私政策](https://taxhacker.app/docs/privacy_policy)"
          }
        ],
        "note": "快速开始需要 Docker。自托管版本需要 AI 提供方：云端 API 密钥，或兼容 OpenAI 的本地端点，在设置中填写。README 建议确认本地模型擅长 OCR 任务，因为结果不作保证。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "TaxHacker"
        ],
        "rows": [
          {
            "属性": "版本",
            "TaxHacker": "0.8.5（2026 年 7 月 20 日发布）"
          },
          {
            "属性": "最近更新",
            "TaxHacker": "2026 年 11 月 20 日（最近一次提交）"
          },
          {
            "属性": "许可证",
            "TaxHacker": "MIT"
          },
          {
            "属性": "平台",
            "TaxHacker": "Docker 自托管；托管云端版"
          },
          {
            "属性": "AI 模型",
            "TaxHacker": "OpenAI、Gemini、Mistral 或本地端点"
          },
          {
            "属性": "OCR",
            "TaxHacker": "由所连接的 AI 模型完成"
          },
          {
            "属性": "价格",
            "TaxHacker": "自托管免费；云端版每月 10 欧元起"
          },
          {
            "属性": "维护方",
            "TaxHacker": "vas3k 的开源项目"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-taxhacker",
        "title": "TaxHacker 能做什么",
        "content": [
          "**TaxHacker 把收据照片、发票 PDF 等文档转成带商户、日期、金额、明细和税额的结构化交易。**文档可以先放在“未整理”区，之后手动或用 AI 处理，README 列出自动分类，以及把发票明细拆成多笔交易。",
          "你可以定义自己的字段、类别和项目，并为它们编写提示词；通用的系统提示词也可以在设置中修改。",
          "币种会被识别，并按交易日的汇率换算。README 列出对 170 多种货币和 14 种加密货币的支持。",
          "交易可按日期、类别、项目、金额和自定义字段筛选，也可按识别出的文本搜索。筛选后的交易连同附件导出为 CSV，还可以下载完整的数据存档。"
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "TaxHacker 如何运行，可用哪些模型",
        "content": [
          "**TaxHacker 是带 PostgreSQL 数据库的 Next.js 网页应用；Docker Compose 文件会启动应用、一个 cron 容器和数据库。**由哪个 AI 模型读取你的文档是一项设置，而不是安装的一部分。"
        ],
        "columns": [
          "设置",
          "用途"
        ],
        "rows": [
          {
            "设置": "应用",
            "用途": "7331 端口的网页界面"
          },
          {
            "设置": "数据库",
            "用途": "PostgreSQL 17 或更高，由 Compose 启动"
          },
          {
            "设置": "AI 提供方",
            "用途": "OpenAI、Google Gemini、Mistral"
          },
          {
            "设置": "本地模型",
            "用途": "Ollama、LM Studio、vLLM 或 LocalAI 端点"
          },
          {
            "设置": "`SELF_HOSTED_MODE`",
            "用途": "`true` 会关闭内置登录"
          },
          {
            "设置": "`DISABLE_SIGNUP`",
            "用途": "禁止新用户注册"
          },
          {
            "设置": "上传文件",
            "用途": "存放在挂载卷的 `UPLOAD_PATH` 中"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**在自托管版本中，文件和数据库留在你的服务器上，README 称你的文档不会离开你的掌控；AI 这一步会发往你指定的地方。**PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "使用云端提供方（OpenAI、Google Gemini 或 Mistral）时，每份被分析的文档都会发送给该提供方；README 称数据的质量和隐私由你自己负责。",
          "使用 Ollama、LM Studio、vLLM 或 LocalAI 这类兼容 OpenAI 的本地端点时，模型运行在你自己的硬件上；README 警告结果不作保证。",
          "项目文档称，自托管模式会关闭内置登录，并假定处于可信网络或带有自身认证的反向代理之后，因此不要把实例直接暴露到互联网。",
          "云端版的早期用户方案为每月 10 欧元，含 1 GB 存储和每月 1000 次 AI 文件分析。其 AI 使用说明称，文档未经匿名化就发送给 OpenAI（gpt-4o-mini 和 gpt-4.1-mini），且无法关闭 AI。",
          "其隐私政策称数据未加密存放在德国的 Hetzner 服务器上，并建议重视隐私的人使用自托管版本。",
          "据 AI 使用说明，AI 的输出没有人工审核，TaxHacker 不能替代注册会计师或税务顾问。",
          "本评测不构成税务或法律建议；在把提取出的金额、日期和税额用于报税之前，请自行核对，或咨询有资质的专业人士。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TaxHacker 与替代方案对比",
        "content": [
          "以下工具同样用本地或自托管工具读取文档。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "TaxHacker",
            "适合场景": "想把收据和发票变成结构化交易",
            "价格": "自托管免费；云端版每月 10 欧元起"
          },
          {
            "工具": "[Docspell](/zh/power-local-llm/docspell-review)",
            "适合场景": "想要带 OCR、标签和邮件导入的纸质文件档案",
            "价格": "免费，自托管"
          },
          {
            "工具": "[Docling](/zh/power-local-llm/docling-review)",
            "适合场景": "想在自己的代码里把 PDF 转成 Markdown 或 JSON",
            "价格": "免费，开源"
          },
          {
            "工具": "[SnapOtter](/zh/power-local-llm/snapotter-review)",
            "适合场景": "想把 OCR 和文件工具放进一个自托管工具箱",
            "价格": "开源版免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以用本地模型代替 OpenAI 吗？",
            "a": "可以，在自托管版本中。据 README，TaxHacker 可配合 Ollama、LM Studio、vLLM 或 LocalAI 等兼容 OpenAI 的本地端点使用，并警告模型必须擅长 OCR 任务，因为结果不作保证。云端版据其自己的说明使用 OpenAI。"
          },
          {
            "q": "云端版多少钱，我的文件会怎样？",
            "a": "早期用户方案为每月 10 欧元，含 1 GB 存储和每月 1000 次 AI 文件分析。据其 AI 使用说明，文档未经匿名化就发送给 OpenAI，且无法关闭 AI；隐私政策称文件未加密存放在德国的 Hetzner 服务器上。该政策建议重视隐私的用户选择自托管。"
          },
          {
            "q": "它能读取哪些文档和语言？",
            "a": "README 列出商店小票、餐厅账单、发票、银行对账单、信函和手写收据，照片或 PDF 均可，并称可处理任何语言和币种。它没有公布准确率数据，所以请用你选择的模型试几张自己的收据，例如一张中文发票。"
          },
          {
            "q": "可以直接用来报税吗？",
            "a": "README 称它能让报税稍微轻松一些，并列出给会计师的报表，但同时也称项目处于早期开发阶段。据 AI 使用说明，AI 的输出可能有错误，TaxHacker 不能替代会计师，所以请核对每一个数字。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "TaxHacker 适合想把收据和发票提取到自己托管的数据库、会用 Docker，并愿意选择云端模型或兼容 OpenAI 的本地模型的自由职业者和小型企业。",
          "需要留意：README 称项目处于早期开发阶段，使用风险自负；本地模型的结果不作保证；自托管模式没有内置登录；云端版会把文档发送给 OpenAI，且无法关闭 AI。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[TaxHacker](https://taxhacker.app) — 项目官网。",
          "[README](https://github.com/vas3k/TaxHacker) — 功能、Docker 部署、本地模型。",
          "[Self-hosted public access](https://github.com/vas3k/TaxHacker/blob/main/docs/self-hosted-public-access.md) — 自托管模式下的内置登录。",
          "[云端版](https://taxhacker.app/cloud) — 方案、存储和分析次数限制。",
          "[AI 使用说明](https://taxhacker.app/docs/ai) — 提供方、发送的数据、限制。",
          "[隐私政策](https://taxhacker.app/docs/privacy_policy) — 托管与存储。",
          "[Releases](https://github.com/vas3k/TaxHacker/releases) — 0.8.5 版。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Docspell 评测](/zh/power-local-llm/docspell-review) — 带 OCR 和标签的自托管文档档案。",
          "[Docling 评测](/zh/power-local-llm/docling-review) — 在你自己机器上运行的文档解析工具。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/taxhacker-review-hero-pt.webp",
    "title": "Análise do TaxHacker: extração auto-hospedada de recibos e faturas com opção de modelo local",
    "seoTitle": "Análise do TaxHacker: IA auto-hospedada para recibos",
    "intro": "O TaxHacker é um app de contabilidade de código aberto que você hospeda por conta própria. Você envia fotos de recibos e faturas em PDF, e um modelo de IA da sua escolha extrai valores, datas, estabelecimentos e impostos para um banco de dados pesquisável. Esta análise cobre a instalação, quais modelos ele pode usar, o que a edição na nuvem faz com seus arquivos e onde o autor recomenda cautela.",
    "metaDescription": "O TaxHacker é um app auto-hospedado com licença MIT que lê recibos e faturas com modelo na nuvem ou local compatível com OpenAI. Instalação e limites.",
    "twitterDescription": "Análise do TaxHacker: extração auto-hospedada de recibos e faturas com modelo de IA na nuvem ou local, e o tratamento de dados da edição cloud. Fontes verificadas, sem testes próprios.",
    "audience": "Autônomos, criadores independentes e pequenas empresas que querem recibos e faturas em um banco de dados próprio e sabem usar Docker.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "taxhacker review",
    "targetKeywords": [
      "análise taxhacker",
      "taxhacker auto-hospedado",
      "scanner de recibos auto-hospedado",
      "ocr faturas ia local",
      "contabilidade ia auto-hospedada"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O TaxHacker é um app de contabilidade auto-hospedado que lê fotos de recibos e faturas em PDF com um modelo de IA da sua escolha, inclusive um local.** É um híbrido: o README cita OpenAI, Google Gemini e Mistral e diz que um modelo local funciona por um endpoint compatível com OpenAI, com a ressalva de que os resultados não são garantidos. Esta análise se baseia no site, no README e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O TaxHacker mantém meus recibos no meu próprio computador?",
        "answer": "Na versão auto-hospedada, os arquivos e o banco de dados ficam no seu servidor, e segundo o README seus documentos nunca saem do seu controle. A etapa de IA vai para o provedor que você configurar: uma API na nuvem recebe o documento; um modelo local compatível com OpenAI, servido por exemplo pelo Ollama, não. A edição na nuvem envia os documentos à OpenAI, segundo a própria declaração de uso de IA.",
        "bullets": [
          "Licença MIT, grátis para auto-hospedar; a edição na nuvem custa €10 por mês no plano para primeiros usuários.",
          "O Docker Compose inicia o app e o PostgreSQL; o provedor de IA é informado nas configurações do app.",
          "O README diz que o projeto ainda está em desenvolvimento inicial e que o uso é por sua conta e risco."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o TaxHacker",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-taxhacker"
      },
      {
        "label": "Como funciona",
        "anchor": "how-it-runs"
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
            "text": "O TaxHacker é um app de contabilidade auto-hospedado e de código aberto que lê fotos de recibos e faturas em PDF com um modelo de IA da sua escolha e guarda os resultados em um banco de dados pesquisável."
          },
          {
            "type": "plain-terms",
            "text": "Você envia um recibo ou uma fatura, um modelo de IA lê valores, datas e estabelecimento, e o TaxHacker os arquiva como transações que você pode filtrar e exportar."
          }
        ],
        "items": [
          "Lê cupons de loja, contas de restaurante, faturas, extratos bancários, cartas e recibos manuscritos, segundo o README.",
          "Detecta a moeda e converte com taxas de câmbio históricas; o README cita mais de 170 moedas e 14 criptomoedas.",
          "Aceita campos, categorias, projetos e prompts de extração próprios, e exporta as transações filtradas em CSV com os documentos anexados.",
          "A versão 0.8.5 foi lançada em 20 de julho de 2026; o último commit do ramo principal é de 20 de novembro de 2026.",
          "O README diz que o projeto ainda está em desenvolvimento inicial; o modo auto-hospedado não tem login integrado, segundo a documentação do projeto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o TaxHacker",
        "content": [
          "**Baixe o `docker-compose.yml` do repositório com `curl`, execute `docker compose up` e abra o app na porta 7331; depois informe nas configurações uma chave de provedor de IA ou um endpoint local.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[taxhacker.app](https://taxhacker.app)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[TaxHacker no GitHub](https://github.com/vas3k/TaxHacker)"
          },
          {
            "Item": "Guia de hospedagem",
            "Link": "[README no GitHub](https://github.com/vas3k/TaxHacker#-deployment-and-self-hosting)"
          },
          {
            "Item": "Edição na nuvem",
            "Link": "[TaxHacker Cloud](https://taxhacker.app/cloud)"
          },
          {
            "Item": "Uso de IA",
            "Link": "[Declaração de uso de IA](https://taxhacker.app/docs/ai)"
          },
          {
            "Item": "Privacidade",
            "Link": "[Política de privacidade do TaxHacker](https://taxhacker.app/docs/privacy_policy)"
          }
        ],
        "note": "O Docker é necessário para o início rápido. A versão auto-hospedada precisa de um provedor de IA: uma chave de API na nuvem ou um endpoint local compatível com OpenAI, informado nas configurações. O README recomenda garantir que um modelo local seja bom em tarefas de OCR, porque os resultados não são garantidos."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "TaxHacker"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "TaxHacker": "0.8.5 (lançada em 20 de julho de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "TaxHacker": "20 de novembro de 2026 (último commit)"
          },
          {
            "Atributo": "Licença",
            "TaxHacker": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "TaxHacker": "Auto-hospedado com Docker; edição na nuvem"
          },
          {
            "Atributo": "Modelos de IA",
            "TaxHacker": "OpenAI, Gemini, Mistral ou endpoint local"
          },
          {
            "Atributo": "OCR",
            "TaxHacker": "Feito pelo modelo de IA conectado"
          },
          {
            "Atributo": "Preço",
            "TaxHacker": "Grátis para auto-hospedar; nuvem a partir de €10/mês"
          },
          {
            "Atributo": "Mantenedor",
            "TaxHacker": "Projeto de código aberto de vas3k"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-taxhacker",
        "title": "O que o TaxHacker faz",
        "content": [
          "**O TaxHacker transforma fotos de recibos, faturas em PDF e documentos parecidos em transações estruturadas com estabelecimento, data, valor, itens e impostos.** Os documentos podem esperar numa área «não classificados» até você processá-los à mão ou com IA, e o README cita a categorização automática e a divisão dos itens de uma fatura em transações separadas.",
          "Você pode definir campos, categorias e projetos próprios e escrever prompts para eles; o prompt geral do sistema também pode ser alterado nas configurações.",
          "As moedas são detectadas e convertidas com as taxas de câmbio da data da transação. O README cita suporte a mais de 170 moedas e 14 criptomoedas.",
          "As transações podem ser filtradas por data, categoria, projeto, valor e campos próprios e pesquisadas pelo texto reconhecido. As transações filtradas são exportadas em CSV com os documentos anexados, e é possível baixar um arquivo completo dos dados."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Como o TaxHacker funciona e quais modelos ele pode usar",
        "content": [
          "**O TaxHacker é um app web Next.js com banco de dados PostgreSQL; o arquivo do Docker Compose inicia o app, um contêiner cron e o banco.** Qual modelo de IA lê seus documentos é uma configuração, não parte da instalação."
        ],
        "columns": [
          "Ajuste",
          "Finalidade"
        ],
        "rows": [
          {
            "Ajuste": "App",
            "Finalidade": "Interface web na porta 7331"
          },
          {
            "Ajuste": "Banco de dados",
            "Finalidade": "PostgreSQL 17 ou superior, iniciado pelo Compose"
          },
          {
            "Ajuste": "Provedores de IA",
            "Finalidade": "OpenAI, Google Gemini, Mistral"
          },
          {
            "Ajuste": "Modelos locais",
            "Finalidade": "Endpoint do Ollama, LM Studio, vLLM ou LocalAI"
          },
          {
            "Ajuste": "`SELF_HOSTED_MODE`",
            "Finalidade": "`true` desativa o login integrado"
          },
          {
            "Ajuste": "`DISABLE_SIGNUP`",
            "Finalidade": "Bloqueia novos cadastros"
          },
          {
            "Ajuste": "Uploads",
            "Finalidade": "Ficam em `UPLOAD_PATH` num volume montado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Na versão auto-hospedada, arquivos e banco de dados ficam no seu servidor, e segundo o README seus documentos nunca saem do seu controle; a etapa de IA vai para onde você a apontar.** A PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "Com um provedor na nuvem (OpenAI, Google Gemini ou Mistral), cada documento analisado é enviado a esse provedor; segundo o README, você é responsável pela qualidade e pela privacidade dos seus dados.",
          "Com um endpoint local compatível com OpenAI, como Ollama, LM Studio, vLLM ou LocalAI, o modelo roda no seu próprio hardware; o README alerta que os resultados não são garantidos.",
          "A documentação do projeto diz que o modo auto-hospedado desativa o login integrado e pressupõe uma rede confiável ou um proxy reverso com autenticação própria; portanto, não exponha a instância diretamente à internet.",
          "A edição na nuvem custa €10 por mês no plano para primeiros usuários, com 1 GB de armazenamento e 1.000 análises de arquivos por IA por mês. A declaração de uso de IA diz que os documentos vão à OpenAI (gpt-4o-mini e gpt-4.1-mini) sem anonimização e que a IA não pode ser desativada.",
          "A política de privacidade diz que os dados ficam sem criptografia em servidores da Hetzner na Alemanha e aconselha a versão auto-hospedada a quem se importa com privacidade.",
          "A declaração de uso de IA diz que não há revisão humana do que a IA produz e que o TaxHacker não substitui um contador certificado nem um consultor tributário.",
          "Esta análise não é aconselhamento tributário nem jurídico; confira você mesmo os valores, datas e impostos extraídos, ou consulte um profissional qualificado, antes de usá-los em uma declaração de impostos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TaxHacker e alternativas",
        "content": [
          "Estas também leem documentos com ferramentas locais ou auto-hospedadas."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "TaxHacker",
            "Escolha se": "Você quer recibos e faturas como transações estruturadas",
            "Preço": "Grátis para auto-hospedar; nuvem a partir de €10/mês"
          },
          {
            "Ferramenta": "[Docspell](/pt/power-local-llm/docspell-review)",
            "Escolha se": "Você quer um arquivo de papéis com OCR, tags e importação de e-mails",
            "Preço": "Grátis, auto-hospedado"
          },
          {
            "Ferramenta": "[Docling](/pt/power-local-llm/docling-review)",
            "Escolha se": "Você quer converter PDFs em Markdown ou JSON no seu próprio código",
            "Preço": "Grátis, código aberto"
          },
          {
            "Ferramenta": "[SnapOtter](/pt/power-local-llm/snapotter-review)",
            "Escolha se": "Você quer OCR e ferramentas de arquivos numa caixa auto-hospedada",
            "Preço": "Edição aberta gratuita"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar um modelo local no lugar da OpenAI?",
            "a": "Sim, na versão auto-hospedada. Segundo o README, o TaxHacker funciona com um endpoint local compatível com OpenAI, como Ollama, LM Studio, vLLM ou LocalAI, e alerta que o modelo precisa ser bom em tarefas de OCR porque os resultados não são garantidos. A edição na nuvem usa a OpenAI, segundo a própria declaração."
          },
          {
            "q": "Quanto custa a edição na nuvem e o que acontece com meus arquivos?",
            "a": "O plano para primeiros usuários custa €10 por mês, com 1 GB de armazenamento e 1.000 análises de arquivos por IA por mês. Segundo a declaração de uso de IA, os documentos são enviados à OpenAI sem anonimização e a IA não pode ser desativada, e a política de privacidade diz que os arquivos ficam sem criptografia em servidores da Hetzner na Alemanha. A mesma política aconselha quem se preocupa com privacidade a auto-hospedar."
          },
          {
            "q": "Quais documentos e idiomas ele lê?",
            "a": "O README cita cupons de loja, contas de restaurante, faturas, extratos bancários, cartas e recibos manuscritos, em foto ou PDF, e diz que lida com qualquer idioma e moeda. Não publica números de precisão; teste alguns recibos seus, por exemplo um em alfabeto não latino, com o modelo que escolher."
          },
          {
            "q": "Serve para a declaração de impostos?",
            "a": "O README diz que facilita um pouco a declaração de impostos e cita relatórios para o seu contador, mas também descreve o projeto como desenvolvimento inicial. Segundo a declaração de uso de IA, o que a IA produz pode conter erros e o TaxHacker não substitui um contador; confira cada número."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O TaxHacker serve a autônomos e pequenas empresas que querem extrair recibos e faturas para um banco de dados próprio, sabem usar Docker e aceitam escolher um modelo na nuvem ou um local compatível com OpenAI.",
          "As ressalvas: o README chama o projeto de desenvolvimento inicial e diz para usá-lo por sua conta e risco, os resultados com modelos locais não são garantidos, o modo auto-hospedado não tem login integrado, e a edição na nuvem envia documentos à OpenAI e não permite desativar a IA."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[TaxHacker](https://taxhacker.app) — site do projeto.",
          "[README](https://github.com/vas3k/TaxHacker) — recursos, instalação com Docker, modelos locais.",
          "[Self-hosted public access](https://github.com/vas3k/TaxHacker/blob/main/docs/self-hosted-public-access.md) — login integrado no modo auto-hospedado.",
          "[Edição na nuvem](https://taxhacker.app/cloud) — plano, armazenamento e limites de análise.",
          "[Declaração de uso de IA](https://taxhacker.app/docs/ai) — provedores, dados enviados, limites.",
          "[Política de privacidade](https://taxhacker.app/docs/privacy_policy) — hospedagem e armazenamento.",
          "[Releases](https://github.com/vas3k/TaxHacker/releases) — versão 0.8.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Docspell](/pt/power-local-llm/docspell-review) — um arquivo de documentos auto-hospedado com OCR e etiquetagem.",
          "[Análise do Docling](/pt/power-local-llm/docling-review) — um analisador de documentos que roda no seu computador.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/taxhacker-review-hero-ar.webp",
    "title": "مراجعة TaxHacker: استخراج الإيصالات والفواتير بالاستضافة الذاتية مع خيار نموذج محلي",
    "seoTitle": "مراجعة TaxHacker: ذكاء اصطناعي للإيصالات والفواتير",
    "intro": "TaxHacker تطبيق محاسبة مفتوح المصدر تستضيفه بنفسك. ترفع صور الإيصالات وفواتير PDF، فيستخرج نموذج ذكاء اصطناعي تختاره المبالغ والتواريخ والتجار والضرائب إلى قاعدة بيانات قابلة للبحث. تتناول هذه المراجعة التثبيت، والنماذج التي يمكن استخدامها، وما تفعله النسخة السحابية بملفاتك، وأين ينصح المطوّر بالحذر.",
    "metaDescription": "TaxHacker تطبيق مستضاف ذاتيًا بترخيص MIT يقرأ الإيصالات والفواتير بنموذج سحابي أو نموذج محلي متوافق مع OpenAI. التثبيت والنسخة السحابية والحدود.",
    "twitterDescription": "مراجعة TaxHacker: استخراج الإيصالات والفواتير بالاستضافة الذاتية بنموذج ذكاء اصطناعي سحابي أو محلي، وكيف تتعامل النسخة السحابية مع البيانات. المصادر مراجَعة دون تجربة عملية.",
    "audience": "المستقلون ومطوّرو المشاريع الفردية والشركات الصغيرة الذين يريدون الإيصالات والفواتير في قاعدة بيانات يستضيفونها بأنفسهم ويستطيعون تشغيل Docker.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "taxhacker review",
    "targetKeywords": [
      "مراجعة taxhacker",
      "taxhacker استضافة ذاتية",
      "ماسح إيصالات استضافة ذاتية",
      "ocr فواتير ذكاء اصطناعي محلي",
      "محاسبة ذكاء اصطناعي استضافة ذاتية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TaxHacker تطبيق محاسبة مستضاف ذاتيًا يقرأ صور الإيصالات وفواتير PDF بنموذج ذكاء اصطناعي تختاره، بما في ذلك نموذج محلي.** وهو حل هجين: يذكر ملف README نماذج OpenAI وGoogle Gemini وMistral ويقول إن النموذج المحلي يعمل عبر نقطة اتصال متوافقة مع OpenAI، مع تنبيه إلى أن النتائج غير مضمونة. تستند هذه المراجعة إلى الموقع وملف README والمستودع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي TaxHacker إيصالاتي على جهازي؟",
        "answer": "في النسخة المستضافة ذاتيًا تعمل الملفات وقاعدة البيانات على خادمك، ويقول ملف README إن مستنداتك لا تغادر نطاق سيطرتك. وتذهب خطوة الذكاء الاصطناعي إلى المزوّد الذي تضبطه: واجهة برمجية سحابية تتلقى المستند، أما نموذج محلي متوافق مع OpenAI، مثل ما يُقدَّم عبر Ollama، فلا. وترسل النسخة السحابية المستضافة المستندات إلى OpenAI بحسب إفصاحها الخاص عن استخدام الذكاء الاصطناعي.",
        "bullets": [
          "ترخيص MIT، والاستضافة الذاتية مجانية؛ وتكلّف النسخة السحابية 10 يورو شهريًا في خطة المستخدمين الأوائل.",
          "يشغّل Docker Compose التطبيق وPostgreSQL؛ ويُدخَل مزوّد الذكاء الاصطناعي في إعدادات التطبيق.",
          "يقول ملف README إن المشروع لا يزال في مرحلة تطوير مبكرة وإن الاستخدام على مسؤوليتك."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على TaxHacker",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-taxhacker"
      },
      {
        "label": "طريقة العمل",
        "anchor": "how-it-runs"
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
            "text": "TaxHacker تطبيق محاسبة مفتوح المصدر ومستضاف ذاتيًا يقرأ صور الإيصالات وفواتير PDF بنموذج ذكاء اصطناعي تختاره ويحفظ النتائج في قاعدة بيانات قابلة للبحث."
          },
          {
            "type": "plain-terms",
            "text": "ترفع إيصالًا أو فاتورة، فيقرأ نموذج الذكاء الاصطناعي المبالغ والتواريخ والتاجر، ويحفظها TaxHacker معاملات يمكنك تصفيتها وتصديرها."
          }
        ],
        "items": [
          "يقرأ إيصالات المتاجر وفواتير المطاعم والفواتير وكشوف الحساب المصرفي والرسائل والإيصالات المكتوبة بخط اليد، بحسب ملف README.",
          "يكتشف العملة ويحوّلها بأسعار صرف تاريخية؛ ويذكر README أكثر من 170 عملة و14 عملة مشفرة.",
          "يدعم حقولًا وفئات ومشاريع وتعليمات استخراج مخصصة، ويصدّر المعاملات المصفّاة بصيغة CSV مع المستندات المرفقة.",
          "صدر الإصدار 0.8.5 في 20 يوليو 2026؛ وآخر إيداع في الفرع الرئيسي كان في 20 نوفمبر 2026.",
          "يقول README إن المشروع لا يزال في مرحلة تطوير مبكرة؛ وبحسب وثائق المشروع لا يتضمن وضع الاستضافة الذاتية تسجيل دخول مدمجًا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على TaxHacker",
        "content": [
          "**نزّل ملف `docker-compose.yml` من المستودع باستخدام `curl`، ثم شغّل `docker compose up` وافتح التطبيق على المنفذ 7331؛ ثم أدخل في الإعدادات مفتاح مزوّد ذكاء اصطناعي أو نقطة اتصال محلية.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[taxhacker.app](https://taxhacker.app)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[TaxHacker على GitHub](https://github.com/vas3k/TaxHacker)"
          },
          {
            "العنصر": "دليل الاستضافة",
            "الرابط": "[ملف README على GitHub](https://github.com/vas3k/TaxHacker#-deployment-and-self-hosting)"
          },
          {
            "العنصر": "النسخة السحابية",
            "الرابط": "[TaxHacker Cloud](https://taxhacker.app/cloud)"
          },
          {
            "العنصر": "استخدام الذكاء الاصطناعي",
            "الرابط": "[إفصاح استخدام الذكاء الاصطناعي](https://taxhacker.app/docs/ai)"
          },
          {
            "العنصر": "الخصوصية",
            "الرابط": "[سياسة خصوصية TaxHacker](https://taxhacker.app/docs/privacy_policy)"
          }
        ],
        "note": "يلزم Docker للبدء السريع. وتحتاج النسخة المستضافة ذاتيًا إلى مزوّد ذكاء اصطناعي: مفتاح واجهة برمجية سحابية أو نقطة اتصال محلية متوافقة مع OpenAI، تُدخَل في الإعدادات. وينصح ملف README بالتأكد من أن النموذج المحلي جيد في مهام OCR، لأن النتائج غير مضمونة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "TaxHacker"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "TaxHacker": "0.8.5 (صدر في 20 يوليو 2026)"
          },
          {
            "السمة": "آخر تحديث",
            "TaxHacker": "20 نوفمبر 2026 (آخر إيداع)"
          },
          {
            "السمة": "الرخصة",
            "TaxHacker": "MIT"
          },
          {
            "السمة": "المنصة",
            "TaxHacker": "استضافة ذاتية بـ Docker؛ نسخة سحابية مستضافة"
          },
          {
            "السمة": "نماذج الذكاء الاصطناعي",
            "TaxHacker": "OpenAI وGemini وMistral أو نقطة اتصال محلية"
          },
          {
            "السمة": "OCR",
            "TaxHacker": "يتولاه نموذج الذكاء الاصطناعي المتصل"
          },
          {
            "السمة": "السعر",
            "TaxHacker": "الاستضافة الذاتية مجانية؛ السحابية من 10 يورو شهريًا"
          },
          {
            "السمة": "الجهة المطوّرة",
            "TaxHacker": "مشروع مفتوح المصدر لـ vas3k"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-taxhacker",
        "title": "ما الذي يفعله TaxHacker",
        "content": [
          "**يحوّل TaxHacker صور الإيصالات وفواتير PDF والمستندات المشابهة إلى معاملات منظّمة تتضمن التاجر والتاريخ والمبلغ والبنود والضرائب.** يمكن أن تنتظر المستندات في منطقة «غير مرتبة» حتى تعالجها يدويًا أو بالذكاء الاصطناعي، ويذكر README التصنيف التلقائي وتقسيم بنود الفاتورة إلى معاملات منفصلة.",
          "يمكنك تعريف حقول وفئات ومشاريع خاصة بك وكتابة تعليمات مخصصة لها؛ كما يمكن تعديل تعليمات النظام العامة من الإعدادات.",
          "تُكتشف العملات وتُحوَّل بأسعار الصرف في تاريخ المعاملة. ويذكر README دعم أكثر من 170 عملة و14 عملة مشفرة.",
          "يمكن تصفية المعاملات حسب التاريخ والفئة والمشروع والمبلغ والحقول المخصصة، والبحث في النص المُتعرَّف عليه. وتُصدَّر المعاملات المصفّاة بصيغة CSV مع المستندات المرفقة، ويمكن تنزيل أرشيف كامل للبيانات."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "كيف يعمل TaxHacker وما النماذج التي يمكنه استخدامها",
        "content": [
          "**TaxHacker تطبيق ويب بـ Next.js مع قاعدة بيانات PostgreSQL؛ ويشغّل ملف Docker Compose التطبيق وحاوية cron وقاعدة البيانات.** أما أي نموذج ذكاء اصطناعي يقرأ مستنداتك فهو إعداد، وليس جزءًا من التثبيت."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "التطبيق",
            "الغرض": "واجهة ويب على المنفذ 7331"
          },
          {
            "الإعداد": "قاعدة البيانات",
            "الغرض": "PostgreSQL 17 أو أحدث، يشغّلها Compose"
          },
          {
            "الإعداد": "مزوّدو الذكاء الاصطناعي",
            "الغرض": "OpenAI وGoogle Gemini وMistral"
          },
          {
            "الإعداد": "النماذج المحلية",
            "الغرض": "نقطة اتصال Ollama أو LM Studio أو vLLM أو LocalAI"
          },
          {
            "الإعداد": "`SELF_HOSTED_MODE`",
            "الغرض": "`true` يعطّل تسجيل الدخول المدمج"
          },
          {
            "الإعداد": "`DISABLE_SIGNUP`",
            "الغرض": "يمنع التسجيلات الجديدة"
          },
          {
            "الإعداد": "الملفات المرفوعة",
            "الغرض": "تُحفظ في `UPLOAD_PATH` على وحدة تخزين مثبّتة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**في النسخة المستضافة ذاتيًا تبقى الملفات وقاعدة البيانات على خادمك، ويقول README إن مستنداتك لا تغادر نطاق سيطرتك؛ أما خطوة الذكاء الاصطناعي فتذهب إلى حيث توجّهها.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "مع مزوّد سحابي (OpenAI أو Google Gemini أو Mistral) يُرسَل كل مستند يُحلَّل إلى ذلك المزوّد؛ ويقول README إنك المسؤول عن جودة بياناتك وخصوصيتها.",
          "مع نقطة اتصال محلية متوافقة مع OpenAI مثل Ollama أو LM Studio أو vLLM أو LocalAI يعمل النموذج على عتادك أنت؛ ويحذّر README من أن النتائج غير مضمونة.",
          "تقول وثائق المشروع إن وضع الاستضافة الذاتية يعطّل تسجيل الدخول المدمج ويفترض شبكة موثوقة أو وكيلًا عكسيًا له مصادقته الخاصة، لذا لا تعرّض النسخة مباشرة للإنترنت.",
          "تكلّف النسخة السحابية 10 يورو شهريًا في خطة المستخدمين الأوائل، مع مساحة 1 GB و1000 تحليل ملف بالذكاء الاصطناعي شهريًا. ويقول إفصاحها عن استخدام الذكاء الاصطناعي إن المستندات تُرسَل إلى OpenAI (gpt-4o-mini وgpt-4.1-mini) دون إخفاء هوية وإن الذكاء الاصطناعي لا يمكن إيقافه.",
          "وتقول سياسة خصوصيتها إن البيانات تُخزَّن دون تشفير على خوادم Hetzner في ألمانيا، وتنصح من يهتم بالخصوصية باستخدام النسخة المستضافة ذاتيًا.",
          "ويقول إفصاح استخدام الذكاء الاصطناعي إنه لا توجد مراجعة بشرية لمخرجات الذكاء الاصطناعي وإن TaxHacker ليس بديلًا عن محاسب معتمد أو مستشار ضريبي.",
          "هذه المراجعة ليست استشارة ضريبية ولا قانونية؛ تحقّق بنفسك من المبالغ والتواريخ والضرائب المستخرجة، أو استشر مختصًا مؤهلًا، قبل استخدامها في إقرار ضريبي."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TaxHacker مقابل البدائل",
        "content": [
          "هذه الأدوات تقرأ المستندات أيضًا بأدوات محلية أو مستضافة ذاتيًا."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "TaxHacker",
            "اخترها عندما": "تريد الإيصالات والفواتير معاملات منظّمة",
            "السعر": "الاستضافة الذاتية مجانية؛ السحابية من 10 يورو شهريًا"
          },
          {
            "الأداة": "[Docspell](/ar/power-local-llm/docspell-review)",
            "اخترها عندما": "تريد أرشيفًا ورقيًا مع OCR ووسوم واستيراد البريد",
            "السعر": "مجاني، استضافة ذاتية"
          },
          {
            "الأداة": "[Docling](/ar/power-local-llm/docling-review)",
            "اخترها عندما": "تريد تحويل PDF إلى Markdown أو JSON في شيفرتك",
            "السعر": "مجاني، مفتوح المصدر"
          },
          {
            "الأداة": "[SnapOtter](/ar/power-local-llm/snapotter-review)",
            "اخترها عندما": "تريد OCR وأدوات ملفات في صندوق أدوات مستضاف ذاتيًا",
            "السعر": "النسخة المفتوحة مجانية"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكنني استخدام نموذج محلي بدل OpenAI؟",
            "a": "نعم، في النسخة المستضافة ذاتيًا. بحسب README يعمل TaxHacker مع نقطة اتصال محلية متوافقة مع OpenAI مثل Ollama أو LM Studio أو vLLM أو LocalAI، ويحذّر من ضرورة أن يكون النموذج جيدًا في مهام OCR لأن النتائج غير مضمونة. أما النسخة السحابية فتستخدم OpenAI بحسب إفصاحها الخاص."
          },
          {
            "q": "كم تكلّف النسخة السحابية، وماذا يحدث لملفاتي؟",
            "a": "تكلّف خطة المستخدمين الأوائل 10 يورو شهريًا مع مساحة 1 GB و1000 تحليل ملف بالذكاء الاصطناعي شهريًا. بحسب إفصاح استخدام الذكاء الاصطناعي تُرسَل المستندات إلى OpenAI دون إخفاء هوية ولا يمكن تعطيل الذكاء الاصطناعي، وتقول سياسة الخصوصية إن الملفات تُخزَّن دون تشفير على خوادم Hetzner في ألمانيا. وتنصح السياسة نفسها المهتمين بالخصوصية بالاستضافة الذاتية."
          },
          {
            "q": "ما المستندات واللغات التي يقرأها؟",
            "a": "يذكر README إيصالات المتاجر وفواتير المطاعم والفواتير وكشوف الحساب المصرفي والرسائل والإيصالات المكتوبة بخط اليد، صورًا أو ملفات PDF، ويقول إنه يتعامل مع أي لغة وعملة. ولا ينشر أرقام دقة، لذا جرّب بعض إيصالاتك، مثل إيصال بخط غير لاتيني، مع النموذج الذي تختاره."
          },
          {
            "q": "هل هو جاهز للإقرار الضريبي؟",
            "a": "يقول README إنه يجعل الإقرار الضريبي أسهل قليلًا ويذكر تقارير لمحاسبك، لكنه يصف المشروع أيضًا بأنه في تطوير مبكر. وبحسب إفصاح استخدام الذكاء الاصطناعي قد تحتوي مخرجات الذكاء الاصطناعي على أخطاء ولا يحلّ TaxHacker محل المحاسب، لذا تحقّق من كل رقم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب TaxHacker المستقلين والشركات الصغيرة التي تريد استخراج الإيصالات والفواتير إلى قاعدة بيانات تستضيفها بنفسها، وتستطيع تشغيل Docker، ولا تمانع في اختيار نموذج سحابي أو محلي متوافق مع OpenAI.",
          "التحفظات: يصف README المشروع بأنه في تطوير مبكر وينصح بالاستخدام على مسؤوليتك، والنتائج مع النماذج المحلية غير مضمونة، ولا يتضمن وضع الاستضافة الذاتية تسجيل دخول مدمجًا، وترسل النسخة السحابية المستندات إلى OpenAI ولا تتيح إيقاف الذكاء الاصطناعي."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[TaxHacker](https://taxhacker.app) — موقع المشروع.",
          "[README](https://github.com/vas3k/TaxHacker) — الميزات وإعداد Docker والنماذج المحلية.",
          "[Self-hosted public access](https://github.com/vas3k/TaxHacker/blob/main/docs/self-hosted-public-access.md) — تسجيل الدخول المدمج في وضع الاستضافة الذاتية.",
          "[النسخة السحابية](https://taxhacker.app/cloud) — الخطة والتخزين وحدود التحليل.",
          "[إفصاح استخدام الذكاء الاصطناعي](https://taxhacker.app/docs/ai) — المزوّدون والبيانات المرسلة والحدود.",
          "[سياسة الخصوصية](https://taxhacker.app/docs/privacy_policy) — الاستضافة والتخزين.",
          "[Releases](https://github.com/vas3k/TaxHacker/releases) — الإصدار 0.8.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Docspell](/ar/power-local-llm/docspell-review) — أرشيف مستندات مستضاف ذاتيًا مع OCR ووسوم.",
          "[مراجعة Docling](/ar/power-local-llm/docling-review) — محلل مستندات يعمل على جهازك.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/taxhacker-review-hero-ko.webp",
    "title": "TaxHacker 리뷰: 로컬 모델도 고를 수 있는 셀프 호스팅 영수증·청구서 추출 도구",
    "seoTitle": "TaxHacker 리뷰: 영수증·청구서 AI 추출 도구",
    "intro": "TaxHacker는 직접 호스팅하는 오픈소스 회계 앱입니다. 영수증 사진과 청구서 PDF를 올리면 선택한 AI 모델이 금액, 날짜, 상호, 세금을 읽어 검색 가능한 데이터베이스에 저장합니다. 이 리뷰는 설치 방법, 쓸 수 있는 모델, 클라우드 버전이 파일을 다루는 방식, 개발자가 주의를 당부한 부분을 정리합니다.",
    "metaDescription": "TaxHacker는 MIT 라이선스의 셀프 호스팅 앱으로, 영수증과 청구서를 클라우드 모델이나 OpenAI 호환 로컬 모델로 읽습니다. 설치 방법과 한계를 정리했습니다.",
    "twitterDescription": "TaxHacker 리뷰: 클라우드 또는 로컬 AI 모델로 읽는 셀프 호스팅 영수증·청구서 추출과 클라우드 버전의 데이터 처리. 출처 확인, 직접 테스트는 하지 않음.",
    "audience": "영수증과 청구서를 직접 호스팅하는 데이터베이스에 담고 싶고 Docker를 다룰 수 있는 프리랜서, 1인 개발자, 소규모 사업자용입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "taxhacker review",
    "targetKeywords": [
      "taxhacker 리뷰",
      "taxhacker 셀프 호스팅",
      "영수증 스캐너 셀프 호스팅",
      "청구서 ocr 로컬 llm",
      "회계 ai 셀프 호스팅"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**TaxHacker는 영수증 사진과 청구서 PDF를 로컬 모델을 포함해 직접 고른 AI 모델로 읽는 셀프 호스팅 회계 앱입니다.** 클라우드와 로컬을 섞어 쓸 수 있는 하이브리드로, README는 OpenAI, Google Gemini, Mistral을 들고 로컬 모델은 OpenAI 호환 엔드포인트로 쓸 수 있다고 하면서 결과는 보장되지 않는다고 당부합니다. 이 리뷰는 웹사이트, README, 저장소에 기반하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "TaxHacker는 영수증을 내 컴퓨터에만 보관하나요?",
        "answer": "셀프 호스팅 버전에서는 파일과 데이터베이스가 내 서버에 있고, README에 따르면 문서는 내 통제 밖으로 나가지 않습니다. AI 처리는 설정한 제공자로 갑니다. 클라우드 API에는 문서가 전달되고, Ollama 등으로 띄운 OpenAI 호환 로컬 모델에는 전달되지 않습니다. 호스팅되는 클라우드 버전은 자체 AI 사용 고지에 따르면 문서를 OpenAI로 보냅니다.",
        "bullets": [
          "라이선스는 MIT이며 셀프 호스팅은 무료입니다. 클라우드 버전은 초기 사용자 요금제로 월 10유로입니다.",
          "Docker Compose가 앱과 PostgreSQL을 실행하고, AI 제공자는 앱 설정에서 입력합니다.",
          "README는 프로젝트가 아직 초기 개발 단계이며 사용에 따른 책임은 본인에게 있다고 밝힙니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "TaxHacker 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-taxhacker"
      },
      {
        "label": "동작 방식",
        "anchor": "how-it-runs"
      },
      {
        "label": "개인정보와 제약",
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
            "text": "TaxHacker는 영수증 사진과 청구서 PDF를 선택한 AI 모델로 읽어 결과를 검색 가능한 데이터베이스에 저장하는 오픈소스 셀프 호스팅 회계 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "영수증이나 청구서를 올리면 AI 모델이 금액, 날짜, 상호를 읽고, TaxHacker가 이를 필터링하고 내보낼 수 있는 거래로 정리합니다."
          }
        ],
        "items": [
          "README에 따르면 매장 영수증, 식당 계산서, 청구서, 은행 명세서, 편지, 손으로 쓴 영수증을 읽습니다.",
          "통화를 감지해 거래일의 환율로 환산하며, README는 170개 이상의 통화와 14종의 암호화폐를 듭니다.",
          "사용자 정의 필드, 카테고리, 프로젝트, 추출 프롬프트를 지원하고, 필터링한 거래를 첨부 문서와 함께 CSV로 내보냅니다.",
          "버전 0.8.5는 2026년 7월 20일에 공개되었고, 메인 브랜치의 마지막 커밋은 2026년 11월 20일입니다.",
          "README는 프로젝트가 아직 초기 개발 단계라고 밝히며, 프로젝트 문서에 따르면 셀프 호스팅 모드에는 내장 로그인이 없습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "TaxHacker 받기",
        "content": [
          "**저장소의 `docker-compose.yml`을 `curl`로 내려받아 `docker compose up`을 실행하고 7331번 포트에서 앱을 연 뒤, 설정에서 AI 제공자 키나 로컬 엔드포인트를 입력합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[taxhacker.app](https://taxhacker.app)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 TaxHacker](https://github.com/vas3k/TaxHacker)"
          },
          {
            "항목": "셀프 호스팅 안내",
            "링크": "[GitHub의 README](https://github.com/vas3k/TaxHacker#-deployment-and-self-hosting)"
          },
          {
            "항목": "클라우드 버전",
            "링크": "[TaxHacker Cloud](https://taxhacker.app/cloud)"
          },
          {
            "항목": "AI 사용 고지",
            "링크": "[AI 사용 고지](https://taxhacker.app/docs/ai)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[TaxHacker 개인정보 처리방침](https://taxhacker.app/docs/privacy_policy)"
          }
        ],
        "note": "빠른 시작에는 Docker가 필요합니다. 셀프 호스팅 버전에는 AI 제공자가 필요하며, 클라우드 API 키나 OpenAI 호환 로컬 엔드포인트를 설정에서 입력합니다. README는 결과가 보장되지 않으므로 로컬 모델이 OCR에 강한지 확인하라고 권합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "TaxHacker"
        ],
        "rows": [
          {
            "항목": "버전",
            "TaxHacker": "0.8.5 (2026년 7월 20일 공개)"
          },
          {
            "항목": "마지막 업데이트",
            "TaxHacker": "2026년 11월 20일 (마지막 커밋)"
          },
          {
            "항목": "라이선스",
            "TaxHacker": "MIT"
          },
          {
            "항목": "플랫폼",
            "TaxHacker": "Docker 셀프 호스팅, 호스팅 클라우드 버전"
          },
          {
            "항목": "AI 모델",
            "TaxHacker": "OpenAI, Gemini, Mistral 또는 로컬 엔드포인트"
          },
          {
            "항목": "OCR",
            "TaxHacker": "연결한 AI 모델이 처리"
          },
          {
            "항목": "가격",
            "TaxHacker": "셀프 호스팅 무료, 클라우드는 월 10유로부터"
          },
          {
            "항목": "개발 주체",
            "TaxHacker": "vas3k의 오픈소스 프로젝트"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-taxhacker",
        "title": "TaxHacker가 하는 일",
        "content": [
          "**TaxHacker는 영수증 사진, 청구서 PDF 같은 문서를 상호, 날짜, 금액, 품목, 세금이 담긴 구조화된 거래로 바꿉니다.** 문서는 직접 처리하거나 AI로 처리할 때까지 「미분류」 영역에 둘 수 있고, README는 자동 분류와 청구서 품목을 별도 거래로 나누는 기능을 듭니다.",
          "자신만의 필드, 카테고리, 프로젝트를 정의하고 그에 맞는 프롬프트를 쓸 수 있으며, 전체 시스템 프롬프트도 설정에서 바꿀 수 있습니다.",
          "통화는 감지되어 거래일의 환율로 환산됩니다. README는 170개 이상의 통화와 14종의 암호화폐 지원을 듭니다.",
          "거래는 날짜, 카테고리, 프로젝트, 금액, 사용자 정의 필드로 필터링하고 인식된 텍스트로 검색할 수 있습니다. 필터링한 거래는 첨부 문서와 함께 CSV로 내보내며, 전체 데이터 아카이브도 내려받을 수 있습니다."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "TaxHacker의 동작 방식과 쓸 수 있는 모델",
        "content": [
          "**TaxHacker는 PostgreSQL 데이터베이스를 쓰는 Next.js 웹 앱이며, Docker Compose 파일이 앱, cron 컨테이너, 데이터베이스를 실행합니다.** 문서를 읽는 AI 모델은 설치가 아니라 설정에서 고릅니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "앱",
            "용도": "7331번 포트의 웹 화면"
          },
          {
            "설정": "데이터베이스",
            "용도": "PostgreSQL 17 이상, Compose가 실행"
          },
          {
            "설정": "AI 제공자",
            "용도": "OpenAI, Google Gemini, Mistral"
          },
          {
            "설정": "로컬 모델",
            "용도": "Ollama, LM Studio, vLLM, LocalAI 엔드포인트"
          },
          {
            "설정": "`SELF_HOSTED_MODE`",
            "용도": "`true`이면 내장 로그인이 꺼짐"
          },
          {
            "설정": "`DISABLE_SIGNUP`",
            "용도": "신규 가입을 막음"
          },
          {
            "설정": "업로드",
            "용도": "마운트한 볼륨의 `UPLOAD_PATH`에 저장"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제약",
        "content": [
          "**셀프 호스팅 버전에서는 파일과 데이터베이스가 내 서버에 남고 README에 따르면 문서는 내 통제 밖으로 나가지 않으며, AI 처리는 지정한 곳으로 갑니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "클라우드 제공자(OpenAI, Google Gemini, Mistral)를 쓰면 분석하는 문서마다 해당 제공자로 전송됩니다. README는 데이터의 품질과 개인정보 책임이 사용자에게 있다고 밝힙니다.",
          "Ollama, LM Studio, vLLM, LocalAI 같은 OpenAI 호환 로컬 엔드포인트를 쓰면 모델이 내 하드웨어에서 실행되며, README는 결과가 보장되지 않는다고 경고합니다.",
          "프로젝트 문서에 따르면 셀프 호스팅 모드는 내장 로그인을 끄고 신뢰할 수 있는 네트워크나 자체 인증을 갖춘 리버스 프록시를 전제로 하므로, 인스턴스를 인터넷에 직접 노출하지 마세요.",
          "클라우드 버전은 초기 사용자 요금제로 월 10유로이며 저장 공간 1 GB와 월 1,000회의 AI 파일 분석이 포함됩니다. AI 사용 고지에 따르면 문서는 익명화 없이 OpenAI(gpt-4o-mini와 gpt-4.1-mini)로 전송되며 AI를 끌 수 없습니다.",
          "개인정보 처리방침에 따르면 데이터는 독일 Hetzner 서버에 암호화되지 않은 상태로 저장되며, 개인정보를 중시하는 사용자에게는 셀프 호스팅 버전을 권합니다.",
          "AI 사용 고지에 따르면 AI 출력에 대한 사람의 검토는 없으며 TaxHacker는 공인 회계사나 세무사를 대신하지 않습니다.",
          "이 리뷰는 세무나 법률 자문이 아닙니다. 추출된 금액, 날짜, 세금은 직접 확인하거나 자격을 갖춘 전문가와 상의한 뒤 세금 신고에 쓰세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TaxHacker와 대안 비교",
        "content": [
          "아래 도구들도 로컬 또는 셀프 호스팅 도구로 문서를 읽어 줍니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "TaxHacker",
            "이럴 때 선택": "영수증과 청구서를 구조화된 거래로 만들고 싶다",
            "가격": "셀프 호스팅 무료, 클라우드는 월 10유로부터"
          },
          {
            "도구": "[Docspell](/ko/power-local-llm/docspell-review)",
            "이럴 때 선택": "OCR, 태그, 메일 가져오기가 있는 종이 문서 보관함이 필요하다",
            "가격": "무료, 셀프 호스팅"
          },
          {
            "도구": "[Docling](/ko/power-local-llm/docling-review)",
            "이럴 때 선택": "내 코드에서 PDF를 Markdown이나 JSON으로 변환하고 싶다",
            "가격": "무료, 오픈소스"
          },
          {
            "도구": "[SnapOtter](/ko/power-local-llm/snapotter-review)",
            "이럴 때 선택": "OCR과 파일 도구를 셀프 호스팅 도구 상자 하나에 모으고 싶다",
            "가격": "오픈소스 버전은 무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenAI 대신 로컬 모델을 쓸 수 있나요?",
            "a": "예, 셀프 호스팅 버전에서 가능합니다. README에 따르면 TaxHacker는 Ollama, LM Studio, vLLM, LocalAI 같은 OpenAI 호환 로컬 엔드포인트와 함께 동작하며, 결과가 보장되지 않으므로 모델이 OCR에 강해야 한다고 경고합니다. 클라우드 버전은 자체 고지에 따르면 OpenAI를 씁니다."
          },
          {
            "q": "클라우드 버전 요금은 얼마이고 파일은 어떻게 되나요?",
            "a": "초기 사용자 요금제는 월 10유로이며 저장 공간 1 GB와 월 1,000회의 AI 파일 분석이 포함됩니다. AI 사용 고지에 따르면 문서는 익명화 없이 OpenAI로 전송되고 AI를 끌 수 없으며, 개인정보 처리방침에 따르면 파일은 독일 Hetzner 서버에 암호화 없이 저장됩니다. 같은 방침은 개인정보를 중시하는 사용자에게 셀프 호스팅을 권합니다."
          },
          {
            "q": "어떤 문서와 언어를 읽나요?",
            "a": "README는 매장 영수증, 식당 계산서, 청구서, 은행 명세서, 편지, 손으로 쓴 영수증을 사진이나 PDF로 읽을 수 있다고 하며, 모든 언어와 통화를 다룬다고 밝힙니다. 정확도 수치는 공개하지 않으므로, 한국어 영수증 등 내 영수증 몇 장을 선택한 모델로 직접 시험해 보세요."
          },
          {
            "q": "세금 신고에 바로 쓸 수 있나요?",
            "a": "README는 세금 신고를 조금 쉽게 해 주고 회계사용 보고서를 만들 수 있다고 하면서도, 프로젝트가 초기 개발 단계라고 밝힙니다. AI 사용 고지에 따르면 AI 출력에는 오류가 있을 수 있고 TaxHacker는 회계사를 대신하지 않으므로, 모든 숫자를 확인하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "TaxHacker는 영수증과 청구서를 직접 호스팅하는 데이터베이스로 추출하고 싶고, Docker를 다룰 수 있으며, 클라우드 모델이나 OpenAI 호환 로컬 모델을 고를 수 있는 프리랜서와 소규모 사업자에게 어울립니다.",
          "유의할 점은 README가 프로젝트를 초기 개발 단계라고 하며 자기 책임으로 쓰라고 한다는 것, 로컬 모델의 결과가 보장되지 않는다는 것, 셀프 호스팅 모드에 내장 로그인이 없다는 것, 클라우드 버전이 문서를 OpenAI로 보내고 AI를 끌 수 없다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[TaxHacker](https://taxhacker.app) — 프로젝트 웹사이트.",
          "[README](https://github.com/vas3k/TaxHacker) — 기능, Docker 설치, 로컬 모델.",
          "[Self-hosted public access](https://github.com/vas3k/TaxHacker/blob/main/docs/self-hosted-public-access.md) — 셀프 호스팅 모드의 내장 로그인.",
          "[클라우드 버전](https://taxhacker.app/cloud) — 요금제, 저장 공간, 분석 횟수 한도.",
          "[AI 사용 고지](https://taxhacker.app/docs/ai) — 제공자, 전송 데이터, 한계.",
          "[개인정보 처리방침](https://taxhacker.app/docs/privacy_policy) — 호스팅과 저장.",
          "[Releases](https://github.com/vas3k/TaxHacker/releases) — 버전 0.8.5."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Docspell 리뷰](/ko/power-local-llm/docspell-review) — OCR과 태그 지정을 갖춘 셀프 호스팅 문서 보관함.",
          "[Docling 리뷰](/ko/power-local-llm/docling-review) — 내 컴퓨터에서 실행되는 문서 파서.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
