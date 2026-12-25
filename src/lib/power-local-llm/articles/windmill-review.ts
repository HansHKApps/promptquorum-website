// Windmill review — added 2026-12-25. Facts and sources: docs/name-search-facts/windmill.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://www.windmill.dev/",
    "nugget": {
      "angle": "local model URLs are blocked by default",
      "fact": "Windmill refuses AI base URLs that point to localhost or a private network, including Ollama or vLLM, unless ALLOW_PRIVATE_AI_BASE_URLS is set.",
      "sourceUrl": "https://www.windmill.dev/docs/core_concepts/ai_generation",
      "readDate": "2026-12-25"
    },
    "title": "Windmill Blocks Local Ollama URLs Until You Allow Them",
    "seoTitle": "Windmill Blocks Local Ollama URLs Until You Allow Them",
    "intro": "Windmill is a self-hostable platform from Windmill Labs for scripts, workflows, internal apps and AI agent steps. This review is based on the documentation, the GitHub repository and licence, security advisories and the pricing and privacy pages, read on 25 December 2026; PromptQuorum has not installed or tested Windmill.",
    "metaDescription": "Windmill refuses localhost and private AI endpoints by default. How to allow Ollama, replace the default admin login and check the free edition limits.",
    "twitterDescription": "Windmill refuses localhost and private AI endpoints by default. How to allow Ollama, replace the default admin login and check the free edition limits.",
    "audience": "Developers who want workflows and AI agent steps on their own server, using local models, and need to know the setup traps first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Windmill Review",
    "targetKeywords": [
      "windmill review",
      "windmill self hosted",
      "windmill ollama",
      "windmill allow private ai base urls",
      "windmill vs n8n",
      "windmill community edition limits"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Windmill runs your scripts as workflows, apps and AI agent steps on your own server.** **To use Ollama or another local model, you first have to allow its address with ALLOW_PRIVATE_AI_BASE_URLS.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Windmill use a local Ollama model?",
        "answer": "Yes, through the Custom AI provider, after you allow the private address with ALLOW_PRIVATE_AI_BASE_URLS.",
        "bullets": [
          "AGPLv3 source; official images also contain proprietary code.",
          "Docker Compose or Helm.",
          "Free edition has user and workspace limits."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Windmill",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Windmill?",
        "anchor": "what-is-windmill"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features and Local Models",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It, and Who Should Not",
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
            "text": "Windmill is a tool that turns pieces of code into automated workflows and small internal apps, with AI steps if you want them."
          },
          {
            "type": "plain-terms",
            "text": "You run a server with Docker, write or generate scripts in the browser and connect them into flows that run on a schedule or a trigger."
          }
        ],
        "items": [
          "Maintenance: version 1.921.0 was released on 25 December 2026, so no stale-project warning applies.",
          "Maker: Windmill Labs, Inc.",
          "Editions: free Community Edition, Windmill cloud and paid Enterprise.",
          "Languages: Python, TypeScript, Go, Bash, SQL and more."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Read on 25 December 2026; performance claims were not checked."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Windmill",
        "content": "**Change the login and decide which private addresses to allow.**",
        "items": [
          "Local models are blocked at first: the [AI documentation](https://www.windmill.dev/docs/core_concepts/ai_generation) says localhost and private-network addresses are refused. Set ALLOW_PRIVATE_AI_BASE_URLS on server and worker services, ideally to a list such as ollama.internal:11434 instead of true.",
          "Default superadmin login: the [self-hosting guide](https://www.windmill.dev/docs/advanced/self_host) says admin@windmill.dev / changeme stays active if you skip the last setup step. The Compose file publishes port 80.",
          "Free edition limits on the [pricing page](https://www.windmill.dev/pricing): 50 users, 3 workspaces, 4 groups, run details kept 30 days at most and no audit logs.",
          "Keep it updated: a [high-severity advisory](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) describes a DuckDB sandbox escape fixed in 1.782.0."
        ],
        "note": "Inside Docker, localhost means the container itself, so enter an Ollama address that server and workers can reach."
      },
      "overview": {
        "id": "what-is-windmill",
        "title": "What Is Windmill?",
        "content": [
          "**Windmill turns a script into a form, an API endpoint or a scheduled job, and chains scripts into flows.** It also has an app builder and AI agent steps that can call your scripts and MCP servers as tools.",
          "The code is on [GitHub](https://github.com/windmill-labs/windmill). Windmill Labs sells a hosted cloud and Enterprise licences; this review focuses on the free self-hosted route."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Self-hosting takes Docker and three configuration files.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[windmill.dev](https://www.windmill.dev/)"
          },
          {
            "Option": "Docker Compose",
            "How to get it": "curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml -o docker-compose.yml && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/Caddyfile -o Caddyfile && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/.env -o .env && docker compose up -d"
          },
          {
            "Option": "Kubernetes",
            "How to get it": "[Helm chart](https://github.com/windmill-labs/windmill-helm-charts)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/windmill-labs/windmill)"
          },
          {
            "Option": "Licence",
            "How to get it": "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Windmill](https://www.windmill.dev/privacy_policy)"
          }
        ],
        "note": "Open http://localhost and finish the setup wizard. The default stack starts several containers, including three workers capped at 2 GB each."
      },
      "features": {
        "id": "key-features",
        "title": "Features and Local Models",
        "content": [
          "**The list below comes from the documentation and README.**"
        ],
        "items": [
          "Visual flow editor, or workflows written in Python or TypeScript.",
          "[AI agent steps](https://www.windmill.dev/docs/core_concepts/ai_agents) with hosted providers or a Custom AI endpoint that speaks the OpenAI API.",
          "Schedules, webhooks, HTTP routes and event triggers, some of them paid.",
          "Every script gets an API endpoint.",
          "MCP server for coding assistants, and MCP servers as agent tools."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**When you self-host, workflows, job data and secrets sit in your own Postgres database.** Prompts go to whichever AI provider you configure; with a local endpoint they stay on your network.",
          "The [instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) says anonymous usage data is collected, including version, base URL, job and user counts, worker resources and feature usage such as AI model names."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum did not inspect network traffic or confirm what the telemetry switch changes."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It, and Who Should Not",
        "items": [
          "**Good fit:** developers who prefer real code over node-only automation.",
          "**Good fit:** small teams that want internal tools and agents on one server.",
          "**Think twice:** people without Docker or coding experience.",
          "**Think twice:** anyone planning to resell or embed it, which the licence restricts."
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
            "App": "[n8n](/power-local-llm/n8n-review)",
            "Platforms": "Self-hosted, web",
            "Price / license": "Freemium / fair-code",
            "Key difference": "Node-based automation with many connectors"
          },
          {
            "App": "[Activepieces](/power-local-llm/activepieces-review)",
            "Platforms": "Self-hosted, web",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Automation flows with a simpler builder"
          },
          {
            "App": "[Sim](/power-local-llm/sim-review)",
            "Platforms": "Self-hosted, web",
            "Price / license": "Freemium / Apache 2.0",
            "Key difference": "Canvas for building AI agents"
          }
        ],
        "note": "Check current terms on each project; none was tested against Windmill."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Windmill open source?",
            "a": "The source is AGPLv3 and Apache 2.0, with proprietary enterprise parts. The licence file says the official images also include non-public code."
          },
          {
            "q": "Do I need a commercial licence for internal use?",
            "a": "The licence says using the Community Edition as is inside your organization needs none. Reselling, offering it as a service or embedding it does."
          },
          {
            "q": "Does it run on Windows?",
            "a": "The documented route on Windows is Docker. Native Windows workers are listed as not part of the free edition."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Windmill is a strong choice if your automations are really code and you want them on your own hardware. Before connecting a local model, allow only the addresses you need, and replace the default login before anyone else can reach the server."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Windmill self-hosting](https://www.windmill.dev/docs/advanced/self_host) — install and first login",
          "[Windmill AI providers](https://www.windmill.dev/docs/core_concepts/ai_generation) — local endpoints and the private address block",
          "[Windmill AI agents](https://www.windmill.dev/docs/core_concepts/ai_agents) — agent steps and providers",
          "[Windmill pricing](https://www.windmill.dev/pricing) — editions and limits",
          "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE) — licence terms",
          "[Instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) — what usage data is listed",
          "[GHSA-2jfj-x8j7-7mfh](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) — sandbox advisory",
          "[Windmill 1.921.0](https://github.com/windmill-labs/windmill/releases/tag/v1.921.0) — release",
          "[Windmill privacy policy](https://www.windmill.dev/privacy_policy) — company and data handling"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[n8n Review](/power-local-llm/n8n-review) — node-based automation you can self-host.",
          "[Activepieces Review](/power-local-llm/activepieces-review) — a simpler flow builder.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Windmill Blocks Local Ollama URLs Until You Allow Them",
      "description": "Windmill refuses localhost and private AI endpoints by default. How to allow Ollama, replace the default admin login and check the free edition limits.",
      "url": "https://www.promptquorum.com/power-local-llm/windmill-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who self-host workflows and AI agent steps"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Windmill",
          "url": "https://www.windmill.dev/",
          "operatingSystem": "Docker on macOS, Windows, Linux; Kubernetes",
          "softwareVersion": "1.921.0"
        },
        {
          "@type": "Thing",
          "name": "Workflow automation"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/windmill-review"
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
          "name": "Windmill Review",
          "item": "https://www.promptquorum.com/power-local-llm/windmill-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Windmill sperrt lokale Ollama-URLs bis zur Freigabe",
    "seoTitle": "Windmill sperrt lokale Ollama-URLs bis zur Freigabe",
    "intro": "Windmill ist eine selbst hostbare Plattform von Windmill Labs für Skripte, Workflows, interne Apps und KI-Agentenschritte. Dieser Testbericht stützt sich auf Dokumentation, GitHub-Repository und Lizenz, Sicherheitsmeldungen sowie Preis- und Datenschutzseiten, gelesen am 25. Dezember 2026; PromptQuorum hat Windmill nicht installiert oder getestet.",
    "metaDescription": "Windmill lehnt localhost und private KI-Endpunkte zunächst ab. So geben Sie Ollama frei, ändern den Standard-Login und prüfen die Gratis-Grenzen.",
    "twitterDescription": "Windmill lehnt localhost und private KI-Endpunkte zunächst ab. So geben Sie Ollama frei, ändern den Standard-Login und prüfen die Gratis-Grenzen.",
    "audience": "Für Entwickler, die Workflows und Agentenschritte mit lokalen Modellen auf dem eigenen Server wollen und vorher die Stolperfallen kennen müssen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Windmill Test",
    "targetKeywords": [
      "windmill test",
      "windmill selbst hosten",
      "windmill ollama",
      "windmill private ki url freigeben",
      "windmill vs n8n",
      "windmill community edition grenzen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Windmill führt Ihre Skripte als Workflows, Apps und KI-Agentenschritte auf dem eigenen Server aus.** **Für Ollama oder ein anderes lokales Modell müssen Sie dessen Adresse zuerst mit ALLOW_PRIVATE_AI_BASE_URLS freigeben.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Windmill ein lokales Ollama-Modell nutzen?",
        "answer": "Ja, über den Anbieter Custom AI, nachdem Sie die private Adresse mit ALLOW_PRIVATE_AI_BASE_URLS freigegeben haben.",
        "bullets": [
          "AGPLv3-Quellcode; die offiziellen Images enthalten auch proprietären Code.",
          "Docker Compose oder Helm.",
          "Die Gratisausgabe begrenzt Nutzer und Workspaces."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Windmill installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Windmill?",
        "anchor": "what-is-windmill"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen und lokale Modelle",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt und für wen nicht",
        "anchor": "who-should-use"
      },
      {
        "label": "Konkurrenz und Alternativen",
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
            "text": "Windmill macht aus Codestücken automatisierte Abläufe und kleine interne Apps, auf Wunsch mit KI-Schritten."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten einen Server mit Docker, schreiben oder erzeugen Skripte im Browser und verbinden sie zu Abläufen, die nach Zeitplan oder Auslöser laufen."
          }
        ],
        "items": [
          "Pflege: Version 1.921.0 erschien am 25. Dezember 2026, daher gilt keine Warnung vor einem verwaisten Projekt.",
          "Hersteller: Windmill Labs, Inc.",
          "Varianten: kostenlose Community Edition, Windmill-Cloud und bezahltes Enterprise.",
          "Sprachen: Python, TypeScript, Go, Bash, SQL und weitere."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Gelesen am 25. Dezember 2026; Leistungsangaben wurden nicht geprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Windmill installieren",
        "content": "**Ändern Sie den Login und legen Sie fest, welche privaten Adressen erlaubt sind.**",
        "items": [
          "Lokale Modelle sind zunächst gesperrt: Laut [KI-Dokumentation](https://www.windmill.dev/docs/core_concepts/ai_generation) werden localhost und private Netzadressen abgelehnt. Setzen Sie ALLOW_PRIVATE_AI_BASE_URLS bei Server- und Worker-Diensten, am besten als Liste wie ollama.internal:11434 statt true.",
          "Standard-Superadmin: Laut [Anleitung](https://www.windmill.dev/docs/advanced/self_host) bleibt admin@windmill.dev / changeme aktiv, wenn Sie den letzten Einrichtungsschritt überspringen. Die Compose-Datei öffnet Port 80.",
          "Grenzen der Gratisausgabe laut [Preisseite](https://www.windmill.dev/pricing): 50 Nutzer, 3 Workspaces, 4 Gruppen, Laufdetails höchstens 30 Tage und keine Audit-Logs.",
          "Aktuell halten: Eine [Meldung mit hohem Schweregrad](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) beschreibt einen Ausbruch aus der DuckDB-Sandbox, behoben in 1.782.0."
        ],
        "note": "Innerhalb von Docker meint localhost den Container selbst; tragen Sie eine Ollama-Adresse ein, die Server und Worker erreichen."
      },
      "overview": {
        "id": "what-is-windmill",
        "title": "Was ist Windmill?",
        "content": [
          "**Windmill macht aus einem Skript ein Formular, einen API-Endpunkt oder einen geplanten Job und verkettet Skripte zu Abläufen.** Dazu kommen ein App-Baukasten und KI-Agentenschritte, die Ihre Skripte und MCP-Server als Werkzeuge nutzen.",
          "Der Code liegt auf [GitHub](https://github.com/windmill-labs/windmill). Windmill Labs verkauft eine Cloud und Enterprise-Lizenzen; dieser Bericht behandelt den kostenlosen Eigenbetrieb."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Zum Selbsthosten braucht es Docker und drei Konfigurationsdateien.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Website",
            "Bezugsweg": "[windmill.dev](https://www.windmill.dev/)"
          },
          {
            "Option": "Docker Compose",
            "Bezugsweg": "curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml -o docker-compose.yml && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/Caddyfile -o Caddyfile && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/.env -o .env && docker compose up -d"
          },
          {
            "Option": "Kubernetes",
            "Bezugsweg": "[Helm chart](https://github.com/windmill-labs/windmill-helm-charts)"
          },
          {
            "Option": "Quellcode",
            "Bezugsweg": "[GitHub](https://github.com/windmill-labs/windmill)"
          },
          {
            "Option": "Lizenz",
            "Bezugsweg": "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezugsweg": "[Windmill](https://www.windmill.dev/privacy_policy)"
          }
        ],
        "note": "Öffnen Sie http://localhost und schließen Sie den Einrichtungsassistenten ab. Der Standard-Stack startet mehrere Container, darunter drei Worker mit je höchstens 2 GB."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und lokale Modelle",
        "content": [
          "**Die folgende Liste stammt aus Dokumentation und README.**"
        ],
        "items": [
          "Visueller Ablaufeditor oder Workflows in Python und TypeScript.",
          "[KI-Agentenschritte](https://www.windmill.dev/docs/core_concepts/ai_agents) mit gehosteten Anbietern oder einem Custom-AI-Endpunkt mit OpenAI-API.",
          "Zeitpläne, Webhooks, HTTP-Routen und Ereignisauslöser, teils kostenpflichtig.",
          "Jedes Skript erhält einen API-Endpunkt.",
          "MCP-Server für Coding-Assistenten und MCP-Server als Agentenwerkzeuge."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Beim Selbsthosting liegen Workflows, Jobdaten und Geheimnisse in Ihrer eigenen Postgres-Datenbank.** Prompts gehen an den eingestellten KI-Anbieter; mit lokalem Endpunkt bleiben sie im eigenen Netz.",
          "Laut [Quelltext der Instanzeinstellungen](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) werden anonyme Nutzungsdaten erhoben, darunter Version, Basis-URL, Job- und Nutzerzahlen, Worker-Ressourcen und Funktionsnutzung wie KI-Modellnamen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzverkehr untersucht noch geprüft, was der Telemetrie-Schalter ändert."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt und für wen nicht",
        "items": [
          "**Passt:** Entwickler, die echten Code reiner Knoten-Automatisierung vorziehen.",
          "**Passt:** Kleine Teams, die interne Werkzeuge und Agenten auf einem Server wollen.",
          "**Eher nicht:** Wer weder Docker noch Programmieren kennt.",
          "**Eher nicht:** Wer es weiterverkaufen oder einbetten will; das schränkt die Lizenz ein."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[n8n](/de/power-local-llm/n8n-review)",
            "Plattformen": "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / Fair-Code",
            "Wichtigster Unterschied": "Knotenbasierte Automatisierung mit vielen Konnektoren"
          },
          {
            "App": "[Activepieces](/de/power-local-llm/activepieces-review)",
            "Plattformen": "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Automatisierungen mit einfacherem Baukasten"
          },
          {
            "App": "[Sim](/de/power-local-llm/sim-review)",
            "Plattformen": "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / Apache 2.0",
            "Wichtigster Unterschied": "Canvas zum Bauen von KI-Agenten"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen je Projekt; keines wurde gegen Windmill getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Windmill Open Source?",
            "a": "Der Quellcode steht unter AGPLv3 und Apache 2.0, mit proprietären Enterprise-Teilen. Laut Lizenzdatei enthalten die offiziellen Images auch nicht öffentlichen Code."
          },
          {
            "q": "Brauche ich für die interne Nutzung eine kommerzielle Lizenz?",
            "a": "Laut Lizenz braucht die unveränderte Community Edition innerhalb der eigenen Organisation keine. Weiterverkauf, Angebot als Dienst oder Einbettung schon."
          },
          {
            "q": "Läuft es unter Windows?",
            "a": "Der dokumentierte Weg unter Windows ist Docker. Native Windows-Worker gehören laut Preisseite nicht zur Gratisausgabe."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Windmill passt gut, wenn Ihre Automatisierungen eigentlich Code sind und auf eigener Hardware laufen sollen. Geben Sie vor dem Anbinden eines lokalen Modells nur die nötigen Adressen frei und ersetzen Sie den Standard-Login, bevor andere den Server erreichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Windmill self-hosting](https://www.windmill.dev/docs/advanced/self_host) — Installation und erste Anmeldung",
          "[Windmill AI providers](https://www.windmill.dev/docs/core_concepts/ai_generation) — lokale Endpunkte und Adresssperre",
          "[Windmill AI agents](https://www.windmill.dev/docs/core_concepts/ai_agents) — Agentenschritte und Anbieter",
          "[Windmill pricing](https://www.windmill.dev/pricing) — Varianten und Grenzen",
          "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE) — Lizenzbedingungen",
          "[Instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) — genannte Nutzungsdaten",
          "[GHSA-2jfj-x8j7-7mfh](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) — Sandbox-Meldung",
          "[Windmill 1.921.0](https://github.com/windmill-labs/windmill/releases/tag/v1.921.0) — Version",
          "[Windmill privacy policy](https://www.windmill.dev/privacy_policy) — Unternehmen und Datenumgang"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[n8n Test](/de/power-local-llm/n8n-review) — knotenbasierte Automatisierung zum Selbsthosten.",
          "[Activepieces Test](/de/power-local-llm/activepieces-review) — ein einfacherer Ablaufbaukasten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Windmill bloque par défaut les URL Ollama locales",
    "seoTitle": "Windmill bloque par défaut les URL Ollama locales",
    "intro": "Windmill est une plateforme auto-hébergeable de Windmill Labs pour scripts, workflows, applications internes et étapes d’agents IA. Cet avis s’appuie sur la documentation, le dépôt GitHub et la licence, les alertes de sécurité et les pages de tarifs et de confidentialité, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Windmill.",
    "metaDescription": "Windmill refuse d’abord localhost et les points d’accès IA privés. Autorisez Ollama, remplacez le compte admin par défaut et vérifiez l’offre gratuite.",
    "twitterDescription": "Windmill refuse d’abord localhost et les points d’accès IA privés. Autorisez Ollama, remplacez le compte admin par défaut et vérifiez l’offre gratuite.",
    "audience": "Développeurs qui veulent des workflows et agents avec des modèles locaux sur leur serveur et doivent connaître les pièges avant de commencer.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis sur Windmill",
    "targetKeywords": [
      "avis windmill",
      "windmill auto-hébergé",
      "windmill ollama",
      "windmill autoriser url ia privées",
      "windmill vs n8n",
      "windmill limites community edition"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Windmill exécute vos scripts comme workflows, applications et étapes d’agents IA sur votre serveur.** **Pour utiliser Ollama ou un autre modèle local, autorisez d’abord son adresse avec ALLOW_PRIVATE_AI_BASE_URLS.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Windmill peut-il utiliser un modèle Ollama local ?",
        "answer": "Oui, via le fournisseur Custom AI, après avoir autorisé l’adresse privée avec ALLOW_PRIVATE_AI_BASE_URLS.",
        "bullets": [
          "Source AGPLv3 ; les images officielles contiennent aussi du code propriétaire.",
          "Docker Compose ou Helm.",
          "L’édition gratuite limite utilisateurs et espaces de travail."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Windmill",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Windmill ?",
        "anchor": "what-is-windmill"
      },
      {
        "label": "L’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions et modèles locaux",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui, et pour qui non",
        "anchor": "who-should-use"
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
            "text": "Windmill transforme des morceaux de code en workflows automatisés et petites applications internes, avec des étapes d’IA au besoin."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un serveur avec Docker, écrivez ou générez des scripts dans le navigateur et les reliez en flux déclenchés par horaire ou événement."
          }
        ],
        "items": [
          "Maintenance : la version 1.921.0 date du 25 décembre 2026, aucun avertissement de projet abandonné.",
          "Éditeur : Windmill Labs, Inc.",
          "Éditions : Community Edition gratuite, cloud Windmill et Enterprise payante.",
          "Langages : Python, TypeScript, Go, Bash, SQL et d’autres."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lu le 25 décembre 2026 ; les annonces de performance n’ont pas été vérifiées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Windmill",
        "content": "**Changez l’identifiant et décidez quelles adresses privées autoriser.**",
        "items": [
          "Les modèles locaux sont d’abord bloqués : la [documentation IA](https://www.windmill.dev/docs/core_concepts/ai_generation) indique que localhost et les adresses de réseau privé sont refusées. Définissez ALLOW_PRIVATE_AI_BASE_URLS sur les services serveur et workers, de préférence une liste comme ollama.internal:11434 plutôt que true.",
          "Superadmin par défaut : selon le [guide](https://www.windmill.dev/docs/advanced/self_host), admin@windmill.dev / changeme reste actif si vous sautez la dernière étape. Le fichier Compose publie le port 80.",
          "Limites de l’offre gratuite sur la [page des tarifs](https://www.windmill.dev/pricing) : 50 utilisateurs, 3 espaces de travail, 4 groupes, détails d’exécution gardés 30 jours au plus et pas de journaux d’audit.",
          "Mettez à jour : une [alerte de gravité élevée](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) décrit une sortie du bac à sable DuckDB, corrigée en 1.782.0."
        ],
        "note": "Dans Docker, localhost désigne le conteneur lui-même : saisissez une adresse Ollama que le serveur et les workers peuvent joindre."
      },
      "overview": {
        "id": "what-is-windmill",
        "title": "Qu’est-ce que Windmill ?",
        "content": [
          "**Windmill transforme un script en formulaire, point d’API ou tâche planifiée, et enchaîne les scripts en flux.** Il ajoute un créateur d’applications et des étapes d’agents IA qui utilisent vos scripts et serveurs MCP comme outils.",
          "Le code est sur [GitHub](https://github.com/windmill-labs/windmill). Windmill Labs vend un cloud et des licences Enterprise ; cet avis porte sur l’auto-hébergement gratuit."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "L’obtenir",
        "content": [
          "**L’auto-hébergement demande Docker et trois fichiers de configuration.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[windmill.dev](https://www.windmill.dev/)"
          },
          {
            "Option": "Docker Compose",
            "Comment l’obtenir": "curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml -o docker-compose.yml && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/Caddyfile -o Caddyfile && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/.env -o .env && docker compose up -d"
          },
          {
            "Option": "Kubernetes",
            "Comment l’obtenir": "[Helm chart](https://github.com/windmill-labs/windmill-helm-charts)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/windmill-labs/windmill)"
          },
          {
            "Option": "Licence",
            "Comment l’obtenir": "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[Windmill](https://www.windmill.dev/privacy_policy)"
          }
        ],
        "note": "Ouvrez http://localhost et terminez l’assistant. La pile par défaut lance plusieurs conteneurs, dont trois workers limités à 2 Go chacun."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et modèles locaux",
        "content": [
          "**La liste suivante vient de la documentation et du README.**"
        ],
        "items": [
          "Éditeur de flux visuel, ou workflows écrits en Python ou TypeScript.",
          "[Étapes d’agents IA](https://www.windmill.dev/docs/core_concepts/ai_agents) avec des fournisseurs hébergés ou un point d’accès Custom AI compatible OpenAI.",
          "Planifications, webhooks, routes HTTP et déclencheurs d’événements, certains payants.",
          "Chaque script reçoit un point d’API.",
          "Serveur MCP pour assistants de code, et serveurs MCP comme outils d’agent."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**En auto-hébergement, workflows, données de tâches et secrets restent dans votre base Postgres.** Les prompts vont au fournisseur IA configuré ; avec un point d’accès local, ils restent sur votre réseau.",
          "Le [code des réglages d’instance](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) indique que des données d’usage anonymes sont collectées : version, URL de base, nombres de tâches et d’utilisateurs, ressources des workers et usage des fonctions, dont les noms de modèles IA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas inspecté le trafic réseau ni vérifié l’effet du réglage de télémétrie."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui, et pour qui non",
        "items": [
          "**Adapté :** les développeurs qui préfèrent du vrai code à l’automatisation par nœuds seuls.",
          "**Adapté :** les petites équipes qui veulent outils internes et agents sur un serveur.",
          "**À réfléchir :** sans expérience de Docker ni du code.",
          "**À réfléchir :** pour revendre ou intégrer le produit, ce que la licence restreint."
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
            "Application": "[n8n](/fr/power-local-llm/n8n-review)",
            "Plateformes": "Auto-hébergé, web",
            "Prix / licence": "Freemium / fair-code",
            "Différence principale": "Automatisation par nœuds avec de nombreux connecteurs"
          },
          {
            "Application": "[Activepieces](/fr/power-local-llm/activepieces-review)",
            "Plateformes": "Auto-hébergé, web",
            "Prix / licence": "Freemium / noyau MIT",
            "Différence principale": "Flux d’automatisation au créateur plus simple"
          },
          {
            "Application": "[Sim](/fr/power-local-llm/sim-review)",
            "Plateformes": "Auto-hébergé, web",
            "Prix / licence": "Freemium / Apache 2.0",
            "Différence principale": "Canevas pour construire des agents IA"
          }
        ],
        "note": "Vérifiez les conditions actuelles de chaque projet ; aucun n’a été testé face à Windmill."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Windmill est-il open source ?",
            "a": "Le code est sous AGPLv3 et Apache 2.0, avec des parties Enterprise propriétaires. La licence précise que les images officielles contiennent aussi du code non public."
          },
          {
            "q": "Faut-il une licence commerciale pour un usage interne ?",
            "a": "Selon la licence, la Community Edition utilisée telle quelle dans votre organisation n’en demande pas. La revente, l’offre en service ou l’intégration, si."
          },
          {
            "q": "Fonctionne-t-il sous Windows ?",
            "a": "La voie documentée sous Windows est Docker. Les workers Windows natifs ne font pas partie de l’offre gratuite."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Windmill convient si vos automatisations sont surtout du code et doivent tourner chez vous. Avant de brancher un modèle local, n’autorisez que les adresses nécessaires et remplacez l’identifiant par défaut avant que d’autres accèdent au serveur."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Windmill self-hosting](https://www.windmill.dev/docs/advanced/self_host) — installation et première connexion",
          "[Windmill AI providers](https://www.windmill.dev/docs/core_concepts/ai_generation) — points d’accès locaux et blocage d’adresses",
          "[Windmill AI agents](https://www.windmill.dev/docs/core_concepts/ai_agents) — étapes d’agents et fournisseurs",
          "[Windmill pricing](https://www.windmill.dev/pricing) — éditions et limites",
          "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE) — conditions de licence",
          "[Instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) — données d’usage citées",
          "[GHSA-2jfj-x8j7-7mfh](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) — alerte sur le bac à sable",
          "[Windmill 1.921.0](https://github.com/windmill-labs/windmill/releases/tag/v1.921.0) — version",
          "[Windmill privacy policy](https://www.windmill.dev/privacy_policy) — entreprise et traitement des données"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur n8n](/fr/power-local-llm/n8n-review) — automatisation par nœuds à héberger soi-même.",
          "[Avis sur Activepieces](/fr/power-local-llm/activepieces-review) — un créateur de flux plus simple.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Windmill bloquea por defecto las URL locales de Ollama",
    "seoTitle": "Windmill bloquea por defecto las URL locales de Ollama",
    "intro": "Windmill es una plataforma autoalojable de Windmill Labs para scripts, flujos de trabajo, aplicaciones internas y pasos con agentes de IA. Este análisis se basa en la documentación, el repositorio de GitHub y su licencia, los avisos de seguridad y las páginas de precios y privacidad, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Windmill.",
    "metaDescription": "Windmill rechaza al principio localhost y endpoints privados de IA. Cómo permitir Ollama, cambiar el usuario admin y revisar los límites gratuitos.",
    "twitterDescription": "Windmill rechaza al principio localhost y endpoints privados de IA. Cómo permitir Ollama, cambiar el usuario admin y revisar los límites gratuitos.",
    "audience": "Desarrolladores que quieren flujos y agentes con modelos locales en su servidor y necesitan conocer antes las trampas de la configuración.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de Windmill",
    "targetKeywords": [
      "windmill análisis",
      "windmill autoalojado",
      "windmill ollama",
      "windmill permitir url privadas ia",
      "windmill vs n8n",
      "windmill límites community edition"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Windmill ejecuta tus scripts como flujos, aplicaciones y pasos de agentes de IA en tu servidor.** **Para usar Ollama u otro modelo local, primero debes permitir su dirección con ALLOW_PRIVATE_AI_BASE_URLS.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Windmill usar un modelo local de Ollama?",
        "answer": "Sí, con el proveedor Custom AI, tras permitir la dirección privada con ALLOW_PRIVATE_AI_BASE_URLS.",
        "bullets": [
          "Código AGPLv3; las imágenes oficiales incluyen además código propietario.",
          "Docker Compose o Helm.",
          "La edición gratuita limita usuarios y espacios de trabajo."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Windmill",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Windmill?",
        "anchor": "what-is-windmill"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones y modelos locales",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién sí y para quién no",
        "anchor": "who-should-use"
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
            "text": "Windmill convierte fragmentos de código en flujos automáticos y pequeñas aplicaciones internas, con pasos de IA si los quieres."
          },
          {
            "type": "plain-terms",
            "text": "Arrancas un servidor con Docker, escribes o generas scripts en el navegador y los unes en flujos que se ejecutan por horario o por un evento."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.921.0 salió el 25 de diciembre de 2026, así que no hay aviso de proyecto abandonado.",
          "Fabricante: Windmill Labs, Inc.",
          "Ediciones: Community Edition gratuita, nube de Windmill y Enterprise de pago.",
          "Lenguajes: Python, TypeScript, Go, Bash, SQL y otros."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Leído el 25 de diciembre de 2026; no se comprobaron las cifras de rendimiento."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Windmill",
        "content": "**Cambia el acceso y decide qué direcciones privadas permitir.**",
        "items": [
          "Los modelos locales están bloqueados al principio: la [documentación de IA](https://www.windmill.dev/docs/core_concepts/ai_generation) dice que se rechazan localhost y las direcciones de redes privadas. Define ALLOW_PRIVATE_AI_BASE_URLS en los servicios de servidor y workers, mejor con una lista como ollama.internal:11434 que con true.",
          "Superadministrador por defecto: según la [guía](https://www.windmill.dev/docs/advanced/self_host), admin@windmill.dev / changeme sigue activo si saltas el último paso. El archivo Compose publica el puerto 80.",
          "Límites gratuitos en la [página de precios](https://www.windmill.dev/pricing): 50 usuarios, 3 espacios de trabajo, 4 grupos, detalles de ejecución como máximo 30 días y sin registros de auditoría.",
          "Actualiza: un [aviso de gravedad alta](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) describe un escape del sandbox de DuckDB, corregido en 1.782.0."
        ],
        "note": "Dentro de Docker, localhost es el propio contenedor: indica una dirección de Ollama a la que lleguen servidor y workers."
      },
      "overview": {
        "id": "what-is-windmill",
        "title": "¿Qué es Windmill?",
        "content": [
          "**Windmill convierte un script en formulario, endpoint de API o tarea programada, y encadena scripts en flujos.** Además tiene un creador de aplicaciones y pasos de agentes de IA que usan tus scripts y servidores MCP como herramientas.",
          "El código está en [GitHub](https://github.com/windmill-labs/windmill). Windmill Labs vende una nube y licencias Enterprise; este análisis trata el autoalojamiento gratuito."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Autoalojarlo requiere Docker y tres archivos de configuración.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[windmill.dev](https://www.windmill.dev/)"
          },
          {
            "Opción": "Docker Compose",
            "Cómo obtenerlo": "curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml -o docker-compose.yml && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/Caddyfile -o Caddyfile && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/.env -o .env && docker compose up -d"
          },
          {
            "Opción": "Kubernetes",
            "Cómo obtenerlo": "[Helm chart](https://github.com/windmill-labs/windmill-helm-charts)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/windmill-labs/windmill)"
          },
          {
            "Opción": "Licencia",
            "Cómo obtenerlo": "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[Windmill](https://www.windmill.dev/privacy_policy)"
          }
        ],
        "note": "Abre http://localhost y completa el asistente. La pila por defecto arranca varios contenedores, incluidos tres workers limitados a 2 GB cada uno."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y modelos locales",
        "content": [
          "**La lista siguiente procede de la documentación y del README.**"
        ],
        "items": [
          "Editor visual de flujos, o flujos escritos en Python o TypeScript.",
          "[Pasos de agentes de IA](https://www.windmill.dev/docs/core_concepts/ai_agents) con proveedores alojados o un endpoint Custom AI compatible con OpenAI.",
          "Horarios, webhooks, rutas HTTP y disparadores de eventos, algunos de pago.",
          "Cada script obtiene un endpoint de API.",
          "Servidor MCP para asistentes de código y servidores MCP como herramientas del agente."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Si lo autoalojas, los flujos, los datos de ejecución y los secretos están en tu propia base Postgres.** Los prompts van al proveedor de IA que configures; con un endpoint local se quedan en tu red.",
          "El [código de los ajustes de la instancia](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) indica que se recogen datos de uso anónimos: versión, URL base, número de tareas y usuarios, recursos de los workers y uso de funciones, como los nombres de modelos de IA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no inspeccionó el tráfico de red ni comprobó qué cambia el interruptor de telemetría."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién sí y para quién no",
        "items": [
          "**Encaja:** desarrolladores que prefieren código real a la automatización solo por nodos.",
          "**Encaja:** equipos pequeños que quieren herramientas internas y agentes en un servidor.",
          "**Piénsalo:** quien no conozca Docker ni programación.",
          "**Piénsalo:** quien quiera revenderlo o integrarlo, algo que la licencia restringe."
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
            "Aplicación": "[n8n](/es/power-local-llm/n8n-review)",
            "Plataformas": "Autoalojado, web",
            "Precio / licencia": "Freemium / fair-code",
            "Diferencia principal": "Automatización por nodos con muchos conectores"
          },
          {
            "Aplicación": "[Activepieces](/es/power-local-llm/activepieces-review)",
            "Plataformas": "Autoalojado, web",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Flujos de automatización con un creador más sencillo"
          },
          {
            "Aplicación": "[Sim](/es/power-local-llm/sim-review)",
            "Plataformas": "Autoalojado, web",
            "Precio / licencia": "Freemium / Apache 2.0",
            "Diferencia principal": "Lienzo para construir agentes de IA"
          }
        ],
        "note": "Revisa las condiciones actuales de cada proyecto; ninguno se probó frente a Windmill."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Windmill es de código abierto?",
            "a": "El código es AGPLv3 y Apache 2.0, con partes Enterprise propietarias. La licencia indica que las imágenes oficiales incluyen también código no público."
          },
          {
            "q": "¿Necesito licencia comercial para uso interno?",
            "a": "Según la licencia, usar la Community Edition tal cual dentro de tu organización no la requiere. Revenderla, ofrecerla como servicio o integrarla, sí."
          },
          {
            "q": "¿Funciona en Windows?",
            "a": "La vía documentada en Windows es Docker. Los workers nativos de Windows no forman parte de la edición gratuita."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Windmill es una buena opción si tus automatizaciones son en realidad código y quieres ejecutarlas en tu equipo. Antes de conectar un modelo local, permite solo las direcciones necesarias y cambia el acceso por defecto antes de que otros lleguen al servidor."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Windmill self-hosting](https://www.windmill.dev/docs/advanced/self_host) — instalación y primer acceso",
          "[Windmill AI providers](https://www.windmill.dev/docs/core_concepts/ai_generation) — endpoints locales y bloqueo de direcciones",
          "[Windmill AI agents](https://www.windmill.dev/docs/core_concepts/ai_agents) — pasos de agentes y proveedores",
          "[Windmill pricing](https://www.windmill.dev/pricing) — ediciones y límites",
          "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE) — condiciones de licencia",
          "[Instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) — datos de uso indicados",
          "[GHSA-2jfj-x8j7-7mfh](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) — aviso del sandbox",
          "[Windmill 1.921.0](https://github.com/windmill-labs/windmill/releases/tag/v1.921.0) — versión",
          "[Windmill privacy policy](https://www.windmill.dev/privacy_policy) — empresa y tratamiento de datos"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de n8n](/es/power-local-llm/n8n-review) — automatización por nodos autoalojable.",
          "[Análisis de Activepieces](/es/power-local-llm/activepieces-review) — un creador de flujos más sencillo.",
          "[Directorio de apps de IA local](/es/directory) — todas las herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Windmill bloqueia URLs locais do Ollama por padrão",
    "seoTitle": "Windmill bloqueia URLs locais do Ollama por padrão",
    "intro": "O Windmill é uma plataforma auto-hospedável da Windmill Labs para scripts, fluxos de trabalho, apps internos e etapas com agentes de IA. Esta análise se baseia na documentação, no repositório do GitHub e na licença, em avisos de segurança e nas páginas de preços e privacidade, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Windmill.",
    "metaDescription": "O Windmill recusa de início localhost e endpoints privados de IA. Veja como liberar o Ollama, trocar o login admin e conferir os limites gratuitos.",
    "twitterDescription": "O Windmill recusa de início localhost e endpoints privados de IA. Veja como liberar o Ollama, trocar o login admin e conferir os limites gratuitos.",
    "audience": "Desenvolvedores que querem fluxos e agentes com modelos locais no próprio servidor e precisam conhecer antes as armadilhas da configuração.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Windmill",
    "targetKeywords": [
      "windmill análise",
      "windmill auto-hospedado",
      "windmill ollama",
      "windmill liberar url privada ia",
      "windmill vs n8n",
      "windmill limites community edition"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Windmill executa seus scripts como fluxos, apps e etapas de agentes de IA no seu servidor.** **Para usar o Ollama ou outro modelo local, primeiro libere o endereço com ALLOW_PRIVATE_AI_BASE_URLS.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Windmill usa um modelo local do Ollama?",
        "answer": "Sim, pelo provedor Custom AI, depois de liberar o endereço privado com ALLOW_PRIVATE_AI_BASE_URLS.",
        "bullets": [
          "Código AGPLv3; as imagens oficiais também contêm código proprietário.",
          "Docker Compose ou Helm.",
          "A edição gratuita limita usuários e workspaces."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Windmill",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Windmill?",
        "anchor": "what-is-windmill"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos e modelos locais",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve e para quem não",
        "anchor": "who-should-use"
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
            "text": "O Windmill transforma trechos de código em fluxos automáticos e pequenos apps internos, com etapas de IA se você quiser."
          },
          {
            "type": "plain-terms",
            "text": "Você sobe um servidor com Docker, escreve ou gera scripts no navegador e os liga em fluxos que rodam por agenda ou por gatilho."
          }
        ],
        "items": [
          "Manutenção: a versão 1.921.0 saiu em 25 de dezembro de 2026, então não há aviso de projeto parado.",
          "Fabricante: Windmill Labs, Inc.",
          "Edições: Community Edition gratuita, nuvem Windmill e Enterprise paga.",
          "Linguagens: Python, TypeScript, Go, Bash, SQL e outras."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lido em 25 de dezembro de 2026; alegações de desempenho não foram verificadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Windmill",
        "content": "**Troque o login e decida quais endereços privados liberar.**",
        "items": [
          "Modelos locais começam bloqueados: a [documentação de IA](https://www.windmill.dev/docs/core_concepts/ai_generation) diz que localhost e endereços de rede privada são recusados. Defina ALLOW_PRIVATE_AI_BASE_URLS nos serviços de servidor e workers, de preferência com uma lista como ollama.internal:11434 em vez de true.",
          "Superadmin padrão: segundo o [guia](https://www.windmill.dev/docs/advanced/self_host), admin@windmill.dev / changeme continua ativo se você pular a última etapa. O arquivo Compose publica a porta 80.",
          "Limites gratuitos na [página de preços](https://www.windmill.dev/pricing): 50 usuários, 3 workspaces, 4 grupos, detalhes de execução por no máximo 30 dias e sem logs de auditoria.",
          "Mantenha atualizado: um [aviso de gravidade alta](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) descreve um escape do sandbox do DuckDB, corrigido na 1.782.0."
        ],
        "note": "Dentro do Docker, localhost é o próprio contêiner: informe um endereço do Ollama que o servidor e os workers alcancem."
      },
      "overview": {
        "id": "what-is-windmill",
        "title": "O que é o Windmill?",
        "content": [
          "**O Windmill transforma um script em formulário, endpoint de API ou tarefa agendada e encadeia scripts em fluxos.** Há ainda um criador de apps e etapas de agentes de IA que usam seus scripts e servidores MCP como ferramentas.",
          "O código está no [GitHub](https://github.com/windmill-labs/windmill). A Windmill Labs vende nuvem e licenças Enterprise; esta análise trata da auto-hospedagem gratuita."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Auto-hospedar exige Docker e três arquivos de configuração.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[windmill.dev](https://www.windmill.dev/)"
          },
          {
            "Opção": "Docker Compose",
            "Como obter": "curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml -o docker-compose.yml && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/Caddyfile -o Caddyfile && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/.env -o .env && docker compose up -d"
          },
          {
            "Opção": "Kubernetes",
            "Como obter": "[Helm chart](https://github.com/windmill-labs/windmill-helm-charts)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/windmill-labs/windmill)"
          },
          {
            "Opção": "Licença",
            "Como obter": "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Windmill](https://www.windmill.dev/privacy_policy)"
          }
        ],
        "note": "Abra http://localhost e conclua o assistente. A pilha padrão inicia vários contêineres, incluindo três workers limitados a 2 GB cada."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e modelos locais",
        "content": [
          "**A lista abaixo vem da documentação e do README.**"
        ],
        "items": [
          "Editor visual de fluxos, ou fluxos escritos em Python ou TypeScript.",
          "[Etapas de agentes de IA](https://www.windmill.dev/docs/core_concepts/ai_agents) com provedores hospedados ou um endpoint Custom AI compatível com OpenAI.",
          "Agendas, webhooks, rotas HTTP e gatilhos de eventos, alguns pagos.",
          "Cada script ganha um endpoint de API.",
          "Servidor MCP para assistentes de código e servidores MCP como ferramentas do agente."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Na auto-hospedagem, fluxos, dados de execução e segredos ficam no seu próprio Postgres.** Os prompts vão para o provedor de IA configurado; com endpoint local, ficam na sua rede.",
          "O [código das configurações da instância](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) informa que dados de uso anônimos são coletados: versão, URL base, contagem de tarefas e usuários, recursos dos workers e uso de funções, como nomes de modelos de IA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não inspecionou o tráfego de rede nem confirmou o que a chave de telemetria altera."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve e para quem não",
        "items": [
          "**Serve:** desenvolvedores que preferem código de verdade a automação só por nós.",
          "**Serve:** equipes pequenas que querem ferramentas internas e agentes em um servidor.",
          "**Pense bem:** quem não conhece Docker nem programação.",
          "**Pense bem:** quem quer revender ou embutir o produto, o que a licença restringe."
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
            "Aplicativo": "[n8n](/pt/power-local-llm/n8n-review)",
            "Plataformas": "Auto-hospedado, web",
            "Preço / licença": "Freemium / fair-code",
            "Principal diferença": "Automação por nós com muitos conectores"
          },
          {
            "Aplicativo": "[Activepieces](/pt/power-local-llm/activepieces-review)",
            "Plataformas": "Auto-hospedado, web",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Fluxos de automação com criador mais simples"
          },
          {
            "Aplicativo": "[Sim](/pt/power-local-llm/sim-review)",
            "Plataformas": "Auto-hospedado, web",
            "Preço / licença": "Freemium / Apache 2.0",
            "Principal diferença": "Canvas para montar agentes de IA"
          }
        ],
        "note": "Confira os termos atuais de cada projeto; nenhum foi testado contra o Windmill."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Windmill é open source?",
            "a": "O código é AGPLv3 e Apache 2.0, com partes Enterprise proprietárias. A licença informa que as imagens oficiais também incluem código não público."
          },
          {
            "q": "Preciso de licença comercial para uso interno?",
            "a": "Segundo a licença, usar a Community Edition como está dentro da organização não exige. Revender, oferecer como serviço ou embutir, sim."
          },
          {
            "q": "Funciona no Windows?",
            "a": "O caminho documentado no Windows é o Docker. Workers nativos de Windows não fazem parte da edição gratuita."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Windmill é uma boa escolha se suas automações são na verdade código e devem rodar no seu hardware. Antes de ligar um modelo local, libere só os endereços necessários e troque o login padrão antes que outras pessoas alcancem o servidor."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Windmill self-hosting](https://www.windmill.dev/docs/advanced/self_host) — instalação e primeiro login",
          "[Windmill AI providers](https://www.windmill.dev/docs/core_concepts/ai_generation) — endpoints locais e bloqueio de endereços",
          "[Windmill AI agents](https://www.windmill.dev/docs/core_concepts/ai_agents) — etapas de agentes e provedores",
          "[Windmill pricing](https://www.windmill.dev/pricing) — edições e limites",
          "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE) — termos da licença",
          "[Instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) — dados de uso listados",
          "[GHSA-2jfj-x8j7-7mfh](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) — aviso do sandbox",
          "[Windmill 1.921.0](https://github.com/windmill-labs/windmill/releases/tag/v1.921.0) — versão",
          "[Windmill privacy policy](https://www.windmill.dev/privacy_policy) — empresa e tratamento de dados"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — automação por nós auto-hospedável.",
          "[Análise do Activepieces](/pt/power-local-llm/activepieces-review) — um criador de fluxos mais simples.",
          "[Diretório de apps de IA local](/pt/directory) — todas as ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "WindmillはローカルのOllama URLを初期状態で拒否",
    "seoTitle": "WindmillはローカルのOllama URLを初期状態で拒否",
    "intro": "WindmillはWindmill Labsのセルフホスト可能な基盤で、スクリプト、ワークフロー、社内アプリ、AIエージェントのステップを扱います。本記事はドキュメント、GitHubリポジトリとライセンス、セキュリティ勧告、料金とプライバシーのページを2026年12月25日に読んでまとめたもので、PromptQuorumはインストールも検証もしていません。",
    "metaDescription": "Windmillは初期状態でlocalhostや社内のAIエンドポイントを拒否します。Ollamaの許可、初期管理者ログインの変更、無料版の制限の確認方法を解説します。",
    "twitterDescription": "Windmillは初期状態でlocalhostや社内のAIエンドポイントを拒否します。Ollamaの許可、初期管理者ログインの変更、無料版の制限の確認方法を解説します。",
    "audience": "ローカルモデルを使うワークフローやエージェントを自分のサーバーで動かしたく、設定の落とし穴を先に知りたい開発者向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Windmillレビュー",
    "targetKeywords": [
      "windmill レビュー",
      "windmill セルフホスト",
      "windmill ollama",
      "windmill プライベートAI URL 許可",
      "windmill n8n 比較",
      "windmill 無料版 制限"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Windmillはスクリプトをワークフロー、アプリ、AIエージェントのステップとして自分のサーバーで実行します。** **Ollamaなどのローカルモデルを使うには、まずALLOW_PRIVATE_AI_BASE_URLSでアドレスを許可する必要があります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "WindmillでローカルのOllamaモデルは使えますか？",
        "answer": "はい。ALLOW_PRIVATE_AI_BASE_URLSでプライベートアドレスを許可したうえで、Custom AIプロバイダーから使えます。",
        "bullets": [
          "ソースはAGPLv3。公式イメージには独自コードも含まれます。",
          "Docker ComposeまたはHelmで導入。",
          "無料版はユーザー数とワークスペース数に上限があります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Windmillをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Windmillとは",
        "anchor": "what-is-windmill"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能とローカルモデル",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人・向いていない人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替ツール",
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
        "label": "参考資料",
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
            "text": "Windmillはコードの断片を自動ワークフローや小さな社内アプリに変えるツールで、必要ならAIのステップも加えられます。"
          },
          {
            "type": "plain-terms",
            "text": "Dockerでサーバーを立て、ブラウザでスクリプトを書くか生成し、スケジュールやトリガーで動くフローにつなぎます。"
          }
        ],
        "items": [
          "メンテナンス：2026年12月25日にバージョン1.921.0が公開されており、放置プロジェクトの警告は不要です。",
          "開発元：Windmill Labs, Inc。",
          "エディション：無料のCommunity Edition、Windmillクラウド、有料のEnterprise。",
          "言語：Python、TypeScript、Go、Bash、SQLなど。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認。性能に関する主張は検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Windmillをインストールする前に",
        "content": "**初期ログインを変更し、許可するプライベートアドレスを決めてください。**",
        "items": [
          "ローカルモデルは初期状態で遮断されます。[AIのドキュメント](https://www.windmill.dev/docs/core_concepts/ai_generation)によると、localhostやプライベートネットワークのアドレスは拒否されます。サーバーとワーカーの両サービスにALLOW_PRIVATE_AI_BASE_URLSを設定し、trueではなくollama.internal:11434のような一覧にするのがおすすめです。",
          "初期スーパー管理者：[セルフホストガイド](https://www.windmill.dev/docs/advanced/self_host)によると、設定の最後の手順を飛ばすとadmin@windmill.dev / changemeが有効なまま残ります。Composeファイルはポート80を公開します。",
          "[料金ページ](https://www.windmill.dev/pricing)の無料版の制限：ユーザー50人、ワークスペース3、グループ4、実行詳細の保持は最長30日、監査ログなし。",
          "更新を続けてください。[深刻度の高い勧告](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh)はDuckDBのサンドボックス脱出を説明しており、1.782.0で修正されています。"
        ],
        "note": "Docker内のlocalhostはコンテナ自身を指すため、サーバーとワーカーから届くOllamaのアドレスを入力してください。"
      },
      "overview": {
        "id": "what-is-windmill",
        "title": "Windmillとは",
        "content": [
          "**Windmillはスクリプトを入力フォーム、APIエンドポイント、定期ジョブにし、スクリプトをつないでフローにします。** アプリビルダーと、スクリプトやMCPサーバーをツールとして使うAIエージェントのステップもあります。",
          "コードは[GitHub](https://github.com/windmill-labs/windmill)で公開されています。Windmill LabsはクラウドとEnterpriseライセンスを販売していますが、本記事は無料のセルフホストを扱います。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**セルフホストにはDockerと3つの設定ファイルが必要です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[windmill.dev](https://www.windmill.dev/)"
          },
          {
            "項目": "Docker Compose",
            "入手方法": "curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml -o docker-compose.yml && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/Caddyfile -o Caddyfile && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/.env -o .env && docker compose up -d"
          },
          {
            "項目": "Kubernetes",
            "入手方法": "[Helm chart](https://github.com/windmill-labs/windmill-helm-charts)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/windmill-labs/windmill)"
          },
          {
            "項目": "ライセンス",
            "入手方法": "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE)"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[Windmill](https://www.windmill.dev/privacy_policy)"
          }
        ],
        "note": "http://localhostを開き、設定ウィザードを完了します。標準構成は複数のコンテナを起動し、そのうちワーカー3つは各2 GBが上限です。"
      },
      "features": {
        "id": "key-features",
        "title": "機能とローカルモデル",
        "content": [
          "**以下はドキュメントとREADMEに基づく一覧です。**"
        ],
        "items": [
          "視覚的なフローエディター、またはPythonやTypeScriptで書くワークフロー。",
          "[AIエージェントのステップ](https://www.windmill.dev/docs/core_concepts/ai_agents)。ホスト型プロバイダーか、OpenAI互換のCustom AIエンドポイントを使います。",
          "スケジュール、Webhook、HTTPルート、イベントトリガー（一部は有料）。",
          "すべてのスクリプトにAPIエンドポイントが付きます。",
          "コーディング支援向けのMCPサーバーと、エージェントのツールとしてのMCPサーバー。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**セルフホストではワークフロー、ジョブのデータ、シークレットは自分のPostgresに保存されます。** プロンプトは設定したAIプロバイダーに送られ、ローカルエンドポイントなら自分のネットワーク内に留まります。",
          "[インスタンス設定のソース](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte)には匿名の利用データを収集すると記載され、バージョン、ベースURL、ジョブ数とユーザー数、ワーカーの資源、AIモデル名などの機能利用状況が含まれます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容を調べておらず、テレメトリー設定が何を変えるかも確認していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人・向いていない人",
        "items": [
          "**向いている：** ノード操作だけの自動化より実際のコードを好む開発者。",
          "**向いている：** 社内ツールとエージェントを1台にまとめたい小規模チーム。",
          "**要検討：** Dockerやプログラミングの経験がない人。",
          "**要検討：** 再販や組み込みを考える人。ライセンスで制限されます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[n8n](/ja/power-local-llm/n8n-review)",
            "対応環境": "セルフホスト、Web",
            "価格 / ライセンス": "フリーミアム / fair-code",
            "主な違い": "多数のコネクターを持つノード型の自動化"
          },
          {
            "アプリ": "[Activepieces](/ja/power-local-llm/activepieces-review)",
            "対応環境": "セルフホスト、Web",
            "価格 / ライセンス": "フリーミアム / MITコア",
            "主な違い": "より簡単なビルダーの自動化フロー"
          },
          {
            "アプリ": "[Sim](/ja/power-local-llm/sim-review)",
            "対応環境": "セルフホスト、Web",
            "価格 / ライセンス": "フリーミアム / Apache 2.0",
            "主な違い": "AIエージェントを組むキャンバス"
          }
        ],
        "note": "各プロジェクトの最新の条件を確認してください。Windmillとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Windmillはオープンソースですか？",
            "a": "ソースはAGPLv3とApache 2.0で、Enterprise向けの独自部分があります。ライセンスファイルによると公式イメージには非公開コードも含まれます。"
          },
          {
            "q": "社内利用に商用ライセンスは必要ですか？",
            "a": "ライセンスによると、Community Editionをそのまま社内で使うなら不要です。再販、サービス提供、組み込みには必要です。"
          },
          {
            "q": "Windowsで動きますか？",
            "a": "Windowsで案内されている方法はDockerです。ネイティブのWindowsワーカーは無料版に含まれません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "自動化の実体がコードで、自分の機器で動かしたいならWindmillは有力です。ローカルモデルをつなぐ前に必要なアドレスだけを許可し、他の人がサーバーに届く前に初期ログインを置き換えてください。"
      },
      "sources": {
        "id": "sources",
        "title": "参考資料",
        "items": [
          "[Windmill self-hosting](https://www.windmill.dev/docs/advanced/self_host) — 導入と初回ログイン",
          "[Windmill AI providers](https://www.windmill.dev/docs/core_concepts/ai_generation) — ローカルエンドポイントとアドレス遮断",
          "[Windmill AI agents](https://www.windmill.dev/docs/core_concepts/ai_agents) — エージェントのステップとプロバイダー",
          "[Windmill pricing](https://www.windmill.dev/pricing) — エディションと制限",
          "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE) — ライセンス条件",
          "[Instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) — 記載されている利用データ",
          "[GHSA-2jfj-x8j7-7mfh](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) — サンドボックスの勧告",
          "[Windmill 1.921.0](https://github.com/windmill-labs/windmill/releases/tag/v1.921.0) — リリース",
          "[Windmill privacy policy](https://www.windmill.dev/privacy_policy) — 企業とデータの扱い"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[n8nレビュー](/ja/power-local-llm/n8n-review)：セルフホストできるノード型自動化。",
          "[Activepiecesレビュー](/ja/power-local-llm/activepieces-review)：より簡単なフロービルダー。",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Windmill 默认拦截本地 Ollama 地址：需先放行",
    "seoTitle": "Windmill 默认拦截本地 Ollama 地址：需先放行",
    "intro": "Windmill 是 Windmill Labs 推出的可自托管平台，用于脚本、工作流、内部应用和 AI 智能体步骤。本文依据官方文档、GitHub 仓库与许可证、安全公告以及价格和隐私页面整理，读取日期为2026年12月25日；PromptQuorum 未安装也未测试 Windmill。",
    "metaDescription": "Windmill 默认拒绝 localhost 和内网 AI 接口。本文说明如何放行 Ollama、替换默认管理员账号，并在部署前确认免费版的用户与工作区限制。",
    "twitterDescription": "Windmill 默认拒绝 localhost 和内网 AI 接口。本文说明如何放行 Ollama、替换默认管理员账号，并在部署前确认免费版的用户与工作区限制。",
    "audience": "适合想在自己服务器上用本地模型运行工作流和智能体、并希望提前了解配置陷阱的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Windmill 评测",
    "targetKeywords": [
      "windmill 评测",
      "windmill 自托管",
      "windmill ollama",
      "windmill 放行内网 AI 地址",
      "windmill 对比 n8n",
      "windmill 社区版限制"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Windmill 在你自己的服务器上把脚本作为工作流、应用和 AI 智能体步骤运行。** **要使用 Ollama 等本地模型，必须先用 ALLOW_PRIVATE_AI_BASE_URLS 放行其地址。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Windmill 能使用本地 Ollama 模型吗？",
        "answer": "可以。先用 ALLOW_PRIVATE_AI_BASE_URLS 放行内网地址，再通过 Custom AI 提供方接入。",
        "bullets": [
          "源码为 AGPLv3；官方镜像还包含专有代码。",
          "使用 Docker Compose 或 Helm。",
          "免费版对用户和工作区数量有限制。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Windmill 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Windmill？",
        "anchor": "what-is-windmill"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能与本地模型",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合与不适合的人群",
        "anchor": "who-should-use"
      },
      {
        "label": "竞品与替代方案",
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
        "label": "参考来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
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
            "text": "Windmill 是把代码片段变成自动化流程和小型内部应用的工具，需要时可加入 AI 步骤。"
          },
          {
            "type": "plain-terms",
            "text": "用 Docker 启动服务器，在浏览器中编写或生成脚本，再连成按计划或触发器运行的流程。"
          }
        ],
        "items": [
          "维护情况：1.921.0 版于2026年12月25日发布，无需项目停滞警告。",
          "开发方：Windmill Labs, Inc。",
          "版本：免费社区版、Windmill 云服务和付费企业版。",
          "语言：Python、TypeScript、Go、Bash、SQL 等。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "读取日期为2026年12月25日；未核实性能宣称。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Windmill 之前",
        "content": "**先改掉默认账号，并决定放行哪些内网地址。**",
        "items": [
          "本地模型起初会被拦截：[AI 文档](https://www.windmill.dev/docs/core_concepts/ai_generation)指出 localhost 和内网地址会被拒绝。请在服务器和 worker 服务上设置 ALLOW_PRIVATE_AI_BASE_URLS，最好用 ollama.internal:11434 这样的清单，而不是 true。",
          "默认超级管理员：[自托管指南](https://www.windmill.dev/docs/advanced/self_host)指出，若跳过最后一步设置，admin@windmill.dev / changeme 仍然有效。Compose 文件会开放 80 端口。",
          "[价格页面](https://www.windmill.dev/pricing)列出的免费版限制：50 个用户、3 个工作区、4 个组、运行详情最多保留30天、无审计日志。",
          "保持更新：一则[高危公告](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh)描述了 DuckDB 沙箱逃逸问题，已在 1.782.0 修复。"
        ],
        "note": "在 Docker 中，localhost 指容器自身，请填写服务器和 worker 都能访问到的 Ollama 地址。"
      },
      "overview": {
        "id": "what-is-windmill",
        "title": "什么是 Windmill？",
        "content": [
          "**Windmill 把脚本变成表单、API 接口或定时任务，并可把脚本串成流程。** 它还提供应用构建器，以及能把你的脚本和 MCP 服务器当作工具调用的 AI 智能体步骤。",
          "代码托管在 [GitHub](https://github.com/windmill-labs/windmill)。Windmill Labs 销售云服务和企业许可证；本文只讨论免费自托管方式。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**自托管需要 Docker 和三个配置文件。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[windmill.dev](https://www.windmill.dev/)"
          },
          {
            "项目": "Docker Compose",
            "获取方式": "curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml -o docker-compose.yml && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/Caddyfile -o Caddyfile && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/.env -o .env && docker compose up -d"
          },
          {
            "项目": "Kubernetes",
            "获取方式": "[Helm chart](https://github.com/windmill-labs/windmill-helm-charts)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/windmill-labs/windmill)"
          },
          {
            "项目": "许可证",
            "获取方式": "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[Windmill](https://www.windmill.dev/privacy_policy)"
          }
        ],
        "note": "打开 http://localhost 并完成设置向导。默认配置会启动多个容器，其中三个 worker 各限 2 GB 内存。"
      },
      "features": {
        "id": "key-features",
        "title": "功能与本地模型",
        "content": [
          "**以下清单来自官方文档和 README。**"
        ],
        "items": [
          "可视化流程编辑器，或用 Python、TypeScript 编写工作流。",
          "[AI 智能体步骤](https://www.windmill.dev/docs/core_concepts/ai_agents)，可接托管提供方或兼容 OpenAI 的 Custom AI 接口。",
          "定时、Webhook、HTTP 路由和事件触发器，部分需付费。",
          "每个脚本都有 API 接口。",
          "面向编程助手的 MCP 服务器，以及作为智能体工具的 MCP 服务器。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**自托管时，工作流、任务数据和密钥保存在你自己的 Postgres 数据库中。** 提示词会发送给所配置的 AI 提供方；使用本地接口时则留在内网。",
          "[实例设置源码](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte)写明会收集匿名使用数据，包括版本、基础 URL、任务与用户数量、worker 资源以及功能使用情况（如 AI 模型名称）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量，也未确认遥测开关具体改变什么。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合与不适合的人群",
        "items": [
          "**适合：** 相比纯节点式自动化更喜欢写真实代码的开发者。",
          "**适合：** 希望在一台服务器上运行内部工具和智能体的小团队。",
          "**需考虑：** 没有 Docker 和编程经验的人。",
          "**需考虑：** 打算转售或嵌入产品的人，许可证对此有限制。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[n8n](/zh/power-local-llm/n8n-review)",
            "平台": "自托管、网页",
            "价格 / 许可证": "免费增值 / fair-code",
            "主要区别": "节点式自动化，连接器丰富"
          },
          {
            "应用": "[Activepieces](/zh/power-local-llm/activepieces-review)",
            "平台": "自托管、网页",
            "价格 / 许可证": "免费增值 / MIT 核心",
            "主要区别": "构建器更简单的自动化流程"
          },
          {
            "应用": "[Sim](/zh/power-local-llm/sim-review)",
            "平台": "自托管、网页",
            "价格 / 许可证": "免费增值 / Apache 2.0",
            "主要区别": "搭建 AI 智能体的画布"
          }
        ],
        "note": "请查看各项目当前条款；均未与 Windmill 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Windmill 是开源软件吗？",
            "a": "源码采用 AGPLv3 和 Apache 2.0，另有专有的企业部分。许可证文件说明官方镜像还包含未公开代码。"
          },
          {
            "q": "内部使用需要商业许可证吗？",
            "a": "按许可证，在组织内部原样使用社区版不需要。转售、作为服务提供或嵌入产品则需要。"
          },
          {
            "q": "能在 Windows 上运行吗？",
            "a": "文档给出的 Windows 方式是 Docker。原生 Windows worker 不在免费版范围内。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你的自动化本质上是代码，又希望运行在自己的设备上，Windmill 是很好的选择。接入本地模型前只放行必要的地址，并在他人能访问服务器之前替换默认账号。"
      },
      "sources": {
        "id": "sources",
        "title": "参考来源",
        "items": [
          "[Windmill self-hosting](https://www.windmill.dev/docs/advanced/self_host) — 安装与首次登录",
          "[Windmill AI providers](https://www.windmill.dev/docs/core_concepts/ai_generation) — 本地接口与地址拦截",
          "[Windmill AI agents](https://www.windmill.dev/docs/core_concepts/ai_agents) — 智能体步骤与提供方",
          "[Windmill pricing](https://www.windmill.dev/pricing) — 版本与限制",
          "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE) — 许可证条款",
          "[Instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) — 列出的使用数据",
          "[GHSA-2jfj-x8j7-7mfh](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) — 沙箱安全公告",
          "[Windmill 1.921.0](https://github.com/windmill-labs/windmill/releases/tag/v1.921.0) — 版本发布",
          "[Windmill privacy policy](https://www.windmill.dev/privacy_policy) — 公司与数据处理"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[n8n 评测](/zh/power-local-llm/n8n-review)：可自托管的节点式自动化。",
          "[Activepieces 评测](/zh/power-local-llm/activepieces-review)：更简单的流程构建器。",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具完整清单。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Windmill يحظر عناوين Ollama المحلية حتى تسمح بها",
    "seoTitle": "Windmill يحظر عناوين Ollama المحلية حتى تسمح بها",
    "intro": "Windmill منصة قابلة للاستضافة الذاتية من Windmill Labs للبرامج النصية وسير العمل والتطبيقات الداخلية وخطوات وكلاء الذكاء الاصطناعي. تستند هذه المراجعة إلى الوثائق ومستودع GitHub والترخيص والتنبيهات الأمنية وصفحتي الأسعار والخصوصية، وقد قُرئت في 25 ديسمبر 2026؛ لم تقم PromptQuorum بتثبيت Windmill أو اختباره.",
    "metaDescription": "يرفض Windmill افتراضيًا localhost ونقاط الذكاء الاصطناعي الخاصة. إليك كيف تسمح بـ Ollama وتغيّر حساب المدير وتتحقق من حدود النسخة المجانية.",
    "twitterDescription": "يرفض Windmill افتراضيًا localhost ونقاط الذكاء الاصطناعي الخاصة. إليك كيف تسمح بـ Ollama وتغيّر حساب المدير وتتحقق من حدود النسخة المجانية.",
    "audience": "للمطورين الذين يريدون سير عمل ووكلاء بنماذج محلية على خادمهم ويريدون معرفة مزالق الإعداد مسبقًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Windmill",
    "targetKeywords": [
      "مراجعة windmill",
      "استضافة windmill ذاتيًا",
      "windmill ollama",
      "السماح بعناوين الذكاء الاصطناعي الخاصة windmill",
      "windmill مقابل n8n",
      "حدود windmill المجانية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يشغّل Windmill برامجك النصية كسير عمل وتطبيقات وخطوات وكلاء ذكاء اصطناعي على خادمك.** **لاستخدام Ollama أو نموذج محلي آخر يجب أولًا السماح بعنوانه عبر ALLOW_PRIVATE_AI_BASE_URLS.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستخدم Windmill نموذج Ollama محليًا؟",
        "answer": "نعم، عبر مزوّد Custom AI بعد السماح بالعنوان الخاص عبر ALLOW_PRIVATE_AI_BASE_URLS.",
        "bullets": [
          "الشيفرة بترخيص AGPLv3، والصور الرسمية تتضمن أيضًا شيفرة احتكارية.",
          "Docker Compose أو Helm.",
          "للنسخة المجانية حدود على المستخدمين ومساحات العمل."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Windmill",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Windmill؟",
        "anchor": "what-is-windmill"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات والنماذج المحلية",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب ولمن لا يناسب",
        "anchor": "who-should-use"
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
            "text": "Windmill أداة تحوّل أجزاء من الشيفرة إلى سير عمل آلي وتطبيقات داخلية صغيرة، مع خطوات ذكاء اصطناعي عند الرغبة."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل خادمًا عبر Docker وتكتب البرامج النصية أو تولّدها في المتصفح ثم تربطها في تدفقات تعمل وفق جدول أو مشغّل."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.921.0 في 25 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "المطوّر: Windmill Labs, Inc.",
          "النسخ: Community Edition مجانية وسحابة Windmill ونسخة Enterprise مدفوعة.",
          "اللغات: Python وTypeScript وGo وBash وSQL وغيرها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قُرئت المصادر في 25 ديسمبر 2026؛ ولم تُفحص ادعاءات الأداء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Windmill",
        "content": "**غيّر بيانات الدخول وحدد العناوين الخاصة المسموح بها.**",
        "items": [
          "النماذج المحلية محظورة في البداية: تذكر [وثائق الذكاء الاصطناعي](https://www.windmill.dev/docs/core_concepts/ai_generation) أن localhost وعناوين الشبكات الخاصة مرفوضة. اضبط ALLOW_PRIVATE_AI_BASE_URLS في خدمتي الخادم والعمال، ويُفضّل قائمة مثل ollama.internal:11434 بدلًا من true.",
          "المدير الأعلى الافتراضي: يذكر [دليل الاستضافة](https://www.windmill.dev/docs/advanced/self_host) أن admin@windmill.dev / changeme يبقى فعّالًا إن تخطيت خطوة الإعداد الأخيرة. ويفتح ملف Compose المنفذ 80.",
          "حدود النسخة المجانية في [صفحة الأسعار](https://www.windmill.dev/pricing): 50 مستخدمًا و3 مساحات عمل و4 مجموعات وتفاصيل التشغيل 30 يومًا كحد أقصى دون سجلات تدقيق.",
          "حدّث النظام: يصف [تنبيه عالي الخطورة](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) خروجًا من صندوق DuckDB المعزول، أُصلح في 1.782.0."
        ],
        "note": "داخل Docker يشير localhost إلى الحاوية نفسها، فأدخل عنوان Ollama يصل إليه الخادم والعمال."
      },
      "overview": {
        "id": "what-is-windmill",
        "title": "ما هو Windmill؟",
        "content": [
          "**يحوّل Windmill البرنامج النصي إلى نموذج إدخال أو نقطة API أو مهمة مجدولة، ويربط البرامج في تدفقات.** ويتضمن أيضًا منشئ تطبيقات وخطوات وكلاء ذكاء اصطناعي تستخدم برامجك وخوادم MCP كأدوات.",
          "الشيفرة على [GitHub](https://github.com/windmill-labs/windmill). تبيع Windmill Labs خدمة سحابية وتراخيص Enterprise؛ وتركز هذه المراجعة على الاستضافة الذاتية المجانية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**تتطلب الاستضافة الذاتية Docker وثلاثة ملفات إعداد.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[windmill.dev](https://www.windmill.dev/)"
          },
          {
            "الخيار": "Docker Compose",
            "طريقة الحصول عليه": "curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml -o docker-compose.yml && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/Caddyfile -o Caddyfile && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/.env -o .env && docker compose up -d"
          },
          {
            "الخيار": "Kubernetes",
            "طريقة الحصول عليه": "[Helm chart](https://github.com/windmill-labs/windmill-helm-charts)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/windmill-labs/windmill)"
          },
          {
            "الخيار": "الترخيص",
            "طريقة الحصول عليه": "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول عليه": "[Windmill](https://www.windmill.dev/privacy_policy)"
          }
        ],
        "note": "افتح http://localhost وأكمل معالج الإعداد. تشغّل الحزمة الافتراضية عدة حاويات، منها ثلاثة عمال بحد 2 GB لكل منهم."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات والنماذج المحلية",
        "content": [
          "**القائمة التالية من الوثائق وملف README.**"
        ],
        "items": [
          "محرر تدفقات مرئي، أو سير عمل مكتوب بـ Python أو TypeScript.",
          "[خطوات وكلاء الذكاء الاصطناعي](https://www.windmill.dev/docs/core_concepts/ai_agents) مع مزوّدين مستضافين أو نقطة Custom AI متوافقة مع OpenAI.",
          "جداول وWebhooks ومسارات HTTP ومشغّلات أحداث، بعضها مدفوع.",
          "لكل برنامج نصي نقطة API.",
          "خادم MCP لمساعدي البرمجة، وخوادم MCP كأدوات للوكيل."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**عند الاستضافة الذاتية تبقى مسارات العمل وبيانات المهام والأسرار في قاعدة Postgres الخاصة بك.** تُرسل الأوامر إلى مزوّد الذكاء الاصطناعي الذي تضبطه، ومع نقطة محلية تبقى داخل شبكتك.",
          "تذكر [شيفرة إعدادات النسخة](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) أن بيانات استخدام مجهولة تُجمع، ومنها الإصدار وعنوان URL الأساسي وأعداد المهام والمستخدمين وموارد العمال واستخدام الميزات مثل أسماء نماذج الذكاء الاصطناعي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة ولم تتأكد مما يغيّره مفتاح القياس عن بُعد."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب ولمن لا يناسب",
        "items": [
          "**مناسب:** للمطورين الذين يفضلون الشيفرة الفعلية على الأتمتة بالعقد فقط.",
          "**مناسب:** للفرق الصغيرة التي تريد أدوات داخلية ووكلاء على خادم واحد.",
          "**فكّر جيدًا:** إن لم تكن لديك خبرة بـ Docker أو البرمجة.",
          "**فكّر جيدًا:** إن أردت إعادة بيعه أو تضمينه، فالترخيص يقيّد ذلك."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[n8n](/ar/power-local-llm/n8n-review)",
            "المنصات": "استضافة ذاتية، ويب",
            "السعر / الترخيص": "مجاني مع مدفوع / fair-code",
            "الفرق الرئيسي": "أتمتة قائمة على العقد مع موصلات كثيرة"
          },
          {
            "التطبيق": "[Activepieces](/ar/power-local-llm/activepieces-review)",
            "المنصات": "استضافة ذاتية، ويب",
            "السعر / الترخيص": "مجاني مع مدفوع / نواة MIT",
            "الفرق الرئيسي": "تدفقات أتمتة بمنشئ أبسط"
          },
          {
            "التطبيق": "[Sim](/ar/power-local-llm/sim-review)",
            "المنصات": "استضافة ذاتية، ويب",
            "السعر / الترخيص": "مجاني مع مدفوع / Apache 2.0",
            "الفرق الرئيسي": "لوحة لبناء وكلاء الذكاء الاصطناعي"
          }
        ],
        "note": "تحقق من الشروط الحالية لكل مشروع؛ لم يُختبر أي منها مقابل Windmill."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Windmill مفتوح المصدر؟",
            "a": "الشيفرة بترخيصي AGPLv3 وApache 2.0 مع أجزاء Enterprise احتكارية. ويذكر ملف الترخيص أن الصور الرسمية تتضمن أيضًا شيفرة غير منشورة."
          },
          {
            "q": "هل أحتاج ترخيصًا تجاريًا للاستخدام الداخلي؟",
            "a": "وفق الترخيص، لا يحتاج استخدام Community Edition كما هي داخل مؤسستك إلى ذلك. أما إعادة البيع أو تقديمه كخدمة أو تضمينه فيحتاج."
          },
          {
            "q": "هل يعمل على Windows؟",
            "a": "الطريق الموثق على Windows هو Docker. أما عمال Windows الأصليون فليسوا ضمن النسخة المجانية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Windmill خيار قوي إذا كانت أتمتتك شيفرة في جوهرها وتريد تشغيلها على أجهزتك. قبل ربط نموذج محلي اسمح بالعناوين الضرورية فقط، وغيّر بيانات الدخول الافتراضية قبل أن يصل غيرك إلى الخادم."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Windmill self-hosting](https://www.windmill.dev/docs/advanced/self_host) — التثبيت وأول دخول",
          "[Windmill AI providers](https://www.windmill.dev/docs/core_concepts/ai_generation) — النقاط المحلية وحظر العناوين",
          "[Windmill AI agents](https://www.windmill.dev/docs/core_concepts/ai_agents) — خطوات الوكلاء والمزوّدون",
          "[Windmill pricing](https://www.windmill.dev/pricing) — النسخ والحدود",
          "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE) — شروط الترخيص",
          "[Instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) — بيانات الاستخدام المذكورة",
          "[GHSA-2jfj-x8j7-7mfh](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) — تنبيه الصندوق المعزول",
          "[Windmill 1.921.0](https://github.com/windmill-labs/windmill/releases/tag/v1.921.0) — الإصدار",
          "[Windmill privacy policy](https://www.windmill.dev/privacy_policy) — الشركة ومعالجة البيانات"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أتمتة بالعقد قابلة للاستضافة الذاتية.",
          "[مراجعة Activepieces](/ar/power-local-llm/activepieces-review) — منشئ تدفقات أبسط.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Windmill은 기본적으로 로컬 Ollama 주소를 차단합니다",
    "seoTitle": "Windmill은 기본적으로 로컬 Ollama 주소를 차단합니다",
    "intro": "Windmill은 Windmill Labs의 셀프 호스팅 가능한 플랫폼으로, 스크립트, 워크플로, 내부 앱, AI 에이전트 단계를 다룹니다. 이 리뷰는 문서, GitHub 저장소와 라이선스, 보안 권고, 요금 및 개인정보 페이지를 2026년 12월 25일에 읽고 작성했으며, PromptQuorum은 Windmill을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Windmill은 처음에 localhost와 사설 AI 엔드포인트를 거부합니다. Ollama 허용, 기본 관리자 로그인 교체, 무료판 제한 확인 방법을 설명합니다.",
    "twitterDescription": "Windmill은 처음에 localhost와 사설 AI 엔드포인트를 거부합니다. Ollama 허용, 기본 관리자 로그인 교체, 무료판 제한 확인 방법을 설명합니다.",
    "audience": "로컬 모델을 쓰는 워크플로와 에이전트를 자체 서버에서 돌리려 하고, 설정의 함정을 먼저 알아야 하는 개발자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Windmill 리뷰",
    "targetKeywords": [
      "windmill 리뷰",
      "windmill 셀프 호스팅",
      "windmill ollama",
      "windmill 사설 AI URL 허용",
      "windmill n8n 비교",
      "windmill 무료판 제한"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Windmill은 스크립트를 워크플로, 앱, AI 에이전트 단계로 자체 서버에서 실행합니다.** **Ollama 같은 로컬 모델을 쓰려면 먼저 ALLOW_PRIVATE_AI_BASE_URLS로 주소를 허용해야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Windmill에서 로컬 Ollama 모델을 쓸 수 있나요?",
        "answer": "네. ALLOW_PRIVATE_AI_BASE_URLS로 사설 주소를 허용한 뒤 Custom AI 제공자로 연결합니다.",
        "bullets": [
          "소스는 AGPLv3이며 공식 이미지에는 독점 코드도 포함됩니다.",
          "Docker Compose 또는 Helm을 사용합니다.",
          "무료판은 사용자와 작업 공간 수에 제한이 있습니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Windmill 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Windmill이란?",
        "anchor": "what-is-windmill"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능과 로컬 모델",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사람과 그렇지 않은 사람",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 도구와 대안",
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
            "text": "Windmill은 코드 조각을 자동 워크플로와 작은 내부 앱으로 만드는 도구이며, 원하면 AI 단계를 넣을 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "Docker로 서버를 띄우고 브라우저에서 스크립트를 작성하거나 생성한 뒤, 일정이나 트리거로 실행되는 흐름으로 연결합니다."
          }
        ],
        "items": [
          "유지보수: 2026년 12월 25일에 버전 1.921.0이 출시되어 방치 프로젝트 경고는 해당되지 않습니다.",
          "개발사: Windmill Labs, Inc.",
          "에디션: 무료 Community Edition, Windmill 클라우드, 유료 Enterprise.",
          "언어: Python, TypeScript, Go, Bash, SQL 등."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인했으며 성능 주장은 검증하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Windmill 설치 전에",
        "content": "**기본 로그인을 바꾸고 허용할 사설 주소를 정하세요.**",
        "items": [
          "로컬 모델은 처음에 차단됩니다. [AI 문서](https://www.windmill.dev/docs/core_concepts/ai_generation)에 따르면 localhost와 사설 네트워크 주소는 거부됩니다. 서버와 워커 서비스에 ALLOW_PRIVATE_AI_BASE_URLS를 설정하되, true보다 ollama.internal:11434 같은 목록이 좋습니다.",
          "기본 최고 관리자: [셀프 호스팅 안내](https://www.windmill.dev/docs/advanced/self_host)에 따르면 설정의 마지막 단계를 건너뛰면 admin@windmill.dev / changeme가 계속 유효합니다. Compose 파일은 80번 포트를 엽니다.",
          "[요금 페이지](https://www.windmill.dev/pricing)의 무료판 제한: 사용자 50명, 작업 공간 3개, 그룹 4개, 실행 상세 보관 최대 30일, 감사 로그 없음.",
          "업데이트를 유지하세요. [심각도 높은 권고](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh)는 DuckDB 샌드박스 탈출을 설명하며 1.782.0에서 수정되었습니다."
        ],
        "note": "Docker 안에서 localhost는 컨테이너 자체를 뜻하므로 서버와 워커가 접근할 수 있는 Ollama 주소를 입력하세요."
      },
      "overview": {
        "id": "what-is-windmill",
        "title": "Windmill이란?",
        "content": [
          "**Windmill은 스크립트를 입력 폼, API 엔드포인트, 예약 작업으로 만들고 스크립트를 이어 흐름을 구성합니다.** 앱 빌더와, 스크립트와 MCP 서버를 도구로 쓰는 AI 에이전트 단계도 있습니다.",
          "코드는 [GitHub](https://github.com/windmill-labs/windmill)에 있습니다. Windmill Labs는 클라우드와 Enterprise 라이선스를 판매하며, 이 리뷰는 무료 셀프 호스팅을 다룹니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**셀프 호스팅에는 Docker와 설정 파일 세 개가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[windmill.dev](https://www.windmill.dev/)"
          },
          {
            "항목": "Docker Compose",
            "받는 방법": "curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/docker-compose.yml -o docker-compose.yml && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/Caddyfile -o Caddyfile && curl -L https://raw.githubusercontent.com/windmill-labs/windmill/main/.env -o .env && docker compose up -d"
          },
          {
            "항목": "Kubernetes",
            "받는 방법": "[Helm chart](https://github.com/windmill-labs/windmill-helm-charts)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/windmill-labs/windmill)"
          },
          {
            "항목": "라이선스",
            "받는 방법": "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE)"
          },
          {
            "항목": "개인정보",
            "받는 방법": "[Windmill](https://www.windmill.dev/privacy_policy)"
          }
        ],
        "note": "http://localhost를 열고 설정 마법사를 마치세요. 기본 구성은 여러 컨테이너를 실행하며, 그중 워커 세 개는 각각 2 GB로 제한됩니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능과 로컬 모델",
        "content": [
          "**아래 목록은 문서와 README에 근거합니다.**"
        ],
        "items": [
          "시각적 흐름 편집기, 또는 Python이나 TypeScript로 작성하는 워크플로.",
          "[AI 에이전트 단계](https://www.windmill.dev/docs/core_concepts/ai_agents): 호스팅 제공자나 OpenAI 호환 Custom AI 엔드포인트를 사용합니다.",
          "일정, 웹훅, HTTP 라우트, 이벤트 트리거(일부 유료).",
          "모든 스크립트에 API 엔드포인트가 생깁니다.",
          "코딩 도우미용 MCP 서버와 에이전트 도구로 쓰는 MCP 서버."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**셀프 호스팅하면 워크플로, 작업 데이터, 비밀값은 자체 Postgres에 저장됩니다.** 프롬프트는 설정한 AI 제공자로 전송되며, 로컬 엔드포인트를 쓰면 내부망에 남습니다.",
          "[인스턴스 설정 소스](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte)에는 익명 사용 데이터를 수집한다고 되어 있으며, 버전, 기본 URL, 작업 및 사용자 수, 워커 자원, AI 모델 이름 같은 기능 사용 현황이 포함됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 확인하지 않았고 텔레메트리 스위치가 무엇을 바꾸는지도 확인하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사람과 그렇지 않은 사람",
        "items": [
          "**적합:** 노드만 쓰는 자동화보다 실제 코드를 선호하는 개발자.",
          "**적합:** 내부 도구와 에이전트를 한 서버에서 운영하려는 소규모 팀.",
          "**재고:** Docker나 프로그래밍 경험이 없는 사람.",
          "**재고:** 재판매나 내장을 계획하는 사람. 라이선스가 제한합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[n8n](/ko/power-local-llm/n8n-review)",
            "플랫폼": "셀프 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / fair-code",
            "주요 차이": "커넥터가 많은 노드 기반 자동화"
          },
          {
            "앱": "[Activepieces](/ko/power-local-llm/activepieces-review)",
            "플랫폼": "셀프 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "주요 차이": "더 단순한 빌더의 자동화 흐름"
          },
          {
            "앱": "[Sim](/ko/power-local-llm/sim-review)",
            "플랫폼": "셀프 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / Apache 2.0",
            "주요 차이": "AI 에이전트를 만드는 캔버스"
          }
        ],
        "note": "각 프로젝트의 최신 조건을 확인하세요. Windmill과 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Windmill은 오픈 소스인가요?",
            "a": "소스는 AGPLv3와 Apache 2.0이며 독점 Enterprise 부분이 있습니다. 라이선스 파일에 따르면 공식 이미지에는 비공개 코드도 포함됩니다."
          },
          {
            "q": "내부 사용에 상용 라이선스가 필요한가요?",
            "a": "라이선스에 따르면 Community Edition을 조직 안에서 그대로 쓰면 필요 없습니다. 재판매, 서비스 제공, 내장에는 필요합니다."
          },
          {
            "q": "Windows에서 실행되나요?",
            "a": "문서가 안내하는 Windows 방식은 Docker입니다. 네이티브 Windows 워커는 무료판에 포함되지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "자동화의 실체가 코드이고 자체 장비에서 돌리고 싶다면 Windmill은 좋은 선택입니다. 로컬 모델을 연결하기 전에 필요한 주소만 허용하고, 다른 사람이 서버에 접근하기 전에 기본 로그인을 교체하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Windmill self-hosting](https://www.windmill.dev/docs/advanced/self_host) — 설치와 첫 로그인",
          "[Windmill AI providers](https://www.windmill.dev/docs/core_concepts/ai_generation) — 로컬 엔드포인트와 주소 차단",
          "[Windmill AI agents](https://www.windmill.dev/docs/core_concepts/ai_agents) — 에이전트 단계와 제공자",
          "[Windmill pricing](https://www.windmill.dev/pricing) — 에디션과 제한",
          "[LICENSE](https://github.com/windmill-labs/windmill/blob/main/LICENSE) — 라이선스 조건",
          "[Instance settings source](https://github.com/windmill-labs/windmill/blob/main/frontend/src/lib/components/InstanceSettings.svelte) — 명시된 사용 데이터",
          "[GHSA-2jfj-x8j7-7mfh](https://github.com/windmill-labs/windmill/security/advisories/GHSA-2jfj-x8j7-7mfh) — 샌드박스 권고",
          "[Windmill 1.921.0](https://github.com/windmill-labs/windmill/releases/tag/v1.921.0) — 릴리스",
          "[Windmill privacy policy](https://www.windmill.dev/privacy_policy) — 회사와 데이터 처리"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — 셀프 호스팅 가능한 노드 기반 자동화.",
          "[Activepieces 리뷰](/ko/power-local-llm/activepieces-review) — 더 단순한 흐름 빌더.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
