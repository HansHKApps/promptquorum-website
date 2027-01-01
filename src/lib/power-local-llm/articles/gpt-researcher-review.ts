// GPT Researcher Review: research agent with a local LLM
// Slug: gpt-researcher-review
// Facts read 2026-12-18 from the repository, documentation and pricing page. Not hands-on tested, no network capture.
// Stale-project warning is OFF (v3.8.1, 2026-12-16).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/gpt-researcher-review-hero-en.webp",
    "title": "GPT Researcher Review: Cited Research Reports With Ollama",
    "seoTitle": "GPT Researcher Review: Cited Research Reports With Ollama",
    "intro": "GPT Researcher is a free, open-source agent that searches sources and writes a report with citations. It can use a local model through Ollama. This review covers the setup, what still goes over the internet and which tools to compare.",
    "metaDescription": "GPT Researcher review: free open-source agent that writes cited reports from the web and your documents, with support for local models through Ollama.",
    "twitterDescription": "GPT Researcher: cited research reports from the web and your own files, with Ollama support.",
    "audience": "People comfortable with a terminal who want research reports from their own model setup.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "gpt researcher review",
    "targetKeywords": [
      "gpt researcher review",
      "gpt researcher ollama",
      "gpt researcher local",
      "local deep research agent",
      "ai research agent open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**GPT Researcher writes research reports with citations from the web and your own documents, and it can do the model work in Ollama.** It is free and open source under Apache-2.0; cloud models and the Tavily search service are the default.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes GPT Researcher worth trying?",
        "answer": "You get a cited report from web pages and your own files, and both the language model and the embeddings can run in Ollama. Since 3.9.0 there is also an optional citation check and a cost budget. Web research still needs the internet.",
        "bullets": [
          "The default setup uses OpenAI and the Tavily search service, both with API keys.",
          "Local documents can be researched as well as the web.",
          "Free under Apache-2.0; you pay any cloud providers you choose."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get GPT Researcher",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-gpt-researcher"
      },
      {
        "label": "How to Set Up GPT Researcher",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Setup",
        "anchor": "local-setup"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "What Leaves Your Computer",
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
            "text": "GPT Researcher is an open-source agent that writes cited research reports."
          },
          {
            "type": "plain-terms",
            "text": "You ask a question, it reads sources and hands you a written report with links."
          }
        ],
        "items": [
          "Runs on your own computer with Python or Docker, with a browser interface.",
          "Supports Ollama and OpenAI-compatible local servers such as LM Studio or vLLM.",
          "Researches the web, your own documents or both.",
          "No hosted subscription is sold on gptr.dev, per its pricing page.",
          "Version 3.9.1 was released on 27 December 2026; 3.9.0, one day earlier, added security fixes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested GPT Researcher. This review rests on the project’s own documentation, repository and releases."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get GPT Researcher",
        "content": [
          "**GPT Researcher is installed from its repository, as a Python package or with Docker.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[gptr.dev](https://gptr.dev)"
          },
          {
            "Item": "Source code",
            "Link": "[gpt-researcher on GitHub](https://github.com/assafelovic/gpt-researcher)"
          },
          {
            "Item": "Install guide",
            "Link": "[Getting started](https://docs.gptr.dev/docs/gpt-researcher/getting-started)"
          },
          {
            "Item": "Local model setup",
            "Link": "[Configure LLMs](https://docs.gptr.dev/docs/gpt-researcher/llms)"
          },
          {
            "Item": "Search engines",
            "Link": "[Supported retrievers](https://docs.gptr.dev/docs/gpt-researcher/search-engines)"
          }
        ],
        "note": "It needs Python 3.12 or later. A desktop installer was not found, and no privacy policy was found on gptr.dev on 18 December 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "GPT Researcher"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "GPT Researcher": "v3.9.1"
          },
          {
            "Attribute": "Last updated",
            "GPT Researcher": "27 December 2026"
          },
          {
            "Attribute": "Licence",
            "GPT Researcher": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "GPT Researcher": "Mac, Windows, Linux (Python or Docker)"
          },
          {
            "Attribute": "Runs models itself",
            "GPT Researcher": "No, uses Ollama or a provider"
          },
          {
            "Attribute": "Price",
            "GPT Researcher": "Free; cloud providers cost extra"
          },
          {
            "Attribute": "Maintainer",
            "GPT Researcher": "Assaf Elovic and community"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-gpt-researcher",
        "title": "What GPT Researcher Does",
        "content": [
          "**GPT Researcher plans questions about your topic, collects pages or documents, filters them and writes a report with citations.** It also offers a deeper research mode that takes longer.",
          "Local files in formats such as PDF, Word, Excel and Markdown can be used as sources. The project also ships an interface in the browser and a Python library.",
          "Since version 3.9.0, `researcher.verify_citations(report)` lists links that did not come from the research, and `MAX_RESEARCH_COST` sets a spending limit. The quality of a report depends strongly on the model."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up GPT Researcher",
        "content": [
          "**The steps follow the repository README.**"
        ],
        "numberedItems": [
          "Install Python 3.12 or later.",
          "Clone the repository with `git clone https://github.com/assafelovic/gpt-researcher.git`.",
          "Put your API keys, or the Ollama settings shown below, in a `.env` file.",
          "Run `pip install -r requirements.txt`; for Ollama also `pip install langchain-ollama`.",
          "Start it with `python -m uvicorn main:app --reload` and open `http://localhost:8000`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Software:** Python 3.12 or later, or Docker.",
          "**Local models:** memory needs depend on the models your Ollama server loads.",
          "**Cloud setup:** the models run at the provider you pay."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Setup with Ollama",
        "content": [
          "**These settings come from the project’s LLM documentation.** Another documentation page uses older variable names, so follow the main one."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "`OLLAMA_BASE_URL=http://localhost:11434`",
            "Purpose": "Where Ollama runs"
          },
          {
            "Setting": "`FAST_LLM=ollama:llama3`",
            "Purpose": "Model for quick subtasks"
          },
          {
            "Setting": "`SMART_LLM=ollama:llama3`",
            "Purpose": "Model for writing"
          },
          {
            "Setting": "`STRATEGIC_LLM=ollama:llama3`",
            "Purpose": "Model for planning"
          },
          {
            "Setting": "`EMBEDDING=ollama:nomic-embed-text`",
            "Purpose": "Model for embeddings"
          },
          {
            "Setting": "`RETRIEVER=duckduckgo`",
            "Purpose": "Search without an API key"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Web report.** Ask a question in the browser interface and export the report to PDF, Word or Markdown.",
          "**Your own files.** Set `DOC_PATH` to a folder and choose My Documents as the report source (PDF, text, CSV, Excel, Markdown, PowerPoint, Word).",
          "**From Python.** Install `gpt-researcher`, then call `conduct_research()` and `write_report()`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Missing Ollama package.** Without `langchain-ollama`, the Ollama setup is incomplete, especially with Docker.",
          "**No search key.** Tavily is the default search engine and needs a key.",
          "**Documents missing in Docker.** Since 3.9.0 images no longer include local data or `.env` files; mount and pass them at run time.",
          "**Web UI on another host.** Add its address to `ALLOWED_WS_ORIGINS`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "What Leaves Your Computer",
        "content": [
          "**A local model keeps the model calls on your machine; research itself can still go online.**"
        ],
        "items": [
          "The chosen search engine receives your search queries, including DuckDuckGo.",
          "Result pages are downloaded from their websites.",
          "Tavily is the default search engine and needs an API key.",
          "If you set a TypeSafe key, text passages go to that cloud filter; without one a local keyword ranking is used.",
          "For web research without a commercial search service, the site suggests a self-hosted SearXNG.",
          "Ollama needs the extra `langchain-ollama` package, especially with Docker."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "If you run the web interface, use 3.9.0 or later: it fixes a [script injection flaw](https://github.com/assafelovic/gpt-researcher/security/advisories/GHSA-xf9m-f693-q3pw) rated high that could run commands on the host, and a template injection in PDF export."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GPT Researcher vs. Alternatives",
        "content": [
          "All four can work with local models."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "GPT Researcher",
            "Pick it when": "You want long cited reports from a scriptable agent that also reads your files",
            "Price": "Free"
          },
          {
            "Tool": "[Local Deep Research](/power-local-llm/local-deep-research-review)",
            "Pick it when": "You want a research tool built around local use",
            "Price": "Free"
          },
          {
            "Tool": "[Vane](/power-local-llm/vane-review)",
            "Pick it when": "You want a search-answer engine in the browser",
            "Price": "Free"
          },
          {
            "Tool": "[SurfSense](/power-local-llm/surfsense-review)",
            "Pick it when": "You want a knowledge base over your documents",
            "Price": "Free to self-host"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is GPT Researcher completely offline?",
            "a": "Not for web research. With local documents and a local model you avoid search calls, but the project gives no full offline recipe."
          },
          {
            "q": "Do I need an OpenAI key?",
            "a": "Not if you configure a local model and embeddings. The default quickstart does ask for one."
          },
          {
            "q": "What does a cloud report cost?",
            "a": "The developer states about $0.08 and a minute per report with the default models, which you pay to the providers."
          },
          {
            "q": "Is there a hosted version?",
            "a": "The pricing page says there is no first-party hosted service today."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "GPT Researcher suits people who want written, cited research and are willing to configure it.",
          "Keep in mind: cloud services are the default, local use takes several settings, and older versions of the web interface need the 3.9.0 security fixes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/assafelovic/gpt-researcher) — features, install and licence.",
          "[LLM configuration](https://docs.gptr.dev/docs/gpt-researcher/llms) — Ollama and local server settings.",
          "[Search engines](https://docs.gptr.dev/docs/gpt-researcher/search-engines) — retrievers and API keys.",
          "[Releases](https://github.com/assafelovic/gpt-researcher/releases) — versions 3.9.0 and 3.9.1.",
          "[Pricing](https://gptr.dev/pricing.md) — price and hosting."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Deep Research Review](/power-local-llm/local-deep-research-review) — another research agent.",
          "[Ollama Review](/power-local-llm/ollama-local-ai-review) — the local model runtime used above.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/assafelovic/gpt-researcher",
    "nugget": {
      "angle": "cited reports from the web and your own documents with Ollama",
      "fact": "The README and docs describe cited research reports from web and local documents; the LLM docs support Ollama for both LLMs and embeddings.",
      "sourceUrl": "https://github.com/assafelovic/gpt-researcher",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/gpt-researcher-review-hero-de.webp",
    "title": "GPT Researcher Review: Berichte mit Quellen per Ollama",
    "seoTitle": "GPT Researcher Review: Berichte mit Quellen per Ollama",
    "intro": "GPT Researcher ist ein kostenloser Open-Source-Agent, der Quellen durchsucht und einen Bericht mit Belegen schreibt. Er kann ein lokales Modell über Ollama nutzen. Diese Rezension zeigt Einrichtung, Datenverkehr und Vergleichswerkzeuge.",
    "metaDescription": "GPT Researcher: kostenloser Open-Source-Agent, der Berichte mit Quellen aus dem Web und eigenen Dokumenten schreibt, auch mit lokalen Ollama-Modellen.",
    "twitterDescription": "GPT Researcher: Recherche-Berichte mit Quellen aus Web und eigenen Dateien, mit Ollama-Unterstützung.",
    "audience": "Terminalerfahrene Anwender, die Recherche-Berichte mit eigener Modellumgebung erstellen möchten.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "gpt researcher review",
    "targetKeywords": [
      "gpt researcher test",
      "gpt researcher ollama",
      "gpt researcher lokal",
      "lokaler recherche agent",
      "ki recherche agent open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**GPT Researcher schreibt Recherche-Berichte mit Quellenangaben aus dem Web und Ihren eigenen Dokumenten und kann die Modellarbeit in Ollama erledigen.** Er ist unter Apache-2.0 kostenlos und quelloffen; Cloud-Modelle und der Suchdienst Tavily sind voreingestellt.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich GPT Researcher?",
        "answer": "Sie erhalten einen Bericht mit Quellen aus Webseiten und eigenen Dateien, und Sprachmodell wie Embeddings können in Ollama laufen. Seit 3.9.0 gibt es optional eine Zitatprüfung und ein Kostenlimit. Web-Recherche braucht weiterhin Internet.",
        "bullets": [
          "Standardmäßig kommen OpenAI und der Suchdienst Tavily zum Einsatz, beide mit API-Schlüssel.",
          "Neben dem Web lassen sich auch eigene Dokumente auswerten.",
          "Kostenlos unter Apache-2.0; gewählte Cloud-Anbieter bezahlen Sie selbst."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "GPT Researcher holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-gpt-researcher"
      },
      {
        "label": "GPT Researcher einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Einrichtung",
        "anchor": "local-setup"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Was den Rechner verlässt",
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
            "text": "GPT Researcher ist ein Open-Source-Agent, der belegte Recherche-Berichte schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie stellen eine Frage, er liest Quellen und liefert einen Bericht mit Links."
          }
        ],
        "items": [
          "Läuft mit Python oder Docker auf dem eigenen Rechner, mit Oberfläche im Browser.",
          "Unterstützt Ollama und OpenAI-kompatible lokale Server wie LM Studio oder vLLM.",
          "Recherchiert im Web, in eigenen Dokumenten oder in beidem.",
          "Laut Preisseite verkauft gptr.dev kein gehostetes Abo.",
          "Version 3.9.1 erschien am 27. Dezember 2026; 3.9.0 brachte einen Tag zuvor Sicherheitskorrekturen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat GPT Researcher nicht selbst ausprobiert. Diese Rezension stützt sich auf Dokumentation, Repository und Releases des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "GPT Researcher herunterladen",
        "content": [
          "**GPT Researcher wird aus dem Repository, als Python-Paket oder mit Docker installiert.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[gptr.dev](https://gptr.dev)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[gpt-researcher auf GitHub](https://github.com/assafelovic/gpt-researcher)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Erste Schritte](https://docs.gptr.dev/docs/gpt-researcher/getting-started)"
          },
          {
            "Angebot": "Lokale Modelle einrichten",
            "Link": "[LLMs konfigurieren](https://docs.gptr.dev/docs/gpt-researcher/llms)"
          },
          {
            "Angebot": "Suchmaschinen",
            "Link": "[Unterstützte Retriever](https://docs.gptr.dev/docs/gpt-researcher/search-engines)"
          }
        ],
        "note": "Erforderlich ist Python 3.12 oder neuer. Ein Desktop-Installer war nicht zu finden, ebenso keine Datenschutzerklärung auf gptr.dev."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "GPT Researcher"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "GPT Researcher": "v3.9.1"
          },
          {
            "Merkmal": "Letztes Update",
            "GPT Researcher": "27. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "GPT Researcher": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "GPT Researcher": "Mac, Windows, Linux (Python oder Docker)"
          },
          {
            "Merkmal": "Führt Modelle selbst aus",
            "GPT Researcher": "Nein, nutzt Ollama oder Anbieter"
          },
          {
            "Merkmal": "Preis",
            "GPT Researcher": "Kostenlos; Cloud-Anbieter extra"
          },
          {
            "Merkmal": "Betreuung",
            "GPT Researcher": "Assaf Elovic und Community"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-gpt-researcher",
        "title": "Was GPT Researcher macht",
        "content": [
          "**GPT Researcher plant Teilfragen zum Thema, sammelt Seiten oder Dokumente, filtert sie und schreibt einen Bericht mit Belegen.** Außerdem gibt es einen ausführlicheren Recherchemodus, der länger dauert.",
          "Lokale Dateien wie PDF, Word, Excel und Markdown können als Quellen dienen. Zum Projekt gehören auch eine Browser-Oberfläche und eine Python-Bibliothek.",
          "Seit Version 3.9.0 listet `researcher.verify_citations(report)` Links, die nicht aus der Recherche stammen, und `MAX_RESEARCH_COST` setzt eine Ausgabengrenze. Die Qualität des Berichts hängt stark vom Modell ab."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "GPT Researcher einrichten",
        "content": [
          "**Die Schritte folgen der README des Repositorys.**"
        ],
        "numberedItems": [
          "Installieren Sie Python 3.12 oder neuer.",
          "Klonen Sie das Repository mit `git clone https://github.com/assafelovic/gpt-researcher.git`.",
          "Tragen Sie Ihre API-Schlüssel oder die unten gezeigten Ollama-Einstellungen in eine `.env`-Datei ein.",
          "Führen Sie `pip install -r requirements.txt` aus; für Ollama zusätzlich `pip install langchain-ollama`.",
          "Starten Sie mit `python -m uvicorn main:app --reload` und öffnen Sie `http://localhost:8000`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Software:** Python 3.12 oder neuer, oder Docker.",
          "**Lokale Modelle:** Der Speicherbedarf hängt von den Modellen ab, die Ihr Ollama-Server lädt.",
          "**Cloud-Betrieb:** Die Modelle laufen beim Anbieter, den Sie bezahlen."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokale Einrichtung mit Ollama",
        "content": [
          "**Diese Einstellungen stammen aus der LLM-Dokumentation des Projekts.** Eine andere Doku-Seite nutzt ältere Variablennamen, halten Sie sich an die Hauptseite."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "`OLLAMA_BASE_URL=http://localhost:11434`",
            "Zweck": "Adresse von Ollama"
          },
          {
            "Einstellung": "`FAST_LLM=ollama:llama3`",
            "Zweck": "Modell für schnelle Teilaufgaben"
          },
          {
            "Einstellung": "`SMART_LLM=ollama:llama3`",
            "Zweck": "Modell zum Schreiben"
          },
          {
            "Einstellung": "`STRATEGIC_LLM=ollama:llama3`",
            "Zweck": "Modell zum Planen"
          },
          {
            "Einstellung": "`EMBEDDING=ollama:nomic-embed-text`",
            "Zweck": "Modell für Embeddings"
          },
          {
            "Einstellung": "`RETRIEVER=duckduckgo`",
            "Zweck": "Suche ohne API-Schlüssel"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Web-Bericht.** Stellen Sie eine Frage in der Browser-Oberfläche und exportieren Sie als PDF, Word oder Markdown.",
          "**Eigene Dateien.** Setzen Sie `DOC_PATH` auf einen Ordner und wählen Sie My Documents als Quelle (PDF, Text, CSV, Excel, Markdown, PowerPoint, Word).",
          "**Aus Python.** Installieren Sie `gpt-researcher` und rufen Sie `conduct_research()` und `write_report()` auf."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ollama-Paket fehlt.** Ohne `langchain-ollama` ist die Einrichtung unvollständig, besonders mit Docker.",
          "**Kein Suchschlüssel.** Tavily ist voreingestellt und braucht einen Schlüssel.",
          "**Dokumente fehlen in Docker.** Seit 3.9.0 enthalten Images keine lokalen Daten oder `.env`-Dateien; binden Sie sie beim Start ein.",
          "**Oberfläche auf anderem Host.** Tragen Sie dessen Adresse in `ALLOWED_WS_ORIGINS` ein."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Was Ihren Rechner verlässt",
        "content": [
          "**Ein lokales Modell hält die Modellaufrufe auf Ihrem Rechner; die Recherche selbst kann online gehen.**"
        ],
        "items": [
          "Die gewählte Suchmaschine erhält Ihre Suchanfragen, auch DuckDuckGo.",
          "Trefferseiten werden von den jeweiligen Websites geladen.",
          "Tavily ist die Standardsuche und benötigt einen API-Schlüssel.",
          "Mit einem TypeSafe-Schlüssel gehen Textpassagen an diesen Cloud-Filter; ohne ihn greift eine lokale Stichwort-Sortierung.",
          "Für Webrecherche ohne kommerziellen Suchdienst empfiehlt die Website ein selbst gehostetes SearXNG.",
          "Für Ollama braucht es das Zusatzpaket `langchain-ollama`, besonders mit Docker."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Wenn Sie die Weboberfläche betreiben, nutzen Sie 3.9.0 oder neuer: Das behebt eine als hoch eingestufte [Script-Injection-Lücke](https://github.com/assafelovic/gpt-researcher/security/advisories/GHSA-xf9m-f693-q3pw), über die Befehle auf dem Host laufen konnten, und eine Template-Injection im PDF-Export."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GPT Researcher im Vergleich mit Alternativen",
        "content": [
          "Alle vier arbeiten auch mit lokalen Modellen."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "GPT Researcher",
            "Sinnvoll, wenn": "Sie wollen lange Berichte mit Quellen von einem skriptbaren Agenten, der auch Ihre Dateien liest",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
            "Sinnvoll, wenn": "Sie ein auf lokalen Betrieb ausgelegtes Recherche-Tool wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Vane](/de/power-local-llm/vane-review)",
            "Sinnvoll, wenn": "Sie eine Antwort-Suchmaschine im Browser wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[SurfSense](/de/power-local-llm/surfsense-review)",
            "Sinnvoll, wenn": "Sie eine Wissensbasis über Ihre Dokumente wollen",
            "Preis": "Selbsthosting kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Arbeitet GPT Researcher komplett offline?",
            "a": "Nicht bei Webrecherche. Mit lokalen Dokumenten und lokalem Modell entfallen Suchanfragen, eine vollständige Offline-Anleitung gibt es aber nicht."
          },
          {
            "q": "Brauche ich einen OpenAI-Schlüssel?",
            "a": "Nicht, wenn Sie Modell und Embeddings lokal konfigurieren. Der Standard-Schnellstart verlangt einen."
          },
          {
            "q": "Was kostet ein Bericht über die Cloud?",
            "a": "Der Entwickler nennt rund 0,08 USD und eine Minute je Bericht mit den Standardmodellen, zahlbar an die Anbieter. Preise in Deutschland können abweichen."
          },
          {
            "q": "Gibt es eine gehostete Version?",
            "a": "Laut Preisseite gibt es derzeit keinen eigenen gehosteten Dienst."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "GPT Researcher passt zu Menschen, die schriftliche Recherche mit Quellen wollen und bereit sind, ihn einzurichten.",
          "Zu beachten: Cloud-Dienste sind voreingestellt, der lokale Betrieb braucht mehrere Einstellungen, und ältere Versionen der Weboberfläche brauchen die Sicherheitskorrekturen aus 3.9.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/assafelovic/gpt-researcher) — Funktionen, Installation und Lizenz.",
          "[LLM configuration](https://docs.gptr.dev/docs/gpt-researcher/llms) — Ollama und lokale Server.",
          "[Search engines](https://docs.gptr.dev/docs/gpt-researcher/search-engines) — Retriever und API-Schlüssel.",
          "[Releases](https://github.com/assafelovic/gpt-researcher/releases) — Versionen 3.9.0 und 3.9.1.",
          "[Pricing](https://gptr.dev/pricing.md) — Preis und Hosting."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Local Deep Research Review](/de/power-local-llm/local-deep-research-review) — ein weiterer Recherche-Agent.",
          "[Ollama Review](/de/power-local-llm/ollama-local-ai-review) — die oben genutzte lokale Laufzeit.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/gpt-researcher-review-hero-es.webp",
    "title": "Reseña de GPT Researcher: informes con citas y Ollama",
    "seoTitle": "Reseña de GPT Researcher: informes con citas y Ollama",
    "intro": "GPT Researcher es un agente gratuito y de código abierto que busca fuentes y escribe un informe con citas. Puede usar un modelo local con Ollama. Aquí ves la configuración, qué sigue saliendo a internet y con qué compararlo.",
    "metaDescription": "Reseña de GPT Researcher: agente gratuito de código abierto que redacta informes con citas de la web y tus documentos, con modelos locales en Ollama.",
    "twitterDescription": "GPT Researcher: informes de investigación con citas de la web y tus archivos, compatible con Ollama.",
    "audience": "Personas cómodas con la terminal que quieren informes usando su propio entorno de modelos.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "gpt researcher review",
    "targetKeywords": [
      "gpt researcher análisis",
      "gpt researcher ollama",
      "gpt researcher local",
      "agente de investigación local",
      "agente investigación código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**GPT Researcher redacta informes de investigación con citas a partir de la web y de tus propios documentos, y puede hacer el trabajo del modelo en Ollama.** Es gratis y de código abierto bajo Apache-2.0; por defecto usa modelos en la nube y el buscador Tavily.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena probar GPT Researcher?",
        "answer": "Obtienes un informe con citas de páginas web y de tus archivos, y tanto el modelo como los embeddings pueden ejecutarse en Ollama. Desde la 3.9.0 hay además verificación de citas y límite de gasto opcionales. La búsqueda web sigue necesitando internet.",
        "bullets": [
          "Por defecto usa OpenAI y el buscador Tavily, ambos con clave de API.",
          "Además de la web puede investigar tus documentos.",
          "Gratis con licencia Apache-2.0; pagas los proveedores en la nube que elijas."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar GPT Researcher",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-gpt-researcher"
      },
      {
        "label": "Cómo configurar GPT Researcher",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Configuración local",
        "anchor": "local-setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Qué sale de tu equipo",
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
            "text": "GPT Researcher es un agente de código abierto que redacta informes de investigación con citas."
          },
          {
            "type": "plain-terms",
            "text": "Haces una pregunta, lee fuentes y te entrega un informe con enlaces."
          }
        ],
        "items": [
          "Funciona en tu equipo con Python o Docker, con interfaz en el navegador.",
          "Admite Ollama y servidores locales compatibles con OpenAI como LM Studio o vLLM.",
          "Investiga en la web, en tus documentos o en ambos.",
          "Según su página de precios, gptr.dev no vende suscripción alojada.",
          "La versión 3.9.1 salió el 27 de diciembre de 2026; la 3.9.0, un día antes, trajo correcciones de seguridad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado GPT Researcher de forma práctica. Esta reseña se basa en la documentación, el repositorio y las versiones publicadas del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar GPT Researcher",
        "content": [
          "**GPT Researcher se instala desde su repositorio, como paquete de Python o con Docker.**"
        ],
        "columns": [
          "Recurso",
          "Enlace"
        ],
        "rows": [
          {
            "Recurso": "Sitio web",
            "Enlace": "[gptr.dev](https://gptr.dev)"
          },
          {
            "Recurso": "Código fuente",
            "Enlace": "[gpt-researcher en GitHub](https://github.com/assafelovic/gpt-researcher)"
          },
          {
            "Recurso": "Guía de instalación",
            "Enlace": "[Primeros pasos](https://docs.gptr.dev/docs/gpt-researcher/getting-started)"
          },
          {
            "Recurso": "Configurar modelos locales",
            "Enlace": "[Configurar LLM](https://docs.gptr.dev/docs/gpt-researcher/llms)"
          },
          {
            "Recurso": "Buscadores",
            "Enlace": "[Buscadores admitidos](https://docs.gptr.dev/docs/gpt-researcher/search-engines)"
          }
        ],
        "note": "Requiere Python 3.12 o posterior. No se encontró instalador de escritorio ni política de privacidad en gptr.dev a 18 de diciembre de 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "GPT Researcher"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "GPT Researcher": "v3.9.1"
          },
          {
            "Atributo": "Última actualización",
            "GPT Researcher": "27 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "GPT Researcher": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "GPT Researcher": "Mac, Windows, Linux (Python o Docker)"
          },
          {
            "Atributo": "Ejecuta modelos",
            "GPT Researcher": "No, usa Ollama o un proveedor"
          },
          {
            "Atributo": "Precio",
            "GPT Researcher": "Gratis; la nube se paga aparte"
          },
          {
            "Atributo": "Responsable",
            "GPT Researcher": "Assaf Elovic y la comunidad"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-gpt-researcher",
        "title": "Qué hace GPT Researcher",
        "content": [
          "**GPT Researcher planifica preguntas sobre tu tema, recoge páginas o documentos, los filtra y escribe un informe con citas.** También tiene un modo de investigación más profunda que tarda más.",
          "Archivos locales como PDF, Word, Excel y Markdown pueden servir de fuentes. El proyecto incluye además una interfaz web y una biblioteca de Python.",
          "Desde la versión 3.9.0, `researcher.verify_citations(report)` lista los enlaces que no proceden de la investigación y `MAX_RESEARCH_COST` fija un límite de gasto. La calidad del informe depende mucho del modelo."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar GPT Researcher",
        "content": [
          "**Los pasos siguen el README del repositorio.**"
        ],
        "numberedItems": [
          "Instala Python 3.12 o posterior.",
          "Clona el repositorio con `git clone https://github.com/assafelovic/gpt-researcher.git`.",
          "Pon tus claves de API, o los ajustes de Ollama de abajo, en un archivo `.env`.",
          "Ejecuta `pip install -r requirements.txt`; para Ollama, además `pip install langchain-ollama`.",
          "Arranca con `python -m uvicorn main:app --reload` y abre `http://localhost:8000`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Software:** Python 3.12 o posterior, o Docker.",
          "**Modelos locales:** la memoria depende de los modelos que cargue tu servidor Ollama.",
          "**Uso en la nube:** los modelos se ejecutan en el proveedor que pagas."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configuración local con Ollama",
        "content": [
          "**Estos ajustes proceden de la documentación de LLM del proyecto.** Otra página usa nombres de variables antiguos; sigue la principal."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "`OLLAMA_BASE_URL=http://localhost:11434`",
            "Para qué sirve": "Dirección de Ollama"
          },
          {
            "Ajuste": "`FAST_LLM=ollama:llama3`",
            "Para qué sirve": "Modelo para subtareas rápidas"
          },
          {
            "Ajuste": "`SMART_LLM=ollama:llama3`",
            "Para qué sirve": "Modelo para redactar"
          },
          {
            "Ajuste": "`STRATEGIC_LLM=ollama:llama3`",
            "Para qué sirve": "Modelo para planificar"
          },
          {
            "Ajuste": "`EMBEDDING=ollama:nomic-embed-text`",
            "Para qué sirve": "Modelo de embeddings"
          },
          {
            "Ajuste": "`RETRIEVER=duckduckgo`",
            "Para qué sirve": "Búsqueda sin clave de API"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Informe web.** Haz una pregunta en la interfaz del navegador y exporta a PDF, Word o Markdown.",
          "**Tus archivos.** Apunta `DOC_PATH` a una carpeta y elige My Documents como fuente (PDF, texto, CSV, Excel, Markdown, PowerPoint, Word).",
          "**Desde Python.** Instala `gpt-researcher` y llama a `conduct_research()` y `write_report()`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Falta el paquete de Ollama.** Sin `langchain-ollama` la configuración queda incompleta, sobre todo con Docker.",
          "**Sin clave de búsqueda.** Tavily es el buscador por defecto y necesita clave.",
          "**Faltan documentos en Docker.** Desde la 3.9.0 las imágenes no incluyen datos locales ni `.env`; móntalos al ejecutar.",
          "**Interfaz en otro equipo.** Añade su dirección a `ALLOWED_WS_ORIGINS`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Qué sale de tu equipo",
        "content": [
          "**Un modelo local mantiene las llamadas al modelo en tu equipo; la investigación en sí puede salir a internet.**"
        ],
        "items": [
          "El buscador elegido recibe tus consultas, también DuckDuckGo.",
          "Las páginas de resultados se descargan de sus sitios.",
          "Tavily es el buscador por defecto y necesita clave de API.",
          "Con una clave de TypeSafe, fragmentos de texto van a ese filtro en la nube; sin ella se usa una clasificación local por palabras.",
          "Para investigar en la web sin un buscador comercial, el sitio sugiere un SearXNG autoalojado.",
          "Ollama necesita el paquete adicional `langchain-ollama`, sobre todo con Docker."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Si usas la interfaz web, instala la 3.9.0 o posterior: corrige una [inyección de scripts](https://github.com/assafelovic/gpt-researcher/security/advisories/GHSA-xf9m-f693-q3pw) de gravedad alta que podía ejecutar comandos en el servidor y una inyección de plantillas al exportar PDF."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GPT Researcher frente a las alternativas",
        "content": [
          "Las cuatro pueden usar modelos locales."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "GPT Researcher",
            "Elígela si": "Quieres informes largos con citas de un agente programable que también lea tus archivos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
            "Elígela si": "Quieres una herramienta pensada para uso local",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Vane](/es/power-local-llm/vane-review)",
            "Elígela si": "Quieres un buscador con respuestas en el navegador",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[SurfSense](/es/power-local-llm/surfsense-review)",
            "Elígela si": "Quieres una base de conocimiento de tus documentos",
            "Precio": "Autoalojar es gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿GPT Researcher funciona totalmente sin conexión?",
            "a": "No para investigar en la web. Con documentos y modelo locales evitas las búsquedas, pero el proyecto no ofrece una receta offline completa."
          },
          {
            "q": "¿Necesito una clave de OpenAI?",
            "a": "No si configuras modelo y embeddings locales. El inicio rápido por defecto sí la pide."
          },
          {
            "q": "¿Cuánto cuesta un informe en la nube?",
            "a": "El desarrollador indica unos 0,08 USD y un minuto por informe con los modelos por defecto, pagados a los proveedores. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "q": "¿Hay versión alojada?",
            "a": "La página de precios dice que hoy no existe un servicio alojado propio."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "GPT Researcher encaja con quien quiere investigación escrita y citada y está dispuesto a configurarlo.",
          "Ten presente: los servicios en la nube son el valor por defecto, el uso local requiere varios ajustes y las versiones antiguas de la interfaz web necesitan las correcciones de la 3.9.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/assafelovic/gpt-researcher) — funciones, instalación y licencia.",
          "[LLM configuration](https://docs.gptr.dev/docs/gpt-researcher/llms) — ajustes de Ollama y servidores locales.",
          "[Search engines](https://docs.gptr.dev/docs/gpt-researcher/search-engines) — buscadores y claves.",
          "[Releases](https://github.com/assafelovic/gpt-researcher/releases) — versiones 3.9.0 y 3.9.1.",
          "[Pricing](https://gptr.dev/pricing.md) — precio y alojamiento."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Local Deep Research](/es/power-local-llm/local-deep-research-review) — otro agente de investigación.",
          "[Análisis de Ollama](/es/power-local-llm/ollama-local-ai-review) — el motor local usado arriba.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/gpt-researcher-review-hero-fr.webp",
    "title": "Avis GPT Researcher : des rapports sourcés avec Ollama",
    "seoTitle": "Avis GPT Researcher : des rapports sourcés avec Ollama",
    "intro": "GPT Researcher est un agent gratuit et open source qui cherche des sources et rédige un rapport avec citations. Il peut utiliser un modèle local avec Ollama. Voici la configuration, ce qui part sur internet et les outils à comparer.",
    "metaDescription": "Avis GPT Researcher : agent gratuit et open source qui rédige des rapports sourcés à partir du web et de vos documents, avec des modèles locaux Ollama.",
    "twitterDescription": "GPT Researcher : des rapports de recherche sourcés depuis le web et vos fichiers, avec Ollama.",
    "audience": "Utilisateurs à l’aise avec le terminal qui veulent des rapports avec leur propre environnement de modèles.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "gpt researcher review",
    "targetKeywords": [
      "gpt researcher avis",
      "gpt researcher ollama",
      "gpt researcher local",
      "agent de recherche local",
      "agent recherche open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**GPT Researcher rédige des rapports de recherche avec sources à partir du web et de vos propres documents, et peut confier le travail du modèle à Ollama.** Il est gratuit et open source sous Apache-2.0 ; les modèles cloud et le moteur Tavily sont utilisés par défaut.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer GPT Researcher ?",
        "answer": "Vous obtenez un rapport sourcé à partir de pages web et de vos fichiers, et le modèle comme les embeddings peuvent tourner dans Ollama. Depuis la 3.9.0, une vérification des citations et un budget de dépense sont proposés en option. La recherche web nécessite toujours internet.",
        "bullets": [
          "Par défaut : OpenAI et le moteur Tavily, tous deux avec clé d’API.",
          "Il peut aussi analyser vos documents.",
          "Gratuit sous Apache-2.0 ; les fournisseurs cloud choisis sont à votre charge."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir GPT Researcher",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctionnement",
        "anchor": "what-is-gpt-researcher"
      },
      {
        "label": "Installer et configurer GPT Researcher",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Configuration locale",
        "anchor": "local-setup"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Ce qui quitte votre machine",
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
            "text": "GPT Researcher est un agent open source qui rédige des rapports de recherche sourcés."
          },
          {
            "type": "plain-terms",
            "text": "Vous posez une question, il lit des sources et vous remet un rapport avec des liens."
          }
        ],
        "items": [
          "Tourne sur votre ordinateur avec Python ou Docker, avec interface dans le navigateur.",
          "Prend en charge Ollama et les serveurs locaux compatibles OpenAI comme LM Studio ou vLLM.",
          "Recherche sur le web, dans vos documents ou les deux.",
          "Selon sa page tarifaire, gptr.dev ne vend pas d’abonnement hébergé.",
          "La version 3.9.1 est sortie le 27 décembre 2026 ; la 3.9.0, la veille, a apporté des correctifs de sécurité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas essayé GPT Researcher en pratique. Cet avis repose sur la documentation, le dépôt et les versions publiées par le projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir GPT Researcher",
        "content": [
          "**GPT Researcher s’installe depuis son dépôt, comme paquet Python ou avec Docker.**"
        ],
        "columns": [
          "Ressource",
          "Lien"
        ],
        "rows": [
          {
            "Ressource": "Site web",
            "Lien": "[gptr.dev](https://gptr.dev)"
          },
          {
            "Ressource": "Code source",
            "Lien": "[gpt-researcher sur GitHub](https://github.com/assafelovic/gpt-researcher)"
          },
          {
            "Ressource": "Guide d’installation",
            "Lien": "[Prise en main](https://docs.gptr.dev/docs/gpt-researcher/getting-started)"
          },
          {
            "Ressource": "Configurer un modèle local",
            "Lien": "[Configurer les LLM](https://docs.gptr.dev/docs/gpt-researcher/llms)"
          },
          {
            "Ressource": "Moteurs de recherche",
            "Lien": "[Moteurs pris en charge](https://docs.gptr.dev/docs/gpt-researcher/search-engines)"
          }
        ],
        "note": "Python 3.12 ou plus récent est requis. Aucun installateur de bureau ni politique de confidentialité sur gptr.dev n’a été trouvé au 18 décembre 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "GPT Researcher"
        ],
        "rows": [
          {
            "Critère": "Version",
            "GPT Researcher": "v3.9.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "GPT Researcher": "27 décembre 2026"
          },
          {
            "Critère": "Licence",
            "GPT Researcher": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "GPT Researcher": "Mac, Windows, Linux (Python ou Docker)"
          },
          {
            "Critère": "Exécute les modèles",
            "GPT Researcher": "Non, via Ollama ou un fournisseur"
          },
          {
            "Critère": "Prix",
            "GPT Researcher": "Gratuit ; le cloud est en sus"
          },
          {
            "Critère": "Mainteneur",
            "GPT Researcher": "Assaf Elovic et la communauté"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-gpt-researcher",
        "title": "Ce que fait GPT Researcher",
        "content": [
          "**GPT Researcher planifie des questions sur votre sujet, collecte des pages ou documents, les filtre et rédige un rapport avec citations.** Un mode de recherche approfondie, plus long, existe aussi.",
          "Des fichiers locaux (PDF, Word, Excel, Markdown) peuvent servir de sources. Le projet fournit aussi une interface web et une bibliothèque Python.",
          "Depuis la version 3.9.0, `researcher.verify_citations(report)` liste les liens absents de la recherche et `MAX_RESEARCH_COST` fixe un plafond de dépense. La qualité du rapport dépend fortement du modèle."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer GPT Researcher",
        "content": [
          "**Les étapes suivent le README du dépôt.**"
        ],
        "numberedItems": [
          "Installez Python 3.12 ou plus récent.",
          "Clonez le dépôt avec `git clone https://github.com/assafelovic/gpt-researcher.git`.",
          "Placez vos clés d’API, ou les réglages Ollama ci-dessous, dans un fichier `.env`.",
          "Exécutez `pip install -r requirements.txt` ; pour Ollama, ajoutez `pip install langchain-ollama`.",
          "Lancez `python -m uvicorn main:app --reload` et ouvrez `http://localhost:8000`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Logiciel :** Python 3.12 ou plus récent, ou Docker.",
          "**Modèles locaux :** la mémoire dépend des modèles chargés par votre serveur Ollama.",
          "**Usage cloud :** les modèles tournent chez le fournisseur que vous payez."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configuration locale avec Ollama",
        "content": [
          "**Ces réglages viennent de la documentation LLM du projet.** Une autre page utilise d’anciens noms de variables : suivez la page principale."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "`OLLAMA_BASE_URL=http://localhost:11434`",
            "Rôle": "Adresse d’Ollama"
          },
          {
            "Réglage": "`FAST_LLM=ollama:llama3`",
            "Rôle": "Modèle des petites tâches"
          },
          {
            "Réglage": "`SMART_LLM=ollama:llama3`",
            "Rôle": "Modèle de rédaction"
          },
          {
            "Réglage": "`STRATEGIC_LLM=ollama:llama3`",
            "Rôle": "Modèle de planification"
          },
          {
            "Réglage": "`EMBEDDING=ollama:nomic-embed-text`",
            "Rôle": "Modèle d’embeddings"
          },
          {
            "Réglage": "`RETRIEVER=duckduckgo`",
            "Rôle": "Recherche sans clé d’API"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Rapport web.** Posez une question dans l’interface du navigateur et exportez en PDF, Word ou Markdown.",
          "**Vos fichiers.** Pointez `DOC_PATH` vers un dossier et choisissez My Documents comme source (PDF, texte, CSV, Excel, Markdown, PowerPoint, Word).",
          "**Depuis Python.** Installez `gpt-researcher`, puis appelez `conduct_research()` et `write_report()`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Paquet Ollama manquant.** Sans `langchain-ollama`, la configuration est incomplète, surtout avec Docker.",
          "**Pas de clé de recherche.** Tavily est le moteur par défaut et demande une clé.",
          "**Documents absents dans Docker.** Depuis la 3.9.0, les images n’incluent plus les données locales ni `.env` ; montez-les à l’exécution.",
          "**Interface sur un autre hôte.** Ajoutez son adresse à `ALLOWED_WS_ORIGINS`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Ce qui quitte votre machine",
        "content": [
          "**Un modèle local garde les appels au modèle sur votre machine ; la recherche elle-même peut passer par internet.**"
        ],
        "items": [
          "Le moteur choisi reçoit vos requêtes, y compris DuckDuckGo.",
          "Les pages de résultats sont téléchargées depuis leurs sites.",
          "Tavily est le moteur par défaut et demande une clé d’API.",
          "Avec une clé TypeSafe, des passages partent vers ce filtre cloud ; sinon un classement local par mots-clés est utilisé.",
          "Pour chercher sur le web sans service commercial, le site suggère un SearXNG auto-hébergé.",
          "Ollama demande le paquet `langchain-ollama`, surtout avec Docker."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Si vous utilisez l’interface web, installez la 3.9.0 ou plus : elle corrige une [injection de script](https://github.com/assafelovic/gpt-researcher/security/advisories/GHSA-xf9m-f693-q3pw) de gravité élevée qui pouvait exécuter des commandes sur l’hôte, ainsi qu’une injection de modèle à l’export PDF."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GPT Researcher face aux alternatives",
        "content": [
          "Les quatre peuvent utiliser des modèles locaux."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "GPT Researcher",
            "À choisir si": "Vous voulez de longs rapports sourcés d’un agent scriptable qui lit aussi vos fichiers",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
            "À choisir si": "Vous voulez un outil conçu pour le local",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Vane](/fr/power-local-llm/vane-review)",
            "À choisir si": "Vous voulez un moteur à réponses dans le navigateur",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[SurfSense](/fr/power-local-llm/surfsense-review)",
            "À choisir si": "Vous voulez une base de connaissances sur vos documents",
            "Prix": "Auto-hébergement gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "GPT Researcher est-il totalement hors ligne ?",
            "a": "Pas pour la recherche web. Avec documents et modèle locaux, plus de requêtes, mais le projet ne fournit pas de recette hors ligne complète."
          },
          {
            "q": "Faut-il une clé OpenAI ?",
            "a": "Non si le modèle et les embeddings sont locaux. Le démarrage par défaut en demande une."
          },
          {
            "q": "Combien coûte un rapport dans le cloud ?",
            "a": "Le développeur annonce environ 0,08 USD et une minute par rapport avec les modèles par défaut, payés aux fournisseurs. Les prix en France peuvent varier."
          },
          {
            "q": "Existe-t-il une version hébergée ?",
            "a": "La page tarifaire indique qu’il n’y a pas de service hébergé officiel aujourd’hui."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "GPT Researcher convient à ceux qui veulent une recherche rédigée et sourcée et acceptent de le configurer.",
          "À garder en tête : les services cloud sont le réglage par défaut, l’usage local demande plusieurs réglages et les anciennes versions de l’interface web ont besoin des correctifs de la 3.9.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/assafelovic/gpt-researcher) — fonctions, installation et licence.",
          "[LLM configuration](https://docs.gptr.dev/docs/gpt-researcher/llms) — réglages Ollama et serveurs locaux.",
          "[Search engines](https://docs.gptr.dev/docs/gpt-researcher/search-engines) — moteurs et clés d’API.",
          "[Releases](https://github.com/assafelovic/gpt-researcher/releases) — versions 3.9.0 et 3.9.1.",
          "[Pricing](https://gptr.dev/pricing.md) — prix et hébergement."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Local Deep Research](/fr/power-local-llm/local-deep-research-review) — un autre agent de recherche.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-local-ai-review) — le moteur local utilisé ci-dessus.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/gpt-researcher-review-hero-ja.webp",
    "title": "GPT Researcherレビュー：出典付きAI調査",
    "seoTitle": "GPT Researcherレビュー：出典付きAI調査",
    "intro": "GPT Researcherは、情報源を検索して出典付きレポートを書く無料のオープンソースエージェントです。Ollama経由でローカルモデルも使えます。設定方法、外部に送られる情報、比較すべきツールを説明します。",
    "metaDescription": "GPT Researcherレビュー：Webと手元の文書から出典付きレポートを書く無料のオープンソースエージェント。Ollamaのローカルモデルも使えます。",
    "twitterDescription": "GPT Researcher：Webと自分のファイルから出典付きの調査レポート。Ollama対応。",
    "audience": "ターミナル操作に慣れ、自分のモデル環境で調査レポートを作りたい方。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "gpt researcher review",
    "targetKeywords": [
      "gpt researcher レビュー",
      "gpt researcher ollama",
      "gpt researcher ローカル",
      "ローカル調査エージェント",
      "調査ai オープンソース"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**GPT ResearcherはWebと自分の文書から出典付きの調査レポートを書き、モデルの処理をOllamaに任せることもできます。** Apache-2.0の無料オープンソースで、初期設定はクラウドモデルと検索サービスTavilyです。",
    "quickAnswerTop": {
      "ja": {
        "question": "GPT Researcherを試す理由は？",
        "answer": "Webページと自分のファイルから出典付きレポートが作れ、言語モデルも埋め込みもOllamaで動かせます。3.9.0からは引用チェックと費用上限も任意で使えます。Web調査にはインターネットが必要です。",
        "bullets": [
          "既定ではOpenAIと検索サービスTavilyを使い、どちらもAPIキーが必要です。",
          "Webだけでなく手元の文書も調査できます。",
          "Apache-2.0で無料。選んだクラウド事業者の料金は別途です。"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-gpt-researcher"
      },
      {
        "label": "GPT Researcherのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカル設定",
        "anchor": "local-setup"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "外部に送られる情報",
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
            "text": "GPT Researcherは出典付きの調査レポートを書くオープンソースエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "質問すると情報源を読み、リンク付きのレポートを返します。"
          }
        ],
        "items": [
          "PythonまたはDockerで自分の機器上で動き、ブラウザ画面があります。",
          "Ollamaと、LM StudioやvLLMなどOpenAI互換のローカルサーバーに対応します。",
          "Web、手元の文書、またはその両方を調査します。",
          "料金ページによると、gptr.devはホスト型の定額プランを販売していません。",
          "バージョン3.9.1は2026年12月27日公開。前日の3.9.0でセキュリティ修正が入りました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはGPT Researcherを実機で検証していません。本レビューは公式ドキュメント、リポジトリ、リリース情報に基づいています。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "GPT Researcherの入手",
        "content": [
          "**GPT Researcherはリポジトリ、Pythonパッケージ、またはDockerで導入します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[gptr.dev](https://gptr.dev)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのgpt-researcher](https://github.com/assafelovic/gpt-researcher)"
          },
          {
            "項目": "導入ガイド",
            "リンク": "[はじめに](https://docs.gptr.dev/docs/gpt-researcher/getting-started)"
          },
          {
            "項目": "ローカルモデルの設定",
            "リンク": "[LLMの設定](https://docs.gptr.dev/docs/gpt-researcher/llms)"
          },
          {
            "項目": "検索エンジン",
            "リンク": "[対応する検索手段](https://docs.gptr.dev/docs/gpt-researcher/search-engines)"
          }
        ],
        "note": "Python 3.12以降が必要です。2026年12月18日時点で、デスクトップ用インストーラーもgptr.devのプライバシーポリシーも見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一覧",
        "columns": [
          "項目",
          "GPT Researcher"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "GPT Researcher": "v3.9.1"
          },
          {
            "項目": "最終更新",
            "GPT Researcher": "2026年12月27日"
          },
          {
            "項目": "ライセンス",
            "GPT Researcher": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "GPT Researcher": "Mac、Windows、Linux（PythonかDocker）"
          },
          {
            "項目": "モデルの実行",
            "GPT Researcher": "非対応。Ollamaや事業者を利用"
          },
          {
            "項目": "価格",
            "GPT Researcher": "無料。クラウド利用は別料金"
          },
          {
            "項目": "保守",
            "GPT Researcher": "Assaf Elovicとコミュニティ"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-gpt-researcher",
        "title": "GPT Researcherでできること",
        "content": [
          "**GPT Researcherはテーマについて問いを立て、ページや文書を集めて選別し、出典付きレポートを書きます。** 時間をかけるより深い調査モードもあります。",
          "PDF、Word、Excel、Markdownなどのローカルファイルも情報源にできます。ブラウザ画面とPythonライブラリも用意されています。",
          "3.9.0以降は`researcher.verify_citations(report)`で調査に由来しないリンクを一覧でき、`MAX_RESEARCH_COST`で費用上限を設定できます。レポートの質はモデルに大きく左右されます。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "GPT Researcherのセットアップ手順",
        "content": [
          "**手順はリポジトリのREADMEに沿っています。**"
        ],
        "numberedItems": [
          "Python 3.12以降をインストールします。",
          "`git clone https://github.com/assafelovic/gpt-researcher.git`でリポジトリを取得します。",
          "APIキー、または下記のOllama設定を`.env`ファイルに書きます。",
          "`pip install -r requirements.txt`を実行し、Ollamaなら`pip install langchain-ollama`も追加します。",
          "`python -m uvicorn main:app --reload`で起動し、`http://localhost:8000`を開きます。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**ソフトウェア：** Python 3.12以降、またはDocker。",
          "**ローカルモデル：** 必要メモリはOllamaが読み込むモデル次第です。",
          "**クラウド利用：** モデルは料金を払う事業者側で動きます。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollamaでのローカル設定",
        "content": [
          "**以下はプロジェクトのLLM文書にある設定です。** 別の文書ページは古い変数名を使うため、本ページ側に従ってください。"
        ],
        "columns": [
          "設定",
          "役割"
        ],
        "rows": [
          {
            "設定": "`OLLAMA_BASE_URL=http://localhost:11434`",
            "役割": "Ollamaの場所"
          },
          {
            "設定": "`FAST_LLM=ollama:llama3`",
            "役割": "軽い作業用モデル"
          },
          {
            "設定": "`SMART_LLM=ollama:llama3`",
            "役割": "執筆用モデル"
          },
          {
            "設定": "`STRATEGIC_LLM=ollama:llama3`",
            "役割": "計画用モデル"
          },
          {
            "設定": "`EMBEDDING=ollama:nomic-embed-text`",
            "役割": "埋め込み用モデル"
          },
          {
            "設定": "`RETRIEVER=duckduckgo`",
            "役割": "APIキー不要の検索"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**Web調査。** ブラウザ画面で質問し、PDF・Word・Markdownに出力します。",
          "**手元のファイル。** `DOC_PATH`でフォルダーを指定し、ソースにMy Documentsを選びます（PDF、テキスト、CSV、Excel、Markdown、PowerPoint、Word）。",
          "**Pythonから。** `gpt-researcher`を入れ、`conduct_research()`と`write_report()`を呼びます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Ollamaパッケージ不足。** `langchain-ollama`がないと設定が不完全です（特にDocker）。",
          "**検索キーがない。** 初期の検索はTavilyでキーが必要です。",
          "**Dockerに文書がない。** 3.9.0からイメージにローカルデータや`.env`は含まれません。実行時にマウントします。",
          "**別ホストから画面を開く。** そのアドレスを`ALLOWED_WS_ORIGINS`に追加します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "外部に送られる情報",
        "content": [
          "**ローカルモデルならモデル呼び出しは手元で完結しますが、調査そのものはオンラインに出ることがあります。**"
        ],
        "items": [
          "DuckDuckGoを含め、選んだ検索エンジンに検索語が送られます。",
          "検索結果のページは各サイトから取得します。",
          "既定の検索はTavilyで、APIキーが必要です。",
          "TypeSafeのキーを設定すると文章がそのクラウドフィルターに送られ、未設定ならローカルのキーワード順位付けになります。",
          "商用検索を使わないWeb調査には、公式サイトが自己ホストのSearXNGを挙げています。",
          "Ollamaには追加パッケージ`langchain-ollama`が必要で、Dockerでは特に注意します。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Web画面を使うなら3.9.0以降にしてください。ホストでコマンドを実行され得る深刻度「高」の[スクリプト挿入の脆弱性](https://github.com/assafelovic/gpt-researcher/security/advisories/GHSA-xf9m-f693-q3pw)と、PDF出力のテンプレート挿入が修正されています。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GPT Researcherと代替ツールの比較",
        "content": [
          "4つともローカルモデルに対応します。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "GPT Researcher",
            "向いている場合": "自分のファイルも読めるスクリプト対応エージェントで、出典付きの長いレポートが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Local Deep Research](/ja/power-local-llm/local-deep-research-review)",
            "向いている場合": "ローカル利用を前提にした調査ツールが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Vane](/ja/power-local-llm/vane-review)",
            "向いている場合": "ブラウザで回答型の検索がしたい",
            "価格": "無料"
          },
          {
            "ツール": "[SurfSense](/ja/power-local-llm/surfsense-review)",
            "向いている場合": "自分の文書の知識ベースが欲しい",
            "価格": "自己ホストは無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "完全にオフラインで使えますか？",
            "a": "Web調査では使えません。文書とモデルがローカルなら検索は不要ですが、完全なオフライン手順は示されていません。"
          },
          {
            "q": "OpenAIのキーは必要ですか？",
            "a": "モデルと埋め込みをローカルに設定すれば不要です。既定の手順では求められます。"
          },
          {
            "q": "クラウドでの1件あたりの費用は？",
            "a": "開発者は既定モデルで約0.08米ドル、約1分としており、支払先は各事業者です。 日本での価格は地域や販売店によって異なります。"
          },
          {
            "q": "ホスト版はありますか？",
            "a": "料金ページによると、現在は公式のホスト型サービスはありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "GPT Researcherは、出典付きの調査文書が欲しく、設定をいとわない人に向いています。",
          "留意点：初期設定はクラウドサービスで、ローカル利用には複数の設定が必要です。古いWeb画面には3.9.0のセキュリティ修正が必要です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/assafelovic/gpt-researcher) — 機能、導入、ライセンス.",
          "[LLM configuration](https://docs.gptr.dev/docs/gpt-researcher/llms) — Ollamaとローカルサーバーの設定.",
          "[Search engines](https://docs.gptr.dev/docs/gpt-researcher/search-engines) — 検索手段とAPIキー.",
          "[Releases](https://github.com/assafelovic/gpt-researcher/releases) — バージョン3.9.0と3.9.1。",
          "[Pricing](https://gptr.dev/pricing.md) — 料金とホスティング."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Local Deep Researchレビュー](/ja/power-local-llm/local-deep-research-review) — 別の調査エージェント.",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-local-ai-review) — 上で使ったローカル実行環境.",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/gpt-researcher-review-hero-zh.webp",
    "title": "GPT Researcher 评测：生成带引用的研究报告",
    "seoTitle": "GPT Researcher 评测：生成带引用的研究报告",
    "intro": "GPT Researcher是一款免费开源的智能体，可检索资料并撰写带引用的报告，也能通过Ollama使用本地模型。本文介绍配置方法、哪些内容仍会联网，以及可对比的工具。",
    "metaDescription": "GPT Researcher 评测：免费开源的研究智能体，从网页和你自己的文档中检索资料，撰写附带引用来源的研究报告；语言模型和嵌入模型都可通过 Ollama 在本地运行。",
    "twitterDescription": "GPT Researcher：从网页和自有文件生成带引用的研究报告，支持 Ollama。",
    "audience": "熟悉命令行、想用自己的模型环境生成研究报告的用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "gpt researcher review",
    "targetKeywords": [
      "gpt researcher评测",
      "gpt researcher ollama",
      "gpt researcher本地部署",
      "本地研究智能体",
      "开源研究智能体"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**GPT Researcher 能从网页和你自己的文档撰写带引用的研究报告，模型部分可以交给 Ollama 完成。** 它按 Apache-2.0 免费开源；默认使用云端模型和 Tavily 搜索服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "GPT Researcher 为什么值得一试？",
        "answer": "可以用网页和自有文件生成带引用的报告，语言模型和向量嵌入都能在 Ollama 中运行。3.9.0 起还提供可选的引用检查和费用上限。网络研究仍需联网。",
        "bullets": [
          "默认使用OpenAI和Tavily搜索服务，两者都需要API密钥。",
          "除网页外，也能研究你自己的文档。",
          "以Apache-2.0免费开放，所选云服务商另行收费。"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取GPT Researcher",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-gpt-researcher"
      },
      {
        "label": "GPT Researcher 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地配置",
        "anchor": "local-setup"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "哪些内容会离开电脑",
        "anchor": "privacy"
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
        "label": "延伸阅读",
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
            "text": "GPT Researcher是撰写带引用研究报告的开源智能体。"
          },
          {
            "type": "plain-terms",
            "text": "你提一个问题，它阅读资料后交给你一份带链接的报告。"
          }
        ],
        "items": [
          "用Python或Docker在自己的电脑上运行，带浏览器界面。",
          "支持Ollama以及LM Studio、vLLM等兼容OpenAI的本地服务器。",
          "可研究网页、自有文档或两者兼顾。",
          "其价格页称gptr.dev不出售托管订阅。",
          "3.9.1 版发布于2026年12月27日；前一天的 3.9.0 带来了安全修复。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 GPT Researcher 进行实机测试。本文依据该项目的官方文档、代码仓库和版本发布信息。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取GPT Researcher",
        "content": [
          "**GPT Researcher可从代码仓库、Python软件包或Docker安装。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[gptr.dev](https://gptr.dev)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub上的gpt-researcher](https://github.com/assafelovic/gpt-researcher)"
          },
          {
            "项目": "安装指南",
            "链接": "[入门指南](https://docs.gptr.dev/docs/gpt-researcher/getting-started)"
          },
          {
            "项目": "配置本地模型",
            "链接": "[配置大模型](https://docs.gptr.dev/docs/gpt-researcher/llms)"
          },
          {
            "项目": "搜索引擎",
            "链接": "[支持的检索器](https://docs.gptr.dev/docs/gpt-researcher/search-engines)"
          }
        ],
        "note": "需要Python 3.12或更高版本。截至2026年12月18日，未找到桌面安装包，gptr.dev上也未找到隐私政策。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "GPT Researcher"
        ],
        "rows": [
          {
            "项目": "版本",
            "GPT Researcher": "v3.9.1"
          },
          {
            "项目": "最近更新",
            "GPT Researcher": "2026年12月27日"
          },
          {
            "项目": "许可证",
            "GPT Researcher": "Apache-2.0"
          },
          {
            "项目": "平台",
            "GPT Researcher": "Mac、Windows、Linux（Python或Docker）"
          },
          {
            "项目": "自行运行模型",
            "GPT Researcher": "否，使用Ollama或服务商"
          },
          {
            "项目": "价格",
            "GPT Researcher": "免费，云服务另计"
          },
          {
            "项目": "维护者",
            "GPT Researcher": "Assaf Elovic与社区"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-gpt-researcher",
        "title": "GPT Researcher能做什么",
        "content": [
          "**GPT Researcher会围绕主题规划问题，收集网页或文档，筛选后撰写带引用的报告。** 另有耗时更长的深度研究模式。",
          "PDF、Word、Excel、Markdown等本地文件可作为资料来源。项目还提供网页界面和Python库。",
          "自 3.9.0 起，`researcher.verify_citations(report)` 会列出并非来自本次研究的链接，`MAX_RESEARCH_COST` 可设费用上限。报告质量很大程度取决于模型。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "GPT Researcher 设置步骤",
        "content": [
          "**步骤依据仓库 README。**"
        ],
        "numberedItems": [
          "安装 Python 3.12 或更高版本。",
          "用 `git clone https://github.com/assafelovic/gpt-researcher.git` 克隆仓库。",
          "把 API 密钥或下方的 Ollama 设置写入 `.env` 文件。",
          "运行 `pip install -r requirements.txt`；使用 Ollama 时另加 `pip install langchain-ollama`。",
          "用 `python -m uvicorn main:app --reload` 启动，打开 `http://localhost:8000`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**软件：**Python 3.12 或更高版本，或 Docker。",
          "**本地模型：**内存需求取决于 Ollama 服务器加载的模型。",
          "**云端用法：**模型运行在你付费的服务商处。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "用Ollama进行本地配置",
        "content": [
          "**以下设置来自项目的LLM文档。** 另一篇文档使用旧的变量名，请以主文档为准。"
        ],
        "columns": [
          "设置项",
          "作用"
        ],
        "rows": [
          {
            "设置项": "`OLLAMA_BASE_URL=http://localhost:11434`",
            "作用": "Ollama地址"
          },
          {
            "设置项": "`FAST_LLM=ollama:llama3`",
            "作用": "快速子任务模型"
          },
          {
            "设置项": "`SMART_LLM=ollama:llama3`",
            "作用": "撰写模型"
          },
          {
            "设置项": "`STRATEGIC_LLM=ollama:llama3`",
            "作用": "规划模型"
          },
          {
            "设置项": "`EMBEDDING=ollama:nomic-embed-text`",
            "作用": "嵌入模型"
          },
          {
            "设置项": "`RETRIEVER=duckduckgo`",
            "作用": "无需API密钥的搜索"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**网络报告。**在浏览器界面提问，导出为 PDF、Word 或 Markdown。",
          "**自有文件。**将 `DOC_PATH` 指向文件夹，报告来源选 My Documents（PDF、文本、CSV、Excel、Markdown、PowerPoint、Word）。",
          "**用 Python。**安装 `gpt-researcher`，调用 `conduct_research()` 和 `write_report()`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**缺少 Ollama 包。**没有 `langchain-ollama` 时配置不完整，Docker 下尤其如此。",
          "**没有搜索密钥。**默认搜索引擎 Tavily 需要密钥。",
          "**Docker 里找不到文档。**3.9.0 起镜像不再包含本地数据和 `.env`，运行时需挂载和传入。",
          "**从其他主机访问界面。**把其地址加入 `ALLOWED_WS_ORIGINS`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "哪些内容会离开电脑",
        "content": [
          "**使用本地模型时，模型调用留在本机；研究过程本身仍可能联网。**"
        ],
        "items": [
          "所选搜索引擎会收到你的查询词，DuckDuckGo也不例外。",
          "搜索结果页面会从各网站下载。",
          "默认搜索引擎是Tavily，需要API密钥。",
          "若设置TypeSafe密钥，文本片段会发送到该云端过滤器；未设置则用本地关键词排序。",
          "想不依赖商业搜索服务做网络调研，官网建议自建SearXNG。",
          "使用Ollama需额外安装`langchain-ollama`包，Docker环境尤其如此。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "如果运行网页界面，请使用 3.9.0 或更高版本：它修复了一个高危[脚本注入漏洞](https://github.com/assafelovic/gpt-researcher/security/advisories/GHSA-xf9m-f693-q3pw)（可能在主机上执行命令），以及 PDF 导出中的模板注入。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GPT Researcher与替代工具对比",
        "content": [
          "四款工具都支持本地模型。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "GPT Researcher",
            "适合的情况": "想用可编程、还能读取本地文件的智能体生成带引用的长报告",
            "价格": "免费"
          },
          {
            "工具": "[Local Deep Research](/zh/power-local-llm/local-deep-research-review)",
            "适合的情况": "想要以本地使用为核心的研究工具",
            "价格": "免费"
          },
          {
            "工具": "[Vane](/zh/power-local-llm/vane-review)",
            "适合的情况": "想在浏览器里用问答式搜索",
            "价格": "免费"
          },
          {
            "工具": "[SurfSense](/zh/power-local-llm/surfsense-review)",
            "适合的情况": "想为自有文档建知识库",
            "价格": "自建免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "GPT Researcher能完全离线吗？",
            "a": "做网络调研时不能。文档和模型都在本地时可避免搜索请求，但项目没有给出完整的离线方案。"
          },
          {
            "q": "需要OpenAI密钥吗？",
            "a": "若模型和嵌入都配置为本地则不需要。默认快速上手步骤会要求。"
          },
          {
            "q": "云端生成一份报告要多少钱？",
            "a": "开发者称使用默认模型时约0.08美元、约一分钟，费用付给服务商。"
          },
          {
            "q": "有托管版吗？",
            "a": "价格页称目前没有官方托管服务。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "GPT Researcher 适合需要带引用的书面研究、并愿意动手配置的人。",
          "需要注意：默认走云服务，本地使用要改多项设置，旧版网页界面需要 3.9.0 的安全修复。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/assafelovic/gpt-researcher) — 功能、安装与许可证.",
          "[LLM configuration](https://docs.gptr.dev/docs/gpt-researcher/llms) — Ollama与本地服务器设置.",
          "[Search engines](https://docs.gptr.dev/docs/gpt-researcher/search-engines) — 检索器与API密钥.",
          "[Releases](https://github.com/assafelovic/gpt-researcher/releases) — 3.9.0 和 3.9.1 版本。",
          "[Pricing](https://gptr.dev/pricing.md) — 价格与托管."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Local Deep Research评测](/zh/power-local-llm/local-deep-research-review) — 另一款研究智能体.",
          "[Ollama评测](/zh/power-local-llm/ollama-local-ai-review) — 上文使用的本地运行环境.",
          "[本地AI应用目录](/zh/directory) — 更多本地AI工具."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/gpt-researcher-review-hero-pt.webp",
    "title": "Análise do GPT Researcher: relatórios com fontes e Ollama",
    "seoTitle": "Análise do GPT Researcher: relatórios com fontes e Ollama",
    "intro": "O GPT Researcher é um agente gratuito e de código aberto que busca fontes e escreve um relatório com citações. Ele pode usar um modelo local pelo Ollama. Veja a configuração, o que ainda vai para a internet e com o que comparar.",
    "metaDescription": "Análise do GPT Researcher: agente gratuito de código aberto que escreve relatórios com citações da web e dos seus documentos, com modelos no Ollama.",
    "twitterDescription": "GPT Researcher: relatórios de pesquisa com citações da web e dos seus arquivos, com suporte a Ollama.",
    "audience": "Quem se vira no terminal e quer relatórios usando o próprio ambiente de modelos.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "gpt researcher review",
    "targetKeywords": [
      "gpt researcher análise",
      "gpt researcher ollama",
      "gpt researcher local",
      "agente de pesquisa local",
      "agente de pesquisa open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O GPT Researcher escreve relatórios de pesquisa com citações a partir da web e dos seus próprios documentos, e pode fazer o trabalho do modelo no Ollama.** É grátis e de código aberto sob Apache-2.0; por padrão usa modelos na nuvem e o buscador Tavily.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena testar o GPT Researcher?",
        "answer": "Você recebe um relatório com citações de páginas web e dos seus arquivos, e o modelo e os embeddings podem rodar no Ollama. Desde a 3.9.0 há também checagem de citações e limite de gasto opcionais. A pesquisa na web ainda exige internet.",
        "bullets": [
          "Por padrão usa OpenAI e o buscador Tavily, ambos com chave de API.",
          "Também pesquisa nos seus documentos.",
          "Gratuito sob Apache-2.0; os provedores de nuvem escolhidos são pagos por você."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o GPT Researcher",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-gpt-researcher"
      },
      {
        "label": "Como configurar o GPT Researcher",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Configuração local",
        "anchor": "local-setup"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "O que sai do computador",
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
        "label": "Leitura relacionada",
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
            "text": "O GPT Researcher é um agente de código aberto que escreve relatórios de pesquisa com citações."
          },
          {
            "type": "plain-terms",
            "text": "Você faz uma pergunta, ele lê as fontes e entrega um relatório com links."
          }
        ],
        "items": [
          "Roda no seu computador com Python ou Docker, com interface no navegador.",
          "Aceita Ollama e servidores locais compatíveis com OpenAI, como LM Studio ou vLLM.",
          "Pesquisa na web, nos seus documentos ou em ambos.",
          "Segundo a página de preços, o gptr.dev não vende assinatura hospedada.",
          "A versão 3.9.1 saiu em 27 de dezembro de 2026; a 3.9.0, um dia antes, trouxe correções de segurança."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o GPT Researcher na prática. Esta análise se baseia na documentação, no repositório e nas versões publicadas pelo projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o GPT Researcher",
        "content": [
          "**O GPT Researcher é instalado pelo repositório, como pacote Python ou com Docker.**"
        ],
        "columns": [
          "Recurso",
          "Link"
        ],
        "rows": [
          {
            "Recurso": "Site",
            "Link": "[gptr.dev](https://gptr.dev)"
          },
          {
            "Recurso": "Código-fonte",
            "Link": "[gpt-researcher no GitHub](https://github.com/assafelovic/gpt-researcher)"
          },
          {
            "Recurso": "Guia de instalação",
            "Link": "[Primeiros passos](https://docs.gptr.dev/docs/gpt-researcher/getting-started)"
          },
          {
            "Recurso": "Configurar modelos locais",
            "Link": "[Configurar LLMs](https://docs.gptr.dev/docs/gpt-researcher/llms)"
          },
          {
            "Recurso": "Buscadores",
            "Link": "[Buscadores compatíveis](https://docs.gptr.dev/docs/gpt-researcher/search-engines)"
          }
        ],
        "note": "Exige Python 3.12 ou mais recente. Em 18 de dezembro de 2026 não foi encontrado instalador de desktop nem política de privacidade no gptr.dev."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "GPT Researcher"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "GPT Researcher": "v3.9.1"
          },
          {
            "Atributo": "Última atualização",
            "GPT Researcher": "27 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "GPT Researcher": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "GPT Researcher": "Mac, Windows, Linux (Python ou Docker)"
          },
          {
            "Atributo": "Roda modelos",
            "GPT Researcher": "Não, usa Ollama ou um provedor"
          },
          {
            "Atributo": "Preço",
            "GPT Researcher": "Gratuito; nuvem à parte"
          },
          {
            "Atributo": "Mantenedor",
            "GPT Researcher": "Assaf Elovic e comunidade"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-gpt-researcher",
        "title": "O que o GPT Researcher faz",
        "content": [
          "**O GPT Researcher planeja perguntas sobre o tema, coleta páginas ou documentos, filtra e escreve um relatório com citações.** Há também um modo de pesquisa mais profunda, mais demorado.",
          "Arquivos locais como PDF, Word, Excel e Markdown podem servir de fonte. O projeto traz ainda interface web e biblioteca Python.",
          "Desde a versão 3.9.0, `researcher.verify_citations(report)` lista links que não vieram da pesquisa e `MAX_RESEARCH_COST` define um teto de gasto. A qualidade do relatório depende muito do modelo."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o GPT Researcher",
        "content": [
          "**Os passos seguem o README do repositório.**"
        ],
        "numberedItems": [
          "Instale o Python 3.12 ou superior.",
          "Clone o repositório com `git clone https://github.com/assafelovic/gpt-researcher.git`.",
          "Coloque suas chaves de API, ou os ajustes do Ollama abaixo, em um arquivo `.env`.",
          "Rode `pip install -r requirements.txt`; para o Ollama, também `pip install langchain-ollama`.",
          "Inicie com `python -m uvicorn main:app --reload` e abra `http://localhost:8000`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Software:** Python 3.12 ou superior, ou Docker.",
          "**Modelos locais:** a memória depende dos modelos que seu servidor Ollama carrega.",
          "**Uso na nuvem:** os modelos rodam no provedor que você paga."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configuração local com Ollama",
        "content": [
          "**Estes ajustes vêm da documentação de LLM do projeto.** Outra página usa nomes antigos de variáveis; siga a principal."
        ],
        "columns": [
          "Ajuste",
          "Para que serve"
        ],
        "rows": [
          {
            "Ajuste": "`OLLAMA_BASE_URL=http://localhost:11434`",
            "Para que serve": "Endereço do Ollama"
          },
          {
            "Ajuste": "`FAST_LLM=ollama:llama3`",
            "Para que serve": "Modelo para tarefas rápidas"
          },
          {
            "Ajuste": "`SMART_LLM=ollama:llama3`",
            "Para que serve": "Modelo de escrita"
          },
          {
            "Ajuste": "`STRATEGIC_LLM=ollama:llama3`",
            "Para que serve": "Modelo de planejamento"
          },
          {
            "Ajuste": "`EMBEDDING=ollama:nomic-embed-text`",
            "Para que serve": "Modelo de embeddings"
          },
          {
            "Ajuste": "`RETRIEVER=duckduckgo`",
            "Para que serve": "Busca sem chave de API"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Relatório da web.** Faça uma pergunta na interface do navegador e exporte para PDF, Word ou Markdown.",
          "**Seus arquivos.** Aponte `DOC_PATH` para uma pasta e escolha My Documents como fonte (PDF, texto, CSV, Excel, Markdown, PowerPoint, Word).",
          "**Pelo Python.** Instale `gpt-researcher` e chame `conduct_research()` e `write_report()`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Falta o pacote do Ollama.** Sem `langchain-ollama` a configuração fica incompleta, especialmente com Docker.",
          "**Sem chave de busca.** O Tavily é o padrão e precisa de chave.",
          "**Documentos sumidos no Docker.** Desde a 3.9.0 as imagens não trazem dados locais nem `.env`; monte-os ao executar.",
          "**Interface em outro host.** Adicione o endereço em `ALLOWED_WS_ORIGINS`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "O que sai do computador",
        "content": [
          "**Um modelo local mantém as chamadas ao modelo no seu computador; a pesquisa em si pode ir para a internet.**"
        ],
        "items": [
          "O buscador escolhido recebe suas consultas, inclusive o DuckDuckGo.",
          "As páginas de resultados são baixadas dos próprios sites.",
          "O Tavily é o buscador padrão e exige chave de API.",
          "Com uma chave da TypeSafe, trechos vão para esse filtro na nuvem; sem ela, vale um ranqueamento local por palavras-chave.",
          "Para pesquisar na web sem buscador comercial, o site sugere um SearXNG próprio.",
          "O Ollama exige o pacote extra `langchain-ollama`, principalmente com Docker."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Se você usa a interface web, instale a 3.9.0 ou posterior: ela corrige uma [injeção de script](https://github.com/assafelovic/gpt-researcher/security/advisories/GHSA-xf9m-f693-q3pw) de gravidade alta que podia executar comandos no servidor e uma injeção de template na exportação em PDF."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GPT Researcher e as alternativas",
        "content": [
          "As quatro funcionam com modelos locais."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "GPT Researcher",
            "Escolha quando": "Você quer relatórios longos com citações de um agente programável que também lê seus arquivos",
            "Preço": "Gratuito"
          },
          {
            "Ferramenta": "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
            "Escolha quando": "Você quer uma ferramenta pensada para uso local",
            "Preço": "Gratuito"
          },
          {
            "Ferramenta": "[Vane](/pt/power-local-llm/vane-review)",
            "Escolha quando": "Você quer um buscador com respostas no navegador",
            "Preço": "Gratuito"
          },
          {
            "Ferramenta": "[SurfSense](/pt/power-local-llm/surfsense-review)",
            "Escolha quando": "Você quer uma base de conhecimento dos seus documentos",
            "Preço": "Auto-hospedagem grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O GPT Researcher funciona totalmente offline?",
            "a": "Não para pesquisa na web. Com documentos e modelo locais não há buscas, mas o projeto não traz um roteiro offline completo."
          },
          {
            "q": "Preciso de chave da OpenAI?",
            "a": "Não, se você configurar modelo e embeddings locais. O início rápido padrão pede."
          },
          {
            "q": "Quanto custa um relatório na nuvem?",
            "a": "O desenvolvedor informa cerca de US$ 0,08 e um minuto por relatório com os modelos padrão, pagos aos provedores. Os preços no Brasil podem variar."
          },
          {
            "q": "Existe versão hospedada?",
            "a": "A página de preços diz que hoje não há serviço hospedado próprio."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O GPT Researcher serve a quem quer pesquisa escrita e citada e está disposto a configurá-lo.",
          "Considere: serviços na nuvem são o padrão, o uso local exige vários ajustes e versões antigas da interface web precisam das correções da 3.9.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/assafelovic/gpt-researcher) — recursos, instalação e licença.",
          "[LLM configuration](https://docs.gptr.dev/docs/gpt-researcher/llms) — ajustes do Ollama e servidores locais.",
          "[Search engines](https://docs.gptr.dev/docs/gpt-researcher/search-engines) — buscadores e chaves.",
          "[Releases](https://github.com/assafelovic/gpt-researcher/releases) — versões 3.9.0 e 3.9.1.",
          "[Pricing](https://gptr.dev/pricing.md) — preço e hospedagem."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Local Deep Research](/pt/power-local-llm/local-deep-research-review) — outro agente de pesquisa.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-local-ai-review) — o motor local usado acima.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/gpt-researcher-review-hero-ar.webp",
    "title": "مراجعة GPT Researcher: تقارير موثقة المصادر مع Ollama",
    "seoTitle": "مراجعة GPT Researcher: تقارير موثقة المصادر مع Ollama",
    "intro": "GPT Researcher وكيل مجاني مفتوح المصدر يبحث في المصادر ويكتب تقريرًا موثقًا، ويمكنه استخدام نموذج محلي عبر Ollama. تشرح المراجعة الإعداد وما يخرج إلى الإنترنت والأدوات الجديرة بالمقارنة.",
    "metaDescription": "مراجعة GPT Researcher: وكيل مجاني مفتوح المصدر يكتب تقارير موثقة من الويب ومستنداتك، ويدعم النماذج المحلية عبر Ollama.",
    "twitterDescription": "GPT Researcher: تقارير بحثية موثقة من الويب وملفاتك، مع دعم Ollama.",
    "audience": "من يجيدون استخدام الطرفية ويريدون تقارير بحثية ببيئة نماذج خاصة بهم.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "gpt researcher review",
    "targetKeywords": [
      "مراجعة gpt researcher",
      "gpt researcher ollama",
      "gpt researcher محلي",
      "وكيل بحث محلي",
      "وكيل بحث مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يكتب GPT Researcher تقارير بحثية موثقة المصادر من الويب ومن مستنداتك، ويمكنه تنفيذ عمل النموذج في Ollama.** وهو مجاني ومفتوح المصدر برخصة Apache-2.0؛ والإعداد الافتراضي نماذج سحابية وخدمة البحث Tavily.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا يستحق GPT Researcher التجربة؟",
        "answer": "تحصل على تقرير موثق من صفحات الويب وملفاتك، ويمكن تشغيل النموذج والتضمينات في Ollama. ومنذ 3.9.0 يتوفر اختيارياً فحص للاستشهادات وحد للإنفاق. ويظل البحث على الويب بحاجة إلى الإنترنت.",
        "bullets": [
          "يستخدم افتراضيًا OpenAI وخدمة البحث Tavily، وكلاهما بمفتاح API.",
          "يمكنه البحث في مستنداتك أيضًا.",
          "مجاني بترخيص Apache-2.0، وتدفع لمزودي السحابة الذين تختارهم."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على GPT Researcher",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-gpt-researcher"
      },
      {
        "label": "خطوات إعداد GPT Researcher",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "الإعداد المحلي",
        "anchor": "local-setup"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "ما يغادر جهازك",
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
            "text": "GPT Researcher وكيل مفتوح المصدر يكتب تقارير بحثية موثقة."
          },
          {
            "type": "plain-terms",
            "text": "تطرح سؤالًا فيقرأ المصادر ويسلمك تقريرًا بالروابط."
          }
        ],
        "items": [
          "يعمل على حاسوبك عبر Python أو Docker مع واجهة في المتصفح.",
          "يدعم Ollama والخوادم المحلية المتوافقة مع OpenAI مثل LM Studio و vLLM.",
          "يبحث في الويب أو في مستنداتك أو كليهما.",
          "بحسب صفحة الأسعار، لا يبيع gptr.dev اشتراكًا مستضافًا.",
          "صدر الإصدار 3.9.1 في 27 ديسمبر 2026؛ وقبله بيوم أضاف 3.9.0 إصلاحات أمنية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum GPT Researcher عملياً. تستند هذه المراجعة إلى وثائق المشروع ومستودعه وإصداراته."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على GPT Researcher",
        "content": [
          "**يُثبَّت GPT Researcher من مستودعه أو كحزمة Python أو عبر Docker.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[gptr.dev](https://gptr.dev)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[gpt-researcher على GitHub](https://github.com/assafelovic/gpt-researcher)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[البدء](https://docs.gptr.dev/docs/gpt-researcher/getting-started)"
          },
          {
            "العنصر": "إعداد النماذج المحلية",
            "الرابط": "[إعداد النماذج](https://docs.gptr.dev/docs/gpt-researcher/llms)"
          },
          {
            "العنصر": "محركات البحث",
            "الرابط": "[محركات البحث المدعومة](https://docs.gptr.dev/docs/gpt-researcher/search-engines)"
          }
        ],
        "note": "يتطلب Python 3.12 أو أحدث. لم نعثر في 18 ديسمبر 2026 على مثبّت لسطح المكتب ولا على سياسة خصوصية في gptr.dev."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "GPT Researcher"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "GPT Researcher": "v3.9.1"
          },
          {
            "السمة": "آخر تحديث",
            "GPT Researcher": "27 ديسمبر 2026"
          },
          {
            "السمة": "الترخيص",
            "GPT Researcher": "Apache-2.0"
          },
          {
            "السمة": "المنصة",
            "GPT Researcher": "Mac و Windows و Linux (Python أو Docker)"
          },
          {
            "السمة": "يشغّل النماذج",
            "GPT Researcher": "لا، يستخدم Ollama أو مزودًا"
          },
          {
            "السمة": "السعر",
            "GPT Researcher": "مجاني، والسحابة برسوم منفصلة"
          },
          {
            "السمة": "المشرف",
            "GPT Researcher": "Assaf Elovic والمجتمع"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-gpt-researcher",
        "title": "ماذا يفعل GPT Researcher",
        "content": [
          "**يخطط GPT Researcher أسئلة حول موضوعك ويجمع الصفحات أو المستندات ويصفيها ثم يكتب تقريرًا بالمراجع.** ويتوفر وضع بحث أعمق يستغرق وقتًا أطول.",
          "يمكن استخدام ملفات محلية مثل PDF و Word و Excel و Markdown كمصادر. ويتضمن المشروع واجهة ويب ومكتبة Python.",
          "منذ الإصدار 3.9.0 يسرد `researcher.verify_citations(report)` الروابط التي لم تأتِ من البحث، ويحدد `MAX_RESEARCH_COST` سقف الإنفاق. وتتوقف جودة التقرير كثيراً على النموذج."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد GPT Researcher",
        "content": [
          "**تتبع الخطوات ملف README في المستودع.**"
        ],
        "numberedItems": [
          "ثبّت Python 3.12 أو أحدث.",
          "انسخ المستودع بالأمر `git clone https://github.com/assafelovic/gpt-researcher.git`.",
          "ضع مفاتيح API أو إعدادات Ollama أدناه في ملف `.env`.",
          "نفّذ `pip install -r requirements.txt`، ومع Ollama نفّذ أيضاً `pip install langchain-ollama`.",
          "شغّله بالأمر `python -m uvicorn main:app --reload` وافتح `http://localhost:8000`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**البرمجيات:** Python 3.12 أو أحدث، أو Docker.",
          "**النماذج المحلية:** تتوقف الذاكرة على النماذج التي يحمّلها خادم Ollama.",
          "**الاستخدام السحابي:** تعمل النماذج لدى المزوّد الذي تدفع له."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "الإعداد المحلي مع Ollama",
        "content": [
          "**هذه الإعدادات من وثائق النماذج في المشروع.** تستخدم صفحة أخرى أسماء متغيرات أقدم، فاتبع الصفحة الرئيسية."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "`OLLAMA_BASE_URL=http://localhost:11434`",
            "الغرض": "عنوان Ollama"
          },
          {
            "الإعداد": "`FAST_LLM=ollama:llama3`",
            "الغرض": "نموذج المهام السريعة"
          },
          {
            "الإعداد": "`SMART_LLM=ollama:llama3`",
            "الغرض": "نموذج الكتابة"
          },
          {
            "الإعداد": "`STRATEGIC_LLM=ollama:llama3`",
            "الغرض": "نموذج التخطيط"
          },
          {
            "الإعداد": "`EMBEDDING=ollama:nomic-embed-text`",
            "الغرض": "نموذج التضمين"
          },
          {
            "الإعداد": "`RETRIEVER=duckduckgo`",
            "الغرض": "بحث دون مفتاح API"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تقرير من الويب.** اطرح سؤالاً في واجهة المتصفح وصدّر إلى PDF أو Word أو Markdown.",
          "**ملفاتك.** وجّه `DOC_PATH` إلى مجلد واختر My Documents مصدراً (PDF ونص وCSV وExcel وMarkdown وPowerPoint وWord).",
          "**من Python.** ثبّت `gpt-researcher` ثم استدعِ `conduct_research()` و`write_report()`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**حزمة Ollama مفقودة.** دون `langchain-ollama` يبقى الإعداد ناقصاً، خصوصاً مع Docker.",
          "**لا مفتاح بحث.** Tavily هو الافتراضي ويحتاج مفتاحاً.",
          "**المستندات غائبة في Docker.** منذ 3.9.0 لا تتضمن الصور البيانات المحلية أو `.env`؛ اربطها عند التشغيل.",
          "**الواجهة على جهاز آخر.** أضف عنوانه إلى `ALLOWED_WS_ORIGINS`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ما يغادر جهازك",
        "content": [
          "**النموذج المحلي يبقي استدعاءات النموذج على جهازك؛ أما البحث نفسه فقد يتصل بالإنترنت.**"
        ],
        "items": [
          "يستلم محرك البحث المختار استعلاماتك، بما في ذلك DuckDuckGo.",
          "تُنزَّل صفحات النتائج من مواقعها.",
          "Tavily هو محرك البحث الافتراضي ويحتاج إلى مفتاح API.",
          "عند ضبط مفتاح TypeSafe تُرسَل مقاطع نصية إلى ذلك المرشح السحابي، ودونه يُستخدم ترتيب محلي بالكلمات المفتاحية.",
          "للبحث على الويب دون خدمة تجارية يقترح الموقع استضافة SearXNG بنفسك.",
          "يحتاج Ollama إلى الحزمة الإضافية `langchain-ollama`، خصوصًا مع Docker."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "إذا كنت تشغّل واجهة الويب فاستخدم 3.9.0 أو أحدث: فهو يعالج [ثغرة حقن نصوص برمجية](https://github.com/assafelovic/gpt-researcher/security/advisories/GHSA-xf9m-f693-q3pw) عالية الخطورة كانت قد تشغّل أوامر على الخادم، وحقن قوالب في تصدير PDF."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GPT Researcher مقارنة بالبدائل",
        "content": [
          "تدعم الأدوات الأربع النماذج المحلية."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "GPT Researcher",
            "اخترها عندما": "تريد تقارير طويلة موثقة من وكيل قابل للبرمجة يقرأ ملفاتك أيضاً",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
            "اخترها عندما": "تريد أداة بحث مصممة للاستخدام المحلي",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Vane](/ar/power-local-llm/vane-review)",
            "اخترها عندما": "تريد محرك إجابات في المتصفح",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[SurfSense](/ar/power-local-llm/surfsense-review)",
            "اخترها عندما": "تريد قاعدة معرفة لمستنداتك",
            "السعر": "الاستضافة الذاتية مجانية"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل GPT Researcher دون اتصال تمامًا؟",
            "a": "ليس في البحث على الويب. مع مستندات ونموذج محليين تتجنب طلبات البحث، لكن المشروع لا يقدم وصفة كاملة للعمل دون اتصال."
          },
          {
            "q": "هل أحتاج إلى مفتاح OpenAI؟",
            "a": "لا إذا أعددت النموذج والتضمينات محليًا. خطوات البدء الافتراضية تطلبه."
          },
          {
            "q": "كم يكلف تقرير سحابي؟",
            "a": "يذكر المطوّر نحو 0.08 دولار ودقيقة لكل تقرير بالنماذج الافتراضية، تُدفع للمزودين."
          },
          {
            "q": "هل توجد نسخة مستضافة؟",
            "a": "تقول صفحة الأسعار إنه لا توجد خدمة مستضافة رسمية حاليًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب GPT Researcher من يريد بحثاً مكتوباً وموثقاً وهو مستعد لإعداده.",
          "ضع في اعتبارك: الخدمات السحابية هي الافتراضية، والاستخدام المحلي يتطلب عدة إعدادات، والإصدارات القديمة من واجهة الويب تحتاج إصلاحات 3.9.0."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/assafelovic/gpt-researcher) — الميزات والتثبيت والترخيص.",
          "[LLM configuration](https://docs.gptr.dev/docs/gpt-researcher/llms) — إعدادات Ollama والخوادم المحلية.",
          "[Search engines](https://docs.gptr.dev/docs/gpt-researcher/search-engines) — محركات البحث ومفاتيح API.",
          "[Releases](https://github.com/assafelovic/gpt-researcher/releases) — الإصداران 3.9.0 و3.9.1.",
          "[Pricing](https://gptr.dev/pricing.md) — السعر والاستضافة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Local Deep Research](/ar/power-local-llm/local-deep-research-review) — وكيل بحث آخر.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-local-ai-review) — بيئة التشغيل المحلية المستخدمة أعلاه.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/gpt-researcher-review-hero-ko.webp",
    "title": "GPT Researcher 리뷰: Ollama로 출처 있는 보고서",
    "seoTitle": "GPT Researcher 리뷰: Ollama로 출처 있는 보고서",
    "intro": "GPT Researcher는 자료를 검색해 출처가 있는 보고서를 작성하는 무료 오픈소스 에이전트로, Ollama를 통해 로컬 모델도 쓸 수 있습니다. 설정 방법, 인터넷으로 나가는 정보, 비교할 도구를 설명합니다.",
    "metaDescription": "GPT Researcher 리뷰: 웹과 내 문서에서 출처가 달린 보고서를 쓰는 무료 오픈소스 에이전트. Ollama 로컬 모델을 지원합니다.",
    "twitterDescription": "GPT Researcher: 웹과 내 파일로 만드는 출처 있는 조사 보고서, Ollama 지원.",
    "audience": "터미널에 익숙하고 자체 모델 환경으로 조사 보고서를 만들려는 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "gpt researcher review",
    "targetKeywords": [
      "gpt researcher 리뷰",
      "gpt researcher ollama",
      "gpt researcher 로컬",
      "로컬 조사 에이전트",
      "오픈소스 리서치 에이전트"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**GPT Researcher는 웹과 내 문서에서 출처가 달린 조사 보고서를 작성하며, 모델 작업을 Ollama에서 처리할 수 있습니다.** Apache-2.0 무료 오픈소스이며 기본값은 클라우드 모델과 Tavily 검색 서비스입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "GPT Researcher를 써 볼 이유는?",
        "answer": "웹 페이지와 내 파일로 출처 있는 보고서를 만들고, 언어 모델과 임베딩 모두 Ollama에서 돌릴 수 있습니다. 3.9.0부터는 인용 점검과 비용 한도도 선택할 수 있습니다. 웹 조사에는 인터넷이 필요합니다.",
        "bullets": [
          "기본 설정은 API 키가 필요한 OpenAI와 Tavily 검색 서비스를 사용합니다.",
          "웹뿐 아니라 내 문서도 조사할 수 있습니다.",
          "Apache-2.0으로 무료이며 선택한 클라우드 사업자 비용은 별도입니다."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "GPT Researcher 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-gpt-researcher"
      },
      {
        "label": "GPT Researcher 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 설정",
        "anchor": "local-setup"
      },
      {
        "label": "활용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "컴퓨터 밖으로 나가는 정보",
        "anchor": "privacy"
      },
      {
        "label": "대체 도구",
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
            "text": "GPT Researcher는 출처가 있는 조사 보고서를 작성하는 오픈소스 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "질문하면 자료를 읽고 링크가 담긴 보고서를 건네줍니다."
          }
        ],
        "items": [
          "Python 또는 Docker로 내 컴퓨터에서 실행하며 브라우저 화면이 있습니다.",
          "Ollama와 LM Studio, vLLM 같은 OpenAI 호환 로컬 서버를 지원합니다.",
          "웹, 내 문서, 또는 둘 다 조사합니다.",
          "가격 페이지에 따르면 gptr.dev는 호스팅 구독을 판매하지 않습니다.",
          "3.9.1 버전은 2026년 12월 27일에 나왔고, 하루 전 3.9.0에 보안 수정이 들어갔습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 GPT Researcher를 직접 사용해 검증하지 않았습니다. 이 리뷰는 프로젝트의 공식 문서, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "GPT Researcher 받기",
        "content": [
          "**GPT Researcher는 저장소, Python 패키지, Docker로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[gptr.dev](https://gptr.dev)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 gpt-researcher](https://github.com/assafelovic/gpt-researcher)"
          },
          {
            "항목": "설치 안내",
            "링크": "[시작하기](https://docs.gptr.dev/docs/gpt-researcher/getting-started)"
          },
          {
            "항목": "로컬 모델 설정",
            "링크": "[LLM 설정](https://docs.gptr.dev/docs/gpt-researcher/llms)"
          },
          {
            "항목": "검색 엔진",
            "링크": "[지원 검색기](https://docs.gptr.dev/docs/gpt-researcher/search-engines)"
          }
        ],
        "note": "Python 3.12 이상이 필요합니다. 2026년 12월 18일 기준으로 데스크톱 설치 프로그램과 gptr.dev의 개인정보 처리방침을 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "GPT Researcher"
        ],
        "rows": [
          {
            "항목": "버전",
            "GPT Researcher": "v3.9.1"
          },
          {
            "항목": "최종 업데이트",
            "GPT Researcher": "2026년 12월 27일"
          },
          {
            "항목": "라이선스",
            "GPT Researcher": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "GPT Researcher": "Mac, Windows, Linux(Python 또는 Docker)"
          },
          {
            "항목": "모델 직접 실행",
            "GPT Researcher": "아니요, Ollama나 사업자 이용"
          },
          {
            "항목": "가격",
            "GPT Researcher": "무료, 클라우드 비용 별도"
          },
          {
            "항목": "관리",
            "GPT Researcher": "Assaf Elovic와 커뮤니티"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-gpt-researcher",
        "title": "GPT Researcher가 하는 일",
        "content": [
          "**GPT Researcher는 주제에 대한 질문을 계획하고 웹페이지나 문서를 모아 선별한 뒤 출처가 있는 보고서를 씁니다.** 시간이 더 걸리는 심층 조사 모드도 있습니다.",
          "PDF, Word, Excel, Markdown 같은 로컬 파일을 자료로 쓸 수 있습니다. 브라우저 화면과 Python 라이브러리도 제공합니다.",
          "3.9.0부터 `researcher.verify_citations(report)`가 조사에서 나오지 않은 링크를 보여 주고, `MAX_RESEARCH_COST`로 비용 한도를 정합니다. 보고서 품질은 모델에 크게 좌우됩니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "GPT Researcher 설정 방법",
        "content": [
          "**순서는 저장소 README를 따릅니다.**"
        ],
        "numberedItems": [
          "Python 3.12 이상을 설치합니다.",
          "`git clone https://github.com/assafelovic/gpt-researcher.git`으로 저장소를 받습니다.",
          "API 키 또는 아래의 Ollama 설정을 `.env` 파일에 넣습니다.",
          "`pip install -r requirements.txt`를 실행하고, Ollama를 쓰면 `pip install langchain-ollama`도 설치합니다.",
          "`python -m uvicorn main:app --reload`로 실행하고 `http://localhost:8000`을 엽니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**소프트웨어:** Python 3.12 이상 또는 Docker.",
          "**로컬 모델:** 필요한 메모리는 Ollama 서버가 불러오는 모델에 따라 다릅니다.",
          "**클라우드 사용:** 모델은 비용을 내는 제공업체에서 실행됩니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollama 로컬 설정",
        "content": [
          "**다음 설정은 프로젝트의 LLM 문서에 있는 내용입니다.** 다른 문서 페이지는 이전 변수 이름을 쓰므로 주 문서를 따르십시오."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "`OLLAMA_BASE_URL=http://localhost:11434`",
            "용도": "Ollama 주소"
          },
          {
            "설정": "`FAST_LLM=ollama:llama3`",
            "용도": "빠른 하위 작업 모델"
          },
          {
            "설정": "`SMART_LLM=ollama:llama3`",
            "용도": "작성 모델"
          },
          {
            "설정": "`STRATEGIC_LLM=ollama:llama3`",
            "용도": "계획 모델"
          },
          {
            "설정": "`EMBEDDING=ollama:nomic-embed-text`",
            "용도": "임베딩 모델"
          },
          {
            "설정": "`RETRIEVER=duckduckgo`",
            "용도": "API 키 없는 검색"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "활용 예시",
        "items": [
          "**웹 보고서.** 브라우저 화면에서 질문하고 PDF, Word, Markdown으로 내보냅니다.",
          "**내 파일.** `DOC_PATH`에 폴더를 지정하고 출처로 My Documents를 고릅니다(PDF, 텍스트, CSV, Excel, Markdown, PowerPoint, Word).",
          "**Python에서.** `gpt-researcher`를 설치하고 `conduct_research()`와 `write_report()`를 호출합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Ollama 패키지 누락.** `langchain-ollama`가 없으면 설정이 불완전합니다(특히 Docker).",
          "**검색 키 없음.** 기본 검색 Tavily는 키가 필요합니다.",
          "**Docker에 문서가 없음.** 3.9.0부터 이미지에 로컬 데이터와 `.env`가 빠집니다. 실행 시 마운트하세요.",
          "**다른 호스트에서 접속.** 그 주소를 `ALLOWED_WS_ORIGINS`에 추가합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "컴퓨터 밖으로 나가는 정보",
        "content": [
          "**로컬 모델을 쓰면 모델 호출은 내 컴퓨터에 남지만, 조사 자체는 온라인에 접속할 수 있습니다.**"
        ],
        "items": [
          "DuckDuckGo를 포함해 선택한 검색 엔진에 검색어가 전달됩니다.",
          "검색 결과 페이지는 각 사이트에서 내려받습니다.",
          "기본 검색 엔진은 Tavily이며 API 키가 필요합니다.",
          "TypeSafe 키를 설정하면 글 일부가 그 클라우드 필터로 전송되고, 없으면 로컬 키워드 순위를 사용합니다.",
          "상용 검색 없이 웹을 조사하려면 웹사이트는 직접 호스팅한 SearXNG를 권합니다.",
          "Ollama에는 추가 패키지 `langchain-ollama`가 필요하며 Docker에서 특히 그렇습니다."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "웹 화면을 운영한다면 3.9.0 이상을 쓰세요. 호스트에서 명령이 실행될 수 있었던 심각도 높음의 [스크립트 삽입 취약점](https://github.com/assafelovic/gpt-researcher/security/advisories/GHSA-xf9m-f693-q3pw)과 PDF 내보내기의 템플릿 삽입이 수정되었습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "GPT Researcher와 대체 도구",
        "content": [
          "네 가지 모두 로컬 모델을 지원합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "GPT Researcher",
            "이럴 때 선택": "내 파일도 읽는 스크립트형 에이전트로 출처 있는 긴 보고서를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Local Deep Research](/ko/power-local-llm/local-deep-research-review)",
            "이럴 때 선택": "로컬 사용을 중심으로 만든 조사 도구를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Vane](/ko/power-local-llm/vane-review)",
            "이럴 때 선택": "브라우저에서 답변형 검색을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[SurfSense](/ko/power-local-llm/surfsense-review)",
            "이럴 때 선택": "내 문서의 지식 베이스를 원할 때",
            "가격": "자체 호스팅 무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "GPT Researcher는 완전히 오프라인으로 작동합니까?",
            "a": "웹 조사는 그렇지 않습니다. 문서와 모델이 로컬이면 검색 요청이 없지만, 프로젝트가 완전한 오프라인 방법을 제시하지는 않습니다."
          },
          {
            "q": "OpenAI 키가 필요합니까?",
            "a": "모델과 임베딩을 로컬로 설정하면 필요 없습니다. 기본 빠른 시작은 키를 요구합니다."
          },
          {
            "q": "클라우드 보고서 비용은 얼마입니까?",
            "a": "개발자는 기본 모델로 보고서당 약 0.08달러, 약 1분이라고 밝히며 비용은 사업자에게 지불합니다. 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "q": "호스팅 버전이 있습니까?",
            "a": "가격 페이지에 따르면 현재 공식 호스팅 서비스는 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "GPT Researcher는 출처가 있는 조사 문서를 원하고 설정할 의향이 있는 사람에게 맞습니다.",
          "알아 둘 점: 기본값이 클라우드 서비스이고 로컬 사용에는 여러 설정이 필요하며, 이전 버전의 웹 화면은 3.9.0 보안 수정이 필요합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/assafelovic/gpt-researcher) — 기능, 설치, 라이선스.",
          "[LLM configuration](https://docs.gptr.dev/docs/gpt-researcher/llms) — Ollama와 로컬 서버 설정.",
          "[Search engines](https://docs.gptr.dev/docs/gpt-researcher/search-engines) — 검색기와 API 키.",
          "[Releases](https://github.com/assafelovic/gpt-researcher/releases) — 3.9.0과 3.9.1 버전.",
          "[Pricing](https://gptr.dev/pricing.md) — 가격과 호스팅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Local Deep Research 리뷰](/ko/power-local-llm/local-deep-research-review) — 또 다른 조사 에이전트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-local-ai-review) — 위에서 사용한 로컬 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
