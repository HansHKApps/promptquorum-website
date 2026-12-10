import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'
import { formatDisplayDate } from '@/lib/formatDisplayDate'

// ReadAnyDoc review, added 2026-12-10. Facts from the README, BENCHMARKS.md, docs and source (commit dbb7c9d). Not run by PromptQuorum.
// Star counts come from the directory tile (GEO Rule 49).
const st = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'),
  es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    heroImage: '/images/readanydoc-review-hero-en.webp',
    theme: 'RAG & Document Chat',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-10',
    publishDate: '2026-12-10',
    dateModified: '2026-12-10',
    educationalLevel: "Intermediate",
    audience: "Developers who need Markdown, tables or typed fields from scans, forms and hard PDF pages, and can choose between a hosted vision model and their own model server",
    primaryTerm: "ReadAnyDoc",
    title: 'ReadAnyDoc Review: Document Parsing With a Vision Model You Choose',
    seoTitle: 'ReadAnyDoc Review: PDF Parsing With Your Own Vision LLM',
    intro: "ReadAnyDoc ([readanydoc.com](https://readanydoc.com), source at [github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)) is a Python document parser that hands each page to a vision model instead of relying only on its own layout and OCR models. This review covers what it returns, which parts stay on your machine, how to install it and what its published scores do and do not show.",
    metaDescription: 'ReadAnyDoc is an Apache-2.0 parser that reads pages with a vision LLM, cloud by default or self-hosted. What stays local, install, benchmarks and limits.',
    readTime: "6 min read",
    targetKeywords: [
      "ReadAnyDoc review",
      "ReadAnyDoc local model",
      "PDF parser with vision LLM",
      "open source Reducto alternative",
      "PDF to Markdown with Ollama"
    ],
    leadAnswerBlock: "**ReadAnyDoc is an open-source parser that turns PDFs, scans, photos and Office files into Markdown, tables and typed fields, with the place on the page for each value.** It is local only if you point it at your own model server: out of the box it uses Claude through Anthropic's API.",
    quickAnswerTop: {
      en: {
        question: "Does ReadAnyDoc run locally?",
        answer: "It can. The library, layout model and OCR run on your machine, but the page reading goes to whichever vision model you configure, and the default one is hosted.",
        bullets: [
          "Current release: v0.4.13; last repository update on " + formatDisplayDate('2026-12-10', 'en') + "",
          "GitHub stars: " + st.en('readanydoc') + ", so it is a very young project",
          "PromptQuorum has not installed or tested it"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "TL;DR",
        anchor: 'tldr'
      },
      {
        label: "What Is ReadAnyDoc?",
        anchor: 'what-is-readanydoc'
      },
      {
        label: "What Stays on Your Machine and What Does Not",
        anchor: 'local-vs-cloud'
      },
      {
        label: "Get ReadAnyDoc: Install Commands",
        anchor: 'download-links'
      },
      {
        label: "ReadAnyDoc Benchmarks and Cost, as the Maker Reports Them",
        anchor: 'benchmarks'
      },
      {
        label: "Who Should Use ReadAnyDoc?",
        anchor: 'who-should-use-readanydoc'
      },
      {
        label: "Competitors and Alternatives",
        anchor: 'competitors'
      },
      {
        label: "Frequently Asked Questions",
        anchor: 'faq'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR — ReadAnyDoc',
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ReadAnyDoc sends each document page to a vision model of your choice and returns structured text with positions."
          },
          {
            type: "plain-terms",
            text: "Think of it as a program that shows each page to an AI model that can see, then tidies up the answer and notes where every value came from. You decide whether that model runs at a company or on your own computer."
          }
        ],
        items: [
          "Free under the Apache-2.0 licence; a hosted model provider charges you per page",
          "A fully local setup needs more than one setting, because handwritten pages have their own default model",
          "The maker's accuracy scores were measured with Claude, not with a local model",
          "The maker states 20 to 50 seconds per page with the default model"
        ]
      },
      overview: {
        id: 'what-is-readanydoc',
        title: 'What Is ReadAnyDoc?',
        content: "**ReadAnyDoc wraps a vision model in a parsing pipeline: a local layout model finds the blocks, the vision model reads the page, and code checks tables and totals and attaches positions.**",
        items: [
          "Output: Markdown, typed blocks, tables, or the fields of a schema you define, each value with a page number and box",
          "Ways to use it: Python library, command line, MCP server, or an HTTP server that follows the API of the hosted service Reducto",
          "Maker: Arpit Patel, who wrote to PromptQuorum about the project; the README says it is built by Unmute",
          "Modes: `engine` (default, with layout and checks) and `model-only` (one model read per page)"
        ]
      },
      localVsNetwork: {
        id: 'local-vs-cloud',
        title: 'What Stays on Your Machine and What Does Not',
        content: "**Where your pages go depends on the models you configure.** The rows below come from the project's documentation and source code; PromptQuorum did not monitor network traffic.",
        itemHeadings: true,
        columns: [
          "Step",
          "Where it runs"
        ],
        rows: [
          {
            Step: "Layout model and OCR",
            "Where it runs": "On your CPU (`engine` mode)"
          },
          {
            Step: "Page reading, default",
            "Where it runs": "Anthropic's API: page images leave your machine"
          },
          {
            Step: "Page reading, own server",
            "Where it runs": "vLLM, SGLang, Ollama or LM Studio at the address you give"
          },
          {
            Step: "Handwritten pages, default",
            "Where it runs": "Claude Sonnet through Anthropic's API, set separately from the page model"
          },
          {
            Step: "First engine run",
            "Where it runs": "Downloads layout and OCR weights from Hugging Face"
          }
        ],
        items: [
          "In Python, set `model=\"openai_compatible:<model>@<url>\"` and also `handwriting_model=None`, or give the handwriting model your local address too",
          "For the HTTP server, check all three settings: `READANYDOC_READER`, `READANYDOC_HANDWRITING_READER` and `READANYDOC_TASK_LLM` (extraction)"
        ],
        note: "The maker's self-hosting guide shows an example that sets only the page model. Our reading of the code at v0.4.13 is that a page detected as handwritten would still be sent to the Anthropic model in that case. The maker says nothing is sent to the ReadAnyDoc project and that there is no telemetry."
      },
      downloads: {
        id: 'download-links',
        title: 'Get ReadAnyDoc: Install Commands',
        content: "**There is no desktop installer: you need a terminal and Python 3.12 or 3.13.**",
        columns: [
          "Option",
          "Command or link"
        ],
        rows: [
          {
            Option: "Website",
            "Command or link": "[readanydoc.com](https://readanydoc.com)"
          },
          {
            Option: "Full install",
            "Command or link": "`pip install \"readanydoc[engine]\"`"
          },
          {
            Option: "Model-only install",
            "Command or link": "`pip install readanydoc`"
          },
          {
            Option: "Source and releases",
            "Command or link": "[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)"
          },
          {
            Option: "Documentation",
            "Command or link": "[readanydoc.com/docs](https://readanydoc.com/docs/)"
          }
        ],
        note: "For a hosted model you also set your own API key, for example `ANTHROPIC_API_KEY`. We found no privacy policy page on the website."
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'ReadAnyDoc Benchmarks and Cost, as the Maker Reports Them',
        content: "**All ReadAnyDoc figures below come from the maker's own runs with Claude models; per-page results and scripts are in the repository.**",
        items: [
          "olmOCR-bench (1,403 pages): 85.4, against 80.9 for Reducto in the maker's comparison",
          "ParseBench 2 by LlamaIndex: 85.05 overall with the chart reader on, against 85.29 for Reducto's default leaderboard row and 87.82 for its r-1 row; the maker submitted the result and wrote that LlamaIndex had still to re-score it",
          "Cost: the maker estimates $0.003 to $0.005 per page paid to the model provider with default settings",
          "Speed: 20 to 50 seconds per page, which the maker names as slower than Reducto"
        ],
        note: "Accuracy with a self-hosted model has not been measured, according to the maker. Do not expect these numbers from a local vision model without testing on your own pages."
      },
      whoShouldUse: {
        id: 'who-should-use-readanydoc',
        title: 'Who Should Use ReadAnyDoc?',
        content: "It suits developers whose problem is hard pages or field extraction more than volume.",
        subsections: [
          {
            title: 'Consider it if you',
            list: [
              "Need each extracted value traced to a spot on the page",
              "Work with scans, forms or multi-column pages and can wait per page",
              "Already call the Reducto API and want to try a self-run server"
            ]
          },
          {
            title: 'Look elsewhere if you',
            list: [
              "Need a parser that is local without any configuration",
              "Process large volumes where seconds per page matter",
              "Need a project with a long track record"
            ]
          }
        ]
      },
      competitors: {
        id: 'competitors',
        title: 'Competitors and Alternatives',
        content: "**These parsers can work with their own models, so they are worth a look if you do not want to run a vision model server.** See also the [local PDF parsers comparison](/power-local-llm/local-pdf-parsers-compared).",
        itemHeadings: true,
        columns: [
          "Tool",
          "How it differs"
        ],
        rows: [
          {
            Tool: "[Docling](/power-local-llm/docling-review)",
            "How it differs": "Own layout and table models, MIT licence"
          },
          {
            Tool: "[Marker](/power-local-llm/marker-review)",
            "How it differs": "Own models with an optional LLM pass; check the licence of the model weights"
          },
          {
            Tool: "[MinerU](/power-local-llm/mineru-review)",
            "How it differs": "Own pipeline and vision model, under a custom licence"
          },
          {
            Tool: "[OpenDataLoader PDF](/power-local-llm/opendataloader-pdf-review)",
            "How it differs": "Reads PDF only, and returns bounding boxes"
          }
        ],
        note: "See the [Local LLM Software Directory](/directory) for the full catalog."
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: "Can I use ReadAnyDoc with Ollama?",
            a: "Yes, per the docs: any OpenAI-compatible server works, including Ollama. The model you load has to accept images."
          },
          {
            q: "Do I need a GPU?",
            a: "Not for ReadAnyDoc itself. A vision model you host yourself will usually want one."
          },
          {
            q: "Can an AI assistant call it?",
            a: "Yes, it ships an MCP server with two tools, parse_document and extract_fields."
          },
          {
            q: "What happens if the hosted model declines a page?",
            a: "The maker says about 1% of pages in large public benchmarks are declined; by default those fall back to plain OCR text marked low confidence, with a warning in the result."
          }
        ]
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: "https://readanydoc.com",
            title: 'ReadAnyDoc',
            description: "Official site and documentation"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc",
            title: 'arpitpatel25/ReadAnyDoc (GitHub)',
            description: "Source repository, README and Apache-2.0 licence"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/blob/main/BENCHMARKS.md",
            title: 'BENCHMARKS.md',
            description: "Maker's benchmark results and method"
          },
          {
            url: "https://readanydoc.com/docs/concepts/models/",
            title: 'ReadAnyDoc docs: models',
            description: "Which models can be configured"
          },
          {
            url: "https://readanydoc.com/docs/use-cases/self-hosted-hipaa/",
            title: 'ReadAnyDoc docs: self-hosting',
            description: "Maker's self-hosting guide"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13",
            title: 'ReadAnyDoc v0.4.13',
            description: "Latest tagged release"
          }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          "[Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared) — formats, OCR and licences side by side",
          "[Docling Review](/power-local-llm/docling-review) — a parser that runs on its own models",
          "[Local LLM Software Directory](/directory) — the full catalog of local AI tools"
        ]
      }
    }
  },
  de: {
    designSkin: 'hub',
    heroImage: '/images/readanydoc-review-hero-de.webp',
    theme: 'RAG & Document Chat',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-10',
    publishDate: '2026-12-10',
    dateModified: '2026-12-10',
    educationalLevel: "Intermediate",
    audience: "Entwickler, die aus Scans, Formularen und schwierigen PDF-Seiten Markdown, Tabellen oder typisierte Felder brauchen und zwischen einem gehosteten Vision-Modell und einem eigenen Modellserver wählen können",
    primaryTerm: "ReadAnyDoc",
    title: 'ReadAnyDoc im Überblick: Dokumente mit einem Vision-Modell Ihrer Wahl auslesen',
    seoTitle: 'ReadAnyDoc Review: PDF-Parsing mit eigenem Vision-LLM',
    intro: "ReadAnyDoc ([readanydoc.com](https://readanydoc.com), Quellcode unter [github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)) ist ein Dokumenten-Parser in Python, der jede Seite an ein Vision-Modell übergibt, statt sich nur auf eigene Layout- und OCR-Modelle zu verlassen. Diese Übersicht zeigt, was er liefert, welche Teile auf Ihrem Rechner bleiben, wie Sie ihn installieren und was die veröffentlichten Werte aussagen und was nicht.",
    metaDescription: 'ReadAnyDoc ist ein Apache-2.0-Parser, der Seiten mit einem Vision-LLM liest, Cloud als Standard oder selbst gehostet. Was lokal bleibt und wo Grenzen sind.',
    readTime: "6 Min. Lesezeit",
    targetKeywords: [
      "ReadAnyDoc Review",
      "ReadAnyDoc lokales Modell",
      "PDF-Parser mit Vision-LLM",
      "Open-Source-Alternative zu Reducto",
      "PDF in Markdown mit Ollama"
    ],
    leadAnswerBlock: "**ReadAnyDoc ist ein quelloffener Parser, der PDFs, Scans, Fotos und Office-Dateien in Markdown, Tabellen und typisierte Felder umwandelt, jeweils mit der Fundstelle auf der Seite.** Lokal arbeitet er nur, wenn Sie ihn auf einen eigenen Modellserver richten: Ab Werk nutzt er Claude über die API von Anthropic.",
    quickAnswerTop: {
      de: {
        question: "Läuft ReadAnyDoc lokal?",
        answer: "Er kann. Bibliothek, Layout-Modell und OCR laufen auf Ihrem Rechner, das Lesen der Seiten übernimmt aber das von Ihnen konfigurierte Vision-Modell, und das voreingestellte ist gehostet.",
        bullets: [
          "Aktuelle Version: v0.4.13; letzte Aktualisierung des Repositorys am " + formatDisplayDate('2026-12-10', 'de') + "",
          "GitHub-Sterne: " + st.de('readanydoc') + ", das Projekt ist also sehr jung",
          "PromptQuorum hat ihn weder installiert noch getestet"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Zusammenfassung",
        anchor: 'tldr'
      },
      {
        label: "Was ist ReadAnyDoc?",
        anchor: 'what-is-readanydoc'
      },
      {
        label: "Was auf Ihrem Rechner bleibt und was nicht",
        anchor: 'local-vs-cloud'
      },
      {
        label: "ReadAnyDoc installieren: die Befehle",
        anchor: 'download-links'
      },
      {
        label: "Benchmarks und Kosten laut Hersteller",
        anchor: 'benchmarks'
      },
      {
        label: "Für wen ist ReadAnyDoc geeignet?",
        anchor: 'who-should-use-readanydoc'
      },
      {
        label: "Alternativen zu ReadAnyDoc",
        anchor: 'competitors'
      },
      {
        label: "Häufige Fragen",
        anchor: 'faq'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ReadAnyDoc schickt jede Dokumentseite an ein Vision-Modell Ihrer Wahl und liefert strukturierten Text mit Positionsangaben."
          },
          {
            type: "plain-terms",
            text: "Stellen Sie sich ein Programm vor, das jede Seite einem KI-Modell zeigt, das sehen kann, dann die Antwort ordnet und notiert, woher jeder Wert stammt. Sie entscheiden, ob dieses Modell bei einem Anbieter oder auf Ihrem eigenen Rechner läuft."
          }
        ],
        items: [
          "Kostenlos unter der Apache-2.0-Lizenz; ein gehosteter Modellanbieter berechnet Ihnen jede Seite",
          "Für einen vollständig lokalen Betrieb reicht eine Einstellung nicht, weil handschriftliche Seiten ein eigenes Standardmodell haben",
          "Die Genauigkeitswerte des Herstellers wurden mit Claude gemessen, nicht mit einem lokalen Modell",
          "Der Hersteller nennt 20 bis 50 Sekunden pro Seite mit dem Standardmodell"
        ]
      },
      overview: {
        id: 'what-is-readanydoc',
        title: 'Was ist ReadAnyDoc?',
        content: "**ReadAnyDoc bettet ein Vision-Modell in eine Parsing-Pipeline ein: Ein lokales Layout-Modell findet die Blöcke, das Vision-Modell liest die Seite, und Programmcode prüft Tabellen und Summen und ergänzt Positionen.**",
        items: [
          "Ausgabe: Markdown, typisierte Blöcke, Tabellen oder die Felder eines von Ihnen definierten Schemas, jeder Wert mit Seitenzahl und Rahmen",
          "Nutzung: Python-Bibliothek, Kommandozeile, MCP-Server oder ein HTTP-Server, der der API des gehosteten Dienstes Reducto folgt",
          "Hersteller: Arpit Patel, der PromptQuorum wegen des Projekts angeschrieben hat; laut README stammt es von Unmute",
          "Modi: `engine` (Standard, mit Layout und Prüfungen) und `model-only` (eine Modell-Lesung pro Seite)"
        ]
      },
      localVsNetwork: {
        id: 'local-vs-cloud',
        title: 'Was auf Ihrem Rechner bleibt und was nicht',
        content: "**Wohin Ihre Seiten gehen, hängt von den konfigurierten Modellen ab.** Die Zeilen unten stammen aus Dokumentation und Quellcode des Projekts; PromptQuorum hat den Netzwerkverkehr nicht überwacht.",
        itemHeadings: true,
        columns: [
          "Schritt",
          "Wo er läuft"
        ],
        rows: [
          {
            Schritt: "Layout-Modell und OCR",
            "Wo er läuft": "Auf Ihrer CPU (Modus `engine`)"
          },
          {
            Schritt: "Seiten lesen, Standard",
            "Wo er läuft": "API von Anthropic: Seitenbilder verlassen Ihren Rechner"
          },
          {
            Schritt: "Seiten lesen, eigener Server",
            "Wo er läuft": "vLLM, SGLang, Ollama oder LM Studio unter der von Ihnen angegebenen Adresse"
          },
          {
            Schritt: "Handschriftliche Seiten, Standard",
            "Wo er läuft": "Claude Sonnet über die API von Anthropic, getrennt vom Seitenmodell eingestellt"
          },
          {
            Schritt: "Erster Lauf der Engine",
            "Wo er läuft": "Lädt Layout- und OCR-Gewichte von Hugging Face herunter"
          }
        ],
        items: [
          "In Python setzen Sie `model=\"openai_compatible:<model>@<url>\"` und zusätzlich `handwriting_model=None`, oder Sie geben auch dem Handschriftmodell Ihre lokale Adresse",
          "Beim HTTP-Server prüfen Sie alle drei Einstellungen: `READANYDOC_READER`, `READANYDOC_HANDWRITING_READER` und `READANYDOC_TASK_LLM` (Extraktion)"
        ],
        note: "Die Anleitung des Herstellers zum Selbsthosten zeigt ein Beispiel, das nur das Seitenmodell setzt. Nach unserem Verständnis des Codes in v0.4.13 würde eine als handschriftlich erkannte Seite dann trotzdem an das Anthropic-Modell geschickt. Laut Hersteller wird nichts an das ReadAnyDoc-Projekt gesendet und es gibt keine Telemetrie."
      },
      downloads: {
        id: 'download-links',
        title: 'ReadAnyDoc installieren: die Befehle',
        content: "**Es gibt kein Desktop-Installationsprogramm: Sie brauchen ein Terminal und Python 3.12 oder 3.13.**",
        columns: [
          "Option",
          "Befehl oder Link"
        ],
        rows: [
          {
            Option: "Website",
            "Befehl oder Link": "[readanydoc.com](https://readanydoc.com)"
          },
          {
            Option: "Vollinstallation",
            "Befehl oder Link": "`pip install \"readanydoc[engine]\"`"
          },
          {
            Option: "Installation nur mit Modell",
            "Befehl oder Link": "`pip install readanydoc`"
          },
          {
            Option: "Quellcode und Releases",
            "Befehl oder Link": "[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)"
          },
          {
            Option: "Dokumentation",
            "Befehl oder Link": "[readanydoc.com/docs](https://readanydoc.com/docs/)"
          }
        ],
        note: "Für ein gehostetes Modell hinterlegen Sie außerdem Ihren eigenen API-Schlüssel, zum Beispiel `ANTHROPIC_API_KEY`. Eine Datenschutzerklärung haben wir auf der Website nicht gefunden."
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Benchmarks und Kosten laut Hersteller',
        content: "**Alle Werte zu ReadAnyDoc stammen aus eigenen Läufen des Herstellers mit Claude-Modellen; Ergebnisse je Seite und Skripte liegen im Repository.**",
        items: [
          "olmOCR-bench (1.403 Seiten): 85,4 gegenüber 80,9 für Reducto im Vergleich des Herstellers",
          "ParseBench 2 von LlamaIndex: 85,05 gesamt mit aktivierter Diagrammerkennung, gegenüber 85,29 für Reductos Standardzeile in der Rangliste und 87,82 für die r-1-Zeile; der Hersteller hat das Ergebnis eingereicht und schrieb, dass LlamaIndex es noch nachprüfen müsse",
          "Kosten: Der Hersteller schätzt 0,003 bis 0,005 US-Dollar pro Seite an den Modellanbieter bei Standardeinstellungen",
          "Tempo: 20 bis 50 Sekunden pro Seite; der Hersteller nennt das selbst langsamer als Reducto"
        ],
        note: "Die Genauigkeit mit einem selbst gehosteten Modell wurde laut Hersteller nicht gemessen. Erwarten Sie diese Zahlen von einem lokalen Vision-Modell nicht, ohne es mit eigenen Seiten zu prüfen."
      },
      whoShouldUse: {
        id: 'who-should-use-readanydoc',
        title: 'Für wen ist ReadAnyDoc geeignet?',
        content: "Er passt zu Entwicklern, bei denen schwierige Seiten oder das Auslesen von Feldern wichtiger sind als die Menge.",
        subsections: [
          {
            title: 'Einen Blick wert, wenn Sie',
            list: [
              "jeden ausgelesenen Wert bis zur Stelle auf der Seite zurückverfolgen müssen",
              "mit Scans, Formularen oder mehrspaltigen Seiten arbeiten und pro Seite warten können",
              "bereits die Reducto-API nutzen und einen selbst betriebenen Server ausprobieren möchten"
            ]
          },
          {
            title: 'Eher nicht, wenn Sie',
            list: [
              "einen Parser brauchen, der ohne jede Konfiguration lokal arbeitet",
              "große Mengen verarbeiten, bei denen Sekunden pro Seite zählen",
              "ein Projekt mit langer Vorgeschichte brauchen"
            ]
          }
        ]
      },
      competitors: {
        id: 'competitors',
        title: 'Alternativen zu ReadAnyDoc',
        content: "**Diese Parser können mit eigenen Modellen arbeiten und sind einen Blick wert, wenn Sie keinen Vision-Modellserver betreiben möchten.** Siehe auch den [Vergleich lokaler PDF-Parser](/de/power-local-llm/local-pdf-parsers-compared).",
        itemHeadings: true,
        columns: [
          "Werkzeug",
          "Unterschied"
        ],
        rows: [
          {
            Werkzeug: "[Docling](/de/power-local-llm/docling-review)",
            Unterschied: "Eigene Layout- und Tabellenmodelle, MIT-Lizenz"
          },
          {
            Werkzeug: "[Marker](/de/power-local-llm/marker-review)",
            Unterschied: "Eigene Modelle mit optionalem LLM-Durchlauf; prüfen Sie die Lizenz der Modellgewichte"
          },
          {
            Werkzeug: "[MinerU](/de/power-local-llm/mineru-review)",
            Unterschied: "Eigene Pipeline und eigenes Vision-Modell unter einer eigenen Lizenz"
          },
          {
            Werkzeug: "[OpenDataLoader PDF](/de/power-local-llm/opendataloader-pdf-review)",
            Unterschied: "Liest nur PDF und liefert Begrenzungsrahmen"
          }
        ],
        note: "Den vollständigen Katalog finden Sie im [Verzeichnis lokaler LLM-Software](/de/directory)."
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: "Kann ich ReadAnyDoc mit Ollama nutzen?",
            a: "Ja, laut Dokumentation funktioniert jeder OpenAI-kompatible Server, auch Ollama. Das geladene Modell muss Bilder verarbeiten können."
          },
          {
            q: "Brauche ich eine GPU?",
            a: "Für ReadAnyDoc selbst nicht. Ein selbst gehostetes Vision-Modell braucht in der Regel eine."
          },
          {
            q: "Kann ein KI-Assistent ihn aufrufen?",
            a: "Ja, er bringt einen MCP-Server mit zwei Werkzeugen mit: parse_document und extract_fields."
          },
          {
            q: "Was passiert, wenn das gehostete Modell eine Seite ablehnt?",
            a: "Laut Hersteller wird in großen öffentlichen Benchmarks etwa 1 % der Seiten abgelehnt; standardmäßig wird dann reiner OCR-Text mit niedriger Konfidenz und einer Warnung im Ergebnis geliefert."
          }
        ]
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        links: [
          {
            url: "https://readanydoc.com",
            title: 'ReadAnyDoc',
            description: "Offizielle Website und Dokumentation"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc",
            title: 'arpitpatel25/ReadAnyDoc (GitHub)',
            description: "Quellcode, README und Apache-2.0-Lizenz"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/blob/main/BENCHMARKS.md",
            title: 'BENCHMARKS.md',
            description: "Benchmark-Ergebnisse und Methode des Herstellers"
          },
          {
            url: "https://readanydoc.com/docs/concepts/models/",
            title: 'ReadAnyDoc docs: models',
            description: "Konfigurierbare Modelle"
          },
          {
            url: "https://readanydoc.com/docs/use-cases/self-hosted-hipaa/",
            title: 'ReadAnyDoc docs: self-hosting',
            description: "Anleitung des Herstellers zum Selbsthosten"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13",
            title: 'ReadAnyDoc v0.4.13',
            description: "Neueste getaggte Version"
          }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          "[Lokale PDF-Parser im Vergleich](/de/power-local-llm/local-pdf-parsers-compared) — Formate, OCR und Lizenzen nebeneinander",
          "[Docling im Überblick](/de/power-local-llm/docling-review) — ein Parser, der mit eigenen Modellen arbeitet",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge"
        ]
      }
    }
  },
  fr: {
    designSkin: 'hub',
    heroImage: '/images/readanydoc-review-hero-fr.webp',
    theme: 'RAG & Document Chat',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-10',
    publishDate: '2026-12-10',
    dateModified: '2026-12-10',
    educationalLevel: "Intermediate",
    audience: "Développeurs qui veulent tirer du Markdown, des tableaux ou des champs typés de scans, de formulaires et de pages PDF difficiles, et qui peuvent choisir entre un modèle de vision hébergé et leur propre serveur",
    primaryTerm: "ReadAnyDoc",
    title: 'ReadAnyDoc : analyser des documents avec le modèle de vision de votre choix',
    seoTitle: 'Avis ReadAnyDoc : analyser des PDF avec un LLM de vision',
    intro: "ReadAnyDoc ([readanydoc.com](https://readanydoc.com), code sur [github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)) est un analyseur de documents en Python qui confie chaque page à un modèle de vision au lieu de s'appuyer uniquement sur ses propres modèles de mise en page et d'OCR. Voici ce qu'il renvoie, ce qui reste sur votre machine, comment l'installer et ce que ses scores publiés montrent ou non.",
    metaDescription: 'ReadAnyDoc est un analyseur Apache-2.0 qui lit les pages avec un LLM de vision, en cloud par défaut ou auto-hébergé. Ce qui reste local et les limites.',
    readTime: "6 min de lecture",
    targetKeywords: [
      "avis ReadAnyDoc",
      "ReadAnyDoc modèle local",
      "analyseur PDF avec LLM de vision",
      "alternative open source à Reducto",
      "PDF en Markdown avec Ollama"
    ],
    leadAnswerBlock: "**ReadAnyDoc est un analyseur open source qui transforme PDF, scans, photos et fichiers Office en Markdown, tableaux et champs typés, avec l'emplacement de chaque valeur sur la page.** Il n'est local que si vous le dirigez vers votre propre serveur de modèle : par défaut, il utilise Claude via l'API d'Anthropic.",
    quickAnswerTop: {
      fr: {
        question: "ReadAnyDoc fonctionne-t-il en local ?",
        answer: "Il le peut. La bibliothèque, le modèle de mise en page et l'OCR tournent sur votre machine, mais la lecture des pages revient au modèle de vision que vous configurez, et celui par défaut est hébergé.",
        bullets: [
          "Version actuelle : v0.4.13 ; dernière mise à jour du dépôt le " + formatDisplayDate('2026-12-10', 'fr') + "",
          "Étoiles GitHub : " + st.fr('readanydoc') + ", le projet est donc très jeune",
          "PromptQuorum ne l'a ni installé ni testé"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Points clés",
        anchor: 'tldr'
      },
      {
        label: "Qu'est-ce que ReadAnyDoc ?",
        anchor: 'what-is-readanydoc'
      },
      {
        label: "Ce qui reste sur votre machine et ce qui en sort",
        anchor: 'local-vs-cloud'
      },
      {
        label: "Installer ReadAnyDoc : les commandes",
        anchor: 'download-links'
      },
      {
        label: "Benchmarks et coût selon l'éditeur",
        anchor: 'benchmarks'
      },
      {
        label: "À qui s'adresse ReadAnyDoc ?",
        anchor: 'who-should-use-readanydoc'
      },
      {
        label: "Concurrents et alternatives",
        anchor: 'competitors'
      },
      {
        label: "Questions fréquentes",
        anchor: 'faq'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ReadAnyDoc envoie chaque page à un modèle de vision de votre choix et renvoie un texte structuré avec les positions."
          },
          {
            type: "plain-terms",
            text: "Imaginez un programme qui montre chaque page à une IA capable de voir, puis met la réponse au propre et note d'où vient chaque valeur. Vous décidez si ce modèle tourne chez un fournisseur ou sur votre ordinateur."
          }
        ],
        items: [
          "Gratuit sous licence Apache-2.0 ; un fournisseur de modèle hébergé vous facture chaque page",
          "Une installation entièrement locale demande plusieurs réglages, car les pages manuscrites ont leur propre modèle par défaut",
          "Les scores de précision de l'éditeur ont été mesurés avec Claude, pas avec un modèle local",
          "L'éditeur annonce 20 à 50 secondes par page avec le modèle par défaut"
        ]
      },
      overview: {
        id: 'what-is-readanydoc',
        title: "Qu'est-ce que ReadAnyDoc ?",
        content: "**ReadAnyDoc intègre un modèle de vision dans une chaîne d'analyse : un modèle de mise en page local repère les blocs, le modèle de vision lit la page, puis du code vérifie tableaux et totaux et ajoute les positions.**",
        items: [
          "Sortie : Markdown, blocs typés, tableaux ou les champs d'un schéma que vous définissez, chaque valeur avec son numéro de page et son cadre",
          "Utilisation : bibliothèque Python, ligne de commande, serveur MCP ou serveur HTTP reprenant l'API du service hébergé Reducto",
          "Auteur : Arpit Patel, qui a écrit à PromptQuorum au sujet du projet ; le README indique qu'il est développé par Unmute",
          "Modes : `engine` (par défaut, avec mise en page et contrôles) et `model-only` (une seule lecture par le modèle)"
        ]
      },
      localVsNetwork: {
        id: 'local-vs-cloud',
        title: 'Ce qui reste sur votre machine et ce qui en sort',
        content: "**La destination de vos pages dépend des modèles configurés.** Les lignes ci-dessous viennent de la documentation et du code source ; PromptQuorum n'a pas surveillé le trafic réseau.",
        itemHeadings: true,
        columns: [
          "Étape",
          "Où elle s'exécute"
        ],
        rows: [
          {
            "Étape": "Modèle de mise en page et OCR",
            "Où elle s'exécute": "Sur votre processeur (mode `engine`)"
          },
          {
            "Étape": "Lecture des pages, par défaut",
            "Où elle s'exécute": "API d'Anthropic : les images des pages quittent votre machine"
          },
          {
            "Étape": "Lecture des pages, serveur propre",
            "Où elle s'exécute": "vLLM, SGLang, Ollama ou LM Studio à l'adresse indiquée"
          },
          {
            "Étape": "Pages manuscrites, par défaut",
            "Où elle s'exécute": "Claude Sonnet via l'API d'Anthropic, réglé séparément du modèle de page"
          },
          {
            "Étape": "Premier lancement du moteur",
            "Où elle s'exécute": "Télécharge les poids de mise en page et d'OCR depuis Hugging Face"
          }
        ],
        items: [
          "En Python, définissez `model=\"openai_compatible:<model>@<url>\"` ainsi que `handwriting_model=None`, ou donnez aussi votre adresse locale au modèle d'écriture manuscrite",
          "Pour le serveur HTTP, vérifiez les trois réglages : `READANYDOC_READER`, `READANYDOC_HANDWRITING_READER` et `READANYDOC_TASK_LLM` (extraction)"
        ],
        note: "Le guide d'auto-hébergement de l'éditeur montre un exemple qui ne définit que le modèle de page. D'après notre lecture du code en v0.4.13, une page détectée comme manuscrite serait alors tout de même envoyée au modèle d'Anthropic. L'éditeur indique que rien n'est transmis au projet ReadAnyDoc et qu'il n'y a pas de télémétrie."
      },
      downloads: {
        id: 'download-links',
        title: 'Installer ReadAnyDoc : les commandes',
        content: "**Il n'existe pas d'installateur de bureau : il faut un terminal et Python 3.12 ou 3.13.**",
        columns: [
          "Option",
          "Commande ou lien"
        ],
        rows: [
          {
            Option: "Site web",
            "Commande ou lien": "[readanydoc.com](https://readanydoc.com)"
          },
          {
            Option: "Installation complète",
            "Commande ou lien": "`pip install \"readanydoc[engine]\"`"
          },
          {
            Option: "Installation modèle seul",
            "Commande ou lien": "`pip install readanydoc`"
          },
          {
            Option: "Code source et versions",
            "Commande ou lien": "[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)"
          },
          {
            Option: "Documentation",
            "Commande ou lien": "[readanydoc.com/docs](https://readanydoc.com/docs/)"
          }
        ],
        note: "Pour un modèle hébergé, vous définissez aussi votre propre clé d'API, par exemple `ANTHROPIC_API_KEY`. Nous n'avons pas trouvé de politique de confidentialité sur le site."
      },
      benchmarks: {
        id: 'benchmarks',
        title: "Benchmarks et coût selon l'éditeur",
        content: "**Tous les chiffres sur ReadAnyDoc proviennent des essais de l'éditeur avec des modèles Claude ; les résultats par page et les scripts sont dans le dépôt.**",
        items: [
          "olmOCR-bench (1 403 pages) : 85.4, contre 80.9 pour Reducto dans la comparaison de l'éditeur",
          "ParseBench 2 de LlamaIndex : 85.05 au total avec le lecteur de graphiques activé, contre 85.29 pour la ligne par défaut de Reducto au classement et 87.82 pour sa ligne r-1 ; l'éditeur a soumis le résultat et écrit que LlamaIndex devait encore le recalculer",
          "Coût : l'éditeur estime à 0.003 à 0.005 dollar par page la facture du fournisseur de modèle avec les réglages par défaut",
          "Vitesse : 20 à 50 secondes par page, ce que l'éditeur présente comme plus lent que Reducto"
        ],
        note: "Selon l'éditeur, la précision avec un modèle auto-hébergé n'a pas été mesurée. N'attendez pas ces chiffres d'un modèle de vision local sans le tester sur vos propres pages."
      },
      whoShouldUse: {
        id: 'who-should-use-readanydoc',
        title: "À qui s'adresse ReadAnyDoc ?",
        content: "Il convient aux développeurs pour qui les pages difficiles ou l'extraction de champs comptent plus que le volume.",
        subsections: [
          {
            title: 'À envisager si vous',
            list: [
              "devez relier chaque valeur extraite à un endroit de la page",
              "travaillez sur des scans, des formulaires ou des pages en colonnes et pouvez attendre à chaque page",
              "appelez déjà l'API de Reducto et voulez essayer un serveur géré par vous"
            ]
          },
          {
            title: 'Cherchez ailleurs si vous',
            list: [
              "voulez un analyseur local sans aucune configuration",
              "traitez de gros volumes où les secondes par page comptent",
              "avez besoin d'un projet avec un long historique"
            ]
          }
        ]
      },
      competitors: {
        id: 'competitors',
        title: 'Concurrents et alternatives',
        content: "**Ces analyseurs peuvent fonctionner avec leurs propres modèles et méritent un coup d'œil si vous ne voulez pas gérer un serveur de modèle de vision.** Voir aussi la [comparaison des analyseurs PDF locaux](/fr/power-local-llm/local-pdf-parsers-compared).",
        itemHeadings: true,
        columns: [
          "Outil",
          "Différence"
        ],
        rows: [
          {
            Outil: "[Docling](/fr/power-local-llm/docling-review)",
            "Différence": "Modèles de mise en page et de tableaux propres, licence MIT"
          },
          {
            Outil: "[Marker](/fr/power-local-llm/marker-review)",
            "Différence": "Modèles propres avec passe LLM facultative ; vérifiez la licence des poids"
          },
          {
            Outil: "[MinerU](/fr/power-local-llm/mineru-review)",
            "Différence": "Chaîne et modèle de vision propres, sous une licence spécifique"
          },
          {
            Outil: "[OpenDataLoader PDF](/fr/power-local-llm/opendataloader-pdf-review)",
            "Différence": "Lit uniquement le PDF et renvoie des cadres de position"
          }
        ],
        note: "Consultez l'[annuaire des logiciels LLM locaux](/fr/directory) pour le catalogue complet."
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: "Puis-je utiliser ReadAnyDoc avec Ollama ?",
            a: "Oui, selon la documentation : tout serveur compatible OpenAI convient, dont Ollama. Le modèle chargé doit accepter les images."
          },
          {
            q: "Faut-il un GPU ?",
            a: "Pas pour ReadAnyDoc lui-même. Un modèle de vision que vous hébergez en demandera généralement un."
          },
          {
            q: "Un assistant IA peut-il l'appeler ?",
            a: "Oui, il fournit un serveur MCP avec deux outils, parse_document et extract_fields."
          },
          {
            q: "Que se passe-t-il si le modèle hébergé refuse une page ?",
            a: "L'éditeur indique qu'environ 1 % des pages des grands benchmarks publics sont refusées ; par défaut, elles sont remplacées par le texte OCR brut, marqué à faible confiance, avec un avertissement."
          }
        ]
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: "https://readanydoc.com",
            title: 'ReadAnyDoc',
            description: "Site officiel et documentation"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc",
            title: 'arpitpatel25/ReadAnyDoc (GitHub)',
            description: "Code source, README et licence Apache-2.0"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/blob/main/BENCHMARKS.md",
            title: 'BENCHMARKS.md',
            description: "Résultats et méthode des benchmarks de l'éditeur"
          },
          {
            url: "https://readanydoc.com/docs/concepts/models/",
            title: 'ReadAnyDoc docs: models',
            description: "Modèles configurables"
          },
          {
            url: "https://readanydoc.com/docs/use-cases/self-hosted-hipaa/",
            title: 'ReadAnyDoc docs: self-hosting',
            description: "Guide d'auto-hébergement de l'éditeur"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13",
            title: 'ReadAnyDoc v0.4.13',
            description: "Dernière version publiée"
          }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          "[Analyseurs PDF locaux comparés](/fr/power-local-llm/local-pdf-parsers-compared) — formats, OCR et licences côte à côte",
          "[Présentation de Docling](/fr/power-local-llm/docling-review) — un analyseur qui utilise ses propres modèles",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale"
        ]
      }
    }
  },
  es: {
    designSkin: 'hub',
    heroImage: '/images/readanydoc-review-hero-es.webp',
    theme: 'RAG & Document Chat',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-10',
    publishDate: '2026-12-10',
    dateModified: '2026-12-10',
    educationalLevel: "Intermediate",
    audience: "Desarrolladores que necesitan Markdown, tablas o campos tipados de escaneos, formularios y páginas PDF difíciles, y pueden elegir entre un modelo de visión alojado o su propio servidor",
    primaryTerm: "ReadAnyDoc",
    title: 'Análisis de ReadAnyDoc: extraer documentos con el modelo de visión que elijas',
    seoTitle: 'ReadAnyDoc: análisis de PDF con tu propio LLM de visión',
    intro: "ReadAnyDoc ([readanydoc.com](https://readanydoc.com), código en [github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)) es un analizador de documentos en Python que entrega cada página a un modelo de visión en lugar de depender solo de modelos propios de maquetación y OCR. Aquí verás qué devuelve, qué se queda en tu equipo, cómo instalarlo y qué muestran y qué no sus resultados publicados.",
    metaDescription: 'ReadAnyDoc es un analizador Apache-2.0 que lee páginas con un LLM de visión, en la nube por defecto o autoalojado. Qué queda local, instalación y límites.',
    readTime: "6 min de lectura",
    targetKeywords: [
      "análisis ReadAnyDoc",
      "ReadAnyDoc modelo local",
      "analizador PDF con LLM de visión",
      "alternativa open source a Reducto",
      "PDF a Markdown con Ollama"
    ],
    leadAnswerBlock: "**ReadAnyDoc es un analizador de código abierto que convierte PDF, escaneos, fotos y archivos de Office en Markdown, tablas y campos tipados, con el lugar de la página de cada valor.** Solo es local si lo apuntas a tu propio servidor de modelos: de fábrica usa Claude a través de la API de Anthropic.",
    quickAnswerTop: {
      es: {
        question: "¿ReadAnyDoc funciona en local?",
        answer: "Puede. La biblioteca, el modelo de maquetación y el OCR se ejecutan en tu equipo, pero la lectura de las páginas la hace el modelo de visión que configures, y el predeterminado está alojado.",
        bullets: [
          "Versión actual: v0.4.13; última actualización del repositorio el " + formatDisplayDate('2026-12-10', 'es') + "",
          "Estrellas en GitHub: " + st.es('readanydoc') + ", así que es un proyecto muy joven",
          "PromptQuorum no lo ha instalado ni probado"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Puntos clave",
        anchor: 'tldr'
      },
      {
        label: "¿Qué es ReadAnyDoc?",
        anchor: 'what-is-readanydoc'
      },
      {
        label: "Qué se queda en tu equipo y qué no",
        anchor: 'local-vs-cloud'
      },
      {
        label: "Cómo instalar ReadAnyDoc: comandos",
        anchor: 'download-links'
      },
      {
        label: "Benchmarks y coste según el creador",
        anchor: 'benchmarks'
      },
      {
        label: "¿Para quién es ReadAnyDoc?",
        anchor: 'who-should-use-readanydoc'
      },
      {
        label: "Competidores y alternativas",
        anchor: 'competitors'
      },
      {
        label: "Preguntas frecuentes",
        anchor: 'faq'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ReadAnyDoc envía cada página a un modelo de visión que tú eliges y devuelve texto estructurado con posiciones."
          },
          {
            type: "plain-terms",
            text: "Piensa en un programa que enseña cada página a una IA capaz de ver, ordena la respuesta y anota de dónde salió cada valor. Tú decides si ese modelo funciona en una empresa o en tu propio equipo."
          }
        ],
        items: [
          "Gratis bajo licencia Apache-2.0; un proveedor de modelos alojado te cobra por página",
          "Un uso totalmente local requiere más de un ajuste, porque las páginas manuscritas tienen su propio modelo predeterminado",
          "Las cifras de precisión del creador se midieron con Claude, no con un modelo local",
          "El creador indica de 20 a 50 segundos por página con el modelo predeterminado"
        ]
      },
      overview: {
        id: 'what-is-readanydoc',
        title: '¿Qué es ReadAnyDoc?',
        content: "**ReadAnyDoc rodea un modelo de visión con un proceso de análisis: un modelo local de maquetación encuentra los bloques, el modelo de visión lee la página y el código comprueba tablas y totales y añade posiciones.**",
        items: [
          "Salida: Markdown, bloques tipados, tablas o los campos de un esquema que definas, cada valor con número de página y recuadro",
          "Formas de uso: biblioteca de Python, línea de comandos, servidor MCP o servidor HTTP que sigue la API del servicio alojado Reducto",
          "Creador: Arpit Patel, que escribió a PromptQuorum sobre el proyecto; el README dice que lo desarrolla Unmute",
          "Modos: `engine` (predeterminado, con maquetación y comprobaciones) y `model-only` (una sola lectura del modelo por página)"
        ]
      },
      localVsNetwork: {
        id: 'local-vs-cloud',
        title: 'Qué se queda en tu equipo y qué no',
        content: "**A dónde van tus páginas depende de los modelos que configures.** Las filas siguientes salen de la documentación y el código fuente del proyecto; PromptQuorum no monitorizó el tráfico de red.",
        itemHeadings: true,
        columns: [
          "Paso",
          "Dónde se ejecuta"
        ],
        rows: [
          {
            Paso: "Modelo de maquetación y OCR",
            "Dónde se ejecuta": "En tu CPU (modo `engine`)"
          },
          {
            Paso: "Lectura de páginas, predeterminada",
            "Dónde se ejecuta": "API de Anthropic: las imágenes de las páginas salen de tu equipo"
          },
          {
            Paso: "Lectura de páginas, servidor propio",
            "Dónde se ejecuta": "vLLM, SGLang, Ollama o LM Studio en la dirección que indiques"
          },
          {
            Paso: "Páginas manuscritas, predeterminado",
            "Dónde se ejecuta": "Claude Sonnet vía la API de Anthropic, configurado aparte del modelo de página"
          },
          {
            Paso: "Primera ejecución del motor",
            "Dónde se ejecuta": "Descarga de Hugging Face los pesos de maquetación y OCR"
          }
        ],
        items: [
          "En Python, define `model=\"openai_compatible:<model>@<url>\"` y además `handwriting_model=None`, o da también tu dirección local al modelo de escritura manual",
          "En el servidor HTTP, revisa los tres ajustes: `READANYDOC_READER`, `READANYDOC_HANDWRITING_READER` y `READANYDOC_TASK_LLM` (extracción)"
        ],
        note: "La guía de autoalojamiento del creador muestra un ejemplo que solo define el modelo de página. Según nuestra lectura del código en v0.4.13, en ese caso una página detectada como manuscrita se enviaría igualmente al modelo de Anthropic. El creador afirma que no se envía nada al proyecto ReadAnyDoc y que no hay telemetría."
      },
      downloads: {
        id: 'download-links',
        title: 'Cómo instalar ReadAnyDoc: comandos',
        content: "**No hay instalador de escritorio: necesitas una terminal y Python 3.12 o 3.13.**",
        columns: [
          "Opción",
          "Comando o enlace"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Comando o enlace": "[readanydoc.com](https://readanydoc.com)"
          },
          {
            "Opción": "Instalación completa",
            "Comando o enlace": "`pip install \"readanydoc[engine]\"`"
          },
          {
            "Opción": "Instalación solo con modelo",
            "Comando o enlace": "`pip install readanydoc`"
          },
          {
            "Opción": "Código y versiones",
            "Comando o enlace": "[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)"
          },
          {
            "Opción": "Documentación",
            "Comando o enlace": "[readanydoc.com/docs](https://readanydoc.com/docs/)"
          }
        ],
        note: "Para un modelo alojado también configuras tu propia clave de API, por ejemplo `ANTHROPIC_API_KEY`. No encontramos una política de privacidad en el sitio web."
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Benchmarks y coste según el creador',
        content: "**Todas las cifras de ReadAnyDoc proceden de pruebas del propio creador con modelos Claude; los resultados por página y los scripts están en el repositorio.**",
        items: [
          "olmOCR-bench (1,403 páginas): 85.4, frente a 80.9 de Reducto en la comparación del creador",
          "ParseBench 2 de LlamaIndex: 85.05 en total con el lector de gráficos activado, frente a 85.29 de la fila predeterminada de Reducto en la clasificación y 87.82 de su fila r-1; el creador envió el resultado y escribió que LlamaIndex aún debía volver a puntuarlo",
          "Coste: el creador estima de 0.003 a 0.005 dólares por página pagados al proveedor del modelo con los ajustes predeterminados",
          "Velocidad: de 20 a 50 segundos por página, algo que el creador reconoce como más lento que Reducto"
        ],
        note: "Según el creador, la precisión con un modelo autoalojado no se ha medido. No esperes estas cifras de un modelo de visión local sin probarlo con tus propias páginas."
      },
      whoShouldUse: {
        id: 'who-should-use-readanydoc',
        title: '¿Para quién es ReadAnyDoc?',
        content: "Encaja con desarrolladores cuyo problema son las páginas difíciles o la extracción de campos más que el volumen.",
        subsections: [
          {
            title: 'Valóralo si',
            list: [
              "Necesitas rastrear cada valor extraído hasta un punto de la página",
              "Trabajas con escaneos, formularios o páginas a varias columnas y puedes esperar en cada página",
              "Ya usas la API de Reducto y quieres probar un servidor propio"
            ]
          },
          {
            title: 'Busca otra opción si',
            list: [
              "Necesitas un analizador local sin ninguna configuración",
              "Procesas grandes volúmenes donde importan los segundos por página",
              "Necesitas un proyecto con una larga trayectoria"
            ]
          }
        ]
      },
      competitors: {
        id: 'competitors',
        title: 'Competidores y alternativas',
        content: "**Estos analizadores pueden funcionar con sus propios modelos, así que merecen un vistazo si no quieres mantener un servidor de modelos de visión.** Consulta también la [comparativa de analizadores PDF locales](/es/power-local-llm/local-pdf-parsers-compared).",
        itemHeadings: true,
        columns: [
          "Herramienta",
          "En qué se diferencia"
        ],
        rows: [
          {
            Herramienta: "[Docling](/es/power-local-llm/docling-review)",
            "En qué se diferencia": "Modelos propios de maquetación y tablas, licencia MIT"
          },
          {
            Herramienta: "[Marker](/es/power-local-llm/marker-review)",
            "En qué se diferencia": "Modelos propios con una pasada opcional de LLM; revisa la licencia de los pesos"
          },
          {
            Herramienta: "[MinerU](/es/power-local-llm/mineru-review)",
            "En qué se diferencia": "Proceso y modelo de visión propios, con una licencia particular"
          },
          {
            Herramienta: "[OpenDataLoader PDF](/es/power-local-llm/opendataloader-pdf-review)",
            "En qué se diferencia": "Solo lee PDF y devuelve recuadros de posición"
          }
        ],
        note: "Consulta el [directorio de software LLM local](/es/directory) para ver el catálogo completo."
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: "¿Puedo usar ReadAnyDoc con Ollama?",
            a: "Sí, según la documentación: sirve cualquier servidor compatible con OpenAI, incluido Ollama. El modelo cargado debe aceptar imágenes."
          },
          {
            q: "¿Necesito una GPU?",
            a: "Para ReadAnyDoc en sí, no. Un modelo de visión que alojes tú normalmente la pedirá."
          },
          {
            q: "¿Puede usarlo un asistente de IA?",
            a: "Sí, incluye un servidor MCP con dos herramientas, parse_document y extract_fields."
          },
          {
            q: "¿Qué pasa si el modelo alojado rechaza una página?",
            a: "El creador indica que se rechaza alrededor del 1 % de las páginas en grandes benchmarks públicos; por defecto se sustituyen por texto OCR sin más, marcado con baja confianza y con un aviso en el resultado."
          }
        ]
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        links: [
          {
            url: "https://readanydoc.com",
            title: 'ReadAnyDoc',
            description: "Sitio oficial y documentación"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc",
            title: 'arpitpatel25/ReadAnyDoc (GitHub)',
            description: "Código fuente, README y licencia Apache-2.0"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/blob/main/BENCHMARKS.md",
            title: 'BENCHMARKS.md',
            description: "Resultados y método de los benchmarks del creador"
          },
          {
            url: "https://readanydoc.com/docs/concepts/models/",
            title: 'ReadAnyDoc docs: models',
            description: "Modelos configurables"
          },
          {
            url: "https://readanydoc.com/docs/use-cases/self-hosted-hipaa/",
            title: 'ReadAnyDoc docs: self-hosting',
            description: "Guía de autoalojamiento del creador"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13",
            title: 'ReadAnyDoc v0.4.13',
            description: "Última versión publicada"
          }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          "[Analizadores PDF locales comparados](/es/power-local-llm/local-pdf-parsers-compared) — formatos, OCR y licencias lado a lado",
          "[Análisis de Docling](/es/power-local-llm/docling-review) — un analizador que funciona con sus propios modelos",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local"
        ]
      }
    }
  },
  pt: {
    designSkin: 'hub',
    heroImage: '/images/readanydoc-review-hero-pt.webp',
    theme: 'RAG & Document Chat',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-10',
    publishDate: '2026-12-10',
    dateModified: '2026-12-10',
    educationalLevel: "Intermediate",
    audience: "Desenvolvedores que precisam de Markdown, tabelas ou campos tipados a partir de digitalizações, formulários e páginas PDF difíceis, e podem escolher entre um modelo de visão hospedado ou o próprio servidor",
    primaryTerm: "ReadAnyDoc",
    title: 'Análise do ReadAnyDoc: leitura de documentos com o modelo de visão que você escolher',
    seoTitle: 'ReadAnyDoc: análise de PDF com seu próprio LLM de visão',
    intro: "O ReadAnyDoc ([readanydoc.com](https://readanydoc.com), código em [github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)) é um parser de documentos em Python que entrega cada página a um modelo de visão, em vez de depender só de modelos próprios de layout e OCR. Veja o que ele retorna, o que fica no seu computador, como instalar e o que os resultados publicados mostram ou não.",
    metaDescription: 'ReadAnyDoc é um parser Apache-2.0 que lê páginas com um LLM de visão, na nuvem por padrão ou auto-hospedado. O que fica local, instalação e limites.',
    readTime: "6 min de leitura",
    targetKeywords: [
      "análise ReadAnyDoc",
      "ReadAnyDoc modelo local",
      "parser de PDF com LLM de visão",
      "alternativa open source ao Reducto",
      "PDF para Markdown com Ollama"
    ],
    leadAnswerBlock: "**O ReadAnyDoc é um parser de código aberto que transforma PDFs, digitalizações, fotos e arquivos do Office em Markdown, tabelas e campos tipados, com o local de cada valor na página.** Ele só é local se você apontá-lo para o seu próprio servidor de modelos: por padrão, usa o Claude pela API da Anthropic.",
    quickAnswerTop: {
      pt: {
        question: "O ReadAnyDoc roda localmente?",
        answer: "Pode rodar. A biblioteca, o modelo de layout e o OCR rodam no seu computador, mas a leitura das páginas vai para o modelo de visão que você configurar, e o padrão é hospedado.",
        bullets: [
          "Versão atual: v0.4.13; última atualização do repositório em " + formatDisplayDate('2026-12-10', 'pt') + "",
          "Estrelas no GitHub: " + st.pt('readanydoc') + ", ou seja, é um projeto bem novo",
          "O PromptQuorum não instalou nem testou a ferramenta"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Pontos principais",
        anchor: 'tldr'
      },
      {
        label: "O que é o ReadAnyDoc?",
        anchor: 'what-is-readanydoc'
      },
      {
        label: "O que fica no seu computador e o que sai",
        anchor: 'local-vs-cloud'
      },
      {
        label: "Como instalar o ReadAnyDoc: comandos",
        anchor: 'download-links'
      },
      {
        label: "Benchmarks e custo segundo o criador",
        anchor: 'benchmarks'
      },
      {
        label: "Para quem é o ReadAnyDoc?",
        anchor: 'who-should-use-readanydoc'
      },
      {
        label: "Concorrentes e alternativas",
        anchor: 'competitors'
      },
      {
        label: "Perguntas frequentes",
        anchor: 'faq'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O ReadAnyDoc envia cada página a um modelo de visão à sua escolha e devolve texto estruturado com posições."
          },
          {
            type: "plain-terms",
            text: "Pense em um programa que mostra cada página a uma IA que consegue enxergar, organiza a resposta e anota de onde veio cada valor. Você decide se esse modelo roda em uma empresa ou no seu próprio computador."
          }
        ],
        items: [
          "Gratuito sob a licença Apache-2.0; um provedor de modelo hospedado cobra você por página",
          "Um uso totalmente local exige mais de uma configuração, porque páginas manuscritas têm um modelo padrão próprio",
          "As notas de precisão do criador foram medidas com o Claude, não com um modelo local",
          "O criador informa de 20 a 50 segundos por página com o modelo padrão"
        ]
      },
      overview: {
        id: 'what-is-readanydoc',
        title: 'O que é o ReadAnyDoc?',
        content: "**O ReadAnyDoc coloca um modelo de visão dentro de um pipeline: um modelo local de layout encontra os blocos, o modelo de visão lê a página e o código confere tabelas e totais e acrescenta as posições.**",
        items: [
          "Saída: Markdown, blocos tipados, tabelas ou os campos de um esquema que você define, cada valor com número da página e caixa",
          "Formas de uso: biblioteca Python, linha de comando, servidor MCP ou servidor HTTP que segue a API do serviço hospedado Reducto",
          "Criador: Arpit Patel, que escreveu ao PromptQuorum sobre o projeto; o README diz que ele é desenvolvido pela Unmute",
          "Modos: `engine` (padrão, com layout e verificações) e `model-only` (uma leitura do modelo por página)"
        ]
      },
      localVsNetwork: {
        id: 'local-vs-cloud',
        title: 'O que fica no seu computador e o que sai',
        content: "**Para onde vão suas páginas depende dos modelos configurados.** As linhas abaixo vêm da documentação e do código-fonte do projeto; o PromptQuorum não monitorou o tráfego de rede.",
        itemHeadings: true,
        columns: [
          "Etapa",
          "Onde roda"
        ],
        rows: [
          {
            Etapa: "Modelo de layout e OCR",
            "Onde roda": "Na sua CPU (modo `engine`)"
          },
          {
            Etapa: "Leitura das páginas, padrão",
            "Onde roda": "API da Anthropic: as imagens das páginas saem do seu computador"
          },
          {
            Etapa: "Leitura das páginas, servidor próprio",
            "Onde roda": "vLLM, SGLang, Ollama ou LM Studio no endereço que você informar"
          },
          {
            Etapa: "Páginas manuscritas, padrão",
            "Onde roda": "Claude Sonnet pela API da Anthropic, configurado separadamente do modelo de página"
          },
          {
            Etapa: "Primeira execução do motor",
            "Onde roda": "Baixa os pesos de layout e OCR do Hugging Face"
          }
        ],
        items: [
          "Em Python, defina `model=\"openai_compatible:<model>@<url>\"` e também `handwriting_model=None`, ou informe seu endereço local também ao modelo de manuscrito",
          "No servidor HTTP, confira as três configurações: `READANYDOC_READER`, `READANYDOC_HANDWRITING_READER` e `READANYDOC_TASK_LLM` (extração)"
        ],
        note: "O guia de auto-hospedagem do criador mostra um exemplo que define apenas o modelo de página. Pela nossa leitura do código na v0.4.13, nesse caso uma página detectada como manuscrita ainda seria enviada ao modelo da Anthropic. O criador afirma que nada é enviado ao projeto ReadAnyDoc e que não há telemetria."
      },
      downloads: {
        id: 'download-links',
        title: 'Como instalar o ReadAnyDoc: comandos',
        content: "**Não há instalador para desktop: você precisa de um terminal e do Python 3.12 ou 3.13.**",
        columns: [
          "Opção",
          "Comando ou link"
        ],
        rows: [
          {
            "Opção": "Site",
            "Comando ou link": "[readanydoc.com](https://readanydoc.com)"
          },
          {
            "Opção": "Instalação completa",
            "Comando ou link": "`pip install \"readanydoc[engine]\"`"
          },
          {
            "Opção": "Instalação só com modelo",
            "Comando ou link": "`pip install readanydoc`"
          },
          {
            "Opção": "Código e versões",
            "Comando ou link": "[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)"
          },
          {
            "Opção": "Documentação",
            "Comando ou link": "[readanydoc.com/docs](https://readanydoc.com/docs/)"
          }
        ],
        note: "Para um modelo hospedado, você também configura sua própria chave de API, por exemplo `ANTHROPIC_API_KEY`. Não encontramos uma política de privacidade no site."
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Benchmarks e custo segundo o criador',
        content: "**Todos os números do ReadAnyDoc vêm de testes do próprio criador com modelos Claude; os resultados por página e os scripts estão no repositório.**",
        items: [
          "olmOCR-bench (1,403 páginas): 85.4, contra 80.9 do Reducto na comparação do criador",
          "ParseBench 2 da LlamaIndex: 85.05 no geral com o leitor de gráficos ligado, contra 85.29 da linha padrão do Reducto no ranking e 87.82 da linha r-1; o criador enviou o resultado e escreveu que a LlamaIndex ainda precisava recalculá-lo",
          "Custo: o criador estima de US$ 0.003 a US$ 0.005 por página pagos ao provedor do modelo com as configurações padrão",
          "Velocidade: de 20 a 50 segundos por página, o que o próprio criador aponta como mais lento que o Reducto"
        ],
        note: "Segundo o criador, a precisão com um modelo auto-hospedado não foi medida. Não espere esses números de um modelo de visão local sem testar com suas próprias páginas."
      },
      whoShouldUse: {
        id: 'who-should-use-readanydoc',
        title: 'Para quem é o ReadAnyDoc?',
        content: "Ele combina com desenvolvedores cujo problema são páginas difíceis ou extração de campos, mais do que volume.",
        subsections: [
          {
            title: 'Considere se você',
            list: [
              "Precisa rastrear cada valor extraído até um ponto da página",
              "Trabalha com digitalizações, formulários ou páginas em colunas e pode esperar a cada página",
              "Já usa a API do Reducto e quer testar um servidor próprio"
            ]
          },
          {
            title: 'Procure outra opção se você',
            list: [
              "Precisa de um parser local sem nenhuma configuração",
              "Processa grandes volumes em que os segundos por página importam",
              "Precisa de um projeto com um longo histórico"
            ]
          }
        ]
      },
      competitors: {
        id: 'competitors',
        title: 'Concorrentes e alternativas',
        content: "**Estes parsers podem trabalhar com modelos próprios, então vale conhecê-los se você não quer manter um servidor de modelo de visão.** Veja também a [comparação de parsers de PDF locais](/pt/power-local-llm/local-pdf-parsers-compared).",
        itemHeadings: true,
        columns: [
          "Ferramenta",
          "Diferença"
        ],
        rows: [
          {
            Ferramenta: "[Docling](/pt/power-local-llm/docling-review)",
            "Diferença": "Modelos próprios de layout e tabelas, licença MIT"
          },
          {
            Ferramenta: "[Marker](/pt/power-local-llm/marker-review)",
            "Diferença": "Modelos próprios com uma passagem opcional por LLM; confira a licença dos pesos"
          },
          {
            Ferramenta: "[MinerU](/pt/power-local-llm/mineru-review)",
            "Diferença": "Pipeline e modelo de visão próprios, sob uma licença específica"
          },
          {
            Ferramenta: "[OpenDataLoader PDF](/pt/power-local-llm/opendataloader-pdf-review)",
            "Diferença": "Lê somente PDF e retorna caixas delimitadoras"
          }
        ],
        note: "Veja o [diretório de software LLM local](/pt/directory) para o catálogo completo."
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: "Posso usar o ReadAnyDoc com o Ollama?",
            a: "Sim, segundo a documentação: qualquer servidor compatível com OpenAI funciona, inclusive o Ollama. O modelo carregado precisa aceitar imagens."
          },
          {
            q: "Preciso de GPU?",
            a: "Para o ReadAnyDoc em si, não. Um modelo de visão hospedado por você normalmente vai precisar."
          },
          {
            q: "Um assistente de IA pode usá-lo?",
            a: "Sim, ele inclui um servidor MCP com duas ferramentas, parse_document e extract_fields."
          },
          {
            q: "O que acontece se o modelo hospedado recusar uma página?",
            a: "O criador diz que cerca de 1% das páginas em grandes benchmarks públicos é recusada; por padrão, elas passam para o texto simples do OCR, marcado com baixa confiança e com um aviso no resultado."
          }
        ]
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        links: [
          {
            url: "https://readanydoc.com",
            title: 'ReadAnyDoc',
            description: "Site oficial e documentação"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc",
            title: 'arpitpatel25/ReadAnyDoc (GitHub)',
            description: "Código-fonte, README e licença Apache-2.0"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/blob/main/BENCHMARKS.md",
            title: 'BENCHMARKS.md',
            description: "Resultados e método dos benchmarks do criador"
          },
          {
            url: "https://readanydoc.com/docs/concepts/models/",
            title: 'ReadAnyDoc docs: models',
            description: "Modelos configuráveis"
          },
          {
            url: "https://readanydoc.com/docs/use-cases/self-hosted-hipaa/",
            title: 'ReadAnyDoc docs: self-hosting',
            description: "Guia de auto-hospedagem do criador"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13",
            title: 'ReadAnyDoc v0.4.13',
            description: "Última versão publicada"
          }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          "[Parsers de PDF locais comparados](/pt/power-local-llm/local-pdf-parsers-compared) — formatos, OCR e licenças lado a lado",
          "[Análise do Docling](/pt/power-local-llm/docling-review) — um parser que roda com modelos próprios",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local"
        ]
      }
    }
  },
  ja: {
    designSkin: 'hub',
    heroImage: '/images/readanydoc-review-hero-ja.webp',
    theme: 'RAG & Document Chat',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-10',
    publishDate: '2026-12-10',
    dateModified: '2026-12-10',
    educationalLevel: "Intermediate",
    audience: "スキャン、帳票、読みにくいPDFページからMarkdown・表・型付き項目を取り出したく、クラウドの視覚モデルか自前のモデルサーバーを選べる開発者",
    primaryTerm: "ReadAnyDoc",
    title: 'ReadAnyDocレビュー：好きな視覚モデルで文書を解析する',
    seoTitle: 'ReadAnyDocレビュー：視覚LLMで読むPDF解析ツール',
    intro: "ReadAnyDoc（[readanydoc.com](https://readanydoc.com)、ソースは[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)）は、独自のレイアウトモデルやOCRだけに頼らず、各ページを視覚モデルに読ませるPython製の文書パーサーです。出力内容、手元のマシンに残る処理、導入方法、公開スコアから分かることと分からないことを説明します。",
    metaDescription: 'ReadAnyDocは視覚LLMでページを読むApache-2.0の文書パーサー。標準はクラウド、自前サーバーも可能。ローカルに残る範囲、導入方法、ベンチマークと制約を解説します。',
    readTime: "6分で読める",
    targetKeywords: [
      "ReadAnyDoc レビュー",
      "ReadAnyDoc ローカルモデル",
      "視覚LLM PDFパーサー",
      "Reducto オープンソース代替",
      "Ollama PDF Markdown変換"
    ],
    leadAnswerBlock: "**ReadAnyDocは、PDF・スキャン・写真・OfficeファイルをMarkdown・表・型付き項目に変換し、各値のページ上の位置も返すオープンソースのパーサーです。** ローカルで動くのは自前のモデルサーバーを指定した場合だけで、初期設定ではAnthropicのAPI経由でClaudeを使います。",
    quickAnswerTop: {
      ja: {
        question: "ReadAnyDocはローカルで動きますか？",
        answer: "可能です。ライブラリ、レイアウトモデル、OCRは手元で動きますが、ページの読み取りは設定した視覚モデルが担当し、標準のモデルはクラウド側にあります。",
        bullets: [
          "現行版はv0.4.13、リポジトリの最終更新は" + formatDisplayDate('2026-12-10', 'ja') + "",
          "GitHubスター数は" + st.ja('readanydoc') + "で、非常に新しいプロジェクトです",
          "PromptQuorumは導入も動作確認もしていません"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "重要ポイント",
        anchor: 'tldr'
      },
      {
        label: "ReadAnyDocとは",
        anchor: 'what-is-readanydoc'
      },
      {
        label: "手元に残るもの、外に出るもの",
        anchor: 'local-vs-cloud'
      },
      {
        label: "ReadAnyDocの導入コマンド",
        anchor: 'download-links'
      },
      {
        label: "ベンチマークと費用（開発者の公表値）",
        anchor: 'benchmarks'
      },
      {
        label: "ReadAnyDocが向いている人",
        anchor: 'who-should-use-readanydoc'
      },
      {
        label: "競合ツールと代替候補",
        anchor: 'competitors'
      },
      {
        label: "よくある質問",
        anchor: 'faq'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ReadAnyDocは各ページを任意の視覚モデルに送り、位置情報付きの構造化テキストを返します。"
          },
          {
            type: "plain-terms",
            text: "「画像が読めるAIに各ページを見せ、答えを整理して、各値がどこにあったかを記録するプログラム」と考えてください。そのAIを企業のサーバーで動かすか自分のPCで動かすかは、あなたが決めます。"
          }
        ],
        items: [
          "Apache-2.0で無料。クラウドのモデルを使う場合はページごとの料金がかかります",
          "完全ローカルには複数の設定が必要です。手書きページには別の標準モデルがあるためです",
          "開発者が示す精度はClaudeで測定したもので、ローカルモデルの値ではありません",
          "開発者によると、標準モデルでは1ページに20〜50秒かかります"
        ]
      },
      overview: {
        id: 'what-is-readanydoc',
        title: 'ReadAnyDocとは',
        content: "**ReadAnyDocは視覚モデルを解析パイプラインに組み込みます。ローカルのレイアウトモデルがブロックを検出し、視覚モデルがページを読み、プログラムが表と合計を確認して位置を付与します。**",
        items: [
          "出力：Markdown、型付きブロック、表、または自分で定義したスキーマの項目。各値にページ番号と枠が付きます",
          "使い方：Pythonライブラリ、コマンドライン、MCPサーバー、またはクラウドサービスReductoのAPIに準じたHTTPサーバー",
          "開発者：PromptQuorumに本プロジェクトを紹介したArpit Patel氏。READMEにはUnmuteが開発とあります",
          "モード：`engine`（標準、レイアウト解析と検査あり）と`model-only`（1ページにつきモデル読み取り1回）"
        ]
      },
      localVsNetwork: {
        id: 'local-vs-cloud',
        title: '手元に残るもの、外に出るもの',
        content: "**ページの送り先は設定したモデルで決まります。** 下の表はプロジェクトの文書とソースコードに基づきます。PromptQuorumは通信を監視していません。",
        itemHeadings: true,
        columns: [
          "処理",
          "実行場所"
        ],
        rows: [
          {
            "処理": "レイアウトモデルとOCR",
            "実行場所": "手元のCPU（`engine`モード）"
          },
          {
            "処理": "ページ読み取り（標準）",
            "実行場所": "AnthropicのAPI。ページ画像が外部に送られます"
          },
          {
            "処理": "ページ読み取り（自前サーバー）",
            "実行場所": "指定したアドレスのvLLM、SGLang、Ollama、LM Studio"
          },
          {
            "処理": "手書きページ（標準）",
            "実行場所": "AnthropicのAPI経由のClaude Sonnet。ページ用モデルとは別設定です"
          },
          {
            "処理": "engineの初回実行",
            "実行場所": "Hugging FaceからレイアウトとOCRの重みをダウンロード"
          }
        ],
        items: [
          "Pythonでは`model=\"openai_compatible:<model>@<url>\"`に加えて`handwriting_model=None`を指定するか、手書き用モデルにもローカルのアドレスを指定します",
          "HTTPサーバーでは`READANYDOC_READER`、`READANYDOC_HANDWRITING_READER`、`READANYDOC_TASK_LLM`（抽出用）の3つを確認します"
        ],
        note: "開発者のセルフホスト手順の例は、ページ用モデルしか指定していません。v0.4.13のコードを読む限り、その場合でも手書きと判定されたページはAnthropicのモデルに送られます。開発者は、ReadAnyDocプロジェクトには何も送られず、テレメトリもないと説明しています。"
      },
      downloads: {
        id: 'download-links',
        title: 'ReadAnyDocの導入コマンド',
        content: "**デスクトップ用インストーラーはありません。ターミナルとPython 3.12または3.13が必要です。**",
        columns: [
          "項目",
          "コマンドまたはリンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "コマンドまたはリンク": "[readanydoc.com](https://readanydoc.com)"
          },
          {
            "項目": "フル版の導入",
            "コマンドまたはリンク": "`pip install \"readanydoc[engine]\"`"
          },
          {
            "項目": "モデルのみ版の導入",
            "コマンドまたはリンク": "`pip install readanydoc`"
          },
          {
            "項目": "ソースとリリース",
            "コマンドまたはリンク": "[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)"
          },
          {
            "項目": "ドキュメント",
            "コマンドまたはリンク": "[readanydoc.com/docs](https://readanydoc.com/docs/)"
          }
        ],
        note: "クラウドのモデルを使う場合は、`ANTHROPIC_API_KEY`などの自分のAPIキーも設定します。公式サイトにプライバシーポリシーのページは見つかりませんでした。"
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'ベンチマークと費用（開発者の公表値）',
        content: "**以下のReadAnyDocの数値は、開発者自身がClaudeモデルで測定したものです。ページごとの結果とスクリプトはリポジトリにあります。**",
        items: [
          "olmOCR-bench（1,403ページ）：85.4。開発者の比較ではReductoは80.9",
          "LlamaIndexのParseBench 2：グラフ読み取りを有効にして総合85.05。リーダーボード上のReducto標準の行は85.29、r-1の行は87.82。開発者は結果を提出済みで、LlamaIndexによる再採点はまだこれからと記載していました",
          "費用：開発者の見積もりでは、標準設定でモデル提供元への支払いは1ページ0.003〜0.005ドル",
          "速度：1ページ20〜50秒。開発者自身がReductoより遅いと述べています"
        ],
        note: "開発者によると、セルフホストしたモデルでの精度は測定されていません。自分のページで試さないまま、ローカルの視覚モデルに同じ数値を期待しないでください。"
      },
      whoShouldUse: {
        id: 'who-should-use-readanydoc',
        title: 'ReadAnyDocが向いている人',
        content: "大量処理よりも、読みにくいページや項目抽出が課題の開発者に向いています。",
        subsections: [
          {
            title: '検討する価値がある場合',
            list: [
              "抽出した各値をページ上の位置までたどりたい",
              "スキャン、帳票、段組みページを扱い、1ページごとの待ち時間を許容できる",
              "すでにReductoのAPIを使っていて、自分で運用するサーバーを試したい"
            ]
          },
          {
            title: '別の選択肢がよい場合',
            list: [
              "設定なしでローカルに動くパーサーが必要",
              "大量処理で1ページの秒数が重要",
              "長い実績のあるプロジェクトが必要"
            ]
          }
        ]
      },
      competitors: {
        id: 'competitors',
        title: '競合ツールと代替候補',
        content: "**次のパーサーは独自のモデルで動かせるため、視覚モデルのサーバーを運用したくない場合の候補です。** [ローカルPDFパーサー比較](/ja/power-local-llm/local-pdf-parsers-compared)もご覧ください。",
        itemHeadings: true,
        columns: [
          "ツール",
          "違い"
        ],
        rows: [
          {
            "ツール": "[Docling](/ja/power-local-llm/docling-review)",
            "違い": "独自のレイアウト・表モデル、MITライセンス"
          },
          {
            "ツール": "[Marker](/ja/power-local-llm/marker-review)",
            "違い": "独自モデルと任意のLLM処理。モデル重みのライセンスを要確認"
          },
          {
            "ツール": "[MinerU](/ja/power-local-llm/mineru-review)",
            "違い": "独自のパイプラインと視覚モデル。独自ライセンス"
          },
          {
            "ツール": "[OpenDataLoader PDF](/ja/power-local-llm/opendataloader-pdf-review)",
            "違い": "入力はPDFのみで、バウンディングボックスを返す"
          }
        ],
        note: "全ツールは[ローカルLLMソフトウェア一覧](/ja/directory)をご覧ください。"
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: "Ollamaと一緒に使えますか？",
            a: "はい。ドキュメントによると、Ollamaを含むOpenAI互換サーバーならどれでも使えます。読み込むモデルは画像入力に対応している必要があります。"
          },
          {
            q: "GPUは必要ですか？",
            a: "ReadAnyDoc自体には不要です。自分でホストする視覚モデルには通常必要になります。"
          },
          {
            q: "AIアシスタントから呼び出せますか？",
            a: "はい。parse_documentとextract_fieldsの2つのツールを持つMCPサーバーが付属します。"
          },
          {
            q: "クラウドのモデルがページを拒否したらどうなりますか？",
            a: "開発者によると、大規模な公開ベンチマークでは約1%のページが拒否されます。標準では信頼度「低」のOCRテキストに切り替わり、結果に警告が付きます。"
          }
        ]
      },
      sources: {
        id: 'sources',
        title: '出典',
        links: [
          {
            url: "https://readanydoc.com",
            title: 'ReadAnyDoc',
            description: "公式サイトとドキュメント"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc",
            title: 'arpitpatel25/ReadAnyDoc (GitHub)',
            description: "ソースコード、README、Apache-2.0ライセンス"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/blob/main/BENCHMARKS.md",
            title: 'BENCHMARKS.md',
            description: "開発者のベンチマーク結果と手法"
          },
          {
            url: "https://readanydoc.com/docs/concepts/models/",
            title: 'ReadAnyDoc docs: models',
            description: "設定できるモデル"
          },
          {
            url: "https://readanydoc.com/docs/use-cases/self-hosted-hipaa/",
            title: 'ReadAnyDoc docs: self-hosting',
            description: "開発者のセルフホスト手順"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13",
            title: 'ReadAnyDoc v0.4.13',
            description: "最新のリリース"
          }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          "[ローカルPDFパーサー比較](/ja/power-local-llm/local-pdf-parsers-compared) — 対応形式、OCR、ライセンスを一覧で比較",
          "[Doclingレビュー](/ja/power-local-llm/docling-review) — 独自モデルで動くパーサー",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ"
        ]
      }
    }
  },
  zh: {
    designSkin: 'hub',
    heroImage: '/images/readanydoc-review-hero-zh.webp',
    theme: 'RAG & Document Chat',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-10',
    publishDate: '2026-12-10',
    dateModified: '2026-12-10',
    educationalLevel: "Intermediate",
    audience: "需要从扫描件、表单和复杂 PDF 页面中提取 Markdown、表格或类型化字段，并可在托管视觉模型与自建模型服务器之间选择的开发者",
    primaryTerm: "ReadAnyDoc",
    title: 'ReadAnyDoc 评测：用你选择的视觉模型解析文档',
    seoTitle: 'ReadAnyDoc 评测：用自选视觉大模型解析 PDF 文档',
    intro: "ReadAnyDoc（[readanydoc.com](https://readanydoc.com)，源码见 [github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)）是一款 Python 文档解析器：它把每一页交给视觉模型读取，而不是只依靠自带的版面和 OCR 模型。本文介绍它输出什么、哪些步骤留在你的电脑上、如何安装，以及公开分数能说明和不能说明什么。",
    metaDescription: 'ReadAnyDoc 是 Apache-2.0 开源文档解析器，用视觉大模型逐页读取，默认走云端，也可自建。本文说明哪些数据留在本地、如何安装、官方跑分与实际限制。',
    readTime: "阅读约6分钟",
    targetKeywords: [
      "ReadAnyDoc 评测",
      "ReadAnyDoc 本地模型",
      "视觉大模型 PDF 解析",
      "Reducto 开源替代",
      "Ollama PDF 转 Markdown"
    ],
    leadAnswerBlock: "**ReadAnyDoc 是开源解析器，可把 PDF、扫描件、照片和 Office 文件转成 Markdown、表格和类型化字段，并给出每个值在页面上的位置。** 只有指向你自己的模型服务器时它才是本地运行；开箱默认通过 Anthropic 的 API 使用 Claude。",
    quickAnswerTop: {
      zh: {
        question: "ReadAnyDoc 能在本地运行吗？",
        answer: "可以。库本身、版面模型和 OCR 在你的电脑上运行，但页面读取由你配置的视觉模型完成，而默认模型是云端托管的。",
        bullets: [
          "当前版本 v0.4.13；仓库最近更新于 " + formatDisplayDate('2026-12-10', 'zh') + "",
          "GitHub 星标数：" + st.zh('readanydoc') + "，是一个非常新的项目",
          "PromptQuorum 未安装或测试过它"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "核心要点",
        anchor: 'tldr'
      },
      {
        label: "ReadAnyDoc 是什么？",
        anchor: 'what-is-readanydoc'
      },
      {
        label: "哪些留在你的电脑上，哪些会发出去",
        anchor: 'local-vs-cloud'
      },
      {
        label: "安装 ReadAnyDoc：命令一览",
        anchor: 'download-links'
      },
      {
        label: "开发者公布的基准分数与成本",
        anchor: 'benchmarks'
      },
      {
        label: "谁适合用 ReadAnyDoc？",
        anchor: 'who-should-use-readanydoc'
      },
      {
        label: "同类工具与替代方案",
        anchor: 'competitors'
      },
      {
        label: "常见问题",
        anchor: 'faq'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ReadAnyDoc 把文档的每一页发给你选定的视觉模型，返回带位置信息的结构化文本。"
          },
          {
            type: "plain-terms",
            text: "可以把它理解为一个程序：把每一页拿给能“看图”的 AI，再整理回答，并记下每个值来自哪里。这个模型跑在服务商那里还是你自己的电脑上，由你决定。"
          }
        ],
        items: [
          "Apache-2.0 许可，免费使用；若用云端模型，服务商按页收费",
          "要完全本地运行需要不止一项设置，因为手写页面有单独的默认模型",
          "开发者公布的准确率是用 Claude 测得的，不是本地模型",
          "开发者称使用默认模型时每页需 20 到 50 秒"
        ]
      },
      overview: {
        id: 'what-is-readanydoc',
        title: 'ReadAnyDoc 是什么？',
        content: "**ReadAnyDoc 在视觉模型外面搭了一条解析流水线：本地版面模型找出区块，视觉模型读取页面，程序再核对表格与合计并标注位置。**",
        items: [
          "输出：Markdown、带类型的区块、表格，或你定义的结构中的字段，每个值附页码和边框",
          "使用方式：Python 库、命令行、MCP 服务器，或兼容托管服务 Reducto API 的 HTTP 服务器",
          "开发者：Arpit Patel，曾就该项目致信 PromptQuorum；README 称其由 Unmute 开发",
          "模式：`engine`（默认，含版面分析和校验）和 `model-only`（每页只调用一次模型）"
        ]
      },
      localVsNetwork: {
        id: 'local-vs-cloud',
        title: '哪些留在你的电脑上，哪些会发出去',
        content: "**页面发往哪里取决于你配置的模型。** 下表依据项目文档和源代码整理；PromptQuorum 未监测网络流量。",
        itemHeadings: true,
        columns: [
          "步骤",
          "运行位置"
        ],
        rows: [
          {
            "步骤": "版面模型与 OCR",
            "运行位置": "你的 CPU（`engine` 模式）"
          },
          {
            "步骤": "页面读取（默认）",
            "运行位置": "Anthropic 的 API：页面图像会离开你的电脑"
          },
          {
            "步骤": "页面读取（自建服务器）",
            "运行位置": "你指定地址上的 vLLM、SGLang、Ollama 或 LM Studio"
          },
          {
            "步骤": "手写页面（默认）",
            "运行位置": "通过 Anthropic API 调用 Claude Sonnet，与页面模型分开设置"
          },
          {
            "步骤": "引擎首次运行",
            "运行位置": "从 Hugging Face 下载版面和 OCR 权重"
          }
        ],
        items: [
          "在 Python 中设置 `model=\"openai_compatible:<model>@<url>\"`，同时设置 `handwriting_model=None`，或让手写模型也指向本地地址",
          "使用 HTTP 服务器时检查三项设置：`READANYDOC_READER`、`READANYDOC_HANDWRITING_READER` 和 `READANYDOC_TASK_LLM`（字段抽取）"
        ],
        note: "开发者的自托管指南示例只设置了页面模型。根据我们对 v0.4.13 代码的阅读，这种情况下被判定为手写的页面仍会发送给 Anthropic 的模型。开发者称不会向 ReadAnyDoc 项目发送任何数据，也没有遥测。"
      },
      downloads: {
        id: 'download-links',
        title: '安装 ReadAnyDoc：命令一览',
        content: "**没有桌面安装包：你需要终端和 Python 3.12 或 3.13。**",
        columns: [
          "项目",
          "命令或链接"
        ],
        rows: [
          {
            "项目": "官网",
            "命令或链接": "[readanydoc.com](https://readanydoc.com)"
          },
          {
            "项目": "完整安装",
            "命令或链接": "`pip install \"readanydoc[engine]\"`"
          },
          {
            "项目": "仅模型安装",
            "命令或链接": "`pip install readanydoc`"
          },
          {
            "项目": "源码与版本发布",
            "命令或链接": "[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)"
          },
          {
            "项目": "文档",
            "命令或链接": "[readanydoc.com/docs](https://readanydoc.com/docs/)"
          }
        ],
        note: "使用云端模型还需设置你自己的 API 密钥，例如 `ANTHROPIC_API_KEY`。我们没有在官网找到隐私政策页面。"
      },
      benchmarks: {
        id: 'benchmarks',
        title: '开发者公布的基准分数与成本',
        content: "**以下 ReadAnyDoc 数据均来自开发者用 Claude 模型自行测试；逐页结果和脚本在仓库中。**",
        items: [
          "olmOCR-bench（1,403 页）：85.4；开发者的对比中 Reducto 为 80.9",
          "LlamaIndex 的 ParseBench 2：开启图表读取后总分 85.05；排行榜上 Reducto 默认配置为 85.29，r-1 为 87.82；开发者已提交结果，并写明尚待 LlamaIndex 重新评分",
          "成本：开发者估计默认设置下每页向模型服务商支付 0.003 到 0.005 美元",
          "速度：每页 20 到 50 秒，开发者自己指出这比 Reducto 慢"
        ],
        note: "开发者表示，尚未测量使用自托管模型时的准确率。在用你自己的页面测试之前，不要指望本地视觉模型达到上述分数。"
      },
      whoShouldUse: {
        id: 'who-should-use-readanydoc',
        title: '谁适合用 ReadAnyDoc？',
        content: "适合难点在复杂页面或字段抽取、而不是处理量的开发者。",
        subsections: [
          {
            title: '以下情况可以考虑',
            list: [
              "需要把每个抽取值追溯到页面上的具体位置",
              "处理扫描件、表单或多栏页面，并能接受逐页等待",
              "已在调用 Reducto API，想试试自己运行的服务器"
            ]
          },
          {
            title: '以下情况建议另选',
            list: [
              "需要无需任何配置就能本地运行的解析器",
              "处理量大，每页耗时很关键",
              "需要有长期记录的成熟项目"
            ]
          }
        ]
      },
      competitors: {
        id: 'competitors',
        title: '同类工具与替代方案',
        content: "**以下解析器可以用自带模型工作，如果你不想运维视觉模型服务器，值得了解。** 另见[本地 PDF 解析器对比](/zh/power-local-llm/local-pdf-parsers-compared)。",
        itemHeadings: true,
        columns: [
          "工具",
          "区别"
        ],
        rows: [
          {
            "工具": "[Docling](/zh/power-local-llm/docling-review)",
            "区别": "自带版面与表格模型，MIT 许可"
          },
          {
            "工具": "[Marker](/zh/power-local-llm/marker-review)",
            "区别": "自带模型，可选 LLM 处理；请检查模型权重的许可"
          },
          {
            "工具": "[MinerU](/zh/power-local-llm/mineru-review)",
            "区别": "自带流水线和视觉模型，采用自定义许可"
          },
          {
            "工具": "[OpenDataLoader PDF](/zh/power-local-llm/opendataloader-pdf-review)",
            "区别": "仅读取 PDF，返回边界框"
          }
        ],
        note: "完整列表见[本地 LLM 软件目录](/zh/directory)。"
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: "可以配合 Ollama 使用吗？",
            a: "可以。按文档说明，任何兼容 OpenAI 的服务器都行，包括 Ollama。加载的模型必须支持图像输入。"
          },
          {
            q: "需要 GPU 吗？",
            a: "ReadAnyDoc 本身不需要。你自行托管的视觉模型通常需要。"
          },
          {
            q: "AI 助手能调用它吗？",
            a: "可以，它自带 MCP 服务器，提供 parse_document 和 extract_fields 两个工具。"
          },
          {
            q: "云端模型拒绝处理某一页会怎样？",
            a: "开发者称大型公开基准中约 1% 的页面会被拒绝；默认改用纯 OCR 文本并标为低置信度，结果中附带警告。"
          }
        ]
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        links: [
          {
            url: "https://readanydoc.com",
            title: 'ReadAnyDoc',
            description: "官方网站与文档"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc",
            title: 'arpitpatel25/ReadAnyDoc (GitHub)',
            description: "源代码、README 与 Apache-2.0 许可"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/blob/main/BENCHMARKS.md",
            title: 'BENCHMARKS.md',
            description: "开发者的基准结果与方法"
          },
          {
            url: "https://readanydoc.com/docs/concepts/models/",
            title: 'ReadAnyDoc docs: models',
            description: "可配置的模型"
          },
          {
            url: "https://readanydoc.com/docs/use-cases/self-hosted-hipaa/",
            title: 'ReadAnyDoc docs: self-hosting',
            description: "开发者的自托管指南"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13",
            title: 'ReadAnyDoc v0.4.13',
            description: "最新发布版本"
          }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          "[本地 PDF 解析器对比](/zh/power-local-llm/local-pdf-parsers-compared) — 格式、OCR 和许可并列比较",
          "[Docling 评测](/zh/power-local-llm/docling-review) — 用自带模型运行的解析器",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录"
        ]
      }
    }
  },
  ar: {
    designSkin: 'hub',
    heroImage: '/images/readanydoc-review-hero-ar.webp',
    theme: 'RAG & Document Chat',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-10',
    publishDate: '2026-12-10',
    dateModified: '2026-12-10',
    educationalLevel: "Intermediate",
    audience: "المطورون الذين يحتاجون إلى Markdown أو جداول أو حقول منظمة من المسوحات والنماذج وصفحات PDF الصعبة، ويمكنهم الاختيار بين نموذج رؤية مستضاف أو خادم خاص بهم",
    primaryTerm: "ReadAnyDoc",
    title: 'مراجعة ReadAnyDoc: تحليل المستندات بنموذج الرؤية الذي تختاره',
    seoTitle: 'مراجعة ReadAnyDoc: تحليل ملفات PDF بنموذج رؤية تختاره',
    intro: "ReadAnyDoc ‏([readanydoc.com](https://readanydoc.com)، والشيفرة على [github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)) محلل مستندات بلغة Python يسلّم كل صفحة إلى نموذج رؤية بدلًا من الاعتماد على نماذجه الخاصة للتخطيط وOCR فقط. تشرح هذه المراجعة ما يعيده، وما يبقى على جهازك، وطريقة تثبيته، وما تدل عليه نتائجه المنشورة وما لا تدل عليه.",
    metaDescription: 'ReadAnyDoc محلل مستندات مفتوح المصدر يقرأ الصفحات بنموذج رؤية، سحابي افتراضيًا أو مستضاف ذاتيًا. ما الذي يبقى محليًا، والتثبيت، ونتائج الاختبارات والحدود.',
    readTime: "6 دقائق للقراءة",
    targetKeywords: [
      "مراجعة ReadAnyDoc",
      "ReadAnyDoc نموذج محلي",
      "محلل PDF بنموذج رؤية",
      "بديل Reducto مفتوح المصدر",
      "تحويل PDF إلى Markdown مع Ollama"
    ],
    leadAnswerBlock: "**ReadAnyDoc محلل مفتوح المصدر يحوّل ملفات PDF والمسوحات والصور وملفات Office إلى Markdown وجداول وحقول منظمة، مع موضع كل قيمة في الصفحة.** ولا يعمل محليًا إلا إذا وجّهته إلى خادم نماذج خاص بك، فهو يستخدم افتراضيًا Claude عبر واجهة Anthropic البرمجية.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل ReadAnyDoc محليًا؟",
        answer: "يمكنه ذلك. تعمل المكتبة ونموذج التخطيط وOCR على جهازك، لكن قراءة الصفحات يتولاها نموذج الرؤية الذي تضبطه، والنموذج الافتراضي مستضاف خارجيًا.",
        bullets: [
          "الإصدار الحالي v0.4.13، وآخر تحديث للمستودع في " + formatDisplayDate('2026-12-10', 'ar') + "",
          "نجوم GitHub: ‏" + st.ar('readanydoc') + "، فهو مشروع حديث جدًا",
          "لم يثبّته PromptQuorum ولم يختبره"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "النقاط الرئيسية",
        anchor: 'tldr'
      },
      {
        label: "ما هو ReadAnyDoc؟",
        anchor: 'what-is-readanydoc'
      },
      {
        label: "ما الذي يبقى على جهازك وما الذي يغادره",
        anchor: 'local-vs-cloud'
      },
      {
        label: "تثبيت ReadAnyDoc: الأوامر",
        anchor: 'download-links'
      },
      {
        label: "الاختبارات والتكلفة كما يعلنها المطور",
        anchor: 'benchmarks'
      },
      {
        label: "لمن يناسب ReadAnyDoc؟",
        anchor: 'who-should-use-readanydoc'
      },
      {
        label: "المنافسون والبدائل",
        anchor: 'competitors'
      },
      {
        label: "الأسئلة الشائعة",
        anchor: 'faq'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يرسل ReadAnyDoc كل صفحة إلى نموذج رؤية تختاره ويعيد نصًا منظمًا مع المواضع."
          },
          {
            type: "plain-terms",
            text: "تخيّله برنامجًا يعرض كل صفحة على نموذج ذكاء اصطناعي قادر على الرؤية، ثم يرتّب الإجابة ويسجّل مصدر كل قيمة. وأنت تقرر هل يعمل ذلك النموذج لدى شركة أم على جهازك."
          }
        ],
        items: [
          "مجاني برخصة Apache-2.0، لكن مزود النموذج المستضاف يحاسبك على كل صفحة",
          "التشغيل المحلي الكامل يتطلب أكثر من إعداد، لأن للصفحات المكتوبة بخط اليد نموذجًا افتراضيًا خاصًا",
          "قيست درجات الدقة التي ينشرها المطور باستخدام Claude لا بنموذج محلي",
          "يذكر المطور أن الصفحة تستغرق من 20 إلى 50 ثانية بالنموذج الافتراضي"
        ]
      },
      overview: {
        id: 'what-is-readanydoc',
        title: 'ما هو ReadAnyDoc؟',
        content: "**يضع ReadAnyDoc نموذج الرؤية داخل خط معالجة: نموذج تخطيط محلي يحدد الكتل، ونموذج الرؤية يقرأ الصفحة، ثم تتحقق الشيفرة من الجداول والمجاميع وتضيف المواضع.**",
        items: [
          "المخرجات: Markdown أو كتل مصنفة أو جداول أو حقول مخطط تعرّفه أنت، ولكل قيمة رقم صفحة وإطار",
          "طرق الاستخدام: مكتبة Python أو سطر الأوامر أو خادم MCP أو خادم HTTP يتبع واجهة خدمة Reducto المستضافة",
          "المطور: Arpit Patel الذي راسل PromptQuorum بشأن المشروع، ويذكر ملف README أنه من تطوير Unmute",
          "الأوضاع: `engine` (الافتراضي، مع التخطيط والتحقق) و`model-only` (قراءة واحدة بالنموذج لكل صفحة)"
        ]
      },
      localVsNetwork: {
        id: 'local-vs-cloud',
        title: 'ما الذي يبقى على جهازك وما الذي يغادره',
        content: "**وجهة صفحاتك تعتمد على النماذج التي تضبطها.** الصفوف أدناه مأخوذة من توثيق المشروع وشيفرته المصدرية، ولم يراقب PromptQuorum حركة الشبكة.",
        itemHeadings: true,
        columns: [
          "الخطوة",
          "مكان التنفيذ"
        ],
        rows: [
          {
            "الخطوة": "نموذج التخطيط وOCR",
            "مكان التنفيذ": "على معالج جهازك (وضع `engine`)"
          },
          {
            "الخطوة": "قراءة الصفحات افتراضيًا",
            "مكان التنفيذ": "واجهة Anthropic: صور الصفحات تغادر جهازك"
          },
          {
            "الخطوة": "قراءة الصفحات على خادمك",
            "مكان التنفيذ": "vLLM أو SGLang أو Ollama أو LM Studio على العنوان الذي تحدده"
          },
          {
            "الخطوة": "الصفحات المكتوبة بخط اليد افتراضيًا",
            "مكان التنفيذ": "Claude Sonnet عبر واجهة Anthropic، ويُضبط منفصلًا عن نموذج الصفحات"
          },
          {
            "الخطوة": "التشغيل الأول للمحرك",
            "مكان التنفيذ": "تنزيل أوزان التخطيط وOCR من Hugging Face"
          }
        ],
        items: [
          "في Python اضبط `model=\"openai_compatible:<model>@<url>\"` ومعه `handwriting_model=None`، أو وجّه نموذج خط اليد إلى عنوانك المحلي أيضًا",
          "في خادم HTTP تحقق من الإعدادات الثلاثة: `READANYDOC_READER` و`READANYDOC_HANDWRITING_READER` و`READANYDOC_TASK_LLM` (الاستخراج)"
        ],
        note: "يعرض دليل المطور للاستضافة الذاتية مثالًا يضبط نموذج الصفحات فقط. ووفق قراءتنا لشيفرة الإصدار v0.4.13، ستظل الصفحة المصنفة على أنها بخط اليد تُرسل حينها إلى نموذج Anthropic. ويقول المطور إنه لا يُرسل شيء إلى مشروع ReadAnyDoc وإنه لا يوجد قياس عن بُعد."
      },
      downloads: {
        id: 'download-links',
        title: 'تثبيت ReadAnyDoc: الأوامر',
        content: "**لا يوجد برنامج تثبيت لسطح المكتب: تحتاج إلى طرفية وPython 3.12 أو 3.13.**",
        columns: [
          "الخيار",
          "الأمر أو الرابط"
        ],
        rows: [
          {
            "الخيار": "الموقع",
            "الأمر أو الرابط": "[readanydoc.com](https://readanydoc.com)"
          },
          {
            "الخيار": "التثبيت الكامل",
            "الأمر أو الرابط": "`pip install \"readanydoc[engine]\"`"
          },
          {
            "الخيار": "تثبيت وضع النموذج فقط",
            "الأمر أو الرابط": "`pip install readanydoc`"
          },
          {
            "الخيار": "الشيفرة والإصدارات",
            "الأمر أو الرابط": "[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)"
          },
          {
            "الخيار": "التوثيق",
            "الأمر أو الرابط": "[readanydoc.com/docs](https://readanydoc.com/docs/)"
          }
        ],
        note: "مع النموذج المستضاف تضبط أيضًا مفتاح API الخاص بك، مثل `ANTHROPIC_API_KEY`. ولم نجد صفحة لسياسة الخصوصية في الموقع."
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'الاختبارات والتكلفة كما يعلنها المطور',
        content: "**جميع أرقام ReadAnyDoc أدناه من اختبارات أجراها المطور بنفسه بنماذج Claude، ونتائج كل صفحة والسكربتات موجودة في المستودع.**",
        items: [
          "olmOCR-bench ‏(1,403 صفحات): ‏85.4 مقابل 80.9 لخدمة Reducto في مقارنة المطور",
          "ParseBench 2 من LlamaIndex: ‏85.05 إجمالًا مع تفعيل قارئ الرسوم البيانية، مقابل 85.29 لصف Reducto الافتراضي في قائمة المتصدرين و87.82 لصف r-1؛ قدّم المطور النتيجة وكتب أن LlamaIndex لم يُعد تقييمها بعد",
          "التكلفة: يقدّر المطور ما يُدفع لمزود النموذج بين 0.003 و0.005 دولار للصفحة بالإعدادات الافتراضية",
          "السرعة: من 20 إلى 50 ثانية للصفحة، ويقر المطور بأنه أبطأ من Reducto"
        ],
        note: "بحسب المطور، لم تُقَس الدقة مع نموذج مستضاف ذاتيًا. لا تتوقع هذه الأرقام من نموذج رؤية محلي دون اختباره على صفحاتك."
      },
      whoShouldUse: {
        id: 'who-should-use-readanydoc',
        title: 'لمن يناسب ReadAnyDoc؟',
        content: "يناسب المطورين الذين تهمهم الصفحات الصعبة أو استخراج الحقول أكثر من حجم العمل.",
        subsections: [
          {
            title: 'فكّر فيه إذا كنت',
            list: [
              "تحتاج إلى تتبع كل قيمة مستخرجة إلى موضعها في الصفحة",
              "تعمل على مسوحات أو نماذج أو صفحات متعددة الأعمدة ويمكنك الانتظار لكل صفحة",
              "تستخدم واجهة Reducto وتريد تجربة خادم تديره بنفسك"
            ]
          },
          {
            title: 'ابحث عن غيره إذا كنت',
            list: [
              "تحتاج إلى محلل يعمل محليًا دون أي إعداد",
              "تعالج كميات كبيرة تهم فيها ثواني كل صفحة",
              "تحتاج إلى مشروع ذي سجل طويل"
            ]
          }
        ]
      },
      competitors: {
        id: 'competitors',
        title: 'المنافسون والبدائل',
        content: "**يمكن لهذه المحللات العمل بنماذجها الخاصة، لذا تستحق النظر إذا كنت لا تريد تشغيل خادم لنموذج رؤية.** راجع أيضًا [مقارنة محللات PDF المحلية](/ar/power-local-llm/local-pdf-parsers-compared).",
        itemHeadings: true,
        columns: [
          "الأداة",
          "وجه الاختلاف"
        ],
        rows: [
          {
            "الأداة": "[Docling](/ar/power-local-llm/docling-review)",
            "وجه الاختلاف": "نماذج خاصة للتخطيط والجداول، برخصة MIT"
          },
          {
            "الأداة": "[Marker](/ar/power-local-llm/marker-review)",
            "وجه الاختلاف": "نماذج خاصة مع تمرير اختياري عبر LLM؛ تحقق من رخصة أوزان النماذج"
          },
          {
            "الأداة": "[MinerU](/ar/power-local-llm/mineru-review)",
            "وجه الاختلاف": "خط معالجة ونموذج رؤية خاصان، برخصة مخصصة"
          },
          {
            "الأداة": "[OpenDataLoader PDF](/ar/power-local-llm/opendataloader-pdf-review)",
            "وجه الاختلاف": "يقرأ PDF فقط ويعيد مربعات الإحاطة"
          }
        ],
        note: "للاطلاع على القائمة الكاملة راجع [دليل برمجيات LLM المحلية](/ar/directory)."
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: "هل يمكنني استخدام ReadAnyDoc مع Ollama؟",
            a: "نعم بحسب التوثيق، فأي خادم متوافق مع OpenAI يعمل، ومنه Ollama. ويجب أن يقبل النموذج المحمّل الصور."
          },
          {
            q: "هل أحتاج إلى GPU؟",
            a: "ليس من أجل ReadAnyDoc نفسه. أما نموذج الرؤية الذي تستضيفه بنفسك فيحتاج إليه عادة."
          },
          {
            q: "هل يستطيع مساعد ذكاء اصطناعي استدعاءه؟",
            a: "نعم، فهو يأتي بخادم MCP فيه أداتان: parse_document وextract_fields."
          },
          {
            q: "ماذا يحدث إذا رفض النموذج المستضاف صفحة؟",
            a: "يقول المطور إن نحو 1% من الصفحات في الاختبارات العامة الكبيرة تُرفض، وافتراضيًا يُستعاض عنها بنص OCR عادي موسوم بثقة منخفضة مع تحذير في النتيجة."
          }
        ]
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        links: [
          {
            url: "https://readanydoc.com",
            title: 'ReadAnyDoc',
            description: "الموقع الرسمي والتوثيق"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc",
            title: 'arpitpatel25/ReadAnyDoc (GitHub)',
            description: "الشيفرة المصدرية وملف README ورخصة Apache-2.0"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/blob/main/BENCHMARKS.md",
            title: 'BENCHMARKS.md',
            description: "نتائج المطور ومنهجيته في الاختبارات"
          },
          {
            url: "https://readanydoc.com/docs/concepts/models/",
            title: 'ReadAnyDoc docs: models',
            description: "النماذج القابلة للضبط"
          },
          {
            url: "https://readanydoc.com/docs/use-cases/self-hosted-hipaa/",
            title: 'ReadAnyDoc docs: self-hosting',
            description: "دليل المطور للاستضافة الذاتية"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13",
            title: 'ReadAnyDoc v0.4.13',
            description: "أحدث إصدار منشور"
          }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          "[مقارنة محللات PDF المحلية](/ar/power-local-llm/local-pdf-parsers-compared) — الصيغ وOCR والرخص جنبًا إلى جنب",
          "[مراجعة Docling](/ar/power-local-llm/docling-review) — محلل يعمل بنماذجه الخاصة",
          "[دليل برمجيات LLM المحلية](/ar/directory) — القائمة الكاملة لأدوات الذكاء الاصطناعي المحلي"
        ]
      }
    }
  },
  ko: {
    designSkin: 'hub',
    heroImage: '/images/readanydoc-review-hero-ko.webp',
    theme: 'RAG & Document Chat',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-10',
    publishDate: '2026-12-10',
    dateModified: '2026-12-10',
    educationalLevel: "Intermediate",
    audience: "스캔본, 양식, 까다로운 PDF 페이지에서 Markdown, 표, 타입 필드를 추출해야 하며 호스팅 비전 모델과 자체 모델 서버 중에서 선택할 수 있는 개발자",
    primaryTerm: "ReadAnyDoc",
    title: 'ReadAnyDoc 리뷰: 원하는 비전 모델로 문서를 파싱하는 도구',
    seoTitle: 'ReadAnyDoc 리뷰: 비전 LLM으로 읽는 PDF 파서',
    intro: "ReadAnyDoc([readanydoc.com](https://readanydoc.com), 소스 [github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc))은 자체 레이아웃·OCR 모델에만 의존하지 않고 각 페이지를 비전 모델에 읽히는 Python 문서 파서입니다. 이 리뷰는 출력 결과, 내 컴퓨터에 남는 처리, 설치 방법, 공개된 점수가 말해 주는 것과 아닌 것을 다룹니다.",
    metaDescription: 'ReadAnyDoc은 비전 LLM으로 페이지를 읽는 Apache-2.0 문서 파서입니다. 기본은 클라우드이며 자체 호스팅도 가능합니다. 로컬 범위, 설치, 벤치마크와 한계를 정리합니다.',
    readTime: "6분 읽기",
    targetKeywords: [
      "ReadAnyDoc 리뷰",
      "ReadAnyDoc 로컬 모델",
      "비전 LLM PDF 파서",
      "Reducto 오픈소스 대안",
      "Ollama PDF Markdown 변환"
    ],
    leadAnswerBlock: "**ReadAnyDoc은 PDF, 스캔본, 사진, Office 파일을 Markdown, 표, 타입 필드로 바꾸고 각 값의 페이지 내 위치를 알려 주는 오픈소스 파서입니다.** 자체 모델 서버를 지정해야만 로컬로 동작하며, 기본 설정에서는 Anthropic API를 통해 Claude를 사용합니다.",
    quickAnswerTop: {
      ko: {
        question: "ReadAnyDoc은 로컬에서 실행됩니까?",
        answer: "가능합니다. 라이브러리, 레이아웃 모델, OCR은 내 컴퓨터에서 실행되지만 페이지 읽기는 설정한 비전 모델이 맡으며, 기본 모델은 외부에서 호스팅됩니다.",
        bullets: [
          "현재 버전은 v0.4.13이며 저장소의 마지막 업데이트는 " + formatDisplayDate('2026-12-10', 'ko') + "입니다",
          "GitHub 스타 수는 " + st.ko('readanydoc') + "개로, 아주 새로운 프로젝트입니다",
          "PromptQuorum은 설치하거나 테스트하지 않았습니다"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "핵심 내용",
        anchor: 'tldr'
      },
      {
        label: "ReadAnyDoc이란 무엇입니까?",
        anchor: 'what-is-readanydoc'
      },
      {
        label: "내 컴퓨터에 남는 것과 밖으로 나가는 것",
        anchor: 'local-vs-cloud'
      },
      {
        label: "ReadAnyDoc 설치 명령",
        anchor: 'download-links'
      },
      {
        label: "개발자가 밝힌 벤치마크와 비용",
        anchor: 'benchmarks'
      },
      {
        label: "ReadAnyDoc은 누구에게 맞습니까?",
        anchor: 'who-should-use-readanydoc'
      },
      {
        label: "경쟁 도구와 대안",
        anchor: 'competitors'
      },
      {
        label: "자주 묻는 질문",
        anchor: 'faq'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ReadAnyDoc은 문서의 각 페이지를 선택한 비전 모델에 보내고 위치 정보가 담긴 구조화된 텍스트를 반환합니다."
          },
          {
            type: "plain-terms",
            text: "이미지를 볼 수 있는 AI에게 페이지를 하나씩 보여 준 뒤, 답을 정리하고 각 값이 어디에서 나왔는지 기록하는 프로그램이라고 보면 됩니다. 그 모델을 업체에서 돌릴지 내 컴퓨터에서 돌릴지는 직접 정합니다."
          }
        ],
        items: [
          "Apache-2.0 라이선스로 무료이며, 호스팅 모델을 쓰면 제공업체가 페이지당 요금을 청구합니다",
          "손글씨 페이지에는 별도의 기본 모델이 있어 완전한 로컬 구성에는 설정이 둘 이상 필요합니다",
          "개발자가 공개한 정확도는 로컬 모델이 아니라 Claude로 측정한 값입니다",
          "개발자에 따르면 기본 모델 사용 시 페이지당 20~50초가 걸립니다"
        ]
      },
      overview: {
        id: 'what-is-readanydoc',
        title: 'ReadAnyDoc이란 무엇입니까?',
        content: "**ReadAnyDoc은 비전 모델을 파싱 파이프라인으로 감쌉니다. 로컬 레이아웃 모델이 블록을 찾고, 비전 모델이 페이지를 읽고, 코드가 표와 합계를 확인한 뒤 위치를 붙입니다.**",
        items: [
          "출력: Markdown, 유형별 블록, 표 또는 직접 정의한 스키마의 필드이며 값마다 페이지 번호와 영역이 붙습니다",
          "사용 방법: Python 라이브러리, 명령줄, MCP 서버, 또는 호스팅 서비스 Reducto의 API를 따르는 HTTP 서버",
          "개발자: PromptQuorum에 이 프로젝트를 알려 온 Arpit Patel이며, README에는 Unmute가 만든다고 적혀 있습니다",
          "모드: `engine`(기본, 레이아웃과 검증 포함)과 `model-only`(페이지당 모델 읽기 1회)"
        ]
      },
      localVsNetwork: {
        id: 'local-vs-cloud',
        title: '내 컴퓨터에 남는 것과 밖으로 나가는 것',
        content: "**페이지가 어디로 가는지는 설정한 모델에 달려 있습니다.** 아래 표는 프로젝트 문서와 소스 코드를 바탕으로 했으며, PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다.",
        itemHeadings: true,
        columns: [
          "단계",
          "실행 위치"
        ],
        rows: [
          {
            "단계": "레이아웃 모델과 OCR",
            "실행 위치": "내 CPU(`engine` 모드)"
          },
          {
            "단계": "페이지 읽기(기본)",
            "실행 위치": "Anthropic API: 페이지 이미지가 외부로 전송됩니다"
          },
          {
            "단계": "페이지 읽기(자체 서버)",
            "실행 위치": "지정한 주소의 vLLM, SGLang, Ollama 또는 LM Studio"
          },
          {
            "단계": "손글씨 페이지(기본)",
            "실행 위치": "Anthropic API의 Claude Sonnet이며 페이지 모델과 별도로 설정합니다"
          },
          {
            "단계": "엔진 첫 실행",
            "실행 위치": "Hugging Face에서 레이아웃·OCR 가중치를 내려받습니다"
          }
        ],
        items: [
          "Python에서는 `model=\"openai_compatible:<model>@<url>\"`과 함께 `handwriting_model=None`을 설정하거나, 손글씨 모델에도 로컬 주소를 지정합니다",
          "HTTP 서버에서는 `READANYDOC_READER`, `READANYDOC_HANDWRITING_READER`, `READANYDOC_TASK_LLM`(추출) 세 가지를 모두 확인합니다"
        ],
        note: "개발자의 자체 호스팅 안내 예시는 페이지 모델만 설정합니다. v0.4.13 코드를 읽어 본 바로는, 이 경우에도 손글씨로 판정된 페이지는 Anthropic 모델로 전송됩니다. 개발자는 ReadAnyDoc 프로젝트로 아무것도 전송되지 않으며 텔레메트리가 없다고 밝힙니다."
      },
      downloads: {
        id: 'download-links',
        title: 'ReadAnyDoc 설치 명령',
        content: "**데스크톱 설치 프로그램은 없습니다. 터미널과 Python 3.12 또는 3.13이 필요합니다.**",
        columns: [
          "항목",
          "명령 또는 링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "명령 또는 링크": "[readanydoc.com](https://readanydoc.com)"
          },
          {
            "항목": "전체 설치",
            "명령 또는 링크": "`pip install \"readanydoc[engine]\"`"
          },
          {
            "항목": "모델 전용 설치",
            "명령 또는 링크": "`pip install readanydoc`"
          },
          {
            "항목": "소스와 릴리스",
            "명령 또는 링크": "[github.com/arpitpatel25/ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc)"
          },
          {
            "항목": "문서",
            "명령 또는 링크": "[readanydoc.com/docs](https://readanydoc.com/docs/)"
          }
        ],
        note: "호스팅 모델을 쓰려면 `ANTHROPIC_API_KEY`처럼 본인의 API 키도 설정해야 합니다. 웹사이트에서 개인정보 처리방침 페이지는 찾지 못했습니다."
      },
      benchmarks: {
        id: 'benchmarks',
        title: '개발자가 밝힌 벤치마크와 비용',
        content: "**아래 ReadAnyDoc 수치는 모두 개발자가 Claude 모델로 직접 실행한 결과이며, 페이지별 결과와 스크립트는 저장소에 있습니다.**",
        items: [
          "olmOCR-bench(1,403페이지): 85.4점, 개발자의 비교에서 Reducto는 80.9점",
          "LlamaIndex의 ParseBench 2: 차트 읽기를 켠 상태에서 종합 85.05점, 리더보드의 Reducto 기본 항목은 85.29점, r-1 항목은 87.82점입니다. 개발자는 결과를 제출했으며 LlamaIndex의 재채점이 아직 남아 있다고 적었습니다",
          "비용: 개발자 추정으로 기본 설정에서 모델 제공업체에 페이지당 0.003~0.005달러를 냅니다",
          "속도: 페이지당 20~50초이며, 개발자도 Reducto보다 느리다고 밝힙니다"
        ],
        note: "개발자에 따르면 자체 호스팅 모델의 정확도는 측정되지 않았습니다. 직접 페이지로 시험하기 전에는 로컬 비전 모델에서 같은 수치를 기대하지 마십시오."
      },
      whoShouldUse: {
        id: 'who-should-use-readanydoc',
        title: 'ReadAnyDoc은 누구에게 맞습니까?',
        content: "처리량보다 까다로운 페이지나 필드 추출이 문제인 개발자에게 맞습니다.",
        subsections: [
          {
            title: '다음 경우에 검토할 만합니다',
            list: [
              "추출한 값마다 페이지 내 위치를 추적해야 하는 경우",
              "스캔본, 양식, 다단 페이지를 다루며 페이지당 대기 시간을 감수할 수 있는 경우",
              "이미 Reducto API를 쓰고 있고 직접 운영하는 서버를 시험해 보려는 경우"
            ]
          },
          {
            title: '다음 경우에는 다른 도구가 낫습니다',
            list: [
              "아무 설정 없이 로컬로 동작하는 파서가 필요한 경우",
              "페이지당 몇 초가 중요한 대량 처리를 하는 경우",
              "오랜 실적이 있는 프로젝트가 필요한 경우"
            ]
          }
        ]
      },
      competitors: {
        id: 'competitors',
        title: '경쟁 도구와 대안',
        content: "**다음 파서들은 자체 모델로 작동할 수 있어, 비전 모델 서버를 운영하고 싶지 않다면 살펴볼 만합니다.** [로컬 PDF 파서 비교](/ko/power-local-llm/local-pdf-parsers-compared)도 참고하십시오.",
        itemHeadings: true,
        columns: [
          "도구",
          "차이점"
        ],
        rows: [
          {
            "도구": "[Docling](/ko/power-local-llm/docling-review)",
            "차이점": "자체 레이아웃·표 모델, MIT 라이선스"
          },
          {
            "도구": "[Marker](/ko/power-local-llm/marker-review)",
            "차이점": "자체 모델과 선택적 LLM 처리, 모델 가중치 라이선스 확인 필요"
          },
          {
            "도구": "[MinerU](/ko/power-local-llm/mineru-review)",
            "차이점": "자체 파이프라인과 비전 모델, 별도 라이선스"
          },
          {
            "도구": "[OpenDataLoader PDF](/ko/power-local-llm/opendataloader-pdf-review)",
            "차이점": "PDF만 읽으며 바운딩 박스를 반환"
          }
        ],
        note: "전체 목록은 [로컬 LLM 소프트웨어 디렉터리](/ko/directory)에서 확인하십시오."
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: "Ollama와 함께 쓸 수 있습니까?",
            a: "네. 문서에 따르면 Ollama를 포함해 OpenAI 호환 서버라면 모두 사용할 수 있습니다. 불러온 모델은 이미지 입력을 지원해야 합니다."
          },
          {
            q: "GPU가 필요합니까?",
            a: "ReadAnyDoc 자체에는 필요하지 않습니다. 직접 호스팅하는 비전 모델에는 대개 필요합니다."
          },
          {
            q: "AI 어시스턴트에서 호출할 수 있습니까?",
            a: "네. parse_document와 extract_fields 두 도구를 제공하는 MCP 서버가 포함되어 있습니다."
          },
          {
            q: "호스팅 모델이 페이지를 거부하면 어떻게 됩니까?",
            a: "개발자에 따르면 대규모 공개 벤치마크에서 약 1%의 페이지가 거부됩니다. 기본적으로 신뢰도 낮음으로 표시된 일반 OCR 텍스트로 대체되고 결과에 경고가 남습니다."
          }
        ]
      },
      sources: {
        id: 'sources',
        title: '출처',
        links: [
          {
            url: "https://readanydoc.com",
            title: 'ReadAnyDoc',
            description: "공식 웹사이트와 문서"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc",
            title: 'arpitpatel25/ReadAnyDoc (GitHub)',
            description: "소스 코드, README, Apache-2.0 라이선스"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/blob/main/BENCHMARKS.md",
            title: 'BENCHMARKS.md',
            description: "개발자의 벤치마크 결과와 방법"
          },
          {
            url: "https://readanydoc.com/docs/concepts/models/",
            title: 'ReadAnyDoc docs: models',
            description: "설정 가능한 모델"
          },
          {
            url: "https://readanydoc.com/docs/use-cases/self-hosted-hipaa/",
            title: 'ReadAnyDoc docs: self-hosting',
            description: "개발자의 자체 호스팅 안내"
          },
          {
            url: "https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13",
            title: 'ReadAnyDoc v0.4.13',
            description: "최신 릴리스"
          }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          "[로컬 PDF 파서 비교](/ko/power-local-llm/local-pdf-parsers-compared) — 형식, OCR, 라이선스를 나란히 비교",
          "[Docling 리뷰](/ko/power-local-llm/docling-review) — 자체 모델로 동작하는 파서",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  },
}
