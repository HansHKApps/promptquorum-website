// NocoBase Review (nocobase-review). Facts read 2026-12-23 from the official site, documentation and GitHub repository; not hands-on tested, no network capture.
// Slug: nocobase-review. See apps/nocobase.ts for sources, HQ and last-update notes.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/nocobase-review-hero-en.webp",
    "title": "NocoBase Review: AI Employees That Follow Your Permissions",
    "seoTitle": "NocoBase Review: AI Employees That Follow Your Permissions",
    "intro": "NocoBase is an open-source platform for building business systems with a no-code interface, and its AI employees can use cloud language models or local ones through Ollama. You host it yourself. This review covers installation, licence and editions, the local model setup, what goes online and what to compare.",
    "metaDescription": "NocoBase is a self-hosted no-code platform with AI employees: setup, licence and editions, Ollama local models, data flow and the alternatives.",
    "twitterDescription": "NocoBase review: self-hosted no-code business apps with AI employees; Ollama local models are a listed option.",
    "audience": "Teams and developers who want to build internal business systems on their own server, add AI agents with permissions, and need to know what stays local.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocobase review",
    "targetKeywords": [
      "nocobase review",
      "nocobase ollama",
      "nocobase self hosted",
      "nocobase ai employees",
      "open source no-code platform"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoBase is a self-hostable no-code platform for business systems whose AI employees, according to its README, work inside the app under the same permissions as people, using cloud or local models.** It bundles no model, so your data stays on your server only if the model you connect is local too, for example through Ollama.",
    "quickAnswerTop": {
      "en": {
        "question": "Can NocoBase use a local model?",
        "answer": "Yes, according to its documentation, and NocoBase’s AI employees work under the same permissions as people. The LLM service page lists Ollama local models next to OpenAI, Gemini, Claude, DeepSeek, Qwen and Kimi; a cloud provider you add receives the prompts and data sent to it.",
        "bullets": [
          "Community Edition is free; the paid editions are one-time licences.",
          "Install with Docker Compose or the `nb` command-line tool; there is no desktop installer.",
          "The repository’s default branch carries NocoBase 3 in beta; the stable line is 2.x."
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
        "label": "Get NocoBase",
        "anchor": "get-it"
      },
      {
        "label": "Install NocoBase With Docker",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-nocobase"
      },
      {
        "label": "AI and Local Models",
        "anchor": "local-setup"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "NocoBase is an open-source platform for building business systems with a visual no-code interface and AI employees."
          },
          {
            "type": "plain-terms",
            "text": "You model your data, build pages and workflows, and give AI employees roles and permissions to work on that data."
          }
        ],
        "items": [
          "Describes itself as an AI plus no-code platform; coding agents such as Claude Code and Codex can build on it through a command-line tool and skills.",
          "AI employees can help in forms and analysis and run back-end tasks, and every AI action follows role and field permissions, per the README.",
          "External agent platforms connect through MCP, HTTP APIs and the command line.",
          "Version 2.2.68 was released on 1 January 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested NocoBase. This review rests on the project’s repository, documentation and website."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get NocoBase",
        "content": [
          "**Create a `docker-compose.yml` with a database, replace `APP_KEY` with a random string, then run `docker compose pull` and `docker compose up -d`; the app opens at `http://localhost:13000`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[nocobase.com](https://www.nocobase.com)"
          },
          {
            "Item": "Source code",
            "Link": "[NocoBase on GitHub](https://github.com/nocobase/nocobase)"
          },
          {
            "Item": "Documentation",
            "Link": "[Product documentation](https://nocode.docs.nocobase.com/)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Docker Compose installation](https://nocode.docs.nocobase.com/get-started/installation/docker)"
          },
          {
            "Item": "Pricing",
            "Link": "[Editions and pricing](https://nocode.nocobase.com/en/pricing)"
          }
        ],
        "note": "A terminal with Docker and Docker Compose is required; the README also describes `npm install -g @nocobase/cli` followed by `nb init`. The Releases page carries no download files, so there is no desktop installer. The docs name a default login that should be changed after the first sign-in."
      },
      "setup": {
        "id": "setup",
        "title": "Install NocoBase With Docker",
        "content": [
          "**Steps from the Docker installation page; the README also offers `nb init --ui`.**"
        ],
        "numberedItems": [
          {
            "title": "Create the compose file",
            "whyItMatters": "Make a folder and add a docker-compose.yml with NocoBase and PostgreSQL, MySQL or MariaDB."
          },
          {
            "title": "Set the app key",
            "whyItMatters": "Replace APP_KEY with your own random string and pin an image version."
          },
          {
            "title": "Start it",
            "whyItMatters": "Run `docker compose pull` and `docker compose up -d`; the example maps port 13000."
          },
          {
            "title": "Secure the login",
            "whyItMatters": "Change the default password after the first login, then add an LLM service under AI Employees."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware Requirements",
        "content": [
          "**The system requirements page covers the application service itself, not the database.**"
        ],
        "items": [
          "Minimum: 1 CPU core and 2 GB of memory, for trials and very small use.",
          "Recommended: 2 cores and at least 4 GB.",
          "A local model in Ollama needs its own hardware on top."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "NocoBase"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "NocoBase": "2.2.68"
          },
          {
            "Attribute": "Last updated",
            "NocoBase": "1 January 2027"
          },
          {
            "Attribute": "Licence",
            "NocoBase": "NocoBase License (Apache-2.0 plus extra terms)"
          },
          {
            "Attribute": "Platform",
            "NocoBase": "Self-hosted: Docker Compose, `nb` CLI"
          },
          {
            "Attribute": "Local models",
            "NocoBase": "Ollama or cloud LLM services"
          },
          {
            "Attribute": "Price",
            "NocoBase": "Community free; paid one-time licences"
          },
          {
            "Attribute": "Maintainer",
            "NocoBase": "NOCOBASE PTE. LTD. (Singapore)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocobase",
        "title": "What NocoBase Does",
        "content": [
          "**NocoBase is a platform for building business systems such as CRM, ticketing or asset tracking, with data models, pages, workflows and permissions set up visually.** The README says people build in a WYSIWYG no-code interface while coding agents such as Claude Code, Codex and Cursor work through a command-line tool and skills; both can edit the same system.",
          "AI employees are the in-app agents: the README says they get business context automatically, help with analysis, Q&A and form filling in the front end, and handle tasks such as document recognition in the back end. Each has its own role with field-level permissions, and an audit log records data changes.",
          "External agent platforms such as Dify and n8n connect through MCP, HTTP APIs and the command line, per the README. The repository carries two product lines: its default branch is NocoBase 3, released as beta builds, and this review covers the stable 2.x line."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI Employees and Local Models",
        "content": [
          "**Add an LLM service under AI Employees in the system settings, choose a provider, enter the API key and, where needed, a base URL, then enable the models.** The docs list Ollama local models as a provider but give no Ollama-specific values, so the base URL and model names come from your own Ollama setup."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "LLM service",
            "Purpose": "Provider, title, API key, optional base URL, enabled models"
          },
          {
            "Setting": "Providers listed",
            "Purpose": "OpenAI, Gemini, Claude, DeepSeek, Qwen, Kimi, Ollama local models"
          },
          {
            "Setting": "`@nocobase/plugin-ai`",
            "Purpose": "AI employees plugin, built in, no separate install"
          },
          {
            "Setting": "Community Edition",
            "Purpose": "Pricing page: most AI employee capabilities included"
          },
          {
            "Setting": "Advanced AI",
            "Purpose": "Listed under the Professional and Enterprise editions"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "content": [
          "**Built-in AI employees listed in the quick start.**"
        ],
        "items": [
          "Dex: translate, format and extract field data.",
          "Viz: analyse trends and key figures.",
          "Lexi translates, and Ellis writes and summarises email."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**Based on the installation and system requirements pages.**"
        ],
        "items": [
          "Changing APP_KEY later: old tokens stop working.",
          "Keeping the default admin password.",
          "Running production on macOS: the docs suggest Linux servers.",
          "Using the latest tag in production instead of a pinned version."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Self-hosting keeps your business data on your server only if the model behind the AI employees is local too.**"
        ],
        "items": [
          "A cloud provider you add as LLM service (OpenAI, Gemini, Claude and others are listed) receives the prompts and the record data sent to it.",
          "The README says every AI action follows the same field-level permissions as human users, and an audit log makes data changes traceable.",
          "The Docker documentation names a default login (`admin@nocobase.com`, password `admin123`) and says to change the password after the first login.",
          "The Docker installation page says nothing about telemetry or data sent to NocoBase, and no privacy policy for self-hosted use was found.",
          "For the 2.x line the licence text does not allow removing the NocoBase brand, name, link and version information from the interface except the main logo; commercial editions may change it."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoBase vs. Alternatives",
        "content": [
          "These also build internal tools or automations on your own server."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "NocoBase",
            "Pick it when": "You want a data-model-driven no-code platform with AI employees and permissions",
            "Price": "Free Community, paid licences"
          },
          {
            "Tool": "[Budibase](/power-local-llm/budibase-review)",
            "Pick it when": "You want agents and automations with OpenAI-compatible providers",
            "Price": "Free Community plan"
          },
          {
            "Tool": "[ToolJet](/power-local-llm/tooljet-review)",
            "Pick it when": "You want an internal-tool builder with an MCP server",
            "Price": "Free Community Edition"
          },
          {
            "Tool": "[Baserow](/power-local-llm/baserow-review)",
            "Pick it when": "You want a no-code database with an AI field",
            "Price": "Freemium"
          },
          {
            "Tool": "[n8n](/power-local-llm/n8n-review)",
            "Pick it when": "You want workflow automation rather than app building",
            "Price": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is NocoBase free?",
            "a": "The Community Edition is free to self-host with no user or app limits, according to the pricing page. Standard ($800) and Professional ($8,000) are one-time licences and Enterprise is by quote, with the extra features listed on that page. The vendor bills these prices in US dollars."
          },
          {
            "q": "Which version does this review cover?",
            "a": "The stable 2.x line, latest release 2.2.68. The repository’s default branch is NocoBase 3, published as beta builds under a newer licence text, so check which line you install."
          },
          {
            "q": "Which coding agents does it work with?",
            "a": "The README names Claude Code, Cursor, Codex, OpenCode and TRAE and says agents get a command-line tool and skills. Whether such an agent runs a local model depends on the agent."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "NocoBase suits teams that want business systems on their own server, with AI employees bound to the same permissions as users, and can run Docker or the `nb` tool.",
          "The reservations: no model is bundled, some AI features sit in paid editions, the repository carries two product lines and the docs give no Ollama-specific setup values."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/nocobase/nocobase) — README, licence and releases.",
          "[LLM service](https://nocode.docs.nocobase.com/ai-employees/features/llm-service) — providers including Ollama.",
          "[Docker installation](https://nocode.docs.nocobase.com/get-started/installation/docker) — compose steps and default login.",
          "[Pricing](https://nocode.nocobase.com/en/pricing) — editions and what they add.",
          "[Licence](https://github.com/nocobase/nocobase/blob/v2.2.68/LICENSE.txt) — licence text of the 2.2.68 release.",
          "[Releases](https://github.com/nocobase/nocobase/releases) — version 2.2.68."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Baserow Review](/power-local-llm/baserow-review) — self-hosted no-code database with an AI field.",
          "[n8n Review](/power-local-llm/n8n-review) — workflow automation with local model nodes.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "AI employees work under the same permissions as users",
      "fact": "The README says every AI action follows the same field-level permissions as human users and an audit log records data changes.",
      "sourceUrl": "https://github.com/nocobase/nocobase",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://www.nocobase.com/"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/nocobase-review-hero-de.webp",
    "title": "NocoBase Review: KI-Mitarbeiter, die Ihre Rechte beachten",
    "seoTitle": "NocoBase Review: KI-Mitarbeiter, die Ihre Rechte beachten",
    "intro": "NocoBase ist eine Open-Source-Plattform, mit der Sie Geschäftssysteme über eine No-Code-Oberfläche bauen; die KI-Mitarbeiter können Cloud-Sprachmodelle oder lokale Modelle über Ollama nutzen. Sie hosten sie selbst. Diese Rezension behandelt Installation, Lizenz und Editionen, das lokale Modell, den Datenverkehr und Alternativen.",
    "metaDescription": "NocoBase ist eine selbst gehostete No-Code-Plattform mit KI-Mitarbeitern: Einrichtung, Lizenz, Editionen, lokale Ollama-Modelle, Datenfluss, Alternativen.",
    "twitterDescription": "NocoBase Review: selbst gehostete No-Code-Geschäftsapps mit KI-Mitarbeitern; lokale Ollama-Modelle sind eine genannte Option.",
    "audience": "Teams und Entwickler, die interne Geschäftssysteme auf eigenem Server bauen, KI-Agenten mit Berechtigungen ergänzen und wissen müssen, was lokal bleibt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocobase review",
    "targetKeywords": [
      "nocobase test",
      "nocobase ollama",
      "nocobase selbst hosten",
      "nocobase ki-mitarbeiter",
      "open source no-code plattform"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoBase ist eine selbst hostbare No-Code-Plattform für Geschäftssysteme, deren KI-Mitarbeiter laut README mit denselben Berechtigungen wie Personen in der App arbeiten, mit Cloud- oder lokalen Modellen.** Es wird kein Modell mitgeliefert; Ihre Daten bleiben nur dann auf Ihrem Server, wenn auch das angebundene Modell lokal läuft, etwa über Ollama.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann NocoBase ein lokales Modell nutzen?",
        "answer": "Ja, laut Dokumentation, und die KI-Mitarbeiter von NocoBase arbeiten mit denselben Berechtigungen wie Personen. Die Seite zum LLM-Dienst nennt lokale Ollama-Modelle neben OpenAI, Gemini, Claude, DeepSeek, Qwen und Kimi; ein hinzugefügter Cloud-Anbieter erhält die gesendeten Prompts und Daten.",
        "bullets": [
          "Die Community-Edition ist kostenlos; die kostenpflichtigen Editionen sind einmalige Lizenzen.",
          "Installation mit Docker Compose oder dem Kommandozeilenwerkzeug `nb`; einen Desktop-Installer gibt es nicht.",
          "Der Standard-Branch des Repositorys enthält NocoBase 3 als Beta; die stabile Linie ist 2.x."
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
        "label": "NocoBase holen",
        "anchor": "get-it"
      },
      {
        "label": "NocoBase mit Docker installieren",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-nocobase"
      },
      {
        "label": "KI und lokale Modelle",
        "anchor": "local-setup"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "NocoBase ist eine Open-Source-Plattform zum Bauen von Geschäftssystemen mit visueller No-Code-Oberfläche und KI-Mitarbeitern."
          },
          {
            "type": "plain-terms",
            "text": "Sie modellieren Ihre Daten, bauen Seiten und Workflows und geben KI-Mitarbeitern Rollen und Berechtigungen für diese Daten."
          }
        ],
        "items": [
          "Versteht sich als KI-plus-No-Code-Plattform; Coding-Agenten wie Claude Code und Codex können über ein Kommandozeilenwerkzeug und Skills darauf aufbauen.",
          "KI-Mitarbeiter helfen in Formularen und Analysen und führen Hintergrundaufgaben aus; laut README folgt jede KI-Aktion den Rollen- und Feldberechtigungen.",
          "Externe Agentenplattformen verbinden sich über MCP, HTTP-APIs und die Kommandozeile.",
          "Version 2.2.68 erschien am 1. Januar 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat NocoBase nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Website des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "NocoBase holen",
        "content": [
          "**Legen Sie eine `docker-compose.yml` mit einer Datenbank an, ersetzen Sie `APP_KEY` durch eine Zufallszeichenfolge und führen Sie `docker compose pull` und `docker compose up -d` aus; die App öffnet sich unter `http://localhost:13000`.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[nocobase.com](https://www.nocobase.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[NocoBase auf GitHub](https://github.com/nocobase/nocobase)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Produktdokumentation](https://nocode.docs.nocobase.com/)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Installation mit Docker Compose](https://nocode.docs.nocobase.com/get-started/installation/docker)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Editionen und Preise](https://nocode.nocobase.com/en/pricing)"
          }
        ],
        "note": "Nötig sind ein Terminal mit Docker und Docker Compose; die README beschreibt außerdem `npm install -g @nocobase/cli` gefolgt von `nb init`. Die Releases-Seite enthält keine Download-Dateien, einen Desktop-Installer gibt es also nicht. Die Doku nennt ein Standard-Login, das nach der ersten Anmeldung geändert werden sollte."
      },
      "setup": {
        "id": "setup",
        "title": "NocoBase mit Docker installieren",
        "content": [
          "**Schritte laut Docker-Installationsseite; das README bietet auch `nb init --ui`.**"
        ],
        "numberedItems": [
          {
            "title": "Compose-Datei anlegen",
            "whyItMatters": "Einen Ordner erstellen und eine docker-compose.yml mit NocoBase und PostgreSQL, MySQL oder MariaDB hinzufügen."
          },
          {
            "title": "App-Schlüssel setzen",
            "whyItMatters": "APP_KEY durch eine eigene Zufallszeichenfolge ersetzen und eine Image-Version festlegen."
          },
          {
            "title": "Starten",
            "whyItMatters": "`docker compose pull` und `docker compose up -d` ausführen; im Beispiel ist es Port 13000."
          },
          {
            "title": "Anmeldung absichern",
            "whyItMatters": "Nach der ersten Anmeldung das Standardpasswort ändern und unter AI Employees einen LLM-Dienst anlegen."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Die Seite zu den Systemanforderungen gilt für den Anwendungsdienst selbst, nicht für die Datenbank.**"
        ],
        "items": [
          "Minimum: 1 CPU-Kern und 2 GB Arbeitsspeicher, für Tests und sehr kleine Nutzung.",
          "Empfohlen: 2 Kerne und mindestens 4 GB.",
          "Ein lokales Modell in Ollama braucht zusätzlich eigene Hardware."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "NocoBase"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "NocoBase": "2.2.68"
          },
          {
            "Merkmal": "Letztes Update",
            "NocoBase": "1. Januar 2027"
          },
          {
            "Merkmal": "Lizenz",
            "NocoBase": "NocoBase-Lizenz (Apache-2.0 plus Zusatzbedingungen)"
          },
          {
            "Merkmal": "Plattform",
            "NocoBase": "Selbst gehostet: Docker Compose, `nb`-CLI"
          },
          {
            "Merkmal": "Lokale Modelle",
            "NocoBase": "Ollama oder Cloud-LLM-Dienste"
          },
          {
            "Merkmal": "Preis",
            "NocoBase": "Community kostenlos; kostenpflichtige Einmallizenzen"
          },
          {
            "Merkmal": "Betreiber",
            "NocoBase": "NOCOBASE PTE. LTD. (Singapur)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocobase",
        "title": "Was NocoBase macht",
        "content": [
          "**NocoBase ist eine Plattform für Geschäftssysteme wie CRM, Ticketing oder Asset-Verwaltung, bei der Datenmodelle, Seiten, Workflows und Berechtigungen visuell eingerichtet werden.** Laut README bauen Menschen in einer visuellen No-Code-Oberfläche, während Coding-Agenten wie Claude Code, Codex und Cursor über ein Kommandozeilenwerkzeug und Skills arbeiten; beide können dasselbe System bearbeiten.",
          "KI-Mitarbeiter sind die Agenten in der App: Laut README erhalten sie den Geschäftskontext automatisch, helfen im Frontend bei Analyse, Fragen und Formularen und übernehmen im Backend Aufgaben wie Dokumentenerkennung. Jeder hat eine eigene Rolle mit feldgenauen Berechtigungen, und ein Audit-Log protokolliert Datenänderungen.",
          "Externe Agentenplattformen wie Dify und n8n verbinden sich laut README über MCP, HTTP-APIs und die Kommandozeile. Das Repository enthält zwei Produktlinien: Der Standard-Branch ist NocoBase 3 in Beta-Builds; diese Rezension behandelt die stabile Linie 2.x."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "KI-Mitarbeiter und lokale Modelle",
        "content": [
          "**Fügen Sie in den Systemeinstellungen unter KI-Mitarbeiter einen LLM-Dienst hinzu, wählen Sie einen Anbieter, tragen Sie API-Schlüssel und bei Bedarf eine Basis-URL ein und aktivieren Sie die Modelle.** Die Doku nennt lokale Ollama-Modelle als Anbieter, aber keine Ollama-spezifischen Werte; Basis-URL und Modellnamen stammen aus Ihrer eigenen Ollama-Einrichtung."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "LLM-Dienst",
            "Zweck": "Anbieter, Titel, API-Schlüssel, optionale Basis-URL, aktivierte Modelle"
          },
          {
            "Einstellung": "Genannte Anbieter",
            "Zweck": "OpenAI, Gemini, Claude, DeepSeek, Qwen, Kimi, lokale Ollama-Modelle"
          },
          {
            "Einstellung": "`@nocobase/plugin-ai`",
            "Zweck": "Plugin für KI-Mitarbeiter, integriert, keine eigene Installation"
          },
          {
            "Einstellung": "Community-Edition",
            "Zweck": "Preisseite: die meisten Funktionen der KI-Mitarbeiter enthalten"
          },
          {
            "Einstellung": "Erweiterte KI",
            "Zweck": "Bei den Editionen Professional und Enterprise aufgeführt"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Eingebaute KI-Mitarbeiter laut Schnellstart.**"
        ],
        "items": [
          "Dex: Felddaten übersetzen, formatieren und extrahieren.",
          "Viz: Trends und Kennzahlen auswerten.",
          "Lexi übersetzt, Ellis schreibt und fasst E-Mails zusammen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Nach den Seiten zu Installation und Systemanforderungen.**"
        ],
        "items": [
          "APP_KEY nachträglich ändern: Alte Tokens werden ungültig.",
          "Das Standard-Admin-Passwort behalten.",
          "Produktiv auf macOS betreiben: Die Dokumentation empfiehlt Linux-Server.",
          "In Produktion den latest-Tag statt einer festen Version nutzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Selbst gehostet bleiben Ihre Geschäftsdaten nur dann auf Ihrem Server, wenn auch das Modell hinter den KI-Mitarbeitern lokal läuft.**"
        ],
        "items": [
          "Ein als LLM-Dienst hinzugefügter Cloud-Anbieter (genannt werden OpenAI, Gemini, Claude und weitere) erhält die Prompts und die mitgesendeten Datensätze.",
          "Laut README folgt jede KI-Aktion denselben feldgenauen Berechtigungen wie menschliche Nutzer, und ein Audit-Log macht Datenänderungen nachvollziehbar.",
          "Die Docker-Dokumentation nennt ein Standard-Login (`admin@nocobase.com`, Passwort `admin123`) und rät, das Passwort nach dem ersten Login zu ändern.",
          "Die Docker-Installationsseite sagt nichts zu Telemetrie oder Daten, die an NocoBase gehen; eine Datenschutzerklärung für den Selbstbetrieb wurde nicht gefunden.",
          "Für die Linie 2.x erlaubt der Lizenztext nicht, Marke, Name, Link und Versionsangaben von NocoBase aus der Oberfläche zu entfernen, außer dem Haupt-Logo; kommerzielle Editionen dürfen sie ändern."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoBase im Vergleich mit Alternativen",
        "content": [
          "Auch diese bauen interne Werkzeuge oder Automatisierungen auf Ihrem eigenen Server."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "NocoBase",
            "Sinnvoll, wenn": "Sie wollen eine datenmodellgetriebene No-Code-Plattform mit KI-Mitarbeitern und Berechtigungen",
            "Preis": "Community kostenlos, Lizenzen kostenpflichtig"
          },
          {
            "Werkzeug": "[Budibase](/de/power-local-llm/budibase-review)",
            "Sinnvoll, wenn": "Sie wollen Agenten und Automatisierungen mit OpenAI-kompatiblen Anbietern",
            "Preis": "Community-Tarif kostenlos"
          },
          {
            "Werkzeug": "[ToolJet](/de/power-local-llm/tooljet-review)",
            "Sinnvoll, wenn": "Sie wollen einen Baukasten für interne Werkzeuge mit MCP-Server",
            "Preis": "Community-Edition kostenlos"
          },
          {
            "Werkzeug": "[Baserow](/de/power-local-llm/baserow-review)",
            "Sinnvoll, wenn": "Sie wollen eine No-Code-Datenbank mit KI-Feld",
            "Preis": "Freemium"
          },
          {
            "Werkzeug": "[n8n](/de/power-local-llm/n8n-review)",
            "Sinnvoll, wenn": "Sie wollen Workflow-Automatisierung statt App-Bau",
            "Preis": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist NocoBase kostenlos?",
            "a": "Die Community-Edition ist laut Preisseite kostenlos selbst hostbar, ohne Nutzer- oder App-Limit. Standard ($800) und Professional ($8,000) sind einmalige Lizenzen, Enterprise gibt es auf Anfrage; die zusätzlichen Funktionen stehen auf dieser Seite. Die Preise werden vom Anbieter in US-Dollar berechnet."
          },
          {
            "q": "Welche Version behandelt diese Rezension?",
            "a": "Die stabile Linie 2.x, jüngstes Release 2.2.68. Der Standard-Branch des Repositorys ist NocoBase 3, veröffentlicht als Beta-Builds unter einem neueren Lizenztext; prüfen Sie daher, welche Linie Sie installieren."
          },
          {
            "q": "Mit welchen Coding-Agenten funktioniert es?",
            "a": "Die README nennt Claude Code, Cursor, Codex, OpenCode und TRAE und sagt, Agenten erhielten ein Kommandozeilenwerkzeug und Skills. Ob ein solcher Agent ein lokales Modell nutzt, hängt vom Agenten ab."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "NocoBase eignet sich für Teams, die Geschäftssysteme auf eigenem Server wollen, mit KI-Mitarbeitern an denselben Berechtigungen wie Nutzer, und die Docker oder das Werkzeug `nb` bedienen können.",
          "Die Vorbehalte: Es wird kein Modell mitgeliefert, einige KI-Funktionen liegen in kostenpflichtigen Editionen, das Repository enthält zwei Produktlinien, und die Doku nennt keine Ollama-spezifischen Einrichtungswerte."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/nocobase/nocobase) — README, Lizenz und Releases.",
          "[LLM-Dienst](https://nocode.docs.nocobase.com/ai-employees/features/llm-service) — Anbieter einschließlich Ollama.",
          "[Docker-Installation](https://nocode.docs.nocobase.com/get-started/installation/docker) — Compose-Schritte und Standard-Login.",
          "[Preise](https://nocode.nocobase.com/en/pricing) — Editionen und ihre Zusatzfunktionen.",
          "[Lizenz](https://github.com/nocobase/nocobase/blob/v2.2.68/LICENSE.txt) — Lizenztext des Releases 2.2.68.",
          "[Releases](https://github.com/nocobase/nocobase/releases) — Version 2.2.68."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Baserow Review](/de/power-local-llm/baserow-review) — selbst gehostete No-Code-Datenbank mit KI-Feld.",
          "[n8n Review](/de/power-local-llm/n8n-review) — Workflow-Automatisierung mit Knoten für lokale Modelle.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/nocobase-review-hero-es.webp",
    "title": "NocoBase Review: empleados de IA que respetan tus permisos",
    "seoTitle": "NocoBase Review: empleados de IA que respetan tus permisos",
    "intro": "NocoBase es una plataforma de código abierto para crear sistemas de negocio con una interfaz no-code; sus empleados de IA pueden usar modelos de lenguaje en la nube o modelos locales mediante Ollama. La alojas tú. Esta reseña cubre la instalación, la licencia y las ediciones, el modelo local, qué datos salen y con qué compararla.",
    "metaDescription": "NocoBase es una plataforma no-code autoalojada con empleados de IA: instalación, licencia, ediciones, modelos locales con Ollama, datos y alternativas.",
    "twitterDescription": "Reseña de NocoBase: apps de negocio no-code autoalojadas con empleados de IA; los modelos locales de Ollama son una opción indicada.",
    "audience": "Equipos y desarrolladores que quieren crear sistemas internos en su propio servidor, añadir agentes de IA con permisos y saber qué se queda en local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocobase review",
    "targetKeywords": [
      "reseña nocobase",
      "nocobase ollama",
      "nocobase autoalojado",
      "nocobase empleados de ia",
      "plataforma no-code de código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoBase es una plataforma no-code autoalojable para sistemas de negocio cuyos empleados de IA, según el README, trabajan dentro de la app con los mismos permisos que las personas, con modelos en la nube o locales.** No incluye ningún modelo, así que tus datos solo se quedan en tu servidor si el modelo conectado también es local, por ejemplo mediante Ollama.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede NocoBase usar un modelo local?",
        "answer": "Sí, según su documentación, y los empleados de IA de NocoBase trabajan con los mismos permisos que las personas. La página del servicio LLM menciona los modelos locales de Ollama junto a OpenAI, Gemini, Claude, DeepSeek, Qwen y Kimi; un proveedor en la nube que añadas recibe los prompts y los datos enviados.",
        "bullets": [
          "La edición Community es gratuita; las ediciones de pago son licencias únicas.",
          "Se instala con Docker Compose o con la herramienta de línea de comandos `nb`; no hay instalador de escritorio.",
          "La rama por defecto del repositorio contiene NocoBase 3 en beta; la línea estable es la 2.x."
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
        "label": "Obtener NocoBase",
        "anchor": "get-it"
      },
      {
        "label": "Instalar NocoBase con Docker",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-nocobase"
      },
      {
        "label": "IA y modelos locales",
        "anchor": "local-setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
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
            "text": "NocoBase es una plataforma de código abierto para crear sistemas de negocio con una interfaz visual no-code y empleados de IA."
          },
          {
            "type": "plain-terms",
            "text": "Modelas tus datos, creas páginas y flujos de trabajo y das a los empleados de IA roles y permisos sobre esos datos."
          }
        ],
        "items": [
          "Se presenta como plataforma de IA más no-code; agentes de programación como Claude Code y Codex pueden construir sobre ella con una herramienta de línea de comandos y skills.",
          "Los empleados de IA ayudan en formularios y análisis y ejecutan tareas de fondo; según el README, cada acción de IA respeta los permisos de rol y de campo.",
          "Las plataformas de agentes externas se conectan mediante MCP, API HTTP y la línea de comandos.",
          "La versión 2.2.68 se publicó el 1 de enero de 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado NocoBase en la práctica. Esta reseña se basa en el repositorio, la documentación y la web del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener NocoBase",
        "content": [
          "**Crea un `docker-compose.yml` con una base de datos, sustituye `APP_KEY` por una cadena aleatoria y ejecuta `docker compose pull` y `docker compose up -d`; la app se abre en `http://localhost:13000`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[nocobase.com](https://www.nocobase.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[NocoBase en GitHub](https://github.com/nocobase/nocobase)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación del producto](https://nocode.docs.nocobase.com/)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Instalación con Docker Compose](https://nocode.docs.nocobase.com/get-started/installation/docker)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Ediciones y precios](https://nocode.nocobase.com/en/pricing)"
          }
        ],
        "note": "Hace falta un terminal con Docker y Docker Compose; el README describe además `npm install -g @nocobase/cli` seguido de `nb init`. La página de Releases no incluye archivos de descarga, así que no hay instalador de escritorio. La documentación indica un acceso por defecto que conviene cambiar tras el primer inicio de sesión."
      },
      "setup": {
        "id": "setup",
        "title": "Instalar NocoBase con Docker",
        "content": [
          "**Pasos de la página de instalación con Docker; el README ofrece además `nb init --ui`.**"
        ],
        "numberedItems": [
          {
            "title": "Crea el archivo compose",
            "whyItMatters": "Crea una carpeta con un docker-compose.yml con NocoBase y PostgreSQL, MySQL o MariaDB."
          },
          {
            "title": "Define la clave de la app",
            "whyItMatters": "Sustituye APP_KEY por una cadena aleatoria propia y fija una versión de imagen."
          },
          {
            "title": "Arranca",
            "whyItMatters": "Ejecuta `docker compose pull` y `docker compose up -d`; el ejemplo usa el puerto 13000."
          },
          {
            "title": "Protege el acceso",
            "whyItMatters": "Cambia la contraseña por defecto y añade un servicio LLM en AI Employees."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**La página de requisitos cubre el servicio de la aplicación, no la base de datos.**"
        ],
        "items": [
          "Mínimo: 1 núcleo y 2 GB de memoria, para pruebas o un uso muy pequeño.",
          "Recomendado: 2 núcleos y al menos 4 GB.",
          "Un modelo local en Ollama necesita hardware adicional."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "NocoBase"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "NocoBase": "2.2.68"
          },
          {
            "Atributo": "Última actualización",
            "NocoBase": "1 de enero de 2027"
          },
          {
            "Atributo": "Licencia",
            "NocoBase": "Licencia de NocoBase (Apache-2.0 más condiciones adicionales)"
          },
          {
            "Atributo": "Plataforma",
            "NocoBase": "Autoalojado: Docker Compose, CLI `nb`"
          },
          {
            "Atributo": "Modelos locales",
            "NocoBase": "Ollama o servicios LLM en la nube"
          },
          {
            "Atributo": "Precio",
            "NocoBase": "Community gratis; licencias únicas de pago"
          },
          {
            "Atributo": "Mantenedor",
            "NocoBase": "NOCOBASE PTE. LTD. (Singapur)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocobase",
        "title": "Qué hace NocoBase",
        "content": [
          "**NocoBase es una plataforma para crear sistemas de negocio como CRM, tickets o control de activos, con modelos de datos, páginas, flujos de trabajo y permisos configurados de forma visual.** Según el README, las personas construyen en una interfaz no-code visual mientras agentes de programación como Claude Code, Codex y Cursor trabajan con una herramienta de línea de comandos y skills; ambos pueden editar el mismo sistema.",
          "Los empleados de IA son los agentes dentro de la app: según el README, reciben el contexto de negocio automáticamente, ayudan con análisis, preguntas y formularios en el frontend y se encargan de tareas como el reconocimiento de documentos en el backend. Cada uno tiene su propio rol con permisos por campo, y un registro de auditoría anota los cambios de datos.",
          "Plataformas de agentes externas como Dify y n8n se conectan mediante MCP, API HTTP y la línea de comandos, según el README. El repositorio contiene dos líneas de producto: su rama por defecto es NocoBase 3, en compilaciones beta; esta reseña cubre la línea estable 2.x."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Empleados de IA y modelos locales",
        "content": [
          "**Añade un servicio LLM en los ajustes del sistema, en Empleados de IA, elige un proveedor, introduce la clave de API y, si hace falta, una URL base, y activa los modelos.** La documentación menciona los modelos locales de Ollama como proveedor, pero no da valores específicos de Ollama; la URL base y los nombres de modelo salen de tu propia configuración de Ollama."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "Servicio LLM",
            "Para qué sirve": "Proveedor, título, clave de API, URL base opcional, modelos activados"
          },
          {
            "Ajuste": "Proveedores citados",
            "Para qué sirve": "OpenAI, Gemini, Claude, DeepSeek, Qwen, Kimi, modelos locales de Ollama"
          },
          {
            "Ajuste": "`@nocobase/plugin-ai`",
            "Para qué sirve": "Plugin de empleados de IA, integrado, sin instalación aparte"
          },
          {
            "Ajuste": "Edición Community",
            "Para qué sirve": "Página de precios: incluye la mayoría de las funciones de los empleados de IA"
          },
          {
            "Ajuste": "IA avanzada",
            "Para qué sirve": "Aparece en las ediciones Professional y Enterprise"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "content": [
          "**Empleados de IA integrados según la guía rápida.**"
        ],
        "items": [
          "Dex: traducir, dar formato y extraer datos.",
          "Viz: analizar tendencias e indicadores.",
          "Lexi traduce y Ellis redacta y resume correos."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**Según las páginas de instalación y requisitos.**"
        ],
        "items": [
          "Cambiar APP_KEY después: los tokens antiguos dejan de valer.",
          "Mantener la contraseña de administrador por defecto.",
          "Usar macOS en producción: la documentación recomienda Linux.",
          "Usar la etiqueta latest en producción en lugar de una versión fija."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Autoalojar mantiene tus datos de negocio en tu servidor solo si el modelo que hay detrás de los empleados de IA también es local.**"
        ],
        "items": [
          "Un proveedor en la nube añadido como servicio LLM (se citan OpenAI, Gemini, Claude y otros) recibe los prompts y los registros enviados con ellos.",
          "Según el README, cada acción de IA sigue los mismos permisos por campo que los usuarios humanos, y un registro de auditoría permite rastrear los cambios de datos.",
          "La documentación de Docker indica un acceso por defecto (`admin@nocobase.com`, contraseña `admin123`) y pide cambiar la contraseña tras el primer inicio de sesión.",
          "La página de instalación con Docker no dice nada sobre telemetría ni sobre datos enviados a NocoBase, y no se encontró una política de privacidad para el uso autoalojado.",
          "En la línea 2.x, el texto de la licencia no permite quitar de la interfaz la marca, el nombre, el enlace ni la información de versión de NocoBase, salvo el logotipo principal; las ediciones comerciales pueden cambiarlos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoBase frente a las alternativas",
        "content": [
          "Estas también crean herramientas internas o automatizaciones en tu propio servidor."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "NocoBase",
            "Elígela si": "Quieres una plataforma no-code guiada por el modelo de datos, con empleados de IA y permisos",
            "Precio": "Community gratis, licencias de pago"
          },
          {
            "Herramienta": "[Budibase](/es/power-local-llm/budibase-review)",
            "Elígela si": "Quieres agentes y automatizaciones con proveedores compatibles con OpenAI",
            "Precio": "Plan Community gratuito"
          },
          {
            "Herramienta": "[ToolJet](/es/power-local-llm/tooljet-review)",
            "Elígela si": "Quieres un constructor de herramientas internas con servidor MCP",
            "Precio": "Edición Community gratuita"
          },
          {
            "Herramienta": "[Baserow](/es/power-local-llm/baserow-review)",
            "Elígela si": "Quieres una base de datos no-code con campo de IA",
            "Precio": "Freemium"
          },
          {
            "Herramienta": "[n8n](/es/power-local-llm/n8n-review)",
            "Elígela si": "Quieres automatización de flujos en lugar de crear apps",
            "Precio": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿NocoBase es gratis?",
            "a": "La edición Community se puede autoalojar gratis y sin límite de usuarios ni de apps, según la página de precios. Standard ($800) y Professional ($8,000) son licencias únicas y Enterprise es bajo presupuesto, con las funciones adicionales indicadas en esa página. El proveedor cobra los precios en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "q": "¿Qué versión cubre esta reseña?",
            "a": "La línea estable 2.x, última versión 2.2.68. La rama por defecto del repositorio es NocoBase 3, publicada como compilaciones beta con un texto de licencia más reciente; comprueba qué línea instalas."
          },
          {
            "q": "¿Con qué agentes de programación funciona?",
            "a": "El README cita Claude Code, Cursor, Codex, OpenCode y TRAE y dice que los agentes reciben una herramienta de línea de comandos y skills. Que un agente así use un modelo local depende del agente."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "NocoBase encaja con equipos que quieren sistemas de negocio en su propio servidor, con empleados de IA sujetos a los mismos permisos que los usuarios, y que saben usar Docker o la herramienta `nb`.",
          "Las reservas: no incluye ningún modelo, algunas funciones de IA están en ediciones de pago, el repositorio contiene dos líneas de producto y la documentación no da valores de configuración específicos de Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/nocobase/nocobase) — README, licencia y versiones.",
          "[Servicio LLM](https://nocode.docs.nocobase.com/ai-employees/features/llm-service) — proveedores, incluido Ollama.",
          "[Instalación con Docker](https://nocode.docs.nocobase.com/get-started/installation/docker) — pasos de Compose y acceso por defecto.",
          "[Precios](https://nocode.nocobase.com/en/pricing) — ediciones y lo que añaden.",
          "[Licencia](https://github.com/nocobase/nocobase/blob/v2.2.68/LICENSE.txt) — texto de la licencia de la versión 2.2.68.",
          "[Versiones](https://github.com/nocobase/nocobase/releases) — versión 2.2.68."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Baserow](/es/power-local-llm/baserow-review) — base de datos no-code autoalojada con campo de IA.",
          "[Reseña de n8n](/es/power-local-llm/n8n-review) — automatización de flujos con nodos de modelos locales.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/nocobase-review-hero-fr.webp",
    "title": "NocoBase Review : des employés IA soumis à vos permissions",
    "seoTitle": "NocoBase Review : des employés IA soumis à vos permissions",
    "intro": "NocoBase est une plateforme open source pour créer des systèmes métier avec une interface no-code ; ses employés IA peuvent utiliser des modèles de langage cloud ou des modèles locaux via Ollama. Vous l’hébergez vous-même. Ce test couvre l’installation, la licence et les éditions, le modèle local, ce qui sort en ligne et les alternatives.",
    "metaDescription": "NocoBase est une plateforme no-code auto-hébergée avec employés IA : installation, licence, éditions, modèles locaux Ollama, données et alternatives.",
    "twitterDescription": "NocoBase Review : apps métier no-code auto-hébergées avec employés IA ; les modèles locaux Ollama sont une option indiquée.",
    "audience": "Équipes et développeurs qui veulent créer des systèmes internes sur leur propre serveur, ajouter des agents IA avec permissions et savoir ce qui reste en local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocobase review",
    "targetKeywords": [
      "test nocobase",
      "nocobase ollama",
      "nocobase auto-hébergé",
      "nocobase employés ia",
      "plateforme no-code open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoBase est une plateforme no-code auto-hébergeable pour systèmes métier, dont les employés IA, selon le README, travaillent dans l’application avec les mêmes permissions que les personnes, avec des modèles cloud ou locaux.** Aucun modèle n’est fourni : vos données ne restent sur votre serveur que si le modèle connecté est lui aussi local, par exemple via Ollama.",
    "quickAnswerTop": {
      "fr": {
        "question": "NocoBase peut-il utiliser un modèle local ?",
        "answer": "Oui, selon sa documentation, et les employés IA de NocoBase travaillent avec les mêmes permissions que les personnes. La page du service LLM cite les modèles locaux Ollama à côté d’OpenAI, Gemini, Claude, DeepSeek, Qwen et Kimi ; un fournisseur cloud ajouté reçoit les prompts et les données envoyés.",
        "bullets": [
          "L’édition Community est gratuite ; les éditions payantes sont des licences uniques.",
          "Installation avec Docker Compose ou l’outil en ligne de commande `nb` ; il n’y a pas d’installateur de bureau.",
          "La branche par défaut du dépôt contient NocoBase 3 en bêta ; la ligne stable est la 2.x."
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
        "label": "Obtenir NocoBase",
        "anchor": "get-it"
      },
      {
        "label": "Installer NocoBase avec Docker",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-nocobase"
      },
      {
        "label": "IA et modèles locaux",
        "anchor": "local-setup"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "NocoBase est une plateforme open source pour créer des systèmes métier avec une interface visuelle no-code et des employés IA."
          },
          {
            "type": "plain-terms",
            "text": "Vous modélisez vos données, créez pages et workflows, et donnez aux employés IA des rôles et des permissions sur ces données."
          }
        ],
        "items": [
          "Se présente comme une plateforme d’IA et de no-code ; des agents de codage comme Claude Code et Codex peuvent construire dessus via un outil en ligne de commande et des skills.",
          "Les employés IA aident dans les formulaires et l’analyse et exécutent des tâches en arrière-plan ; selon le README, chaque action IA suit les permissions de rôle et de champ.",
          "Les plateformes d’agents externes se connectent par MCP, API HTTP et ligne de commande.",
          "La version 2.2.68 est sortie le 1er janvier 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé NocoBase en conditions réelles. Cet avis s’appuie sur le dépôt, la documentation et le site du projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir NocoBase",
        "content": [
          "**Créez un `docker-compose.yml` avec une base de données, remplacez `APP_KEY` par une chaîne aléatoire, puis lancez `docker compose pull` et `docker compose up -d` ; l’application s’ouvre sur `http://localhost:13000`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[nocobase.com](https://www.nocobase.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[NocoBase sur GitHub](https://github.com/nocobase/nocobase)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation du produit](https://nocode.docs.nocobase.com/)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Installation avec Docker Compose](https://nocode.docs.nocobase.com/get-started/installation/docker)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Éditions et tarifs](https://nocode.nocobase.com/en/pricing)"
          }
        ],
        "note": "Il faut un terminal avec Docker et Docker Compose ; le README décrit aussi `npm install -g @nocobase/cli` suivi de `nb init`. La page Releases ne propose aucun fichier à télécharger : il n’y a donc pas d’installateur de bureau. La documentation indique un identifiant par défaut à changer après la première connexion."
      },
      "setup": {
        "id": "setup",
        "title": "Installer NocoBase avec Docker",
        "content": [
          "**Étapes de la page d’installation Docker ; le README propose aussi `nb init --ui`.**"
        ],
        "numberedItems": [
          {
            "title": "Créer le fichier compose",
            "whyItMatters": "Créez un dossier avec un docker-compose.yml comprenant NocoBase et PostgreSQL, MySQL ou MariaDB."
          },
          {
            "title": "Définir la clé d’application",
            "whyItMatters": "Remplacez APP_KEY par une chaîne aléatoire et fixez une version d’image."
          },
          {
            "title": "Démarrer",
            "whyItMatters": "Lancez `docker compose pull` puis `docker compose up -d` ; l’exemple utilise le port 13000."
          },
          {
            "title": "Sécuriser la connexion",
            "whyItMatters": "Changez le mot de passe par défaut, puis ajoutez un service LLM dans AI Employees."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Configuration matérielle",
        "content": [
          "**La page des prérequis concerne le service applicatif, pas la base de données.**"
        ],
        "items": [
          "Minimum : 1 cœur et 2 Go de mémoire, pour des essais ou un très petit usage.",
          "Recommandé : 2 cœurs et au moins 4 Go.",
          "Un modèle local dans Ollama demande du matériel en plus."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "NocoBase"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "NocoBase": "2.2.68"
          },
          {
            "Attribut": "Dernière mise à jour",
            "NocoBase": "1er janvier 2027"
          },
          {
            "Attribut": "Licence",
            "NocoBase": "Licence NocoBase (Apache-2.0 plus conditions supplémentaires)"
          },
          {
            "Attribut": "Plateforme",
            "NocoBase": "Auto-hébergé : Docker Compose, CLI `nb`"
          },
          {
            "Attribut": "Modèles locaux",
            "NocoBase": "Ollama ou services LLM cloud"
          },
          {
            "Attribut": "Prix",
            "NocoBase": "Community gratuite ; licences uniques payantes"
          },
          {
            "Attribut": "Mainteneur",
            "NocoBase": "NOCOBASE PTE. LTD. (Singapour)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocobase",
        "title": "Ce que fait NocoBase",
        "content": [
          "**NocoBase est une plateforme pour créer des systèmes métier comme un CRM, un système de tickets ou un suivi d’actifs, avec modèles de données, pages, workflows et permissions configurés visuellement.** Selon le README, les personnes construisent dans une interface no-code visuelle tandis que des agents de codage comme Claude Code, Codex et Cursor travaillent via un outil en ligne de commande et des skills ; les deux peuvent modifier le même système.",
          "Les employés IA sont les agents intégrés à l’application : selon le README, ils reçoivent automatiquement le contexte métier, aident à l’analyse, aux questions et aux formulaires côté interface, et traitent côté serveur des tâches comme la reconnaissance de documents. Chacun a son propre rôle avec des permissions par champ, et un journal d’audit consigne les modifications de données.",
          "Des plateformes d’agents externes comme Dify et n8n se connectent par MCP, API HTTP et ligne de commande, selon le README. Le dépôt contient deux lignes de produit : sa branche par défaut est NocoBase 3, en builds bêta ; ce test couvre la ligne stable 2.x."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Employés IA et modèles locaux",
        "content": [
          "**Ajoutez un service LLM dans les paramètres système, sous Employés IA, choisissez un fournisseur, saisissez la clé d’API et, si besoin, une URL de base, puis activez les modèles.** La documentation cite les modèles locaux Ollama comme fournisseur mais ne donne pas de valeurs propres à Ollama ; l’URL de base et les noms de modèles viennent de votre propre configuration Ollama."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "Service LLM",
            "Rôle": "Fournisseur, titre, clé d’API, URL de base facultative, modèles activés"
          },
          {
            "Réglage": "Fournisseurs cités",
            "Rôle": "OpenAI, Gemini, Claude, DeepSeek, Qwen, Kimi, modèles locaux Ollama"
          },
          {
            "Réglage": "`@nocobase/plugin-ai`",
            "Rôle": "Plugin des employés IA, intégré, sans installation séparée"
          },
          {
            "Réglage": "Édition Community",
            "Rôle": "Page de tarifs : la plupart des fonctions des employés IA incluses"
          },
          {
            "Réglage": "IA avancée",
            "Rôle": "Indiquée dans les éditions Professional et Enterprise"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "content": [
          "**Employés IA intégrés cités dans le démarrage rapide.**"
        ],
        "items": [
          "Dex : traduire, mettre en forme et extraire des données.",
          "Viz : analyser tendances et indicateurs.",
          "Lexi traduit, Ellis rédige et résume les e-mails."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**D’après les pages d’installation et de prérequis.**"
        ],
        "items": [
          "Changer APP_KEY après coup : les anciens jetons deviennent invalides.",
          "Conserver le mot de passe admin par défaut.",
          "Faire tourner la production sous macOS : la documentation conseille Linux.",
          "Utiliser le tag latest en production au lieu d’une version fixée."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’auto-hébergement garde vos données métier sur votre serveur seulement si le modèle derrière les employés IA est lui aussi local.**"
        ],
        "items": [
          "Un fournisseur cloud ajouté comme service LLM (OpenAI, Gemini, Claude et d’autres sont cités) reçoit les prompts et les enregistrements envoyés avec eux.",
          "Selon le README, chaque action IA suit les mêmes permissions par champ que les utilisateurs humains, et un journal d’audit rend les modifications de données traçables.",
          "La documentation Docker indique un identifiant par défaut (`admin@nocobase.com`, mot de passe `admin123`) et demande de changer le mot de passe après la première connexion.",
          "La page d’installation Docker ne dit rien de la télémétrie ni de données envoyées à NocoBase, et aucune politique de confidentialité pour l’usage auto-hébergé n’a été trouvée.",
          "Pour la ligne 2.x, le texte de la licence n’autorise pas à retirer de l’interface la marque, le nom, le lien et les informations de version de NocoBase, sauf le logo principal ; les éditions commerciales peuvent les modifier."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoBase face aux alternatives",
        "content": [
          "Ces outils créent aussi des outils internes ou des automatisations sur votre propre serveur."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "NocoBase",
            "À choisir si": "Vous voulez une plateforme no-code pilotée par le modèle de données, avec employés IA et permissions",
            "Prix": "Community gratuite, licences payantes"
          },
          {
            "Outil": "[Budibase](/fr/power-local-llm/budibase-review)",
            "À choisir si": "Vous voulez des agents et des automatisations avec des fournisseurs compatibles OpenAI",
            "Prix": "Offre Community gratuite"
          },
          {
            "Outil": "[ToolJet](/fr/power-local-llm/tooljet-review)",
            "À choisir si": "Vous voulez un créateur d’outils internes avec serveur MCP",
            "Prix": "Édition Community gratuite"
          },
          {
            "Outil": "[Baserow](/fr/power-local-llm/baserow-review)",
            "À choisir si": "Vous voulez une base de données no-code avec champ IA",
            "Prix": "Freemium"
          },
          {
            "Outil": "[n8n](/fr/power-local-llm/n8n-review)",
            "À choisir si": "Vous voulez de l’automatisation de workflows plutôt que de la création d’apps",
            "Prix": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "NocoBase est-il gratuit ?",
            "a": "L’édition Community s’auto-héberge gratuitement, sans limite d’utilisateurs ni d’apps, selon la page de tarifs. Standard ($800) et Professional ($8,000) sont des licences uniques et Enterprise est sur devis, avec les fonctions supplémentaires listées sur cette page. L’éditeur facture ces prix en dollars US ; les prix en France peuvent varier."
          },
          {
            "q": "Quelle version cet avis couvre-t-il ?",
            "a": "La ligne stable 2.x, dernière version 2.2.68. La branche par défaut du dépôt est NocoBase 3, publiée en builds bêta sous un texte de licence plus récent ; vérifiez donc quelle ligne vous installez."
          },
          {
            "q": "Avec quels agents de codage fonctionne-t-il ?",
            "a": "Le README cite Claude Code, Cursor, Codex, OpenCode et TRAE et dit que les agents disposent d’un outil en ligne de commande et de skills. L’usage d’un modèle local dépend de l’agent."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "NocoBase convient aux équipes qui veulent des systèmes métier sur leur propre serveur, avec des employés IA soumis aux mêmes permissions que les utilisateurs, et qui savent utiliser Docker ou l’outil `nb`.",
          "Les réserves : aucun modèle n’est fourni, certaines fonctions IA sont dans des éditions payantes, le dépôt contient deux lignes de produit et la documentation ne donne pas de valeurs de configuration propres à Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/nocobase/nocobase) — README, licence et versions.",
          "[Service LLM](https://nocode.docs.nocobase.com/ai-employees/features/llm-service) — fournisseurs, dont Ollama.",
          "[Installation Docker](https://nocode.docs.nocobase.com/get-started/installation/docker) — étapes Compose et identifiant par défaut.",
          "[Tarifs](https://nocode.nocobase.com/en/pricing) — éditions et ce qu’elles ajoutent.",
          "[Licence](https://github.com/nocobase/nocobase/blob/v2.2.68/LICENSE.txt) — texte de licence de la version 2.2.68.",
          "[Versions](https://github.com/nocobase/nocobase/releases) — version 2.2.68."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Baserow Review](/fr/power-local-llm/baserow-review) — base de données no-code auto-hébergée avec champ IA.",
          "[n8n Review](/fr/power-local-llm/n8n-review) — automatisation de workflows avec nœuds de modèles locaux.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/nocobase-review-hero-ja.webp",
    "title": "NocoBaseレビュー：権限に従って動くAI従業員",
    "seoTitle": "NocoBaseレビュー：権限に従って動くAI従業員",
    "intro": "NocoBaseは、ノーコードの画面で業務システムを作るオープンソース基盤です。AI従業員はクラウドの言語モデルのほか、Ollama経由のローカルモデルも使えます。自分のサーバーでホストします。このレビューでは、導入方法、ライセンスとエディション、ローカルモデルの設定、外部に出るデータ、比較対象を整理します。",
    "metaDescription": "NocoBaseはAI従業員を備えたセルフホスト型ノーコード基盤です。導入、ライセンスとエディション、Ollamaのローカルモデル、データの流れ、代替ツールを解説します。",
    "twitterDescription": "NocoBaseレビュー：AI従業員を備えたセルフホスト型ノーコード業務アプリ。Ollamaのローカルモデルも選べます。",
    "audience": "自社サーバーで社内の業務システムを作り、権限付きのAIエージェントを加えたい方や、何がローカルに残るのかを知りたいチーム・開発者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocobase review",
    "targetKeywords": [
      "nocobase レビュー",
      "nocobase ollama",
      "nocobase セルフホスト",
      "nocobase AI従業員",
      "オープンソース ノーコード"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoBaseは業務システム向けのセルフホスト可能なノーコード基盤で、READMEによればAI従業員が人と同じ権限でアプリ内の作業を行い、クラウドまたはローカルのモデルを使います。** モデルは同梱されないため、データが自社サーバーに留まるのは、接続するモデルもOllamaなどでローカルの場合に限られます。",
    "quickAnswerTop": {
      "ja": {
        "question": "NocoBaseでローカルモデルは使えますか？",
        "answer": "はい、ドキュメントによれば使えます。NocoBaseのAI従業員は人と同じ権限で働きます。LLMサービスのページには、OpenAI、Gemini、Claude、DeepSeek、Qwen、Kimiと並んでOllamaのローカルモデルが挙げられています。追加したクラウドの提供元には、送信したプロンプトとデータが渡ります。",
        "bullets": [
          "Community Editionは無料で、有料エディションは買い切りライセンスです。",
          "インストールはDocker Composeまたはコマンドラインツール`nb`で行い、デスクトップ版インストーラーはありません。",
          "リポジトリの既定ブランチはベータ版のNocoBase 3で、安定版は2.x系列です。"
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
        "label": "NocoBaseの入手",
        "anchor": "get-it"
      },
      {
        "label": "DockerでNocoBaseを導入する",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-nocobase"
      },
      {
        "label": "AIとローカルモデル",
        "anchor": "local-setup"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "NocoBaseは、ビジュアルなノーコード画面とAI従業員で業務システムを作るオープンソース基盤です。"
          },
          {
            "type": "plain-terms",
            "text": "データを設計し、ページとワークフローを作り、AI従業員にそのデータへのロールと権限を与えます。"
          }
        ],
        "items": [
          "AIとノーコードの基盤をうたい、Claude CodeやCodexなどのコーディングエージェントがコマンドラインツールとスキルを通じて開発できます。",
          "AI従業員はフォームや分析を支援し、バックエンドの処理も行います。READMEによれば、AIの操作はすべてロールとフィールドの権限に従います。",
          "外部のエージェント基盤は、MCP、HTTP API、コマンドラインから接続できます。",
          "バージョン2.2.68は2027年1月1日にリリースされました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはNocoBaseを実機で試していません。本レビューはプロジェクトのリポジトリ、ドキュメント、公式サイトに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "NocoBaseの入手",
        "content": [
          "**データベース付きの`docker-compose.yml`を作成し、`APP_KEY`をランダムな文字列に置き換えて、`docker compose pull`と`docker compose up -d`を実行します。アプリは`http://localhost:13000`で開きます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[nocobase.com](https://www.nocobase.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのNocoBase](https://github.com/nocobase/nocobase)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[製品ドキュメント](https://nocode.docs.nocobase.com/)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[Docker Composeでのインストール](https://nocode.docs.nocobase.com/get-started/installation/docker)"
          },
          {
            "項目": "料金",
            "リンク": "[エディションと料金](https://nocode.nocobase.com/en/pricing)"
          }
        ],
        "note": "DockerとDocker Composeを使えるターミナルが必要です。READMEには`npm install -g @nocobase/cli`の後に`nb init`を実行する方法もあります。Releasesページにダウンロード用ファイルはなく、デスクトップ版インストーラーはありません。ドキュメントには初期ログインが記載されており、初回ログイン後の変更が推奨されています。"
      },
      "setup": {
        "id": "setup",
        "title": "DockerでNocoBaseを導入する",
        "content": [
          "**Dockerインストールのページの手順です。READMEには`nb init --ui`もあります。**"
        ],
        "numberedItems": [
          {
            "title": "composeファイルを作る",
            "whyItMatters": "フォルダーを作り、NocoBaseとPostgreSQL・MySQL・MariaDBのdocker-compose.ymlを置きます。"
          },
          {
            "title": "アプリキーを設定する",
            "whyItMatters": "APP_KEYを独自のランダム文字列に置き換え、イメージのバージョンを固定します。"
          },
          {
            "title": "起動する",
            "whyItMatters": "`docker compose pull`と`docker compose up -d`を実行します。例ではポート13000です。"
          },
          {
            "title": "ログインを保護する",
            "whyItMatters": "初回ログイン後に初期パスワードを変更し、AI EmployeesでLLMサービスを追加します。"
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "必要なハードウェア",
        "content": [
          "**要件ページはアプリ本体のサービスが対象で、データベースは含みません。**"
        ],
        "items": [
          "最小：CPU 1コアとメモリ2GB（試用やごく小規模向け）。",
          "推奨：2コアと4GB以上。",
          "Ollamaのローカルモデルには別途ハードウェアが必要です。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "NocoBase"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "NocoBase": "2.2.68"
          },
          {
            "項目": "最終更新",
            "NocoBase": "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            "NocoBase": "NocoBaseライセンス（Apache-2.0と追加条件）"
          },
          {
            "項目": "対応環境",
            "NocoBase": "セルフホスト：Docker Compose、`nb` CLI"
          },
          {
            "項目": "ローカルモデル",
            "NocoBase": "OllamaまたはクラウドのLLMサービス"
          },
          {
            "項目": "価格",
            "NocoBase": "Communityは無料、有料は買い切り"
          },
          {
            "項目": "開発元",
            "NocoBase": "NOCOBASE PTE. LTD.（シンガポール）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocobase",
        "title": "NocoBaseでできること",
        "content": [
          "**NocoBaseは、CRM、チケット管理、資産管理などの業務システムを作る基盤で、データモデル、ページ、ワークフロー、権限を画面上で設定します。** READMEによれば、人はWYSIWYGのノーコード画面で作り、Claude Code、Codex、Cursorなどのコーディングエージェントはコマンドラインツールとスキルで作業します。どちらも同じシステムを編集できます。",
          "AI従業員はアプリ内のエージェントです。READMEによれば、業務の文脈を自動で受け取り、フロントエンドでは分析、質問応答、フォーム入力を支援し、バックエンドでは書類認識などの処理を行います。それぞれ専用のロールとフィールド単位の権限を持ち、監査ログにデータの変更が記録されます。",
          "READMEによれば、Difyやn8nなどの外部エージェント基盤は、MCP、HTTP API、コマンドラインから接続できます。リポジトリには2つの製品ラインがあり、既定ブランチはベータビルドのNocoBase 3です。このレビューは安定版の2.x系列を対象にしています。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI従業員とローカルモデル",
        "content": [
          "**システム設定のAI従業員でLLMサービスを追加し、提供元を選び、APIキーと必要ならベースURLを入力して、モデルを有効にします。** ドキュメントにはOllamaのローカルモデルが提供元として挙げられていますが、Ollama固有の値は書かれていないため、ベースURLとモデル名はお使いのOllamaの設定から決めます。"
        ],
        "columns": [
          "設定",
          "目的"
        ],
        "rows": [
          {
            "設定": "LLMサービス",
            "目的": "提供元、タイトル、APIキー、任意のベースURL、有効にするモデル"
          },
          {
            "設定": "記載のある提供元",
            "目的": "OpenAI、Gemini、Claude、DeepSeek、Qwen、Kimi、Ollamaのローカルモデル"
          },
          {
            "設定": "`@nocobase/plugin-ai`",
            "目的": "AI従業員のプラグイン。組み込み済みで追加インストール不要"
          },
          {
            "設定": "Community Edition",
            "目的": "料金ページ：AI従業員の機能の大半を含む"
          },
          {
            "設定": "高度なAI",
            "目的": "ProfessionalとEnterpriseのエディションに記載"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "content": [
          "**クイックスタートに載る組み込みAI従業員です。**"
        ],
        "items": [
          "Dex：項目の翻訳、整形、抽出。",
          "Viz：傾向や指標の分析。",
          "Lexiは翻訳、Ellisはメールの作成と要約。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**インストールと要件のページに基づきます。**"
        ],
        "items": [
          "後からAPP_KEYを変える：古いトークンが無効になります。",
          "初期の管理者パスワードのまま使う。",
          "本番をmacOSで動かす：ドキュメントはLinuxを推奨しています。",
          "本番で固定せずにlatestタグを使う。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**セルフホストでも、AI従業員の裏側のモデルがローカルでなければ、業務データが自社サーバーに留まるとは限りません。**"
        ],
        "items": [
          "LLMサービスとして追加したクラウドの提供元（OpenAI、Gemini、Claudeなどが記載）には、プロンプトと一緒に送ったレコードのデータが渡ります。",
          "READMEによれば、AIの操作は人のユーザーと同じフィールド単位の権限に従い、監査ログでデータの変更を追跡できます。",
          "Dockerのドキュメントには初期ログイン（`admin@nocobase.com`、パスワード`admin123`）が載っており、初回ログイン後にパスワードを変更するよう案内されています。",
          "DockerのインストールページにはテレメトリやNocoBaseへ送られるデータの記載がなく、セルフホスト利用向けのプライバシーポリシーも見つかりませんでした。",
          "2.x系列では、ライセンス文により、メインロゴを除き、NocoBaseのブランド、名称、リンク、バージョン情報をインターフェースから削除できません。商用エディションでは変更できます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoBaseと代替ツールの比較",
        "content": [
          "こちらも自社サーバー上で社内ツールや自動化を作れます。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "NocoBase",
            "向いている場合": "データモデル中心のノーコード基盤で、AI従業員と権限管理を使いたい",
            "価格": "Communityは無料、ライセンスは有料"
          },
          {
            "ツール": "[Budibase](/ja/power-local-llm/budibase-review)",
            "向いている場合": "OpenAI互換の提供元でエージェントと自動化を使いたい",
            "価格": "Communityプランは無料"
          },
          {
            "ツール": "[ToolJet](/ja/power-local-llm/tooljet-review)",
            "向いている場合": "MCPサーバー付きの社内ツールビルダーが欲しい",
            "価格": "Community Editionは無料"
          },
          {
            "ツール": "[Baserow](/ja/power-local-llm/baserow-review)",
            "向いている場合": "AIフィールド付きのノーコードデータベースが欲しい",
            "価格": "フリーミアム"
          },
          {
            "ツール": "[n8n](/ja/power-local-llm/n8n-review)",
            "向いている場合": "アプリ作成よりワークフロー自動化が目的",
            "価格": "フリーミアム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "NocoBaseは無料ですか？",
            "a": "料金ページによれば、Community Editionはユーザー数やアプリ数の上限なしで無料でセルフホストできます。Standard（$800）とProfessional（$8,000）は買い切りライセンス、Enterpriseは見積もりで、追加機能は同ページに記載されています。これらの価格はベンダーが米ドルで請求します。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            "q": "このレビューはどのバージョンが対象ですか？",
            "a": "安定版の2.x系列で、最新リリースは2.2.68です。リポジトリの既定ブランチはNocoBase 3で、より新しいライセンス文のもとベータビルドとして公開されているため、どちらの系列を入れるか確認してください。"
          },
          {
            "q": "どのコーディングエージェントと使えますか？",
            "a": "READMEにはClaude Code、Cursor、Codex、OpenCode、TRAEが挙げられ、エージェントにはコマンドラインツールとスキルが提供されるとあります。そのようなエージェントがローカルモデルを使うかどうかはエージェント次第です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "NocoBaseは、自社サーバー上で業務システムを作り、AI従業員をユーザーと同じ権限に結び付けたい、DockerまたはツールのnbをIT担当が扱えるチームに向いています。",
          "留意点：モデルは同梱されず、AI機能の一部は有料エディションにあり、リポジトリには2つの製品ラインがあり、ドキュメントにOllama固有の設定値が書かれていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHub](https://github.com/nocobase/nocobase) — README、ライセンス、リリース。",
          "[LLMサービス](https://nocode.docs.nocobase.com/ai-employees/features/llm-service) — Ollamaを含む提供元。",
          "[Dockerでのインストール](https://nocode.docs.nocobase.com/get-started/installation/docker) — Composeの手順と初期ログイン。",
          "[料金](https://nocode.nocobase.com/en/pricing) — エディションと追加機能。",
          "[ライセンス](https://github.com/nocobase/nocobase/blob/v2.2.68/LICENSE.txt) — リリース2.2.68のライセンス文。",
          "[リリース](https://github.com/nocobase/nocobase/releases) — バージョン2.2.68。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Baserowレビュー](/ja/power-local-llm/baserow-review) — AIフィールド付きのセルフホスト型ノーコードデータベース。",
          "[n8nレビュー](/ja/power-local-llm/n8n-review) — ローカルモデル用ノードを備えたワークフロー自動化。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/nocobase-review-hero-zh.webp",
    "title": "NocoBase 评测：遵循你权限设置的 AI 员工",
    "seoTitle": "NocoBase 评测：遵循你权限设置的 AI 员工",
    "intro": "NocoBase 是一个开源平台，用无代码界面搭建业务系统，其 AI 员工既可使用云端语言模型，也可通过 Ollama 使用本地模型。你自己托管它。本文介绍安装方式、许可证与版本、本地模型设置、哪些数据会外发，以及可对比的替代方案。",
    "metaDescription": "NocoBase 是带 AI 员工的自托管无代码平台。本文介绍安装、许可证与版本、Ollama 本地模型、数据流向和替代方案，信息来自官方来源。",
    "twitterDescription": "NocoBase 评测：带 AI 员工的自托管无代码业务应用，可选 Ollama 本地模型。",
    "audience": "希望在自己的服务器上搭建内部业务系统、为 AI 智能体设置权限，并想知道哪些数据留在本地的团队和开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocobase review",
    "targetKeywords": [
      "nocobase 评测",
      "nocobase ollama",
      "nocobase 自托管",
      "nocobase AI 员工",
      "开源无代码平台"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoBase 是可自托管的业务系统无代码平台，据 README，其 AI 员工在应用内以与人相同的权限工作，可使用云端或本地模型。** 它不自带模型，因此只有所连接的模型也是本地的（例如通过 Ollama），数据才会留在你的服务器上。",
    "quickAnswerTop": {
      "zh": {
        "question": "NocoBase 能使用本地模型吗？",
        "answer": "可以，据其文档；NocoBase 的 AI 员工遵循与真人相同的权限。LLM 服务页面把 Ollama 本地模型与 OpenAI、Gemini、Claude、DeepSeek、Qwen、Kimi 并列；你添加的云端提供商会收到发送给它的提示词和数据。",
        "bullets": [
          "Community 版免费，付费版为一次性授权。",
          "通过 Docker Compose 或命令行工具 `nb` 安装，没有桌面安装程序。",
          "仓库默认分支是处于测试阶段的 NocoBase 3，稳定版为 2.x。"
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
        "label": "获取 NocoBase",
        "anchor": "get-it"
      },
      {
        "label": "用 Docker 安装 NocoBase",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能介绍",
        "anchor": "what-is-nocobase"
      },
      {
        "label": "AI 与本地模型",
        "anchor": "local-setup"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "NocoBase 是开源平台，用可视化无代码界面和 AI 员工搭建业务系统。"
          },
          {
            "type": "plain-terms",
            "text": "你设计数据、搭建页面和工作流，并为 AI 员工设置访问这些数据的角色和权限。"
          }
        ],
        "items": [
          "自称 AI 加无代码平台；Claude Code、Codex 等编码智能体可通过命令行工具和技能在其上开发。",
          "AI 员工可协助表单和分析并执行后台任务；据 README，每个 AI 操作都遵循角色和字段权限。",
          "外部智能体平台可通过 MCP、HTTP API 和命令行接入。",
          "版本 2.2.68 于 2027年1月1日发布。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 NocoBase 进行实测。本评测依据该项目的代码仓库、文档和官网。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 NocoBase",
        "content": [
          "**创建带数据库的 `docker-compose.yml`，把 `APP_KEY` 换成随机字符串，然后运行 `docker compose pull` 和 `docker compose up -d`；应用在 `http://localhost:13000` 打开。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[nocobase.com](https://www.nocobase.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 NocoBase](https://github.com/nocobase/nocobase)"
          },
          {
            "项目": "文档",
            "链接": "[产品文档](https://nocode.docs.nocobase.com/)"
          },
          {
            "项目": "安装指南",
            "链接": "[Docker Compose 安装](https://nocode.docs.nocobase.com/get-started/installation/docker)"
          },
          {
            "项目": "价格",
            "链接": "[版本与价格](https://nocode.nocobase.com/en/pricing)"
          }
        ],
        "note": "需要装有 Docker 和 Docker Compose 的终端；README 还介绍了先运行 `npm install -g @nocobase/cli`、再运行 `nb init` 的方式。Releases 页面没有可下载的文件，因此没有桌面安装程序。文档给出了默认登录账号，建议首次登录后修改。"
      },
      "setup": {
        "id": "setup",
        "title": "用 Docker 安装 NocoBase",
        "content": [
          "**步骤来自 Docker 安装页面；README 还提供 `nb init --ui`。**"
        ],
        "numberedItems": [
          {
            "title": "创建 compose 文件",
            "whyItMatters": "新建文件夹，添加包含 NocoBase 与 PostgreSQL、MySQL 或 MariaDB 的 docker-compose.yml。"
          },
          {
            "title": "设置应用密钥",
            "whyItMatters": "把 APP_KEY 换成自己的随机字符串，并固定镜像版本。"
          },
          {
            "title": "启动",
            "whyItMatters": "执行 `docker compose pull` 和 `docker compose up -d`；示例使用 13000 端口。"
          },
          {
            "title": "保护登录",
            "whyItMatters": "首次登录后修改默认密码，再在 AI Employees 中添加 LLM 服务。"
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件要求",
        "content": [
          "**系统要求页面只针对应用服务本身，不含数据库。**"
        ],
        "items": [
          "最低：1 核 CPU、2GB 内存，适合试用和极小规模。",
          "推荐：2 核、至少 4GB。",
          "Ollama 本地模型需要额外的硬件。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "NocoBase"
        ],
        "rows": [
          {
            "属性": "版本",
            "NocoBase": "2.2.68"
          },
          {
            "属性": "最近更新",
            "NocoBase": "2027年1月1日"
          },
          {
            "属性": "许可证",
            "NocoBase": "NocoBase 许可证（Apache-2.0 加补充条款）"
          },
          {
            "属性": "平台",
            "NocoBase": "自托管：Docker Compose、`nb` CLI"
          },
          {
            "属性": "本地模型",
            "NocoBase": "Ollama 或云端 LLM 服务"
          },
          {
            "属性": "价格",
            "NocoBase": "Community 免费；付费为一次性授权"
          },
          {
            "属性": "维护方",
            "NocoBase": "NOCOBASE PTE. LTD.（新加坡）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocobase",
        "title": "NocoBase 能做什么",
        "content": [
          "**NocoBase 是用来搭建 CRM、工单、资产管理等业务系统的平台，数据模型、页面、工作流和权限都以可视化方式配置。** 据 README，人在所见即所得的无代码界面里搭建，Claude Code、Codex、Cursor 等编码智能体则通过命令行工具和技能工作；两者可以编辑同一个系统。",
          "AI 员工是应用内的智能体：据 README，它们自动获得业务上下文，在前端协助分析、问答和填表，在后端处理文档识别等任务。每个 AI 员工有自己的角色和字段级权限，审计日志会记录数据变更。",
          "据 README，Dify、n8n 等外部智能体平台可通过 MCP、HTTP API 和命令行接入。仓库包含两条产品线：默认分支是测试构建的 NocoBase 3，本文评测的是稳定的 2.x 版本线。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI 员工与本地模型",
        "content": [
          "**在系统设置的 AI 员工中添加 LLM 服务，选择提供商，填写 API 密钥和（如需要）基础 URL，再启用模型。** 文档把 Ollama 本地模型列为提供商，但没有给出 Ollama 专用的取值，所以基础 URL 和模型名称要按你自己的 Ollama 配置填写。"
        ],
        "columns": [
          "设置",
          "用途"
        ],
        "rows": [
          {
            "设置": "LLM 服务",
            "用途": "提供商、标题、API 密钥、可选基础 URL、启用的模型"
          },
          {
            "设置": "列出的提供商",
            "用途": "OpenAI、Gemini、Claude、DeepSeek、Qwen、Kimi、Ollama 本地模型"
          },
          {
            "设置": "`@nocobase/plugin-ai`",
            "用途": "AI 员工插件，内置，无需单独安装"
          },
          {
            "设置": "Community 版",
            "用途": "价格页：包含大部分 AI 员工功能"
          },
          {
            "设置": "高级 AI",
            "用途": "列在 Professional 和 Enterprise 版本下"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "content": [
          "**快速开始中列出的内置 AI 员工。**"
        ],
        "items": [
          "Dex：字段翻译、格式化与提取。",
          "Viz：分析趋势和关键指标。",
          "Lexi 负责翻译，Ellis 撰写和总结邮件。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**依据安装与系统要求页面。**"
        ],
        "items": [
          "事后更改 APP_KEY：旧令牌会失效。",
          "沿用默认管理员密码。",
          "在 macOS 上跑生产环境：文档建议用 Linux 服务器。",
          "生产环境使用 latest 标签而不固定版本。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**自托管只有在 AI 员工背后的模型也是本地的情况下，才能让业务数据留在你的服务器上。**"
        ],
        "items": [
          "你添加为 LLM 服务的云端提供商（文档列出 OpenAI、Gemini、Claude 等）会收到提示词和随之发送的记录数据。",
          "据 README，每个 AI 操作都遵循与人类用户相同的字段级权限，审计日志可追溯数据变更。",
          "Docker 文档给出默认登录（`admin@nocobase.com`，密码 `admin123`），并提示首次登录后修改密码。",
          "Docker 安装页没有提到遥测或发送给 NocoBase 的数据，也没有找到面向自托管使用的隐私政策。",
          "对 2.x 版本线，许可证文本不允许从界面移除 NocoBase 的品牌、名称、链接和版本信息（左上角主 Logo 除外）；商业版可以修改。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoBase 与替代方案对比",
        "content": [
          "这些工具同样可以在你自己的服务器上搭建内部工具或自动化。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "NocoBase",
            "适合场景": "想要以数据模型为核心、带 AI 员工和权限的无代码平台",
            "价格": "Community 免费，授权付费"
          },
          {
            "工具": "[Budibase](/zh/power-local-llm/budibase-review)",
            "适合场景": "想用兼容 OpenAI 的提供商来运行智能体和自动化",
            "价格": "Community 方案免费"
          },
          {
            "工具": "[ToolJet](/zh/power-local-llm/tooljet-review)",
            "适合场景": "想要带 MCP 服务器的内部工具构建器",
            "价格": "Community 版免费"
          },
          {
            "工具": "[Baserow](/zh/power-local-llm/baserow-review)",
            "适合场景": "想要带 AI 字段的无代码数据库",
            "价格": "免费增值"
          },
          {
            "工具": "[n8n](/zh/power-local-llm/n8n-review)",
            "适合场景": "想做工作流自动化而不是搭建应用",
            "价格": "免费增值"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "NocoBase 免费吗？",
            "a": "据价格页，Community 版可免费自托管，不限用户和应用数量。Standard（$800）和 Professional（$8,000）为一次性授权，Enterprise 需询价，额外功能见该页面。这些价格由厂商以美元计费。"
          },
          {
            "q": "本文评测的是哪个版本？",
            "a": "稳定的 2.x 版本线，最新发布版本为 2.2.68。仓库默认分支是 NocoBase 3，以测试构建发布，许可证文本较新，因此请确认你安装的是哪条版本线。"
          },
          {
            "q": "可以配合哪些编码智能体？",
            "a": "README 提到 Claude Code、Cursor、Codex、OpenCode 和 TRAE，并称智能体可获得命令行工具和技能。这类智能体是否使用本地模型取决于智能体本身。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "NocoBase 适合想在自己的服务器上搭建业务系统、让 AI 员工受与用户相同权限约束、并能使用 Docker 或 `nb` 工具的团队。",
          "需要留意：不自带模型，部分 AI 功能在付费版中，仓库包含两条产品线，文档没有给出 Ollama 专用的设置取值。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/nocobase/nocobase) — README、许可证和发布版本。",
          "[LLM 服务](https://nocode.docs.nocobase.com/ai-employees/features/llm-service) — 包括 Ollama 在内的提供商。",
          "[Docker 安装](https://nocode.docs.nocobase.com/get-started/installation/docker) — Compose 步骤和默认登录。",
          "[价格](https://nocode.nocobase.com/en/pricing) — 各版本及其附加功能。",
          "[许可证](https://github.com/nocobase/nocobase/blob/v2.2.68/LICENSE.txt) — 2.2.68 版本的许可证文本。",
          "[发布版本](https://github.com/nocobase/nocobase/releases) — 版本 2.2.68。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Baserow 评测](/zh/power-local-llm/baserow-review) — 带 AI 字段的自托管无代码数据库。",
          "[n8n 评测](/zh/power-local-llm/n8n-review) — 带本地模型节点的工作流自动化。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/nocobase-review-hero-pt.webp",
    "title": "NocoBase Review: funcionários de IA que seguem permissões",
    "seoTitle": "NocoBase Review: funcionários de IA que seguem permissões",
    "intro": "O NocoBase é uma plataforma de código aberto para criar sistemas de negócio com uma interface no-code; seus funcionários de IA podem usar modelos de linguagem na nuvem ou modelos locais via Ollama. Você mesmo a hospeda. Esta análise cobre instalação, licença e edições, o modelo local, o que sai da sua máquina e com o que comparar.",
    "metaDescription": "O NocoBase é uma plataforma no-code auto-hospedada com funcionários de IA: instalação, licença, edições, modelos locais do Ollama, dados e alternativas.",
    "twitterDescription": "Análise do NocoBase: apps de negócio no-code auto-hospedados com funcionários de IA; modelos locais do Ollama são uma opção listada.",
    "audience": "Equipes e desenvolvedores que querem criar sistemas internos no próprio servidor, adicionar agentes de IA com permissões e saber o que fica local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocobase review",
    "targetKeywords": [
      "análise nocobase",
      "nocobase ollama",
      "nocobase auto-hospedado",
      "nocobase funcionários de ia",
      "plataforma no-code de código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O NocoBase é uma plataforma no-code auto-hospedável para sistemas de negócio, cujos funcionários de IA, segundo o README, trabalham dentro do app com as mesmas permissões das pessoas, usando modelos na nuvem ou locais.** Ele não inclui modelo: seus dados só ficam no seu servidor se o modelo conectado também for local, por exemplo via Ollama.",
    "quickAnswerTop": {
      "pt": {
        "question": "O NocoBase pode usar um modelo local?",
        "answer": "Sim, segundo a documentação, e os funcionários de IA do NocoBase trabalham com as mesmas permissões das pessoas. A página do serviço de LLM lista modelos locais do Ollama ao lado de OpenAI, Gemini, Claude, DeepSeek, Qwen e Kimi; um provedor na nuvem que você adicionar recebe os prompts e os dados enviados.",
        "bullets": [
          "A edição Community é gratuita; as edições pagas são licenças únicas.",
          "Instala-se com Docker Compose ou com a ferramenta de linha de comando `nb`; não há instalador para desktop.",
          "O branch padrão do repositório traz o NocoBase 3 em beta; a linha estável é a 2.x."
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
        "label": "Obter o NocoBase",
        "anchor": "get-it"
      },
      {
        "label": "Instalar o NocoBase com Docker",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-nocobase"
      },
      {
        "label": "IA e modelos locais",
        "anchor": "local-setup"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O NocoBase é uma plataforma de código aberto para criar sistemas de negócio com interface visual no-code e funcionários de IA."
          },
          {
            "type": "plain-terms",
            "text": "Você modela seus dados, cria páginas e fluxos de trabalho e dá aos funcionários de IA papéis e permissões sobre esses dados."
          }
        ],
        "items": [
          "Apresenta-se como plataforma de IA mais no-code; agentes de programação como Claude Code e Codex podem construir sobre ela com uma ferramenta de linha de comando e skills.",
          "Os funcionários de IA ajudam em formulários e análises e executam tarefas de segundo plano; segundo o README, toda ação de IA segue as permissões de papel e de campo.",
          "Plataformas de agentes externas se conectam por MCP, APIs HTTP e linha de comando.",
          "A versão 2.2.68 foi lançada em 1º de janeiro de 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o NocoBase na prática. Esta análise se baseia no repositório, na documentação e no site do projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o NocoBase",
        "content": [
          "**Crie um `docker-compose.yml` com um banco de dados, troque `APP_KEY` por uma string aleatória e execute `docker compose pull` e `docker compose up -d`; o app abre em `http://localhost:13000`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[nocobase.com](https://www.nocobase.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[NocoBase no GitHub](https://github.com/nocobase/nocobase)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do produto](https://nocode.docs.nocobase.com/)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Instalação com Docker Compose](https://nocode.docs.nocobase.com/get-started/installation/docker)"
          },
          {
            "Item": "Preços",
            "Link": "[Edições e preços](https://nocode.nocobase.com/en/pricing)"
          }
        ],
        "note": "É preciso um terminal com Docker e Docker Compose; o README também descreve `npm install -g @nocobase/cli` seguido de `nb init`. A página de Releases não traz arquivos para baixar, então não há instalador para desktop. A documentação informa um login padrão que deve ser alterado após o primeiro acesso."
      },
      "setup": {
        "id": "setup",
        "title": "Instalar o NocoBase com Docker",
        "content": [
          "**Passos da página de instalação com Docker; o README oferece também `nb init --ui`.**"
        ],
        "numberedItems": [
          {
            "title": "Crie o arquivo compose",
            "whyItMatters": "Crie uma pasta com um docker-compose.yml com NocoBase e PostgreSQL, MySQL ou MariaDB."
          },
          {
            "title": "Defina a chave do app",
            "whyItMatters": "Troque APP_KEY por uma string aleatória própria e fixe uma versão da imagem."
          },
          {
            "title": "Inicie",
            "whyItMatters": "Rode `docker compose pull` e `docker compose up -d`; o exemplo usa a porta 13000."
          },
          {
            "title": "Proteja o acesso",
            "whyItMatters": "Troque a senha padrão e adicione um serviço LLM em AI Employees."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**A página de requisitos cobre o serviço da aplicação, não o banco de dados.**"
        ],
        "items": [
          "Mínimo: 1 núcleo e 2 GB de memória, para testes ou uso muito pequeno.",
          "Recomendado: 2 núcleos e pelo menos 4 GB.",
          "Um modelo local no Ollama precisa de hardware adicional."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "NocoBase"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "NocoBase": "2.2.68"
          },
          {
            "Atributo": "Última atualização",
            "NocoBase": "1º de janeiro de 2027"
          },
          {
            "Atributo": "Licença",
            "NocoBase": "Licença NocoBase (Apache-2.0 mais condições adicionais)"
          },
          {
            "Atributo": "Plataforma",
            "NocoBase": "Auto-hospedado: Docker Compose, CLI `nb`"
          },
          {
            "Atributo": "Modelos locais",
            "NocoBase": "Ollama ou serviços de LLM na nuvem"
          },
          {
            "Atributo": "Preço",
            "NocoBase": "Community grátis; licenças únicas pagas"
          },
          {
            "Atributo": "Mantenedor",
            "NocoBase": "NOCOBASE PTE. LTD. (Singapura)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocobase",
        "title": "O que o NocoBase faz",
        "content": [
          "**O NocoBase é uma plataforma para criar sistemas de negócio como CRM, chamados ou controle de ativos, com modelos de dados, páginas, fluxos de trabalho e permissões configurados visualmente.** Segundo o README, as pessoas constroem numa interface no-code visual enquanto agentes de programação como Claude Code, Codex e Cursor trabalham por uma ferramenta de linha de comando e skills; ambos podem editar o mesmo sistema.",
          "Os funcionários de IA são os agentes dentro do app: segundo o README, recebem o contexto de negócio automaticamente, ajudam com análises, perguntas e preenchimento de formulários no frontend e cuidam de tarefas como reconhecimento de documentos no backend. Cada um tem seu próprio papel com permissões por campo, e um registro de auditoria anota as alterações de dados.",
          "Plataformas de agentes externas como Dify e n8n se conectam por MCP, APIs HTTP e linha de comando, segundo o README. O repositório traz duas linhas de produto: o branch padrão é o NocoBase 3, em builds beta; esta análise cobre a linha estável 2.x."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Funcionários de IA e modelos locais",
        "content": [
          "**Adicione um serviço de LLM nas configurações do sistema, em Funcionários de IA, escolha um provedor, informe a chave de API e, se necessário, uma URL base, e ative os modelos.** A documentação lista os modelos locais do Ollama como provedor, mas não dá valores específicos do Ollama; a URL base e os nomes dos modelos vêm da sua própria configuração do Ollama."
        ],
        "columns": [
          "Ajuste",
          "Finalidade"
        ],
        "rows": [
          {
            "Ajuste": "Serviço de LLM",
            "Finalidade": "Provedor, título, chave de API, URL base opcional, modelos ativados"
          },
          {
            "Ajuste": "Provedores listados",
            "Finalidade": "OpenAI, Gemini, Claude, DeepSeek, Qwen, Kimi, modelos locais do Ollama"
          },
          {
            "Ajuste": "`@nocobase/plugin-ai`",
            "Finalidade": "Plugin dos funcionários de IA, integrado, sem instalação separada"
          },
          {
            "Ajuste": "Edição Community",
            "Finalidade": "Página de preços: inclui a maioria dos recursos dos funcionários de IA"
          },
          {
            "Ajuste": "IA avançada",
            "Finalidade": "Listada nas edições Professional e Enterprise"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "content": [
          "**Funcionários de IA integrados, conforme o início rápido.**"
        ],
        "items": [
          "Dex: traduzir, formatar e extrair dados.",
          "Viz: analisar tendências e indicadores.",
          "Lexi traduz e Ellis escreve e resume e-mails."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Conforme as páginas de instalação e requisitos.**"
        ],
        "items": [
          "Mudar a APP_KEY depois: os tokens antigos deixam de valer.",
          "Manter a senha padrão do administrador.",
          "Usar macOS em produção: a documentação recomenda Linux.",
          "Usar a tag latest em produção em vez de uma versão fixa."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Hospedar por conta própria mantém seus dados de negócio no seu servidor apenas se o modelo por trás dos funcionários de IA também for local.**"
        ],
        "items": [
          "Um provedor na nuvem adicionado como serviço de LLM (OpenAI, Gemini, Claude e outros são listados) recebe os prompts e os registros enviados com eles.",
          "Segundo o README, toda ação de IA segue as mesmas permissões por campo dos usuários humanos, e um registro de auditoria torna as alterações de dados rastreáveis.",
          "A documentação do Docker informa um login padrão (`admin@nocobase.com`, senha `admin123`) e pede para trocar a senha após o primeiro acesso.",
          "A página de instalação com Docker não diz nada sobre telemetria nem sobre dados enviados ao NocoBase, e não foi encontrada política de privacidade para uso auto-hospedado.",
          "Na linha 2.x, o texto da licença não permite remover da interface a marca, o nome, o link e as informações de versão do NocoBase, exceto o logotipo principal; as edições comerciais podem alterá-los."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoBase e alternativas",
        "content": [
          "Estas também criam ferramentas internas ou automações no seu próprio servidor."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "NocoBase",
            "Escolha se": "Você quer uma plataforma no-code guiada pelo modelo de dados, com funcionários de IA e permissões",
            "Preço": "Community grátis, licenças pagas"
          },
          {
            "Ferramenta": "[Budibase](/pt/power-local-llm/budibase-review)",
            "Escolha se": "Você quer agentes e automações com provedores compatíveis com OpenAI",
            "Preço": "Plano Community gratuito"
          },
          {
            "Ferramenta": "[ToolJet](/pt/power-local-llm/tooljet-review)",
            "Escolha se": "Você quer um construtor de ferramentas internas com servidor MCP",
            "Preço": "Edição Community gratuita"
          },
          {
            "Ferramenta": "[Baserow](/pt/power-local-llm/baserow-review)",
            "Escolha se": "Você quer um banco de dados no-code com campo de IA",
            "Preço": "Freemium"
          },
          {
            "Ferramenta": "[n8n](/pt/power-local-llm/n8n-review)",
            "Escolha se": "Você quer automação de fluxos em vez de criar apps",
            "Preço": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O NocoBase é grátis?",
            "a": "A edição Community pode ser auto-hospedada de graça, sem limite de usuários ou apps, segundo a página de preços. Standard ($800) e Professional ($8,000) são licenças únicas e a Enterprise é sob consulta, com os recursos extras listados nessa página. O fornecedor cobra esses preços em dólares americanos. Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            "q": "Qual versão esta análise cobre?",
            "a": "A linha estável 2.x, com a versão mais recente 2.2.68. O branch padrão do repositório é o NocoBase 3, publicado como builds beta com um texto de licença mais novo; confira qual linha você vai instalar."
          },
          {
            "q": "Com quais agentes de programação ele funciona?",
            "a": "O README cita Claude Code, Cursor, Codex, OpenCode e TRAE e diz que os agentes recebem uma ferramenta de linha de comando e skills. Se um agente desses usa um modelo local depende do agente."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O NocoBase serve para equipes que querem sistemas de negócio no próprio servidor, com funcionários de IA presos às mesmas permissões dos usuários, e que sabem usar Docker ou a ferramenta `nb`.",
          "As ressalvas: nenhum modelo é incluído, alguns recursos de IA ficam em edições pagas, o repositório traz duas linhas de produto e a documentação não dá valores de configuração específicos do Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/nocobase/nocobase) — README, licença e versões.",
          "[Serviço de LLM](https://nocode.docs.nocobase.com/ai-employees/features/llm-service) — provedores, incluindo o Ollama.",
          "[Instalação com Docker](https://nocode.docs.nocobase.com/get-started/installation/docker) — passos do Compose e login padrão.",
          "[Preços](https://nocode.nocobase.com/en/pricing) — edições e o que cada uma acrescenta.",
          "[Licença](https://github.com/nocobase/nocobase/blob/v2.2.68/LICENSE.txt) — texto da licença da versão 2.2.68.",
          "[Versões](https://github.com/nocobase/nocobase/releases) — versão 2.2.68."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Baserow](/pt/power-local-llm/baserow-review) — banco de dados no-code auto-hospedado com campo de IA.",
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — automação de fluxos com nós de modelos locais.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/nocobase-review-hero-ar.webp",
    "title": "مراجعة NocoBase: موظفو ذكاء اصطناعي يلتزمون بصلاحياتك",
    "seoTitle": "مراجعة NocoBase: موظفو ذكاء اصطناعي يلتزمون بصلاحياتك",
    "intro": "NocoBase منصة مفتوحة المصدر لبناء أنظمة الأعمال عبر واجهة بلا كود، ويمكن لموظفيها العاملين بالذكاء الاصطناعي استخدام نماذج لغوية سحابية أو نماذج محلية عبر Ollama. تستضيفها بنفسك. تغطي هذه المراجعة التثبيت والترخيص والإصدارات وإعداد النموذج المحلي وما يخرج إلى الإنترنت وما يُقارَن به.",
    "metaDescription": "NocoBase منصة بلا كود مستضافة ذاتيًا مع موظفين بالذكاء الاصطناعي. التثبيت والترخيص والإصدارات ونماذج Ollama المحلية وتدفق البيانات والبدائل.",
    "twitterDescription": "مراجعة NocoBase: تطبيقات أعمال بلا كود مستضافة ذاتيًا مع موظفين بالذكاء الاصطناعي؛ نماذج Ollama المحلية خيار مذكور.",
    "audience": "الفرق والمطورون الذين يريدون بناء أنظمة أعمال داخلية على خادمهم الخاص وإضافة وكلاء ذكاء اصطناعي بصلاحيات، ويحتاجون إلى معرفة ما يبقى محليًا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocobase review",
    "targetKeywords": [
      "مراجعة nocobase",
      "nocobase ollama",
      "nocobase استضافة ذاتية",
      "موظفو nocobase بالذكاء الاصطناعي",
      "منصة بلا كود مفتوحة المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoBase منصة بلا كود قابلة للاستضافة الذاتية لأنظمة الأعمال، يعمل موظفوها بالذكاء الاصطناعي، بحسب README، داخل التطبيق بالصلاحيات نفسها التي يملكها الأشخاص، بنماذج سحابية أو محلية.** لا تتضمن المنصة أي نموذج، لذا تبقى بياناتك على خادمك فقط إذا كان النموذج الذي تربطه محليًا أيضًا، مثلًا عبر Ollama.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع NocoBase استخدام نموذج محلي؟",
        "answer": "نعم، بحسب وثائقه، ويعمل موظفو الذكاء الاصطناعي في NocoBase بالصلاحيات نفسها الممنوحة للأشخاص. تذكر صفحة خدمة LLM نماذج Ollama المحلية إلى جانب OpenAI وGemini وClaude وDeepSeek وQwen وKimi؛ أما مزود سحابي تضيفه فيتلقى المطالبات والبيانات المرسلة إليه.",
        "bullets": [
          "إصدار Community مجاني، والإصدارات المدفوعة تراخيص لمرة واحدة.",
          "يُثبَّت عبر Docker Compose أو أداة سطر الأوامر `nb`؛ ولا يوجد مثبّت لسطح المكتب.",
          "الفرع الافتراضي للمستودع يحمل NocoBase 3 بصيغة تجريبية، والخط المستقر هو 2.x."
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
        "label": "الحصول على NocoBase",
        "anchor": "get-it"
      },
      {
        "label": "تثبيت NocoBase عبر Docker",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-nocobase"
      },
      {
        "label": "الذكاء الاصطناعي والنماذج المحلية",
        "anchor": "local-setup"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "NocoBase منصة مفتوحة المصدر لبناء أنظمة الأعمال بواجهة مرئية بلا كود وموظفين بالذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تصمّم بياناتك وتبني الصفحات وسير العمل، وتمنح موظفي الذكاء الاصطناعي أدوارًا وصلاحيات على تلك البيانات."
          }
        ],
        "items": [
          "تصف نفسها بأنها منصة ذكاء اصطناعي وبلا كود؛ ويمكن لوكلاء البرمجة مثل Claude Code وCodex البناء عليها عبر أداة سطر أوامر ومهارات.",
          "يساعد موظفو الذكاء الاصطناعي في النماذج والتحليل وينفذون مهام خلفية؛ وبحسب README تتبع كل عملية صلاحيات الدور والحقل.",
          "تتصل منصات الوكلاء الخارجية عبر MCP وواجهات HTTP وسطر الأوامر.",
          "صدر الإصدار 2.2.68 في 1 يناير 2027."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق NocoBase عمليًا. تستند هذه المراجعة إلى مستودع المشروع وتوثيقه وموقعه."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على NocoBase",
        "content": [
          "**أنشئ ملف `docker-compose.yml` مع قاعدة بيانات، واستبدل `APP_KEY` بسلسلة عشوائية، ثم نفّذ `docker compose pull` و`docker compose up -d`؛ يفتح التطبيق على `http://localhost:13000`.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[nocobase.com](https://www.nocobase.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[NocoBase على GitHub](https://github.com/nocobase/nocobase)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[وثائق المنتج](https://nocode.docs.nocobase.com/)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[التثبيت عبر Docker Compose](https://nocode.docs.nocobase.com/get-started/installation/docker)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[الإصدارات والأسعار](https://nocode.nocobase.com/en/pricing)"
          }
        ],
        "note": "يلزم طرفية مع Docker وDocker Compose؛ كما يصف README الأمر `npm install -g @nocobase/cli` متبوعًا بـ `nb init`. لا تحتوي صفحة Releases على ملفات للتنزيل، فلا يوجد مثبّت لسطح المكتب. تذكر الوثائق بيانات دخول افتراضية ينبغي تغييرها بعد أول تسجيل دخول."
      },
      "setup": {
        "id": "setup",
        "title": "تثبيت NocoBase عبر Docker",
        "content": [
          "**الخطوات من صفحة التثبيت عبر Docker؛ ويعرض README أيضًا `nb init --ui`.**"
        ],
        "numberedItems": [
          {
            "title": "أنشئ ملف compose",
            "whyItMatters": "أنشئ مجلدًا وأضف docker-compose.yml يضم NocoBase وPostgreSQL أو MySQL أو MariaDB."
          },
          {
            "title": "حدّد مفتاح التطبيق",
            "whyItMatters": "استبدل APP_KEY بسلسلة عشوائية خاصة بك وثبّت إصدار الصورة."
          },
          {
            "title": "شغّل",
            "whyItMatters": "نفّذ `docker compose pull` ثم `docker compose up -d`؛ والمثال يستخدم المنفذ 13000."
          },
          {
            "title": "أمّن تسجيل الدخول",
            "whyItMatters": "غيّر كلمة المرور الافتراضية ثم أضف خدمة LLM من AI Employees."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "متطلبات العتاد",
        "content": [
          "**تخص صفحة المتطلبات خدمة التطبيق نفسها لا قاعدة البيانات.**"
        ],
        "items": [
          "الحد الأدنى: نواة واحدة وذاكرة 2 غيغابايت للتجارب والاستخدام الصغير جدًا.",
          "الموصى به: نواتان و4 غيغابايت على الأقل.",
          "يحتاج النموذج المحلي في Ollama إلى عتاد إضافي."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "NocoBase"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "NocoBase": "2.2.68"
          },
          {
            "السمة": "آخر تحديث",
            "NocoBase": "1 يناير 2027"
          },
          {
            "السمة": "الرخصة",
            "NocoBase": "ترخيص NocoBase (Apache-2.0 مع شروط إضافية)"
          },
          {
            "السمة": "المنصة",
            "NocoBase": "استضافة ذاتية: Docker Compose وأداة `nb`"
          },
          {
            "السمة": "النماذج المحلية",
            "NocoBase": "Ollama أو خدمات LLM سحابية"
          },
          {
            "السمة": "السعر",
            "NocoBase": "Community مجاني؛ تراخيص مدفوعة لمرة واحدة"
          },
          {
            "السمة": "الجهة المطوّرة",
            "NocoBase": "NOCOBASE PTE. LTD. (سنغافورة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocobase",
        "title": "ما الذي يفعله NocoBase",
        "content": [
          "**NocoBase منصة لبناء أنظمة أعمال مثل إدارة العملاء والتذاكر والأصول، تُضبط فيها نماذج البيانات والصفحات وسير العمل والصلاحيات بصريًا.** بحسب README يبني الأشخاص في واجهة بلا كود تعرض النتيجة مباشرة، بينما يعمل وكلاء البرمجة مثل Claude Code وCodex وCursor عبر أداة سطر أوامر ومهارات؛ ويمكن للطرفين تعديل النظام نفسه.",
          "موظفو الذكاء الاصطناعي هم الوكلاء داخل التطبيق: بحسب README يحصلون على سياق العمل تلقائيًا، ويساعدون في التحليل والأسئلة وتعبئة النماذج في الواجهة، وينفذون في الخلفية مهامّ مثل التعرف على المستندات. لكل منهم دور خاص بصلاحيات على مستوى الحقول، وسجل تدقيق يسجل تغييرات البيانات.",
          "بحسب README تتصل منصات الوكلاء الخارجية مثل Dify وn8n عبر MCP وواجهات HTTP وسطر الأوامر. يحتوي المستودع على خطي منتج: فرعه الافتراضي هو NocoBase 3 بإصدارات تجريبية، وتغطي هذه المراجعة الخط المستقر 2.x."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "موظفو الذكاء الاصطناعي والنماذج المحلية",
        "content": [
          "**أضف خدمة LLM من إعدادات النظام ضمن موظفي الذكاء الاصطناعي، واختر مزودًا، وأدخل مفتاح API وعند الحاجة عنوانًا أساسيًا، ثم فعّل النماذج.** تذكر الوثائق نماذج Ollama المحلية مزودًا لكنها لا تعطي قيمًا خاصة بـ Ollama، لذا يأتي العنوان الأساسي وأسماء النماذج من إعداد Ollama لديك."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "خدمة LLM",
            "الغرض": "المزود، العنوان، مفتاح API، عنوان أساسي اختياري، النماذج المفعّلة"
          },
          {
            "الإعداد": "المزودون المذكورون",
            "الغرض": "OpenAI وGemini وClaude وDeepSeek وQwen وKimi ونماذج Ollama المحلية"
          },
          {
            "الإعداد": "`@nocobase/plugin-ai`",
            "الغرض": "إضافة موظفي الذكاء الاصطناعي، مضمّنة دون تثبيت منفصل"
          },
          {
            "الإعداد": "إصدار Community",
            "الغرض": "صفحة الأسعار: يشمل معظم إمكانات موظفي الذكاء الاصطناعي"
          },
          {
            "الإعداد": "ذكاء اصطناعي متقدم",
            "الغرض": "مذكور ضمن إصداري Professional وEnterprise"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة استخدام",
        "content": [
          "**موظفو الذكاء الاصطناعي المدمجون في دليل البدء السريع.**"
        ],
        "items": [
          "Dex: ترجمة البيانات وتنسيقها واستخراجها.",
          "Viz: تحليل الاتجاهات والمؤشرات.",
          "Lexi للترجمة وEllis لكتابة البريد وتلخيصه."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**بحسب صفحتي التثبيت والمتطلبات.**"
        ],
        "items": [
          "تغيير APP_KEY لاحقًا: تتوقف الرموز القديمة.",
          "الإبقاء على كلمة مرور المدير الافتراضية.",
          "تشغيل بيئة الإنتاج على macOS: يوصي التوثيق بخوادم Linux.",
          "استخدام الوسم latest في الإنتاج بدل إصدار مثبّت."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**الاستضافة الذاتية تُبقي بيانات عملك على خادمك فقط إذا كان النموذج خلف موظفي الذكاء الاصطناعي محليًا أيضًا.**"
        ],
        "items": [
          "مزود سحابي تضيفه كخدمة LLM (تُذكر OpenAI وGemini وClaude وغيرها) يتلقى المطالبات وبيانات السجلات المرسلة معها.",
          "بحسب README تتبع كل عملية ذكاء اصطناعي صلاحيات الحقول نفسها التي يتبعها المستخدمون البشر، ويتيح سجل التدقيق تتبع تغييرات البيانات.",
          "تذكر وثائق Docker بيانات دخول افتراضية (`admin@nocobase.com` وكلمة المرور `admin123`) وتطلب تغيير كلمة المرور بعد أول تسجيل دخول.",
          "لا تذكر صفحة التثبيت عبر Docker شيئًا عن القياس عن بُعد أو عن بيانات تُرسل إلى NocoBase، ولم يُعثر على سياسة خصوصية للاستخدام المستضاف ذاتيًا.",
          "في الخط 2.x لا يسمح نص الترخيص بإزالة علامة NocoBase واسمها ورابطها ومعلومات الإصدار من الواجهة، باستثناء الشعار الرئيسي؛ ويمكن للإصدارات التجارية تغييرها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoBase مقابل البدائل",
        "content": [
          "هذه الأدوات أيضًا تبني أدوات داخلية أو أتمتة على خادمك الخاص."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "NocoBase",
            "اخترها عندما": "تريد منصة بلا كود قائمة على نموذج البيانات مع موظفي ذكاء اصطناعي وصلاحيات",
            "السعر": "Community مجاني وتراخيص مدفوعة"
          },
          {
            "الأداة": "[Budibase](/ar/power-local-llm/budibase-review)",
            "اخترها عندما": "تريد وكلاء وأتمتة مع مزودين متوافقين مع OpenAI",
            "السعر": "خطة Community مجانية"
          },
          {
            "الأداة": "[ToolJet](/ar/power-local-llm/tooljet-review)",
            "اخترها عندما": "تريد أداة لبناء الأدوات الداخلية مع خادم MCP",
            "السعر": "إصدار Community مجاني"
          },
          {
            "الأداة": "[Baserow](/ar/power-local-llm/baserow-review)",
            "اخترها عندما": "تريد قاعدة بيانات بلا كود مع حقل ذكاء اصطناعي",
            "السعر": "مجاني مع خطط مدفوعة"
          },
          {
            "الأداة": "[n8n](/ar/power-local-llm/n8n-review)",
            "اخترها عندما": "تريد أتمتة سير العمل لا بناء التطبيقات",
            "السعر": "مجاني مع خطط مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل NocoBase مجاني؟",
            "a": "بحسب صفحة الأسعار يمكن استضافة إصدار Community ذاتيًا مجانًا دون حد للمستخدمين أو التطبيقات. Standard ($800) وProfessional ($8,000) ترخيصان لمرة واحدة، وEnterprise بحسب الطلب، والميزات الإضافية مدرجة في تلك الصفحة. يحاسب المزوّد على هذه الأسعار بالدولار الأمريكي."
          },
          {
            "q": "أي إصدار تغطيه هذه المراجعة؟",
            "a": "الخط المستقر 2.x وآخر إصدار له 2.2.68. الفرع الافتراضي للمستودع هو NocoBase 3، يُنشر بإصدارات تجريبية بنص ترخيص أحدث، فتحقق من الخط الذي ستثبّته."
          },
          {
            "q": "مع أي وكلاء برمجة يعمل؟",
            "a": "يذكر README كلًا من Claude Code وCursor وCodex وOpenCode وTRAE، ويقول إن الوكلاء يحصلون على أداة سطر أوامر ومهارات. أما استخدام وكيل كهذا لنموذج محلي فيتوقف على الوكيل نفسه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب NocoBase الفرق التي تريد أنظمة أعمال على خادمها، مع موظفي ذكاء اصطناعي مقيّدين بالصلاحيات نفسها التي يملكها المستخدمون، وتستطيع تشغيل Docker أو أداة `nb`.",
          "التحفظات: لا يتضمن أي نموذج، وبعض ميزات الذكاء الاصطناعي في إصدارات مدفوعة، ويحتوي المستودع على خطي منتج، ولا تقدم الوثائق قيم إعداد خاصة بـ Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/nocobase/nocobase) — README والترخيص والإصدارات.",
          "[خدمة LLM](https://nocode.docs.nocobase.com/ai-employees/features/llm-service) — المزودون ومنهم Ollama.",
          "[التثبيت عبر Docker](https://nocode.docs.nocobase.com/get-started/installation/docker) — خطوات Compose وبيانات الدخول الافتراضية.",
          "[الأسعار](https://nocode.nocobase.com/en/pricing) — الإصدارات وما تضيفه.",
          "[الترخيص](https://github.com/nocobase/nocobase/blob/v2.2.68/LICENSE.txt) — نص ترخيص الإصدار 2.2.68.",
          "[الإصدارات](https://github.com/nocobase/nocobase/releases) — الإصدار 2.2.68."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Baserow](/ar/power-local-llm/baserow-review) — قاعدة بيانات بلا كود مستضافة ذاتيًا مع حقل ذكاء اصطناعي.",
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أتمتة سير العمل مع عقد للنماذج المحلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/nocobase-review-hero-ko.webp",
    "title": "NocoBase 리뷰: 사용자 권한을 따르는 AI 직원",
    "seoTitle": "NocoBase 리뷰: 사용자 권한을 따르는 AI 직원",
    "intro": "NocoBase는 노코드 화면으로 업무 시스템을 만드는 오픈소스 플랫폼이며, AI 직원은 클라우드 언어 모델이나 Ollama를 통한 로컬 모델을 사용할 수 있습니다. 직접 호스팅합니다. 이 리뷰는 설치, 라이선스와 에디션, 로컬 모델 설정, 외부로 나가는 데이터, 비교 대상을 다룹니다.",
    "metaDescription": "NocoBase는 AI 직원을 갖춘 셀프 호스팅 노코드 플랫폼입니다. 설치, 라이선스와 에디션, Ollama 로컬 모델, 데이터 흐름, 대안을 정리했습니다.",
    "twitterDescription": "NocoBase 리뷰: AI 직원을 갖춘 셀프 호스팅 노코드 업무 앱. Ollama 로컬 모델도 선택 가능.",
    "audience": "자체 서버에 사내 업무 시스템을 만들고 권한이 있는 AI 에이전트를 추가하려는 팀과 개발자, 무엇이 로컬에 남는지 알아야 하는 분께 적합합니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nocobase review",
    "targetKeywords": [
      "nocobase 리뷰",
      "nocobase ollama",
      "nocobase 셀프 호스팅",
      "nocobase AI 직원",
      "오픈소스 노코드 플랫폼"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**NocoBase는 업무 시스템용 셀프 호스팅 노코드 플랫폼으로, README에 따르면 AI 직원이 사람과 같은 권한으로 앱 안에서 일하며 클라우드 또는 로컬 모델을 사용합니다.** 모델은 포함되어 있지 않으므로, 연결하는 모델도 Ollama 등으로 로컬일 때만 데이터가 내 서버에 남습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "NocoBase에서 로컬 모델을 쓸 수 있나요?",
        "answer": "네, 문서에 따르면 가능하며, NocoBase의 AI 직원은 사람과 같은 권한으로 일합니다. LLM 서비스 페이지에는 OpenAI, Gemini, Claude, DeepSeek, Qwen, Kimi와 함께 Ollama 로컬 모델이 나열되어 있으며, 추가한 클라우드 제공업체는 전송된 프롬프트와 데이터를 받습니다.",
        "bullets": [
          "Community 에디션은 무료이고 유료 에디션은 1회성 라이선스입니다.",
          "Docker Compose 또는 명령줄 도구 `nb`로 설치하며, 데스크톱 설치 프로그램은 없습니다.",
          "저장소의 기본 브랜치는 베타인 NocoBase 3이고, 안정 버전은 2.x 계열입니다."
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
        "label": "NocoBase 받기",
        "anchor": "get-it"
      },
      {
        "label": "Docker로 NocoBase 설치하기",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-nocobase"
      },
      {
        "label": "AI와 로컬 모델",
        "anchor": "local-setup"
      },
      {
        "label": "사용 예",
        "anchor": "usage"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "NocoBase는 시각적인 노코드 화면과 AI 직원으로 업무 시스템을 만드는 오픈소스 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "데이터를 설계하고 페이지와 워크플로를 만들며, AI 직원에게 그 데이터에 대한 역할과 권한을 부여합니다."
          }
        ],
        "items": [
          "AI와 노코드를 결합한 플랫폼을 표방하며, Claude Code와 Codex 같은 코딩 에이전트가 명령줄 도구와 스킬로 그 위에서 개발할 수 있습니다.",
          "AI 직원은 양식과 분석을 돕고 백엔드 작업을 수행하며, README에 따르면 모든 AI 작업은 역할과 필드 권한을 따릅니다.",
          "외부 에이전트 플랫폼은 MCP, HTTP API, 명령줄로 연결됩니다.",
          "버전 2.2.68는 2027년 1월 1일에 출시되었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 NocoBase를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 문서, 웹사이트를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "NocoBase 받기",
        "content": [
          "**데이터베이스가 포함된 `docker-compose.yml`을 만들고 `APP_KEY`를 임의의 문자열로 바꾼 뒤 `docker compose pull`과 `docker compose up -d`를 실행합니다. 앱은 `http://localhost:13000`에서 열립니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[nocobase.com](https://www.nocobase.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 NocoBase](https://github.com/nocobase/nocobase)"
          },
          {
            "항목": "문서",
            "링크": "[제품 문서](https://nocode.docs.nocobase.com/)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[Docker Compose 설치](https://nocode.docs.nocobase.com/get-started/installation/docker)"
          },
          {
            "항목": "요금",
            "링크": "[에디션과 가격](https://nocode.nocobase.com/en/pricing)"
          }
        ],
        "note": "Docker와 Docker Compose가 있는 터미널이 필요합니다. README에는 `npm install -g @nocobase/cli` 후 `nb init`을 실행하는 방법도 나와 있습니다. Releases 페이지에 내려받을 파일이 없어 데스크톱 설치 프로그램은 없습니다. 문서에 기본 로그인 정보가 있으며 첫 로그인 후 변경하도록 안내합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Docker로 NocoBase 설치하기",
        "content": [
          "**Docker 설치 페이지의 단계이며 README는 `nb init --ui`도 안내합니다.**"
        ],
        "numberedItems": [
          {
            "title": "compose 파일 만들기",
            "whyItMatters": "폴더를 만들고 NocoBase와 PostgreSQL·MySQL·MariaDB를 담은 docker-compose.yml을 추가합니다."
          },
          {
            "title": "앱 키 설정",
            "whyItMatters": "APP_KEY를 직접 만든 임의 문자열로 바꾸고 이미지 버전을 고정합니다."
          },
          {
            "title": "실행",
            "whyItMatters": "`docker compose pull`과 `docker compose up -d`를 실행합니다. 예시는 13000 포트입니다."
          },
          {
            "title": "로그인 보호",
            "whyItMatters": "첫 로그인 후 기본 비밀번호를 바꾸고 AI Employees에서 LLM 서비스를 추가합니다."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어 요구 사항",
        "content": [
          "**요구 사항 페이지는 애플리케이션 서비스 자체에 대한 것으로 데이터베이스는 제외됩니다.**"
        ],
        "items": [
          "최소: CPU 1코어와 메모리 2GB(시험 및 아주 작은 규모).",
          "권장: 2코어, 4GB 이상.",
          "Ollama 로컬 모델에는 별도 하드웨어가 필요합니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "NocoBase"
        ],
        "rows": [
          {
            "항목": "버전",
            "NocoBase": "2.2.68"
          },
          {
            "항목": "마지막 업데이트",
            "NocoBase": "2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            "NocoBase": "NocoBase 라이선스(Apache-2.0과 추가 조건)"
          },
          {
            "항목": "플랫폼",
            "NocoBase": "셀프 호스팅: Docker Compose, `nb` CLI"
          },
          {
            "항목": "로컬 모델",
            "NocoBase": "Ollama 또는 클라우드 LLM 서비스"
          },
          {
            "항목": "가격",
            "NocoBase": "Community 무료, 유료는 1회성 라이선스"
          },
          {
            "항목": "개발 주체",
            "NocoBase": "NOCOBASE PTE. LTD.(싱가포르)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-nocobase",
        "title": "NocoBase가 하는 일",
        "content": [
          "**NocoBase는 CRM, 티켓, 자산 관리 같은 업무 시스템을 만드는 플랫폼으로, 데이터 모델, 페이지, 워크플로, 권한을 시각적으로 설정합니다.** README에 따르면 사람은 WYSIWYG 노코드 화면에서 만들고, Claude Code, Codex, Cursor 같은 코딩 에이전트는 명령줄 도구와 스킬로 작업하며, 둘 다 같은 시스템을 편집할 수 있습니다.",
          "AI 직원은 앱 안의 에이전트입니다. README에 따르면 업무 맥락을 자동으로 받아 프런트엔드에서 분석, 질의응답, 양식 작성을 돕고 백엔드에서 문서 인식 같은 작업을 처리합니다. 각 AI 직원은 필드 단위 권한이 있는 자체 역할을 가지며, 감사 로그가 데이터 변경을 기록합니다.",
          "README에 따르면 Dify, n8n 같은 외부 에이전트 플랫폼은 MCP, HTTP API, 명령줄로 연결됩니다. 저장소에는 두 개의 제품 라인이 있으며 기본 브랜치는 베타 빌드인 NocoBase 3입니다. 이 리뷰는 안정 버전인 2.x 계열을 다룹니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "AI 직원과 로컬 모델",
        "content": [
          "**시스템 설정의 AI 직원에서 LLM 서비스를 추가하고, 제공업체를 고른 뒤 API 키와 필요하면 기본 URL을 입력하고 모델을 활성화합니다.** 문서에는 Ollama 로컬 모델이 제공업체로 나열되어 있지만 Ollama 전용 값은 없으므로, 기본 URL과 모델 이름은 직접 구성한 Ollama 설정에서 가져옵니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "LLM 서비스",
            "용도": "제공업체, 제목, API 키, 선택 기본 URL, 활성화한 모델"
          },
          {
            "설정": "나열된 제공업체",
            "용도": "OpenAI, Gemini, Claude, DeepSeek, Qwen, Kimi, Ollama 로컬 모델"
          },
          {
            "설정": "`@nocobase/plugin-ai`",
            "용도": "AI 직원 플러그인, 기본 포함, 별도 설치 불필요"
          },
          {
            "설정": "Community 에디션",
            "용도": "가격 페이지: AI 직원 기능 대부분 포함"
          },
          {
            "설정": "고급 AI",
            "용도": "Professional과 Enterprise 에디션에 표기"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예",
        "content": [
          "**빠른 시작에 나오는 내장 AI 직원입니다.**"
        ],
        "items": [
          "Dex: 필드 번역, 서식 정리, 추출.",
          "Viz: 추세와 핵심 지표 분석.",
          "Lexi는 번역, Ellis는 이메일 작성과 요약."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": [
          "**설치 및 시스템 요구 사항 페이지 기준입니다.**"
        ],
        "items": [
          "나중에 APP_KEY를 바꾸면 기존 토큰이 무효가 됩니다.",
          "기본 관리자 비밀번호를 그대로 사용.",
          "macOS에서 운영 환경 실행: 문서는 Linux 서버를 권합니다.",
          "운영 환경에서 버전을 고정하지 않고 latest 태그 사용."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제약",
        "content": [
          "**셀프 호스팅이 업무 데이터를 내 서버에 남겨 두는 것은, AI 직원 뒤의 모델도 로컬일 때뿐입니다.**"
        ],
        "items": [
          "LLM 서비스로 추가한 클라우드 제공업체(OpenAI, Gemini, Claude 등이 나열됨)는 프롬프트와 함께 보낸 레코드 데이터를 받습니다.",
          "README에 따르면 모든 AI 작업은 사람 사용자와 같은 필드 단위 권한을 따르며, 감사 로그로 데이터 변경을 추적할 수 있습니다.",
          "Docker 문서에는 기본 로그인(`admin@nocobase.com`, 비밀번호 `admin123`)이 있으며, 첫 로그인 후 비밀번호를 바꾸라고 안내합니다.",
          "Docker 설치 페이지에는 원격 측정이나 NocoBase로 전송되는 데이터에 관한 언급이 없고, 셀프 호스팅용 개인정보 처리방침도 찾지 못했습니다.",
          "2.x 계열에서 라이선스 문구는 메인 로고를 제외하고 NocoBase의 브랜드, 이름, 링크, 버전 정보를 화면에서 제거하는 것을 허용하지 않으며, 상용 에디션은 변경할 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "NocoBase와 대안 비교",
        "content": [
          "이 도구들도 자체 서버에서 사내 도구나 자동화를 만들 수 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "NocoBase",
            "이럴 때 선택": "AI 직원과 권한 관리를 갖춘 데이터 모델 중심 노코드 플랫폼이 필요할 때",
            "가격": "Community 무료, 라이선스 유료"
          },
          {
            "도구": "[Budibase](/ko/power-local-llm/budibase-review)",
            "이럴 때 선택": "OpenAI 호환 제공업체로 에이전트와 자동화를 쓰고 싶을 때",
            "가격": "Community 플랜 무료"
          },
          {
            "도구": "[ToolJet](/ko/power-local-llm/tooljet-review)",
            "이럴 때 선택": "MCP 서버가 있는 사내 도구 빌더가 필요할 때",
            "가격": "Community 에디션 무료"
          },
          {
            "도구": "[Baserow](/ko/power-local-llm/baserow-review)",
            "이럴 때 선택": "AI 필드가 있는 노코드 데이터베이스가 필요할 때",
            "가격": "프리미엄"
          },
          {
            "도구": "[n8n](/ko/power-local-llm/n8n-review)",
            "이럴 때 선택": "앱 제작보다 워크플로 자동화가 목적일 때",
            "가격": "프리미엄"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "NocoBase는 무료인가요?",
            "a": "가격 페이지에 따르면 Community 에디션은 사용자 수나 앱 수 제한 없이 무료로 셀프 호스팅할 수 있습니다. Standard($800)와 Professional($8,000)은 1회성 라이선스이고 Enterprise는 견적이며, 추가 기능은 그 페이지에 나와 있습니다. 이 가격은 제공업체가 미국 달러로 청구합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "q": "이 리뷰는 어느 버전을 다루나요?",
            "a": "안정 버전인 2.x 계열이며 최신 릴리스는 2.2.68입니다. 저장소의 기본 브랜치는 NocoBase 3으로, 더 새로운 라이선스 문구와 함께 베타 빌드로 공개되므로 어느 계열을 설치하는지 확인하세요."
          },
          {
            "q": "어떤 코딩 에이전트와 함께 쓸 수 있나요?",
            "a": "README에는 Claude Code, Cursor, Codex, OpenCode, TRAE가 나와 있고 에이전트가 명령줄 도구와 스킬을 받는다고 설명합니다. 그런 에이전트가 로컬 모델을 쓰는지는 에이전트에 따라 다릅니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "NocoBase는 자체 서버에 업무 시스템을 만들고 AI 직원을 사용자와 같은 권한에 묶어 두려는, Docker나 `nb` 도구를 다룰 수 있는 팀에 적합합니다.",
          "유의할 점: 모델이 포함되어 있지 않고, 일부 AI 기능은 유료 에디션에 있으며, 저장소에 두 개의 제품 라인이 있고, 문서에 Ollama 전용 설정 값이 없습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/nocobase/nocobase) — README, 라이선스, 릴리스.",
          "[LLM 서비스](https://nocode.docs.nocobase.com/ai-employees/features/llm-service) — Ollama를 포함한 제공업체.",
          "[Docker 설치](https://nocode.docs.nocobase.com/get-started/installation/docker) — Compose 단계와 기본 로그인.",
          "[가격](https://nocode.nocobase.com/en/pricing) — 에디션과 추가 기능.",
          "[라이선스](https://github.com/nocobase/nocobase/blob/v2.2.68/LICENSE.txt) — 2.2.68 릴리스의 라이선스 문구.",
          "[릴리스](https://github.com/nocobase/nocobase/releases) — 버전 2.2.68."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Baserow 리뷰](/ko/power-local-llm/baserow-review) — AI 필드가 있는 셀프 호스팅 노코드 데이터베이스.",
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — 로컬 모델 노드를 갖춘 워크플로 자동화.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
