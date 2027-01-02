// BOKI Review
// Slug: boki-review
// Facts read 2027-01-02 from github.com/edrin09/boki (README, TERMS, PRIVACY, release v1.2.32) and edrin09.github.io/boki. Not hands-on tested.
// Stale-project warning is OFF (commit 2026-12-31). HQ flag CN (TERMS: PRC law, Xi'an publisher). Not accounting, tax or legal advice.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://github.com/edrin09/boki",
    "nugget": {
      "angle": "AI writes drafts only, a person posts them",
      "fact": "The README says AI actions can only create drafts, to-do items or archive entries, and the MCP tools are read-only.",
      "sourceUrl": "https://github.com/edrin09/boki",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/boki-review-hero-en.webp",
    "title": "BOKI Review: Local Bookkeeping Where AI Prepares Drafts for Your Approval",
    "seoTitle": "BOKI Review: Local Bookkeeping With AI Drafts You Approve",
    "intro": "BOKI is an open-source double-entry bookkeeping program you install on your own computer, built for Chinese accounting practice. An AI assistant can draft entries, and a person reviews them before they count. This review covers installation, plugins, data protection, price and limits.",
    "metaDescription": "BOKI is an AGPL-3.0 bookkeeping app with an encrypted local database, AI that only writes drafts, a read-only MCP server and a Windows installer.",
    "twitterDescription": "BOKI review: open-source local bookkeeping where AI drafts and a person approves. Not hands-on tested.",
    "audience": "Small businesses and bookkeepers working with Chinese accounts who want the ledger on their own machine or local network.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "boki review",
    "targetKeywords": [
      "boki review",
      "boki",
      "local bookkeeping software",
      "ai bookkeeping offline",
      "open source accounting china"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BOKI is a bookkeeping program that keeps the ledger on your own computer and lets AI prepare entries as drafts.** Its core is open source under AGPL-3.0. This review rests on the repository, website and policies; we did not test the program.",
    "quickAnswerTop": {
      "en": {
        "question": "Can the AI in BOKI post entries by itself?",
        "answer": "No, according to the README. AI actions can only create drafts, to-do items or archive entries, and you review a voucher before it is posted.",
        "bullets": [
          "Free core, with a commercial licence for closed-source integration.",
          "Windows installer; macOS and Linux run from source.",
          "Local database that the project says is encrypted by default."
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
            "text": "BOKI is an open-source local bookkeeping program in which AI drafts entries and a person approves them."
          },
          {
            "type": "plain-terms",
            "text": "You can tell the assistant what happened, check the prepared entry and decide whether it goes into the books."
          }
        ],
        "items": [
          "Double-entry bookkeeping with financial statements, period closing and several companies.",
          "AI can run on a local model server or, if you configure it, on a cloud model.",
          "A read-only MCP server lets other AI clients look up vouchers and balances.",
          "Release 1.2.32 appeared on 26 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get BOKI",
        "content": [
          "**Download the Windows installer from GitHub Releases, or run the project from source on macOS and Linux.** The first start creates an administrator account with a random password written to the server log."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://edrin09.github.io/boki/)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/edrin09/boki)"
          },
          {
            "Item": "Installation guide",
            "Link": "[GitHub Releases](https://github.com/edrin09/boki/releases/latest)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md)"
          }
        ],
        "note": "The README says to choose “run anyway” if SmartScreen blocks the installer. The Docker package is described as still in development."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Back up the key file:** the database is tied to a file called vault.key. Without it the data cannot be opened, according to the project.",
          "**Plugins come from the maker’s market:** AI, voice, text recognition and more are added from a remote plugin market. We did not find their source in the main repository.",
          "**Extra downloads:** local text and speech recognition need model files fetched before first use.",
          "**Young project:** the repository dates from October 2026. Keep your own backups and check figures against your source documents.",
          "**Not advice:** the terms say the reports are not accounting, tax or legal advice. You or your accountant remain responsible."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "BOKI"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "BOKI": "1.2.32"
          },
          {
            "Attribute": "Last updated",
            "BOKI": "31 December 2026 (code); release 26 December 2026"
          },
          {
            "Attribute": "Licence",
            "BOKI": "AGPL-3.0 core; official plugins stated as Apache-2.0"
          },
          {
            "Attribute": "Platforms",
            "BOKI": "Windows installer; macOS and Linux from source"
          },
          {
            "Attribute": "AI models",
            "BOKI": "Ollama, llama.cpp, vLLM or a cloud API you configure"
          },
          {
            "Attribute": "Price",
            "BOKI": "Free; commercial licence for closed-source integration"
          },
          {
            "Attribute": "Interface",
            "BOKI": "Desktop app with a web interface"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "What BOKI Does",
        "content": [
          "**You record vouchers and get a balance sheet, income statement, trial balance and ledgers, with 75 preset accounts.** Period closing locks closed months against changes.",
          "The assistant can also prepare payroll, loan and expense requests, and read invoice files with local text recognition. Each action waits for your confirmation.",
          "Bank statements can be imported with duplicate removal and matching rules."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Data and Limits",
        "content": [
          "**The ledger is stored on your own machine, and the project says there is no telemetry.** PromptQuorum did not inspect the network traffic."
        ],
        "items": [
          "A cloud model receives your requests only if you enter a cloud API yourself.",
          "The privacy policy names an optional update check and plugin market lookups as further connections.",
          "The publisher is a sole proprietorship in Xi’an, China, and the terms are governed by Chinese law."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BOKI vs. Alternatives",
        "content": [
          "These tools also bring AI to accounts."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "BOKI",
            "Pick it when": "You want double-entry books with Chinese accounts and approval of AI drafts",
            "Price": "Free"
          },
          {
            "Tool": "[OfinTech Desk](/power-local-llm/ofintech-desk-review)",
            "Pick it when": "You want answers from an existing ledger with sources",
            "Price": "Free to self-host; paid hosting"
          },
          {
            "Tool": "[Open Accountant](/power-local-llm/open-accountant-review)",
            "Pick it when": "You want a terminal tool for personal or small business spending",
            "Price": "Free; paid Pro tier"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What does BOKI cost?",
            "a": "The core and official plugins are free to use. Closed-source commercial integration needs a separate licence, and sponsorship is optional."
          },
          {
            "q": "Can other AI clients change my books?",
            "a": "The MCP server offers query tools only, according to the README, so connected clients can read and not write."
          },
          {
            "q": "Can it run without internet?",
            "a": "The project says recording, local recognition and a local model work offline once the model files are downloaded."
          },
          {
            "q": "Are there known gaps?",
            "a": "The website lists multi-factor sign-in, column-level encryption and a master password unlock as not yet available."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "BOKI suits people who keep Chinese-style books and want AI help while keeping the final say and the data.",
          "Weigh its young age, the plugin market and the key-file backup before you move real accounts into it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[BOKI](https://edrin09.github.io/boki/) — website and stated limits",
          "[README](https://github.com/edrin09/boki) — features and installation",
          "[Release v1.2.32](https://github.com/edrin09/boki/releases/tag/v1.2.32) — installer",
          "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md) — data flow",
          "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md) — licence, liability and publisher"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OfinTech Desk Review](/power-local-llm/ofintech-desk-review) — finance answers with sources",
          "[Open Accountant Review](/power-local-llm/open-accountant-review) — terminal bookkeeping with local models",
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
    "heroImage": "/images/boki-review-hero-de.webp",
    "title": "BOKI im Test: lokale Buchhaltung mit KI-Entwürfen zur Freigabe",
    "seoTitle": "BOKI im Test: lokale Buchhaltung mit KI-Entwürfen",
    "intro": "BOKI ist ein quelloffenes Programm für doppelte Buchführung, das auf dem eigenen Rechner läuft und auf die chinesische Rechnungslegung zugeschnitten ist. Ein KI-Assistent entwirft Buchungen, die ein Mensch vor der Verbuchung prüft. Installation, Plugins, Datenschutz, Preis und Grenzen im Überblick.",
    "metaDescription": "BOKI ist eine AGPL-3.0-Buchhaltung mit verschlüsselter lokaler Datenbank, KI nur für Entwürfe, lesendem MCP-Server und Installer für Windows.",
    "twitterDescription": "BOKI im Test: quelloffene lokale Buchhaltung, bei der die KI entwirft und ein Mensch freigibt. Ohne Praxistest.",
    "audience": "Für kleine Betriebe und Buchhalter mit chinesischem Kontenrahmen, die das Hauptbuch auf eigenen Rechnern oder im lokalen Netz halten wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "boki test",
    "targetKeywords": [
      "boki test",
      "boki",
      "lokale buchhaltungssoftware",
      "ki buchhaltung offline",
      "open source buchführung"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BOKI ist ein Buchhaltungsprogramm, das das Hauptbuch auf Ihrem Rechner hält und die KI Buchungen als Entwurf vorbereiten lässt.** Der Kern ist unter AGPL-3.0 quelloffen. Dieser Test beruht auf Repository, Website und Richtlinien; wir haben das Programm nicht erprobt.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann die KI in BOKI selbstständig buchen?",
        "answer": "Laut README nicht. KI-Aktionen erzeugen nur Entwürfe, Aufgaben oder Archiveinträge, und Sie prüfen einen Beleg, bevor er gebucht wird.",
        "bullets": [
          "Kostenloser Kern; für Integration ohne Quelloffenlegung gibt es eine kommerzielle Lizenz.",
          "Installationsdatei für Windows; macOS und Linux laufen aus dem Quellcode.",
          "Lokale Datenbank, laut Projekt standardmäßig verschlüsselt."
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
            "text": "BOKI ist eine quelloffene lokale Buchhaltung, in der die KI Buchungen entwirft und ein Mensch sie freigibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie sagen dem Assistenten, was passiert ist, prüfen den Entwurf und entscheiden, ob er in die Bücher kommt."
          }
        ],
        "items": [
          "Doppelte Buchführung mit Abschlüssen, Periodenabschluss und mehreren Firmen.",
          "Die KI nutzt einen lokalen Modellserver oder, wenn Sie es einrichten, ein Cloud-Modell.",
          "Ein lesender MCP-Server erlaubt anderen KI-Clients, Belege und Salden abzufragen.",
          "Version 1.2.32 erschien am 26. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "BOKI herunterladen",
        "content": [
          "**Laden Sie die Windows-Installationsdatei aus den GitHub-Releases oder starten Sie das Projekt unter macOS und Linux aus dem Quellcode.** Beim ersten Start entsteht ein Administratorkonto mit Zufallspasswort im Serverprotokoll."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[Website](https://edrin09.github.io/boki/)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[Quellcode](https://github.com/edrin09/boki)"
          },
          {
            "Eintrag": "Installationsanleitung",
            "Link": "[GitHub Releases](https://github.com/edrin09/boki/releases/latest)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md)"
          },
          {
            "Eintrag": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://github.com/edrin09/boki/blob/main/.github/TERMS.md)"
          }
        ],
        "note": "Laut README wählt man „Trotzdem ausführen“, falls SmartScreen die Installation blockiert. Das Docker-Paket ist nach Angaben des Projekts noch in Arbeit."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Schlüsseldatei mitsichern:** Die Datenbank hängt an der Datei vault.key. Ohne sie lassen sich die Daten laut Projekt nicht öffnen.",
          "**Plugins aus dem Markt des Anbieters:** KI, Sprache, Texterkennung und mehr kommen aus einem externen Plugin-Markt. Ihren Quellcode haben wir im Haupt-Repository nicht gefunden.",
          "**Zusätzliche Downloads:** Lokale Text- und Spracherkennung brauchen Modelldateien, die vor der ersten Nutzung geladen werden.",
          "**Junges Projekt:** Das Repository stammt vom Oktober 2026. Sichern Sie selbst und gleichen Sie Zahlen mit den Belegen ab.",
          "**Keine Beratung:** Laut Nutzungsbedingungen sind die Berichte keine Buchhaltungs-, Steuer- oder Rechtsberatung. Verantwortlich bleiben Sie oder Ihre Buchhaltung."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "BOKI"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "BOKI": "1.2.32"
          },
          {
            "Merkmal": "Letzte Aktualisierung",
            "BOKI": "31. Dezember 2026 (Code); Release 26. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "BOKI": "Kern AGPL-3.0; offizielle Plugins laut Projekt Apache-2.0"
          },
          {
            "Merkmal": "Plattformen",
            "BOKI": "Windows-Installer; macOS und Linux aus dem Quellcode"
          },
          {
            "Merkmal": "KI-Modelle",
            "BOKI": "Ollama, llama.cpp, vLLM oder eine selbst eingetragene Cloud-API"
          },
          {
            "Merkmal": "Preis",
            "BOKI": "Kostenlos; kommerzielle Lizenz für geschlossene Integration"
          },
          {
            "Merkmal": "Oberfläche",
            "BOKI": "Desktop-App mit Weboberfläche"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Was BOKI kann",
        "content": [
          "**Sie erfassen Belege und erhalten Bilanz, Gewinn- und Verlustrechnung, Summen- und Saldenliste sowie Kontoblätter mit 75 vorbelegten Konten.** Der Periodenabschluss sperrt abgeschlossene Monate.",
          "Der Assistent bereitet auch Gehaltsläufe, Darlehens- und Spesenanträge vor und liest Rechnungsdateien mit lokaler Texterkennung. Jede Aktion wartet auf Ihre Bestätigung.",
          "Kontoauszüge lassen sich mit Dublettenprüfung und Zuordnungsregeln importieren."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Daten und Grenzen",
        "content": [
          "**Das Hauptbuch liegt auf Ihrem Rechner, und laut Projekt gibt es keine Telemetrie.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Ein Cloud-Modell erhält Ihre Anfragen nur, wenn Sie selbst eine Cloud-API eintragen.",
          "Die Datenschutzerklärung nennt als weitere Verbindungen eine optionale Update-Prüfung und Abfragen beim Plugin-Markt.",
          "Herausgeber ist ein Einzelunternehmen in Xi’an, China; die Bedingungen unterliegen chinesischem Recht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BOKI und Alternativen",
        "content": [
          "Auch diese Werkzeuge bringen KI in die Konten."
        ],
        "columns": [
          "Werkzeug",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "BOKI",
            "Passt, wenn": "Sie doppelte Buchführung mit chinesischen Konten und Freigabe von KI-Entwürfen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[OfinTech Desk](/de/power-local-llm/ofintech-desk-review)",
            "Passt, wenn": "Sie Antworten aus einem vorhandenen Hauptbuch mit Quellen wollen",
            "Preis": "Selbst betrieben kostenlos; Hosting kostenpflichtig"
          },
          {
            "Werkzeug": "[Open Accountant](/de/power-local-llm/open-accountant-review)",
            "Passt, wenn": "Sie ein Terminal-Werkzeug für private oder kleingewerbliche Ausgaben wollen",
            "Preis": "Kostenlos; Pro-Tarif kostenpflichtig"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Was kostet BOKI?",
            "a": "Kern und offizielle Plugins sind kostenlos nutzbar. Für kommerzielle Integration ohne Quelloffenlegung braucht man eine eigene Lizenz; Sponsoring ist freiwillig."
          },
          {
            "q": "Können andere KI-Clients meine Bücher ändern?",
            "a": "Der MCP-Server bietet laut README nur Abfragewerkzeuge; verbundene Clients können lesen, aber nicht schreiben."
          },
          {
            "q": "Läuft es ohne Internet?",
            "a": "Laut Projekt funktionieren Buchen, lokale Erkennung und ein lokales Modell offline, sobald die Modelldateien geladen sind."
          },
          {
            "q": "Gibt es bekannte Lücken?",
            "a": "Die Website führt Mehr-Faktor-Anmeldung, Spaltenverschlüsselung und Entsperren per Hauptpasswort als noch nicht verfügbar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "BOKI passt zu Menschen, die nach chinesischem Muster buchen und KI-Hilfe wollen, ohne die Entscheidung und die Daten abzugeben.",
          "Bedenken Sie das geringe Alter, den Plugin-Markt und die Sicherung der Schlüsseldatei, bevor Sie echte Konten übertragen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[BOKI](https://edrin09.github.io/boki/) — Website und genannte Grenzen",
          "[README](https://github.com/edrin09/boki) — Funktionen und Installation",
          "[Release v1.2.32](https://github.com/edrin09/boki/releases/tag/v1.2.32) — Installationsdatei",
          "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md) — Datenflüsse",
          "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md) — Lizenz, Haftung und Herausgeber"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OfinTech Desk Review](/de/power-local-llm/ofintech-desk-review) — Finanzantworten mit Quellen",
          "[Open Accountant Review](/de/power-local-llm/open-accountant-review) — Buchhaltung im Terminal mit lokalen Modellen",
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
    "heroImage": "/images/boki-review-hero-es.webp",
    "title": "BOKI: contabilidad local donde la IA prepara borradores que tú apruebas",
    "seoTitle": "Reseña de BOKI: contabilidad local con borradores de IA",
    "intro": "BOKI es un programa de contabilidad por partida doble de código abierto que instalas en tu equipo y que está pensado para la práctica contable china. Un asistente de IA redacta asientos y una persona los revisa antes de que cuenten. Vemos instalación, complementos, datos, precio y límites.",
    "metaDescription": "BOKI es un programa contable AGPL-3.0 con base local cifrada, IA que solo crea borradores, servidor MCP de solo lectura e instalador para Windows.",
    "twitterDescription": "Reseña de BOKI: contabilidad local de código abierto donde la IA redacta y una persona aprueba. Sin pruebas prácticas.",
    "audience": "Pequeñas empresas y contables que trabajan con cuentas chinas y quieren el libro mayor en su equipo o red local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "boki reseña",
    "targetKeywords": [
      "boki reseña",
      "boki",
      "software de contabilidad local",
      "contabilidad con ia sin conexión",
      "contabilidad de código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BOKI es un programa de contabilidad que guarda el libro mayor en tu equipo y deja que la IA prepare asientos como borradores.** Su núcleo es de código abierto bajo AGPL-3.0. La reseña se basa en el repositorio, la web y las políticas; no hemos probado el programa.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede la IA de BOKI contabilizar por sí sola?",
        "answer": "No, según el README. Las acciones de IA solo crean borradores, tareas o entradas de archivo, y tú revisas el comprobante antes de contabilizarlo.",
        "bullets": [
          "Núcleo gratuito, con licencia comercial para integraciones de código cerrado.",
          "Instalador para Windows; en macOS y Linux se ejecuta desde el código.",
          "Base de datos local que el proyecto declara cifrada por defecto."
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
            "text": "BOKI es un programa de contabilidad local y de código abierto en el que la IA redacta asientos y una persona los aprueba."
          },
          {
            "type": "plain-terms",
            "text": "Le cuentas al asistente lo que ha pasado, revisas el asiento preparado y decides si entra en los libros."
          }
        ],
        "items": [
          "Partida doble con estados financieros, cierre de periodos y varias empresas.",
          "La IA usa un servidor de modelos local o, si lo configuras, un modelo en la nube.",
          "Un servidor MCP de solo lectura permite a otros clientes de IA consultar comprobantes y saldos.",
          "La versión 1.2.32 salió el 26 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar BOKI",
        "content": [
          "**Descarga el instalador de Windows desde GitHub Releases o ejecuta el proyecto desde el código en macOS y Linux.** El primer arranque crea una cuenta de administrador con una contraseña aleatoria en el registro del servidor."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://edrin09.github.io/boki/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/edrin09/boki)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[GitHub Releases](https://github.com/edrin09/boki/releases/latest)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md)"
          },
          {
            "Elemento": "Condiciones",
            "Enlace": "[Condiciones](https://github.com/edrin09/boki/blob/main/.github/TERMS.md)"
          }
        ],
        "note": "El README indica elegir «ejecutar de todos modos» si SmartScreen bloquea el instalador. El paquete Docker figura como aún en desarrollo."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Copia el archivo de clave:** la base depende del archivo vault.key. Según el proyecto, sin él los datos no se pueden abrir.",
          "**Los complementos vienen del mercado del autor:** IA, voz, reconocimiento de texto y otros se añaden desde un mercado remoto. No encontramos su código en el repositorio principal.",
          "**Descargas adicionales:** el reconocimiento local de texto y voz necesita archivos de modelo antes del primer uso.",
          "**Proyecto joven:** el repositorio es de octubre de 2026. Haz tus copias y contrasta las cifras con los documentos.",
          "**No es asesoramiento:** las condiciones dicen que los informes no son asesoramiento contable, fiscal ni legal. La responsabilidad es tuya o de tu contable."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "BOKI"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "BOKI": "1.2.32"
          },
          {
            "Característica": "Última actualización",
            "BOKI": "31 de diciembre de 2026 (código); versión del 26 de diciembre de 2026"
          },
          {
            "Característica": "Licencia",
            "BOKI": "Núcleo AGPL-3.0; complementos oficiales declarados Apache-2.0"
          },
          {
            "Característica": "Plataformas",
            "BOKI": "Instalador Windows; macOS y Linux desde el código"
          },
          {
            "Característica": "Modelos de IA",
            "BOKI": "Ollama, llama.cpp, vLLM o una API en la nube que configures"
          },
          {
            "Característica": "Precio",
            "BOKI": "Gratis; licencia comercial para integración cerrada"
          },
          {
            "Característica": "Interfaz",
            "BOKI": "App de escritorio con interfaz web"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Qué hace BOKI",
        "content": [
          "**Registras comprobantes y obtienes balance, cuenta de resultados, balance de comprobación y mayores, con 75 cuentas predefinidas.** El cierre bloquea los meses cerrados.",
          "El asistente también prepara nóminas y solicitudes de préstamo o gastos, y lee facturas con reconocimiento de texto local. Cada acción espera tu confirmación.",
          "Los extractos bancarios se importan con eliminación de duplicados y reglas de asignación."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Datos y límites",
        "content": [
          "**El libro mayor se guarda en tu equipo y el proyecto afirma que no hay telemetría.** PromptQuorum no analizó el tráfico de red."
        ],
        "items": [
          "Un modelo en la nube recibe tus peticiones solo si introduces tú una API en la nube.",
          "La política de privacidad cita además una comprobación opcional de actualizaciones y consultas al mercado de complementos.",
          "El editor es una empresa individual de Xi’an, China, y las condiciones se rigen por la ley china."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BOKI y alternativas",
        "content": [
          "Estas herramientas también llevan la IA a las cuentas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "BOKI",
            "Elígela si": "Quieres partida doble con cuentas chinas y aprobar borradores de IA",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[OfinTech Desk](/es/power-local-llm/ofintech-desk-review)",
            "Elígela si": "Quieres respuestas de un libro mayor existente con fuentes",
            "Precio": "Gratis en tu servidor; alojado de pago"
          },
          {
            "Herramienta": "[Open Accountant](/es/power-local-llm/open-accountant-review)",
            "Elígela si": "Quieres una herramienta de terminal para gastos personales o de un negocio pequeño",
            "Precio": "Gratis; plan Pro de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cuánto cuesta BOKI?",
            "a": "El núcleo y los complementos oficiales se usan gratis. La integración comercial de código cerrado requiere licencia aparte y el patrocinio es voluntario."
          },
          {
            "q": "¿Pueden otros clientes de IA cambiar mis libros?",
            "a": "Según el README, el servidor MCP solo ofrece consultas: los clientes conectados leen, pero no escriben."
          },
          {
            "q": "¿Funciona sin internet?",
            "a": "El proyecto dice que el registro, el reconocimiento local y un modelo local funcionan sin conexión una vez descargados los modelos."
          },
          {
            "q": "¿Hay carencias conocidas?",
            "a": "La web indica que aún faltan el acceso multifactor, el cifrado por columnas y el desbloqueo con contraseña maestra."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "BOKI encaja con quien lleva libros al estilo chino y quiere ayuda de la IA sin ceder la decisión ni los datos.",
          "Valora su juventud, el mercado de complementos y la copia del archivo de clave antes de pasar cuentas reales."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[BOKI](https://edrin09.github.io/boki/) — web y límites declarados",
          "[README](https://github.com/edrin09/boki) — funciones e instalación",
          "[Release v1.2.32](https://github.com/edrin09/boki/releases/tag/v1.2.32) — instalador",
          "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md) — flujos de datos",
          "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md) — licencia, responsabilidad y editor"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[OfinTech Desk Review](/es/power-local-llm/ofintech-desk-review) — respuestas financieras con fuentes",
          "[Open Accountant Review](/es/power-local-llm/open-accountant-review) — contabilidad en terminal con modelos locales",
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
    "heroImage": "/images/boki-review-hero-fr.webp",
    "title": "BOKI : comptabilité locale où l’IA prépare des brouillons à valider",
    "seoTitle": "Avis BOKI : comptabilité locale avec brouillons par IA",
    "intro": "BOKI est un logiciel open source de comptabilité en partie double installé sur votre ordinateur et conçu pour la pratique comptable chinoise. Un assistant IA rédige des écritures qu’une personne vérifie avant qu’elles comptent. Installation, extensions, données, prix et limites sont passés en revue.",
    "metaDescription": "BOKI est un logiciel comptable AGPL-3.0 avec base locale chiffrée, IA limitée aux brouillons, serveur MCP en lecture seule et installateur Windows.",
    "twitterDescription": "Avis BOKI : comptabilité locale open source où l’IA rédige et une personne valide. Sans test pratique.",
    "audience": "Aux petites entreprises et comptables travaillant avec un plan chinois et voulant le grand livre sur leur machine ou réseau local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "boki avis",
    "targetKeywords": [
      "boki avis",
      "boki",
      "logiciel de comptabilité local",
      "comptabilité ia hors ligne",
      "comptabilité open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BOKI est un logiciel de comptabilité qui garde le grand livre sur votre ordinateur et laisse l’IA préparer des écritures en brouillon.** Son cœur est open source sous AGPL-3.0. Cet avis repose sur le dépôt, le site et les politiques ; nous n’avons pas testé le logiciel.",
    "quickAnswerTop": {
      "fr": {
        "question": "L’IA de BOKI peut-elle comptabiliser seule ?",
        "answer": "Non, selon le README. Les actions de l’IA créent seulement des brouillons, des tâches ou des archives, et vous vérifiez la pièce avant sa comptabilisation.",
        "bullets": [
          "Cœur gratuit, avec licence commerciale pour une intégration à code fermé.",
          "Installateur Windows ; macOS et Linux s’exécutent depuis le code source.",
          "Base locale que le projet dit chiffrée par défaut."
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
            "text": "BOKI est un logiciel de comptabilité local et open source où l’IA rédige les écritures et une personne les valide."
          },
          {
            "type": "plain-terms",
            "text": "Vous dites à l’assistant ce qui s’est passé, vérifiez l’écriture préparée et décidez si elle entre dans les livres."
          }
        ],
        "items": [
          "Partie double avec états financiers, clôture de périodes et plusieurs sociétés.",
          "L’IA utilise un serveur de modèles local ou, si vous le réglez, un modèle cloud.",
          "Un serveur MCP en lecture seule permet à d’autres clients IA de consulter pièces et soldes.",
          "La version 1.2.32 est parue le 26 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger BOKI",
        "content": [
          "**Téléchargez l’installateur Windows depuis GitHub Releases ou lancez le projet depuis le code sous macOS et Linux.** Le premier démarrage crée un compte administrateur avec un mot de passe aléatoire inscrit dans le journal du serveur."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://edrin09.github.io/boki/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/edrin09/boki)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[GitHub Releases](https://github.com/edrin09/boki/releases/latest)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions](https://github.com/edrin09/boki/blob/main/.github/TERMS.md)"
          }
        ],
        "note": "Le README conseille « exécuter quand même » si SmartScreen bloque l’installateur. Le paquet Docker est décrit comme encore en développement."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Sauvegardez le fichier de clé :** la base dépend du fichier vault.key. Sans lui, les données ne s’ouvrent pas, selon le projet.",
          "**Les extensions viennent de la place de l’éditeur :** IA, voix, reconnaissance de texte et autres s’ajoutent depuis une place distante. Nous n’avons pas trouvé leur code dans le dépôt principal.",
          "**Téléchargements en plus :** la reconnaissance locale de texte et de voix demande des fichiers de modèles avant le premier usage.",
          "**Projet jeune :** le dépôt date d’octobre 2026. Faites vos sauvegardes et rapprochez les chiffres des pièces.",
          "**Pas un conseil :** les conditions précisent que les états ne sont pas un conseil comptable, fiscal ou juridique. La responsabilité reste la vôtre ou celle de votre comptable."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "BOKI"
        ],
        "rows": [
          {
            "Critère": "Version",
            "BOKI": "1.2.32"
          },
          {
            "Critère": "Dernière mise à jour",
            "BOKI": "31 décembre 2026 (code) ; version du 26 décembre 2026"
          },
          {
            "Critère": "Licence",
            "BOKI": "Cœur AGPL-3.0 ; extensions officielles annoncées Apache-2.0"
          },
          {
            "Critère": "Plateformes",
            "BOKI": "Installateur Windows ; macOS et Linux depuis le code"
          },
          {
            "Critère": "Modèles d’IA",
            "BOKI": "Ollama, llama.cpp, vLLM ou une API cloud réglée par vous"
          },
          {
            "Critère": "Prix",
            "BOKI": "Gratuit ; licence commerciale pour intégration fermée"
          },
          {
            "Critère": "Interface",
            "BOKI": "Application de bureau avec interface web"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Ce que fait BOKI",
        "content": [
          "**Vous saisissez des pièces et obtenez bilan, compte de résultat, balance et grands livres, avec 75 comptes prédéfinis.** La clôture verrouille les mois fermés.",
          "L’assistant prépare aussi la paie, les demandes de prêt ou de frais, et lit les factures par reconnaissance locale. Chaque action attend votre confirmation.",
          "Les relevés bancaires s’importent avec dédoublonnage et règles d’affectation."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Données et limites",
        "content": [
          "**Le grand livre reste sur votre machine et le projet affirme n’avoir aucune télémétrie.** PromptQuorum n’a pas analysé le trafic réseau."
        ],
        "items": [
          "Un modèle cloud ne reçoit vos demandes que si vous saisissez vous-même une API cloud.",
          "La politique de confidentialité cite aussi une vérification facultative des mises à jour et des requêtes vers la place d’extensions.",
          "L’éditeur est une entreprise individuelle de Xi’an, en Chine, et les conditions relèvent du droit chinois."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BOKI et ses alternatives",
        "content": [
          "Ces outils apportent aussi l’IA aux comptes."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "BOKI",
            "À choisir si": "Vous voulez la partie double avec un plan chinois et valider les brouillons de l’IA",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[OfinTech Desk](/fr/power-local-llm/ofintech-desk-review)",
            "À choisir si": "Vous voulez des réponses sourcées d’un grand livre existant",
            "Prix": "Gratuit chez vous ; hébergement payant"
          },
          {
            "Outil": "[Open Accountant](/fr/power-local-llm/open-accountant-review)",
            "À choisir si": "Vous voulez un outil en terminal pour des dépenses personnelles ou de petite activité",
            "Prix": "Gratuit ; offre Pro payante"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Combien coûte BOKI ?",
            "a": "Le cœur et les extensions officielles sont gratuits. Une intégration commerciale à code fermé demande une licence séparée ; le parrainage est facultatif."
          },
          {
            "q": "D’autres clients IA peuvent-ils modifier mes comptes ?",
            "a": "Selon le README, le serveur MCP n’offre que des requêtes : les clients connectés lisent sans écrire."
          },
          {
            "q": "Fonctionne-t-il sans internet ?",
            "a": "Le projet indique que la saisie, la reconnaissance locale et un modèle local marchent hors ligne une fois les modèles téléchargés."
          },
          {
            "q": "Y a-t-il des manques connus ?",
            "a": "Le site cite comme pas encore disponibles la connexion multifacteur, le chiffrement par colonne et le déverrouillage par mot de passe maître."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "BOKI convient à qui tient des comptes à la chinoise et veut l’aide de l’IA sans céder la décision ni les données.",
          "Tenez compte de sa jeunesse, de la place d’extensions et de la sauvegarde du fichier de clé avant d’y mettre de vrais comptes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[BOKI](https://edrin09.github.io/boki/) — site et limites annoncées",
          "[README](https://github.com/edrin09/boki) — fonctions et installation",
          "[Release v1.2.32](https://github.com/edrin09/boki/releases/tag/v1.2.32) — installateur",
          "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md) — flux de données",
          "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md) — licence, responsabilité et éditeur"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[OfinTech Desk Review](/fr/power-local-llm/ofintech-desk-review) — réponses financières sourcées",
          "[Open Accountant Review](/fr/power-local-llm/open-accountant-review) — comptabilité en terminal avec modèles locaux",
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
    "heroImage": "/images/boki-review-hero-ja.webp",
    "title": "BOKIレビュー：AIは下書きだけ作るローカル会計ソフト",
    "seoTitle": "BOKIレビュー：AIが下書きするローカル会計ソフト",
    "intro": "BOKIは、自分のPCに入れて使うオープンソースの複式簿記ソフトで、中国の会計実務向けに作られています。AIアシスタントが仕訳を下書きし、人が確認してから帳簿に反映します。導入、プラグイン、データ保護、価格、制限を紹介します。",
    "metaDescription": "BOKIはAGPL-3.0の会計ソフトです。暗号化されたローカルDB、下書きだけを作るAI、読み取り専用MCPサーバー、Windows版インストーラーを備えます。",
    "twitterDescription": "BOKIレビュー：AIが下書きし人が承認する、オープンソースのローカル会計ソフト。実機テストはしていません。",
    "audience": "中国式の勘定科目で記帳し、帳簿を自分のPCや社内ネットワークに置きたい小規模事業者と経理担当者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "boki レビュー",
    "targetKeywords": [
      "boki レビュー",
      "boki",
      "ローカル 会計ソフト",
      "ai 記帳 オフライン",
      "オープンソース 会計"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BOKIは、総勘定元帳を自分のPCに保存し、AIが仕訳を下書きとして準備する会計ソフトです。** 本体はAGPL-3.0のオープンソースです。本レビューはリポジトリ、公式サイト、各ポリシーに基づくもので、ソフトは試していません。",
    "quickAnswerTop": {
      "ja": {
        "question": "BOKIのAIは自動で記帳しますか？",
        "answer": "READMEによると、自動では記帳しません。AIの操作で作れるのは下書き、やることリスト、保管記録のみで、伝票は人が確認してから記帳します。",
        "bullets": [
          "本体は無料で、ソース非公開の組み込みには商用ライセンスがあります。",
          "Windows版インストーラーがあり、macOSとLinuxはソースから実行します。",
          "ローカルのデータベースは初期設定で暗号化されると説明されています。"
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
            "text": "BOKIは、AIが仕訳を下書きし人が承認する、オープンソースのローカル会計ソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "起きた取引をアシスタントに伝え、用意された仕訳を確認して、帳簿に入れるかを決めます。"
          }
        ],
        "items": [
          "複式簿記、財務諸表、月次締め、複数会社に対応します。",
          "AIはローカルのモデルサーバー、または設定した場合はクラウドモデルを使います。",
          "読み取り専用MCPサーバーで、他のAIクライアントが伝票や残高を照会できます。",
          "バージョン1.2.32は2026年12月26日に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "BOKIの入手",
        "content": [
          "**GitHub ReleasesからWindows版インストーラーを入手するか、macOSとLinuxではソースから実行します。** 初回起動時に管理者アカウントが作られ、ランダムなパスワードがサーバーログに出力されます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://edrin09.github.io/boki/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/edrin09/boki)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[GitHub Releases](https://github.com/edrin09/boki/releases/latest)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://github.com/edrin09/boki/blob/main/.github/TERMS.md)"
          }
        ],
        "note": "READMEは、SmartScreenに止められた場合は「実行」を選ぶよう案内しています。Dockerパッケージは開発中とされています。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "導入前に確認",
        "items": [
          "**キーファイルも保管を：** データベースはvault.keyというファイルに結び付いています。これがないとデータを開けないとされています。",
          "**プラグインは開発元のマーケットから：** AI、音声、文字認識などは外部のプラグインマーケットから追加します。本体リポジトリではそのソースを確認できませんでした。",
          "**追加ダウンロード：** ローカルの文字認識と音声認識には、初回使用前にモデルファイルが必要です。",
          "**新しいプロジェクトです：** リポジトリは2026年10月開設です。自分でバックアップを取り、数字は証憑と照合してください。",
          "**助言ではありません：** 利用規約は、帳票は会計・税務・法律の助言ではないとしています。責任は利用者または担当の会計士にあります。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "BOKI"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "BOKI": "1.2.32"
          },
          {
            "項目": "最終更新",
            "BOKI": "2026年12月31日（コード）、リリースは2026年12月26日"
          },
          {
            "項目": "ライセンス",
            "BOKI": "本体はAGPL-3.0、公式プラグインはApache-2.0と説明"
          },
          {
            "項目": "対応環境",
            "BOKI": "Windows版インストーラー、macOSとLinuxはソースから"
          },
          {
            "項目": "AIモデル",
            "BOKI": "Ollama、llama.cpp、vLLM、または設定したクラウドAPI"
          },
          {
            "項目": "価格",
            "BOKI": "無料。ソース非公開の組み込みは商用ライセンス"
          },
          {
            "項目": "操作画面",
            "BOKI": "ウェブ画面を持つデスクトップアプリ"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "BOKIでできること",
        "content": [
          "**伝票を入力すると、貸借対照表、損益計算書、試算表、元帳を作成でき、75の勘定科目が用意されています。** 締めた月は変更できなくなります。",
          "アシスタントは給与、借入や経費の申請も準備し、ローカルの文字認識で請求書ファイルを読み取ります。どの操作も確認を待ちます。",
          "銀行明細は重複を除き、照合ルールを使って取り込めます。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "データと制限",
        "content": [
          "**総勘定元帳は自分のPCに保存され、テレメトリーはないと説明されています。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "クラウドモデルに依頼が送られるのは、自分でクラウドAPIを設定した場合だけです。",
          "プライバシーポリシーは、ほかの通信として任意の更新確認とプラグインマーケットへの照会を挙げています。",
          "開発元は中国・西安の個人事業で、利用規約の準拠法は中国法です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BOKIと代替ツール",
        "content": [
          "次のツールも会計にAIを取り入れています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "BOKI",
            "向いている場合": "中国式の科目で複式簿記を行い、AIの下書きを承認したい",
            "価格": "無料"
          },
          {
            "ツール": "[OfinTech Desk](/ja/power-local-llm/ofintech-desk-review)",
            "向いている場合": "既存の元帳から根拠付きの回答を得たい",
            "価格": "自己運用は無料、ホスト版は有料"
          },
          {
            "ツール": "[Open Accountant](/ja/power-local-llm/open-accountant-review)",
            "向いている場合": "個人や小さな事業の支出をターミナルで扱いたい",
            "価格": "無料、Proプランは有料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "BOKIの料金は？",
            "a": "本体と公式プラグインは無料で使えます。ソース非公開の商用組み込みには別のライセンスが必要で、スポンサー支援は任意です。"
          },
          {
            "q": "他のAIクライアントは帳簿を変更できますか？",
            "a": "READMEによるとMCPサーバーは照会ツールのみで、接続したクライアントは読み取りだけが可能です。"
          },
          {
            "q": "インターネットなしで使えますか？",
            "a": "モデルファイルを取得した後は、記帳、ローカル認識、ローカルモデルがオフラインで動くと説明されています。"
          },
          {
            "q": "分かっている未対応はありますか？",
            "a": "公式サイトは、多要素認証、列単位の暗号化、マスターパスワードでの解除を未提供としています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "BOKIは、中国式の帳簿をつけ、判断とデータを手元に残したままAIの手助けを受けたい人に向いています。",
          "本番の帳簿を移す前に、歴史の浅さ、プラグインマーケット、キーファイルの保管を考慮してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[BOKI](https://edrin09.github.io/boki/) — 公式サイトと明記された制限",
          "[README](https://github.com/edrin09/boki) — 機能と導入",
          "[Release v1.2.32](https://github.com/edrin09/boki/releases/tag/v1.2.32) — インストーラー",
          "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md) — データの流れ",
          "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md) — ライセンス、責任、開発元"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OfinTech Desk Review](/ja/power-local-llm/ofintech-desk-review) — 根拠を示す財務AI",
          "[Open Accountant Review](/ja/power-local-llm/open-accountant-review) — ローカルモデルで使うターミナル会計",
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
    "heroImage": "/images/boki-review-hero-pt.webp",
    "title": "BOKI: contabilidade local em que a IA cria rascunhos para aprovar",
    "seoTitle": "Análise do BOKI: contabilidade local com rascunhos de IA",
    "intro": "O BOKI é um programa de código aberto de partidas dobradas instalado no seu computador e pensado para a prática contábil chinesa. Um assistente de IA rascunha lançamentos e uma pessoa confere antes de valerem. Veja instalação, plugins, dados, preço e limites.",
    "metaDescription": "BOKI é um programa contábil AGPL-3.0 com banco local criptografado, IA que só cria rascunhos, servidor MCP somente leitura e instalador Windows.",
    "twitterDescription": "Análise do BOKI: contabilidade local de código aberto em que a IA rascunha e uma pessoa aprova. Sem teste prático.",
    "audience": "Pequenas empresas e contadores que usam plano de contas chinês e querem o razão no próprio computador ou rede local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "boki análise",
    "targetKeywords": [
      "boki análise",
      "boki",
      "software de contabilidade local",
      "contabilidade com ia offline",
      "contabilidade open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O BOKI é um programa de contabilidade que guarda o razão no seu computador e deixa a IA preparar lançamentos como rascunho.** O núcleo é de código aberto sob AGPL-3.0. Esta análise se baseia no repositório, no site e nas políticas; não testamos o programa.",
    "quickAnswerTop": {
      "pt": {
        "question": "A IA do BOKI lança sozinha?",
        "answer": "Não, segundo o README. As ações de IA só criam rascunhos, pendências ou registros de arquivo, e você confere o comprovante antes do lançamento.",
        "bullets": [
          "Núcleo gratuito, com licença comercial para integração de código fechado.",
          "Instalador para Windows; no macOS e no Linux roda a partir do código.",
          "Banco de dados local que o projeto diz ser criptografado por padrão."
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
            "text": "BOKI é um programa de contabilidade local e de código aberto em que a IA rascunha lançamentos e uma pessoa aprova."
          },
          {
            "type": "plain-terms",
            "text": "Você conta ao assistente o que aconteceu, confere o lançamento preparado e decide se ele entra nos livros."
          }
        ],
        "items": [
          "Partidas dobradas com demonstrações, fechamento de períodos e várias empresas.",
          "A IA usa um servidor de modelos local ou, se você configurar, um modelo na nuvem.",
          "Um servidor MCP somente leitura permite que outros clientes de IA consultem comprovantes e saldos.",
          "A versão 1.2.32 saiu em 26 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o BOKI",
        "content": [
          "**Baixe o instalador para Windows no GitHub Releases ou rode o projeto pelo código no macOS e no Linux.** A primeira execução cria uma conta de administrador com senha aleatória registrada no log do servidor."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://edrin09.github.io/boki/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/edrin09/boki)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[GitHub Releases](https://github.com/edrin09/boki/releases/latest)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos](https://github.com/edrin09/boki/blob/main/.github/TERMS.md)"
          }
        ],
        "note": "O README orienta escolher “executar assim mesmo” se o SmartScreen bloquear o instalador. O pacote Docker é descrito como ainda em desenvolvimento."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Faça backup do arquivo de chave:** o banco depende do arquivo vault.key. Sem ele, segundo o projeto, os dados não abrem.",
          "**Plugins vêm do mercado do autor:** IA, voz, reconhecimento de texto e outros são adicionados de um mercado remoto. Não encontramos o código deles no repositório principal.",
          "**Downloads extras:** o reconhecimento local de texto e voz exige arquivos de modelo antes do primeiro uso.",
          "**Projeto novo:** o repositório é de outubro de 2026. Faça seus backups e confira os valores com os documentos.",
          "**Não é consultoria:** os termos dizem que os relatórios não são orientação contábil, fiscal ou jurídica. A responsabilidade é sua ou do seu contador."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Item",
          "BOKI"
        ],
        "rows": [
          {
            "Item": "Versão",
            "BOKI": "1.2.32"
          },
          {
            "Item": "Última atualização",
            "BOKI": "31 de dezembro de 2026 (código); versão de 26 de dezembro de 2026"
          },
          {
            "Item": "Licença",
            "BOKI": "Núcleo AGPL-3.0; plugins oficiais declarados Apache-2.0"
          },
          {
            "Item": "Plataformas",
            "BOKI": "Instalador Windows; macOS e Linux pelo código"
          },
          {
            "Item": "Modelos de IA",
            "BOKI": "Ollama, llama.cpp, vLLM ou uma API em nuvem configurada por você"
          },
          {
            "Item": "Preço",
            "BOKI": "Grátis; licença comercial para integração fechada"
          },
          {
            "Item": "Interface",
            "BOKI": "App de desktop com interface web"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "O que o BOKI faz",
        "content": [
          "**Você registra comprovantes e obtém balanço, demonstração de resultado, balancete e razões, com 75 contas prontas.** O fechamento bloqueia meses encerrados.",
          "O assistente também prepara folha, pedidos de empréstimo ou reembolso e lê notas com reconhecimento de texto local. Cada ação espera sua confirmação.",
          "Extratos bancários são importados com remoção de duplicados e regras de correspondência."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Dados e limites",
        "content": [
          "**O razão fica no seu computador e o projeto afirma não ter telemetria.** A PromptQuorum não analisou o tráfego de rede."
        ],
        "items": [
          "Um modelo na nuvem recebe seus pedidos somente se você mesmo informar uma API em nuvem.",
          "A política de privacidade cita ainda uma verificação opcional de atualizações e consultas ao mercado de plugins.",
          "O responsável é uma empresa individual em Xi’an, China, e os termos seguem a lei chinesa."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BOKI e alternativas",
        "content": [
          "Estas ferramentas também levam a IA às contas."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "BOKI",
            "Escolha se": "Você quer partidas dobradas com contas chinesas e aprovar rascunhos da IA",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[OfinTech Desk](/pt/power-local-llm/ofintech-desk-review)",
            "Escolha se": "Você quer respostas de um razão existente com fontes",
            "Preço": "Grátis no seu servidor; hospedado é pago"
          },
          {
            "Ferramenta": "[Open Accountant](/pt/power-local-llm/open-accountant-review)",
            "Escolha se": "Você quer uma ferramenta de terminal para gastos pessoais ou de pequeno negócio",
            "Preço": "Grátis; plano Pro pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quanto custa o BOKI?",
            "a": "O núcleo e os plugins oficiais são gratuitos. A integração comercial de código fechado exige licença própria; patrocinar é opcional."
          },
          {
            "q": "Outros clientes de IA podem alterar meus livros?",
            "a": "Segundo o README, o servidor MCP só oferece consultas: os clientes conectados leem, mas não gravam."
          },
          {
            "q": "Funciona sem internet?",
            "a": "O projeto diz que lançamentos, reconhecimento local e um modelo local funcionam offline depois de baixar os modelos."
          },
          {
            "q": "Há lacunas conhecidas?",
            "a": "O site lista como ainda indisponíveis o login multifator, a criptografia por coluna e o desbloqueio por senha mestra."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O BOKI serve a quem mantém livros no padrão chinês e quer ajuda da IA sem abrir mão da decisão e dos dados.",
          "Pese a pouca idade, o mercado de plugins e o backup do arquivo de chave antes de levar contas reais para ele."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[BOKI](https://edrin09.github.io/boki/) — site e limites declarados",
          "[README](https://github.com/edrin09/boki) — recursos e instalação",
          "[Release v1.2.32](https://github.com/edrin09/boki/releases/tag/v1.2.32) — instalador",
          "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md) — fluxos de dados",
          "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md) — licença, responsabilidade e editor"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[OfinTech Desk Review](/pt/power-local-llm/ofintech-desk-review) — respostas financeiras com fontes",
          "[Open Accountant Review](/pt/power-local-llm/open-accountant-review) — contabilidade no terminal com modelos locais",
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
    "heroImage": "/images/boki-review-hero-ar.webp",
    "title": "مراجعة BOKI: محاسبة محلية يعدّ فيها الذكاء مسودات لتعتمدها",
    "seoTitle": "مراجعة BOKI: محاسبة محلية بمسودات الذكاء الاصطناعي",
    "intro": "BOKI برنامج مفتوح المصدر للقيد المزدوج تثبّته على حاسوبك، وهو مصمم للممارسة المحاسبية الصينية. يصوغ مساعد ذكي القيود ويراجعها إنسان قبل اعتمادها. نتناول التثبيت والإضافات وحماية البيانات والسعر والقيود.",
    "metaDescription": "BOKI برنامج محاسبة برخصة AGPL-3.0 بقاعدة محلية مشفّرة، وذكاء يكتب المسودات فقط، وخادم MCP للقراءة فقط، ومثبّت لنظام Windows.",
    "twitterDescription": "مراجعة BOKI: محاسبة محلية مفتوحة المصدر يصوغ فيها الذكاء ويعتمد الإنسان. دون اختبار عملي.",
    "audience": "للشركات الصغيرة والمحاسبين الذين يعملون بدليل حسابات صيني ويريدون دفتر الأستاذ على أجهزتهم أو شبكتهم المحلية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة BOKI",
    "targetKeywords": [
      "مراجعة BOKI",
      "BOKI",
      "برنامج محاسبة محلي",
      "محاسبة بالذكاء الاصطناعي دون اتصال",
      "محاسبة مفتوحة المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BOKI برنامج محاسبة يحفظ دفتر الأستاذ على حاسوبك ويترك للذكاء الاصطناعي إعداد القيود كمسودات.** نواته مفتوحة المصدر برخصة AGPL-3.0. تستند المراجعة إلى المستودع والموقع والسياسات، ولم نجرّب البرنامج.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرحّل الذكاء الاصطناعي في BOKI القيود وحده؟",
        "answer": "لا، وفق README. لا تُنشئ إجراءات الذكاء إلا مسودات أو مهامًا أو سجلات أرشيف، وتراجع السند قبل ترحيله.",
        "bullets": [
          "النواة مجانية، وتوجد رخصة تجارية للدمج مغلق المصدر.",
          "مثبّت لنظام Windows، ويعمل على macOS وLinux من الشيفرة.",
          "قاعدة بيانات محلية يقول المشروع إنها مشفّرة افتراضيًا."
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
            "text": "BOKI برنامج محاسبة محلي مفتوح المصدر يصوغ فيه الذكاء الاصطناعي القيود ويعتمدها إنسان."
          },
          {
            "type": "plain-terms",
            "text": "تخبر المساعد بما حدث، وتراجع القيد المُعدّ، وتقرر هل يدخل الدفاتر."
          }
        ],
        "items": [
          "قيد مزدوج مع قوائم مالية وإقفال الفترات وعدة شركات.",
          "يعمل الذكاء على خادم نماذج محلي، أو على نموذج سحابي إن ضبطته.",
          "خادم MCP للقراءة فقط يتيح لعملاء ذكاء آخرين الاستعلام عن السندات والأرصدة.",
          "صدر الإصدار 1.2.32 في 26 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على BOKI",
        "content": [
          "**نزّل مثبّت Windows من GitHub Releases، أو شغّل المشروع من الشيفرة على macOS وLinux.** ينشئ التشغيل الأول حساب مدير بكلمة مرور عشوائية تُكتب في سجل الخادم."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[الموقع](https://edrin09.github.io/boki/)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/edrin09/boki)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[GitHub Releases](https://github.com/edrin09/boki/releases/latest)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[الشروط](https://github.com/edrin09/boki/blob/main/.github/TERMS.md)"
          }
        ],
        "note": "يوصي README باختيار «التشغيل على أي حال» إذا حجب SmartScreen المثبّت. وتوصف حزمة Docker بأنها قيد التطوير."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**انسخ ملف المفتاح احتياطيًا:** ترتبط قاعدة البيانات بملف اسمه vault.key، ولا تُفتح البيانات دونه وفق المشروع.",
          "**الإضافات من متجر المطوّر:** تُضاف ميزات الذكاء والصوت والتعرّف على النص وغيرها من متجر إضافات بعيد. لم نعثر على شيفرتها في المستودع الرئيسي.",
          "**تنزيلات إضافية:** يحتاج التعرّف المحلي على النص والصوت إلى ملفات نماذج قبل أول استخدام.",
          "**مشروع حديث:** يعود المستودع إلى أكتوبر 2026. احتفظ بنسخك وقارن الأرقام بالمستندات.",
          "**ليست استشارة:** تنص الشروط على أن التقارير ليست استشارة محاسبية أو ضريبية أو قانونية. تبقى المسؤولية عليك أو على محاسبك."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "BOKI"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "BOKI": "1.2.32"
          },
          {
            "الخاصية": "آخر تحديث",
            "BOKI": "31 ديسمبر 2026 (الشيفرة)؛ الإصدار 26 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "BOKI": "النواة AGPL-3.0؛ الإضافات الرسمية معلنة برخصة Apache-2.0"
          },
          {
            "الخاصية": "المنصات",
            "BOKI": "مثبّت Windows؛ وmacOS وLinux من الشيفرة"
          },
          {
            "الخاصية": "نماذج الذكاء الاصطناعي",
            "BOKI": "Ollama أو llama.cpp أو vLLM أو واجهة سحابية تضبطها"
          },
          {
            "الخاصية": "السعر",
            "BOKI": "مجاني؛ رخصة تجارية للدمج المغلق"
          },
          {
            "الخاصية": "الواجهة",
            "BOKI": "تطبيق سطح مكتب بواجهة ويب"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "ماذا يفعل BOKI",
        "content": [
          "**تسجّل السندات فتحصل على الميزانية وقائمة الدخل وميزان المراجعة ودفاتر الأستاذ، مع 75 حسابًا جاهزًا.** ويمنع الإقفال تعديل الأشهر المقفلة.",
          "يُعدّ المساعد أيضًا الرواتب وطلبات السلف والمصروفات، ويقرأ ملفات الفواتير بالتعرّف المحلي على النص. وكل إجراء ينتظر تأكيدك.",
          "تُستورد كشوف الحسابات المصرفية مع حذف المكرر وقواعد المطابقة."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "البيانات والقيود",
        "content": [
          "**يبقى دفتر الأستاذ على جهازك، ويقول المشروع إنه لا يجمع بيانات قياس.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "لا يتلقى نموذج سحابي طلباتك إلا إذا أدخلت أنت واجهة سحابية.",
          "تذكر سياسة الخصوصية أيضًا فحصًا اختياريًا للتحديثات واستعلامات متجر الإضافات.",
          "الناشر منشأة فردية في شيآن بالصين، وتخضع الشروط للقانون الصيني."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "‏BOKI وبدائله",
        "content": [
          "تُدخل هذه الأدوات أيضًا الذكاء الاصطناعي إلى الحسابات."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "BOKI",
            "اخترها إذا": "تريد قيدًا مزدوجًا بحسابات صينية واعتماد مسودات الذكاء",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[OfinTech Desk](/ar/power-local-llm/ofintech-desk-review)",
            "اخترها إذا": "تريد إجابات بمصادرها من دفتر أستاذ قائم",
            "السعر": "مجاني على خادمك؛ الاستضافة مدفوعة"
          },
          {
            "الأداة": "[Open Accountant](/ar/power-local-llm/open-accountant-review)",
            "اخترها إذا": "تريد أداة طرفية لمصروفات شخصية أو لعمل صغير",
            "السعر": "مجاني؛ فئة Pro مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "كم يكلّف BOKI؟",
            "a": "النواة والإضافات الرسمية مجانية الاستخدام. يحتاج الدمج التجاري مغلق المصدر إلى رخصة منفصلة، والرعاية اختيارية."
          },
          {
            "q": "هل يستطيع عملاء ذكاء آخرون تعديل دفاتري؟",
            "a": "وفق README لا يقدّم خادم MCP إلا أدوات استعلام، فيقرأ العملاء المتصلون ولا يكتبون."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "يقول المشروع إن التسجيل والتعرّف المحلي والنموذج المحلي تعمل دون اتصال بعد تنزيل ملفات النماذج."
          },
          {
            "q": "هل هناك نواقص معروفة؟",
            "a": "يذكر الموقع أن الدخول متعدد العوامل وتشفير الأعمدة وفتح القفل بكلمة مرور رئيسية غير متاحة بعد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب BOKI من يمسك دفاتر على النمط الصيني ويريد مساعدة الذكاء دون التنازل عن القرار أو البيانات.",
          "ضع في الحسبان حداثته ومتجر الإضافات ونسخ ملف المفتاح قبل نقل حسابات حقيقية إليه."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[BOKI](https://edrin09.github.io/boki/) — الموقع والقيود المعلنة",
          "[README](https://github.com/edrin09/boki) — الميزات والتثبيت",
          "[Release v1.2.32](https://github.com/edrin09/boki/releases/tag/v1.2.32) — المثبّت",
          "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md) — تدفق البيانات",
          "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md) — الرخصة والمسؤولية والناشر"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[OfinTech Desk Review](/ar/power-local-llm/ofintech-desk-review) — إجابات مالية بمصادرها",
          "[Open Accountant Review](/ar/power-local-llm/open-accountant-review) — محاسبة في الطرفية بنماذج محلية",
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
    "heroImage": "/images/boki-review-hero-zh.webp",
    "title": "BOKI 评测：AI 只写草稿、由你确认的本地记账软件",
    "seoTitle": "BOKI 评测：AI 起草、人工确认的本地记账软件",
    "intro": "BOKI 是一款装在自己电脑上的开源复式记账软件，面向中国会计实务。AI 助手起草分录，经人工复核后才生效。本评测介绍安装、插件、数据保护、价格和限制。",
    "metaDescription": "BOKI 是 AGPL-3.0 开源记账软件，本地数据库默认加密，AI 只生成草稿，提供只读 MCP 服务和 Windows 安装包。附限制与数据说明。",
    "twitterDescription": "BOKI 评测：AI 起草、人工确认的开源本地记账软件。未做实机测试。",
    "audience": "适合使用中国会计科目、希望账簿留在本机或内网的小企业和记账人员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "boki 评测",
    "targetKeywords": [
      "boki 评测",
      "boki",
      "本地记账软件",
      "ai 记账 离线",
      "开源财务软件"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BOKI 是一款把账簿保存在本机、让 AI 以草稿形式准备分录的记账软件。** 内核以 AGPL-3.0 协议开源。本评测依据代码仓库、官网和政策文件，未实际试用该软件。",
    "quickAnswerTop": {
      "zh": {
        "question": "BOKI 的 AI 能自己记账吗？",
        "answer": "据 README，不能。AI 操作只能生成草稿、待办或档案记录，凭证需经你复核后才入账。",
        "bullets": [
          "内核免费；闭源集成可购买商业授权。",
          "提供 Windows 安装包；macOS 和 Linux 从源码运行。",
          "项目称本地数据库默认加密。"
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
            "text": "BOKI 是由 AI 起草分录、由人确认的开源本地记账软件。"
          },
          {
            "type": "plain-terms",
            "text": "把发生的业务告诉助手，检查它准备的分录，再决定是否记入账簿。"
          }
        ],
        "items": [
          "复式记账，含财务报表、期末结转和多公司管理。",
          "AI 可用本地模型服务，若你自行配置也可用云端模型。",
          "只读 MCP 服务让其他 AI 客户端查询凭证和余额。",
          "1.2.32 版于2026年12月26日发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 BOKI",
        "content": [
          "**从 GitHub Releases 下载 Windows 安装包，macOS 和 Linux 则从源码运行。** 首次启动会创建管理员账户，随机密码写入服务器日志。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[官方网站](https://edrin09.github.io/boki/)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/edrin09/boki)"
          },
          {
            "项目": "安装指南",
            "链接": "[GitHub Releases](https://github.com/edrin09/boki/releases/latest)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://github.com/edrin09/boki/blob/main/.github/TERMS.md)"
          }
        ],
        "note": "README 称若 SmartScreen 拦截安装包，可选择“仍要运行”。Docker 部署包称仍在开发中。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**备份密钥文件：** 数据库与 vault.key 文件绑定。项目称没有它就无法打开数据。",
          "**插件来自开发者的市场：** AI、语音、文字识别等功能从远程插件市场安装。我们在主仓库中未找到这些插件的源代码。",
          "**需额外下载：** 本地文字识别和语音识别在首次使用前要下载模型文件。",
          "**项目较新：** 仓库创建于2026年10月。请自行备份，并用原始单据核对数字。",
          "**不构成专业意见：** 用户协议称报表不是会计、税务或法律意见。责任由你或你的会计承担。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "BOKI"
        ],
        "rows": [
          {
            "项目": "版本",
            "BOKI": "1.2.32"
          },
          {
            "项目": "最近更新",
            "BOKI": "2026年12月31日（代码）；版本发布于2026年12月26日"
          },
          {
            "项目": "许可证",
            "BOKI": "内核 AGPL-3.0；官方插件称采用 Apache-2.0"
          },
          {
            "项目": "支持平台",
            "BOKI": "Windows 安装包；macOS、Linux 从源码运行"
          },
          {
            "项目": "AI 模型",
            "BOKI": "Ollama、llama.cpp、vLLM 或自行配置的云端 API"
          },
          {
            "项目": "价格",
            "BOKI": "免费；闭源集成需商业授权"
          },
          {
            "项目": "操作界面",
            "BOKI": "带网页界面的桌面应用"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "BOKI 能做什么",
        "content": [
          "**录入凭证即可得到资产负债表、利润表、试算平衡表和明细账，预置75个科目。** 结转后的期间不可修改。",
          "助手还能准备工资、借款和报销申请，并用本地文字识别读取发票文件。每个操作都等你确认。",
          "银行流水可导入，自动去重并按规则匹配。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "数据与限制",
        "content": [
          "**账簿保存在本机，项目称没有遥测。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "只有当你自己填写云端 API 时，请求才会发给云端模型。",
          "隐私政策列出的其他连接包括可选的更新检查和插件市场查询。",
          "开发主体是中国西安的一家个体工商户，协议适用中国法律。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BOKI 与替代工具",
        "content": [
          "以下工具同样把 AI 用于账务。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "BOKI",
            "适合场景": "需要中国科目的复式记账，并审批 AI 草稿",
            "价格": "免费"
          },
          {
            "工具": "[OfinTech Desk](/zh/power-local-llm/ofintech-desk-review)",
            "适合场景": "想从现有总账得到带出处的回答",
            "价格": "自行托管免费；托管收费"
          },
          {
            "工具": "[Open Accountant](/zh/power-local-llm/open-accountant-review)",
            "适合场景": "想在终端处理个人或小生意支出",
            "价格": "免费；Pro 版收费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "BOKI 收费吗？",
            "a": "内核和官方插件可免费使用。闭源商业集成需另行授权，赞助自愿。"
          },
          {
            "q": "其他 AI 客户端能改我的账吗？",
            "a": "据 README，MCP 服务只提供查询工具，连接的客户端只能读不能写。"
          },
          {
            "q": "断网能用吗？",
            "a": "项目称模型文件下载完成后，记账、本地识别和本地模型可离线工作。"
          },
          {
            "q": "有哪些已知的缺口？",
            "a": "官网称多因素登录、列级加密和主密码解锁尚未提供。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "BOKI 适合按中国方式记账、希望借助 AI 又保留决定权和数据的人。",
          "迁入真实账套前，请考虑项目尚新、插件市场以及密钥文件的备份。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[BOKI](https://edrin09.github.io/boki/) — 官网与自述限制",
          "[README](https://github.com/edrin09/boki) — 功能与安装",
          "[Release v1.2.32](https://github.com/edrin09/boki/releases/tag/v1.2.32) — 安装包",
          "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md) — 数据流向",
          "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md) — 许可、责任与开发主体"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OfinTech Desk Review](/zh/power-local-llm/ofintech-desk-review) — 带出处的财务回答",
          "[Open Accountant Review](/zh/power-local-llm/open-accountant-review) — 使用本地模型的终端记账",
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
    "heroImage": "/images/boki-review-hero-ko.webp",
    "title": "BOKI 리뷰: AI는 초안만 만드는 로컬 회계 프로그램",
    "seoTitle": "BOKI 리뷰: AI 초안을 승인하는 로컬 회계",
    "intro": "BOKI는 PC에 설치하는 오픈소스 복식부기 프로그램으로 중국 회계 실무에 맞춰져 있습니다. AI 도우미가 분개 초안을 만들고 사람이 확인해야 반영됩니다. 설치, 플러그인, 데이터 보호, 가격, 한계를 다룹니다.",
    "metaDescription": "BOKI는 AGPL-3.0 회계 프로그램입니다. 암호화된 로컬 DB, 초안만 만드는 AI, 읽기 전용 MCP 서버, Windows 설치 파일을 제공합니다.",
    "twitterDescription": "BOKI 리뷰: AI가 초안을 만들고 사람이 승인하는 오픈소스 로컬 회계. 직접 테스트하지 않았습니다.",
    "audience": "중국식 계정과목을 쓰며 장부를 자신의 PC나 사내망에 두려는 소규모 사업자와 경리 담당자에게 적합합니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "boki 리뷰",
    "targetKeywords": [
      "boki 리뷰",
      "boki",
      "로컬 회계 프로그램",
      "ai 기장 오프라인",
      "오픈소스 회계"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BOKI는 총계정원장을 PC에 보관하고 AI가 분개를 초안으로 준비하는 회계 프로그램입니다.** 핵심부는 AGPL-3.0 오픈소스입니다. 이 리뷰는 저장소, 웹사이트, 정책 문서에 근거하며 프로그램을 직접 사용해 보지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "BOKI의 AI가 스스로 장부에 기입합니까?",
        "answer": "README에 따르면 그렇지 않습니다. AI 작업은 초안, 할 일, 보관 기록만 만들며, 전표는 확인한 뒤에 기입됩니다.",
        "bullets": [
          "핵심부는 무료이며, 비공개 소스 통합에는 상용 라이선스가 있습니다.",
          "Windows 설치 파일이 있고 macOS와 Linux는 소스로 실행합니다.",
          "프로젝트는 로컬 데이터베이스가 기본 암호화된다고 밝힙니다."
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
            "text": "BOKI는 AI가 분개 초안을 만들고 사람이 승인하는 오픈소스 로컬 회계 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "있었던 거래를 도우미에게 말하고, 준비된 분개를 확인한 뒤 장부에 넣을지 정합니다."
          }
        ],
        "items": [
          "복식부기, 재무제표, 기간 마감, 여러 회사를 지원합니다.",
          "AI는 로컬 모델 서버를 쓰며, 직접 설정하면 클라우드 모델도 씁니다.",
          "읽기 전용 MCP 서버로 다른 AI 클라이언트가 전표와 잔액을 조회합니다.",
          "1.2.32 버전은 2026년 12월 26일에 공개되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "BOKI 설치하기",
        "content": [
          "**GitHub Releases에서 Windows 설치 파일을 받거나, macOS와 Linux에서는 소스로 실행합니다.** 첫 실행 때 관리자 계정이 생성되고 임의 비밀번호가 서버 로그에 기록됩니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://edrin09.github.io/boki/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/edrin09/boki)"
          },
          {
            "항목": "설치 안내",
            "링크": "[GitHub Releases](https://github.com/edrin09/boki/releases/latest)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관](https://github.com/edrin09/boki/blob/main/.github/TERMS.md)"
          }
        ],
        "note": "README는 SmartScreen이 설치 파일을 막으면 “실행”을 선택하라고 안내합니다. Docker 패키지는 아직 개발 중이라고 합니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**키 파일을 백업하십시오:** 데이터베이스는 vault.key 파일에 묶여 있습니다. 이 파일이 없으면 데이터를 열 수 없다고 합니다.",
          "**플러그인은 개발자의 마켓에서 옵니다:** AI, 음성, 문자 인식 등은 원격 플러그인 마켓에서 추가합니다. 주 저장소에서는 해당 소스를 찾지 못했습니다.",
          "**추가 다운로드:** 로컬 문자·음성 인식은 첫 사용 전에 모델 파일이 필요합니다.",
          "**신생 프로젝트:** 저장소는 2026년 10월에 만들어졌습니다. 직접 백업하고 수치를 증빙과 대조하십시오.",
          "**자문이 아닙니다:** 약관은 보고서가 회계·세무·법률 의견이 아니라고 밝힙니다. 책임은 사용자나 담당 회계사에게 있습니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "BOKI"
        ],
        "rows": [
          {
            "항목": "버전",
            "BOKI": "1.2.32"
          },
          {
            "항목": "최근 업데이트",
            "BOKI": "2026년 12월 31일(코드), 릴리스 2026년 12월 26일"
          },
          {
            "항목": "라이선스",
            "BOKI": "핵심부 AGPL-3.0, 공식 플러그인은 Apache-2.0으로 안내"
          },
          {
            "항목": "플랫폼",
            "BOKI": "Windows 설치 파일, macOS·Linux는 소스 실행"
          },
          {
            "항목": "AI 모델",
            "BOKI": "Ollama, llama.cpp, vLLM 또는 직접 설정한 클라우드 API"
          },
          {
            "항목": "가격",
            "BOKI": "무료, 비공개 통합은 상용 라이선스"
          },
          {
            "항목": "인터페이스",
            "BOKI": "웹 화면을 갖춘 데스크톱 앱"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "BOKI가 하는 일",
        "content": [
          "**전표를 입력하면 재무상태표, 손익계산서, 시산표, 원장이 만들어지며 75개 계정이 미리 설정되어 있습니다.** 마감한 기간은 수정할 수 없습니다.",
          "도우미는 급여, 대여금·경비 신청도 준비하고 로컬 문자 인식으로 청구서 파일을 읽습니다. 모든 작업은 확인을 기다립니다.",
          "은행 거래내역은 중복을 제거하고 매칭 규칙으로 가져옵니다."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "데이터와 한계",
        "content": [
          "**장부는 PC에 저장되며, 프로젝트는 원격 측정이 없다고 밝힙니다.** PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "items": [
          "직접 클라우드 API를 입력한 경우에만 요청이 클라우드 모델로 전송됩니다.",
          "개인정보 처리방침은 그 밖의 연결로 선택적 업데이트 확인과 플러그인 마켓 조회를 듭니다.",
          "운영 주체는 중국 시안의 개인사업체이며 약관에는 중국법이 적용됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "BOKI와 대안",
        "content": [
          "다음 도구도 회계에 AI를 적용합니다."
        ],
        "columns": [
          "도구",
          "선택 기준",
          "가격"
        ],
        "rows": [
          {
            "도구": "BOKI",
            "선택 기준": "중국식 계정으로 복식부기를 하며 AI 초안을 승인하려는 경우",
            "가격": "무료"
          },
          {
            "도구": "[OfinTech Desk](/ko/power-local-llm/ofintech-desk-review)",
            "선택 기준": "기존 원장에서 출처 있는 답을 얻으려는 경우",
            "가격": "직접 운영 무료, 호스팅 유료"
          },
          {
            "도구": "[Open Accountant](/ko/power-local-llm/open-accountant-review)",
            "선택 기준": "터미널에서 개인·소규모 사업 지출을 다루려는 경우",
            "가격": "무료, Pro 요금제 유료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "BOKI 가격은 얼마입니까?",
            "a": "핵심부와 공식 플러그인은 무료로 쓸 수 있습니다. 비공개 상용 통합은 별도 라이선스가 필요하며 후원은 선택입니다."
          },
          {
            "q": "다른 AI 클라이언트가 장부를 바꿀 수 있습니까?",
            "a": "README에 따르면 MCP 서버는 조회 도구만 제공하므로 읽기만 가능합니다."
          },
          {
            "q": "인터넷 없이 작동합니까?",
            "a": "모델 파일을 받은 뒤에는 기장, 로컬 인식, 로컬 모델이 오프라인으로 작동한다고 합니다."
          },
          {
            "q": "알려진 미지원 기능이 있습니까?",
            "a": "웹사이트는 다중 인증, 열 단위 암호화, 마스터 비밀번호 잠금 해제가 아직 없다고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "BOKI는 중국식 장부를 쓰며 결정권과 데이터를 지킨 채 AI 도움을 받으려는 사람에게 적합합니다.",
          "실제 장부를 옮기기 전에 짧은 이력, 플러그인 마켓, 키 파일 백업을 고려하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[BOKI](https://edrin09.github.io/boki/) — 웹사이트와 명시된 한계",
          "[README](https://github.com/edrin09/boki) — 기능과 설치",
          "[Release v1.2.32](https://github.com/edrin09/boki/releases/tag/v1.2.32) — 설치 파일",
          "[Privacy policy](https://github.com/edrin09/boki/blob/main/.github/PRIVACY.md) — 데이터 흐름",
          "[Terms](https://github.com/edrin09/boki/blob/main/.github/TERMS.md) — 라이선스, 책임, 운영 주체"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OfinTech Desk Review](/ko/power-local-llm/ofintech-desk-review) — 출처를 보여 주는 재무 AI",
          "[Open Accountant Review](/ko/power-local-llm/open-accountant-review) — 로컬 모델을 쓰는 터미널 회계",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 다른 로컬 AI 도구"
        ]
      }
    }
  },
}
