// Rechly Desktop Review
// Slug: rechly-review
// Facts read 2027-01-02 from rechly.de (/, /desktop, /impressum, /datenschutz), github.com/myaxyo/rechly_desktop (README, docs, release v1.15.0) and the model card. Not hands-on tested.
// Stale-project warning is OFF (release 2027-01-01). HQ flag DE (site imprint). No compliance claim (GoBD / DSGVO) is made anywhere.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://rechly.de/desktop",
    "nugget": {
      "angle": "invoice drafts from one sentence with a small local model made for the app",
      "fact": "The README names rechly-v6-2b, a 2.0 GB model fine-tuned for Rechly, as the default for local Ollama.",
      "sourceUrl": "https://github.com/myaxyo/rechly_desktop",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/rechly-review-hero-en.webp",
    "title": "Rechly Desktop Review: Offline Invoicing With E-Invoice Export and Local AI",
    "seoTitle": "Rechly Desktop Review: Offline Invoicing With Local AI",
    "intro": "Rechly Desktop is a free, open-source invoicing app for Windows and macOS, built around German invoicing. Data stays in a local database, and an optional local model can draft an invoice from one sentence. This review covers installation, AI, e-invoice export and limits.",
    "metaDescription": "Rechly Desktop is a free AGPL-3.0 invoicing app for Windows and Mac with local data, XRechnung and ZUGFeRD export and optional Ollama drafting.",
    "twitterDescription": "Rechly Desktop review: free offline invoicing with e-invoice export and a local model option. Not hands-on tested.",
    "audience": "Freelancers and small businesses invoicing under German conventions who want their records on their own computer.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rechly desktop review",
    "targetKeywords": [
      "rechly desktop review",
      "rechly",
      "offline invoicing software",
      "local ai invoicing",
      "xrechnung desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Rechly Desktop is a free invoicing program that keeps clients, offers and invoices in a database on your own computer.** It is open source under AGPL-3.0, and AI drafting through Ollama is optional. This review rests on the website, repository and model card; we did not test the app.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Rechly Desktop create invoices without the cloud?",
        "answer": "Yes. According to the README, business workflows need no internet or account. AI drafting can run on a local Ollama model; cloud AI with your own key is a separate opt-in.",
        "bullets": [
          "Free, with no paid plans according to the site’s imprint.",
          "Installers for Windows and for Apple silicon and Intel Macs.",
          "Exports PDF, XRechnung, ZUGFeRD and DATEV files."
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
            "text": "Rechly Desktop is an open-source offline invoicing app with e-invoice export and optional local AI drafting."
          },
          {
            "type": "plain-terms",
            "text": "You keep your invoices on your own computer and can type a sentence to get a draft that you then check."
          }
        ],
        "items": [
          "Offers turn into invoices with one click, and credit notes and overdue lists are included.",
          "AI drafting is optional; according to the download page everything else works without it.",
          "The interface is made for German invoicing rules such as the small-business exemption.",
          "Release 1.15.0 appeared on 1 January 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Rechly Desktop",
        "content": [
          "**Download the installer for your computer from the download page or from GitHub Releases.** For local drafting, install Ollama and run the model named in the README."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://rechly.de/desktop)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/myaxyo/rechly_desktop)"
          },
          {
            "Item": "Installation guide",
            "Link": "[GitHub Releases](https://github.com/myaxyo/rechly_desktop/releases/latest)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://rechly.de/datenschutz)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms](https://rechly.de/agb)"
          }
        ],
        "note": "Expect a SmartScreen or Gatekeeper prompt at first launch; the download page explains what to do. Updates are checked by hand from inside the app."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**No compliance guarantee:** the README says offline storage alone does not establish GoBD or DSGVO compliance. Check your record-keeping duties yourself.",
          "**Database not encrypted:** use full-disk encryption. Password-protected backups are available, but copies to a second folder are not encrypted.",
          "**Check e-invoices:** validate exported files before you submit them; the README says conformance certification is not established.",
          "**AI drafts can be wrong:** the model card reports errors in its own tests and says not to use the model for calculations or tax questions.",
          "**Not advice:** this is software, not tax or accounting advice. Ask a tax adviser when in doubt."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Rechly Desktop"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Rechly Desktop": "1.15.0"
          },
          {
            "Attribute": "Last updated",
            "Rechly Desktop": "1 January 2027 (release)"
          },
          {
            "Attribute": "Licence",
            "Rechly Desktop": "AGPL-3.0"
          },
          {
            "Attribute": "Platforms",
            "Rechly Desktop": "Windows 10/11, macOS 13+"
          },
          {
            "Attribute": "AI models",
            "Rechly Desktop": "Ollama or your own OpenAI / Anthropic key"
          },
          {
            "Attribute": "Price",
            "Rechly Desktop": "Free"
          },
          {
            "Attribute": "Interface",
            "Rechly Desktop": "Desktop app"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "What Rechly Desktop Does",
        "content": [
          "**You manage clients, products, offers, invoices and expenses, and export documents as PDF or e-invoice files.** Payment reminders, credit notes and a GiroCode payment QR code are also covered.",
          "It also includes projects, time tracking, tasks, simple text documents and a calendar for a single local user.",
          "Data for your tax adviser can be exported as a DATEV or CSV file."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Data and Limits",
        "content": [
          "**Business records stay on your computer unless you turn on cloud AI.** PromptQuorum did not inspect the network traffic."
        ],
        "items": [
          "With your own OpenAI or Anthropic key, invoice text and client names go to that provider, which the app only does after an opt-in.",
          "The developer also runs a separate web version with accounts; this review covers the desktop app.",
          "The site describes Rechly as a private, non-commercial open-source project based in Germany."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Rechly Desktop vs. Alternatives",
        "content": [
          "These tools cover neighbouring money jobs."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Rechly Desktop",
            "Pick it when": "You want to write invoices and offers offline",
            "Price": "Free"
          },
          {
            "Tool": "[OfinTech Desk](/power-local-llm/ofintech-desk-review)",
            "Pick it when": "You want answers from a ledger with sources",
            "Price": "Free to self-host; paid hosting"
          },
          {
            "Tool": "[TaxHacker](/power-local-llm/taxhacker-review)",
            "Pick it when": "You want to file incoming receipts and invoices",
            "Price": "Free to self-host"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I back up my records?",
            "a": "Yes. Backups can be exported with a password, and copies can go to a second folder. Those copies are not encrypted."
          },
          {
            "q": "Can I move data from other invoicing software?",
            "a": "The app imports CSV files and e-invoices, and the site describes moving clients and items from Lexware Office by CSV."
          },
          {
            "q": "Do I need the AI model?",
            "a": "No. The download page says everything else works without AI."
          },
          {
            "q": "Which AI options are there?",
            "a": "A local model through Ollama, or your own OpenAI or Anthropic key after an opt-in. Check every draft before you use it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Rechly Desktop suits freelancers who write German invoices and want a free program with local records.",
          "Weigh that it is a young one-person hobby project, and that you remain responsible for correct invoices and retention."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Rechly Desktop](https://rechly.de/desktop) — download page",
          "[README](https://github.com/myaxyo/rechly_desktop) — features and stated limits",
          "[Release v1.15.0](https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0) — installers",
          "[Storage notes](https://github.com/myaxyo/rechly_desktop/blob/main/docs/STORAGE.md) — database and backups",
          "[Model card](https://huggingface.co/jonprompter/rechly-v6-2b) — default local model",
          "[Impressum](https://rechly.de/impressum) — project and operator"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OfinTech Desk Review](/power-local-llm/ofintech-desk-review) — finance answers with sources",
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
    "heroImage": "/images/rechly-review-hero-de.webp",
    "title": "Rechly Desktop Test: Rechnungen offline mit E-Rechnung und lokaler KI",
    "seoTitle": "Rechly Desktop Test: Rechnungen offline mit lokaler KI",
    "intro": "Rechly Desktop ist ein kostenloses, quelloffenes Rechnungsprogramm für Windows und macOS. Die Daten liegen in einer lokalen Datenbank, und ein optionales lokales Modell entwirft aus einem Satz eine Rechnung. Dieser Test behandelt Installation, KI, E-Rechnung und Grenzen.",
    "metaDescription": "Rechly Desktop ist ein kostenloses AGPL-3.0-Rechnungsprogramm für Windows und Mac mit lokalen Daten, XRechnung, ZUGFeRD und optionaler Ollama-KI.",
    "twitterDescription": "Rechly Desktop im Test: kostenlose Offline-Rechnungen mit E-Rechnungs-Export und lokaler Modelloption. Ohne Praxistest.",
    "audience": "Für Selbstständige und kleine Betriebe, die nach deutschen Gepflogenheiten abrechnen und ihre Unterlagen auf dem eigenen Rechner halten wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rechly desktop test",
    "targetKeywords": [
      "rechly desktop test",
      "rechly",
      "rechnungsprogramm offline",
      "lokale ki rechnung",
      "xrechnung programm kostenlos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Rechly Desktop ist ein kostenloses Rechnungsprogramm, das Kunden, Angebote und Rechnungen in einer Datenbank auf Ihrem Rechner speichert.** Es ist unter AGPL-3.0 quelloffen, die KI-Entwürfe über Ollama sind optional. Dieser Test beruht auf Website, Repository und Modellkarte; wir haben die App nicht erprobt.",
    "quickAnswerTop": {
      "de": {
        "question": "Lassen sich mit Rechly Desktop Rechnungen ohne Cloud erstellen?",
        "answer": "Ja. Laut README brauchen die Geschäftsabläufe weder Internet noch Konto. KI-Entwürfe laufen mit einem lokalen Ollama-Modell; Cloud-KI mit eigenem Schlüssel muss man gesondert freigeben.",
        "bullets": [
          "Kostenlos; laut Impressum gibt es keine Bezahltarife.",
          "Installationsdateien für Windows sowie Macs mit Apple Silicon und Intel.",
          "Export als PDF, XRechnung, ZUGFeRD und DATEV-Datei."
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
            "text": "Rechly Desktop ist ein quelloffenes Offline-Rechnungsprogramm mit E-Rechnungs-Export und optionalen lokalen KI-Entwürfen."
          },
          {
            "type": "plain-terms",
            "text": "Ihre Rechnungen bleiben auf dem eigenen Rechner, und aus einem getippten Satz entsteht ein Entwurf, den Sie prüfen."
          }
        ],
        "items": [
          "Aus Angeboten werden per Klick Rechnungen; Gutschriften und eine Übersicht überfälliger Posten sind enthalten.",
          "KI-Entwürfe sind optional; laut Download-Seite funktioniert alles andere ohne sie.",
          "Ausgelegt auf deutsche Rechnungsregeln wie die Kleinunternehmerregelung.",
          "Version 1.15.0 erschien am 1. Januar 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Rechly Desktop herunterladen",
        "content": [
          "**Laden Sie die Installationsdatei für Ihren Rechner von der Download-Seite oder aus den GitHub-Releases.** Für lokale Entwürfe installieren Sie Ollama und starten das in der README genannte Modell."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[Website](https://rechly.de/desktop)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[Quellcode](https://github.com/myaxyo/rechly_desktop)"
          },
          {
            "Eintrag": "Installationsanleitung",
            "Link": "[GitHub Releases](https://github.com/myaxyo/rechly_desktop/releases/latest)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://rechly.de/datenschutz)"
          },
          {
            "Eintrag": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://rechly.de/agb)"
          }
        ],
        "note": "Beim ersten Start ist mit einer SmartScreen- oder Gatekeeper-Meldung zu rechnen; die Download-Seite erklärt das Vorgehen. Nach Updates sucht man in der App von Hand."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Keine Zusage zur Konformität:** Laut README stellt reine Offline-Speicherung weder GoBD- noch DSGVO-Konformität her. Prüfen Sie Ihre Aufbewahrungspflichten selbst.",
          "**Datenbank unverschlüsselt:** Nutzen Sie eine Festplattenverschlüsselung. Backups sind mit Passwort möglich, Kopien in einen zweiten Ordner sind nicht verschlüsselt.",
          "**E-Rechnungen prüfen:** Validieren Sie exportierte Dateien vor dem Versand; laut README ist keine Konformitätszertifizierung belegt.",
          "**KI-Entwürfe können falsch sein:** Die Modellkarte nennt Fehler in eigenen Tests und rät davon ab, damit zu rechnen oder Steuerfragen zu entscheiden.",
          "**Keine Beratung:** Das Programm ist Software, keine Steuer- oder Buchhaltungsberatung. Fragen Sie im Zweifel eine Steuerberatung."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Rechly Desktop"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Rechly Desktop": "1.15.0"
          },
          {
            "Merkmal": "Letzte Aktualisierung",
            "Rechly Desktop": "1. Januar 2027 (Release)"
          },
          {
            "Merkmal": "Lizenz",
            "Rechly Desktop": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattformen",
            "Rechly Desktop": "Windows 10/11, macOS 13+"
          },
          {
            "Merkmal": "KI-Modelle",
            "Rechly Desktop": "Ollama oder eigener OpenAI-/Anthropic-Schlüssel"
          },
          {
            "Merkmal": "Preis",
            "Rechly Desktop": "Kostenlos"
          },
          {
            "Merkmal": "Oberfläche",
            "Rechly Desktop": "Desktop-App"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Was Rechly Desktop kann",
        "content": [
          "**Sie verwalten Kunden, Leistungen, Angebote, Rechnungen und Ausgaben und exportieren Belege als PDF oder E-Rechnung.** Mahnungen, Gutschriften und ein GiroCode zum Bezahlen gehören dazu.",
          "Außerdem gibt es Projekte, Zeiterfassung, Aufgaben, einfache Textdokumente und einen Kalender für eine Person.",
          "Daten für die Steuerberatung lassen sich als DATEV- oder CSV-Datei exportieren."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Daten und Grenzen",
        "content": [
          "**Die Geschäftsdaten bleiben auf Ihrem Rechner, solange Sie keine Cloud-KI einschalten.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Mit eigenem OpenAI- oder Anthropic-Schlüssel gehen Rechnungstext und Kundennamen an den Anbieter, und zwar erst nach ausdrücklicher Freigabe.",
          "Der Entwickler betreibt zusätzlich eine Web-Version mit Konten; dieser Test behandelt die Desktop-App.",
          "Die Website beschreibt Rechly als privates, nicht-kommerzielles Open-Source-Projekt aus Deutschland."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Rechly Desktop und Alternativen",
        "content": [
          "Diese Werkzeuge decken benachbarte Geldaufgaben ab."
        ],
        "columns": [
          "Werkzeug",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Rechly Desktop",
            "Passt, wenn": "Sie Rechnungen und Angebote offline schreiben wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[OfinTech Desk](/de/power-local-llm/ofintech-desk-review)",
            "Passt, wenn": "Sie Antworten aus dem Hauptbuch mit Quellen wollen",
            "Preis": "Selbst betrieben kostenlos; Hosting kostenpflichtig"
          },
          {
            "Werkzeug": "[TaxHacker](/de/power-local-llm/taxhacker-review)",
            "Passt, wenn": "Sie Eingangsbelege ablegen wollen",
            "Preis": "Selbst betrieben kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich meine Daten sichern?",
            "a": "Ja. Backups lassen sich mit Passwort exportieren, Kopien auch in einem zweiten Ordner ablegen. Diese Kopien sind nicht verschlüsselt."
          },
          {
            "q": "Kann ich Daten aus anderer Software übernehmen?",
            "a": "Die App importiert CSV-Dateien und E-Rechnungen; die Website beschreibt den Umzug von Kunden und Artikeln aus Lexware Office per CSV."
          },
          {
            "q": "Brauche ich das KI-Modell?",
            "a": "Nein. Laut Download-Seite funktioniert alles andere auch ohne KI."
          },
          {
            "q": "Welche KI-Optionen gibt es?",
            "a": "Ein lokales Modell über Ollama oder nach Freigabe ein eigener OpenAI- oder Anthropic-Schlüssel. Prüfen Sie jeden Entwurf vor der Verwendung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Rechly Desktop passt zu Selbstständigen, die deutsche Rechnungen schreiben und ein kostenloses Programm mit lokalen Daten wollen.",
          "Zu bedenken: ein junges Hobbyprojekt einer einzelnen Person; für korrekte Rechnungen und Aufbewahrung bleiben Sie verantwortlich."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Rechly Desktop](https://rechly.de/desktop) — Download-Seite",
          "[README](https://github.com/myaxyo/rechly_desktop) — Funktionen und genannte Grenzen",
          "[Release v1.15.0](https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0) — Installationsdateien",
          "[Storage notes](https://github.com/myaxyo/rechly_desktop/blob/main/docs/STORAGE.md) — Datenbank und Backups",
          "[Model card](https://huggingface.co/jonprompter/rechly-v6-2b) — voreingestelltes lokales Modell",
          "[Impressum](https://rechly.de/impressum) — Projekt und Betreiber"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OfinTech Desk Review](/de/power-local-llm/ofintech-desk-review) — Finanzantworten mit Quellen",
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
    "heroImage": "/images/rechly-review-hero-es.webp",
    "title": "Rechly Desktop: facturas sin conexión con factura electrónica e IA local",
    "seoTitle": "Rechly Desktop: facturación sin conexión con IA local",
    "intro": "Rechly Desktop es un programa de facturación gratuito y de código abierto para Windows y macOS, pensado para la facturación alemana. Los datos quedan en una base local y un modelo local opcional redacta una factura a partir de una frase. Aquí repasamos instalación, IA, factura electrónica y límites.",
    "metaDescription": "Rechly Desktop es un programa de facturas AGPL-3.0 gratuito para Windows y Mac, con datos locales, XRechnung, ZUGFeRD y borradores con Ollama.",
    "twitterDescription": "Reseña de Rechly Desktop: facturación gratuita sin conexión con factura electrónica y modelo local opcional. Sin pruebas prácticas.",
    "audience": "Autónomos y pequeñas empresas que facturan según la práctica alemana y quieren sus registros en su propio equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rechly desktop reseña",
    "targetKeywords": [
      "rechly desktop reseña",
      "rechly",
      "programa de facturas sin conexión",
      "facturación con ia local",
      "xrechnung programa"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Rechly Desktop es un programa de facturación gratuito que guarda clientes, presupuestos y facturas en una base de datos de tu equipo.** Es de código abierto bajo AGPL-3.0 y los borradores con IA mediante Ollama son opcionales. La reseña se basa en la web, el repositorio y la ficha del modelo; no hemos probado la app.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Rechly Desktop crear facturas sin la nube?",
        "answer": "Sí. Según el README, el trabajo diario no necesita internet ni cuenta. Los borradores con IA pueden usar un modelo local de Ollama; la IA en la nube con tu clave se activa aparte.",
        "bullets": [
          "Gratuito y sin planes de pago, según el aviso legal del sitio.",
          "Instaladores para Windows y para Mac con Apple silicon o Intel.",
          "Exporta PDF, XRechnung, ZUGFeRD y archivos DATEV."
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
            "text": "Rechly Desktop es un programa de facturación sin conexión y de código abierto con factura electrónica y borradores opcionales con IA local."
          },
          {
            "type": "plain-terms",
            "text": "Tus facturas se quedan en tu equipo y puedes escribir una frase para obtener un borrador que luego revisas."
          }
        ],
        "items": [
          "Los presupuestos se convierten en facturas con un clic; incluye abonos y lista de vencidas.",
          "Los borradores con IA son opcionales; según la página de descargas, el resto funciona sin ellos.",
          "Está pensado para reglas alemanas, como el régimen de pequeño empresario.",
          "La versión 1.15.0 salió el 1 de enero de 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Rechly Desktop",
        "content": [
          "**Descarga el instalador para tu equipo desde la página de descargas o desde GitHub Releases.** Para los borradores locales, instala Ollama y ejecuta el modelo que indica el README."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://rechly.de/desktop)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/myaxyo/rechly_desktop)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[GitHub Releases](https://github.com/myaxyo/rechly_desktop/releases/latest)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://rechly.de/datenschutz)"
          },
          {
            "Elemento": "Condiciones",
            "Enlace": "[Condiciones](https://rechly.de/agb)"
          }
        ],
        "note": "Cuenta con un aviso de SmartScreen o Gatekeeper en el primer arranque; la página de descargas explica qué hacer. Las actualizaciones se buscan a mano desde la app."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Sin garantía de cumplimiento:** el README dice que guardar sin conexión no basta para cumplir las normas alemanas GoBD ni el RGPD. Comprueba tus obligaciones.",
          "**Base de datos sin cifrar:** usa cifrado de disco. Hay copias con contraseña, pero las copias en una segunda carpeta no van cifradas.",
          "**Revisa las facturas electrónicas:** valida los archivos antes de enviarlos; el README dice que no consta una certificación de conformidad.",
          "**La IA puede equivocarse:** la ficha del modelo muestra errores en sus pruebas y pide no usarlo para calcular ni para decidir cuestiones fiscales.",
          "**No es asesoramiento:** es software, no consejo fiscal ni contable. Ante la duda, consulta a un asesor."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "Rechly Desktop"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "Rechly Desktop": "1.15.0"
          },
          {
            "Característica": "Última actualización",
            "Rechly Desktop": "1 de enero de 2027 (versión)"
          },
          {
            "Característica": "Licencia",
            "Rechly Desktop": "AGPL-3.0"
          },
          {
            "Característica": "Plataformas",
            "Rechly Desktop": "Windows 10/11, macOS 13+"
          },
          {
            "Característica": "Modelos de IA",
            "Rechly Desktop": "Ollama o tu clave de OpenAI / Anthropic"
          },
          {
            "Característica": "Precio",
            "Rechly Desktop": "Gratis"
          },
          {
            "Característica": "Interfaz",
            "Rechly Desktop": "App de escritorio"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Qué hace Rechly Desktop",
        "content": [
          "**Gestionas clientes, productos, presupuestos, facturas y gastos, y exportas documentos en PDF o como factura electrónica.** Incluye recordatorios de pago, abonos y un código QR de pago GiroCode.",
          "También trae proyectos, control de horas, tareas, documentos de texto sencillos y un calendario para un solo usuario.",
          "Los datos para la asesoría se exportan como archivo DATEV o CSV."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Datos y límites",
        "content": [
          "**Los datos del negocio se quedan en tu equipo salvo que actives la IA en la nube.** PromptQuorum no analizó el tráfico de red."
        ],
        "items": [
          "Con tu clave de OpenAI o Anthropic, el texto de la factura y los nombres de clientes van a ese proveedor, solo tras tu autorización.",
          "El desarrollador ofrece además una versión web con cuentas; esta reseña trata la app de escritorio.",
          "El sitio describe Rechly como un proyecto privado, no comercial y de código abierto con sede en Alemania."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Rechly Desktop y alternativas",
        "content": [
          "Estas herramientas cubren tareas cercanas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Rechly Desktop",
            "Elígela si": "Quieres redactar facturas y presupuestos sin conexión",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[OfinTech Desk](/es/power-local-llm/ofintech-desk-review)",
            "Elígela si": "Quieres respuestas del libro mayor con sus fuentes",
            "Precio": "Gratis en tu servidor; alojado de pago"
          },
          {
            "Herramienta": "[TaxHacker](/es/power-local-llm/taxhacker-review)",
            "Elígela si": "Quieres archivar recibos y facturas recibidas",
            "Precio": "Gratis en tu servidor"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo hacer copias de mis datos?",
            "a": "Sí. Puedes exportar copias con contraseña y guardar otras en una segunda carpeta. Estas últimas no van cifradas."
          },
          {
            "q": "¿Puedo traer datos de otro programa?",
            "a": "La app importa archivos CSV y facturas electrónicas, y el sitio describe cómo pasar clientes y artículos desde Lexware Office por CSV."
          },
          {
            "q": "¿Necesito el modelo de IA?",
            "a": "No. Según la página de descargas, el resto funciona sin IA."
          },
          {
            "q": "¿Qué opciones de IA hay?",
            "a": "Un modelo local mediante Ollama o, previa autorización, tu propia clave de OpenAI o Anthropic. Revisa cada borrador antes de usarlo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Rechly Desktop encaja con autónomos que emiten facturas alemanas y quieren un programa gratuito con datos locales.",
          "Ten en cuenta que es un proyecto joven de afición de una sola persona y que la corrección y conservación de las facturas siguen siendo tu responsabilidad."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Rechly Desktop](https://rechly.de/desktop) — página de descargas",
          "[README](https://github.com/myaxyo/rechly_desktop) — funciones y límites declarados",
          "[Release v1.15.0](https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0) — instaladores",
          "[Storage notes](https://github.com/myaxyo/rechly_desktop/blob/main/docs/STORAGE.md) — base de datos y copias",
          "[Model card](https://huggingface.co/jonprompter/rechly-v6-2b) — modelo local predeterminado",
          "[Impressum](https://rechly.de/impressum) — proyecto y responsable"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[OfinTech Desk Review](/es/power-local-llm/ofintech-desk-review) — respuestas financieras con fuentes",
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
    "heroImage": "/images/rechly-review-hero-fr.webp",
    "title": "Rechly Desktop : factures hors ligne avec e-facture et IA locale",
    "seoTitle": "Avis Rechly Desktop : factures hors ligne et IA locale",
    "intro": "Rechly Desktop est un logiciel de facturation gratuit et open source pour Windows et macOS, conçu pour la facturation allemande. Les données restent dans une base locale et un modèle local facultatif rédige une facture à partir d’une phrase. Cet avis couvre l’installation, l’IA, l’e-facture et les limites.",
    "metaDescription": "Rechly Desktop est un logiciel de factures AGPL-3.0 gratuit pour Windows et Mac : données locales, XRechnung, ZUGFeRD et brouillons via Ollama.",
    "twitterDescription": "Avis Rechly Desktop : facturation gratuite hors ligne avec e-facture et modèle local facultatif. Sans test pratique.",
    "audience": "Aux indépendants et petites entreprises qui facturent selon l’usage allemand et veulent garder leurs pièces sur leur ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rechly desktop avis",
    "targetKeywords": [
      "rechly desktop avis",
      "rechly",
      "logiciel de facturation hors ligne",
      "facturation ia locale",
      "logiciel xrechnung"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Rechly Desktop est un logiciel de facturation gratuit qui garde clients, devis et factures dans une base sur votre ordinateur.** Il est open source sous AGPL-3.0 et les brouillons par IA via Ollama sont facultatifs. Cet avis repose sur le site, le dépôt et la fiche du modèle ; nous n’avons pas testé l’application.",
    "quickAnswerTop": {
      "fr": {
        "question": "Rechly Desktop permet-il de facturer sans cloud ?",
        "answer": "Oui. Selon le README, le travail courant ne demande ni internet ni compte. Les brouillons peuvent utiliser un modèle Ollama local ; l’IA cloud avec votre clé s’active séparément.",
        "bullets": [
          "Gratuit, sans offre payante d’après les mentions légales du site.",
          "Installateurs pour Windows et pour Mac Apple Silicon ou Intel.",
          "Exporte en PDF, XRechnung, ZUGFeRD et fichiers DATEV."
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
            "text": "Rechly Desktop est un logiciel de facturation hors ligne et open source avec export d’e-facture et brouillons facultatifs par IA locale."
          },
          {
            "type": "plain-terms",
            "text": "Vos factures restent sur votre ordinateur et une phrase suffit pour obtenir un brouillon que vous vérifiez."
          }
        ],
        "items": [
          "Un devis devient une facture en un clic ; avoirs et liste des impayés sont inclus.",
          "Les brouillons par IA sont facultatifs ; d’après la page de téléchargement, tout le reste fonctionne sans.",
          "Il suit des règles allemandes comme la franchise des petites entreprises.",
          "La version 1.15.0 est parue le 1er janvier 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger Rechly Desktop",
        "content": [
          "**Téléchargez l’installateur adapté depuis la page de téléchargement ou GitHub Releases.** Pour les brouillons locaux, installez Ollama et lancez le modèle cité dans le README."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://rechly.de/desktop)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/myaxyo/rechly_desktop)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[GitHub Releases](https://github.com/myaxyo/rechly_desktop/releases/latest)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://rechly.de/datenschutz)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions](https://rechly.de/agb)"
          }
        ],
        "note": "Attendez-vous à une alerte SmartScreen ou Gatekeeper au premier lancement ; la page de téléchargement explique la marche à suivre. La recherche de mise à jour se fait à la main dans l’application."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Aucune garantie de conformité :** le README précise que le stockage hors ligne ne suffit pas à établir la conformité aux règles allemandes GoBD ni au RGPD. Vérifiez vos obligations.",
          "**Base non chiffrée :** chiffrez le disque. Des sauvegardes protégées par mot de passe existent, mais les copies dans un second dossier ne sont pas chiffrées.",
          "**Contrôlez les e-factures :** validez les fichiers avant envoi ; le README indique qu’aucune certification de conformité n’est établie.",
          "**L’IA peut se tromper :** la fiche du modèle signale des erreurs lors de ses tests et déconseille de l’utiliser pour calculer ou trancher des questions fiscales.",
          "**Pas un conseil :** c’est un logiciel, pas un conseil fiscal ou comptable. En cas de doute, consultez un expert-comptable."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Rechly Desktop"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Rechly Desktop": "1.15.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Rechly Desktop": "1er janvier 2027 (version)"
          },
          {
            "Critère": "Licence",
            "Rechly Desktop": "AGPL-3.0"
          },
          {
            "Critère": "Plateformes",
            "Rechly Desktop": "Windows 10/11, macOS 13+"
          },
          {
            "Critère": "Modèles d’IA",
            "Rechly Desktop": "Ollama ou votre clé OpenAI / Anthropic"
          },
          {
            "Critère": "Prix",
            "Rechly Desktop": "Gratuit"
          },
          {
            "Critère": "Interface",
            "Rechly Desktop": "Application de bureau"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Ce que fait Rechly Desktop",
        "content": [
          "**Vous gérez clients, produits, devis, factures et dépenses, et exportez les pièces en PDF ou en e-facture.** Relances, avoirs et QR code de paiement GiroCode sont aussi prévus.",
          "S’y ajoutent des projets, le suivi du temps, des tâches, des documents texte simples et un calendrier pour un seul utilisateur.",
          "Les données destinées au cabinet comptable s’exportent en DATEV ou CSV."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Données et limites",
        "content": [
          "**Les données de l’activité restent sur votre ordinateur tant que vous n’activez pas l’IA cloud.** PromptQuorum n’a pas analysé le trafic réseau."
        ],
        "items": [
          "Avec votre clé OpenAI ou Anthropic, le texte de facture et les noms de clients partent chez ce fournisseur, uniquement après votre accord.",
          "Le développeur propose aussi une version web avec comptes ; cet avis porte sur l’application de bureau.",
          "Le site présente Rechly comme un projet open source privé et non commercial basé en Allemagne."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Rechly Desktop et ses alternatives",
        "content": [
          "Ces outils couvrent des tâches voisines."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Rechly Desktop",
            "À choisir si": "Vous voulez rédiger factures et devis hors ligne",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[OfinTech Desk](/fr/power-local-llm/ofintech-desk-review)",
            "À choisir si": "Vous voulez des réponses sourcées tirées d’un grand livre",
            "Prix": "Gratuit chez vous ; hébergement payant"
          },
          {
            "Outil": "[TaxHacker](/fr/power-local-llm/taxhacker-review)",
            "À choisir si": "Vous voulez classer les reçus et factures reçus",
            "Prix": "Gratuit en auto-hébergement"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je sauvegarder mes données ?",
            "a": "Oui. Les sauvegardes s’exportent avec un mot de passe et des copies peuvent aller dans un second dossier. Ces copies ne sont pas chiffrées."
          },
          {
            "q": "Puis-je reprendre des données d’un autre logiciel ?",
            "a": "L’application importe des fichiers CSV et des e-factures, et le site décrit la reprise depuis Lexware Office par CSV."
          },
          {
            "q": "Le modèle d’IA est-il nécessaire ?",
            "a": "Non. D’après la page de téléchargement, tout le reste fonctionne sans IA."
          },
          {
            "q": "Quelles options d’IA existent ?",
            "a": "Un modèle local via Ollama ou, après accord, votre propre clé OpenAI ou Anthropic. Vérifiez chaque brouillon avant usage."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Rechly Desktop convient aux indépendants qui émettent des factures allemandes et veulent un logiciel gratuit aux données locales.",
          "À peser : c’est un jeune projet personnel d’une seule personne, et l’exactitude comme la conservation des factures restent sous votre responsabilité."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Rechly Desktop](https://rechly.de/desktop) — page de téléchargement",
          "[README](https://github.com/myaxyo/rechly_desktop) — fonctions et limites annoncées",
          "[Release v1.15.0](https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0) — installateurs",
          "[Storage notes](https://github.com/myaxyo/rechly_desktop/blob/main/docs/STORAGE.md) — base et sauvegardes",
          "[Model card](https://huggingface.co/jonprompter/rechly-v6-2b) — modèle local par défaut",
          "[Impressum](https://rechly.de/impressum) — projet et responsable"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[OfinTech Desk Review](/fr/power-local-llm/ofintech-desk-review) — réponses financières sourcées",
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
    "heroImage": "/images/rechly-review-hero-ja.webp",
    "title": "Rechly Desktopレビュー：ローカルAI対応のオフライン請求書ソフト",
    "seoTitle": "Rechly Desktopレビュー：ローカルAI請求書",
    "intro": "Rechly Desktopは、ドイツの請求書実務向けに作られた、WindowsとmacOS用の無料オープンソース請求書ソフトです。データはローカルのデータベースに保存され、任意のローカルモデルが一文から下書きを作ります。導入、AI、電子請求書、制限を紹介します。",
    "metaDescription": "Rechly Desktopは無料のAGPL-3.0請求書ソフトです。データは手元に保存し、XRechnungとZUGFeRDの出力やOllamaでの下書きに対応。制限も解説します。",
    "twitterDescription": "Rechly Desktopレビュー：電子請求書出力とローカルモデルに対応した無料のオフライン請求書ソフト。実機テストはしていません。",
    "audience": "ドイツの商習慣で請求し、記録を自分のPCに置きたい個人事業主や小規模事業者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rechly desktop レビュー",
    "targetKeywords": [
      "rechly desktop レビュー",
      "rechly",
      "オフライン 請求書ソフト",
      "ローカルai 請求書",
      "xrechnung ソフト"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Rechly Desktopは、顧客、見積書、請求書を自分のPCのデータベースに保存する無料の請求書ソフトです。** AGPL-3.0のオープンソースで、Ollamaを使うAI下書きは任意です。本レビューは公式サイト、リポジトリ、モデルカードに基づくもので、アプリは試していません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Rechly Desktopはクラウドなしで請求書を作れますか？",
        "answer": "作れます。READMEによると日常業務にインターネットもアカウントも不要です。AI下書きはローカルのOllamaモデルで動き、自分のキーを使うクラウドAIは別途有効化します。",
        "bullets": [
          "無料で、サイトの運営者情報によると有料プランはありません。",
          "Windows版と、AppleシリコンおよびIntel Mac版のインストーラーがあります。",
          "PDF、XRechnung、ZUGFeRD、DATEVファイルを出力します。"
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
            "text": "Rechly Desktopは、電子請求書の出力と任意のローカルAI下書きを備えた、オープンソースのオフライン請求書ソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "請求書は手元のPCに残り、一文を入力すると下書きができるので、内容を確認して使います。"
          }
        ],
        "items": [
          "見積書はワンクリックで請求書になり、値引き伝票や未入金の一覧もあります。",
          "AIの下書きは任意です。ダウンロードページによると、その他の機能はAIなしで使えます。",
          "小規模事業者の免税制度など、ドイツのルールを前提にしています。",
          "バージョン1.15.0は2027年1月1日に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Rechly Desktopの入手",
        "content": [
          "**ダウンロードページかGitHub Releasesから、お使いのPC向けのインストーラーを入手します。** ローカル下書きにはOllamaを入れ、READMEに記載のモデルを実行します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://rechly.de/desktop)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/myaxyo/rechly_desktop)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[GitHub Releases](https://github.com/myaxyo/rechly_desktop/releases/latest)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://rechly.de/datenschutz)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://rechly.de/agb)"
          }
        ],
        "note": "初回起動時にはSmartScreenやGatekeeperの確認が出る可能性があります。対処方法はダウンロードページに説明があります。更新確認はアプリ内で手動で行います。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "導入前に確認",
        "items": [
          "**法令適合は保証されません：** READMEは、オフライン保存だけではドイツの帳簿保存規則GoBDやGDPRへの適合は成立しないとしています。保存義務はご自身で確認してください。",
          "**データベースは暗号化されません：** ディスク全体の暗号化を利用してください。パスワード付きバックアップはありますが、第2フォルダーへの複製は暗号化されません。",
          "**電子請求書は検証を：** 送付前にファイルを検証してください。READMEは適合認証は確立していないとしています。",
          "**AIの下書きは誤ることがあります：** モデルカードは自社テストの誤りを示し、計算や税務判断に使わないよう求めています。",
          "**助言ではありません：** これはソフトウェアであり、税務・会計の助言ではありません。迷う場合は税理士に相談してください。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "Rechly Desktop"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Rechly Desktop": "1.15.0"
          },
          {
            "項目": "最終更新",
            "Rechly Desktop": "2027年1月1日（リリース）"
          },
          {
            "項目": "ライセンス",
            "Rechly Desktop": "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            "Rechly Desktop": "Windows 10/11、macOS 13以降"
          },
          {
            "項目": "AIモデル",
            "Rechly Desktop": "Ollama、または自分のOpenAI／Anthropicキー"
          },
          {
            "項目": "価格",
            "Rechly Desktop": "無料"
          },
          {
            "項目": "操作画面",
            "Rechly Desktop": "デスクトップアプリ"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Rechly Desktopでできること",
        "content": [
          "**顧客、品目、見積書、請求書、経費を管理し、PDFや電子請求書として出力します。** 支払督促、値引き伝票、支払い用QRコードのGiroCodeにも対応します。",
          "プロジェクト、作業時間記録、タスク、簡単な文書、1人用のカレンダーも備えます。",
          "税理士向けのデータはDATEVまたはCSVファイルで出力できます。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "データと制限",
        "content": [
          "**クラウドAIを有効にしない限り、業務データは自分のPCに残ります。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "自分のOpenAIやAnthropicのキーを使うと、請求書の文面と顧客名がその事業者に送られます。送信は同意した後に限られます。",
          "開発者はアカウント制のウェブ版も別に提供しています。本レビューはデスクトップ版が対象です。",
          "サイトはRechlyを、ドイツを拠点とする非商用の個人オープンソースプロジェクトと説明しています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Rechly Desktopと代替ツール",
        "content": [
          "次のツールは近い用途を扱います。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Rechly Desktop",
            "向いている場合": "請求書や見積書をオフラインで作りたい",
            "価格": "無料"
          },
          {
            "ツール": "[OfinTech Desk](/ja/power-local-llm/ofintech-desk-review)",
            "向いている場合": "総勘定元帳から根拠付きの回答を得たい",
            "価格": "自己運用は無料、ホスト版は有料"
          },
          {
            "ツール": "[TaxHacker](/ja/power-local-llm/taxhacker-review)",
            "向いている場合": "受け取った領収書や請求書を整理したい",
            "価格": "自己運用は無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "データをバックアップできますか？",
            "a": "できます。パスワード付きで書き出せるほか、第2フォルダーにも複製を置けます。その複製は暗号化されません。"
          },
          {
            "q": "他の請求ソフトからデータを移せますか？",
            "a": "CSVと電子請求書を取り込めます。サイトはLexware OfficeからCSVで顧客と品目を移す方法を説明しています。"
          },
          {
            "q": "AIモデルは必須ですか？",
            "a": "必須ではありません。ダウンロードページによると、その他の機能はAIなしで動きます。"
          },
          {
            "q": "AIの選択肢は何ですか？",
            "a": "Ollamaによるローカルモデルか、同意したうえで使う自分のOpenAI／Anthropicキーです。下書きは使用前に必ず確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Rechly Desktopは、ドイツ向けの請求書を作り、データを手元に置ける無料ソフトを求める個人事業主に向いています。",
          "個人による新しい趣味プロジェクトである点と、請求書の正確性と保存の責任は利用者にある点を考慮してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Rechly Desktop](https://rechly.de/desktop) — ダウンロードページ",
          "[README](https://github.com/myaxyo/rechly_desktop) — 機能と明記された制限",
          "[Release v1.15.0](https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0) — インストーラー",
          "[Storage notes](https://github.com/myaxyo/rechly_desktop/blob/main/docs/STORAGE.md) — データベースとバックアップ",
          "[Model card](https://huggingface.co/jonprompter/rechly-v6-2b) — 既定のローカルモデル",
          "[Impressum](https://rechly.de/impressum) — プロジェクトと運営者"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OfinTech Desk Review](/ja/power-local-llm/ofintech-desk-review) — 根拠を示す財務AI",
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
    "heroImage": "/images/rechly-review-hero-pt.webp",
    "title": "Rechly Desktop: faturas offline com nota eletrônica e IA local",
    "seoTitle": "Análise do Rechly Desktop: faturas offline com IA local",
    "intro": "Rechly Desktop é um programa de faturamento gratuito e de código aberto para Windows e macOS, pensado para as regras alemãs. Os dados ficam em um banco local e um modelo local opcional rascunha uma fatura a partir de uma frase. Veja instalação, IA, fatura eletrônica e limites.",
    "metaDescription": "Rechly Desktop é um programa de faturas AGPL-3.0 gratuito para Windows e Mac, com dados locais, XRechnung, ZUGFeRD e rascunhos via Ollama local.",
    "twitterDescription": "Análise do Rechly Desktop: faturamento gratuito offline com fatura eletrônica e modelo local opcional. Sem teste prático.",
    "audience": "Autônomos e pequenas empresas que faturam pela prática alemã e querem os registros no próprio computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rechly desktop análise",
    "targetKeywords": [
      "rechly desktop análise",
      "rechly",
      "programa de faturas offline",
      "faturamento com ia local",
      "programa xrechnung"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Rechly Desktop é um programa de faturamento gratuito que guarda clientes, orçamentos e faturas em um banco de dados no seu computador.** É de código aberto sob AGPL-3.0, e os rascunhos com IA via Ollama são opcionais. Esta análise se baseia no site, no repositório e na ficha do modelo; não testamos o app.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Rechly Desktop cria faturas sem a nuvem?",
        "answer": "Sim. Segundo o README, a rotina não exige internet nem conta. Os rascunhos podem usar um modelo local do Ollama; a IA em nuvem com sua chave é ativada à parte.",
        "bullets": [
          "Gratuito e sem planos pagos, segundo as informações legais do site.",
          "Instaladores para Windows e para Macs com Apple silicon ou Intel.",
          "Exporta PDF, XRechnung, ZUGFeRD e arquivos DATEV."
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
            "text": "Rechly Desktop é um programa de faturamento offline e de código aberto com fatura eletrônica e rascunhos opcionais com IA local."
          },
          {
            "type": "plain-terms",
            "text": "Suas faturas ficam no seu computador, e uma frase gera um rascunho que você confere."
          }
        ],
        "items": [
          "Orçamentos viram faturas com um clique; há notas de crédito e lista de atrasadas.",
          "Os rascunhos com IA são opcionais; segundo a página de download, o resto funciona sem eles.",
          "Segue regras alemãs, como o regime de pequeno empresário.",
          "A versão 1.15.0 saiu em 1º de janeiro de 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Rechly Desktop",
        "content": [
          "**Baixe o instalador do seu computador na página de download ou no GitHub Releases.** Para rascunhos locais, instale o Ollama e rode o modelo citado no README."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://rechly.de/desktop)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/myaxyo/rechly_desktop)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[GitHub Releases](https://github.com/myaxyo/rechly_desktop/releases/latest)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://rechly.de/datenschutz)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos](https://rechly.de/agb)"
          }
        ],
        "note": "Espere um aviso do SmartScreen ou do Gatekeeper na primeira abertura; a página de download explica o que fazer. A busca por atualizações é manual, dentro do app."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Sem garantia de conformidade:** o README diz que guardar offline, por si só, não estabelece conformidade com as regras alemãs GoBD nem com o GDPR. Confira suas obrigações.",
          "**Banco de dados sem criptografia:** use criptografia de disco. Há backups com senha, mas as cópias em uma segunda pasta não são criptografadas.",
          "**Confira as faturas eletrônicas:** valide os arquivos antes de enviar; o README diz que não há certificação de conformidade estabelecida.",
          "**A IA pode errar:** a ficha do modelo mostra erros nos próprios testes e pede para não usá-lo em cálculos nem em questões fiscais.",
          "**Não é consultoria:** é um software, não orientação fiscal ou contábil. Na dúvida, consulte um contador."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Item",
          "Rechly Desktop"
        ],
        "rows": [
          {
            "Item": "Versão",
            "Rechly Desktop": "1.15.0"
          },
          {
            "Item": "Última atualização",
            "Rechly Desktop": "1º de janeiro de 2027 (versão)"
          },
          {
            "Item": "Licença",
            "Rechly Desktop": "AGPL-3.0"
          },
          {
            "Item": "Plataformas",
            "Rechly Desktop": "Windows 10/11, macOS 13+"
          },
          {
            "Item": "Modelos de IA",
            "Rechly Desktop": "Ollama ou sua chave OpenAI / Anthropic"
          },
          {
            "Item": "Preço",
            "Rechly Desktop": "Grátis"
          },
          {
            "Item": "Interface",
            "Rechly Desktop": "App de desktop"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "O que o Rechly Desktop faz",
        "content": [
          "**Você gerencia clientes, produtos, orçamentos, faturas e despesas e exporta documentos em PDF ou como fatura eletrônica.** Há lembretes de pagamento, notas de crédito e o QR code de pagamento GiroCode.",
          "Também há projetos, controle de horas, tarefas, documentos de texto simples e um calendário para um único usuário.",
          "Os dados para o contador saem como arquivo DATEV ou CSV."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Dados e limites",
        "content": [
          "**Os dados do negócio ficam no seu computador, a menos que você ative a IA em nuvem.** A PromptQuorum não analisou o tráfego de rede."
        ],
        "items": [
          "Com sua chave da OpenAI ou Anthropic, o texto da fatura e os nomes de clientes vão para o provedor, só após sua autorização.",
          "O desenvolvedor também mantém uma versão web com contas; esta análise trata do app de desktop.",
          "O site descreve o Rechly como um projeto privado, não comercial e de código aberto baseado na Alemanha."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Rechly Desktop e alternativas",
        "content": [
          "Estas ferramentas cobrem tarefas próximas."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Rechly Desktop",
            "Escolha se": "Você quer emitir faturas e orçamentos offline",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[OfinTech Desk](/pt/power-local-llm/ofintech-desk-review)",
            "Escolha se": "Você quer respostas do razão com fontes",
            "Preço": "Grátis no seu servidor; hospedado é pago"
          },
          {
            "Ferramenta": "[TaxHacker](/pt/power-local-llm/taxhacker-review)",
            "Escolha se": "Você quer arquivar recibos e notas recebidas",
            "Preço": "Grátis auto-hospedado"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso fazer backup dos dados?",
            "a": "Sim. É possível exportar backups com senha e guardar cópias em uma segunda pasta. Essas cópias não são criptografadas."
          },
          {
            "q": "Posso trazer dados de outro programa?",
            "a": "O app importa CSV e faturas eletrônicas, e o site descreve a migração do Lexware Office por CSV."
          },
          {
            "q": "Preciso do modelo de IA?",
            "a": "Não. Segundo a página de download, o resto funciona sem IA."
          },
          {
            "q": "Quais são as opções de IA?",
            "a": "Um modelo local pelo Ollama ou, após autorização, sua própria chave OpenAI ou Anthropic. Confira cada rascunho antes de usar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Rechly Desktop serve a autônomos que emitem faturas alemãs e querem um programa gratuito com dados locais.",
          "Pese que é um projeto pessoal novo de uma só pessoa e que a correção e a guarda das faturas continuam sendo sua responsabilidade."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Rechly Desktop](https://rechly.de/desktop) — página de download",
          "[README](https://github.com/myaxyo/rechly_desktop) — recursos e limites declarados",
          "[Release v1.15.0](https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0) — instaladores",
          "[Storage notes](https://github.com/myaxyo/rechly_desktop/blob/main/docs/STORAGE.md) — banco de dados e backups",
          "[Model card](https://huggingface.co/jonprompter/rechly-v6-2b) — modelo local padrão",
          "[Impressum](https://rechly.de/impressum) — projeto e responsável"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[OfinTech Desk Review](/pt/power-local-llm/ofintech-desk-review) — respostas financeiras com fontes",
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
    "heroImage": "/images/rechly-review-hero-ar.webp",
    "title": "مراجعة Rechly Desktop: فواتير دون اتصال مع فوترة إلكترونية وذكاء محلي",
    "seoTitle": "مراجعة Rechly Desktop: فواتير دون اتصال بذكاء محلي",
    "intro": "Rechly Desktop برنامج فواتير مجاني مفتوح المصدر لنظامي Windows وmacOS، مصمم للفوترة الألمانية. تبقى البيانات في قاعدة محلية، ويمكن لنموذج محلي اختياري صياغة فاتورة من جملة واحدة. نتناول التثبيت والذكاء الاصطناعي والفاتورة الإلكترونية والقيود.",
    "metaDescription": "Rechly Desktop برنامج فواتير مجاني برخصة AGPL-3.0 لنظامي Windows وMac ببيانات محلية وتصدير XRechnung وZUGFeRD ومسودات عبر Ollama.",
    "twitterDescription": "مراجعة Rechly Desktop: فواتير مجانية دون اتصال مع فوترة إلكترونية ونموذج محلي اختياري. دون اختبار عملي.",
    "audience": "للمستقلين والشركات الصغيرة الذين يفوترون وفق الأعراف الألمانية ويريدون سجلاتهم على أجهزتهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Rechly Desktop",
    "targetKeywords": [
      "مراجعة Rechly Desktop",
      "Rechly",
      "برنامج فواتير دون اتصال",
      "فوترة بذكاء محلي",
      "برنامج XRechnung"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Rechly Desktop برنامج فواتير مجاني يحفظ العملاء وعروض الأسعار والفواتير في قاعدة بيانات على جهازك.** وهو مفتوح المصدر برخصة AGPL-3.0، والمسودات بالذكاء الاصطناعي عبر Ollama اختيارية. تستند المراجعة إلى الموقع والمستودع وبطاقة النموذج، ولم نجرّب التطبيق.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل ينشئ Rechly Desktop فواتير دون السحابة؟",
        "answer": "نعم. وفق README لا يحتاج العمل اليومي إلى إنترنت أو حساب. تعمل المسودات مع نموذج Ollama محلي، أما الذكاء السحابي بمفتاحك فيُفعَّل على حدة.",
        "bullets": [
          "مجاني، ولا خطط مدفوعة وفق البيانات القانونية للموقع.",
          "ملفات تثبيت لنظام Windows ولأجهزة Mac بمعالج Apple أو Intel.",
          "يصدّر PDF وXRechnung وZUGFeRD وملفات DATEV."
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
            "text": "Rechly Desktop برنامج فواتير مفتوح المصدر يعمل دون اتصال، مع تصدير الفاتورة الإلكترونية ومسودات اختيارية بذكاء محلي."
          },
          {
            "type": "plain-terms",
            "text": "تبقى فواتيرك على جهازك، وتكتب جملة فتحصل على مسودة تراجعها."
          }
        ],
        "items": [
          "يتحول عرض السعر إلى فاتورة بنقرة، مع إشعارات دائنة وقائمة المتأخرات.",
          "مسودات الذكاء الاصطناعي اختيارية؛ ووفق صفحة التنزيل يعمل الباقي دونها.",
          "مصمم لقواعد ألمانية مثل إعفاء المنشآت الصغيرة.",
          "صدر الإصدار 1.15.0 في 1 يناير 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Rechly Desktop",
        "content": [
          "**نزّل ملف التثبيت المناسب من صفحة التنزيل أو من GitHub Releases.** للمسودات المحلية ثبّت Ollama وشغّل النموذج المذكور في README."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[الموقع](https://rechly.de/desktop)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/myaxyo/rechly_desktop)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[GitHub Releases](https://github.com/myaxyo/rechly_desktop/releases/latest)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://rechly.de/datenschutz)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[الشروط](https://rechly.de/agb)"
          }
        ],
        "note": "توقّع تنبيه SmartScreen أو Gatekeeper عند أول تشغيل؛ تشرح صفحة التنزيل ما يجب فعله. يُبحث عن التحديثات يدويًا من داخل التطبيق."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**لا ضمان للامتثال:** يقول README إن التخزين دون اتصال لا يكفي وحده لإثبات الامتثال لقواعد GoBD الألمانية أو GDPR. تحقّق من التزامات الحفظ بنفسك.",
          "**قاعدة البيانات غير مشفّرة:** استخدم تشفير القرص. تتوفر نسخ احتياطية بكلمة مرور، لكن النسخ إلى مجلد ثانٍ غير مشفّرة.",
          "**دقّق الفواتير الإلكترونية:** تحقّق من الملفات قبل إرسالها؛ يذكر README أنه لم تثبت شهادة مطابقة.",
          "**قد تخطئ مسودات الذكاء الاصطناعي:** تعرض بطاقة النموذج أخطاء في اختباراتها وتطلب عدم استخدامه للحساب أو للبتّ في مسائل ضريبية.",
          "**ليست استشارة:** هذا برنامج لا استشارة ضريبية أو محاسبية. استشر خبيرًا ضريبيًا عند الشك."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Rechly Desktop"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Rechly Desktop": "1.15.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "Rechly Desktop": "1 يناير 2027 (إصدار)"
          },
          {
            "الخاصية": "الرخصة",
            "Rechly Desktop": "AGPL-3.0"
          },
          {
            "الخاصية": "المنصات",
            "Rechly Desktop": "Windows 10/11 وmacOS 13+"
          },
          {
            "الخاصية": "نماذج الذكاء الاصطناعي",
            "Rechly Desktop": "Ollama أو مفتاحك من OpenAI / Anthropic"
          },
          {
            "الخاصية": "السعر",
            "Rechly Desktop": "مجاني"
          },
          {
            "الخاصية": "الواجهة",
            "Rechly Desktop": "تطبيق سطح مكتب"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "ماذا يفعل Rechly Desktop",
        "content": [
          "**تدير العملاء والمنتجات وعروض الأسعار والفواتير والمصروفات، وتصدّر المستندات بصيغة PDF أو كفاتورة إلكترونية.** ويشمل ذلك تذكيرات الدفع والإشعارات الدائنة ورمز الدفع GiroCode.",
          "كما يضم مشاريع وتتبّع الوقت ومهامًا ومستندات نصية بسيطة وتقويمًا لمستخدم واحد.",
          "تُصدَّر بيانات المحاسب الضريبي ملفَّ DATEV أو CSV."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "البيانات والقيود",
        "content": [
          "**تبقى بيانات العمل على جهازك ما لم تفعّل الذكاء السحابي.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "عند استخدام مفتاحك من OpenAI أو Anthropic يُرسل نص الفاتورة وأسماء العملاء إلى المزوّد، وذلك بعد موافقتك فقط.",
          "يقدّم المطوّر أيضًا نسخة ويب بحسابات؛ تخص هذه المراجعة تطبيق سطح المكتب.",
          "يصف الموقع Rechly بأنه مشروع خاص غير تجاري مفتوح المصدر مقرّه ألمانيا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "‏Rechly Desktop وبدائله",
        "content": [
          "تغطي هذه الأدوات مهامًا مالية قريبة."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Rechly Desktop",
            "اخترها إذا": "تريد إعداد الفواتير وعروض الأسعار دون اتصال",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[OfinTech Desk](/ar/power-local-llm/ofintech-desk-review)",
            "اخترها إذا": "تريد إجابات من دفتر الأستاذ مع مصادرها",
            "السعر": "مجاني على خادمك؛ الاستضافة مدفوعة"
          },
          {
            "الأداة": "[TaxHacker](/ar/power-local-llm/taxhacker-review)",
            "اخترها إذا": "تريد أرشفة الإيصالات والفواتير الواردة",
            "السعر": "مجاني عند استضافته بنفسك"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل يمكنني نسخ بياناتي احتياطيًا؟",
            "a": "نعم. يمكن تصدير النسخ بكلمة مرور وحفظ نسخ في مجلد ثانٍ، لكن هذه الأخيرة غير مشفّرة."
          },
          {
            "q": "هل أستطيع نقل بياناتي من برنامج آخر؟",
            "a": "يستورد التطبيق ملفات CSV والفواتير الإلكترونية، ويشرح الموقع نقل العملاء والأصناف من Lexware Office عبر CSV."
          },
          {
            "q": "هل أحتاج إلى نموذج الذكاء الاصطناعي؟",
            "a": "لا. وفق صفحة التنزيل يعمل الباقي دونه."
          },
          {
            "q": "ما خيارات الذكاء الاصطناعي؟",
            "a": "نموذج محلي عبر Ollama، أو مفتاحك من OpenAI أو Anthropic بعد موافقتك. راجع كل مسودة قبل استخدامها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Rechly Desktop المستقلين الذين يصدرون فواتير ألمانية ويريدون برنامجًا مجانيًا ببيانات محلية.",
          "ضع في الحسبان أنه مشروع هواية حديث لشخص واحد، وأن صحة الفواتير وحفظها تبقى مسؤوليتك."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Rechly Desktop](https://rechly.de/desktop) — صفحة التنزيل",
          "[README](https://github.com/myaxyo/rechly_desktop) — الميزات والقيود المعلنة",
          "[Release v1.15.0](https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0) — ملفات التثبيت",
          "[Storage notes](https://github.com/myaxyo/rechly_desktop/blob/main/docs/STORAGE.md) — قاعدة البيانات والنسخ",
          "[Model card](https://huggingface.co/jonprompter/rechly-v6-2b) — النموذج المحلي الافتراضي",
          "[Impressum](https://rechly.de/impressum) — المشروع والمشغّل"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[OfinTech Desk Review](/ar/power-local-llm/ofintech-desk-review) — إجابات مالية بمصادرها",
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
    "heroImage": "/images/rechly-review-hero-zh.webp",
    "title": "Rechly Desktop 评测：支持电子发票与本地 AI 的离线开票软件",
    "seoTitle": "Rechly Desktop 评测：离线开票与本地 AI",
    "intro": "Rechly Desktop 是面向 Windows 和 macOS 的免费开源开票软件，按德国开票惯例设计。数据保存在本地数据库，可选的本地模型能根据一句话起草发票。本评测介绍安装、AI、电子发票和限制。",
    "metaDescription": "Rechly Desktop 是免费的 AGPL-3.0 开票软件，数据保存在本地，可导出 XRechnung 与 ZUGFeRD，并可用 Ollama 起草。附限制说明。",
    "twitterDescription": "Rechly Desktop 评测：支持电子发票和本地模型的免费离线开票软件。未做实机测试。",
    "audience": "适合按德国惯例开票、希望记录保存在自己电脑上的自由职业者和小企业。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rechly desktop 评测",
    "targetKeywords": [
      "rechly desktop 评测",
      "rechly",
      "离线开票软件",
      "本地 ai 开票",
      "xrechnung 软件"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Rechly Desktop 是一款免费开票软件，把客户、报价和发票保存在你电脑上的数据库中。** 它以 AGPL-3.0 协议开源，通过 Ollama 起草属于可选功能。本评测依据官网、代码仓库和模型卡，未实际试用该应用。",
    "quickAnswerTop": {
      "zh": {
        "question": "Rechly Desktop 能不依赖云端开发票吗？",
        "answer": "可以。据 README，日常业务不需要网络或账户。AI 起草可使用本地 Ollama 模型；使用自有密钥的云端 AI 需另行开启。",
        "bullets": [
          "免费，据网站的法律声明没有付费套餐。",
          "提供 Windows 以及 Apple 芯片和 Intel Mac 安装包。",
          "可导出 PDF、XRechnung、ZUGFeRD 和 DATEV 文件。"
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
            "text": "Rechly Desktop 是支持电子发票导出和可选本地 AI 起草的开源离线开票软件。"
          },
          {
            "type": "plain-terms",
            "text": "发票留在自己的电脑上，输入一句话即可得到草稿，再由你核对。"
          }
        ],
        "items": [
          "报价一键转为发票，并包含贷项通知和逾期清单。",
          "AI 起草为可选功能；下载页称其他功能无需 AI 即可使用。",
          "按德国规则设计，例如小企业免税规定。",
          "1.15.0 版于2027年1月1日发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Rechly Desktop",
        "content": [
          "**从下载页或 GitHub Releases 获取适合你电脑的安装包。** 如需本地起草，请安装 Ollama 并运行 README 指定的模型。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[官方网站](https://rechly.de/desktop)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/myaxyo/rechly_desktop)"
          },
          {
            "项目": "安装指南",
            "链接": "[GitHub Releases](https://github.com/myaxyo/rechly_desktop/releases/latest)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://rechly.de/datenschutz)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://rechly.de/agb)"
          }
        ],
        "note": "首次启动时可能出现 SmartScreen 或 Gatekeeper 提示，下载页说明了处理方法。更新需在应用内手动检查。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**不保证合规：** README 称仅靠离线存储并不能证明符合德国 GoBD 记账规则或 GDPR。请自行核实留存义务。",
          "**数据库未加密：** 请使用全盘加密。可做带密码的备份，但复制到第二个文件夹的副本未加密。",
          "**核验电子发票：** 提交前请校验导出文件；README 称尚无一致性认证。",
          "**AI 草稿可能出错：** 模型卡列出了自测中的错误，并要求不要用它计算或判断税务问题。",
          "**不构成专业意见：** 这是软件，不是税务或会计建议。如有疑问请咨询税务顾问。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "Rechly Desktop"
        ],
        "rows": [
          {
            "项目": "版本",
            "Rechly Desktop": "1.15.0"
          },
          {
            "项目": "最近更新",
            "Rechly Desktop": "2027年1月1日（版本发布）"
          },
          {
            "项目": "许可证",
            "Rechly Desktop": "AGPL-3.0"
          },
          {
            "项目": "支持平台",
            "Rechly Desktop": "Windows 10/11、macOS 13+"
          },
          {
            "项目": "AI 模型",
            "Rechly Desktop": "Ollama 或自有 OpenAI / Anthropic 密钥"
          },
          {
            "项目": "价格",
            "Rechly Desktop": "免费"
          },
          {
            "项目": "操作界面",
            "Rechly Desktop": "桌面应用"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Rechly Desktop 能做什么",
        "content": [
          "**管理客户、产品、报价、发票和支出，并以 PDF 或电子发票形式导出单据。** 还支持催款函、贷项通知和 GiroCode 付款二维码。",
          "另含项目、工时记录、任务、简单文本文档和单人日历。",
          "给税务顾问的数据可导出为 DATEV 或 CSV 文件。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "数据与限制",
        "content": [
          "**除非开启云端 AI，业务数据保留在你的电脑上。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "使用自有 OpenAI 或 Anthropic 密钥时，发票文字和客户名称会发给该服务商，且仅在你同意后发送。",
          "开发者另有需要账户的网页版；本评测针对桌面应用。",
          "网站称 Rechly 是一个位于德国的非商业个人开源项目。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Rechly Desktop 与替代工具",
        "content": [
          "以下工具覆盖相近的财务任务。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Rechly Desktop",
            "适合场景": "想离线开发票和报价",
            "价格": "免费"
          },
          {
            "工具": "[OfinTech Desk](/zh/power-local-llm/ofintech-desk-review)",
            "适合场景": "想从总账得到带出处的回答",
            "价格": "自行托管免费；托管收费"
          },
          {
            "工具": "[TaxHacker](/zh/power-local-llm/taxhacker-review)",
            "适合场景": "想整理收到的收据和发票",
            "价格": "自行托管免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能备份数据吗？",
            "a": "可以。能导出带密码的备份，也能把副本存到第二个文件夹。后者未加密。"
          },
          {
            "q": "能从其他开票软件迁移数据吗？",
            "a": "应用可导入 CSV 和电子发票，网站介绍了用 CSV 从 Lexware Office 迁移客户和商品。"
          },
          {
            "q": "必须使用 AI 模型吗？",
            "a": "不必。下载页称其他功能无需 AI 即可使用。"
          },
          {
            "q": "有哪些 AI 选项？",
            "a": "通过 Ollama 使用本地模型，或在你同意后使用自有 OpenAI 或 Anthropic 密钥。使用草稿前请逐一核对。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Rechly Desktop 适合开具德国发票、想要免费且数据在本地的软件的自由职业者。",
          "需要考虑：这是一个新的个人业余项目，发票是否正确及如何留存仍由你负责。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Rechly Desktop](https://rechly.de/desktop) — 下载页",
          "[README](https://github.com/myaxyo/rechly_desktop) — 功能与自述限制",
          "[Release v1.15.0](https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0) — 安装包",
          "[Storage notes](https://github.com/myaxyo/rechly_desktop/blob/main/docs/STORAGE.md) — 数据库与备份",
          "[Model card](https://huggingface.co/jonprompter/rechly-v6-2b) — 默认本地模型",
          "[Impressum](https://rechly.de/impressum) — 项目与运营者"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OfinTech Desk Review](/zh/power-local-llm/ofintech-desk-review) — 带出处的财务回答",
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
    "heroImage": "/images/rechly-review-hero-ko.webp",
    "title": "Rechly Desktop 리뷰: 전자 청구서와 로컬 AI를 갖춘 오프라인 청구 앱",
    "seoTitle": "Rechly Desktop 리뷰: 오프라인 로컬 AI 청구",
    "intro": "Rechly Desktop은 독일 청구 관행에 맞춘 Windows·macOS용 무료 오픈소스 청구서 프로그램입니다. 데이터는 로컬 데이터베이스에 저장되고, 선택형 로컬 모델이 한 문장으로 청구서 초안을 만듭니다. 설치, AI, 전자 청구서, 한계를 다룹니다.",
    "metaDescription": "Rechly Desktop은 무료 AGPL-3.0 청구서 프로그램으로, 데이터를 로컬에 저장하고 XRechnung·ZUGFeRD 내보내기와 Ollama 초안 작성을 지원합니다.",
    "twitterDescription": "Rechly Desktop 리뷰: 전자 청구서와 로컬 모델을 지원하는 무료 오프라인 청구 앱. 직접 테스트하지 않았습니다.",
    "audience": "독일 관행에 따라 청구하며 기록을 자신의 PC에 두려는 프리랜서와 소규모 사업자에게 적합합니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "rechly desktop 리뷰",
    "targetKeywords": [
      "rechly desktop 리뷰",
      "rechly",
      "오프라인 청구서 프로그램",
      "로컬 ai 청구서",
      "xrechnung 프로그램"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Rechly Desktop은 고객, 견적서, 청구서를 사용자 PC의 데이터베이스에 보관하는 무료 청구서 프로그램입니다.** AGPL-3.0 오픈소스이며 Ollama를 이용한 AI 초안은 선택 사항입니다. 이 리뷰는 웹사이트, 저장소, 모델 카드에 근거하며 앱을 직접 사용해 보지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Rechly Desktop은 클라우드 없이 청구서를 만들 수 있습니까?",
        "answer": "만들 수 있습니다. README에 따르면 일상 업무에 인터넷이나 계정이 필요 없습니다. AI 초안은 로컬 Ollama 모델로 작동하며, 자체 키를 쓰는 클라우드 AI는 별도로 켭니다.",
        "bullets": [
          "무료이며, 사이트의 법적 고지에 따르면 유료 요금제가 없습니다.",
          "Windows와 Apple 실리콘·Intel Mac용 설치 파일이 있습니다.",
          "PDF, XRechnung, ZUGFeRD, DATEV 파일을 내보냅니다."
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
            "text": "Rechly Desktop은 전자 청구서 내보내기와 선택형 로컬 AI 초안을 갖춘 오픈소스 오프라인 청구서 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "청구서는 PC에 남고, 한 문장을 입력하면 초안이 만들어져 확인 후 사용합니다."
          }
        ],
        "items": [
          "견적서를 한 번에 청구서로 바꾸며, 대변표와 연체 목록이 포함됩니다.",
          "AI 초안은 선택 사항이며, 다운로드 페이지에 따르면 나머지 기능은 AI 없이 작동합니다.",
          "소규모 사업자 면세 같은 독일 규정을 전제로 합니다.",
          "1.15.0 버전은 2027년 1월 1일에 공개되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Rechly Desktop 설치하기",
        "content": [
          "**다운로드 페이지나 GitHub Releases에서 PC에 맞는 설치 파일을 받습니다.** 로컬 초안을 쓰려면 Ollama를 설치하고 README에 적힌 모델을 실행합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://rechly.de/desktop)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/myaxyo/rechly_desktop)"
          },
          {
            "항목": "설치 안내",
            "링크": "[GitHub Releases](https://github.com/myaxyo/rechly_desktop/releases/latest)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://rechly.de/datenschutz)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관](https://rechly.de/agb)"
          }
        ],
        "note": "첫 실행 때 SmartScreen 또는 Gatekeeper 안내가 나타날 수 있으며, 처리 방법은 다운로드 페이지에 있습니다. 업데이트는 앱에서 직접 확인합니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**규정 준수를 보장하지 않습니다:** README는 오프라인 저장만으로 독일 장부 규정 GoBD나 GDPR 적합성이 성립하지 않는다고 밝힙니다. 보관 의무는 직접 확인하십시오.",
          "**데이터베이스는 암호화되지 않습니다:** 디스크 암호화를 사용하십시오. 암호 백업은 가능하지만 두 번째 폴더의 복사본은 암호화되지 않습니다.",
          "**전자 청구서를 검증하십시오:** 제출 전에 파일을 확인하십시오. README는 적합성 인증이 확립되어 있지 않다고 밝힙니다.",
          "**AI 초안은 틀릴 수 있습니다:** 모델 카드는 자체 시험의 오류를 공개하며 계산이나 세무 판단에 쓰지 말라고 안내합니다.",
          "**자문이 아닙니다:** 소프트웨어일 뿐 세무·회계 자문이 아닙니다. 의문이 있으면 세무 전문가와 상담하십시오."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Rechly Desktop"
        ],
        "rows": [
          {
            "항목": "버전",
            "Rechly Desktop": "1.15.0"
          },
          {
            "항목": "최근 업데이트",
            "Rechly Desktop": "2027년 1월 1일(릴리스)"
          },
          {
            "항목": "라이선스",
            "Rechly Desktop": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "Rechly Desktop": "Windows 10/11, macOS 13 이상"
          },
          {
            "항목": "AI 모델",
            "Rechly Desktop": "Ollama 또는 자체 OpenAI·Anthropic 키"
          },
          {
            "항목": "가격",
            "Rechly Desktop": "무료"
          },
          {
            "항목": "인터페이스",
            "Rechly Desktop": "데스크톱 앱"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Rechly Desktop가 하는 일",
        "content": [
          "**고객, 품목, 견적서, 청구서, 지출을 관리하고 PDF 또는 전자 청구서로 내보냅니다.** 지급 독촉, 대변표, 결제용 QR 코드 GiroCode도 지원합니다.",
          "프로젝트, 시간 기록, 할 일, 간단한 문서, 1인용 달력도 있습니다.",
          "세무 대리인용 데이터는 DATEV 또는 CSV 파일로 내보냅니다."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "데이터와 한계",
        "content": [
          "**클라우드 AI를 켜지 않으면 업무 데이터는 PC에 남습니다.** PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "items": [
          "자체 OpenAI·Anthropic 키를 쓰면 청구서 문구와 고객 이름이 해당 업체로 전송되며, 동의한 뒤에만 전송됩니다.",
          "개발자는 계정이 필요한 웹 버전도 따로 운영합니다. 이 리뷰는 데스크톱 앱을 다룹니다.",
          "웹사이트는 Rechly를 독일에 기반한 비상업적 개인 오픈소스 프로젝트로 설명합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Rechly Desktop와 대안",
        "content": [
          "다음 도구는 비슷한 재무 작업을 다룹니다."
        ],
        "columns": [
          "도구",
          "선택 기준",
          "가격"
        ],
        "rows": [
          {
            "도구": "Rechly Desktop",
            "선택 기준": "오프라인에서 청구서와 견적서를 작성하려는 경우",
            "가격": "무료"
          },
          {
            "도구": "[OfinTech Desk](/ko/power-local-llm/ofintech-desk-review)",
            "선택 기준": "총계정원장에서 출처 있는 답을 얻으려는 경우",
            "가격": "직접 운영 무료, 호스팅 유료"
          },
          {
            "도구": "[TaxHacker](/ko/power-local-llm/taxhacker-review)",
            "선택 기준": "받은 영수증과 청구서를 정리하려는 경우",
            "가격": "직접 운영 무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "데이터를 백업할 수 있습니까?",
            "a": "가능합니다. 암호를 걸어 백업을 내보내고 두 번째 폴더에 복사본을 둘 수 있습니다. 그 복사본은 암호화되지 않습니다."
          },
          {
            "q": "다른 청구 프로그램에서 데이터를 옮길 수 있습니까?",
            "a": "CSV와 전자 청구서를 가져오며, 웹사이트는 Lexware Office에서 CSV로 고객과 품목을 옮기는 방법을 안내합니다."
          },
          {
            "q": "AI 모델이 꼭 필요합니까?",
            "a": "필요하지 않습니다. 다운로드 페이지에 따르면 나머지 기능은 AI 없이 작동합니다."
          },
          {
            "q": "AI 선택지는 무엇입니까?",
            "a": "Ollama를 통한 로컬 모델 또는 동의 후 사용하는 자체 OpenAI·Anthropic 키입니다. 초안은 사용 전에 반드시 확인하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Rechly Desktop은 독일식 청구서를 작성하고 데이터를 로컬에 두는 무료 프로그램을 원하는 프리랜서에게 적합합니다.",
          "한 사람이 만드는 신생 취미 프로젝트이며, 청구서의 정확성과 보관 책임은 사용자에게 있다는 점을 고려하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Rechly Desktop](https://rechly.de/desktop) — 다운로드 페이지",
          "[README](https://github.com/myaxyo/rechly_desktop) — 기능과 명시된 한계",
          "[Release v1.15.0](https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0) — 설치 파일",
          "[Storage notes](https://github.com/myaxyo/rechly_desktop/blob/main/docs/STORAGE.md) — 데이터베이스와 백업",
          "[Model card](https://huggingface.co/jonprompter/rechly-v6-2b) — 기본 로컬 모델",
          "[Impressum](https://rechly.de/impressum) — 프로젝트와 운영자"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OfinTech Desk Review](/ko/power-local-llm/ofintech-desk-review) — 출처를 보여 주는 재무 AI",
          "[TaxHacker Review](/ko/power-local-llm/taxhacker-review) — 셀프 호스팅 영수증·청구서 관리",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 다른 로컬 AI 도구"
        ]
      }
    }
  },
}
