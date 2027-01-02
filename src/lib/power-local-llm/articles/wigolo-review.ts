// Wigolo Review: local-first web search and fetch layer for AI agents (MCP)
// Slug: wigolo-review
// Sources (read 2027-01-02, no hands-on testing): wigolo.app, GitHub repository, releases, docs/privacy-security.md, docs/configuration.md, LICENSING.md.
// Fact file: docs/name-search-facts/wigolo.md
import { authorPerson } from '@/lib/author'
import { starsFor } from '@/lib/power-local-llm/app-facts'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://wigolo.app",
    "nugget": {
      "angle": "web search and fetch for agents without an API key, with on-device ranking",
      "fact": "The maker says search ranking, embeddings, reranking and the cache run on the machine and that no API key is needed.",
      "sourceUrl": "https://github.com/KnockOutEZ/wigolo",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/wigolo-review-hero-en.webp",
    "title": "Wigolo Review: Web Search for AI Agents Without API Keys",
    "seoTitle": "Wigolo Review: Agent Web Search Without API Keys",
    "intro": "Wigolo is an open-source web layer for AI agents: search, fetch, crawl and extract, served over the Model Context Protocol (MCP) from your own machine. The current version is 0.4.1, released on December 31, 2026. This review rests on the [project site](https://wigolo.app) and the [repository](https://github.com/KnockOutEZ/wigolo); PromptQuorum has not installed or run it.",
    "metaDescription": "Wigolo gives AI agents web search, fetch and crawl from your own computer, with no API key. It is open source under AGPL-3.0; Ollama is optional.",
    "twitterDescription": "Wigolo gives AI agents web search, fetch and crawl from your own computer, with no API key. It is open source under AGPL-3.0; Ollama is optional.",
    "audience": "Developers who want their coding agent to search the web without a metered search API.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Wigolo Review",
    "targetKeywords": [
      "wigolo",
      "wigolo review",
      "local web search mcp",
      "web search for ai agents without api key",
      "wigolo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wigolo gives an AI agent web search and page fetching from your own computer, with no API key.** Ranking, embeddings and the cache stay on the machine, according to the project.",
    "quickAnswerTop": {
      "en": {
        "question": "How can a local AI agent search the web without a paid search API?",
        "answer": "Wigolo queries public search engines directly from your machine and ranks the results locally, according to its README.",
        "bullets": [
          "Setup is one command: npx wigolo init.",
          "It needs Node 22 or later and about 1.5 GB of disk.",
          "A local model through Ollama is optional, for written answers."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Wigolo",
        "anchor": "before-you-install"
      },
      {
        "label": "What Wigolo Does",
        "anchor": "what-is-wigolo"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
      },
      {
        "label": "Privacy and Network Use",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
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
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Wigolo is a free AGPL-3.0 MCP server that gives AI agents web search, fetch, crawl and extraction from your own computer."
          },
          {
            "type": "plain-terms",
            "text": "Your assistant can look things up online without you paying a search service."
          }
        ],
        "items": [
          "Built by one developer, GitHub user KnockOutEZ.",
          "Version 0.4.1, released December 31, 2026.",
          "AGPL-3.0, with a commercial licence on request.",
          "Public beta; " + starsFor('en')('wigolo') + " GitHub stars."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s pages, read on January 2, 2027. PromptQuorum has not installed, run or tested Wigolo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Wigolo",
        "content": "**It is local software, but web search itself needs the internet.**",
        "items": [
          "Your queries reach the public search engines and websites you target.",
          "The project describes itself as a public beta maintained by one developer.",
          "Companies and commercial users are asked to take a commercial licence or sponsor the project.",
          "The maker notes that some protected sites may block requests from data-centre addresses."
        ],
        "note": "Read on January 2, 2027; PromptQuorum has not installed or tested Wigolo."
      },
      "overview": {
        "id": "what-is-wigolo",
        "title": "What Wigolo Does",
        "content": [
          "**Tools include search, fetch, crawl, extract, cache, find-similar, research and an agent loop.**",
          "The project lists 18 search-engine adapters and falls back to a headless browser only when a page needs it."
        ],
        "items": [
          "**Interfaces:** MCP, REST and SDKs.",
          "**Local parts:** embeddings, reranking and cache under ~/.wigolo.",
          "**Optional model:** Ollama or any OpenAI-compatible address; cloud providers also work.",
          "**Without a model:** research tools return evidence for your agent to write from."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**One command installs the engine; other channels exist too.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "npx",
            "How to get it": "`npx wigolo init`"
          },
          {
            "Option": "Other",
            "How to get it": "Docker, Homebrew, curl script, binary"
          },
          {
            "Option": "Check setup",
            "How to get it": "`npx wigolo doctor`"
          },
          {
            "Option": "Source",
            "How to get it": "[Repository](https://github.com/KnockOutEZ/wigolo), AGPL-3.0"
          },
          {
            "Option": "Website",
            "How to get it": "[wigolo.app](https://wigolo.app)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[docs/privacy-security.md](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md)"
          }
        ],
        "note": "Requires Node 22 or later on macOS, Linux or Windows."
      },
      "price": {
        "id": "price",
        "title": "Price and Licence",
        "content": [
          "**The software is free; commercial licences are quoted individually.**"
        ],
        "items": [
          "AGPL-3.0 carries source-sharing duties when you modify and offer the software over a network.",
          "The [licensing page](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md) lists no prices; annual sponsors get a commercial licence.",
          "There is no per-query fee from Wigolo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**The project says telemetry is off by default and there is no vendor server for it.**"
        ],
        "items": [
          "If you opt in, events go to a local file; sending needs an address you set yourself.",
          "Queries go to search engines and target sites; a cloud model gets content only if you configure it.",
          "The browser engine and models are downloaded during setup.",
          "In 0.4.1 the maker urges upgrading, especially if you serve other machines."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers who want agent web access without search API keys.**",
          "**Users who want cached results and local ranking.**",
          "**Not for fully offline work, or teams that cannot use AGPL software.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "content": [
          "**Other web search and crawling tools in the directory.**"
        ],
        "columns": [
          "App",
          "Platforms",
          "Main job"
        ],
        "rows": [
          {
            "App": "[Firecrawl](/power-local-llm/firecrawl-review)",
            "Platforms": "Docker, cloud",
            "Main job": "Scrape and crawl API, also hosted"
          },
          {
            "App": "[Crawl4AI](/power-local-llm/crawl4ai-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Crawler for LLM-ready text"
          },
          {
            "App": "[SearXNG](/power-local-llm/searxng-review)",
            "Platforms": "Linux, Docker",
            "Main job": "Self-hosted metasearch engine"
          },
          {
            "App": "Wigolo",
            "Platforms": "macOS, Linux, Windows",
            "Main job": "Search, fetch and crawl for agents"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Wigolo free?",
            "a": "Yes, under AGPL-3.0. Commercial licensing is quoted on request."
          },
          {
            "q": "Does it need an API key?",
            "a": "No, according to the project. A model key is optional for written answers."
          },
          {
            "q": "Does it work offline?",
            "a": "No for live search: it needs the internet. Cached results stay on your machine."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Wigolo is an interesting option if you want agent web search without metered APIs and can work with AGPL-3.0. Keep in mind it is a one-developer public beta. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Wigolo site](https://wigolo.app), read January 2, 2027.",
          "[GitHub repository](https://github.com/KnockOutEZ/wigolo), read January 2, 2027.",
          "[GitHub releases](https://github.com/KnockOutEZ/wigolo/releases), read January 2, 2027.",
          "[Privacy and security notes](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md), read January 2, 2027.",
          "[Configuration guide](https://github.com/KnockOutEZ/wigolo/blob/main/docs/configuration.md), read January 2, 2027.",
          "[Licensing terms](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md), read January 2, 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Firecrawl Review](/power-local-llm/firecrawl-review)",
          "[Crawl4AI Review](/power-local-llm/crawl4ai-review)",
          "[Best local AI search apps](/power-local-llm/best-local-ai-search-apps)",
          "[Local AI app directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Wigolo Review: Web Search for AI Agents Without API Keys",
      "description": "Wigolo gives AI agents web search, fetch and crawl from your own computer, with no API key. It is open source under AGPL-3.0; Ollama is optional.",
      "url": "https://www.promptquorum.com/power-local-llm/wigolo-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Wigolo"
        },
        {
          "@type": "Thing",
          "name": "Web search"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/wigolo-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Wigolo Review",
          "item": "https://www.promptquorum.com/power-local-llm/wigolo-review"
        }
      ]
    }
  },
  de: {
    "originalSource": "https://wigolo.app",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/wigolo-review-hero-de.webp",
    "title": "Wigolo: Websuche für KI-Agenten ohne API-Schlüssel",
    "seoTitle": "Wigolo: Websuche für KI-Agenten ohne API-Schlüssel",
    "intro": "Wigolo ist eine quelloffene Web-Schicht für KI-Agenten: Suche, Abruf, Crawling und Extraktion über das Model Context Protocol (MCP) vom eigenen Rechner aus. Aktuell ist Version 0.4.1 vom 31. Dezember 2026. Grundlage sind die [Projektseite](https://wigolo.app) und das [Repository](https://github.com/KnockOutEZ/wigolo); PromptQuorum hat die Software weder installiert noch ausgeführt.",
    "metaDescription": "Wigolo gibt KI-Agenten Websuche, Abruf und Crawling vom eigenen Rechner aus, ohne API-Schlüssel. Open Source unter AGPL-3.0, Ollama optional.",
    "twitterDescription": "Wigolo gibt KI-Agenten Websuche, Abruf und Crawling vom eigenen Rechner aus, ohne API-Schlüssel. Open Source unter AGPL-3.0, Ollama optional.",
    "audience": "Entwickler, deren Code-Agent ohne kostenpflichtige Such-API im Web suchen soll.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Wigolo im Test-Überblick",
    "targetKeywords": [
      "wigolo",
      "wigolo review",
      "local web search mcp",
      "web search for ai agents without api key",
      "wigolo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wigolo gibt einem KI-Agenten Websuche und Seitenabruf vom eigenen Rechner aus, ohne API-Schlüssel.** Ranking, Embeddings und Cache bleiben laut Projekt auf dem Gerät.",
    "quickAnswerTop": {
      "de": {
        "question": "Wie sucht ein lokaler KI-Agent ohne kostenpflichtige Such-API im Web?",
        "answer": "Wigolo fragt laut README öffentliche Suchmaschinen direkt von Ihrem Rechner ab und ordnet die Treffer lokal.",
        "bullets": [
          "Die Einrichtung ist ein Befehl: npx wigolo init.",
          "Nötig sind Node 22 oder neuer und etwa 1,5 GB Speicher.",
          "Ein lokales Modell über Ollama ist optional, für ausformulierte Antworten."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Wigolo",
        "anchor": "before-you-install"
      },
      {
        "label": "Was Wigolo macht",
        "anchor": "what-is-wigolo"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Datenschutz und Netzwerkzugriffe",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen im Vergleich",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Wigolo ist ein kostenloser MCP-Server unter AGPL-3.0, der KI-Agenten Websuche, Abruf, Crawling und Extraktion vom eigenen Rechner gibt."
          },
          {
            "type": "plain-terms",
            "text": "Ihr Assistent kann online nachschlagen, ohne dass Sie einen Suchdienst bezahlen."
          }
        ],
        "items": [
          "Von einem Entwickler gebaut, GitHub-Nutzer KnockOutEZ.",
          "Version 0.4.1 vom 31. Dezember 2026.",
          "AGPL-3.0, kommerzielle Lizenz auf Anfrage.",
          "Öffentliche Beta; " + starsFor('de')('wigolo') + " GitHub-Sterne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 2. Januar 2027. PromptQuorum hat Wigolo weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Wigolo",
        "content": "**Die Software läuft lokal, die Websuche selbst braucht aber das Internet.**",
        "items": [
          "Ihre Suchanfragen erreichen die Suchmaschinen und Zielseiten.",
          "Das Projekt bezeichnet sich als öffentliche Beta eines einzelnen Entwicklers.",
          "Firmen und kommerzielle Nutzer sollen eine Lizenz erwerben oder das Projekt sponsern.",
          "Laut Hersteller können manche geschützten Seiten Anfragen aus Rechenzentren blockieren."
        ],
        "note": "Gelesen am 2. Januar 2027; PromptQuorum hat Wigolo nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-wigolo",
        "title": "Was Wigolo macht",
        "content": [
          "**Werkzeuge sind Suche, Abruf, Crawl, Extraktion, Cache, Ähnlichkeitssuche, Recherche und eine Agentenschleife.**",
          "Das Projekt nennt 18 Suchmaschinen-Adapter und nutzt einen Headless-Browser nur, wenn eine Seite ihn braucht."
        ],
        "items": [
          "**Schnittstellen:** MCP, REST und SDKs.",
          "**Lokal:** Embeddings, Reranking und Cache unter ~/.wigolo.",
          "**Optionales Modell:** Ollama oder eine OpenAI-kompatible Adresse; Cloud-Anbieter gehen auch.",
          "**Ohne Modell:** Die Recherche liefert Belege, aus denen Ihr Agent selbst schreibt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Ein Befehl installiert die Engine; weitere Wege gibt es auch.**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Variante": "npx",
            "So bekommen Sie sie": "`npx wigolo init`"
          },
          {
            "Variante": "Weitere",
            "So bekommen Sie sie": "Docker, Homebrew, curl-Skript, Binärdatei"
          },
          {
            "Variante": "Prüfen",
            "So bekommen Sie sie": "`npx wigolo doctor`"
          },
          {
            "Variante": "Quellcode",
            "So bekommen Sie sie": "[Repository](https://github.com/KnockOutEZ/wigolo), AGPL-3.0"
          },
          {
            "Variante": "Website",
            "So bekommen Sie sie": "[wigolo.app](https://wigolo.app)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "So bekommen Sie sie": "[docs/privacy-security.md](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md)"
          }
        ],
        "note": "Benötigt Node 22 oder neuer unter macOS, Linux oder Windows."
      },
      "price": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": [
          "**Die Software ist kostenlos; kommerzielle Lizenzen werden individuell angeboten.**"
        ],
        "items": [
          "AGPL-3.0 verlangt Quellcode-Weitergabe, wenn Sie die Software verändern und über ein Netz anbieten.",
          "Die [Lizenzseite](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md) nennt keine Preise; Jahressponsoren erhalten eine kommerzielle Lizenz.",
          "Eine Gebühr je Anfrage verlangt Wigolo nicht."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Laut Projekt ist die Telemetrie standardmäßig aus, und es gibt keinen Server des Herstellers dafür.**"
        ],
        "items": [
          "Bei Aktivierung landen Ereignisse in einer lokalen Datei; gesendet wird nur an eine selbst gesetzte Adresse.",
          "Anfragen gehen an Suchmaschinen und Zielseiten; ein Cloud-Modell erhält Inhalte nur, wenn Sie eines einrichten.",
          "Browser-Engine und Modelle werden bei der Einrichtung geladen.",
          "Zu 0.4.1 rät der Hersteller dringend zum Update, besonders wenn andere Rechner darauf zugreifen."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Entwickler, die Agenten Webzugang ohne Such-API-Schlüssel geben wollen.**",
          "**Nutzer, die zwischengespeicherte Ergebnisse und lokales Ranking wollen.**",
          "**Nicht für komplett offline oder Teams ohne AGPL-Freigabe.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "content": [
          "**Weitere Such- und Crawling-Werkzeuge im Verzeichnis.**"
        ],
        "columns": [
          "App",
          "Plattformen",
          "Hauptaufgabe"
        ],
        "rows": [
          {
            "App": "[Firecrawl](/de/power-local-llm/firecrawl-review)",
            "Plattformen": "Docker, cloud",
            "Hauptaufgabe": "Scraping- und Crawl-API, auch gehostet"
          },
          {
            "App": "[Crawl4AI](/de/power-local-llm/crawl4ai-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Crawler für LLM-taugliche Texte"
          },
          {
            "App": "[SearXNG](/de/power-local-llm/searxng-review)",
            "Plattformen": "Linux, Docker",
            "Hauptaufgabe": "Selbst gehostete Metasuche"
          },
          {
            "App": "Wigolo",
            "Plattformen": "macOS, Linux, Windows",
            "Hauptaufgabe": "Suche, Abruf und Crawling für Agenten"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Wigolo kostenlos?",
            "a": "Ja, unter AGPL-3.0. Kommerzielle Lizenzen gibt es auf Anfrage."
          },
          {
            "q": "Braucht es einen API-Schlüssel?",
            "a": "Laut Projekt nein. Ein Modellschlüssel ist optional für ausformulierte Antworten."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Die Live-Suche nicht: Sie braucht das Internet. Zwischengespeicherte Ergebnisse bleiben lokal."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Wigolo ist interessant, wenn Sie Agenten-Websuche ohne Abrechnung je Anfrage wollen und mit AGPL-3.0 arbeiten können. Bedenken Sie, dass es eine Beta eines Einzelentwicklers ist. PromptQuorum hat es nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Wigolo-Website](https://wigolo.app), gelesen am 2. Januar 2027.",
          "[GitHub-Repository](https://github.com/KnockOutEZ/wigolo), gelesen am 2. Januar 2027.",
          "[GitHub-Releases](https://github.com/KnockOutEZ/wigolo/releases), gelesen am 2. Januar 2027.",
          "[Hinweise zu Datenschutz und Sicherheit](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md), gelesen am 2. Januar 2027.",
          "[Konfigurationsanleitung](https://github.com/KnockOutEZ/wigolo/blob/main/docs/configuration.md), gelesen am 2. Januar 2027.",
          "[Lizenzbedingungen](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Firecrawl im Test-Überblick](/de/power-local-llm/firecrawl-review)",
          "[Crawl4AI im Test-Überblick](/de/power-local-llm/crawl4ai-review)",
          "[Die besten lokalen KI-Suchapps](/de/power-local-llm/best-local-ai-search-apps)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "originalSource": "https://wigolo.app",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/wigolo-review-hero-fr.webp",
    "title": "Wigolo : recherche web pour agents IA sans clé d’API",
    "seoTitle": "Wigolo : recherche web pour agents IA sans clé API",
    "intro": "Wigolo est une couche web open source pour les agents IA : recherche, récupération, exploration et extraction, exposées par le Model Context Protocol (MCP) depuis votre machine. La version actuelle est la 0.4.1, publiée le 31 décembre 2026. Cette présentation s’appuie sur le [site du projet](https://wigolo.app) et le [dépôt](https://github.com/KnockOutEZ/wigolo) ; PromptQuorum ne l’a ni installé ni lancé.",
    "metaDescription": "Wigolo donne aux agents IA la recherche web et la lecture de pages depuis votre PC, sans clé d’API. Open source sous AGPL-3.0, Ollama en option.",
    "twitterDescription": "Wigolo donne aux agents IA la recherche web et la lecture de pages depuis votre PC, sans clé d’API. Open source sous AGPL-3.0, Ollama en option.",
    "audience": "Les développeurs qui veulent que leur agent de code cherche sur le web sans API de recherche facturée.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de Wigolo",
    "targetKeywords": [
      "wigolo",
      "wigolo review",
      "local web search mcp",
      "web search for ai agents without api key",
      "wigolo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wigolo donne à un agent IA la recherche web et la lecture de pages depuis votre machine, sans clé d’API.** Classement, embeddings et cache restent sur l’appareil, selon le projet.",
    "quickAnswerTop": {
      "fr": {
        "question": "Comment un agent IA local peut-il chercher sur le web sans API payante ?",
        "answer": "Selon son README, Wigolo interroge des moteurs publics directement depuis votre machine et classe les résultats en local.",
        "bullets": [
          "L’installation tient en une commande : npx wigolo init.",
          "Il faut Node 22 ou plus et environ 1,5 Go d’espace.",
          "Un modèle local via Ollama est facultatif, pour des réponses rédigées."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Wigolo",
        "anchor": "before-you-install"
      },
      {
        "label": "Ce que fait Wigolo",
        "anchor": "what-is-wigolo"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
      },
      {
        "label": "Confidentialité et réseau",
        "anchor": "privacy"
      },
      {
        "label": "À qui cela convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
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
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Wigolo est un serveur MCP gratuit sous AGPL-3.0 qui donne aux agents IA recherche, lecture de pages, exploration et extraction depuis votre machine."
          },
          {
            "type": "plain-terms",
            "text": "Votre assistant peut se documenter en ligne sans service de recherche payant."
          }
        ],
        "items": [
          "Créé par un seul développeur, l’utilisateur GitHub KnockOutEZ.",
          "Version 0.4.1, publiée le 31 décembre 2026.",
          "AGPL-3.0, licence commerciale sur demande.",
          "Bêta publique ; " + starsFor('fr')('wigolo') + " étoiles GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur les pages de l’éditeur, consultées le 2 janvier 2027. PromptQuorum n’a ni installé, ni lancé, ni testé Wigolo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Wigolo",
        "content": "**Le logiciel est local, mais la recherche web exige Internet.**",
        "items": [
          "Vos requêtes parviennent aux moteurs de recherche et aux sites visés.",
          "Le projet se présente comme une bêta publique tenue par un seul développeur.",
          "Les entreprises et usages commerciaux sont invités à prendre une licence commerciale ou à sponsoriser.",
          "Selon l’éditeur, certains sites protégés peuvent bloquer les adresses de centres de données."
        ],
        "note": "Consulté le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé Wigolo."
      },
      "overview": {
        "id": "what-is-wigolo",
        "title": "Ce que fait Wigolo",
        "content": [
          "**Les outils : recherche, lecture, exploration, extraction, cache, pages similaires, recherche approfondie et boucle d’agent.**",
          "Le projet annonce 18 adaptateurs de moteurs et n’utilise un navigateur sans interface que si une page l’exige."
        ],
        "items": [
          "**Interfaces :** MCP, REST et SDK.",
          "**En local :** embeddings, reclassement et cache dans ~/.wigolo.",
          "**Modèle facultatif :** Ollama ou une adresse compatible OpenAI ; des services cloud aussi.",
          "**Sans modèle :** la recherche renvoie des sources que votre agent exploite."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Une commande installe le moteur ; d’autres voies existent.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "npx",
            "Comment l’obtenir": "`npx wigolo init`"
          },
          {
            "Option": "Autres",
            "Comment l’obtenir": "Docker, Homebrew, script curl, binaire"
          },
          {
            "Option": "Vérifier",
            "Comment l’obtenir": "`npx wigolo doctor`"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[Dépôt](https://github.com/KnockOutEZ/wigolo), AGPL-3.0"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[wigolo.app](https://wigolo.app)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[docs/privacy-security.md](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md)"
          }
        ],
        "note": "Nécessite Node 22 ou plus sous macOS, Linux ou Windows."
      },
      "price": {
        "id": "price",
        "title": "Prix et licence",
        "content": [
          "**Le logiciel est gratuit ; les licences commerciales sont établies sur devis.**"
        ],
        "items": [
          "L’AGPL-3.0 impose de partager le code si vous modifiez et proposez le logiciel en réseau.",
          "La [page des licences](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md) n’affiche pas de prix ; les sponsors annuels reçoivent une licence commerciale.",
          "Wigolo ne facture pas à la requête."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": [
          "**Selon le projet, la télémétrie est désactivée par défaut et aucun serveur de l’éditeur ne la reçoit.**"
        ],
        "items": [
          "Si vous l’activez, les événements vont dans un fichier local ; l’envoi exige une adresse que vous définissez.",
          "Les requêtes vont aux moteurs et aux sites ; un modèle cloud ne reçoit du contenu que si vous le configurez.",
          "Le navigateur et les modèles sont téléchargés à l’installation.",
          "Pour la 0.4.1, l’éditeur recommande de mettre à jour vite, surtout si d’autres machines y accèdent."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Les développeurs qui veulent un accès web pour agents sans clés d’API de recherche.**",
          "**Les utilisateurs qui veulent un cache et un classement locaux.**",
          "**Pas pour un travail totalement hors ligne ni pour des équipes excluant l’AGPL.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "content": [
          "**D’autres outils de recherche et d’exploration web de l’annuaire.**"
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Rôle principal"
        ],
        "rows": [
          {
            "Application": "[Firecrawl](/fr/power-local-llm/firecrawl-review)",
            "Plateformes": "Docker, cloud",
            "Rôle principal": "API de scraping et d’exploration, aussi hébergée"
          },
          {
            "Application": "[Crawl4AI](/fr/power-local-llm/crawl4ai-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Robot d’exploration pour textes destinés aux LLM"
          },
          {
            "Application": "[SearXNG](/fr/power-local-llm/searxng-review)",
            "Plateformes": "Linux, Docker",
            "Rôle principal": "Métamoteur auto-hébergé"
          },
          {
            "Application": "Wigolo",
            "Plateformes": "macOS, Linux, Windows",
            "Rôle principal": "Recherche et exploration pour agents"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Wigolo est-il gratuit ?",
            "a": "Oui, sous AGPL-3.0. Les licences commerciales sont proposées sur demande."
          },
          {
            "q": "Faut-il une clé d’API ?",
            "a": "Non, selon le projet. Une clé de modèle est facultative pour des réponses rédigées."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Pas la recherche en direct, qui exige Internet. Les résultats en cache restent sur votre machine."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Wigolo est intéressant si vous voulez la recherche web pour agents sans API facturée et pouvez utiliser de l’AGPL-3.0. Gardez à l’esprit qu’il s’agit d’une bêta tenue par une personne. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Wigolo](https://wigolo.app), consulté le 2 janvier 2027.",
          "[Dépôt GitHub](https://github.com/KnockOutEZ/wigolo), consulté le 2 janvier 2027.",
          "[Versions GitHub](https://github.com/KnockOutEZ/wigolo/releases), consulté le 2 janvier 2027.",
          "[Notes de confidentialité et sécurité](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md), consulté le 2 janvier 2027.",
          "[Guide de configuration](https://github.com/KnockOutEZ/wigolo/blob/main/docs/configuration.md), consulté le 2 janvier 2027.",
          "[Conditions de licence](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de Firecrawl](/fr/power-local-llm/firecrawl-review)",
          "[Présentation de Crawl4AI](/fr/power-local-llm/crawl4ai-review)",
          "[Les meilleures applications de recherche IA locale](/fr/power-local-llm/best-local-ai-search-apps)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "originalSource": "https://wigolo.app",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/wigolo-review-hero-es.webp",
    "title": "Wigolo: búsqueda web para agentes de IA sin claves API",
    "seoTitle": "Wigolo: búsqueda web para agentes de IA sin claves",
    "intro": "Wigolo es una capa web de código abierto para agentes de IA: búsqueda, lectura, rastreo y extracción mediante el Model Context Protocol (MCP) desde tu equipo. La versión actual es la 0.4.1, del 31 de diciembre de 2026. Esta reseña se basa en el [sitio del proyecto](https://wigolo.app) y en el [repositorio](https://github.com/KnockOutEZ/wigolo); PromptQuorum no lo ha instalado ni ejecutado.",
    "metaDescription": "Wigolo da a los agentes de IA búsqueda web y lectura de páginas desde tu equipo, sin claves API. Código abierto AGPL-3.0; Ollama es opcional.",
    "twitterDescription": "Wigolo da a los agentes de IA búsqueda web y lectura de páginas desde tu equipo, sin claves API. Código abierto AGPL-3.0; Ollama es opcional.",
    "audience": "Desarrolladores que quieren que su agente de código busque en la web sin una API de búsqueda de pago.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de Wigolo",
    "targetKeywords": [
      "wigolo",
      "wigolo review",
      "local web search mcp",
      "web search for ai agents without api key",
      "wigolo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wigolo da a un agente de IA búsqueda web y lectura de páginas desde tu equipo, sin claves API.** Según el proyecto, la clasificación, los embeddings y la caché se quedan en el equipo.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cómo puede un agente de IA local buscar en la web sin una API de pago?",
        "answer": "Según su README, Wigolo consulta buscadores públicos directamente desde tu equipo y ordena los resultados en local.",
        "bullets": [
          "La instalación es un comando: npx wigolo init.",
          "Necesita Node 22 o posterior y unos 1,5 GB de disco.",
          "Un modelo local con Ollama es opcional, para redactar respuestas."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Wigolo",
        "anchor": "before-you-install"
      },
      {
        "label": "Qué hace Wigolo",
        "anchor": "what-is-wigolo"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
      },
      {
        "label": "Privacidad y uso de la red",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Wigolo es un servidor MCP gratuito con licencia AGPL-3.0 que da a los agentes de IA búsqueda, lectura, rastreo y extracción desde tu equipo."
          },
          {
            "type": "plain-terms",
            "text": "Tu asistente puede consultar la web sin pagar un servicio de búsqueda."
          }
        ],
        "items": [
          "Creado por un solo desarrollador, el usuario de GitHub KnockOutEZ.",
          "Versión 0.4.1, del 31 de diciembre de 2026.",
          "AGPL-3.0, con licencia comercial bajo petición.",
          "Beta pública; " + starsFor('es')('wigolo') + " estrellas en GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas del desarrollador, consultadas el 2 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado Wigolo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Wigolo",
        "content": "**El software es local, pero buscar en la web exige internet.**",
        "items": [
          "Tus consultas llegan a los buscadores y a los sitios de destino.",
          "El proyecto se presenta como beta pública de un único desarrollador.",
          "A empresas y usos comerciales se les pide una licencia comercial o patrocinar el proyecto.",
          "Según el desarrollador, algunos sitios protegidos pueden bloquear direcciones de centros de datos."
        ],
        "note": "Consultado el 2 de enero de 2027; PromptQuorum no ha instalado ni probado Wigolo."
      },
      "overview": {
        "id": "what-is-wigolo",
        "title": "Qué hace Wigolo",
        "content": [
          "**Incluye búsqueda, lectura, rastreo, extracción, caché, páginas similares, investigación y un bucle de agente.**",
          "El proyecto declara 18 adaptadores de buscadores y usa un navegador sin interfaz solo cuando una página lo exige."
        ],
        "items": [
          "**Interfaces:** MCP, REST y SDK.",
          "**En local:** embeddings, reordenación y caché en ~/.wigolo.",
          "**Modelo opcional:** Ollama o una dirección compatible con OpenAI; también servicios en la nube.",
          "**Sin modelo:** la investigación devuelve las pruebas para que escriba tu agente."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Un comando instala el motor; hay otras vías.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "npx",
            "Cómo obtenerla": "`npx wigolo init`"
          },
          {
            "Opción": "Otras",
            "Cómo obtenerla": "Docker, Homebrew, script curl, binario"
          },
          {
            "Opción": "Comprobar",
            "Cómo obtenerla": "`npx wigolo doctor`"
          },
          {
            "Opción": "Código",
            "Cómo obtenerla": "[Repositorio](https://github.com/KnockOutEZ/wigolo), AGPL-3.0"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[wigolo.app](https://wigolo.app)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerla": "[docs/privacy-security.md](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md)"
          }
        ],
        "note": "Requiere Node 22 o posterior en macOS, Linux o Windows."
      },
      "price": {
        "id": "price",
        "title": "Precio y licencia",
        "content": [
          "**El software es gratis; las licencias comerciales se presupuestan aparte.**"
        ],
        "items": [
          "La AGPL-3.0 obliga a compartir el código si modificas el software y lo ofreces por red.",
          "La [página de licencias](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md) no publica precios; los patrocinadores anuales reciben licencia comercial.",
          "Wigolo no cobra por consulta."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**Según el proyecto, la telemetría está desactivada por defecto y no hay servidor del desarrollador que la reciba.**"
        ],
        "items": [
          "Si la activas, los eventos van a un archivo local; el envío requiere una dirección que tú definas.",
          "Las consultas van a buscadores y sitios; un modelo en la nube solo recibe contenido si lo configuras.",
          "El navegador y los modelos se descargan durante la instalación.",
          "Con la 0.4.1 el desarrollador pide actualizar cuanto antes, sobre todo si das servicio a otros equipos."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que quieren acceso web para agentes sin claves de API de búsqueda.**",
          "**Quien quiera caché y clasificación locales.**",
          "**No para trabajo totalmente sin conexión ni para equipos que no usen AGPL.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Otras herramientas de búsqueda y rastreo del directorio.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Función principal"
        ],
        "rows": [
          {
            "App": "[Firecrawl](/es/power-local-llm/firecrawl-review)",
            "Plataformas": "Docker, cloud",
            "Función principal": "API de scraping y rastreo, también alojada"
          },
          {
            "App": "[Crawl4AI](/es/power-local-llm/crawl4ai-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Rastreador para texto listo para LLM"
          },
          {
            "App": "[SearXNG](/es/power-local-llm/searxng-review)",
            "Plataformas": "Linux, Docker",
            "Función principal": "Metabuscador autoalojado"
          },
          {
            "App": "Wigolo",
            "Plataformas": "macOS, Linux, Windows",
            "Función principal": "Búsqueda y rastreo para agentes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Wigolo es gratis?",
            "a": "Sí, con AGPL-3.0. Las licencias comerciales se ofrecen bajo petición."
          },
          {
            "q": "¿Necesita una clave API?",
            "a": "No, según el proyecto. Una clave de modelo es opcional para redactar respuestas."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "La búsqueda en vivo no, necesita internet. Los resultados en caché se quedan en tu equipo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Wigolo es interesante si quieres búsqueda web para agentes sin APIs con contador y puedes trabajar con AGPL-3.0. Ten presente que es una beta de un solo desarrollador. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Wigolo](https://wigolo.app), consultado el 2 de enero de 2027.",
          "[Repositorio en GitHub](https://github.com/KnockOutEZ/wigolo), consultado el 2 de enero de 2027.",
          "[Versiones en GitHub](https://github.com/KnockOutEZ/wigolo/releases), consultado el 2 de enero de 2027.",
          "[Notas de privacidad y seguridad](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md), consultado el 2 de enero de 2027.",
          "[Guía de configuración](https://github.com/KnockOutEZ/wigolo/blob/main/docs/configuration.md), consultado el 2 de enero de 2027.",
          "[Condiciones de licencia](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Firecrawl](/es/power-local-llm/firecrawl-review)",
          "[Reseña de Crawl4AI](/es/power-local-llm/crawl4ai-review)",
          "[Las mejores apps de búsqueda con IA local](/es/power-local-llm/best-local-ai-search-apps)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "originalSource": "https://wigolo.app",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/wigolo-review-hero-pt.webp",
    "title": "Wigolo: busca na web para agentes de IA sem chave de API",
    "seoTitle": "Wigolo: busca na web para agentes de IA sem chave",
    "intro": "O Wigolo é uma camada web de código aberto para agentes de IA: busca, leitura, rastreamento e extração pelo Model Context Protocol (MCP) a partir do seu computador. A versão atual é a 0.4.1, de 31 de dezembro de 2026. Esta análise se baseia no [site do projeto](https://wigolo.app) e no [repositório](https://github.com/KnockOutEZ/wigolo); o PromptQuorum não o instalou nem executou.",
    "metaDescription": "O Wigolo dá a agentes de IA busca na web e leitura de páginas no seu PC, sem chave de API. É de código aberto sob AGPL-3.0; o Ollama é opcional.",
    "twitterDescription": "O Wigolo dá a agentes de IA busca na web e leitura de páginas no seu PC, sem chave de API. É de código aberto sob AGPL-3.0; o Ollama é opcional.",
    "audience": "Desenvolvedores que querem que o agente de código busque na web sem uma API de busca paga.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Wigolo",
    "targetKeywords": [
      "wigolo",
      "wigolo review",
      "local web search mcp",
      "web search for ai agents without api key",
      "wigolo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Wigolo dá a um agente de IA busca na web e leitura de páginas no seu computador, sem chave de API.** Segundo o projeto, classificação, embeddings e cache ficam na máquina.",
    "quickAnswerTop": {
      "pt": {
        "question": "Como um agente de IA local pode buscar na web sem API paga?",
        "answer": "Segundo o README, o Wigolo consulta buscadores públicos direto da sua máquina e classifica os resultados localmente.",
        "bullets": [
          "A instalação é um comando: npx wigolo init.",
          "Precisa de Node 22 ou superior e cerca de 1,5 GB de disco.",
          "Um modelo local pelo Ollama é opcional, para respostas redigidas."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Wigolo",
        "anchor": "before-you-install"
      },
      {
        "label": "O que o Wigolo faz",
        "anchor": "what-is-wigolo"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
      },
      {
        "label": "Privacidade e uso da rede",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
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
        "label": "Leia também",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Wigolo é um servidor MCP gratuito sob AGPL-3.0 que dá a agentes de IA busca, leitura, rastreamento e extração a partir do seu computador."
          },
          {
            "type": "plain-terms",
            "text": "O assistente consulta a internet sem que você pague um serviço de busca."
          }
        ],
        "items": [
          "Feito por um único desenvolvedor, o usuário do GitHub KnockOutEZ.",
          "Versão 0.4.1, de 31 de dezembro de 2026.",
          "AGPL-3.0, com licença comercial sob consulta.",
          "Beta público; " + starsFor('pt')('wigolo') + " estrelas no GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas do desenvolvedor, lidas em 2 de janeiro de 2027. O PromptQuorum não instalou, executou nem testou o Wigolo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Wigolo",
        "content": "**O software é local, mas buscar na web exige internet.**",
        "items": [
          "Suas consultas chegam aos buscadores e aos sites de destino.",
          "O projeto se apresenta como beta público de um só desenvolvedor.",
          "Empresas e usos comerciais são convidados a ter licença comercial ou patrocinar o projeto.",
          "Segundo o desenvolvedor, alguns sites protegidos podem bloquear endereços de data center."
        ],
        "note": "Lido em 2 de janeiro de 2027; o PromptQuorum não instalou nem testou o Wigolo."
      },
      "overview": {
        "id": "what-is-wigolo",
        "title": "O que o Wigolo faz",
        "content": [
          "**Há busca, leitura, rastreamento, extração, cache, páginas semelhantes, pesquisa e um laço de agente.**",
          "O projeto informa 18 adaptadores de buscadores e só usa um navegador sem interface quando a página exige."
        ],
        "items": [
          "**Interfaces:** MCP, REST e SDKs.",
          "**Local:** embeddings, reordenação e cache em ~/.wigolo.",
          "**Modelo opcional:** Ollama ou um endereço compatível com OpenAI; serviços em nuvem também.",
          "**Sem modelo:** a pesquisa devolve as evidências para o seu agente escrever."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Um comando instala o motor; há outros caminhos.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "npx",
            "Como obter": "`npx wigolo init`"
          },
          {
            "Opção": "Outros",
            "Como obter": "Docker, Homebrew, script curl, binário"
          },
          {
            "Opção": "Verificar",
            "Como obter": "`npx wigolo doctor`"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Repositório](https://github.com/KnockOutEZ/wigolo), AGPL-3.0"
          },
          {
            "Opção": "Site",
            "Como obter": "[wigolo.app](https://wigolo.app)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[docs/privacy-security.md](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md)"
          }
        ],
        "note": "Exige Node 22 ou superior no macOS, Linux ou Windows."
      },
      "price": {
        "id": "price",
        "title": "Preço e licença",
        "content": [
          "**O software é gratuito; licenças comerciais são orçadas caso a caso.**"
        ],
        "items": [
          "A AGPL-3.0 exige compartilhar o código se você modificar o software e o oferecer em rede.",
          "A [página de licenças](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md) não publica preços; patrocinadores anuais recebem licença comercial.",
          "O Wigolo não cobra por consulta."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**Segundo o projeto, a telemetria vem desligada e não há servidor do desenvolvedor para recebê-la.**"
        ],
        "items": [
          "Se você ativar, os eventos vão para um arquivo local; o envio exige um endereço definido por você.",
          "As consultas vão a buscadores e sites; um modelo em nuvem só recebe conteúdo se você configurar.",
          "O navegador e os modelos são baixados na instalação.",
          "Na 0.4.1 o desenvolvedor pede atualização rápida, sobretudo se outras máquinas acessam o serviço."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores que querem acesso à web para agentes sem chaves de API de busca.**",
          "**Quem quer cache e classificação locais.**",
          "**Não serve para trabalho totalmente offline nem para equipes que não usam AGPL.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Outras ferramentas de busca e rastreamento do diretório.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Função principal"
        ],
        "rows": [
          {
            "App": "[Firecrawl](/pt/power-local-llm/firecrawl-review)",
            "Plataformas": "Docker, cloud",
            "Função principal": "API de scraping e rastreamento, também hospedada"
          },
          {
            "App": "[Crawl4AI](/pt/power-local-llm/crawl4ai-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Rastreador de texto pronto para LLM"
          },
          {
            "App": "[SearXNG](/pt/power-local-llm/searxng-review)",
            "Plataformas": "Linux, Docker",
            "Função principal": "Metabuscador auto-hospedado"
          },
          {
            "App": "Wigolo",
            "Plataformas": "macOS, Linux, Windows",
            "Função principal": "Busca e rastreamento para agentes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Wigolo é gratuito?",
            "a": "Sim, sob AGPL-3.0. Licenças comerciais são oferecidas sob consulta."
          },
          {
            "q": "Precisa de chave de API?",
            "a": "Não, segundo o projeto. Uma chave de modelo é opcional para respostas redigidas."
          },
          {
            "q": "Funciona offline?",
            "a": "A busca ao vivo não, precisa de internet. Resultados em cache ficam na sua máquina."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Wigolo é interessante se você quer busca na web para agentes sem API cobrada por uso e pode adotar AGPL-3.0. Lembre que é um beta de um único desenvolvedor. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Wigolo](https://wigolo.app), lido em 2 de janeiro de 2027.",
          "[Repositório no GitHub](https://github.com/KnockOutEZ/wigolo), lido em 2 de janeiro de 2027.",
          "[Versões no GitHub](https://github.com/KnockOutEZ/wigolo/releases), lido em 2 de janeiro de 2027.",
          "[Notas de privacidade e segurança](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md), lido em 2 de janeiro de 2027.",
          "[Guia de configuração](https://github.com/KnockOutEZ/wigolo/blob/main/docs/configuration.md), lido em 2 de janeiro de 2027.",
          "[Termos de licença](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Firecrawl](/pt/power-local-llm/firecrawl-review)",
          "[Análise do Crawl4AI](/pt/power-local-llm/crawl4ai-review)",
          "[Os melhores apps de busca com IA local](/pt/power-local-llm/best-local-ai-search-apps)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "originalSource": "https://wigolo.app",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/wigolo-review-hero-ja.webp",
    "title": "Wigoloレビュー：APIキー不要のエージェント向け検索",
    "seoTitle": "Wigolo：APIキー不要のAIエージェント検索",
    "intro": "Wigoloは、AIエージェント向けのオープンソースのWeb機能です。検索、取得、クロール、抽出を、手元のPCからModel Context Protocol（MCP）で提供します。最新版は2026年12月31日公開の0.4.1です。本記事は[公式サイト](https://wigolo.app)と[リポジトリ](https://github.com/KnockOutEZ/wigolo)に基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "WigoloはAPIキーなしで、手元のPCからAIエージェントにWeb検索とページ取得を提供します。AGPL-3.0のオープンソースで、Ollama連携は任意です。",
    "twitterDescription": "WigoloはAPIキーなしで、手元のPCからAIエージェントにWeb検索とページ取得を提供します。AGPL-3.0のオープンソースで、Ollama連携は任意です。",
    "audience": "有料の検索APIを使わず、コーディングエージェントにWeb検索させたい開発者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Wigolo レビュー",
    "targetKeywords": [
      "wigolo",
      "wigolo review",
      "local web search mcp",
      "web search for ai agents without api key",
      "wigolo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wigoloは、APIキーなしで手元のPCからAIエージェントにWeb検索とページ取得を提供します。** 開発元によると、順位付け、埋め込み、キャッシュは端末内に残ります。",
    "quickAnswerTop": {
      "ja": {
        "question": "有料の検索APIなしで、ローカルのAIエージェントがWeb検索できますか。",
        "answer": "READMEによると、Wigoloは公開検索エンジンに手元から直接問い合わせ、結果を端末内で並べ替えます。",
        "bullets": [
          "導入はコマンド1つ（npx wigolo init）です。",
          "Node 22以上と約1.5GBの空きが必要です。",
          "文章で回答させる場合のみ、Ollamaのローカルモデルを任意で使います。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "Wigoloを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Wigoloでできること",
        "anchor": "what-is-wigolo"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "料金とライセンス",
        "anchor": "price"
      },
      {
        "label": "プライバシーと通信",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "ほかの選択肢",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
        "anchor": "verdict"
      },
      {
        "label": "参照元",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "WigoloはAGPL-3.0の無料MCPサーバーで、AIエージェントに検索、取得、クロール、抽出を手元から提供します。"
          },
          {
            "type": "plain-terms",
            "text": "検索サービスに料金を払わずに、AIに調べ物をさせられます。"
          }
        ],
        "items": [
          "開発者は一人で、GitHubのKnockOutEZ氏です。",
          "バージョン0.4.1、2026年12月31日公開。",
          "AGPL-3.0。商用ライセンスは要問い合わせ。",
          "公開ベータ。GitHubスターは" + starsFor('ja')('wigolo') + "です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は開発元の公開ページ（2027年1月2日確認）に基づきます。PromptQuorumはWigoloをインストールも実行も検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Wigoloを入れる前に",
        "content": "**ソフトは手元で動きますが、Web検索にはインターネットが必要です。**",
        "items": [
          "検索語は検索エンジンと対象サイトに届きます。",
          "一人の開発者による公開ベータだと説明されています。",
          "企業や商用利用には商用ライセンスかスポンサーが求められています。",
          "開発元によると、保護されたサイトはデータセンターのIPを拒むことがあります。"
        ],
        "note": "2027年1月2日確認。PromptQuorumはWigoloをインストール・検証していません。"
      },
      "overview": {
        "id": "what-is-wigolo",
        "title": "Wigoloでできること",
        "content": [
          "**検索、取得、クロール、抽出、キャッシュ、類似検索、調査、エージェントループを備えます。**",
          "検索エンジン用アダプターは18種で、必要なページだけヘッドレスブラウザを使うとしています。"
        ],
        "items": [
          "**接続方式:** MCP、REST、SDK。",
          "**端末内:** 埋め込み、再ランキング、キャッシュは~/.wigolo以下。",
          "**任意のモデル:** OllamaかOpenAI互換の接続先。クラウドも利用できます。",
          "**モデルなし:** 調査結果の根拠を返し、エージェントが文章化します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**コマンド1つで本体を導入できます。他の配布方法もあります。**"
        ],
        "columns": [
          "入手先",
          "方法"
        ],
        "rows": [
          {
            "入手先": "npx",
            "方法": "`npx wigolo init`"
          },
          {
            "入手先": "その他",
            "方法": "Docker、Homebrew、curlスクリプト、バイナリ"
          },
          {
            "入手先": "確認",
            "方法": "`npx wigolo doctor`"
          },
          {
            "入手先": "ソース",
            "方法": "[リポジトリ](https://github.com/KnockOutEZ/wigolo)、AGPL-3.0"
          },
          {
            "入手先": "公式サイト",
            "方法": "[wigolo.app](https://wigolo.app)"
          },
          {
            "入手先": "プライバシーポリシー",
            "方法": "[docs/privacy-security.md](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md)"
          }
        ],
        "note": "macOS、Linux、WindowsでNode 22以上が必要です。"
      },
      "price": {
        "id": "price",
        "title": "料金とライセンス",
        "content": [
          "**ソフトは無料で、商用ライセンスは個別見積もりです。**"
        ],
        "items": [
          "AGPL-3.0は、改変してネットワーク経由で提供する場合にソース公開を求めます。",
          "[ライセンス案内](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md)に価格はなく、年間スポンサーは商用ライセンスを得られます。",
          "検索ごとの料金はかかりません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**開発元によると、テレメトリーは初期状態で無効で、受け取る自社サーバーもありません。**"
        ],
        "items": [
          "有効にすると記録は手元のファイルに残り、送信先は自分で指定した場合のみです。",
          "検索は検索エンジンと対象サイトへ送られます。クラウドモデルは設定した場合のみ内容を受け取ります。",
          "ブラウザとモデルは初期設定でダウンロードします。",
          "0.4.1では、他の端末に公開している場合は特に早めの更新が推奨されています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**検索APIキーなしでエージェントにWebを使わせたい開発者。**",
          "**キャッシュと端末内の順位付けを重視する人。**",
          "**完全オフライン作業や、AGPLを使えないチームには向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "ほかの選択肢",
        "content": [
          "**一覧にある他のWeb検索・クロールツールです。**"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "主な用途"
        ],
        "rows": [
          {
            "アプリ": "[Firecrawl](/ja/power-local-llm/firecrawl-review)",
            "対応OS": "Docker, cloud",
            "主な用途": "スクレイピング・クロールAPI（ホスト版あり）"
          },
          {
            "アプリ": "[Crawl4AI](/ja/power-local-llm/crawl4ai-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "LLM向けテキストを作るクローラー"
          },
          {
            "アプリ": "[SearXNG](/ja/power-local-llm/searxng-review)",
            "対応OS": "Linux, Docker",
            "主な用途": "自分で運用するメタ検索"
          },
          {
            "アプリ": "Wigolo",
            "対応OS": "macOS, Linux, Windows",
            "主な用途": "エージェント向けの検索と取得"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Wigoloは無料ですか。",
            "a": "はい、AGPL-3.0で無料です。商用ライセンスは問い合わせ制です。"
          },
          {
            "q": "APIキーは必要ですか。",
            "a": "開発元によると不要です。回答を文章化するモデルのキーは任意です。"
          },
          {
            "q": "オフラインで使えますか。",
            "a": "最新の検索にはインターネットが必要です。キャッシュは手元に残ります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "従量課金なしでエージェントにWeb検索させたく、AGPL-3.0を使える人には有力な候補です。ただし一人の開発者による公開ベータです。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "参照元",
        "items": [
          "[Wigolo公式サイト](https://wigolo.app), 2027年1月2日確認.",
          "[GitHubリポジトリ](https://github.com/KnockOutEZ/wigolo), 2027年1月2日確認.",
          "[GitHubリリース](https://github.com/KnockOutEZ/wigolo/releases), 2027年1月2日確認.",
          "[プライバシーとセキュリティの説明](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md), 2027年1月2日確認.",
          "[設定ガイド](https://github.com/KnockOutEZ/wigolo/blob/main/docs/configuration.md), 2027年1月2日確認.",
          "[ライセンス条件](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md), 2027年1月2日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Firecrawl レビュー](/ja/power-local-llm/firecrawl-review)",
          "[Crawl4AI レビュー](/ja/power-local-llm/crawl4ai-review)",
          "[ローカルAI検索アプリのおすすめ](/ja/power-local-llm/best-local-ai-search-apps)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "originalSource": "https://wigolo.app",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/wigolo-review-hero-zh.webp",
    "title": "Wigolo 评测：无需 API 密钥的智能体联网搜索",
    "seoTitle": "Wigolo：无需 API 密钥的 AI 智能体联网搜索",
    "intro": "Wigolo 是面向 AI 智能体的开源联网层：在你自己的电脑上通过 Model Context Protocol（MCP）提供搜索、抓取、爬取和提取。当前版本 0.4.1，发布于2026年12月31日。本文依据[项目网站](https://wigolo.app)和[代码仓库](https://github.com/KnockOutEZ/wigolo)；PromptQuorum 未安装或运行它。",
    "metaDescription": "Wigolo 在你的电脑上为 AI 智能体提供网页搜索与抓取，无需 API 密钥。AGPL-3.0 开源，Ollama 为可选项。阅读本文了解安装和隐私。",
    "twitterDescription": "Wigolo 在你的电脑上为 AI 智能体提供网页搜索与抓取，无需 API 密钥。AGPL-3.0 开源，Ollama 为可选项。阅读本文了解安装和隐私。",
    "audience": "希望编程智能体不靠收费搜索 API 就能联网查资料的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Wigolo 评测介绍",
    "targetKeywords": [
      "wigolo",
      "wigolo review",
      "local web search mcp",
      "web search for ai agents without api key",
      "wigolo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wigolo 让 AI 智能体在你的电脑上完成网页搜索和抓取，无需 API 密钥。** 据项目介绍，排序、向量嵌入和缓存都留在本机。",
    "quickAnswerTop": {
      "zh": {
        "question": "本地 AI 智能体如何不用付费 API 就能联网搜索？",
        "answer": "据 README，Wigolo 从本机直接查询公共搜索引擎，并在本地排序结果。",
        "bullets": [
          "安装只需一条命令：npx wigolo init。",
          "需要 Node 22 及以上和约 1.5 GB 磁盘空间。",
          "只有生成文字答案时才需要可选的 Ollama 本地模型。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Wigolo 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Wigolo 能做什么",
        "anchor": "what-is-wigolo"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "价格与许可",
        "anchor": "price"
      },
      {
        "label": "隐私与联网",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类替代",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Wigolo 是 AGPL-3.0 的免费 MCP 服务器，在本机为 AI 智能体提供搜索、抓取、爬取和提取。"
          },
          {
            "type": "plain-terms",
            "text": "让助手上网查资料，不必为搜索服务付费。"
          }
        ],
        "items": [
          "由一位开发者（GitHub 用户 KnockOutEZ）开发。",
          "版本 0.4.1，发布于2026年12月31日。",
          "AGPL-3.0，商业许可可另行洽谈。",
          "公开测试版；GitHub 星标 " + starsFor('zh')('wigolo') + "。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据开发者的公开页面撰写（2027年1月2日查阅）。PromptQuorum 未安装、运行或测试 Wigolo。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Wigolo 之前",
        "content": "**软件在本地运行，但联网搜索本身需要网络。**",
        "items": [
          "你的查询会发给搜索引擎和目标网站。",
          "项目自称是单人维护的公开测试版。",
          "企业和商业用户被要求购买商业许可或赞助项目。",
          "开发者称部分受保护网站可能拦截数据中心 IP。"
        ],
        "note": "2027年1月2日查阅；PromptQuorum 未安装或测试 Wigolo。"
      },
      "overview": {
        "id": "what-is-wigolo",
        "title": "Wigolo 能做什么",
        "content": [
          "**提供搜索、抓取、爬取、提取、缓存、相似查找、研究和智能体循环。**",
          "项目称有 18 个搜索引擎适配器，只在页面需要时才启用无头浏览器。"
        ],
        "items": [
          "**接口：** MCP、REST 和 SDK。",
          "**本地部分：** 嵌入、重排和缓存存放在 ~/.wigolo。",
          "**可选模型：** Ollama 或任何 OpenAI 兼容地址，云端服务也可用。",
          "**无模型时：** 研究工具返回证据，由你的智能体撰写。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**一条命令即可安装，另有其他渠道。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "npx",
            "获取途径": "`npx wigolo init`"
          },
          {
            "方式": "其他",
            "获取途径": "Docker、Homebrew、curl 脚本、二进制"
          },
          {
            "方式": "检查",
            "获取途径": "`npx wigolo doctor`"
          },
          {
            "方式": "源码",
            "获取途径": "[代码仓库](https://github.com/KnockOutEZ/wigolo)，AGPL-3.0"
          },
          {
            "方式": "官方网站",
            "获取途径": "[wigolo.app](https://wigolo.app)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[docs/privacy-security.md](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md)"
          }
        ],
        "note": "需在 macOS、Linux 或 Windows 上使用 Node 22 及以上。"
      },
      "price": {
        "id": "price",
        "title": "价格与许可",
        "content": [
          "**软件免费，商业许可按单报价。**"
        ],
        "items": [
          "如果修改软件并通过网络提供服务，AGPL-3.0 要求公开源码。",
          "[许可说明](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md)未列价格，年度赞助者获得商业许可。",
          "Wigolo 不按查询次数收费。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网",
        "content": [
          "**项目称遥测默认关闭，也没有开发者的接收服务器。**"
        ],
        "items": [
          "开启后事件写入本地文件，只有你设置地址才会发送。",
          "查询发往搜索引擎和网站；只有配置了云端模型，内容才会发给它。",
          "浏览器引擎和模型在安装时下载。",
          "0.4.1 版本中开发者建议尽快升级，尤其是向其他机器提供服务时。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**想让智能体联网又不想用搜索 API 密钥的开发者。**",
          "**看重本地缓存和本地排序的用户。**",
          "**不适合完全离线工作或不能使用 AGPL 的团队。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类替代",
        "content": [
          "**目录中的其他联网搜索与爬取工具。**"
        ],
        "columns": [
          "应用",
          "平台",
          "主要用途"
        ],
        "rows": [
          {
            "应用": "[Firecrawl](/zh/power-local-llm/firecrawl-review)",
            "平台": "Docker, cloud",
            "主要用途": "抓取与爬取 API，也有托管版"
          },
          {
            "应用": "[Crawl4AI](/zh/power-local-llm/crawl4ai-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "生成适合 LLM 文本的爬虫"
          },
          {
            "应用": "[SearXNG](/zh/power-local-llm/searxng-review)",
            "平台": "Linux, Docker",
            "主要用途": "自托管元搜索引擎"
          },
          {
            "应用": "Wigolo",
            "平台": "macOS, Linux, Windows",
            "主要用途": "面向智能体的搜索与抓取"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Wigolo 免费吗？",
            "a": "是的，基于 AGPL-3.0。商业许可需联系开发者。"
          },
          {
            "q": "需要 API 密钥吗？",
            "a": "项目称不需要。生成文字答案的模型密钥是可选的。"
          },
          {
            "q": "能离线使用吗？",
            "a": "实时搜索需要联网；缓存结果保留在本机。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果想要不按次计费的智能体联网搜索，且能接受 AGPL-3.0，Wigolo 值得关注。请注意它是单人维护的公开测试版。PromptQuorum 未做测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Wigolo 网站](https://wigolo.app), 2027年1月2日查阅.",
          "[GitHub 仓库](https://github.com/KnockOutEZ/wigolo), 2027年1月2日查阅.",
          "[GitHub 发布页](https://github.com/KnockOutEZ/wigolo/releases), 2027年1月2日查阅.",
          "[隐私与安全说明](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md), 2027年1月2日查阅.",
          "[配置指南](https://github.com/KnockOutEZ/wigolo/blob/main/docs/configuration.md), 2027年1月2日查阅.",
          "[许可条款](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md), 2027年1月2日查阅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Firecrawl 评测介绍](/zh/power-local-llm/firecrawl-review)",
          "[Crawl4AI 评测介绍](/zh/power-local-llm/crawl4ai-review)",
          "[最佳本地 AI 搜索应用](/zh/power-local-llm/best-local-ai-search-apps)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "originalSource": "https://wigolo.app",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/wigolo-review-hero-ar.webp",
    "title": "مراجعة Wigolo: بحث ويب لوكلاء الذكاء دون مفاتيح API",
    "seoTitle": "Wigolo: بحث ويب لوكلاء الذكاء الاصطناعي دون مفاتيح",
    "intro": "Wigolo طبقة ويب مفتوحة المصدر لوكلاء الذكاء الاصطناعي: بحث وجلب وزحف واستخراج عبر بروتوكول Model Context Protocol (MCP) من جهازك. الإصدار الحالي 0.4.1 بتاريخ 31 ديسمبر 2026. تستند هذه المراجعة إلى [موقع المشروع](https://wigolo.app) و[المستودع](https://github.com/KnockOutEZ/wigolo)؛ لم يثبّته PromptQuorum ولم يشغّله.",
    "metaDescription": "يمنح Wigolo وكلاء الذكاء الاصطناعي البحث في الويب وقراءة الصفحات من جهازك دون مفتاح API. مفتوح المصدر برخصة AGPL-3.0 وOllama اختياري.",
    "twitterDescription": "يمنح Wigolo وكلاء الذكاء الاصطناعي البحث في الويب وقراءة الصفحات من جهازك دون مفتاح API. مفتوح المصدر برخصة AGPL-3.0 وOllama اختياري.",
    "audience": "المطوّرون الذين يريدون أن يبحث وكيل البرمجة في الويب دون واجهة بحث مدفوعة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Wigolo",
    "targetKeywords": [
      "wigolo",
      "wigolo review",
      "local web search mcp",
      "web search for ai agents without api key",
      "wigolo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يمنح Wigolo وكيل الذكاء الاصطناعي البحث وقراءة الصفحات من جهازك دون مفتاح API.** ووفق المشروع يبقى الترتيب والتضمينات والذاكرة المؤقتة على الجهاز.",
    "quickAnswerTop": {
      "ar": {
        "question": "كيف يبحث وكيل محلي في الويب دون واجهة بحث مدفوعة؟",
        "answer": "وفق ملف README يستعلم Wigolo عن محركات البحث العامة من جهازك مباشرة ويرتّب النتائج محلياً.",
        "bullets": [
          "التثبيت أمر واحد: npx wigolo init.",
          "يتطلب Node 22 أو أحدث ونحو 1.5 غيغابايت من القرص.",
          "النموذج المحلي عبر Ollama اختياري لصياغة الإجابات."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Wigolo",
        "anchor": "before-you-install"
      },
      {
        "label": "ماذا يفعل Wigolo",
        "anchor": "what-is-wigolo"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
      },
      {
        "label": "الخصوصية والاتصال بالشبكة",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "label": "مقالات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Wigolo خادم MCP مجاني برخصة AGPL-3.0 يمنح وكلاء الذكاء الاصطناعي البحث والجلب والزحف والاستخراج من جهازك."
          },
          {
            "type": "plain-terms",
            "text": "يستطيع مساعدك البحث على الإنترنت دون دفع لخدمة بحث."
          }
        ],
        "items": [
          "يطوّره شخص واحد، مستخدم GitHub باسم KnockOutEZ.",
          "الإصدار 0.4.1 بتاريخ 31 ديسمبر 2026.",
          "رخصة AGPL-3.0، ورخصة تجارية عند الطلب.",
          "إصدار تجريبي عام. نجوم GitHub: " + starsFor('ar')('wigolo') + "."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المطوّر التي قُرئت في 2 يناير 2027. لم يثبّت PromptQuorum تطبيق Wigolo ولم يشغّله ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Wigolo",
        "content": "**البرنامج محلي، لكن البحث في الويب يحتاج إلى الإنترنت.**",
        "items": [
          "تصل استعلاماتك إلى محركات البحث والمواقع المستهدفة.",
          "يصف المشروع نفسه بأنه إصدار تجريبي يرعاه مطوّر واحد.",
          "يُطلب من الشركات والاستخدام التجاري الحصول على رخصة تجارية أو رعاية المشروع.",
          "يقول المطوّر إن بعض المواقع المحمية قد تحظر عناوين مراكز البيانات."
        ],
        "note": "قُرئ في 2 يناير 2027؛ لم يثبّت PromptQuorum تطبيق Wigolo ولم يختبره."
      },
      "overview": {
        "id": "what-is-wigolo",
        "title": "ماذا يفعل Wigolo",
        "content": [
          "**يشمل البحث والجلب والزحف والاستخراج والتخزين المؤقت والبحث عن المشابه والبحث المعمّق وحلقة وكيل.**",
          "يذكر المشروع 18 محوّلاً لمحركات البحث، ولا يستخدم متصفحاً دون واجهة إلا عند حاجة الصفحة."
        ],
        "items": [
          "**الواجهات:** MCP وREST وحزم SDK.",
          "**محلياً:** التضمينات وإعادة الترتيب والذاكرة في ‎~/.wigolo.",
          "**نموذج اختياري:** Ollama أو عنوان متوافق مع OpenAI، والخدمات السحابية ممكنة.",
          "**دون نموذج:** يعيد البحثُ الأدلة ليصوغها وكيلك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**أمر واحد يثبّت المحرك، وتوجد طرق أخرى.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "npx",
            "طريقة الحصول عليه": "`npx wigolo init`"
          },
          {
            "الخيار": "طرق أخرى",
            "طريقة الحصول عليه": "Docker وHomebrew وسكربت curl وملف ثنائي"
          },
          {
            "الخيار": "التحقق",
            "طريقة الحصول عليه": "`npx wigolo doctor`"
          },
          {
            "الخيار": "المصدر",
            "طريقة الحصول عليه": "[المستودع](https://github.com/KnockOutEZ/wigolo)، AGPL-3.0"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[wigolo.app](https://wigolo.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[docs/privacy-security.md](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md)"
          }
        ],
        "note": "يتطلب Node 22 أو أحدث على macOS أو لينكس أو ويندوز."
      },
      "price": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": [
          "**البرنامج مجاني، والرخص التجارية تُسعَّر حسب الحالة.**"
        ],
        "items": [
          "تلزم AGPL-3.0 بمشاركة الشيفرة إن عدّلت البرنامج وقدّمته عبر الشبكة.",
          "لا تذكر [صفحة الترخيص](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md) أسعاراً، ويحصل الرعاة السنويون على رخصة تجارية.",
          "لا يتقاضى Wigolo رسوماً على كل استعلام."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والاتصال بالشبكة",
        "content": [
          "**يقول المشروع إن القياس عن بُعد متوقف افتراضياً ولا خادم للمطوّر يستقبله.**"
        ],
        "items": [
          "عند تفعيله تُكتب الأحداث في ملف محلي، ولا تُرسل إلا إلى عنوان تحدده.",
          "تذهب الاستعلامات إلى المحركات والمواقع، ولا يتلقى نموذج سحابي شيئاً إلا إذا أعددته.",
          "يُنزَّل محرك المتصفح والنماذج أثناء الإعداد.",
          "في الإصدار 0.4.1 يحثّ المطوّر على التحديث، خاصة إن كانت أجهزة أخرى تصل إليه."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطوّرون الراغبون بوصول الوكلاء إلى الويب دون مفاتيح بحث.**",
          "**من يريد ذاكرة مؤقتة وترتيباً محليين.**",
          "**لا يناسب العمل دون اتصال تماماً ولا الفرق التي لا تستخدم AGPL.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "content": [
          "**أدوات بحث وزحف أخرى في الدليل.**"
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "المهمة الرئيسية"
        ],
        "rows": [
          {
            "التطبيق": "[Firecrawl](/ar/power-local-llm/firecrawl-review)",
            "المنصات": "Docker, cloud",
            "المهمة الرئيسية": "واجهة استخلاص وزحف، ومستضافة أيضاً"
          },
          {
            "التطبيق": "[Crawl4AI](/ar/power-local-llm/crawl4ai-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "زاحف ينتج نصوصاً جاهزة للنماذج"
          },
          {
            "التطبيق": "[SearXNG](/ar/power-local-llm/searxng-review)",
            "المنصات": "Linux, Docker",
            "المهمة الرئيسية": "محرك بحث تجميعي ذاتي الاستضافة"
          },
          {
            "التطبيق": "Wigolo",
            "المنصات": "macOS, Linux, Windows",
            "المهمة الرئيسية": "بحث وجلب وزحف للوكلاء"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Wigolo مجاني؟",
            "a": "نعم برخصة AGPL-3.0، والرخص التجارية عند الطلب."
          },
          {
            "q": "هل يحتاج إلى مفتاح API؟",
            "a": "لا وفق المشروع، ومفتاح النموذج اختياري لصياغة الإجابات."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "البحث المباشر يحتاج إلى الإنترنت، وتبقى النتائج المخزنة على جهازك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Wigolo خيار لافت إن أردت بحثاً للوكلاء دون واجهات مدفوعة بالاستخدام ويمكنك العمل برخصة AGPL-3.0. تذكّر أنه إصدار تجريبي لمطوّر واحد. لم يختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Wigolo](https://wigolo.app), قُرئ في 2 يناير 2027.",
          "[مستودع GitHub](https://github.com/KnockOutEZ/wigolo), قُرئ في 2 يناير 2027.",
          "[إصدارات GitHub](https://github.com/KnockOutEZ/wigolo/releases), قُرئ في 2 يناير 2027.",
          "[ملاحظات الخصوصية والأمان](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md), قُرئ في 2 يناير 2027.",
          "[دليل الإعداد](https://github.com/KnockOutEZ/wigolo/blob/main/docs/configuration.md), قُرئ في 2 يناير 2027.",
          "[شروط الترخيص](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md), قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة Firecrawl](/ar/power-local-llm/firecrawl-review)",
          "[مراجعة Crawl4AI](/ar/power-local-llm/crawl4ai-review)",
          "[أفضل تطبيقات البحث بالذكاء الاصطناعي المحلي](/ar/power-local-llm/best-local-ai-search-apps)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "originalSource": "https://wigolo.app",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/wigolo-review-hero-ko.webp",
    "title": "Wigolo 리뷰: API 키 없이 AI 에이전트 웹 검색",
    "seoTitle": "Wigolo 리뷰: API 키 없는 에이전트 웹 검색",
    "intro": "Wigolo는 AI 에이전트용 오픈소스 웹 계층으로, 검색·가져오기·크롤링·추출을 내 컴퓨터에서 Model Context Protocol(MCP)로 제공합니다. 최신 버전은 2026년 12월 31일에 나온 0.4.1입니다. 이 글은 [프로젝트 사이트](https://wigolo.app)와 [저장소](https://github.com/KnockOutEZ/wigolo)를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.",
    "metaDescription": "Wigolo는 API 키 없이 내 컴퓨터에서 AI 에이전트에 웹 검색과 페이지 읽기를 제공합니다. AGPL-3.0 오픈소스이며 Ollama 연동은 선택입니다.",
    "twitterDescription": "Wigolo는 API 키 없이 내 컴퓨터에서 AI 에이전트에 웹 검색과 페이지 읽기를 제공합니다. AGPL-3.0 오픈소스이며 Ollama 연동은 선택입니다.",
    "audience": "유료 검색 API 없이 코딩 에이전트가 웹을 검색하게 하려는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Wigolo 리뷰",
    "targetKeywords": [
      "wigolo",
      "wigolo review",
      "local web search mcp",
      "web search for ai agents without api key",
      "wigolo ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Wigolo는 API 키 없이 내 컴퓨터에서 AI 에이전트에 웹 검색과 페이지 읽기를 제공합니다.** 프로젝트에 따르면 순위 매기기, 임베딩, 캐시는 기기에 남습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "유료 API 없이 로컬 AI 에이전트가 웹을 검색할 수 있나요?",
        "answer": "README에 따르면 Wigolo는 공개 검색 엔진에 내 컴퓨터에서 직접 질의하고 결과를 로컬에서 정렬합니다.",
        "bullets": [
          "설치는 명령 한 줄입니다(npx wigolo init).",
          "Node 22 이상과 약 1.5GB의 공간이 필요합니다.",
          "문장형 답변이 필요할 때만 Ollama 로컬 모델을 선택적으로 씁니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Wigolo 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Wigolo의 기능",
        "anchor": "what-is-wigolo"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
      },
      {
        "label": "개인정보와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "대안 비교",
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
        "label": "함께 읽기",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Wigolo는 AGPL-3.0 무료 MCP 서버로, AI 에이전트에 검색·가져오기·크롤링·추출을 내 컴퓨터에서 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "검색 서비스 비용 없이 AI 도우미가 웹을 찾아볼 수 있습니다."
          }
        ],
        "items": [
          "개발자는 한 명, GitHub 사용자 KnockOutEZ.",
          "버전 0.4.1, 2026년 12월 31일 출시.",
          "AGPL-3.0, 상업 라이선스는 문의.",
          "공개 베타. GitHub 스타 " + starsFor('ko')('wigolo') + "개."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2027년 1월 2일에 확인한 개발사 공개 페이지를 바탕으로 합니다. PromptQuorum은 Wigolo을(를) 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Wigolo 설치 전 확인 사항",
        "content": "**소프트웨어는 로컬이지만 웹 검색에는 인터넷이 필요합니다.**",
        "items": [
          "검색어는 검색 엔진과 대상 사이트에 전달됩니다.",
          "한 명의 개발자가 관리하는 공개 베타라고 밝히고 있습니다.",
          "회사와 상업적 사용자는 상업 라이선스나 후원을 요청받습니다.",
          "개발자에 따르면 일부 보호 사이트는 데이터센터 IP를 차단할 수 있습니다."
        ],
        "note": "2027년 1월 2일 확인. PromptQuorum은 Wigolo을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-wigolo",
        "title": "Wigolo의 기능",
        "content": [
          "**검색, 가져오기, 크롤링, 추출, 캐시, 유사 검색, 리서치, 에이전트 루프를 제공합니다.**",
          "검색 엔진 어댑터 18개를 안내하며, 페이지가 필요할 때만 헤드리스 브라우저를 씁니다."
        ],
        "items": [
          "**인터페이스:** MCP, REST, SDK.",
          "**로컬 구성:** 임베딩, 재정렬, 캐시는 ~/.wigolo에 저장.",
          "**선택 모델:** Ollama 또는 OpenAI 호환 주소. 클라우드도 가능.",
          "**모델 없이:** 리서치 도구는 근거를 돌려주고 에이전트가 작성합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**명령 한 줄로 설치하며 다른 방법도 있습니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "npx",
            "받는 곳": "`npx wigolo init`"
          },
          {
            "방법": "기타",
            "받는 곳": "Docker, Homebrew, curl 스크립트, 바이너리"
          },
          {
            "방법": "점검",
            "받는 곳": "`npx wigolo doctor`"
          },
          {
            "방법": "소스",
            "받는 곳": "[저장소](https://github.com/KnockOutEZ/wigolo), AGPL-3.0"
          },
          {
            "방법": "공식 웹사이트",
            "받는 곳": "[wigolo.app](https://wigolo.app)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[docs/privacy-security.md](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md)"
          }
        ],
        "note": "macOS, Linux, Windows에서 Node 22 이상이 필요합니다."
      },
      "price": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": [
          "**소프트웨어는 무료이며 상업 라이선스는 개별 견적입니다.**"
        ],
        "items": [
          "AGPL-3.0은 수정해 네트워크로 제공할 때 소스 공개 의무가 있습니다.",
          "[라이선스 안내](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md)에는 가격이 없고, 연간 후원자는 상업 라이선스를 받습니다.",
          "검색 건당 요금은 없습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**프로젝트에 따르면 텔레메트리는 기본적으로 꺼져 있고 받는 개발사 서버도 없습니다.**"
        ],
        "items": [
          "켜면 이벤트가 로컬 파일에 저장되고, 직접 주소를 지정해야만 전송됩니다.",
          "검색어는 검색 엔진과 사이트로 갑니다. 클라우드 모델은 설정한 경우에만 내용을 받습니다.",
          "브라우저 엔진과 모델은 설치 중에 내려받습니다.",
          "0.4.1에서 개발자는 다른 기기에 서비스하는 경우 특히 빠른 업데이트를 권합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**검색 API 키 없이 에이전트 웹 접근을 원하는 개발자.**",
          "**로컬 캐시와 로컬 순위를 원하는 사용자.**",
          "**완전 오프라인 작업이나 AGPL을 쓸 수 없는 팀에는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안 비교",
        "content": [
          "**디렉터리의 다른 웹 검색·크롤링 도구입니다.**"
        ],
        "columns": [
          "앱",
          "플랫폼",
          "주요 용도"
        ],
        "rows": [
          {
            "앱": "[Firecrawl](/ko/power-local-llm/firecrawl-review)",
            "플랫폼": "Docker, cloud",
            "주요 용도": "스크래핑·크롤 API, 호스팅 제공"
          },
          {
            "앱": "[Crawl4AI](/ko/power-local-llm/crawl4ai-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "LLM용 텍스트를 만드는 크롤러"
          },
          {
            "앱": "[SearXNG](/ko/power-local-llm/searxng-review)",
            "플랫폼": "Linux, Docker",
            "주요 용도": "자체 호스팅 메타 검색"
          },
          {
            "앱": "Wigolo",
            "플랫폼": "macOS, Linux, Windows",
            "주요 용도": "에이전트용 검색과 가져오기"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Wigolo는 무료인가요?",
            "a": "네, AGPL-3.0입니다. 상업 라이선스는 문의해야 합니다."
          },
          {
            "q": "API 키가 필요한가요?",
            "a": "프로젝트에 따르면 필요 없습니다. 답변을 작성할 모델 키는 선택입니다."
          },
          {
            "q": "오프라인에서 되나요?",
            "a": "실시간 검색은 인터넷이 필요합니다. 캐시 결과는 내 컴퓨터에 남습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "건당 과금 없이 에이전트 웹 검색을 원하고 AGPL-3.0을 쓸 수 있다면 Wigolo는 살펴볼 만합니다. 다만 1인 개발 공개 베타입니다. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Wigolo 사이트](https://wigolo.app), 2027년 1월 2일 확인.",
          "[GitHub 저장소](https://github.com/KnockOutEZ/wigolo), 2027년 1월 2일 확인.",
          "[GitHub 릴리스](https://github.com/KnockOutEZ/wigolo/releases), 2027년 1월 2일 확인.",
          "[개인정보·보안 안내](https://github.com/KnockOutEZ/wigolo/blob/main/docs/privacy-security.md), 2027년 1월 2일 확인.",
          "[설정 안내](https://github.com/KnockOutEZ/wigolo/blob/main/docs/configuration.md), 2027년 1월 2일 확인.",
          "[라이선스 조건](https://github.com/KnockOutEZ/wigolo/blob/main/LICENSING.md), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Firecrawl 리뷰](/ko/power-local-llm/firecrawl-review)",
          "[Crawl4AI 리뷰](/ko/power-local-llm/crawl4ai-review)",
          "[최고의 로컬 AI 검색 앱](/ko/power-local-llm/best-local-ai-search-apps)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
