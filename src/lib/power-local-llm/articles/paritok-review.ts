// Paritok Review: context-compression proxy for coding agents
// Slug: paritok-review
// Sources (read 2027-01-02, no hands-on testing): paritok.com (site, privacy, terms), GitHub repository, PyPI. Figures are the maker's.
// Fact file: docs/name-search-facts/paritok.md
import { authorPerson } from '@/lib/author'
import { starsFor } from '@/lib/power-local-llm/app-facts'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://paritok.com",
    "nugget": {
      "angle": "compressed content can be recovered and the compression model runs through Ollama",
      "fact": "The maker says nothing is discarded: the agent can call read_original to fetch the exact content again, and self-hosting sends no telemetry.",
      "sourceUrl": "https://github.com/paritok-official/paritok-4b-v1",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "heroImage": "/images/paritok-review-hero-en.webp",
    "title": "Paritok Review: Smaller Coding-Agent Context, Run Locally",
    "seoTitle": "Paritok Review: Shrink Coding-Agent Context Locally",
    "intro": "Paritok is an open-source proxy that sits between a coding agent and its model provider and compresses tool definitions, file contents and old history. The current version is 1.3.16, released on November 17, 2026. This review rests on the [project site](https://paritok.com) and the [repository](https://github.com/paritok-official/paritok-4b-v1); PromptQuorum has not installed or run it.",
    "metaDescription": "Paritok is an Apache-2.0 proxy that compresses the context of coding agents with its own 4B model via Ollama, with originals that can be recalled.",
    "twitterDescription": "Paritok is an Apache-2.0 proxy that compresses the context of coding agents with its own 4B model via Ollama, with originals that can be recalled.",
    "audience": "Developers who use coding agents and want to send fewer tokens to their model provider.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Paritok Review",
    "targetKeywords": [
      "paritok",
      "paritok review",
      "paritok ollama",
      "context compression proxy",
      "reduce claude code tokens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paritok compresses what a coding agent sends, using its own 4B model that runs through Ollama on your machine.** The maker says the agent can fetch any original text again.",
    "quickAnswerTop": {
      "en": {
        "question": "Can you cut coding-agent token use with a model on your own computer?",
        "answer": "Paritok’s default self-hosted mode runs a 4B compression model through Ollama and starts a proxy on port 8080.",
        "bullets": [
          "The model download is about 2.5 GB.",
          "Compression runs locally; your chosen model provider answers the prompt.",
          "A paid hosted option exists at $0.30 per 1M billable file tokens."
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
        "label": "Before You Install Paritok",
        "anchor": "before-you-install"
      },
      {
        "label": "What Paritok Does",
        "anchor": "what-is-paritok"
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
            "text": "Paritok is an Apache-2.0 context-compression proxy for coding agents, with a self-hosted mode and a paid hosted one."
          },
          {
            "type": "plain-terms",
            "text": "It shrinks what your coding assistant sends to the model, and keeps the full text available on request."
          }
        ],
        "items": [
          "Maker: Paritok; authors on PyPI are Jiayu Shi and Luzhuo Chen.",
          "Version 1.3.16, released November 17, 2026.",
          "Self-hosting is free; hosted compression is paid.",
          starsFor('en')('paritok') + " GitHub stars."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s pages, read on January 2, 2027. PromptQuorum has not installed, run or tested Paritok."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Paritok",
        "content": "**Know what stays local and what leaves your machine.**",
        "items": [
          "Only the compression is local: compressed prompts go to your upstream model provider, which is often a cloud service.",
          "With the hosted option, file contents and tool results go to Paritok and are kept for 90 days, according to its privacy policy.",
          "The compressing model is Paritok-4B; its base, Qwen3-4B, has its own licence.",
          "The maker says version 1 is Python-heavy in its language coverage."
        ],
        "note": "Read on January 2, 2027; PromptQuorum has not installed or tested Paritok."
      },
      "overview": {
        "id": "what-is-paritok",
        "title": "What Paritok Does",
        "content": [
          "**Tool definitions, file reads and older turns are compressed before they reach the model.**",
          "The maker reports file reads and tool output at about 26% of their original size, and tool schemas cut from 29K to 8K tokens per turn. These are its own figures."
        ],
        "items": [
          "**Recall:** the agent can call read_original to get exact content back.",
          "**Agents:** Claude Code, Cursor, Codex, OpenHands and OpenAI-compatible upstreams.",
          "**Tool filter:** a CPU embedding model selects relevant tools.",
          "**Self-reported test:** 86.5% quality retained at 25.7% compression on SWE-bench Lite, with recall off."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install the Python package, then start the proxy.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Install",
            "How to get it": "`pip install \"paritok[proxy]\"`"
          },
          {
            "Option": "Start",
            "How to get it": "`paritok up`, proxy on port 8080"
          },
          {
            "Option": "Point agent",
            "How to get it": "`ANTHROPIC_BASE_URL=http://127.0.0.1:8080`"
          },
          {
            "Option": "GPU server",
            "How to get it": "vLLM on a 24 GB GPU (optional)"
          },
          {
            "Option": "Source",
            "How to get it": "[Repository](https://github.com/paritok-official/paritok-4b-v1), Apache-2.0"
          },
          {
            "Option": "Website",
            "How to get it": "[paritok.com](https://paritok.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[paritok.com/privacy](https://paritok.com/privacy)"
          }
        ],
        "note": "PyPI requires Python 3.10 or later. Codex is set up through its config.toml file."
      },
      "price": {
        "id": "price",
        "title": "Price and Licence",
        "content": [
          "**Self-hosting is free; the hosted compression service is paid.**"
        ],
        "items": [
          "Hosted: $0.30 per 1M billable file tokens, billed in US dollars.",
          "The [terms](https://paritok.com/terms) give a one-time $5 credit and a prepaid balance with no subscription.",
          "Your own model provider still bills the compressed tokens."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**The maker says self-hosting sends nothing to Paritok and has no telemetry.**"
        ],
        "items": [
          "The hosted service stores submitted segments and results for 90 days.",
          "The privacy policy says training on your content is off unless you opt in.",
          "Your provider API key stays in your environment; the proxy forwards your headers upstream.",
          "Check your employer’s rules before you send source code to any hosted service."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Heavy users of coding agents who want to lower input tokens.**",
          "**Teams that want compression on their own hardware.**",
          "**Not for people who need a fully offline coding setup out of the box.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "content": [
          "**Related tools in the directory.**"
        ],
        "columns": [
          "App",
          "Platforms",
          "Main job"
        ],
        "rows": [
          {
            "App": "[Headroom](/power-local-llm/headroom-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Compresses context for AI agents"
          },
          {
            "App": "[Bifrost](/power-local-llm/bifrost-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Gateway across model providers"
          },
          {
            "App": "[LiteLLM](/power-local-llm/litellm-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Proxy and SDK for many providers"
          },
          {
            "App": "Paritok",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Compresses coding-agent context"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Paritok free?",
            "a": "Self-hosting is free under Apache-2.0. The hosted compression service costs $0.30 per 1M billable file tokens."
          },
          {
            "q": "Does it work without a GPU?",
            "a": "The maker says self-hosting needs no GPU; vLLM is an option on a 24 GB card."
          },
          {
            "q": "Does my code stay on my computer?",
            "a": "The compression does in self-hosted mode, but the compressed prompt is sent to your model provider."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Paritok is worth trying if long agent sessions use up your token budget and you want compression on your own machine. Treat the savings figures as the maker’s and measure them on your own work. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Paritok site](https://paritok.com), read January 2, 2027.",
          "[GitHub repository](https://github.com/paritok-official/paritok-4b-v1), read January 2, 2027.",
          "[PyPI page](https://pypi.org/project/paritok/), read January 2, 2027.",
          "[Paritok privacy policy](https://paritok.com/privacy), read January 2, 2027.",
          "[Paritok terms](https://paritok.com/terms), read January 2, 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Headroom Review](/power-local-llm/headroom-review)",
          "[Bifrost Review](/power-local-llm/bifrost-review)",
          "[Best local AI code assistants](/power-local-llm/best-local-ai-code-assistants)",
          "[Local AI app directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Paritok Review: Smaller Coding-Agent Context, Run Locally",
      "description": "Paritok is an Apache-2.0 proxy that compresses the context of coding agents with its own 4B model via Ollama, with originals that can be recalled.",
      "url": "https://www.promptquorum.com/power-local-llm/paritok-review",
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
          "name": "Paritok"
        },
        {
          "@type": "Thing",
          "name": "Context compression"
        },
        {
          "@type": "Thing",
          "name": "Coding agents"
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
        "@id": "https://www.promptquorum.com/power-local-llm/paritok-review"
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
          "name": "Paritok Review",
          "item": "https://www.promptquorum.com/power-local-llm/paritok-review"
        }
      ]
    }
  },
  de: {
    "originalSource": "https://paritok.com",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "heroImage": "/images/paritok-review-hero-de.webp",
    "title": "Paritok: kleinerer Kontext für Code-Agenten, lokal",
    "seoTitle": "Paritok: weniger Kontext für Code-Agenten, lokal",
    "intro": "Paritok ist ein quelloffener Proxy zwischen Code-Agent und Modellanbieter, der Tool-Definitionen, Dateiinhalte und ältere Verläufe komprimiert. Aktuell ist Version 1.3.16 vom 17. November 2026. Grundlage sind die [Projektseite](https://paritok.com) und das [Repository](https://github.com/paritok-official/paritok-4b-v1); PromptQuorum hat die Software weder installiert noch ausgeführt.",
    "metaDescription": "Paritok ist ein Proxy unter Apache-2.0, der den Kontext von Code-Agenten mit eigenem 4B-Modell über Ollama verkleinert; Originale bleiben abrufbar.",
    "twitterDescription": "Paritok ist ein Proxy unter Apache-2.0, der den Kontext von Code-Agenten mit eigenem 4B-Modell über Ollama verkleinert; Originale bleiben abrufbar.",
    "audience": "Entwickler, die Code-Agenten nutzen und weniger Token an ihren Modellanbieter senden wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Paritok im Test-Überblick",
    "targetKeywords": [
      "paritok",
      "paritok review",
      "paritok ollama",
      "context compression proxy",
      "reduce claude code tokens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paritok komprimiert, was ein Code-Agent sendet, mit einem eigenen 4B-Modell, das über Ollama auf Ihrem Rechner läuft.** Laut Hersteller kann der Agent jeden Originaltext erneut holen.",
    "quickAnswerTop": {
      "de": {
        "question": "Lässt sich der Tokenverbrauch von Code-Agenten mit einem Modell auf dem eigenen Rechner senken?",
        "answer": "Im selbst gehosteten Standardbetrieb startet Paritok ein 4B-Kompressionsmodell über Ollama und einen Proxy auf Port 8080.",
        "bullets": [
          "Der Modelldownload umfasst etwa 2,5 GB.",
          "Die Kompression läuft lokal; Ihr gewählter Modellanbieter beantwortet den Prompt.",
          "Gehostet kostet es $0.30 je 1 Mio. abgerechneter Datei-Token."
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
        "label": "Vor der Installation von Paritok",
        "anchor": "before-you-install"
      },
      {
        "label": "Was Paritok macht",
        "anchor": "what-is-paritok"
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
            "text": "Paritok ist ein Proxy zur Kontextkompression für Code-Agenten unter Apache-2.0, selbst gehostet oder als Bezahldienst."
          },
          {
            "type": "plain-terms",
            "text": "Er verkleinert, was Ihr Code-Assistent an das Modell schickt, und hält den Volltext auf Abruf bereit."
          }
        ],
        "items": [
          "Hersteller: Paritok; als Autoren nennt PyPI Jiayu Shi und Luzhuo Chen.",
          "Version 1.3.16 vom 17. November 2026.",
          "Selbst hosten ist kostenlos, der gehostete Dienst kostet Geld.",
          starsFor('de')('paritok') + " GitHub-Sterne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 2. Januar 2027. PromptQuorum hat Paritok weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Paritok",
        "content": "**Wissen Sie, was lokal bleibt und was den Rechner verlässt.**",
        "items": [
          "Lokal ist nur die Kompression: Die verkleinerten Prompts gehen an Ihren Modellanbieter, oft einen Cloud-Dienst.",
          "Beim gehosteten Angebot gehen Dateiinhalte und Tool-Ergebnisse an Paritok und werden laut Datenschutzerklärung 90 Tage gespeichert.",
          "Das Kompressionsmodell ist Paritok-4B; die Basis Qwen3-4B hat eine eigene Lizenz.",
          "Laut Hersteller deckt Version 1 vor allem Python gut ab."
        ],
        "note": "Gelesen am 2. Januar 2027; PromptQuorum hat Paritok nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-paritok",
        "title": "Was Paritok macht",
        "content": [
          "**Tool-Definitionen, gelesene Dateien und ältere Runden werden vor dem Modell komprimiert.**",
          "Der Hersteller gibt Dateiinhalte und Tool-Ausgaben mit etwa 26% der Originalgröße an und Tool-Schemas mit 8K statt 29K Token je Runde. Das sind eigene Angaben."
        ],
        "items": [
          "**Rückholung:** Mit read_original bekommt der Agent den exakten Inhalt zurück.",
          "**Agenten:** Claude Code, Cursor, Codex, OpenHands und OpenAI-kompatible Upstreams.",
          "**Tool-Filter:** Ein Embedding-Modell auf der CPU wählt passende Tools aus.",
          "**Eigener Test:** 86,5% erhaltene Qualität bei 25,7% Kompressionsrate auf SWE-bench Lite, ohne Rückholung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Python-Paket installieren, dann den Proxy starten.**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Variante": "Installation",
            "So bekommen Sie sie": "`pip install \"paritok[proxy]\"`"
          },
          {
            "Variante": "Start",
            "So bekommen Sie sie": "`paritok up`, Proxy auf Port 8080"
          },
          {
            "Variante": "Agent umleiten",
            "So bekommen Sie sie": "`ANTHROPIC_BASE_URL=http://127.0.0.1:8080`"
          },
          {
            "Variante": "GPU-Server",
            "So bekommen Sie sie": "vLLM auf 24-GB-GPU (optional)"
          },
          {
            "Variante": "Quellcode",
            "So bekommen Sie sie": "[Repository](https://github.com/paritok-official/paritok-4b-v1), Apache-2.0"
          },
          {
            "Variante": "Website",
            "So bekommen Sie sie": "[paritok.com](https://paritok.com)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "So bekommen Sie sie": "[paritok.com/privacy](https://paritok.com/privacy)"
          }
        ],
        "note": "PyPI verlangt Python 3.10 oder neuer. Codex wird über seine Datei config.toml eingerichtet."
      },
      "price": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": [
          "**Selbst hosten ist kostenlos, der gehostete Kompressionsdienst kostet Geld.**"
        ],
        "items": [
          "Gehostet: $0.30 je 1 Mio. abgerechneter Datei-Token, Abrechnung in US-Dollar.",
          "Die [Nutzungsbedingungen](https://paritok.com/terms) nennen einmalig $5 Guthaben und ein Prepaid-Konto ohne Abonnement.",
          "Ihr Modellanbieter berechnet die komprimierten Token weiterhin."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Laut Hersteller sendet der Eigenbetrieb nichts an Paritok und hat keine Telemetrie.**"
        ],
        "items": [
          "Der gehostete Dienst speichert eingereichte Abschnitte und Ergebnisse 90 Tage.",
          "Laut Datenschutzerklärung ist das Training mit Ihren Inhalten ohne Ihre Zustimmung aus.",
          "Ihr API-Schlüssel bleibt in Ihrer Umgebung; der Proxy reicht Ihre Header an den Anbieter weiter.",
          "Prüfen Sie die Regeln Ihres Arbeitgebers, bevor Quellcode an einen gehosteten Dienst geht."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Intensive Nutzer von Code-Agenten, die Eingabe-Token sparen wollen.**",
          "**Teams, die auf eigener Hardware komprimieren wollen.**",
          "**Nicht für alle, die ohne Weiteres vollständig offline programmieren müssen.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "content": [
          "**Verwandte Werkzeuge im Verzeichnis.**"
        ],
        "columns": [
          "App",
          "Plattformen",
          "Hauptaufgabe"
        ],
        "rows": [
          {
            "App": "[Headroom](/de/power-local-llm/headroom-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Komprimiert Kontext für KI-Agenten"
          },
          {
            "App": "[Bifrost](/de/power-local-llm/bifrost-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Gateway über mehrere Modellanbieter"
          },
          {
            "App": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Proxy und SDK für viele Anbieter"
          },
          {
            "App": "Paritok",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Komprimiert Kontext von Code-Agenten"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Paritok kostenlos?",
            "a": "Der Eigenbetrieb ist unter Apache-2.0 kostenlos. Der gehostete Dienst kostet $0.30 je 1 Mio. abgerechneter Datei-Token."
          },
          {
            "q": "Geht es ohne GPU?",
            "a": "Laut Hersteller braucht der Eigenbetrieb keine GPU; vLLM auf einer 24-GB-Karte ist eine Option."
          },
          {
            "q": "Bleibt mein Code auf dem Rechner?",
            "a": "Die Kompression bleibt im Eigenbetrieb lokal, der verkleinerte Prompt geht aber an Ihren Modellanbieter."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Paritok lohnt einen Versuch, wenn lange Agenten-Sitzungen Ihr Token-Budget aufbrauchen und Sie lokal komprimieren wollen. Nehmen Sie die Sparwerte als Herstellerangaben und messen Sie selbst. PromptQuorum hat es nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Paritok-Website](https://paritok.com), gelesen am 2. Januar 2027.",
          "[GitHub-Repository](https://github.com/paritok-official/paritok-4b-v1), gelesen am 2. Januar 2027.",
          "[PyPI-Seite](https://pypi.org/project/paritok/), gelesen am 2. Januar 2027.",
          "[Datenschutzerklärung von Paritok](https://paritok.com/privacy), gelesen am 2. Januar 2027.",
          "[Nutzungsbedingungen von Paritok](https://paritok.com/terms), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Headroom im Test-Überblick](/de/power-local-llm/headroom-review)",
          "[Bifrost im Test-Überblick](/de/power-local-llm/bifrost-review)",
          "[Die besten lokalen KI-Code-Assistenten](/de/power-local-llm/best-local-ai-code-assistants)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "originalSource": "https://paritok.com",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "heroImage": "/images/paritok-review-hero-fr.webp",
    "title": "Paritok : réduire le contexte des agents de code",
    "seoTitle": "Paritok : alléger le contexte des agents de code",
    "intro": "Paritok est un proxy open source placé entre un agent de code et son fournisseur de modèle ; il compresse les définitions d’outils, le contenu des fichiers et l’historique ancien. La version actuelle est la 1.3.16, publiée le 17 novembre 2026. Cette présentation s’appuie sur le [site du projet](https://paritok.com) et le [dépôt](https://github.com/paritok-official/paritok-4b-v1) ; PromptQuorum ne l’a ni installé ni lancé.",
    "metaDescription": "Paritok est un proxy sous Apache-2.0 qui compresse le contexte des agents de code avec son propre modèle 4B via Ollama, originaux récupérables.",
    "twitterDescription": "Paritok est un proxy sous Apache-2.0 qui compresse le contexte des agents de code avec son propre modèle 4B via Ollama, originaux récupérables.",
    "audience": "Les développeurs qui utilisent des agents de code et veulent envoyer moins de tokens à leur fournisseur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de Paritok",
    "targetKeywords": [
      "paritok",
      "paritok review",
      "paritok ollama",
      "context compression proxy",
      "reduce claude code tokens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paritok compresse ce qu’envoie un agent de code avec son propre modèle 4B, exécuté via Ollama sur votre machine.** Selon l’éditeur, l’agent peut récupérer chaque texte original.",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on réduire les tokens d’un agent de code avec un modèle sur sa machine ?",
        "answer": "En auto-hébergement, Paritok lance par défaut un modèle de compression 4B via Ollama et un proxy sur le port 8080.",
        "bullets": [
          "Le modèle pèse environ 2,5 Go au téléchargement.",
          "La compression est locale ; le fournisseur de votre choix répond au prompt.",
          "Une offre hébergée coûte $0.30 par million de tokens de fichiers facturés."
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
        "label": "Avant d’installer Paritok",
        "anchor": "before-you-install"
      },
      {
        "label": "Ce que fait Paritok",
        "anchor": "what-is-paritok"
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
            "text": "Paritok est un proxy de compression de contexte pour agents de code, sous Apache-2.0, auto-hébergé ou en service payant."
          },
          {
            "type": "plain-terms",
            "text": "Il réduit ce que votre assistant de code envoie au modèle et garde le texte complet à disposition."
          }
        ],
        "items": [
          "Éditeur : Paritok ; PyPI cite comme auteurs Jiayu Shi et Luzhuo Chen.",
          "Version 1.3.16, publiée le 17 novembre 2026.",
          "Auto-hébergement gratuit, compression hébergée payante.",
          starsFor('fr')('paritok') + " étoiles GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur les pages de l’éditeur, consultées le 2 janvier 2027. PromptQuorum n’a ni installé, ni lancé, ni testé Paritok."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Paritok",
        "content": "**Sachez ce qui reste local et ce qui quitte votre machine.**",
        "items": [
          "Seule la compression est locale : les prompts compressés partent chez votre fournisseur, souvent un service cloud.",
          "Avec l’offre hébergée, fichiers et résultats d’outils vont chez Paritok et sont conservés 90 jours selon sa politique de confidentialité.",
          "Le modèle de compression est Paritok-4B ; sa base, Qwen3-4B, a sa propre licence.",
          "Selon l’éditeur, la version 1 couvre surtout Python."
        ],
        "note": "Consulté le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé Paritok."
      },
      "overview": {
        "id": "what-is-paritok",
        "title": "Ce que fait Paritok",
        "content": [
          "**Définitions d’outils, fichiers lus et anciens échanges sont compressés avant d’atteindre le modèle.**",
          "L’éditeur annonce des fichiers et sorties d’outils à environ 26% de leur taille et des schémas d’outils ramenés de 29K à 8K tokens par tour. Ce sont ses chiffres."
        ],
        "items": [
          "**Rappel :** l’agent peut appeler read_original pour retrouver le contenu exact.",
          "**Agents :** Claude Code, Cursor, Codex, OpenHands et services compatibles OpenAI.",
          "**Filtre d’outils :** un modèle d’embedding sur CPU choisit les outils utiles.",
          "**Test de l’éditeur :** 86,5% de qualité conservée à 25,7% de taux de compression sur SWE-bench Lite, rappel désactivé."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Installez le paquet Python, puis lancez le proxy.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installation",
            "Comment l’obtenir": "`pip install \"paritok[proxy]\"`"
          },
          {
            "Option": "Démarrage",
            "Comment l’obtenir": "`paritok up`, proxy sur le port 8080"
          },
          {
            "Option": "Agent",
            "Comment l’obtenir": "`ANTHROPIC_BASE_URL=http://127.0.0.1:8080`"
          },
          {
            "Option": "Serveur GPU",
            "Comment l’obtenir": "vLLM sur GPU 24 Go (option)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[Dépôt](https://github.com/paritok-official/paritok-4b-v1), Apache-2.0"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[paritok.com](https://paritok.com)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[paritok.com/privacy](https://paritok.com/privacy)"
          }
        ],
        "note": "PyPI demande Python 3.10 ou plus récent. Codex se règle dans son fichier config.toml."
      },
      "price": {
        "id": "price",
        "title": "Prix et licence",
        "content": [
          "**L’auto-hébergement est gratuit ; le service de compression hébergé est payant.**"
        ],
        "items": [
          "Hébergé : $0.30 par million de tokens de fichiers facturés, en dollars américains.",
          "Les [conditions](https://paritok.com/terms) prévoient un crédit unique de $5 et un solde prépayé sans abonnement.",
          "Votre fournisseur de modèle facture toujours les tokens compressés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": [
          "**Selon l’éditeur, l’auto-hébergement n’envoie rien à Paritok et n’a pas de télémétrie.**"
        ],
        "items": [
          "Le service hébergé conserve les segments envoyés et les résultats pendant 90 jours.",
          "La politique de confidentialité indique que l’entraînement sur vos contenus est désactivé sans votre accord.",
          "Votre clé d’API reste dans votre environnement ; le proxy transmet vos en-têtes au fournisseur.",
          "Vérifiez les règles de votre employeur avant d’envoyer du code à un service hébergé."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Les gros utilisateurs d’agents de code qui veulent réduire les tokens d’entrée.**",
          "**Les équipes qui veulent compresser sur leur propre matériel.**",
          "**Pas pour qui a besoin d’un environnement de code entièrement hors ligne clé en main.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "content": [
          "**Outils voisins dans l’annuaire.**"
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Rôle principal"
        ],
        "rows": [
          {
            "Application": "[Headroom](/fr/power-local-llm/headroom-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Compresse le contexte des agents IA"
          },
          {
            "Application": "[Bifrost](/fr/power-local-llm/bifrost-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Passerelle entre fournisseurs de modèles"
          },
          {
            "Application": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Proxy et SDK multi-fournisseurs"
          },
          {
            "Application": "Paritok",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Compresse le contexte des agents de code"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Paritok est-il gratuit ?",
            "a": "L’auto-hébergement est gratuit sous Apache-2.0. Le service hébergé coûte $0.30 par million de tokens de fichiers facturés."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Selon l’éditeur, l’auto-hébergement n’en exige pas ; vLLM sur une carte 24 Go reste possible."
          },
          {
            "q": "Mon code reste-t-il sur ma machine ?",
            "a": "La compression oui en auto-hébergement, mais le prompt compressé part chez votre fournisseur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Paritok vaut l’essai si de longues sessions d’agent épuisent votre budget de tokens et que vous voulez compresser chez vous. Prenez les économies annoncées comme celles de l’éditeur et mesurez-les. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Paritok](https://paritok.com), consulté le 2 janvier 2027.",
          "[Dépôt GitHub](https://github.com/paritok-official/paritok-4b-v1), consulté le 2 janvier 2027.",
          "[Page PyPI](https://pypi.org/project/paritok/), consulté le 2 janvier 2027.",
          "[Politique de confidentialité de Paritok](https://paritok.com/privacy), consulté le 2 janvier 2027.",
          "[Conditions de Paritok](https://paritok.com/terms), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de Headroom](/fr/power-local-llm/headroom-review)",
          "[Présentation de Bifrost](/fr/power-local-llm/bifrost-review)",
          "[Les meilleurs assistants de code IA locaux](/fr/power-local-llm/best-local-ai-code-assistants)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "originalSource": "https://paritok.com",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "heroImage": "/images/paritok-review-hero-es.webp",
    "title": "Paritok: menos contexto para agentes de código, en local",
    "seoTitle": "Paritok: reduce el contexto de agentes de código",
    "intro": "Paritok es un proxy de código abierto situado entre un agente de programación y su proveedor de modelos que comprime definiciones de herramientas, archivos e historial antiguo. La versión actual es la 1.3.16, del 17 de noviembre de 2026. Esta reseña se basa en el [sitio del proyecto](https://paritok.com) y en el [repositorio](https://github.com/paritok-official/paritok-4b-v1); PromptQuorum no lo ha instalado ni ejecutado.",
    "metaDescription": "Paritok es un proxy con licencia Apache-2.0 que comprime el contexto de agentes de código con su modelo 4B en Ollama y guarda los originales.",
    "twitterDescription": "Paritok es un proxy con licencia Apache-2.0 que comprime el contexto de agentes de código con su modelo 4B en Ollama y guarda los originales.",
    "audience": "Desarrolladores que usan agentes de código y quieren enviar menos tokens a su proveedor.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de Paritok",
    "targetKeywords": [
      "paritok",
      "paritok review",
      "paritok ollama",
      "context compression proxy",
      "reduce claude code tokens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paritok comprime lo que envía un agente de código con su propio modelo 4B, que se ejecuta en tu equipo mediante Ollama.** Según el desarrollador, el agente puede recuperar cualquier texto original.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se pueden reducir los tokens de un agente de código con un modelo en tu equipo?",
        "answer": "En modo autoalojado, Paritok ejecuta por defecto un modelo de compresión 4B con Ollama y abre un proxy en el puerto 8080.",
        "bullets": [
          "La descarga del modelo ronda 2,5 GB.",
          "La compresión es local; responde el proveedor de modelos que elijas.",
          "Hay un servicio alojado a $0.30 por millón de tokens de archivo facturables."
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
        "label": "Antes de instalar Paritok",
        "anchor": "before-you-install"
      },
      {
        "label": "Qué hace Paritok",
        "anchor": "what-is-paritok"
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
            "text": "Paritok es un proxy de compresión de contexto para agentes de código, con licencia Apache-2.0, autoalojado o de pago."
          },
          {
            "type": "plain-terms",
            "text": "Reduce lo que tu asistente de programación envía al modelo y deja el texto completo disponible si se pide."
          }
        ],
        "items": [
          "Desarrollador: Paritok; en PyPI figuran como autores Jiayu Shi y Luzhuo Chen.",
          "Versión 1.3.16, del 17 de noviembre de 2026.",
          "Autoalojar es gratis; la compresión alojada se paga.",
          starsFor('es')('paritok') + " estrellas en GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas del desarrollador, consultadas el 2 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado Paritok."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Paritok",
        "content": "**Ten claro qué se queda en tu equipo y qué sale.**",
        "items": [
          "Solo la compresión es local: los prompts comprimidos van a tu proveedor de modelos, a menudo un servicio en la nube.",
          "Con la opción alojada, archivos y resultados de herramientas van a Paritok y se guardan 90 días según su política de privacidad.",
          "El modelo de compresión es Paritok-4B; su base, Qwen3-4B, tiene licencia propia.",
          "Según el desarrollador, la versión 1 cubre sobre todo Python."
        ],
        "note": "Consultado el 2 de enero de 2027; PromptQuorum no ha instalado ni probado Paritok."
      },
      "overview": {
        "id": "what-is-paritok",
        "title": "Qué hace Paritok",
        "content": [
          "**Las definiciones de herramientas, los archivos leídos y los turnos antiguos se comprimen antes de llegar al modelo.**",
          "El desarrollador indica archivos y salidas de herramientas en torno al 26% de su tamaño y esquemas de herramientas de 29K a 8K tokens por turno. Son sus cifras."
        ],
        "items": [
          "**Recuperación:** el agente puede llamar a read_original para obtener el contenido exacto.",
          "**Agentes:** Claude Code, Cursor, Codex, OpenHands y servicios compatibles con OpenAI.",
          "**Filtro de herramientas:** un modelo de embeddings en CPU elige las relevantes.",
          "**Prueba propia:** 86,5% de calidad conservada con un 25,7% de tasa de compresión en SWE-bench Lite, sin recuperación."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Instala el paquete de Python y arranca el proxy.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "Instalación",
            "Cómo obtenerla": "`pip install \"paritok[proxy]\"`"
          },
          {
            "Opción": "Arranque",
            "Cómo obtenerla": "`paritok up`, proxy en el puerto 8080"
          },
          {
            "Opción": "Agente",
            "Cómo obtenerla": "`ANTHROPIC_BASE_URL=http://127.0.0.1:8080`"
          },
          {
            "Opción": "Servidor GPU",
            "Cómo obtenerla": "vLLM en GPU de 24 GB (opcional)"
          },
          {
            "Opción": "Código",
            "Cómo obtenerla": "[Repositorio](https://github.com/paritok-official/paritok-4b-v1), Apache-2.0"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[paritok.com](https://paritok.com)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerla": "[paritok.com/privacy](https://paritok.com/privacy)"
          }
        ],
        "note": "PyPI exige Python 3.10 o posterior. Codex se configura en su archivo config.toml."
      },
      "price": {
        "id": "price",
        "title": "Precio y licencia",
        "content": [
          "**Autoalojar es gratis; el servicio de compresión alojado es de pago.**"
        ],
        "items": [
          "Alojado: $0.30 por millón de tokens de archivo facturables, en dólares estadounidenses.",
          "Las [condiciones](https://paritok.com/terms) dan un crédito único de $5 y un saldo prepago sin suscripción.",
          "Tu proveedor de modelos sigue cobrando los tokens comprimidos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**Según el desarrollador, el autoalojamiento no envía nada a Paritok ni tiene telemetría.**"
        ],
        "items": [
          "El servicio alojado guarda los fragmentos enviados y sus resultados durante 90 días.",
          "La política de privacidad dice que no se entrena con tu contenido salvo que lo actives.",
          "Tu clave de API se queda en tu entorno; el proxy reenvía tus cabeceras al proveedor.",
          "Revisa las normas de tu empresa antes de enviar código a un servicio alojado."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien usa mucho los agentes de código y quiere bajar los tokens de entrada.**",
          "**Equipos que quieren comprimir en su propio hardware.**",
          "**No para quien necesite programar totalmente sin conexión desde el primer momento.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Herramientas relacionadas del directorio.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Función principal"
        ],
        "rows": [
          {
            "App": "[Headroom](/es/power-local-llm/headroom-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Comprime contexto para agentes de IA"
          },
          {
            "App": "[Bifrost](/es/power-local-llm/bifrost-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Pasarela entre proveedores de modelos"
          },
          {
            "App": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Proxy y SDK para muchos proveedores"
          },
          {
            "App": "Paritok",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Comprime el contexto de agentes de código"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Paritok es gratis?",
            "a": "Autoalojarlo es gratis con Apache-2.0. El servicio alojado cuesta $0.30 por millón de tokens de archivo facturables."
          },
          {
            "q": "¿Funciona sin GPU?",
            "a": "Según el desarrollador, autoalojar no requiere GPU; vLLM en una tarjeta de 24 GB es opcional."
          },
          {
            "q": "¿Mi código se queda en mi equipo?",
            "a": "La compresión sí en modo autoalojado, pero el prompt comprimido va a tu proveedor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Paritok merece una prueba si las sesiones largas agotan tu presupuesto de tokens y quieres comprimir en local. Toma las cifras de ahorro como del desarrollador y mídelas tú. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Paritok](https://paritok.com), consultado el 2 de enero de 2027.",
          "[Repositorio en GitHub](https://github.com/paritok-official/paritok-4b-v1), consultado el 2 de enero de 2027.",
          "[Página en PyPI](https://pypi.org/project/paritok/), consultado el 2 de enero de 2027.",
          "[Política de privacidad de Paritok](https://paritok.com/privacy), consultado el 2 de enero de 2027.",
          "[Condiciones de Paritok](https://paritok.com/terms), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Headroom](/es/power-local-llm/headroom-review)",
          "[Reseña de Bifrost](/es/power-local-llm/bifrost-review)",
          "[Los mejores asistentes de código con IA local](/es/power-local-llm/best-local-ai-code-assistants)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "originalSource": "https://paritok.com",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "heroImage": "/images/paritok-review-hero-pt.webp",
    "title": "Paritok: menos contexto para agentes de código, no PC",
    "seoTitle": "Paritok: reduza o contexto dos agentes de código",
    "intro": "O Paritok é um proxy de código aberto entre um agente de programação e o provedor do modelo; ele comprime definições de ferramentas, arquivos e histórico antigo. A versão atual é a 1.3.16, de 17 de novembro de 2026. Esta análise se baseia no [site do projeto](https://paritok.com) e no [repositório](https://github.com/paritok-official/paritok-4b-v1); o PromptQuorum não o instalou nem executou.",
    "metaDescription": "O Paritok é um proxy Apache-2.0 que comprime o contexto de agentes de código com um modelo 4B próprio no Ollama e permite recuperar originais.",
    "twitterDescription": "O Paritok é um proxy Apache-2.0 que comprime o contexto de agentes de código com um modelo 4B próprio no Ollama e permite recuperar originais.",
    "audience": "Desenvolvedores que usam agentes de código e querem enviar menos tokens ao provedor.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Paritok",
    "targetKeywords": [
      "paritok",
      "paritok review",
      "paritok ollama",
      "context compression proxy",
      "reduce claude code tokens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Paritok comprime o que um agente de código envia usando um modelo 4B próprio, que roda na sua máquina pelo Ollama.** Segundo o desenvolvedor, o agente pode buscar de novo qualquer texto original.",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para reduzir os tokens de um agente de código com um modelo no seu PC?",
        "answer": "No modo auto-hospedado, o Paritok roda por padrão um modelo de compressão 4B no Ollama e abre um proxy na porta 8080.",
        "bullets": [
          "O download do modelo tem cerca de 2,5 GB.",
          "A compressão é local; quem responde é o provedor de modelos escolhido.",
          "Há um serviço hospedado a $0.30 por 1 milhão de tokens de arquivo cobrados."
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
        "label": "Antes de instalar o Paritok",
        "anchor": "before-you-install"
      },
      {
        "label": "O que o Paritok faz",
        "anchor": "what-is-paritok"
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
            "text": "O Paritok é um proxy de compressão de contexto para agentes de código, sob Apache-2.0, auto-hospedado ou pago."
          },
          {
            "type": "plain-terms",
            "text": "Ele reduz o que o assistente de código envia ao modelo e mantém o texto completo disponível sob pedido."
          }
        ],
        "items": [
          "Desenvolvedor: Paritok; no PyPI os autores são Jiayu Shi e Luzhuo Chen.",
          "Versão 1.3.16, de 17 de novembro de 2026.",
          "Auto-hospedar é gratuito; a compressão hospedada é paga.",
          starsFor('pt')('paritok') + " estrelas no GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas do desenvolvedor, lidas em 2 de janeiro de 2027. O PromptQuorum não instalou, executou nem testou o Paritok."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Paritok",
        "content": "**Saiba o que fica na máquina e o que sai dela.**",
        "items": [
          "Só a compressão é local: os prompts comprimidos vão para o seu provedor de modelo, muitas vezes um serviço em nuvem.",
          "Na opção hospedada, arquivos e resultados de ferramentas vão para o Paritok e ficam 90 dias, segundo a política de privacidade.",
          "O modelo de compressão é o Paritok-4B; a base, Qwen3-4B, tem licença própria.",
          "Segundo o desenvolvedor, a versão 1 cobre principalmente Python."
        ],
        "note": "Lido em 2 de janeiro de 2027; o PromptQuorum não instalou nem testou o Paritok."
      },
      "overview": {
        "id": "what-is-paritok",
        "title": "O que o Paritok faz",
        "content": [
          "**Definições de ferramentas, arquivos lidos e turnos antigos são comprimidos antes de chegar ao modelo.**",
          "O desenvolvedor informa arquivos e saídas de ferramentas com cerca de 26% do tamanho e esquemas de ferramentas de 29K para 8K tokens por turno. São números dele."
        ],
        "items": [
          "**Recuperação:** o agente pode chamar read_original para obter o conteúdo exato.",
          "**Agentes:** Claude Code, Cursor, Codex, OpenHands e serviços compatíveis com OpenAI.",
          "**Filtro de ferramentas:** um modelo de embeddings na CPU escolhe as relevantes.",
          "**Teste próprio:** 86,5% de qualidade mantida com taxa de compressão de 25,7% no SWE-bench Lite, sem recuperação."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Instale o pacote Python e inicie o proxy.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalação",
            "Como obter": "`pip install \"paritok[proxy]\"`"
          },
          {
            "Opção": "Início",
            "Como obter": "`paritok up`, proxy na porta 8080"
          },
          {
            "Opção": "Agente",
            "Como obter": "`ANTHROPIC_BASE_URL=http://127.0.0.1:8080`"
          },
          {
            "Opção": "Servidor GPU",
            "Como obter": "vLLM em GPU de 24 GB (opcional)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Repositório](https://github.com/paritok-official/paritok-4b-v1), Apache-2.0"
          },
          {
            "Opção": "Site",
            "Como obter": "[paritok.com](https://paritok.com)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[paritok.com/privacy](https://paritok.com/privacy)"
          }
        ],
        "note": "O PyPI exige Python 3.10 ou superior. O Codex é configurado no arquivo config.toml."
      },
      "price": {
        "id": "price",
        "title": "Preço e licença",
        "content": [
          "**Auto-hospedar é gratuito; o serviço de compressão hospedado é pago.**"
        ],
        "items": [
          "Hospedado: $0.30 por 1 milhão de tokens de arquivo cobrados, em dólares americanos.",
          "Os [termos](https://paritok.com/terms) dão um crédito único de $5 e saldo pré-pago sem assinatura.",
          "O seu provedor de modelo continua cobrando os tokens comprimidos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**Segundo o desenvolvedor, a auto-hospedagem não envia nada ao Paritok e não tem telemetria.**"
        ],
        "items": [
          "O serviço hospedado guarda os trechos enviados e os resultados por 90 dias.",
          "A política de privacidade diz que não há treinamento com o seu conteúdo sem a sua ativação.",
          "Sua chave de API fica no seu ambiente; o proxy repassa os cabeçalhos ao provedor.",
          "Confira as regras da empresa antes de enviar código a um serviço hospedado."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem usa muito agentes de código e quer reduzir tokens de entrada.**",
          "**Equipes que querem comprimir no próprio hardware.**",
          "**Não serve para quem precisa programar totalmente offline desde o início.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Ferramentas relacionadas do diretório.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Função principal"
        ],
        "rows": [
          {
            "App": "[Headroom](/pt/power-local-llm/headroom-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Comprime contexto para agentes de IA"
          },
          {
            "App": "[Bifrost](/pt/power-local-llm/bifrost-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Gateway entre provedores de modelos"
          },
          {
            "App": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Proxy e SDK para vários provedores"
          },
          {
            "App": "Paritok",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Comprime o contexto de agentes de código"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Paritok é gratuito?",
            "a": "A auto-hospedagem é gratuita sob Apache-2.0. O serviço hospedado custa $0.30 por 1 milhão de tokens de arquivo cobrados."
          },
          {
            "q": "Funciona sem GPU?",
            "a": "Segundo o desenvolvedor, a auto-hospedagem não exige GPU; vLLM em placa de 24 GB é opcional."
          },
          {
            "q": "Meu código fica no meu computador?",
            "a": "A compressão sim no modo auto-hospedado, mas o prompt comprimido vai para o seu provedor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Paritok vale um teste se sessões longas consomem o seu orçamento de tokens e você quer comprimir localmente. Trate a economia anunciada como do desenvolvedor e meça no seu trabalho. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Paritok](https://paritok.com), lido em 2 de janeiro de 2027.",
          "[Repositório no GitHub](https://github.com/paritok-official/paritok-4b-v1), lido em 2 de janeiro de 2027.",
          "[Página no PyPI](https://pypi.org/project/paritok/), lido em 2 de janeiro de 2027.",
          "[Política de privacidade do Paritok](https://paritok.com/privacy), lido em 2 de janeiro de 2027.",
          "[Termos do Paritok](https://paritok.com/terms), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Headroom](/pt/power-local-llm/headroom-review)",
          "[Análise do Bifrost](/pt/power-local-llm/bifrost-review)",
          "[Os melhores assistentes de código com IA local](/pt/power-local-llm/best-local-ai-code-assistants)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "originalSource": "https://paritok.com",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "heroImage": "/images/paritok-review-hero-ja.webp",
    "title": "Paritokレビュー：コーディング用の文脈を手元で圧縮",
    "seoTitle": "Paritok：コーディングAIの文脈を手元で圧縮",
    "intro": "Paritokは、コーディングエージェントとモデル提供元の間に置くオープンソースのプロキシで、ツール定義、ファイル内容、古い履歴を圧縮します。最新版は2026年11月17日公開の1.3.16です。本記事は[公式サイト](https://paritok.com)と[リポジトリ](https://github.com/paritok-official/paritok-4b-v1)に基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "ParitokはApache-2.0のプロキシです。独自の4BモデルをOllamaで動かし、コーディングAIに送る文脈を圧縮します。原文は後から呼び出せます。",
    "twitterDescription": "ParitokはApache-2.0のプロキシです。独自の4BモデルをOllamaで動かし、コーディングAIに送る文脈を圧縮します。原文は後から呼び出せます。",
    "audience": "コーディングエージェントを使い、送信トークンを減らしたい開発者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Paritok レビュー",
    "targetKeywords": [
      "paritok",
      "paritok review",
      "paritok ollama",
      "context compression proxy",
      "reduce claude code tokens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paritokは、手元のOllamaで動く独自の4Bモデルで、コーディングエージェントが送る内容を圧縮します。** 開発元によると、原文はいつでも取り出せます。",
    "quickAnswerTop": {
      "ja": {
        "question": "手元のモデルでコーディングAIのトークンを減らせますか。",
        "answer": "セルフホストの標準設定では、Ollamaで4Bの圧縮モデルを動かし、ポート8080でプロキシを起動します。",
        "bullets": [
          "モデルのダウンロードは約2.5GBです。",
          "圧縮はローカルで行い、回答は選んだモデル提供元が返します。",
          "有料のホスト版は課金対象100万ファイルトークンあたり$0.30です。"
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
        "label": "Paritokを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Paritokでできること",
        "anchor": "what-is-paritok"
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
            "text": "ParitokはApache-2.0のコンテキスト圧縮プロキシで、セルフホストと有料ホスト版があります。"
          },
          {
            "type": "plain-terms",
            "text": "コーディング支援AIに送る量を減らし、必要なときは全文を取り出せます。"
          }
        ],
        "items": [
          "開発元はParitok。PyPIの作者はJiayu Shi氏とLuzhuo Chen氏です。",
          "バージョン1.3.16、2026年11月17日公開。",
          "セルフホストは無料、ホスト版は有料です。",
          "GitHubスターは" + starsFor('ja')('paritok') + "です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は開発元の公開ページ（2027年1月2日確認）に基づきます。PromptQuorumはParitokをインストールも実行も検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Paritokを入れる前に",
        "content": "**手元に残るものと外に出るものを確認してください。**",
        "items": [
          "ローカルなのは圧縮だけです。圧縮後のプロンプトはモデル提供元（多くはクラウド）に送られます。",
          "ホスト版ではファイル内容やツール結果がParitokに送られ、プライバシーポリシーによると90日間保存されます。",
          "圧縮モデルはParitok-4Bで、元になるQwen3-4Bには別のライセンスがあります。",
          "開発元によると、バージョン1の対応はPython中心です。"
        ],
        "note": "2027年1月2日確認。PromptQuorumはParitokをインストール・検証していません。"
      },
      "overview": {
        "id": "what-is-paritok",
        "title": "Paritokでできること",
        "content": [
          "**ツール定義、読み込んだファイル、古いやり取りをモデルに届く前に圧縮します。**",
          "開発元は、ファイルやツール出力が約26%になり、ツールスキーマは1回あたり29Kから8Kトークンになるとしています。いずれも開発元の数値です。"
        ],
        "items": [
          "**再取得:** read_originalで原文をそのまま取り戻せます。",
          "**対応:** Claude Code、Cursor、Codex、OpenHands、OpenAI互換の接続先。",
          "**ツール絞り込み:** CPUで動く埋め込みモデルが必要なツールを選びます。",
          "**開発元の試験:** 再取得なしのSWE-bench Liteで、圧縮率25.7%のとき品質86.5%を維持。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Pythonパッケージを入れてプロキシを起動します。**"
        ],
        "columns": [
          "入手先",
          "方法"
        ],
        "rows": [
          {
            "入手先": "インストール",
            "方法": "`pip install \"paritok[proxy]\"`"
          },
          {
            "入手先": "起動",
            "方法": "`paritok up`（ポート8080）"
          },
          {
            "入手先": "接続設定",
            "方法": "`ANTHROPIC_BASE_URL=http://127.0.0.1:8080`"
          },
          {
            "入手先": "GPUサーバー",
            "方法": "24GB GPUでvLLM（任意）"
          },
          {
            "入手先": "ソース",
            "方法": "[リポジトリ](https://github.com/paritok-official/paritok-4b-v1)、Apache-2.0"
          },
          {
            "入手先": "公式サイト",
            "方法": "[paritok.com](https://paritok.com)"
          },
          {
            "入手先": "プライバシーポリシー",
            "方法": "[paritok.com/privacy](https://paritok.com/privacy)"
          }
        ],
        "note": "PyPIはPython 3.10以上を要件としています。Codexはconfig.tomlで設定します。"
      },
      "price": {
        "id": "price",
        "title": "料金とライセンス",
        "content": [
          "**セルフホストは無料、ホスト型の圧縮サービスは有料です。**"
        ],
        "items": [
          "ホスト版は課金対象100万ファイルトークンあたり$0.30で、米ドル建てです。",
          "[利用規約](https://paritok.com/terms)では1回限りの$5分の残高と、サブスクリプションのない前払い方式です。",
          "圧縮後のトークンはモデル提供元が引き続き請求します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**開発元によると、セルフホストではParitokへの送信もテレメトリーもありません。**"
        ],
        "items": [
          "ホスト版は送信した部分と結果を90日間保存します。",
          "プライバシーポリシーでは、本人が有効にしない限り学習に使わないとしています。",
          "APIキーは手元の環境に残り、プロキシがヘッダーを提供元に転送します。",
          "ソースコードを外部サービスに送る前に勤務先の規則を確認してください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**コーディングエージェントを多用し、入力トークンを減らしたい人。**",
          "**自社の機材で圧縮したいチーム。**",
          "**最初から完全オフラインの開発環境が必要な人には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "ほかの選択肢",
        "content": [
          "**一覧にある関連ツールです。**"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "主な用途"
        ],
        "rows": [
          {
            "アプリ": "[Headroom](/ja/power-local-llm/headroom-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "AIエージェント向けの文脈圧縮"
          },
          {
            "アプリ": "[Bifrost](/ja/power-local-llm/bifrost-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "複数の提供元をまとめるゲートウェイ"
          },
          {
            "アプリ": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "多数の提供元向けプロキシとSDK"
          },
          {
            "アプリ": "Paritok",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "コーディングAIの文脈を圧縮"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Paritokは無料ですか。",
            "a": "セルフホストはApache-2.0で無料です。ホスト版は課金対象100万ファイルトークンあたり$0.30です。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "開発元はセルフホストにGPUは不要としています。24GBのカードでvLLMを使うこともできます。"
          },
          {
            "q": "コードは手元に残りますか。",
            "a": "セルフホストの圧縮は手元で行いますが、圧縮後のプロンプトは提供元に送られます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "長いエージェント作業でトークンを使い切る人が、手元で圧縮したい場合に試す価値があります。節約量は開発元の数値と考え、自分の作業で確かめてください。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "参照元",
        "items": [
          "[Paritok公式サイト](https://paritok.com), 2027年1月2日確認.",
          "[GitHubリポジトリ](https://github.com/paritok-official/paritok-4b-v1), 2027年1月2日確認.",
          "[PyPIページ](https://pypi.org/project/paritok/), 2027年1月2日確認.",
          "[Paritokのプライバシーポリシー](https://paritok.com/privacy), 2027年1月2日確認.",
          "[Paritokの利用規約](https://paritok.com/terms), 2027年1月2日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Headroom レビュー](/ja/power-local-llm/headroom-review)",
          "[Bifrost レビュー](/ja/power-local-llm/bifrost-review)",
          "[ローカルAIコードアシスタントのおすすめ](/ja/power-local-llm/best-local-ai-code-assistants)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "originalSource": "https://paritok.com",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "heroImage": "/images/paritok-review-hero-zh.webp",
    "title": "Paritok 评测：在本机压缩编程智能体的上下文",
    "seoTitle": "Paritok：在本机压缩编程智能体的上下文内容",
    "intro": "Paritok 是开源代理，位于编程智能体与模型服务商之间，压缩工具定义、文件内容和较早的对话历史。当前版本 1.3.16，发布于2026年11月17日。本文依据[项目网站](https://paritok.com)和[代码仓库](https://github.com/paritok-official/paritok-4b-v1)；PromptQuorum 未安装或运行它。",
    "metaDescription": "Paritok 是 Apache-2.0 代理，用自家 4B 模型通过 Ollama 压缩编程智能体发送的上下文，原文可以随时取回。阅读本文了解安装与费用。",
    "twitterDescription": "Paritok 是 Apache-2.0 代理，用自家 4B 模型通过 Ollama 压缩编程智能体发送的上下文，原文可以随时取回。阅读本文了解安装与费用。",
    "audience": "使用编程智能体、希望减少发送给模型服务商 token 的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Paritok 评测介绍",
    "targetKeywords": [
      "paritok",
      "paritok review",
      "paritok ollama",
      "context compression proxy",
      "reduce claude code tokens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paritok 用自家 4B 模型压缩编程智能体发出的内容，该模型通过 Ollama 在本机运行。** 开发者称智能体可以随时取回任何原文。",
    "quickAnswerTop": {
      "zh": {
        "question": "能用自己电脑上的模型降低编程智能体的 token 消耗吗？",
        "answer": "Paritok 默认的自托管方式用 Ollama 运行 4B 压缩模型，并在 8080 端口启动代理。",
        "bullets": [
          "模型下载约 2.5 GB。",
          "压缩在本地完成，回答来自你选定的模型服务商。",
          "另有托管服务，每百万计费文件 token 收 $0.30。"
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
        "label": "安装 Paritok 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Paritok 能做什么",
        "anchor": "what-is-paritok"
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
            "text": "Paritok 是 Apache-2.0 的上下文压缩代理，可自托管，也有付费托管版。"
          },
          {
            "type": "plain-terms",
            "text": "它缩小编程助手发给模型的内容，需要时仍能取回全文。"
          }
        ],
        "items": [
          "开发方：Paritok；PyPI 列出的作者为 Jiayu Shi 和 Luzhuo Chen。",
          "版本 1.3.16，发布于2026年11月17日。",
          "自托管免费，托管压缩收费。",
          "GitHub 星标 " + starsFor('zh')('paritok') + "。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据开发者的公开页面撰写（2027年1月2日查阅）。PromptQuorum 未安装、运行或测试 Paritok。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Paritok 之前",
        "content": "**先弄清哪些留在本机、哪些会发出去。**",
        "items": [
          "只有压缩在本地完成：压缩后的提示会发给模型服务商，通常是云服务。",
          "使用托管版时，文件内容和工具结果会发给 Paritok，据其隐私政策保存 90 天。",
          "压缩模型是 Paritok-4B，其基础模型 Qwen3-4B 另有许可。",
          "开发者称第 1 版的语言覆盖以 Python 为主。"
        ],
        "note": "2027年1月2日查阅；PromptQuorum 未安装或测试 Paritok。"
      },
      "overview": {
        "id": "what-is-paritok",
        "title": "Paritok 能做什么",
        "content": [
          "**工具定义、读取的文件和较早的轮次在到达模型前被压缩。**",
          "开发者称文件和工具输出约为原大小的 26%，工具定义每轮从 29K 降到 8K token。以上为其自报数据。"
        ],
        "items": [
          "**取回：** 智能体可调用 read_original 拿回原文。",
          "**支持：** Claude Code、Cursor、Codex、OpenHands 和 OpenAI 兼容上游。",
          "**工具筛选：** 在 CPU 上运行的嵌入模型挑选相关工具。",
          "**开发者测试：** 关闭取回时，SWE-bench Lite 上压缩率 25.7%、保留 86.5% 质量。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**安装 Python 包后启动代理。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "安装",
            "获取途径": "`pip install \"paritok[proxy]\"`"
          },
          {
            "方式": "启动",
            "获取途径": "`paritok up`，端口 8080"
          },
          {
            "方式": "指向代理",
            "获取途径": "`ANTHROPIC_BASE_URL=http://127.0.0.1:8080`"
          },
          {
            "方式": "GPU 服务器",
            "获取途径": "24 GB 显卡上用 vLLM（可选）"
          },
          {
            "方式": "源码",
            "获取途径": "[代码仓库](https://github.com/paritok-official/paritok-4b-v1)，Apache-2.0"
          },
          {
            "方式": "官方网站",
            "获取途径": "[paritok.com](https://paritok.com)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[paritok.com/privacy](https://paritok.com/privacy)"
          }
        ],
        "note": "PyPI 要求 Python 3.10 及以上。Codex 需在其 config.toml 中配置。"
      },
      "price": {
        "id": "price",
        "title": "价格与许可",
        "content": [
          "**自托管免费；托管压缩服务收费。**"
        ],
        "items": [
          "托管版：每百万计费文件 token $0.30，以美元计费。",
          "[服务条款](https://paritok.com/terms)提供一次性 $5 额度，预付费、无订阅。",
          "压缩后的 token 仍由你的模型服务商计费。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网",
        "content": [
          "**开发者称自托管不向 Paritok 发送任何内容，也没有遥测。**"
        ],
        "items": [
          "托管服务将提交的片段和结果保存 90 天。",
          "隐私政策称除非你主动开启，否则不用你的内容训练。",
          "你的 API 密钥留在本地环境，代理把请求头转发给服务商。",
          "向任何托管服务发送源代码前，请确认单位规定。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**大量使用编程智能体、想减少输入 token 的人。**",
          "**希望在自有硬件上压缩的团队。**",
          "**不适合需要开箱即完全离线编程的人。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类替代",
        "content": [
          "**目录中的相关工具。**"
        ],
        "columns": [
          "应用",
          "平台",
          "主要用途"
        ],
        "rows": [
          {
            "应用": "[Headroom](/zh/power-local-llm/headroom-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "为 AI 智能体压缩上下文"
          },
          {
            "应用": "[Bifrost](/zh/power-local-llm/bifrost-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "跨模型服务商的网关"
          },
          {
            "应用": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "支持多家服务商的代理和 SDK"
          },
          {
            "应用": "Paritok",
            "平台": "Windows, macOS, Linux",
            "主要用途": "压缩编程智能体的上下文"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Paritok 免费吗？",
            "a": "自托管在 Apache-2.0 下免费。托管服务每百万计费文件 token 收 $0.30。"
          },
          {
            "q": "没有 GPU 能用吗？",
            "a": "开发者称自托管不需要 GPU；也可在 24 GB 显卡上用 vLLM。"
          },
          {
            "q": "代码会留在本机吗？",
            "a": "自托管时压缩在本机进行，但压缩后的提示会发给模型服务商。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果长时间的智能体会话耗尽你的 token 预算，又想在本机压缩，Paritok 值得一试。节省数字来自开发者，请用自己的任务核实。PromptQuorum 未做测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Paritok 网站](https://paritok.com), 2027年1月2日查阅.",
          "[GitHub 仓库](https://github.com/paritok-official/paritok-4b-v1), 2027年1月2日查阅.",
          "[PyPI 页面](https://pypi.org/project/paritok/), 2027年1月2日查阅.",
          "[Paritok 隐私政策](https://paritok.com/privacy), 2027年1月2日查阅.",
          "[Paritok 服务条款](https://paritok.com/terms), 2027年1月2日查阅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Headroom 评测介绍](/zh/power-local-llm/headroom-review)",
          "[Bifrost 评测介绍](/zh/power-local-llm/bifrost-review)",
          "[最佳本地 AI 编程助手](/zh/power-local-llm/best-local-ai-code-assistants)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "originalSource": "https://paritok.com",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "heroImage": "/images/paritok-review-hero-ar.webp",
    "title": "مراجعة Paritok: سياق أصغر لوكلاء البرمجة محلياً",
    "seoTitle": "Paritok: قلّص سياق وكلاء البرمجة محلياً على جهازك",
    "intro": "Paritok وسيط مفتوح المصدر يقع بين وكيل البرمجة ومزوّد النموذج، ويضغط تعريفات الأدوات ومحتوى الملفات والسجل القديم. الإصدار الحالي 1.3.16 بتاريخ 17 نوفمبر 2026. تستند هذه المراجعة إلى [موقع المشروع](https://paritok.com) و[المستودع](https://github.com/paritok-official/paritok-4b-v1)؛ لم يثبّته PromptQuorum ولم يشغّله.",
    "metaDescription": "Paritok وسيط برخصة Apache-2.0 يضغط سياق وكلاء البرمجة بنموذج 4B خاص به عبر Ollama، ويمكن استرجاع النصوص الأصلية.",
    "twitterDescription": "Paritok وسيط برخصة Apache-2.0 يضغط سياق وكلاء البرمجة بنموذج 4B خاص به عبر Ollama، ويمكن استرجاع النصوص الأصلية.",
    "audience": "المطوّرون الذين يستخدمون وكلاء البرمجة ويريدون إرسال رموز أقل إلى المزوّد.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Paritok",
    "targetKeywords": [
      "paritok",
      "paritok review",
      "paritok ollama",
      "context compression proxy",
      "reduce claude code tokens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يضغط Paritok ما يرسله وكيل البرمجة بنموذج 4B خاص به يعمل على جهازك عبر Ollama.** ويقول المطوّر إن الوكيل يستطيع استرجاع أي نص أصلي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن خفض رموز وكيل البرمجة بنموذج على حاسوبك؟",
        "answer": "في وضع الاستضافة الذاتية يشغّل Paritok افتراضياً نموذج ضغط 4B عبر Ollama ويبدأ وسيطاً على المنفذ 8080.",
        "bullets": [
          "حجم تنزيل النموذج نحو 2.5 غيغابايت.",
          "يجري الضغط محليًا، ويجيب على الطلب مزوّد النموذج الذي تختاره.",
          "توجد خدمة مستضافة بسعر $0.30 لكل مليون رمز ملفات محتسب."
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
        "label": "قبل تثبيت Paritok",
        "anchor": "before-you-install"
      },
      {
        "label": "ماذا يفعل Paritok",
        "anchor": "what-is-paritok"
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
            "text": "Paritok وسيط لضغط السياق لوكلاء البرمجة برخصة Apache-2.0، يُستضاف ذاتياً أو كخدمة مدفوعة."
          },
          {
            "type": "plain-terms",
            "text": "يقلّص ما يرسله مساعد البرمجة إلى النموذج ويبقي النص الكامل متاحاً عند الطلب."
          }
        ],
        "items": [
          "المطوّر: Paritok، ويذكر PyPI المؤلفَين Jiayu Shi وLuzhuo Chen.",
          "الإصدار 1.3.16 بتاريخ 17 نوفمبر 2026.",
          "الاستضافة الذاتية مجانية، والضغط المستضاف مدفوع.",
          "نجوم GitHub: " + starsFor('ar')('paritok') + "."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المطوّر التي قُرئت في 2 يناير 2027. لم يثبّت PromptQuorum تطبيق Paritok ولم يشغّله ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Paritok",
        "content": "**اعرف ما يبقى على جهازك وما يغادره.**",
        "items": [
          "الضغط وحده محلي: تُرسل الطلبات المضغوطة إلى مزوّد النموذج، وهو غالباً خدمة سحابية.",
          "في الخدمة المستضافة تُرسل محتويات الملفات ونتائج الأدوات إلى Paritok وتُحفظ 90 يوماً وفق سياسة الخصوصية.",
          "نموذج الضغط هو Paritok-4B، ولأساسه Qwen3-4B رخصته الخاصة.",
          "يقول المطوّر إن الإصدار الأول يركّز في تغطيته على Python."
        ],
        "note": "قُرئ في 2 يناير 2027؛ لم يثبّت PromptQuorum تطبيق Paritok ولم يختبره."
      },
      "overview": {
        "id": "what-is-paritok",
        "title": "ماذا يفعل Paritok",
        "content": [
          "**تُضغط تعريفات الأدوات والملفات المقروءة والأدوار القديمة قبل وصولها إلى النموذج.**",
          "يذكر المطوّر أن الملفات ومخرجات الأدوات تصبح نحو 26% من حجمها، وأن مخططات الأدوات تنخفض من 29K إلى 8K رمز في كل دور. وهذه أرقامه."
        ],
        "items": [
          "**الاسترجاع:** يستدعي الوكيل read_original للحصول على المحتوى حرفياً.",
          "**الوكلاء:** Claude Code وCursor وCodex وOpenHands وأي خادم متوافق مع OpenAI.",
          "**ترشيح الأدوات:** نموذج تضمين على المعالج يختار الأدوات المناسبة.",
          "**اختبار المطوّر:** حفظ 86.5% من الجودة عند معدل ضغط 25.7% على SWE-bench Lite دون استرجاع."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**ثبّت حزمة Python ثم شغّل الوسيط.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "التثبيت",
            "طريقة الحصول عليه": "`pip install \"paritok[proxy]\"`"
          },
          {
            "الخيار": "التشغيل",
            "طريقة الحصول عليه": "`paritok up`، المنفذ 8080"
          },
          {
            "الخيار": "توجيه الوكيل",
            "طريقة الحصول عليه": "`ANTHROPIC_BASE_URL=http://127.0.0.1:8080`"
          },
          {
            "الخيار": "خادم GPU",
            "طريقة الحصول عليه": "vLLM على بطاقة 24 غيغابايت (اختياري)"
          },
          {
            "الخيار": "المصدر",
            "طريقة الحصول عليه": "[المستودع](https://github.com/paritok-official/paritok-4b-v1)، Apache-2.0"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[paritok.com](https://paritok.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[paritok.com/privacy](https://paritok.com/privacy)"
          }
        ],
        "note": "يشترط PyPI إصدار Python 3.10 أو أحدث. ويُضبط Codex عبر ملف config.toml."
      },
      "price": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": [
          "**الاستضافة الذاتية مجانية، وخدمة الضغط المستضافة مدفوعة.**"
        ],
        "items": [
          "المستضافة: $0.30 لكل مليون رمز ملفات محتسب، بالدولار الأمريكي.",
          "تمنح [الشروط](https://paritok.com/terms) رصيداً قدره $5 مرة واحدة ورصيداً مسبق الدفع دون اشتراك.",
          "يظل مزوّد النموذج يحاسبك على الرموز المضغوطة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والاتصال بالشبكة",
        "content": [
          "**يقول المطوّر إن الاستضافة الذاتية لا ترسل شيئاً إلى Paritok ولا تتضمن قياساً عن بُعد.**"
        ],
        "items": [
          "تحفظ الخدمة المستضافة المقاطع المرسلة ونتائجها 90 يوماً.",
          "تنص سياسة الخصوصية على أن التدريب على محتواك متوقف ما لم تفعّله.",
          "يبقى مفتاح API في بيئتك ويمرّر الوسيط ترويساتك إلى المزوّد.",
          "راجع قواعد جهة عملك قبل إرسال الشيفرة إلى أي خدمة مستضافة."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**كثيفو استخدام وكلاء البرمجة الراغبون بخفض رموز الإدخال.**",
          "**الفرق التي تريد الضغط على عتادها.**",
          "**لا يناسب من يحتاج بيئة برمجة دون اتصال تماماً منذ البداية.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "content": [
          "**أدوات ذات صلة في الدليل.**"
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "المهمة الرئيسية"
        ],
        "rows": [
          {
            "التطبيق": "[Headroom](/ar/power-local-llm/headroom-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "ضغط السياق لوكلاء الذكاء الاصطناعي"
          },
          {
            "التطبيق": "[Bifrost](/ar/power-local-llm/bifrost-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "بوابة بين مزوّدي النماذج"
          },
          {
            "التطبيق": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "وسيط ومكتبة لمزوّدين كثيرين"
          },
          {
            "التطبيق": "Paritok",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "ضغط سياق وكلاء البرمجة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Paritok مجاني؟",
            "a": "الاستضافة الذاتية مجانية برخصة Apache-2.0، والخدمة المستضافة بسعر $0.30 لكل مليون رمز ملفات محتسب."
          },
          {
            "q": "هل يعمل دون بطاقة رسوميات؟",
            "a": "يقول المطوّر إن الاستضافة الذاتية لا تتطلب GPU، ويمكن استخدام vLLM على بطاقة 24 غيغابايت."
          },
          {
            "q": "هل تبقى شيفرتي على جهازي؟",
            "a": "الضغط محلي في الاستضافة الذاتية، لكن الطلب المضغوط يُرسل إلى المزوّد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Paritok التجربة إن كانت جلسات الوكيل الطويلة تستنزف رموزك وتريد الضغط محلياً. اعتبر نسب التوفير أرقام المطوّر وقِسها على عملك. لم يختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Paritok](https://paritok.com), قُرئ في 2 يناير 2027.",
          "[مستودع GitHub](https://github.com/paritok-official/paritok-4b-v1), قُرئ في 2 يناير 2027.",
          "[صفحة PyPI](https://pypi.org/project/paritok/), قُرئ في 2 يناير 2027.",
          "[سياسة خصوصية Paritok](https://paritok.com/privacy), قُرئ في 2 يناير 2027.",
          "[شروط Paritok](https://paritok.com/terms), قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة Headroom](/ar/power-local-llm/headroom-review)",
          "[مراجعة Bifrost](/ar/power-local-llm/bifrost-review)",
          "[أفضل مساعدي البرمجة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/best-local-ai-code-assistants)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "originalSource": "https://paritok.com",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Coding Assistants",
    "heroImage": "/images/paritok-review-hero-ko.webp",
    "title": "Paritok 리뷰: 코딩 에이전트 컨텍스트 로컬 압축",
    "seoTitle": "Paritok 리뷰: 코딩 에이전트의 컨텍스트 압축",
    "intro": "Paritok은 코딩 에이전트와 모델 제공사 사이에서 도구 정의, 파일 내용, 오래된 기록을 압축하는 오픈소스 프록시입니다. 최신 버전은 2026년 11월 17일에 나온 1.3.16입니다. 이 글은 [프로젝트 사이트](https://paritok.com)와 [저장소](https://github.com/paritok-official/paritok-4b-v1)를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.",
    "metaDescription": "Paritok은 Apache-2.0 프록시로, 자체 4B 모델을 Ollama에서 실행해 코딩 에이전트의 컨텍스트를 압축합니다. 원문은 다시 불러올 수 있습니다.",
    "twitterDescription": "Paritok은 Apache-2.0 프록시로, 자체 4B 모델을 Ollama에서 실행해 코딩 에이전트의 컨텍스트를 압축합니다. 원문은 다시 불러올 수 있습니다.",
    "audience": "코딩 에이전트를 쓰면서 전송 토큰을 줄이려는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Paritok 리뷰",
    "targetKeywords": [
      "paritok",
      "paritok review",
      "paritok ollama",
      "context compression proxy",
      "reduce claude code tokens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Paritok은 내 컴퓨터의 Ollama에서 돌아가는 자체 4B 모델로 코딩 에이전트가 보내는 내용을 압축합니다.** 개발사에 따르면 원문은 언제든 다시 가져올 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "내 컴퓨터의 모델로 코딩 에이전트의 토큰을 줄일 수 있나요?",
        "answer": "자체 호스팅 기본 설정은 Ollama로 4B 압축 모델을 실행하고 8080 포트에 프록시를 엽니다.",
        "bullets": [
          "모델 다운로드는 약 2.5GB입니다.",
          "압축은 로컬에서, 응답은 선택한 모델 제공사가 합니다.",
          "유료 호스팅은 과금 파일 토큰 100만 개당 $0.30입니다."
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
        "label": "Paritok 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Paritok의 기능",
        "anchor": "what-is-paritok"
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
            "text": "Paritok은 Apache-2.0 컨텍스트 압축 프록시로, 자체 호스팅과 유료 호스팅을 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "코딩 도우미가 모델에 보내는 양을 줄이고, 필요하면 전체 내용을 다시 가져옵니다."
          }
        ],
        "items": [
          "개발사: Paritok, PyPI의 저자는 Jiayu Shi와 Luzhuo Chen.",
          "버전 1.3.16, 2026년 11월 17일 출시.",
          "자체 호스팅은 무료, 호스팅 압축은 유료.",
          "GitHub 스타 " + starsFor('ko')('paritok') + "개."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2027년 1월 2일에 확인한 개발사 공개 페이지를 바탕으로 합니다. PromptQuorum은 Paritok을(를) 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Paritok 설치 전 확인 사항",
        "content": "**로컬에 남는 것과 밖으로 나가는 것을 확인하세요.**",
        "items": [
          "압축만 로컬입니다. 압축된 프롬프트는 대개 클라우드인 모델 제공사로 전송됩니다.",
          "호스팅을 쓰면 파일 내용과 도구 결과가 Paritok로 전송되며, 개인정보 처리방침에 따르면 90일 보관됩니다.",
          "압축 모델은 Paritok-4B이며 기반인 Qwen3-4B에는 별도 라이선스가 있습니다.",
          "개발사에 따르면 1버전의 언어 지원은 Python 중심입니다."
        ],
        "note": "2027년 1월 2일 확인. PromptQuorum은 Paritok을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-paritok",
        "title": "Paritok의 기능",
        "content": [
          "**도구 정의, 읽은 파일, 오래된 대화가 모델에 닿기 전에 압축됩니다.**",
          "개발사는 파일과 도구 출력이 원래의 약 26%가 되고 도구 스키마가 턴당 29K에서 8K 토큰으로 줄어든다고 밝힙니다. 개발사 수치입니다."
        ],
        "items": [
          "**원문 복원:** read_original로 정확한 내용을 다시 가져옵니다.",
          "**지원:** Claude Code, Cursor, Codex, OpenHands, OpenAI 호환 업스트림.",
          "**도구 선별:** CPU에서 도는 임베딩 모델이 관련 도구를 고릅니다.",
          "**개발사 테스트:** 복원을 끈 SWE-bench Lite에서 압축률 25.7%에 품질 86.5% 유지."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Python 패키지를 설치하고 프록시를 시작합니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "설치",
            "받는 곳": "`pip install \"paritok[proxy]\"`"
          },
          {
            "방법": "시작",
            "받는 곳": "`paritok up`, 8080 포트"
          },
          {
            "방법": "에이전트 설정",
            "받는 곳": "`ANTHROPIC_BASE_URL=http://127.0.0.1:8080`"
          },
          {
            "방법": "GPU 서버",
            "받는 곳": "24GB GPU에서 vLLM(선택)"
          },
          {
            "방법": "소스",
            "받는 곳": "[저장소](https://github.com/paritok-official/paritok-4b-v1), Apache-2.0"
          },
          {
            "방법": "공식 웹사이트",
            "받는 곳": "[paritok.com](https://paritok.com)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[paritok.com/privacy](https://paritok.com/privacy)"
          }
        ],
        "note": "PyPI는 Python 3.10 이상을 요구합니다. Codex는 config.toml에서 설정합니다."
      },
      "price": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": [
          "**자체 호스팅은 무료이고 호스팅 압축 서비스는 유료입니다.**"
        ],
        "items": [
          "호스팅: 과금 파일 토큰 100만 개당 $0.30, 미국 달러 청구.",
          "[이용약관](https://paritok.com/terms)에 따르면 1회 $5 크레딧과 구독 없는 선불 방식입니다.",
          "압축된 토큰은 모델 제공사가 계속 청구합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**개발사에 따르면 자체 호스팅은 Paritok에 아무것도 보내지 않고 텔레메트리도 없습니다.**"
        ],
        "items": [
          "호스팅 서비스는 보낸 조각과 결과를 90일 보관합니다.",
          "개인정보 처리방침에 따르면 직접 켜지 않으면 학습에 쓰지 않습니다.",
          "API 키는 내 환경에 남고 프록시가 헤더를 제공사로 전달합니다.",
          "호스팅 서비스에 소스 코드를 보내기 전에 회사 규정을 확인하세요."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**코딩 에이전트를 많이 써서 입력 토큰을 줄이려는 사용자.**",
          "**자체 장비에서 압축하려는 팀.**",
          "**처음부터 완전 오프라인 개발 환경이 필요한 사용자에게는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안 비교",
        "content": [
          "**디렉터리의 관련 도구입니다.**"
        ],
        "columns": [
          "앱",
          "플랫폼",
          "주요 용도"
        ],
        "rows": [
          {
            "앱": "[Headroom](/ko/power-local-llm/headroom-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "AI 에이전트용 컨텍스트 압축"
          },
          {
            "앱": "[Bifrost](/ko/power-local-llm/bifrost-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "여러 모델 제공사 게이트웨이"
          },
          {
            "앱": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "다수 제공사용 프록시와 SDK"
          },
          {
            "앱": "Paritok",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "코딩 에이전트 컨텍스트 압축"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Paritok은 무료인가요?",
            "a": "자체 호스팅은 Apache-2.0으로 무료이며, 호스팅 서비스는 과금 파일 토큰 100만 개당 $0.30입니다."
          },
          {
            "q": "GPU 없이도 되나요?",
            "a": "개발사는 자체 호스팅에 GPU가 필요 없다고 합니다. 24GB 카드에서 vLLM을 쓸 수도 있습니다."
          },
          {
            "q": "내 코드는 컴퓨터에 남나요?",
            "a": "자체 호스팅의 압축은 로컬이지만 압축된 프롬프트는 제공사로 전송됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "긴 에이전트 작업으로 토큰이 빠르게 줄고 로컬에서 압축하고 싶다면 Paritok을 시도할 만합니다. 절감 수치는 개발사의 것이니 직접 확인하세요. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Paritok 사이트](https://paritok.com), 2027년 1월 2일 확인.",
          "[GitHub 저장소](https://github.com/paritok-official/paritok-4b-v1), 2027년 1월 2일 확인.",
          "[PyPI 페이지](https://pypi.org/project/paritok/), 2027년 1월 2일 확인.",
          "[Paritok 개인정보 처리방침](https://paritok.com/privacy), 2027년 1월 2일 확인.",
          "[Paritok 이용약관](https://paritok.com/terms), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Headroom 리뷰](/ko/power-local-llm/headroom-review)",
          "[Bifrost 리뷰](/ko/power-local-llm/bifrost-review)",
          "[최고의 로컬 AI 코드 어시스턴트](/ko/power-local-llm/best-local-ai-code-assistants)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
