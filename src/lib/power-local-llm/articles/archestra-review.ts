// Archestra review: self-hosted AI platform with chat, LLM gateway, MCP registry and agents (archestra-ai/archestra)
// Slug: archestra-review. Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/archestra.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://archestra.ai",
    "nugget": {
      "angle": "chat, model gateway, MCP servers and agents on one self-hosted platform",
      "fact": "Archestra combines a chat interface, an LLM gateway, an MCP registry and gateway, and agents with shared access rules in one self-hosted platform.",
      "sourceUrl": "https://github.com/archestra-ai/archestra",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/archestra-review-hero-en.webp",
    "title": "Archestra Review: One Self-Hosted Platform for Chat, MCP and Agents",
    "seoTitle": "Archestra Review: Self-Hosted Chat, Gateway and MCP",
    "intro": "Archestra is a self-hosted AI platform for teams: a chat interface, a gateway to many model providers, a registry and gateway for MCP servers, and agents, under shared access rules. The latest stable platform release is [1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), dated 1 January 2027, and the repository had commits on 2 January. This review rests on the [repository](https://github.com/archestra-ai/archestra) and [documentation](https://archestra.ai/docs/get-started/quickstart), read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "Archestra review: self-hosted platform with chat, LLM gateway, MCP registry and agents, Ollama and vLLM support, AGPL-3.0, free for up to 30 users.",
    "twitterDescription": "Archestra: self-hosted chat, LLM gateway, MCP registry and agents in one platform. AGPL-3.0.",
    "audience": "Teams that want to run AI chat and tools on their own servers with shared rules.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Archestra review",
    "targetKeywords": [
      "Archestra review",
      "Archestra AI",
      "self-hosted MCP gateway",
      "LLM gateway",
      "MCP registry",
      "Archestra Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Kubernetes",
      "Linux"
    ],
    "leadAnswerBlock": "**Archestra puts team chat, a model gateway, MCP servers and agents on one platform that you host yourself.** **It can talk to local model servers such as Ollama or vLLM, as well as cloud providers.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Archestra use local models?",
        "answer": "Yes. The documentation covers Ollama without an API key and OpenAI-compatible servers such as vLLM, llama.cpp, LM Studio and SGLang.",
        "bullets": [
          "Web chat, LLM proxy and MCP gateway in one install.",
          "Single sign-on, roles, guardrails and cost limits.",
          "AGPL-3.0, with some enterprise files under a separate licence.",
          "The maker says it is free for up to 30 users."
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
        "label": "Before You Install Archestra",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Archestra?",
        "anchor": "what-is-archestra"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "Archestra is a self-hosted platform that connects people, models and MCP tools with shared controls."
          },
          {
            "type": "plain-terms",
            "text": "Your team gets one place to chat with AI and use connected tools, on a server you run."
          }
        ],
        "items": [
          "Maintenance: release 1.5.13 is dated 1 January 2027, so no stale-project warning applies.",
          "Knowledge: connectors feed retrieval so answers can use your documents.",
          "Quick start is one Docker command; pin a version for real use.",
          "Agents: they can start on triggers as well as from chat."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository and documentation, read on 2 January 2027. Nothing was installed or tested here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Archestra",
        "content": "**Pin a version, keep the port local until you have set it up, and check the licence terms for your team size.**",
        "items": [
          "The quickstart mounts the Docker socket, which gives the container far-reaching control of the host.",
          "The README says the `latest` tag usually runs a release candidate.",
          "Analytics are on by default in released images; set `ARCHESTRA_ANALYTICS=disabled` to turn them off.",
          "Some files are under the Archestra Enterprise licence rather than AGPL-3.0.",
          "With cloud providers, your prompts go to those services."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-archestra",
        "title": "What Is Archestra?",
        "content": [
          "**Archestra manages models, tools and agents centrally, so access and spending can be controlled in one place.** The maker states it is self-hosted only.",
          "The company is Archestra Inc.; its site says the team builds in London, Montreal, Warsaw and Yerevan."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**The documented trial route is one Docker command that opens the web app on port 3000.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Quick start (Docker)",
            "Details": "Command in the code box"
          },
          {
            "Item": "Latest stable release",
            "Details": "[platform-v1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)"
          },
          {
            "Item": "Production setup",
            "Details": "[Quickstart guide](https://archestra.ai/docs/get-started/quickstart)"
          },
          {
            "Item": "Website",
            "Details": "[archestra.ai](https://archestra.ai)"
          },
          {
            "Item": "Source code",
            "Details": "[archestra-ai/archestra](https://github.com/archestra-ai/archestra), AGPL-3.0"
          }
        ],
        "note": "The command publishes port 3000 on your own machine only. A separate desktop companion links a computer to a deployment; it is not a standalone app.",
        "codeBlock": "docker run -p 127.0.0.1:3000:3000 -e ARCHESTRA_QUICKSTART=true -v /var/run/docker.sock:/var/run/docker.sock -v archestra-postgres-data:/var/lib/postgresql/data -v archestra-app-data:/app/data archestra/platform:latest"
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the project documentation; none has been tested here.**",
        "items": [
          "**Chat:** web chat with models and connected tools.",
          "**LLM gateway:** one proxy for many providers with cost limits.",
          "**MCP:** a registry, gateway and orchestrator for MCP servers.",
          "**Agents:** can start on triggers.",
          "**Controls:** single sign-on, roles and guardrails."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**You run the platform, so stored data stays on your infrastructure; model requests go to whichever provider you connect.** With a local model server they can stay inside your network.",
          "Released images send usage analytics by default, and the code includes error reporting."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is drawn from the project’s documentation. PromptQuorum has not inspected network traffic."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Onyx](/power-local-llm/onyx-review)",
            "Platforms": "Self-hosted, web",
            "Price / license": "Free + paid plans / MIT + Enterprise",
            "Key difference": "Team chat with document search and connectors"
          },
          {
            "App": "[LiteLLM](/power-local-llm/litellm-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Free + paid plans / MIT",
            "Key difference": "LLM proxy focused on provider routing"
          },
          {
            "App": "[Bifrost](/power-local-llm/bifrost-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Free + paid plans / Apache-2.0",
            "Key difference": "Fast LLM gateway with failover"
          }
        ],
        "note": "Choose Archestra if you want chat, MCP and agents together; a pure router is leaner. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is it free?",
            "a": "The maker says it is free for up to 30 users; larger teams need an enterprise licence."
          },
          {
            "q": "Does it have a hosted version?",
            "a": "No, the maker states it is self-hosted only."
          },
          {
            "q": "What does it need?",
            "a": "The quickstart needs Docker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Archestra suits teams that want one governed place for AI chat and MCP tools on their own servers. For a single person wanting simple routing, a lighter gateway is enough."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/archestra-ai/archestra), read 2 January 2027.",
          "[Release 1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), read 2 January 2027.",
          "[Official site](https://archestra.ai), read 2 January 2027.",
          "[Documentation (quickstart)](https://archestra.ai/docs/get-started/quickstart), read 2 January 2027.",
          "[Official site (pricing)](https://archestra.ai/docs/get-started/pricing), read 2 January 2027.",
          "[Repository and README (LICENSE.md)](https://github.com/archestra-ai/archestra/blob/main/LICENSE.md), read 2 January 2027.",
          "[Privacy policy](https://archestra.ai/privacy), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Onyx Review](/power-local-llm/onyx-review): team chat and search.",
          "[LiteLLM Review](/power-local-llm/litellm-review): proxy for many model APIs.",
          "[Bifrost Review](/power-local-llm/bifrost-review): LLM gateway.",
          "[Local LLM Routers and Gateways Compared](/power-local-llm/local-llm-routers-gateways-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Archestra Review: One Self-Hosted Platform for Chat, MCP and Agents",
      "description": "Archestra review: self-hosted platform with chat, LLM gateway, MCP registry and agents, Ollama and vLLM support, AGPL-3.0, free for up to 30 users.",
      "url": "https://www.promptquorum.com/power-local-llm/archestra-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Teams that want to run AI chat and tools on their own servers with shared rules."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Archestra"
        },
        {
          "@type": "Thing",
          "name": "MCP gateway"
        },
        {
          "@type": "Thing",
          "name": "LLM gateway"
        },
        {
          "@type": "Thing",
          "name": "Self-hosting"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/archestra-review"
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
          "name": "Archestra Review",
          "item": "https://www.promptquorum.com/power-local-llm/archestra-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://archestra.ai",
    "nugget": {
      "angle": "chat, model gateway, MCP servers and agents on one self-hosted platform",
      "fact": "Archestra combines a chat interface, an LLM gateway, an MCP registry and gateway, and agents with shared access rules in one self-hosted platform.",
      "sourceUrl": "https://github.com/archestra-ai/archestra",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/archestra-review-hero-de.webp",
    "title": "Archestra im Test: Eine Plattform für Chat, MCP und Agenten",
    "seoTitle": "Archestra Test: Eigener KI-Chat, Gateway und MCP",
    "intro": "Archestra ist eine selbst gehostete KI-Plattform für Teams: Chat-Oberfläche, Gateway zu vielen Modellanbietern, Verzeichnis und Gateway für MCP-Server sowie Agenten, alles mit gemeinsamen Zugriffsregeln. Die neueste stabile Plattformversion ist [1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13) vom 1. Januar 2027; im Repository gab es noch am 2. Januar Commits. Grundlage sind [Repository](https://github.com/archestra-ai/archestra) und [Dokumentation](https://archestra.ai/docs/get-started/quickstart), gelesen am 2. Januar 2027; PromptQuorum hat die Plattform weder installiert noch getestet.",
    "metaDescription": "Archestra im Überblick: selbst gehostete Plattform mit Chat, LLM-Gateway, MCP-Verzeichnis und Agenten, Ollama und vLLM, AGPL-3.0, bis 30 Nutzer gratis.",
    "twitterDescription": "Archestra: selbst gehosteter Chat, LLM-Gateway, MCP-Verzeichnis und Agenten in einer Plattform. AGPL-3.0.",
    "audience": "Teams, die KI-Chat und Werkzeuge mit gemeinsamen Regeln auf eigenen Servern betreiben wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Archestra Test",
    "targetKeywords": [
      "Archestra Test",
      "Archestra AI",
      "selbst gehostetes MCP Gateway",
      "LLM Gateway",
      "MCP Registry",
      "Archestra Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Kubernetes",
      "Linux"
    ],
    "leadAnswerBlock": "**Archestra bündelt Team-Chat, Modell-Gateway, MCP-Server und Agenten auf einer Plattform, die Sie selbst betreiben.** **Neben Cloud-Anbietern lassen sich lokale Modellserver wie Ollama oder vLLM anbinden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Archestra lokale Modelle nutzen?",
        "answer": "Ja. Die Dokumentation beschreibt Ollama ohne API-Schlüssel sowie OpenAI-kompatible Server wie vLLM, llama.cpp, LM Studio und SGLang.",
        "bullets": [
          "Web-Chat, LLM-Proxy und MCP-Gateway in einer Installation.",
          "Single Sign-on, Rollen, Leitplanken und Kostenlimits.",
          "AGPL-3.0, einzelne Enterprise-Dateien unter eigener Lizenz.",
          "Laut Anbieter bis 30 Nutzer kostenlos."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Archestra",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Archestra?",
        "anchor": "what-is-archestra"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
            "text": "Archestra ist eine selbst gehostete Plattform, die Menschen, Modelle und MCP-Werkzeuge unter gemeinsamen Regeln verbindet."
          },
          {
            "type": "plain-terms",
            "text": "Ihr Team erhält auf Ihrem Server einen Ort, um mit KI zu chatten und angebundene Werkzeuge zu nutzen."
          }
        ],
        "items": [
          "Pflege: Version 1.5.13 stammt vom 1. Januar 2027, ein Hinweis auf ein ruhendes Projekt ist nicht nötig.",
          "Wissen: Konnektoren speisen eine Suche, damit Antworten Ihre Dokumente nutzen.",
          "Der Schnellstart ist ein Docker-Befehl; für den Ernstbetrieb eine Version festlegen.",
          "Agenten: Sie starten aus dem Chat oder durch Auslöser."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository und Dokumentation, gelesen am 2. Januar 2027. Hier wurde nichts installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Archestra",
        "content": "**Legen Sie eine Version fest, lassen Sie den Port bis zur Einrichtung lokal und prüfen Sie die Lizenz für Ihre Teamgröße.**",
        "items": [
          "Der Schnellstart bindet den Docker-Socket ein, was dem Container weitreichende Kontrolle über den Host gibt.",
          "Laut README läuft unter dem Tag `latest` meist ein Release Candidate.",
          "Analysen sind in veröffentlichten Images voreingestellt; `ARCHESTRA_ANALYTICS=disabled` schaltet sie ab.",
          "Manche Dateien stehen unter der Archestra-Enterprise-Lizenz statt AGPL-3.0.",
          "Bei Cloud-Anbietern gehen Ihre Eingaben an diese Dienste."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-archestra",
        "title": "Was ist Archestra?",
        "content": [
          "**Archestra verwaltet Modelle, Werkzeuge und Agenten zentral, sodass Zugriff und Kosten an einer Stelle steuerbar sind.** Laut Anbieter gibt es nur den Selbstbetrieb.",
          "Anbieter ist Archestra Inc.; laut Website arbeitet das Team in London, Montreal, Warschau und Jerewan."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Der dokumentierte Testweg ist ein Docker-Befehl, der die Web-App auf Port 3000 öffnet.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Schnellstart (Docker)",
            "Angaben": "Befehl im Codefeld"
          },
          {
            "Punkt": "Neueste stabile Version",
            "Angaben": "[platform-v1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)"
          },
          {
            "Punkt": "Produktivbetrieb",
            "Angaben": "[Schnellstart-Anleitung](https://archestra.ai/docs/get-started/quickstart)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[archestra.ai](https://archestra.ai)"
          },
          {
            "Punkt": "Quelltext",
            "Angaben": "[archestra-ai/archestra](https://github.com/archestra-ai/archestra), AGPL-3.0"
          }
        ],
        "note": "Der Befehl gibt Port 3000 nur auf Ihrem eigenen Rechner frei. Eine separate Desktop-Begleit-App verbindet einen Rechner mit einer Installation und ist keine eigenständige App.",
        "codeBlock": "docker run -p 127.0.0.1:3000:3000 -e ARCHESTRA_QUICKSTART=true -v /var/run/docker.sock:/var/run/docker.sock -v archestra-postgres-data:/var/lib/postgresql/data -v archestra-app-data:/app/data archestra/platform:latest"
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Projektdokumentation; keine wurde hier getestet.**",
        "items": [
          "**Chat:** Web-Chat mit Modellen und angebundenen Werkzeugen.",
          "**LLM-Gateway:** ein Proxy für viele Anbieter mit Kostenlimits.",
          "**MCP:** Verzeichnis, Gateway und Orchestrierung für MCP-Server.",
          "**Agenten:** starten auch durch Auslöser.",
          "**Steuerung:** Single Sign-on, Rollen und Leitplanken."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Sie betreiben die Plattform, gespeicherte Daten bleiben also auf Ihrer Infrastruktur; Modellanfragen gehen an den angebundenen Anbieter.** Mit lokalem Modellserver bleiben sie im eigenen Netz.",
          "Veröffentlichte Images senden standardmäßig Nutzungsanalysen, und der Code enthält eine Fehlerberichterstattung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies stammt aus der Projektdokumentation. PromptQuorum hat keinen Netzwerkverkehr geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Onyx](/de/power-local-llm/onyx-review)",
            "Plattformen": "Self-hosted, web",
            "Preis / Lizenz": "Kostenlos + Bezahltarife / MIT + Enterprise",
            "Wichtigster Unterschied": "Team-Chat mit Dokumentensuche und Konnektoren"
          },
          {
            "App": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Plattformen": "Self-hosted",
            "Preis / Lizenz": "Kostenlos + Bezahltarife / MIT",
            "Wichtigster Unterschied": "LLM-Proxy mit Schwerpunkt auf Anbieter-Routing"
          },
          {
            "App": "[Bifrost](/de/power-local-llm/bifrost-review)",
            "Plattformen": "Self-hosted",
            "Preis / Lizenz": "Kostenlos + Bezahltarife / Apache-2.0",
            "Wichtigster Unterschied": "Schnelles LLM-Gateway mit Failover"
          }
        ],
        "note": "Wählen Sie Archestra für Chat, MCP und Agenten zusammen; ein reiner Router ist schlanker. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist es kostenlos?",
            "a": "Laut Anbieter bis 30 Nutzer kostenlos; größere Teams brauchen eine Enterprise-Lizenz."
          },
          {
            "q": "Gibt es eine gehostete Version?",
            "a": "Nein, laut Anbieter nur Selbstbetrieb."
          },
          {
            "q": "Was wird benötigt?",
            "a": "Für den Schnellstart Docker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Archestra passt zu Teams, die KI-Chat und MCP-Werkzeuge geregelt auf eigenen Servern bündeln wollen. Für Einzelne, die nur Anfragen weiterleiten, reicht ein schlankeres Gateway."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/archestra-ai/archestra), gelesen am 2. Januar 2027.",
          "[Version 1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), gelesen am 2. Januar 2027.",
          "[Offizielle Website](https://archestra.ai), gelesen am 2. Januar 2027.",
          "[Dokumentation (quickstart)](https://archestra.ai/docs/get-started/quickstart), gelesen am 2. Januar 2027.",
          "[Offizielle Website (pricing)](https://archestra.ai/docs/get-started/pricing), gelesen am 2. Januar 2027.",
          "[Repository und README (LICENSE.md)](https://github.com/archestra-ai/archestra/blob/main/LICENSE.md), gelesen am 2. Januar 2027.",
          "[Datenschutzerklärung](https://archestra.ai/privacy), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Onyx im Test](/de/power-local-llm/onyx-review): Team-Chat und Suche.",
          "[LiteLLM im Test](/de/power-local-llm/litellm-review): Proxy für viele Modell-APIs.",
          "[Bifrost im Test](/de/power-local-llm/bifrost-review): LLM-Gateway.",
          "[Router und Gateways für lokale LLMs im Vergleich](/de/power-local-llm/local-llm-routers-gateways-compared): die Vergleichstabelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der ganze Katalog."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://archestra.ai",
    "nugget": {
      "angle": "chat, model gateway, MCP servers and agents on one self-hosted platform",
      "fact": "Archestra combines a chat interface, an LLM gateway, an MCP registry and gateway, and agents with shared access rules in one self-hosted platform.",
      "sourceUrl": "https://github.com/archestra-ai/archestra",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/archestra-review-hero-fr.webp",
    "title": "Test d’Archestra : chat, MCP et agents sur une seule plateforme",
    "seoTitle": "Test Archestra : chat, passerelle et MCP auto-hébergés",
    "intro": "Archestra est une plateforme d’IA auto-hébergée pour les équipes : interface de discussion, passerelle vers de nombreux fournisseurs de modèles, registre et passerelle pour serveurs MCP, et agents, sous des règles d’accès communes. La dernière version stable est la [1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), du 1er janvier 2027, et le dépôt comptait encore des commits le 2 janvier. Cet article repose sur le [dépôt](https://github.com/archestra-ai/archestra) et la [documentation](https://archestra.ai/docs/get-started/quickstart), lus le 2 janvier 2027 ; PromptQuorum ne l’a ni installée ni testée.",
    "metaDescription": "Archestra : plateforme auto-hébergée avec chat, passerelle LLM, registre MCP et agents, Ollama et vLLM, AGPL-3.0, gratuite jusqu’à 30 utilisateurs.",
    "twitterDescription": "Archestra : chat, passerelle LLM, registre MCP et agents auto-hébergés en une plateforme. AGPL-3.0.",
    "audience": "Équipes voulant faire tourner chat IA et outils sur leurs serveurs avec des règles communes.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Archestra",
    "targetKeywords": [
      "test Archestra",
      "Archestra AI",
      "passerelle MCP auto-hébergée",
      "passerelle LLM",
      "registre MCP",
      "Archestra Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Kubernetes",
      "Linux"
    ],
    "leadAnswerBlock": "**Archestra réunit chat d’équipe, passerelle de modèles, serveurs MCP et agents sur une plateforme que vous hébergez.** **Elle se connecte à des serveurs locaux comme Ollama ou vLLM autant qu’aux fournisseurs cloud.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Archestra peut-il utiliser des modèles locaux ?",
        "answer": "Oui. La documentation couvre Ollama sans clé d’API et des serveurs compatibles OpenAI comme vLLM, llama.cpp, LM Studio et SGLang.",
        "bullets": [
          "Chat web, proxy LLM et passerelle MCP en une installation.",
          "Authentification unique, rôles, garde-fous et plafonds de coût.",
          "AGPL-3.0, certains fichiers entreprise sous licence distincte.",
          "Gratuit jusqu’à 30 utilisateurs, selon l’éditeur."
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
        "label": "Avant d’installer Archestra",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Archestra ?",
        "anchor": "what-is-archestra"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Concurrents et alternatives",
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
            "text": "Archestra est une plateforme auto-hébergée qui relie personnes, modèles et outils MCP sous des contrôles communs."
          },
          {
            "type": "plain-terms",
            "text": "Votre équipe dispose, sur votre serveur, d’un seul endroit pour discuter avec l’IA et utiliser les outils connectés."
          }
        ],
        "items": [
          "Maintenance : la version 1.5.13 date du 1er janvier 2027, aucun avertissement de projet inactif n’est nécessaire.",
          "Connaissances : des connecteurs alimentent la recherche pour que les réponses utilisent vos documents.",
          "Le démarrage rapide tient en une commande Docker ; figez une version pour un usage réel.",
          "Agents : ils démarrent depuis le chat ou sur déclencheur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt et la documentation, lus le 2 janvier 2027. Rien n’a été installé ni testé."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Archestra",
        "content": "**Figez une version, gardez le port en local jusqu’à la configuration et vérifiez la licence selon la taille de l’équipe.**",
        "items": [
          "Le démarrage rapide monte le socket Docker, ce qui donne au conteneur un large contrôle sur l’hôte.",
          "Selon le README, le tag `latest` fait généralement tourner une version candidate.",
          "Les statistiques sont activées par défaut dans les images publiées ; `ARCHESTRA_ANALYTICS=disabled` les coupe.",
          "Certains fichiers relèvent de la licence Archestra Enterprise et non de l’AGPL-3.0.",
          "Avec des fournisseurs cloud, vos demandes partent vers ces services."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-archestra",
        "title": "Qu’est-ce que Archestra ?",
        "content": [
          "**Archestra gère modèles, outils et agents de façon centralisée, pour contrôler accès et dépenses au même endroit.** L’éditeur indique que seul l’auto-hébergement existe.",
          "La société est Archestra Inc. ; son site indique une équipe à Londres, Montréal, Varsovie et Erevan."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**La voie d’essai documentée est une commande Docker qui ouvre l’application web sur le port 3000.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Démarrage rapide (Docker)",
            "Détails": "Commande dans le bloc de code"
          },
          {
            "Élément": "Dernière version stable",
            "Détails": "[platform-v1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)"
          },
          {
            "Élément": "Mise en production",
            "Détails": "[Guide de démarrage](https://archestra.ai/docs/get-started/quickstart)"
          },
          {
            "Élément": "Site web",
            "Détails": "[archestra.ai](https://archestra.ai)"
          },
          {
            "Élément": "Code source",
            "Détails": "[archestra-ai/archestra](https://github.com/archestra-ai/archestra), AGPL-3.0"
          }
        ],
        "note": "La commande ne publie le port 3000 que sur votre machine. Un compagnon de bureau distinct relie un ordinateur à un déploiement ; ce n’est pas une application autonome.",
        "codeBlock": "docker run -p 127.0.0.1:3000:3000 -e ARCHESTRA_QUICKSTART=true -v /var/run/docker.sock:/var/run/docker.sock -v archestra-postgres-data:/var/lib/postgresql/data -v archestra-app-data:/app/data archestra/platform:latest"
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la documentation du projet ; aucune n’a été testée ici.**",
        "items": [
          "**Chat :** discussion web avec modèles et outils connectés.",
          "**Passerelle LLM :** un proxy pour de nombreux fournisseurs avec plafonds de coût.",
          "**MCP :** registre, passerelle et orchestration de serveurs MCP.",
          "**Agents :** peuvent démarrer sur déclencheur.",
          "**Contrôles :** authentification unique, rôles et garde-fous."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Vous exploitez la plateforme : les données stockées restent sur votre infrastructure ; les requêtes partent vers le fournisseur connecté.** Avec un serveur de modèles local, elles restent dans votre réseau.",
          "Les images publiées envoient par défaut des statistiques d’usage, et le code comprend un rapport d’erreurs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ces informations viennent de la documentation du projet. PromptQuorum n’a pas inspecté le trafic réseau."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Onyx](/fr/power-local-llm/onyx-review)",
            "Plateformes": "Self-hosted, web",
            "Prix / licence": "Gratuit + offres payantes / MIT + Enterprise",
            "Différence principale": "Chat d’équipe avec recherche documentaire et connecteurs"
          },
          {
            "Application": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "Plateformes": "Self-hosted",
            "Prix / licence": "Gratuit + offres payantes / MIT",
            "Différence principale": "Proxy LLM centré sur le routage entre fournisseurs"
          },
          {
            "Application": "[Bifrost](/fr/power-local-llm/bifrost-review)",
            "Plateformes": "Self-hosted",
            "Prix / licence": "Gratuit + offres payantes / Apache-2.0",
            "Différence principale": "Passerelle LLM rapide avec bascule"
          }
        ],
        "note": "Choisissez Archestra pour chat, MCP et agents réunis ; un simple routeur est plus léger. Ces outils n’ont pas été comparés par essai."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Est-ce gratuit ?",
            "a": "Selon l’éditeur, oui jusqu’à 30 utilisateurs ; au-delà, une licence entreprise est nécessaire."
          },
          {
            "q": "Existe-t-il une version hébergée ?",
            "a": "Non, l’éditeur indique uniquement l’auto-hébergement."
          },
          {
            "q": "Que faut-il ?",
            "a": "Docker pour le démarrage rapide."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Archestra convient aux équipes qui veulent un lieu encadré pour le chat IA et les outils MCP sur leurs serveurs. Pour un simple routage individuel, une passerelle plus légère suffit."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/archestra-ai/archestra), consulté le 2 janvier 2027.",
          "[Version 1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), consulté le 2 janvier 2027.",
          "[Site officiel](https://archestra.ai), consulté le 2 janvier 2027.",
          "[Documentation (quickstart)](https://archestra.ai/docs/get-started/quickstart), consulté le 2 janvier 2027.",
          "[Site officiel (pricing)](https://archestra.ai/docs/get-started/pricing), consulté le 2 janvier 2027.",
          "[Dépôt et README (LICENSE.md)](https://github.com/archestra-ai/archestra/blob/main/LICENSE.md), consulté le 2 janvier 2027.",
          "[Politique de confidentialité](https://archestra.ai/privacy), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Onyx](/fr/power-local-llm/onyx-review): chat d’équipe et recherche.",
          "[Test de LiteLLM](/fr/power-local-llm/litellm-review): proxy pour de nombreuses API de modèles.",
          "[Test de Bifrost](/fr/power-local-llm/bifrost-review): passerelle LLM.",
          "[Routeurs et passerelles LLM locaux comparés](/fr/power-local-llm/local-llm-routers-gateways-compared): le tableau de la catégorie.",
          "[Annuaire des logiciels d’IA locale](/fr/directory): le catalogue complet."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://archestra.ai",
    "nugget": {
      "angle": "chat, model gateway, MCP servers and agents on one self-hosted platform",
      "fact": "Archestra combines a chat interface, an LLM gateway, an MCP registry and gateway, and agents with shared access rules in one self-hosted platform.",
      "sourceUrl": "https://github.com/archestra-ai/archestra",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/archestra-review-hero-es.webp",
    "title": "Análisis de Archestra: chat, MCP y agentes en una sola plataforma propia",
    "seoTitle": "Archestra análisis: chat, pasarela y MCP propios",
    "intro": "Archestra es una plataforma de IA autoalojada para equipos: interfaz de chat, pasarela hacia muchos proveedores de modelos, registro y pasarela de servidores MCP y agentes, con reglas de acceso comunes. La versión estable más reciente es la [1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), del 1 de enero de 2027, y el repositorio tenía cambios el 2 de enero. Este análisis se basa en el [repositorio](https://github.com/archestra-ai/archestra) y la [documentación](https://archestra.ai/docs/get-started/quickstart), leídos el 2 de enero de 2027; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Archestra: plataforma autoalojada con chat, pasarela LLM, registro MCP y agentes, Ollama y vLLM, AGPL-3.0, gratis hasta 30 usuarios según el fabricante.",
    "twitterDescription": "Archestra: chat, pasarela LLM, registro MCP y agentes autoalojados en una plataforma. AGPL-3.0.",
    "audience": "Equipos que quieren ejecutar chat de IA y herramientas en sus servidores con reglas comunes.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Archestra análisis",
    "targetKeywords": [
      "Archestra análisis",
      "Archestra AI",
      "pasarela MCP autoalojada",
      "pasarela LLM",
      "registro MCP",
      "Archestra Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Kubernetes",
      "Linux"
    ],
    "leadAnswerBlock": "**Archestra reúne chat de equipo, pasarela de modelos, servidores MCP y agentes en una plataforma que alojas tú.** **Se conecta a servidores locales como Ollama o vLLM además de proveedores en la nube.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Archestra usar modelos locales?",
        "answer": "Sí. La documentación cubre Ollama sin clave de API y servidores compatibles con OpenAI como vLLM, llama.cpp, LM Studio y SGLang.",
        "bullets": [
          "Chat web, proxy LLM y pasarela MCP en una instalación.",
          "Inicio de sesión único, roles, barreras y límites de coste.",
          "AGPL-3.0, con algunos archivos empresariales bajo otra licencia.",
          "Gratis hasta 30 usuarios, según el fabricante."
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
        "label": "Antes de instalar Archestra",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Archestra?",
        "anchor": "what-is-archestra"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Competidores y alternativas",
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
            "text": "Archestra es una plataforma autoalojada que conecta personas, modelos y herramientas MCP con controles comunes."
          },
          {
            "type": "plain-terms",
            "text": "Tu equipo tiene en tu servidor un solo sitio para chatear con IA y usar las herramientas conectadas."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.5.13 es del 1 de enero de 2027, así que no hace falta avisar de proyecto parado.",
          "Conocimiento: los conectores alimentan la búsqueda para que las respuestas usen tus documentos.",
          "El inicio rápido es un comando de Docker; fija una versión para uso real.",
          "Agentes: arrancan desde el chat o por disparadores."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio y la documentación, leídos el 2 de enero de 2027. Aquí no se instaló ni probó nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Archestra",
        "content": "**Fija una versión, mantén el puerto local hasta configurarlo y revisa la licencia según el tamaño del equipo.**",
        "items": [
          "El inicio rápido monta el socket de Docker, lo que da al contenedor un control amplio del anfitrión.",
          "Según el README, la etiqueta `latest` suele ejecutar una versión candidata.",
          "La analítica viene activada en las imágenes publicadas; `ARCHESTRA_ANALYTICS=disabled` la apaga.",
          "Algunos archivos usan la licencia Archestra Enterprise y no AGPL-3.0.",
          "Con proveedores en la nube, tus peticiones van a esos servicios."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-archestra",
        "title": "¿Qué es Archestra?",
        "content": [
          "**Archestra gestiona modelos, herramientas y agentes de forma central, para controlar acceso y gasto en un solo sitio.** El fabricante indica que solo se autoaloja.",
          "La empresa es Archestra Inc.; su web dice que el equipo trabaja en Londres, Montreal, Varsovia y Ereván."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": "**La vía de prueba documentada es un comando de Docker que abre la app web en el puerto 3000.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Inicio rápido (Docker)",
            "Detalles": "Comando en el bloque de código"
          },
          {
            "Elemento": "Última versión estable",
            "Detalles": "[platform-v1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)"
          },
          {
            "Elemento": "Puesta en producción",
            "Detalles": "[Guía de inicio](https://archestra.ai/docs/get-started/quickstart)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[archestra.ai](https://archestra.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[archestra-ai/archestra](https://github.com/archestra-ai/archestra), AGPL-3.0"
          }
        ],
        "note": "El comando publica el puerto 3000 solo en tu equipo. Un complemento de escritorio aparte conecta un ordenador con un despliegue; no es una app independiente.",
        "codeBlock": "docker run -p 127.0.0.1:3000:3000 -e ARCHESTRA_QUICKSTART=true -v /var/run/docker.sock:/var/run/docker.sock -v archestra-postgres-data:/var/lib/postgresql/data -v archestra-app-data:/app/data archestra/platform:latest"
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la documentación del proyecto; ninguna se ha probado aquí.**",
        "items": [
          "**Chat:** chat web con modelos y herramientas conectadas.",
          "**Pasarela LLM:** un proxy para muchos proveedores con límites de coste.",
          "**MCP:** registro, pasarela y orquestación de servidores MCP.",
          "**Agentes:** pueden arrancar por disparadores.",
          "**Controles:** inicio de sesión único, roles y barreras."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Tú operas la plataforma: los datos guardados quedan en tu infraestructura; las peticiones van al proveedor conectado.** Con un servidor de modelos local pueden quedarse en tu red.",
          "Las imágenes publicadas envían analítica de uso por defecto, y el código incluye informes de errores."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Procede de la documentación del proyecto. PromptQuorum no ha inspeccionado el tráfico de red."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Onyx](/es/power-local-llm/onyx-review)",
            "Plataformas": "Self-hosted, web",
            "Precio / licencia": "Gratis + planes de pago / MIT + Enterprise",
            "Diferencia principal": "Chat de equipo con búsqueda documental y conectores"
          },
          {
            "Aplicación": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Plataformas": "Self-hosted",
            "Precio / licencia": "Gratis + planes de pago / MIT",
            "Diferencia principal": "Proxy LLM centrado en enrutar proveedores"
          },
          {
            "Aplicación": "[Bifrost](/es/power-local-llm/bifrost-review)",
            "Plataformas": "Self-hosted",
            "Precio / licencia": "Gratis + planes de pago / Apache-2.0",
            "Diferencia principal": "Pasarela LLM rápida con conmutación por error"
          }
        ],
        "note": "Elige Archestra si quieres chat, MCP y agentes juntos; un enrutador puro es más ligero. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis?",
            "a": "Según el fabricante, hasta 30 usuarios; los equipos mayores necesitan licencia empresarial."
          },
          {
            "q": "¿Hay versión alojada?",
            "a": "No, el fabricante indica que solo se autoaloja."
          },
          {
            "q": "¿Qué necesita?",
            "a": "Docker para el inicio rápido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Archestra encaja con equipos que quieren un lugar gobernado para el chat de IA y las herramientas MCP en sus servidores. Para enrutar a título individual basta una pasarela más ligera."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/archestra-ai/archestra), consultado el 2 de enero de 2027.",
          "[Versión 1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), consultado el 2 de enero de 2027.",
          "[Sitio oficial](https://archestra.ai), consultado el 2 de enero de 2027.",
          "[Documentación (quickstart)](https://archestra.ai/docs/get-started/quickstart), consultado el 2 de enero de 2027.",
          "[Sitio oficial (pricing)](https://archestra.ai/docs/get-started/pricing), consultado el 2 de enero de 2027.",
          "[Repositorio y README (LICENSE.md)](https://github.com/archestra-ai/archestra/blob/main/LICENSE.md), consultado el 2 de enero de 2027.",
          "[Política de privacidad](https://archestra.ai/privacy), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Onyx](/es/power-local-llm/onyx-review): chat de equipo y búsqueda.",
          "[Análisis de LiteLLM](/es/power-local-llm/litellm-review): proxy para muchas API de modelos.",
          "[Análisis de Bifrost](/es/power-local-llm/bifrost-review): pasarela LLM.",
          "[Comparativa de routers y gateways para LLM locales](/es/power-local-llm/local-llm-routers-gateways-compared): la tabla de la categoría.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://archestra.ai",
    "nugget": {
      "angle": "chat, model gateway, MCP servers and agents on one self-hosted platform",
      "fact": "Archestra combines a chat interface, an LLM gateway, an MCP registry and gateway, and agents with shared access rules in one self-hosted platform.",
      "sourceUrl": "https://github.com/archestra-ai/archestra",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/archestra-review-hero-pt.webp",
    "title": "Análise do Archestra: chat, MCP e agentes em uma só plataforma própria",
    "seoTitle": "Archestra análise: chat, gateway e MCP auto-hospedados",
    "intro": "O Archestra é uma plataforma de IA auto-hospedada para equipes: interface de chat, gateway para muitos provedores de modelos, registro e gateway de servidores MCP e agentes, com regras de acesso comuns. A versão estável mais recente é a [1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), de 1º de janeiro de 2027, e o repositório ainda teve commits em 2 de janeiro. Esta análise se baseia no [repositório](https://github.com/archestra-ai/archestra) e na [documentação](https://archestra.ai/docs/get-started/quickstart), lidos em 2 de janeiro de 2027; o PromptQuorum não a instalou nem testou.",
    "metaDescription": "Archestra: plataforma auto-hospedada com chat, gateway de LLM, registro MCP e agentes, Ollama e vLLM, AGPL-3.0, grátis para até 30 usuários.",
    "twitterDescription": "Archestra: chat, gateway de LLM, registro MCP e agentes auto-hospedados em uma plataforma. AGPL-3.0.",
    "audience": "Equipes que querem rodar chat de IA e ferramentas nos próprios servidores com regras comuns.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Archestra análise",
    "targetKeywords": [
      "Archestra análise",
      "Archestra AI",
      "gateway MCP auto-hospedado",
      "gateway de LLM",
      "registro MCP",
      "Archestra Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Kubernetes",
      "Linux"
    ],
    "leadAnswerBlock": "**O Archestra reúne chat de equipe, gateway de modelos, servidores MCP e agentes numa plataforma que você mesmo hospeda.** **Ele se conecta a servidores locais como Ollama ou vLLM, além de provedores na nuvem.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Archestra pode usar modelos locais?",
        "answer": "Sim. A documentação cobre o Ollama sem chave de API e servidores compatíveis com OpenAI, como vLLM, llama.cpp, LM Studio e SGLang.",
        "bullets": [
          "Chat web, proxy de LLM e gateway MCP numa instalação.",
          "Login único, papéis, barreiras e limites de custo.",
          "AGPL-3.0, com alguns arquivos corporativos sob outra licença.",
          "Grátis para até 30 usuários, segundo o fabricante."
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
        "label": "Antes de instalar o Archestra",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Archestra?",
        "anchor": "what-is-archestra"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Concorrentes e alternativas",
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Archestra é uma plataforma auto-hospedada que conecta pessoas, modelos e ferramentas MCP com controles comuns."
          },
          {
            "type": "plain-terms",
            "text": "Sua equipe ganha, no seu servidor, um único lugar para conversar com a IA e usar ferramentas conectadas."
          }
        ],
        "items": [
          "Manutenção: a versão 1.5.13 é de 1º de janeiro de 2027, então não há aviso de projeto parado.",
          "Conhecimento: conectores alimentam a busca para que as respostas usem seus documentos.",
          "O início rápido é um comando Docker; fixe uma versão para uso real.",
          "Agentes: começam pelo chat ou por gatilhos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório e na documentação, lidos em 2 de janeiro de 2027. Nada foi instalado ou testado aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Archestra",
        "content": "**Fixe uma versão, mantenha a porta local até configurar e confira a licença conforme o tamanho da equipe.**",
        "items": [
          "O início rápido monta o socket do Docker, o que dá ao contêiner amplo controle sobre o host.",
          "Segundo o README, a tag `latest` costuma rodar uma versão candidata.",
          "O analytics vem ligado nas imagens publicadas; `ARCHESTRA_ANALYTICS=disabled` desativa.",
          "Alguns arquivos seguem a licença Archestra Enterprise, não a AGPL-3.0.",
          "Com provedores na nuvem, seus pedidos vão para esses serviços."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-archestra",
        "title": "O que é o Archestra?",
        "content": [
          "**O Archestra gerencia modelos, ferramentas e agentes de forma central, para controlar acesso e gasto num só lugar.** O fabricante informa que só há auto-hospedagem.",
          "A empresa é a Archestra Inc.; o site diz que a equipe trabalha em Londres, Montreal, Varsóvia e Yerevan."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O caminho de teste documentado é um comando Docker que abre o app web na porta 3000.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Início rápido (Docker)",
            "Detalhes": "Comando no bloco de código"
          },
          {
            "Item": "Versão estável mais recente",
            "Detalhes": "[platform-v1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)"
          },
          {
            "Item": "Uso em produção",
            "Detalhes": "[Guia de início](https://archestra.ai/docs/get-started/quickstart)"
          },
          {
            "Item": "Site",
            "Detalhes": "[archestra.ai](https://archestra.ai)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[archestra-ai/archestra](https://github.com/archestra-ai/archestra), AGPL-3.0"
          }
        ],
        "note": "O comando publica a porta 3000 só na sua máquina. Um complemento de desktop separado liga um computador a uma instalação; não é um app independente.",
        "codeBlock": "docker run -p 127.0.0.1:3000:3000 -e ARCHESTRA_QUICKSTART=true -v /var/run/docker.sock:/var/run/docker.sock -v archestra-postgres-data:/var/lib/postgresql/data -v archestra-app-data:/app/data archestra/platform:latest"
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm da documentação do projeto; nenhum foi testado aqui.**",
        "items": [
          "**Chat:** chat web com modelos e ferramentas conectadas.",
          "**Gateway de LLM:** um proxy para muitos provedores com limites de custo.",
          "**MCP:** registro, gateway e orquestração de servidores MCP.",
          "**Agentes:** podem iniciar por gatilhos.",
          "**Controles:** login único, papéis e barreiras."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Você opera a plataforma: os dados armazenados ficam na sua infraestrutura; os pedidos vão ao provedor conectado.** Com um servidor de modelos local, podem ficar na sua rede.",
          "As imagens publicadas enviam analytics de uso por padrão, e o código inclui relato de erros."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Isso vem da documentação do projeto. O PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Onyx](/pt/power-local-llm/onyx-review)",
            "Plataformas": "Self-hosted, web",
            "Preço / licença": "Grátis + planos pagos / MIT + Enterprise",
            "Principal diferença": "Chat de equipe com busca em documentos e conectores"
          },
          {
            "Aplicativo": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Plataformas": "Self-hosted",
            "Preço / licença": "Grátis + planos pagos / MIT",
            "Principal diferença": "Proxy de LLM focado em roteamento entre provedores"
          },
          {
            "Aplicativo": "[Bifrost](/pt/power-local-llm/bifrost-review)",
            "Plataformas": "Self-hosted",
            "Preço / licença": "Grátis + planos pagos / Apache-2.0",
            "Principal diferença": "Gateway de LLM rápido com failover"
          }
        ],
        "note": "Escolha o Archestra se quer chat, MCP e agentes juntos; um roteador puro é mais leve. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É grátis?",
            "a": "Segundo o fabricante, para até 30 usuários; equipes maiores precisam de licença corporativa."
          },
          {
            "q": "Há versão hospedada?",
            "a": "Não, o fabricante informa apenas auto-hospedagem."
          },
          {
            "q": "Do que precisa?",
            "a": "Docker para o início rápido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Archestra combina com equipes que querem um lugar governado para chat de IA e ferramentas MCP nos próprios servidores. Para roteamento individual, um gateway mais leve basta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/archestra-ai/archestra), consultado em 2 de janeiro de 2027.",
          "[Versão 1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), consultado em 2 de janeiro de 2027.",
          "[Site oficial](https://archestra.ai), consultado em 2 de janeiro de 2027.",
          "[Documentação (quickstart)](https://archestra.ai/docs/get-started/quickstart), consultado em 2 de janeiro de 2027.",
          "[Site oficial (pricing)](https://archestra.ai/docs/get-started/pricing), consultado em 2 de janeiro de 2027.",
          "[Repositório e README (LICENSE.md)](https://github.com/archestra-ai/archestra/blob/main/LICENSE.md), consultado em 2 de janeiro de 2027.",
          "[Política de privacidade](https://archestra.ai/privacy), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Onyx](/pt/power-local-llm/onyx-review): chat de equipe e busca.",
          "[Análise do LiteLLM](/pt/power-local-llm/litellm-review): proxy para muitas APIs de modelos.",
          "[Análise do Bifrost](/pt/power-local-llm/bifrost-review): gateway de LLM.",
          "[Roteadores e gateways de LLM local comparados](/pt/power-local-llm/local-llm-routers-gateways-compared): a tabela da categoria.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://archestra.ai",
    "nugget": {
      "angle": "chat, model gateway, MCP servers and agents on one self-hosted platform",
      "fact": "Archestra combines a chat interface, an LLM gateway, an MCP registry and gateway, and agents with shared access rules in one self-hosted platform.",
      "sourceUrl": "https://github.com/archestra-ai/archestra",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/archestra-review-hero-ja.webp",
    "title": "Archestraレビュー：チャット、MCP、エージェントを一体運用",
    "seoTitle": "Archestraレビュー：自社運用できるAIチャット基盤",
    "intro": "Archestraはチーム向けのセルフホスト型AI基盤です。チャット画面、多数のモデル提供元へのゲートウェイ、MCPサーバーの登録と中継、エージェントを共通のアクセス規則のもとで扱います。最新の安定版は2027年1月1日付の[1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)で、1月2日にも更新がありました。本記事は[リポジトリ](https://github.com/archestra-ai/archestra)と[ドキュメント](https://archestra.ai/docs/get-started/quickstart)を2027年1月2日に確認してまとめたもので、PromptQuorumはインストールも検証もしていません。",
    "metaDescription": "Archestraはチャット、LLMゲートウェイ、MCP登録、エージェントを備えた自社運用の基盤。OllamaやvLLMに対応し、AGPL-3.0、30ユーザーまで無料です。",
    "twitterDescription": "Archestra：チャット、LLMゲートウェイ、MCP、エージェントを自社運用で一体化。AGPL-3.0。",
    "audience": "AIチャットとツールを共通ルールで自社サーバー運用したいチーム向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Archestra レビュー",
    "targetKeywords": [
      "Archestra レビュー",
      "Archestra AI",
      "セルフホスト MCPゲートウェイ",
      "LLMゲートウェイ",
      "MCPレジストリ",
      "Archestra Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Kubernetes",
      "Linux"
    ],
    "leadAnswerBlock": "**Archestraは、チームチャット、モデルゲートウェイ、MCPサーバー、エージェントを自分で運用する一つの基盤にまとめます。** **クラウドに加え、OllamaやvLLMなどのローカルサーバーにも接続できます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Archestraはローカルモデルを使えますか？",
        "answer": "はい。ドキュメントはAPIキー不要のOllamaと、vLLM、llama.cpp、LM Studio、SGLangなどのOpenAI互換サーバーを説明しています。",
        "bullets": [
          "Webチャット、LLMプロキシ、MCPゲートウェイを一度に導入。",
          "シングルサインオン、役割、ガードレール、費用上限。",
          "AGPL-3.0。一部の企業向けファイルは別ライセンス。",
          "開発元によると30ユーザーまで無料。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Archestraを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Archestraとは",
        "anchor": "what-is-archestra"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替候補",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Archestraは、人とモデルとMCPツールを共通の管理下で結ぶセルフホスト型の基盤です。"
          },
          {
            "type": "plain-terms",
            "text": "自分たちのサーバーに、AIと会話して接続ツールを使える場所が一つできます。"
          }
        ],
        "items": [
          "保守状況：1.5.13は2027年1月1日付で、停滞プロジェクトの警告は不要です。",
          "ナレッジ：コネクターで検索対象を取り込み、社内文書を回答に利用。",
          "試用はDockerの1コマンド。本番ではバージョンを固定してください。",
          "エージェント：チャットからもトリガーでも起動できます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリとドキュメントを2027年1月2日に確認した内容です。インストールも検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Archestraを導入する前に",
        "content": "**バージョンを固定し、設定が終わるまでポートはローカルに留め、人数に応じたライセンスを確認してください。**",
        "items": [
          "クイックスタートはDockerソケットを使うため、コンテナがホストを広く操作できます。",
          "READMEによると、`latest`タグは通常リリース候補版です。",
          "配布イメージでは分析送信が初期状態で有効です。`ARCHESTRA_ANALYTICS=disabled`で停止します。",
          "一部のファイルはAGPL-3.0ではなくArchestra Enterpriseライセンスです。",
          "クラウドの提供元を使うと、入力はそのサービスに送られます。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-archestra",
        "title": "Archestraとは",
        "content": [
          "**Archestraはモデル、ツール、エージェントを一元管理し、アクセスと費用をまとめて制御します。** 開発元はセルフホストのみとしています。",
          "開発元はArchestra Inc.で、サイトはロンドン、モントリオール、ワルシャワ、エレバンで開発していると述べています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**ドキュメントの試用手順は、ポート3000でWebアプリを開くDockerの1コマンドです。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "クイックスタート（Docker）",
            "内容": "下のコード欄のコマンド"
          },
          {
            "項目": "最新の安定版",
            "内容": "[platform-v1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)"
          },
          {
            "項目": "本番向け設定",
            "内容": "[クイックスタート](https://archestra.ai/docs/get-started/quickstart)"
          },
          {
            "項目": "公式サイト",
            "内容": "[archestra.ai](https://archestra.ai)"
          },
          {
            "項目": "ソースコード",
            "内容": "[archestra-ai/archestra](https://github.com/archestra-ai/archestra), AGPL-3.0"
          }
        ],
        "note": "このコマンドはポート3000を手元のマシンにのみ公開します。別配布のデスクトップ補助ツールはPCを導入先につなぐもので、単体アプリではありません。",
        "codeBlock": "docker run -p 127.0.0.1:3000:3000 -e ARCHESTRA_QUICKSTART=true -v /var/run/docker.sock:/var/run/docker.sock -v archestra-postgres-data:/var/lib/postgresql/data -v archestra-app-data:/app/data archestra/platform:latest"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下はプロジェクトのドキュメントに基づく機能で、本記事では検証していません。**",
        "items": [
          "**チャット：** モデルと接続ツールを使うWebチャット。",
          "**LLMゲートウェイ：** 多数の提供元を束ねるプロキシと費用上限。",
          "**MCP：** サーバーの登録、中継、運用管理。",
          "**エージェント：** トリガーで起動可能。",
          "**管理：** シングルサインオン、役割、ガードレール。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**基盤は自分で運用するため、保存データは自社の環境に残り、モデルへの要求は接続先に送られます。** ローカルのモデルサーバーならネットワーク内に留められます。",
          "配布イメージは初期状態で利用状況を送信し、コードにはエラー報告の仕組みもあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクトのドキュメントに基づく内容です。PromptQuorumは通信を解析していません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Onyx](/ja/power-local-llm/onyx-review)",
            "対応環境": "Self-hosted, web",
            "価格／ライセンス": "無料＋有料プラン / MIT + Enterprise",
            "主な違い": "文書検索とコネクターを持つチーム向けチャット"
          },
          {
            "アプリ": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応環境": "Self-hosted",
            "価格／ライセンス": "無料＋有料プラン / MIT",
            "主な違い": "提供元の振り分けに特化したLLMプロキシ"
          },
          {
            "アプリ": "[Bifrost](/ja/power-local-llm/bifrost-review)",
            "対応環境": "Self-hosted",
            "価格／ライセンス": "無料＋有料プラン / Apache-2.0",
            "主な違い": "切り替え機能を持つ高速なLLMゲートウェイ"
          }
        ],
        "note": "チャット、MCP、エージェントをまとめたいならArchestra、経路制御だけなら専用ツールが軽量です。相互の検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "無料ですか？",
            "a": "開発元によると30ユーザーまで無料で、それ以上は企業ライセンスが必要です。"
          },
          {
            "q": "ホスト版はありますか？",
            "a": "いいえ。開発元はセルフホストのみとしています。"
          },
          {
            "q": "何が必要ですか？",
            "a": "クイックスタートにはDockerが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Archestraは、AIチャットとMCPツールを統制しながら自社サーバーに集約したいチームに向いています。個人の経路振り分けだけなら軽いゲートウェイで十分です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/archestra-ai/archestra)（2027年1月2日確認）",
          "[リリース 1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)（2027年1月2日確認）",
          "[公式サイト](https://archestra.ai)（2027年1月2日確認）",
          "[ドキュメント (quickstart)](https://archestra.ai/docs/get-started/quickstart)（2027年1月2日確認）",
          "[公式サイト (pricing)](https://archestra.ai/docs/get-started/pricing)（2027年1月2日確認）",
          "[リポジトリとREADME (LICENSE.md)](https://github.com/archestra-ai/archestra/blob/main/LICENSE.md)（2027年1月2日確認）",
          "[プライバシーポリシー](https://archestra.ai/privacy)（2027年1月2日確認）"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Onyxレビュー](/ja/power-local-llm/onyx-review)：チーム向けチャットと検索。",
          "[LiteLLMレビュー](/ja/power-local-llm/litellm-review)：多数のモデルAPIのプロキシ。",
          "[Bifrostレビュー](/ja/power-local-llm/bifrost-review)：LLMゲートウェイ。",
          "[ローカルLLM向けルーターとゲートウェイの比較](/ja/power-local-llm/local-llm-routers-gateways-compared)：分野別の比較表。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：全掲載リスト。"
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://archestra.ai",
    "nugget": {
      "angle": "chat, model gateway, MCP servers and agents on one self-hosted platform",
      "fact": "Archestra combines a chat interface, an LLM gateway, an MCP registry and gateway, and agents with shared access rules in one self-hosted platform.",
      "sourceUrl": "https://github.com/archestra-ai/archestra",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/archestra-review-hero-zh.webp",
    "title": "Archestra 评测：聊天、MCP 与智能体一体的自托管平台",
    "seoTitle": "Archestra 评测：自托管 AI 聊天与 MCP 平台",
    "intro": "Archestra 是面向团队的自托管 AI 平台：聊天界面、连接多家模型供应商的网关、MCP 服务器注册与网关、智能体，并统一访问规则。最新稳定版是 2027 年 1 月 1 日的 [1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)，1 月 2 日仓库仍有提交。本文依据其[代码仓库](https://github.com/archestra-ai/archestra)和[文档](https://archestra.ai/docs/get-started/quickstart)撰写，查阅日期为 2027 年 1 月 2 日；PromptQuorum 未安装也未测试。",
    "metaDescription": "Archestra 是自托管平台：聊天、LLM 网关、MCP 注册表与智能体合一，支持 Ollama 和 vLLM，采用 AGPL-3.0，厂商称 30 人以内免费使用。",
    "twitterDescription": "Archestra：自托管的聊天、LLM 网关、MCP 注册表与智能体平台。AGPL-3.0。",
    "audience": "希望在自有服务器上按统一规则运行 AI 聊天与工具的团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Archestra 评测",
    "targetKeywords": [
      "Archestra 评测",
      "Archestra AI",
      "自托管 MCP 网关",
      "LLM 网关",
      "MCP 注册表",
      "Archestra Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Kubernetes",
      "Linux"
    ],
    "leadAnswerBlock": "**Archestra 把团队聊天、模型网关、MCP 服务器和智能体整合到一个由你自行托管的平台。** **它既可连接云端供应商，也可连接 Ollama、vLLM 等本地模型服务器。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Archestra 能使用本地模型吗？",
        "answer": "可以。文档介绍了无需 API 密钥的 Ollama，以及 vLLM、llama.cpp、LM Studio、SGLang 等 OpenAI 兼容服务器。",
        "bullets": [
          "一次安装即含网页聊天、LLM 代理和 MCP 网关。",
          "单点登录、角色、防护规则和费用上限。",
          "AGPL-3.0，部分企业版文件另行授权。",
          "厂商称 30 个用户以内免费。"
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
        "label": "安装 Archestra 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Archestra 是什么？",
        "anchor": "what-is-archestra"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "Archestra 是一个自托管平台，在统一管控下连接人员、模型和 MCP 工具。"
          },
          {
            "type": "plain-terms",
            "text": "团队在自己的服务器上获得一个与 AI 对话并使用工具的统一入口。"
          }
        ],
        "items": [
          "维护情况：1.5.13 发布于 2027 年 1 月 1 日，无需提示项目停滞。",
          "知识：连接器接入检索，让回答能用上你的文档。",
          "快速试用只需一条 Docker 命令；正式使用请固定版本。",
          "智能体：既可在聊天中启动，也可由触发条件启动。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027 年 1 月 2 日查阅的仓库和文档。本文未安装、未实测。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Archestra 之前",
        "content": "**固定版本号，配置完成前端口只在本机开放，并按团队规模核对授权条款。**",
        "items": [
          "快速启动会挂载 Docker 套接字，使容器对主机拥有很大控制权。",
          "README 称 `latest` 标签通常运行的是候选版本。",
          "官方镜像默认开启分析；设置 `ARCHESTRA_ANALYTICS=disabled` 可关闭。",
          "部分文件适用 Archestra 企业授权而非 AGPL-3.0。",
          "使用云端供应商时，提示内容会发给相应服务。"
        ],
        "note": "阅读日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-archestra",
        "title": "Archestra 是什么？",
        "content": [
          "**Archestra 集中管理模型、工具和智能体，让访问与花费在一处可控。** 厂商声明仅支持自托管。",
          "开发公司为 Archestra Inc.，官网称团队分布在伦敦、蒙特利尔、华沙和埃里温。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**文档给出的试用方式是一条 Docker 命令，在 3000 端口打开网页应用。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "快速启动（Docker）",
            "说明": "见代码框中的命令"
          },
          {
            "项目": "最新稳定版",
            "说明": "[platform-v1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)"
          },
          {
            "项目": "生产部署",
            "说明": "[快速入门](https://archestra.ai/docs/get-started/quickstart)"
          },
          {
            "项目": "官网",
            "说明": "[archestra.ai](https://archestra.ai)"
          },
          {
            "项目": "源码",
            "说明": "[archestra-ai/archestra](https://github.com/archestra-ai/archestra), AGPL-3.0"
          }
        ],
        "note": "该命令只在本机开放 3000 端口。另有桌面配套工具用于把电脑连到部署实例，并非独立应用。",
        "codeBlock": "docker run -p 127.0.0.1:3000:3000 -e ARCHESTRA_QUICKSTART=true -v /var/run/docker.sock:/var/run/docker.sock -v archestra-postgres-data:/var/lib/postgresql/data -v archestra-app-data:/app/data archestra/platform:latest"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": "**以下功能来自项目文档，本文未做测试。**",
        "items": [
          "**聊天：** 网页聊天，可用模型和已接入的工具。",
          "**LLM 网关：** 统一代理多家供应商，并设费用上限。",
          "**MCP：** 服务器注册表、网关与编排。",
          "**智能体：** 可由触发条件启动。",
          "**管控：** 单点登录、角色和防护规则。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**平台由你运行，存储数据留在自有基础设施；模型请求发往所连接的供应商。** 使用本地模型服务器时可留在内网。",
          "官方镜像默认发送使用分析，代码中还包含错误上报。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上内容来自项目文档。PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Onyx](/zh/power-local-llm/onyx-review)",
            "平台": "Self-hosted, web",
            "价格／许可证": "免费加付费方案 / MIT + Enterprise",
            "主要区别": "带文档检索和连接器的团队聊天"
          },
          {
            "应用": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Self-hosted",
            "价格／许可证": "免费加付费方案 / MIT",
            "主要区别": "专注供应商路由的 LLM 代理"
          },
          {
            "应用": "[Bifrost](/zh/power-local-llm/bifrost-review)",
            "平台": "Self-hosted",
            "价格／许可证": "免费加付费方案 / Apache-2.0",
            "主要区别": "支持故障切换的高速 LLM 网关"
          }
        ],
        "note": "需要聊天、MCP 和智能体合一可选 Archestra；只做路由则专用工具更轻。这些工具之间未做对比实测。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "是否免费？",
            "a": "厂商称 30 个用户以内免费，更大团队需企业授权。"
          },
          {
            "q": "有托管版吗？",
            "a": "没有，厂商声明仅支持自托管。"
          },
          {
            "q": "需要什么环境？",
            "a": "快速启动需要 Docker。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Archestra 适合想在自有服务器上集中、受控地使用 AI 聊天和 MCP 工具的团队。只需个人路由的话，轻量网关就够了。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/archestra-ai/archestra)，2027年1月2日查阅。",
          "[版本 1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)，2027年1月2日查阅。",
          "[官方网站](https://archestra.ai)，2027年1月2日查阅。",
          "[文档 (quickstart)](https://archestra.ai/docs/get-started/quickstart)，2027年1月2日查阅。",
          "[官方网站 (pricing)](https://archestra.ai/docs/get-started/pricing)，2027年1月2日查阅。",
          "[代码仓库与 README (LICENSE.md)](https://github.com/archestra-ai/archestra/blob/main/LICENSE.md)，2027年1月2日查阅。",
          "[隐私政策](https://archestra.ai/privacy)，2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Onyx 评测](/zh/power-local-llm/onyx-review)：团队聊天与检索。",
          "[LiteLLM 评测](/zh/power-local-llm/litellm-review)：多模型 API 代理。",
          "[Bifrost 评测](/zh/power-local-llm/bifrost-review)：LLM 网关。",
          "[本地大模型路由与网关对比](/zh/power-local-llm/local-llm-routers-gateways-compared)：分类对比表。",
          "[本地 AI 软件目录](/zh/directory)：完整清单。"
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://archestra.ai",
    "nugget": {
      "angle": "chat, model gateway, MCP servers and agents on one self-hosted platform",
      "fact": "Archestra combines a chat interface, an LLM gateway, an MCP registry and gateway, and agents with shared access rules in one self-hosted platform.",
      "sourceUrl": "https://github.com/archestra-ai/archestra",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/archestra-review-hero-ar.webp",
    "title": "مراجعة Archestra: محادثة وMCP ووكلاء في منصة ذاتية واحدة",
    "seoTitle": "مراجعة Archestra: منصة ذكاء اصطناعي ذاتية الاستضافة",
    "intro": "Archestra منصة ذكاء اصطناعي ذاتية الاستضافة للفرق: واجهة محادثة، وبوابة إلى مزوّدي نماذج كثيرين، وسجل وبوابة لخوادم MCP، ووكلاء، بقواعد وصول موحّدة. أحدث إصدار مستقر هو [1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13) بتاريخ 1 يناير 2027، وشهد المستودع تعديلات في 2 يناير. تعتمد هذه المراجعة على [المستودع](https://github.com/archestra-ai/archestra) و[التوثيق](https://archestra.ai/docs/get-started/quickstart) كما قُرئا في 2 يناير 2027؛ ولم يثبّت PromptQuorum المنصة ولم يختبرها.",
    "metaDescription": "مراجعة Archestra: منصة ذاتية الاستضافة للمحادثة وبوابة النماذج وسجل MCP والوكلاء، تدعم Ollama وvLLM برخصة AGPL-3.0.",
    "twitterDescription": "Archestra: محادثة وبوابة نماذج وسجل MCP ووكلاء في منصة ذاتية الاستضافة. AGPL-3.0.",
    "audience": "الفرق التي تريد تشغيل محادثة الذكاء وأدواته على خوادمها بقواعد موحّدة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Archestra",
    "targetKeywords": [
      "مراجعة Archestra",
      "Archestra AI",
      "بوابة MCP ذاتية الاستضافة",
      "بوابة نماذج",
      "سجل MCP",
      "Archestra Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Kubernetes",
      "Linux"
    ],
    "leadAnswerBlock": "**يجمع Archestra محادثة الفريق وبوابة النماذج وخوادم MCP والوكلاء في منصة تستضيفها بنفسك.** **ويتصل بخوادم نماذج محلية مثل Ollama أو vLLM إضافة إلى المزوّدين السحابيين.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستخدم Archestra نماذج محلية؟",
        "answer": "نعم. يغطي التوثيق Ollama دون مفتاح API، وخوادم متوافقة مع OpenAI مثل vLLM وllama.cpp وLM Studio وSGLang.",
        "bullets": [
          "محادثة ويب ووسيط نماذج وبوابة MCP في تثبيت واحد.",
          "دخول موحّد وأدوار وضوابط وحدود للتكلفة.",
          "رخصة AGPL-3.0، وبعض ملفات المؤسسات برخصة منفصلة.",
          "مجاني حتى 30 مستخدمًا بحسب الشركة."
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
        "label": "قبل تثبيت Archestra",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Archestra؟",
        "anchor": "what-is-archestra"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "المنافسون والبدائل",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Archestra منصة ذاتية الاستضافة تربط الناس والنماذج وأدوات MCP بضوابط موحّدة."
          },
          {
            "type": "plain-terms",
            "text": "يحصل فريقك على خادمك على مكان واحد لمحادثة الذكاء واستخدام الأدوات المتصلة."
          }
        ],
        "items": [
          "الصيانة: الإصدار 1.5.13 مؤرَّخ في 1 يناير 2027، فلا حاجة إلى تحذير من مشروع متوقف.",
          "المعرفة: موصلات تغذّي البحث لتستفيد الإجابات من مستنداتك.",
          "البدء السريع أمر Docker واحد؛ وثبّت إصدارًا للاستخدام الفعلي.",
          "الوكلاء: يمكن تشغيلهم من المحادثة أو بمحفّزات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع والتوثيق كما قُرئا في 2 يناير 2027. لم يُثبَّت أو يُختبر شيء هنا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Archestra",
        "content": "**ثبّت إصدارًا، وأبقِ المنفذ محليًا حتى تكتمل الإعدادات، وراجع الرخصة بحسب حجم فريقك.**",
        "items": [
          "يركّب البدء السريع مقبس Docker، ما يمنح الحاوية تحكمًا واسعًا بالمضيف.",
          "بحسب README، يشغّل الوسم `latest` عادةً إصدارًا مرشَّحًا.",
          "التحليلات مفعّلة افتراضيًا في الصور المنشورة؛ ويوقفها `ARCHESTRA_ANALYTICS=disabled`.",
          "بعض الملفات برخصة Archestra Enterprise لا AGPL-3.0.",
          "مع المزوّدين السحابيين تذهب طلباتك إلى تلك الخدمات."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-archestra",
        "title": "ما هو Archestra؟",
        "content": [
          "**يدير Archestra النماذج والأدوات والوكلاء مركزيًا لضبط الوصول والإنفاق في مكان واحد.** وتذكر الشركة أنه ذاتي الاستضافة فقط.",
          "الشركة هي Archestra Inc.، ويقول موقعها إن الفريق يعمل في لندن ومونتريال ووارسو ويريفان."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**طريق التجربة الموثّق أمر Docker واحد يفتح تطبيق الويب على المنفذ 3000.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "البدء السريع (Docker)",
            "التفاصيل": "الأمر في مربع الشيفرة"
          },
          {
            "البند": "أحدث إصدار مستقر",
            "التفاصيل": "[platform-v1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)"
          },
          {
            "البند": "التشغيل الفعلي",
            "التفاصيل": "[دليل البدء السريع](https://archestra.ai/docs/get-started/quickstart)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[archestra.ai](https://archestra.ai)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[archestra-ai/archestra](https://github.com/archestra-ai/archestra), AGPL-3.0"
          }
        ],
        "note": "ينشر الأمر المنفذ 3000 على جهازك فقط. وتوجد أداة مرافقة لسطح المكتب تربط حاسوبًا بتثبيت قائم، وليست تطبيقًا مستقلًا.",
        "codeBlock": "docker run -p 127.0.0.1:3000:3000 -e ARCHESTRA_QUICKSTART=true -v /var/run/docker.sock:/var/run/docker.sock -v archestra-postgres-data:/var/lib/postgresql/data -v archestra-app-data:/app/data archestra/platform:latest"
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الميزات مأخوذة من توثيق المشروع، ولم تُختبر هنا.**",
        "items": [
          "**المحادثة:** محادثة ويب مع النماذج والأدوات المتصلة.",
          "**بوابة النماذج:** وسيط لمزوّدين كثيرين مع حدود للتكلفة.",
          "**MCP:** سجل وبوابة وتنسيق لخوادم MCP.",
          "**الوكلاء:** يمكن تشغيلهم بمحفّزات.",
          "**الضوابط:** دخول موحّد وأدوار وحواجز أمان."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**أنت تشغّل المنصة، فتبقى البيانات المخزّنة على بنيتك، وتذهب طلبات النماذج إلى المزوّد المتصل.** ومع خادم نماذج محلي يمكن أن تبقى داخل شبكتك.",
          "ترسل الصور المنشورة تحليلات الاستخدام افتراضيًا، وتتضمن الشيفرة إبلاغًا عن الأخطاء."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مأخوذ من توثيق المشروع. لم يفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Onyx](/ar/power-local-llm/onyx-review)",
            "المنصات": "Self-hosted, web",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / MIT + Enterprise",
            "الفرق الأساسي": "محادثة للفرق مع بحث في المستندات وموصلات"
          },
          {
            "التطبيق": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Self-hosted",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / MIT",
            "الفرق الأساسي": "وسيط نماذج يركّز على التوجيه بين المزوّدين"
          },
          {
            "التطبيق": "[Bifrost](/ar/power-local-llm/bifrost-review)",
            "المنصات": "Self-hosted",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / Apache-2.0",
            "الفرق الأساسي": "بوابة نماذج سريعة مع تحويل عند الفشل"
          }
        ],
        "note": "اختر Archestra إن أردت المحادثة وMCP والوكلاء معًا؛ فالموجّه الصرف أخف. لم تُختبر هذه الأدوات بعضها مقابل بعض."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل هو مجاني؟",
            "a": "تقول الشركة إنه مجاني حتى 30 مستخدمًا، وتحتاج الفرق الأكبر رخصة مؤسسات."
          },
          {
            "q": "هل توجد نسخة مستضافة؟",
            "a": "لا، تذكر الشركة أنه ذاتي الاستضافة فقط."
          },
          {
            "q": "ماذا يحتاج؟",
            "a": "يحتاج البدء السريع إلى Docker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Archestra الفرق التي تريد مكانًا مضبوطًا لمحادثة الذكاء وأدوات MCP على خوادمها. أما التوجيه الفردي البسيط فتكفيه بوابة أخف."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/archestra-ai/archestra)، اطُّلع عليه في 2 يناير 2027.",
          "[الإصدار 1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)، اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي](https://archestra.ai)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (quickstart)](https://archestra.ai/docs/get-started/quickstart)، اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي (pricing)](https://archestra.ai/docs/get-started/pricing)، اطُّلع عليه في 2 يناير 2027.",
          "[المستودع وملف README (LICENSE.md)](https://github.com/archestra-ai/archestra/blob/main/LICENSE.md)، اطُّلع عليه في 2 يناير 2027.",
          "[سياسة الخصوصية](https://archestra.ai/privacy)، اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Onyx](/ar/power-local-llm/onyx-review): محادثة وبحث للفرق.",
          "[مراجعة LiteLLM](/ar/power-local-llm/litellm-review): وسيط لواجهات نماذج كثيرة.",
          "[مراجعة Bifrost](/ar/power-local-llm/bifrost-review): بوابة نماذج.",
          "[مقارنة موجّهات وبوابات النماذج المحلية](/ar/power-local-llm/local-llm-routers-gateways-compared): جدول مقارنة الفئة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://archestra.ai",
    "nugget": {
      "angle": "chat, model gateway, MCP servers and agents on one self-hosted platform",
      "fact": "Archestra combines a chat interface, an LLM gateway, an MCP registry and gateway, and agents with shared access rules in one self-hosted platform.",
      "sourceUrl": "https://github.com/archestra-ai/archestra",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/archestra-review-hero-ko.webp",
    "title": "Archestra 리뷰: 채팅, MCP, 에이전트를 하나의 플랫폼에서",
    "seoTitle": "Archestra 리뷰: 셀프 호스팅 AI 플랫폼",
    "intro": "Archestra는 팀을 위한 셀프 호스팅 AI 플랫폼입니다. 채팅 화면, 여러 모델 공급자를 잇는 게이트웨이, MCP 서버 레지스트리와 게이트웨이, 에이전트를 공통 접근 규칙으로 운영합니다. 최신 안정 버전은 2027년 1월 1일의 [1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)이며, 1월 2일에도 커밋이 있었습니다. 이 글은 [저장소](https://github.com/archestra-ai/archestra)와 [문서](https://archestra.ai/docs/get-started/quickstart)를 2027년 1월 2일에 확인해 작성했으며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Archestra 리뷰: 채팅, LLM 게이트웨이, MCP 레지스트리, 에이전트를 갖춘 셀프 호스팅 플랫폼. Ollama·vLLM 지원, AGPL-3.0, 30명까지 무료.",
    "twitterDescription": "Archestra: 채팅, LLM 게이트웨이, MCP, 에이전트를 한 플랫폼에서 직접 운영. AGPL-3.0.",
    "audience": "AI 채팅과 도구를 공통 규칙 아래 자체 서버에서 운영하려는 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Archestra 리뷰",
    "targetKeywords": [
      "Archestra 리뷰",
      "Archestra AI",
      "셀프 호스팅 MCP 게이트웨이",
      "LLM 게이트웨이",
      "MCP 레지스트리",
      "Archestra Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Docker",
      "Kubernetes",
      "Linux"
    ],
    "leadAnswerBlock": "**Archestra는 팀 채팅, 모델 게이트웨이, MCP 서버, 에이전트를 직접 운영하는 하나의 플랫폼에 모읍니다.** **클라우드 공급자뿐 아니라 Ollama, vLLM 같은 로컬 모델 서버에도 연결합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Archestra는 로컬 모델을 쓸 수 있습니까?",
        "answer": "예. 문서는 API 키가 필요 없는 Ollama와 vLLM, llama.cpp, LM Studio, SGLang 같은 OpenAI 호환 서버를 안내합니다.",
        "bullets": [
          "웹 채팅, LLM 프록시, MCP 게이트웨이를 한 번에 설치.",
          "통합 로그인, 역할, 가드레일, 비용 한도.",
          "AGPL-3.0이며 일부 기업용 파일은 별도 라이선스.",
          "개발사에 따르면 30명까지 무료."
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
        "label": "Archestra 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Archestra란?",
        "anchor": "what-is-archestra"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Archestra는 사람, 모델, MCP 도구를 공통 통제 아래 연결하는 셀프 호스팅 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "팀은 자체 서버에서 AI와 대화하고 연결된 도구를 쓰는 한 곳을 갖게 됩니다."
          }
        ],
        "items": [
          "유지 관리: 1.5.13은 2027년 1월 1일 자이므로 방치 프로젝트 경고는 필요 없습니다.",
          "지식: 커넥터가 검색에 자료를 공급해 문서를 답변에 활용합니다.",
          "빠른 시작은 Docker 명령 하나이며, 실제 사용 시 버전을 고정하십시오.",
          "에이전트: 채팅에서도, 트리거로도 시작할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 저장소와 문서를 바탕으로 합니다. 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Archestra 설치 전에 확인할 점",
        "content": "**버전을 고정하고, 설정을 마칠 때까지 포트는 로컬에 두며, 팀 규모에 맞는 라이선스를 확인하십시오.**",
        "items": [
          "빠른 시작은 Docker 소켓을 마운트해 컨테이너가 호스트를 폭넓게 제어할 수 있습니다.",
          "README에 따르면 `latest` 태그는 대개 릴리스 후보를 실행합니다.",
          "배포 이미지는 분석 전송이 기본으로 켜져 있으며 `ARCHESTRA_ANALYTICS=disabled`로 끕니다.",
          "일부 파일은 AGPL-3.0이 아닌 Archestra Enterprise 라이선스입니다.",
          "클라우드 공급자를 쓰면 입력이 해당 서비스로 전송됩니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-archestra",
        "title": "Archestra란?",
        "content": [
          "**Archestra는 모델, 도구, 에이전트를 중앙에서 관리해 접근과 지출을 한곳에서 통제합니다.** 개발사는 셀프 호스팅만 제공한다고 밝힙니다.",
          "회사는 Archestra Inc.이며, 웹사이트는 팀이 런던, 몬트리올, 바르샤바, 예레반에서 개발한다고 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**문서의 체험 방법은 3000 포트에 웹 앱을 여는 Docker 명령 하나입니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "빠른 시작(Docker)",
            "내용": "코드 상자의 명령"
          },
          {
            "항목": "최신 안정 버전",
            "내용": "[platform-v1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13)"
          },
          {
            "항목": "운영 환경 설정",
            "내용": "[빠른 시작 안내](https://archestra.ai/docs/get-started/quickstart)"
          },
          {
            "항목": "웹사이트",
            "내용": "[archestra.ai](https://archestra.ai)"
          },
          {
            "항목": "소스 코드",
            "내용": "[archestra-ai/archestra](https://github.com/archestra-ai/archestra), AGPL-3.0"
          }
        ],
        "note": "이 명령은 3000 포트를 내 컴퓨터에만 공개합니다. 별도의 데스크톱 도우미는 컴퓨터를 배포 환경에 연결하는 도구이며 독립 앱이 아닙니다.",
        "codeBlock": "docker run -p 127.0.0.1:3000:3000 -e ARCHESTRA_QUICKSTART=true -v /var/run/docker.sock:/var/run/docker.sock -v archestra-postgres-data:/var/lib/postgresql/data -v archestra-app-data:/app/data archestra/platform:latest"
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**다음 기능은 프로젝트 문서에 근거하며, 여기서 시험하지 않았습니다.**",
        "items": [
          "**채팅:** 모델과 연결 도구를 쓰는 웹 채팅.",
          "**LLM 게이트웨이:** 여러 공급자를 묶는 프록시와 비용 한도.",
          "**MCP:** 서버 레지스트리, 게이트웨이, 오케스트레이션.",
          "**에이전트:** 트리거로 시작할 수 있습니다.",
          "**통제:** 통합 로그인, 역할, 가드레일."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**플랫폼을 직접 운영하므로 저장 데이터는 자체 인프라에 남고, 모델 요청은 연결한 공급자에게 갑니다.** 로컬 모델 서버를 쓰면 내부망에 둘 수 있습니다.",
          "배포 이미지는 기본적으로 사용 분석을 보내며, 코드에는 오류 보고 기능이 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 문서에 근거한 내용입니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Onyx](/ko/power-local-llm/onyx-review)",
            "지원 환경": "Self-hosted, web",
            "가격 / 라이선스": "무료 + 유료 요금제 / MIT + Enterprise",
            "핵심 차이": "문서 검색과 커넥터가 있는 팀 채팅"
          },
          {
            "앱": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "지원 환경": "Self-hosted",
            "가격 / 라이선스": "무료 + 유료 요금제 / MIT",
            "핵심 차이": "공급자 라우팅에 집중한 LLM 프록시"
          },
          {
            "앱": "[Bifrost](/ko/power-local-llm/bifrost-review)",
            "지원 환경": "Self-hosted",
            "가격 / 라이선스": "무료 + 유료 요금제 / Apache-2.0",
            "핵심 차이": "장애 전환을 갖춘 빠른 LLM 게이트웨이"
          }
        ],
        "note": "채팅, MCP, 에이전트를 함께 원하면 Archestra를, 라우팅만 필요하면 전용 도구가 가볍습니다. 도구끼리 시험 비교하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "무료입니까?",
            "a": "개발사에 따르면 30명까지 무료이며, 더 큰 팀은 기업 라이선스가 필요합니다."
          },
          {
            "q": "호스팅 버전이 있습니까?",
            "a": "아니요, 개발사는 셀프 호스팅만 제공한다고 밝힙니다."
          },
          {
            "q": "무엇이 필요합니까?",
            "a": "빠른 시작에는 Docker가 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Archestra는 AI 채팅과 MCP 도구를 자체 서버에서 통제하며 모아 쓰려는 팀에 맞습니다. 개인의 단순 라우팅이라면 가벼운 게이트웨이로 충분합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/archestra-ai/archestra), 2027년 1월 2일 확인.",
          "[릴리스 1.5.13](https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13), 2027년 1월 2일 확인.",
          "[공식 웹사이트](https://archestra.ai), 2027년 1월 2일 확인.",
          "[문서 (quickstart)](https://archestra.ai/docs/get-started/quickstart), 2027년 1월 2일 확인.",
          "[공식 웹사이트 (pricing)](https://archestra.ai/docs/get-started/pricing), 2027년 1월 2일 확인.",
          "[저장소와 README (LICENSE.md)](https://github.com/archestra-ai/archestra/blob/main/LICENSE.md), 2027년 1월 2일 확인.",
          "[개인정보 처리방침](https://archestra.ai/privacy), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Onyx 리뷰](/ko/power-local-llm/onyx-review): 팀 채팅과 검색.",
          "[LiteLLM 리뷰](/ko/power-local-llm/litellm-review): 여러 모델 API 프록시.",
          "[Bifrost 리뷰](/ko/power-local-llm/bifrost-review): LLM 게이트웨이.",
          "[로컬 LLM 라우터·게이트웨이 비교](/ko/power-local-llm/local-llm-routers-gateways-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
