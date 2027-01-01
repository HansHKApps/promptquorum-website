// chatz Review — self-hosted AI chat by Ciprian Mandache
// Slug: chatz-review
// Sources (read 2026-12-25, no hands-on testing): github.com/psyb0t/chatz (README, LICENSE, CHANGELOG, commits), its docs
// (getting-started, configuration, models, mcp, chats, security, deployment, generative-ui) and the maker's post on
// ciprian.51k.eu. No privacy policy or impressum page found, so no HQ flag. Free (MIT): no currency localisation needed.
// Last upstream update: 2026-11-16 (v0.8.0 commit and CHANGELOG) -> not stale.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "originalSource": "https://github.com/psyb0t/chatz",
    "nugget": {
      "angle": "replies can draw live charts and tables",
      "fact": "Per the chatz docs, a model reply can contain live components (tables, status panels, charts, timelines, log viewers) rendered inline from a closed catalog of 26 components.",
      "sourceUrl": "https://psyb0t.github.io/chatz/generative-ui/",
      "readDate": "2027-01-01"
    },
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "chatz Review: Self-Hosted AI Chat With Live Charts",
    "seoTitle": "chatz Review: Self-Hosted AI Chat With Live Charts",
    "intro": "chatz is a self-hosted AI chat web app by Ciprian Mandache that runs as one [Docker image](https://github.com/psyb0t/chatz) and talks to model endpoints you configure. This review rests on the repository, its documentation and the maker’s post.",
    "metaDescription": "chatz review: a self-hosted AI chat in one Docker image whose replies can draw live charts and tables. Setup with Ollama, common mistakes, alternatives.",
    "twitterDescription": "chatz review: one Docker image, works with Ollama or cloud APIs, and replies can draw live charts and tables.",
    "audience": "People who want to host their own AI chat and need to know what chatz requires and what its documentation leaves to them.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatz review",
    "targetKeywords": [
      "chatz review",
      "chatz self-hosted ai chat",
      "chatz docker",
      "chatz ollama",
      "psyb0t chatz",
      "self-hosted chat with mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chatz is a self-hosted AI chat whose replies can draw live charts, tables and status panels, according to its docs, all from one Docker image.** It is MIT-licensed and does not run models itself: you point it at an OpenAI-compatible server such as Ollama, at Anthropic or at Z.ai. **Before you open it to the internet, put a TLS reverse proxy that limits logins in front: its security page says there is no login rate limit and it serves plain HTTP.**",
    "quickAnswerTop": {
      "en": {
        "question": "What does chatz give you?",
        "answer": "A self-hosted chat in one Docker image where, according to the docs, model replies can draw live charts, tables and status panels. Before outside access it needs a reverse proxy with TLS that also limits login attempts: the security page says there is no login rate limit and chatz serves plain HTTP.",
        "bullets": [
          "The documented run command publishes the port on 127.0.0.1 only.",
          "The session cookie is not marked Secure.",
          "The metrics and profiling ports (9091, 6060) have no authentication."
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
        "label": "Before You Install chatz",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is chatz?",
        "anchor": "what-is-chatz"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up chatz",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Models With chatz",
        "anchor": "local-models"
      },
      {
        "label": "What chatz Does",
        "anchor": "key-features"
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
            "text": "chatz is a single-container web chat that stores your conversations on your own server and sends each prompt to the model endpoint you chose."
          },
          {
            "type": "plain-terms",
            "text": "You install the app, create an admin account, add a model address and chat in the browser; whether text leaves your machine depends on that address."
          }
        ],
        "items": [
          "Last update: version 0.8.0 is dated 16 November 2026 in the changelog, so no stale-project warning applies.",
          "Price and licence: free, MIT, with no paid plan in the sources.",
          "Storage: SQLite or Postgres on your own host; chatz makes no backups itself.",
          "Extras: MCP tools and replies that render charts and tables from a closed set of 26 components."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Source-based review: no installation, no benchmark, no security audit by PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install chatz",
        "content": "**Four things in the documentation matter before the first start.**",
        "items": [
          "Model address: inside a container, localhost usually means the container itself, so the documented Ollama address may need to be changed to one the container can reach (our reading of the setup). The model list is read only at startup.",
          "MCP commands: per the [security page](https://psyb0t.github.io/chatz/security/), a stdio server runs inside the container and can read the environment, which holds your model API keys.",
          "Shared use: the per-chat MCP switch is a preference, not access control, and every user can turn on every enabled server.",
          "Deletion: the [chats page](https://psyb0t.github.io/chatz/chats/) says deleting a chat hides it but the rows stay in the database.",
          "Alternatives: [Open WebUI](/local-llms/open-webui-review) or [LibreChat](/power-local-llm/librechat-review) if you want a larger, longer-established chat interface."
        ],
        "note": "From the chatz documentation, read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-chatz",
        "title": "What Is chatz?",
        "content": [
          "**chatz is one program with the web app built in: chat, API and admin pages come from the same container.** The maker describes it as a chat where the assistant draws live components in the reply instead of pasting a picture of a chart.",
          "The first account you create at /setup is the administrator. Only the administrator creates further accounts and adds MCP servers; each chat is visible to its owner."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**chatz comes as the Docker image psyb0t/chatz for linux/amd64 and linux/arm64.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Docker (SQLite)",
            "How to get it": "[Getting started](https://psyb0t.github.io/chatz/getting-started/): docker run with a data volume"
          },
          {
            "Option": "Docker Compose (Postgres)",
            "How to get it": "Clone the repository and run docker compose up"
          },
          {
            "Option": "Website",
            "How to get it": "[Maker’s chatz page](https://ciprian.51k.eu/chatz-generative-ui-ai-chat)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/psyb0t/chatz](https://github.com/psyb0t/chatz), MIT"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "No separate page found"
          }
        ],
        "note": "A terminal and Docker are required. The docs advise deploying a v-numbered tag instead of latest. The empty app starts without any model configured."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up chatz",
        "content": [
          "**These steps follow the [getting started guide](https://psyb0t.github.io/chatz/getting-started/); the command is shortened, and the guide adds read-only and resource-limit options.**"
        ],
        "numberedItems": [
          "Install Docker, then run `docker volume create chatz-data`.",
          "Start chatz with a release tag such as v0.8.0 in place of `<tag>`: `docker run --name chatz --detach --publish 127.0.0.1:8080:8080 --env CHATZ_DB_DRIVER=sqlite --volume chatz-data:/data psyb0t/chatz:<tag> run`.",
          "Open http://localhost:8080/setup and create the admin account. The first account is the admin.",
          "Copy `.env.example` to `.env`, set `CHATZ_UPSTREAMS` to your model server, add `--env-file .env` to the command and recreate the container.",
          "Before adding MCP servers with credentials, set `CHATZ_SECRETS_KEY` (`openssl rand -base64 32`)."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Platform:** Docker image for linux/amd64 and linux/arm64.",
          "**Example limits:** the documented command caps the container at 512 MB of memory and one CPU.",
          "**Database:** SQLite in a Docker volume for one container, or Postgres.",
          "**Models:** chatz does not run them, so the hardware for a local model depends on your model server."
        ],
        "note": "Source: [getting started guide](https://psyb0t.github.io/chatz/getting-started/)."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Models With chatz",
        "content": [
          "**Ollama, vLLM and other OpenAI-compatible servers use the `openai` provider, and a keyless server needs no key.** One line in `.env` adds Ollama: `CHATZ_UPSTREAMS=[{\"name\":\"ollama\",\"provider\":\"openai\",\"baseUrl\":\"http://<host>:11434/v1\"}]`. Replace `<host>` with an address the container can reach.",
          "Model lists are read at startup, so restart chatz after changing upstreams or adding a model. For slow local models, the troubleshooting page says to raise `CHATZ_UPSTREAM_FIRST_TOKEN_TIMEOUT` (45 seconds by default)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What chatz Does",
        "content": [
          "**Everything below comes from the documentation.**"
        ],
        "items": [
          "**Providers.** OpenAI, OpenAI-compatible servers such as Ollama or vLLM, Anthropic and the Z.ai Coding Plan can sit in one model picker.",
          "**Per-chat settings.** System prompt, reasoning effort, temperature and other sampling controls, shown only when the model accepts them.",
          "**History budget.** The prompt is capped at 100,000 tokens by default; oldest turns are dropped first.",
          "**Interrupted replies.** Your message is saved before streaming starts, and a cut-off answer is labelled and not sent back to the model.",
          "**Demo mode.** A switch returns fixed replies to seven exact prompts without calling a model."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Try the charts without a model:** start with `CHATZ_SHOWCASE_MODE=true` and send, exactly: “Show me what's happening across the production platform right now.”",
          "**Keep one setup per task:** give each chat its own model, system prompt and temperature.",
          "**Connect tools:** an admin imports a Claude-style `.mcp.json` file on the MCP page.",
          "**Check the prompt size:** the ring next to the model picker shows how much of the history budget the next turn uses."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Leaving out `run`.** The container prints its help text and exits.",
          "**An empty model picker.** Check `CHATZ_UPSTREAMS`, the base URL and the key, then restart.",
          "**A bind-mounted data folder with the wrong owner.** The app runs as user 1000; use a named volume or `chown 1000:1000`.",
          "**Buffering in the reverse proxy.** Replies then arrive all at once; turn buffering off for `/api/v1/chats`.",
          "**Changing `CHATZ_SECRETS_KEY`.** Stored MCP credentials can no longer be read."
        ],
        "note": "Source: [troubleshooting page](https://psyb0t.github.io/chatz/troubleshooting/)."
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
            "App": "[Open WebUI](/local-llms/open-webui-review)",
            "Platforms": "Mac, Windows, Linux, web",
            "Price / license": "Free / source-available with branding clause",
            "Key difference": "Larger interface with built-in document chat"
          },
          {
            "App": "[LibreChat](/power-local-llm/librechat-review)",
            "Platforms": "Web (self-hosted)",
            "Price / license": "Free / MIT",
            "Key difference": "Multi-provider chat with team features"
          }
        ],
        "note": "Check current terms on each project’s own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does chatz work without any cloud service?",
            "a": "It can be configured with only a local OpenAI-compatible server such as Ollama. Whether a given setup stays offline depends on the endpoints and MCP servers you add."
          },
          {
            "q": "Can I skip the login on a single-user machine?",
            "a": "Yes, a passwordless setting signs in the only user automatically. The docs say to use it only where the network already restricts who can reach the app."
          },
          {
            "q": "Are stored MCP credentials encrypted?",
            "a": "Yes, with AES-256-GCM once you set a secrets key; without the key chatz refuses to store them. Losing the key makes them unreadable."
          },
          {
            "q": "What happens to the logs?",
            "a": "The security page says the chatz.log file always records at debug level and should be kept out of shared log systems, because debug logging can include full prompts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "chatz suits someone who is comfortable with Docker and wants a small self-hosted chat for one person or a trusted group, with MCP tools and charts in replies. The documentation is direct about its limits: add TLS and login limiting before outside access, add only MCP commands you trust, and arrange your own backups. It is a young, single-maintainer project, so people who need single sign-on or a long track record should look at the alternatives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[chatz: GitHub](https://github.com/psyb0t/chatz) — README, license and features, read 25 December 2026",
          "[chatz: security notes](https://psyb0t.github.io/chatz/security/)",
          "[CHANGELOG](https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md) — version 0.8.0, 16 November 2026",
          "[Ciprian Mandache: chatz](https://ciprian.51k.eu/chatz-generative-ui-ai-chat) — maker’s description",
          "[Docs](https://psyb0t.github.io/chatz/)",
          "[Getting started](https://psyb0t.github.io/chatz/getting-started/), [models](https://psyb0t.github.io/chatz/models/), [troubleshooting](https://psyb0t.github.io/chatz/troubleshooting/) and [generative UI](https://psyb0t.github.io/chatz/generative-ui/) — read 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Open WebUI](/local-llms/open-webui-review) — a larger self-hosted chat interface.",
          "[LibreChat](/power-local-llm/librechat-review) — a multi-provider chat for teams.",
          "[DEEIX Chat](/power-local-llm/deeix-chat-review) — another self-hosted chat option.",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "chatz Review: Self-Hosted AI Chat With Live Charts",
      "description": "chatz review: a self-hosted AI chat in one Docker image whose replies can draw live charts and tables. Setup with Ollama, common mistakes, alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/chatz-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who self-host an AI chat server"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "chatz"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted AI chat"
        },
        {
          "@type": "Thing",
          "name": "Docker"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/chatz-review"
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
          "name": "chatz Review",
          "item": "https://www.promptquorum.com/power-local-llm/chatz-review"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "chatz Rezension: eigener KI-Chat mit Live-Diagrammen",
    "seoTitle": "chatz Rezension: eigener KI-Chat mit Live-Diagrammen",
    "intro": "chatz ist eine selbst gehostete KI-Chat-Webapp von Ciprian Mandache, die als ein [Docker-Image](https://github.com/psyb0t/chatz) läuft und mit Modell-Endpunkten spricht, die Sie eintragen. Grundlage dieser Rezension sind das Repository, die Dokumentation und der Beitrag des Entwicklers.",
    "metaDescription": "chatz Rezension: selbst gehosteter KI-Chat in einem Docker-Image, dessen Antworten Diagramme und Tabellen zeichnen. Setup mit Ollama, Fehler, Alternativen.",
    "twitterDescription": "chatz Rezension: ein Docker-Image, läuft mit Ollama oder Cloud-APIs, und Antworten können Diagramme und Tabellen zeichnen.",
    "audience": "Für alle, die einen eigenen KI-Chat hosten wollen und wissen müssen, was chatz braucht und was die Dokumentation ihnen überlässt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatz rezension",
    "targetKeywords": [
      "chatz rezension",
      "chatz selbst gehosteter ki chat",
      "chatz docker",
      "chatz ollama",
      "psyb0t chatz",
      "selbst gehosteter chat mit mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chatz ist ein selbst gehosteter KI-Chat, dessen Antworten laut Dokumentation Live-Diagramme, Tabellen und Statusfelder zeichnen können, alles aus einem Docker-Image.** Er steht unter MIT-Lizenz und führt Modelle nicht selbst aus: Sie verweisen auf einen OpenAI-kompatiblen Server wie Ollama, auf Anthropic oder auf Z.ai. **Vor einem Zugriff aus dem Internet gehört ein TLS-Reverse-Proxy mit Login-Begrenzung davor: Laut Sicherheitsseite gibt es kein Limit für Login-Versuche und chatz spricht nur HTTP.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was bietet chatz?",
        "answer": "Einen selbst gehosteten Chat in einem Docker-Image, in dem Modellantworten laut Dokumentation Live-Diagramme, Tabellen und Statusfelder zeichnen können. Vor Zugriff von außen braucht er einen Reverse-Proxy mit TLS, der auch Login-Versuche begrenzt: Laut Sicherheitsseite gibt es kein Login-Limit und chatz spricht nur unverschlüsseltes HTTP.",
        "bullets": [
          "Der dokumentierte Startbefehl öffnet den Port nur auf 127.0.0.1.",
          "Das Sitzungs-Cookie ist nicht als Secure markiert.",
          "Die Ports für Metriken und Profiling (9091, 6060) haben keine Anmeldung."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie chatz installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist chatz?",
        "anchor": "what-is-chatz"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "chatz einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Modelle mit chatz",
        "anchor": "local-models"
      },
      {
        "label": "Was chatz kann",
        "anchor": "key-features"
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
        "label": "Wettbewerber und Alternativen",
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
        "label": "Weiterführende Artikel",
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
            "text": "chatz ist ein Web-Chat in einem einzigen Container, der Unterhaltungen auf Ihrem Server speichert und jeden Prompt an den gewählten Modell-Endpunkt schickt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App, legen ein Admin-Konto an, tragen eine Modelladresse ein und chatten im Browser; ob Text Ihren Rechner verlässt, hängt von dieser Adresse ab."
          }
        ],
        "items": [
          "Letztes Update: Version 0.8.0 ist im Changelog auf den 16. November 2026 datiert, eine Warnung vor einem verwaisten Projekt ist daher nicht nötig.",
          "Preis und Lizenz: kostenlos, MIT, in den Quellen ist kein Bezahlplan genannt.",
          "Speicherung: SQLite oder Postgres auf Ihrem Server; Sicherungen erstellt chatz nicht selbst.",
          "Extras: MCP-Tools und Antworten, die Diagramme und Tabellen aus 26 fest vorgegebenen Komponenten darstellen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Quellenbasierte Rezension: keine Installation, kein Benchmark, kein Sicherheitsaudit durch PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie chatz installieren",
        "content": "**Vier Punkte aus der Dokumentation sollten Sie vor dem ersten Start kennen.**",
        "items": [
          "Modelladresse: In einem Container bedeutet localhost in der Regel den Container selbst, daher muss die dokumentierte Ollama-Adresse womöglich durch eine vom Container erreichbare ersetzt werden (unsere Einschätzung). Die Modellliste wird nur beim Start gelesen.",
          "MCP-Befehle: Laut [Sicherheitsseite](https://psyb0t.github.io/chatz/security/) läuft ein stdio-Server im Container und kann die Umgebung lesen, in der Ihre API-Schlüssel stehen.",
          "Gemeinsame Nutzung: Der MCP-Schalter je Chat ist eine Einstellung, keine Zugriffskontrolle; jeder Nutzer kann jeden aktivierten Server einschalten.",
          "Löschen: Laut der [Chats-Seite](https://psyb0t.github.io/chatz/chats/) wird ein gelöschter Chat ausgeblendet, die Datenzeilen bleiben aber in der Datenbank.",
          "Alternativen: [Open WebUI](/de/local-llms/open-webui-review) oder [LibreChat](/de/power-local-llm/librechat-review), wenn Sie eine größere, länger etablierte Oberfläche möchten."
        ],
        "note": "Aus der chatz-Dokumentation, gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-chatz",
        "title": "Was ist chatz?",
        "content": [
          "**chatz ist ein Programm mit eingebauter Webapp: Chat, API und Verwaltung kommen aus demselben Container.** Der Entwickler beschreibt es als Chat, in dem der Assistent echte Komponenten in die Antwort zeichnet, statt ein Diagrammbild einzufügen.",
          "Das erste unter /setup angelegte Konto ist der Administrator. Nur er legt weitere Konten an und fügt MCP-Server hinzu; jeder Chat ist nur für seinen Besitzer sichtbar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**chatz gibt es als Docker-Image psyb0t/chatz für linux/amd64 und linux/arm64.**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Variante": "Docker (SQLite)",
            "So bekommen Sie es": "[Erste Schritte](https://psyb0t.github.io/chatz/getting-started/): docker run mit Daten-Volume"
          },
          {
            "Variante": "Docker Compose (Postgres)",
            "So bekommen Sie es": "Repository klonen und docker compose up ausführen"
          },
          {
            "Variante": "Website",
            "So bekommen Sie es": "[chatz-Seite des Entwicklers](https://ciprian.51k.eu/chatz-generative-ui-ai-chat)"
          },
          {
            "Variante": "Quellcode",
            "So bekommen Sie es": "[github.com/psyb0t/chatz](https://github.com/psyb0t/chatz), MIT"
          },
          {
            "Variante": "Datenschutzerklärung",
            "So bekommen Sie es": "Keine eigene Seite gefunden"
          }
        ],
        "note": "Terminal und Docker sind erforderlich. Die Doku rät zu einem Tag mit Versionsnummer statt latest. Die App startet auch ohne eingerichtetes Modell."
      },
      "setup": {
        "id": "setup",
        "title": "chatz einrichten",
        "content": [
          "**Die Schritte folgen der [Einstiegsanleitung](https://psyb0t.github.io/chatz/getting-started/); der Befehl ist gekürzt, die Anleitung ergänzt Nur-Lese- und Ressourcenoptionen.**"
        ],
        "numberedItems": [
          "Docker installieren, dann `docker volume create chatz-data` ausführen.",
          "chatz mit einem Release-Tag wie v0.8.0 anstelle von `<tag>` starten: `docker run --name chatz --detach --publish 127.0.0.1:8080:8080 --env CHATZ_DB_DRIVER=sqlite --volume chatz-data:/data psyb0t/chatz:<tag> run`.",
          "http://localhost:8080/setup öffnen und das Admin-Konto anlegen. Das erste Konto ist der Admin.",
          "`.env.example` nach `.env` kopieren, `CHATZ_UPSTREAMS` auf Ihren Modellserver setzen, `--env-file .env` ergänzen und den Container neu erstellen.",
          "Vor MCP-Servern mit Zugangsdaten `CHATZ_SECRETS_KEY` setzen (`openssl rand -base64 32`)."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Plattform:** Docker-Image für linux/amd64 und linux/arm64.",
          "**Beispielgrenzen:** Der dokumentierte Befehl begrenzt den Container auf 512 MB Arbeitsspeicher und eine CPU.",
          "**Datenbank:** SQLite in einem Docker-Volume für einen Container oder Postgres.",
          "**Modelle:** chatz führt sie nicht aus; die Hardware für ein lokales Modell hängt von Ihrem Modellserver ab."
        ],
        "note": "Quelle: [Einstiegsanleitung](https://psyb0t.github.io/chatz/getting-started/)."
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle mit chatz",
        "content": [
          "**Ollama, vLLM und andere OpenAI-kompatible Server nutzen den Provider `openai`; ein Server ohne Schlüssel braucht keinen.** Eine Zeile in `.env` fügt Ollama hinzu: `CHATZ_UPSTREAMS=[{\"name\":\"ollama\",\"provider\":\"openai\",\"baseUrl\":\"http://<host>:11434/v1\"}]`. `<host>` durch eine Adresse ersetzen, die der Container erreicht.",
          "Modelllisten werden beim Start gelesen; nach Änderungen chatz neu starten. Bei langsamen lokalen Modellen rät die Fehlerseite, `CHATZ_UPSTREAM_FIRST_TOKEN_TIMEOUT` anzuheben (Standard 45 Sekunden)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was chatz kann",
        "content": [
          "**Alle Angaben stammen aus der Dokumentation.**"
        ],
        "items": [
          "**Anbieter.** OpenAI, kompatible Server wie Ollama oder vLLM, Anthropic und der Z.ai Coding Plan stehen in einer Modellauswahl.",
          "**Einstellungen je Chat.** System-Prompt, Denkaufwand, Temperatur und weitere Sampling-Regler, sichtbar nur, wenn das Modell sie annimmt.",
          "**Verlaufsbudget.** Der Prompt ist standardmäßig auf 100.000 Token begrenzt; die ältesten Beiträge fallen zuerst weg.",
          "**Abgebrochene Antworten.** Ihre Nachricht wird vor dem Streaming gespeichert; eine abgeschnittene Antwort wird markiert und nicht erneut ans Modell gesendet.",
          "**Demo-Modus.** Er liefert auf sieben exakte Eingaben feste Antworten, ohne ein Modell aufzurufen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Diagramme ohne Modell ausprobieren:** mit `CHATZ_SHOWCASE_MODE=true` starten und genau senden: „Show me what's happening across the production platform right now.“",
          "**Eine Einstellung je Aufgabe:** jedem Chat eigenes Modell, System-Prompt und Temperatur geben.",
          "**Tools anbinden:** Ein Admin importiert auf der MCP-Seite eine `.mcp.json` im Claude-Format.",
          "**Prompt-Größe prüfen:** Der Ring neben der Modellauswahl zeigt, wie viel des Verlaufsbudgets der nächste Zug nutzt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**`run` weglassen.** Der Container gibt den Hilfetext aus und beendet sich.",
          "**Leere Modellauswahl.** `CHATZ_UPSTREAMS`, Basis-URL und Schlüssel prüfen, dann neu starten.",
          "**Eingebundener Datenordner mit falschem Besitzer.** Die App läuft als Benutzer 1000; ein benanntes Volume nutzen oder `chown 1000:1000`.",
          "**Pufferung im Reverse-Proxy.** Antworten kommen dann auf einen Schlag; Pufferung für `/api/v1/chats` abschalten.",
          "**`CHATZ_SECRETS_KEY` ändern.** Gespeicherte MCP-Zugangsdaten sind dann nicht mehr lesbar."
        ],
        "note": "Quelle: [Fehlerbehebung](https://psyb0t.github.io/chatz/troubleshooting/)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Open WebUI](/de/local-llms/open-webui-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Preis / Lizenz": "Kostenlos / quelloffen verfügbar mit Markenklausel",
            "Hauptunterschied": "Größere Oberfläche mit eingebautem Dokumenten-Chat"
          },
          {
            "App": "[LibreChat](/de/power-local-llm/librechat-review)",
            "Plattformen": "Web (selbst gehostet)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Chat mit mehreren Anbietern und Teamfunktionen"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen beim jeweiligen Projekt."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert chatz ganz ohne Cloud-Dienst?",
            "a": "Es lässt sich nur mit einem lokalen OpenAI-kompatiblen Server wie Ollama einrichten. Ob eine Installation offline bleibt, hängt von den eingetragenen Endpunkten und MCP-Servern ab."
          },
          {
            "q": "Kann ich auf einem Einzelplatz den Login überspringen?",
            "a": "Ja, eine passwortlose Einstellung meldet den einzigen Nutzer automatisch an. Laut Doku nur dort verwenden, wo das Netzwerk den Zugriff schon beschränkt."
          },
          {
            "q": "Werden gespeicherte MCP-Zugangsdaten verschlüsselt?",
            "a": "Ja, mit AES-256-GCM, sobald Sie einen Schlüssel setzen; ohne Schlüssel speichert chatz sie nicht. Geht der Schlüssel verloren, sind sie unlesbar."
          },
          {
            "q": "Was steht in den Logs?",
            "a": "Laut Sicherheitsseite schreibt die Datei chatz.log immer auf Debug-Stufe und gehört nicht in gemeinsam genutzte Log-Systeme, weil Debug-Logs ganze Prompts enthalten können."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "chatz passt zu Menschen, die mit Docker vertraut sind und einen kleinen selbst gehosteten Chat für sich oder eine vertraute Gruppe wollen, mit MCP-Tools und Diagrammen in Antworten. Die Dokumentation benennt ihre Grenzen deutlich: vor Zugriff von außen TLS und eine Login-Begrenzung ergänzen, nur vertrauenswürdige MCP-Befehle eintragen und selbst sichern. Es ist ein junges Projekt mit einem Maintainer; wer Single Sign-on oder eine lange Vorgeschichte braucht, sollte die Alternativen ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[chatz: GitHub](https://github.com/psyb0t/chatz) — README, Lizenz und Funktionen, gelesen am 25. Dezember 2026",
          "[chatz: Sicherheitshinweise](https://psyb0t.github.io/chatz/security/)",
          "[CHANGELOG](https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md) — Version 0.8.0, 16. November 2026",
          "[Ciprian Mandache: chatz](https://ciprian.51k.eu/chatz-generative-ui-ai-chat) — Beschreibung des Entwicklers",
          "[Docs](https://psyb0t.github.io/chatz/)",
          "[Einstiegsanleitung](https://psyb0t.github.io/chatz/getting-started/), [Modelle](https://psyb0t.github.io/chatz/models/), [Fehlerbehebung](https://psyb0t.github.io/chatz/troubleshooting/) und [Generative UI](https://psyb0t.github.io/chatz/generative-ui/) — gelesen am 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Open WebUI](/de/local-llms/open-webui-review) — eine größere selbst gehostete Chat-Oberfläche.",
          "[LibreChat](/de/power-local-llm/librechat-review) — Chat mit mehreren Anbietern für Teams.",
          "[DEEIX Chat](/de/power-local-llm/deeix-chat-review) — eine weitere selbst gehostete Chat-Option.",
          "[Local LLM Software Directory](/de/directory) — der Katalog lokaler KI-Tools."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "chatz : avis sur ce chat IA à graphiques en direct",
    "seoTitle": "chatz : avis sur ce chat IA à graphiques en direct",
    "intro": "chatz est une application web de chat IA auto-hébergée de Ciprian Mandache, livrée en une seule [image Docker](https://github.com/psyb0t/chatz) et reliée aux points d’accès de modèles que vous configurez. Cet avis repose sur le dépôt, la documentation et le billet du développeur.",
    "metaDescription": "chatz, avis : chat IA auto-hébergé en une image Docker, dont les réponses dessinent graphiques et tableaux. Installation Ollama, erreurs, alternatives.",
    "twitterDescription": "chatz, avis : une image Docker, compatible Ollama ou API cloud, et des réponses capables de dessiner graphiques et tableaux.",
    "audience": "Pour qui veut héberger son propre chat IA et savoir ce qu’exige chatz et ce que sa documentation laisse à sa charge.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatz avis",
    "targetKeywords": [
      "chatz avis",
      "chatz chat ia auto-hébergé",
      "chatz docker",
      "chatz ollama",
      "psyb0t chatz",
      "chat auto-hébergé avec mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chatz est un chat IA auto-hébergé dont les réponses peuvent dessiner graphiques, tableaux et panneaux d’état en direct, selon sa documentation, le tout dans une seule image Docker.** Sous licence MIT, il ne fait pas tourner de modèle : vous le dirigez vers un serveur compatible OpenAI comme Ollama, vers Anthropic ou vers Z.ai. **Avant de l’ouvrir sur Internet, placez devant lui un proxy inverse TLS qui limite les connexions : la page sécurité indique qu’il n’y a aucune limite d’essais et qu’il sert du HTTP simple.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Qu’apporte chatz ?",
        "answer": "Un chat auto-hébergé en une image Docker où, selon la documentation, les réponses du modèle peuvent dessiner graphiques, tableaux et panneaux d’état en direct. Avant tout accès externe, il faut un proxy inverse avec TLS qui limite aussi les essais : la page sécurité indique qu’aucune limite de connexion n’existe et que chatz sert du HTTP simple.",
        "bullets": [
          "La commande documentée ne publie le port que sur 127.0.0.1.",
          "Le cookie de session n’est pas marqué Secure.",
          "Les ports de métriques et de profilage (9091, 6060) n’ont aucune authentification."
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
        "label": "Avant d’installer chatz",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que chatz ?",
        "anchor": "what-is-chatz"
      },
      {
        "label": "Obtenir chatz",
        "anchor": "get-it"
      },
      {
        "label": "Installer et configurer chatz",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux avec chatz",
        "anchor": "local-models"
      },
      {
        "label": "Ce que fait chatz",
        "anchor": "key-features"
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
            "text": "chatz est un chat web en un seul conteneur qui conserve les conversations sur votre serveur et envoie chaque prompt au point d’accès choisi."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l’application, créez un compte administrateur, ajoutez une adresse de modèle et discutez dans le navigateur ; la sortie de vos textes dépend de cette adresse."
          }
        ],
        "items": [
          "Dernière mise à jour : la version 0.8.0 est datée du 16 novembre 2026 dans le journal des modifications, aucune alerte d’abandon n’est donc nécessaire.",
          "Prix et licence : gratuit, MIT, aucune offre payante dans les sources.",
          "Stockage : SQLite ou Postgres sur votre hôte ; chatz ne fait pas de sauvegardes.",
          "En plus : outils MCP et réponses affichant graphiques et tableaux à partir de 26 composants fixes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Avis fondé sur les sources : ni installation, ni benchmark, ni audit de sécurité par PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer chatz",
        "content": "**Quatre points de la documentation comptent avant le premier lancement.**",
        "items": [
          "Adresse du modèle : dans un conteneur, localhost désigne en général le conteneur lui-même ; l’adresse Ollama documentée devra peut-être être remplacée par une adresse joignable (notre lecture). La liste des modèles n’est lue qu’au démarrage.",
          "Commandes MCP : selon la [page sécurité](https://psyb0t.github.io/chatz/security/), un serveur stdio tourne dans le conteneur et peut lire l’environnement, qui contient vos clés d’API.",
          "Usage partagé : l’interrupteur MCP par conversation est une préférence, pas un contrôle d’accès ; chaque utilisateur peut activer tout serveur disponible.",
          "Suppression : d’après la [page des conversations](https://psyb0t.github.io/chatz/chats/), une conversation supprimée est masquée mais ses lignes restent dans la base.",
          "Alternatives : [Open WebUI](/fr/local-llms/open-webui-review) ou [LibreChat](/fr/power-local-llm/librechat-review) si vous voulez une interface plus vaste et plus ancienne."
        ],
        "note": "D’après la documentation de chatz, lue le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-chatz",
        "title": "Qu’est-ce que chatz ?",
        "content": [
          "**chatz est un seul programme avec l’application web intégrée : chat, API et administration sortent du même conteneur.** Le développeur le décrit comme un chat où l’assistant dessine de vrais composants dans la réponse au lieu de coller une image de graphique.",
          "Le premier compte créé sur /setup est l’administrateur. Lui seul crée d’autres comptes et ajoute des serveurs MCP ; chaque conversation n’est visible que par son propriétaire."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir chatz",
        "content": [
          "**chatz est fourni sous la forme de l’image Docker psyb0t/chatz pour linux/amd64 et linux/arm64.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Docker (SQLite)",
            "Comment l’obtenir": "[Prise en main](https://psyb0t.github.io/chatz/getting-started/) : docker run avec un volume de données"
          },
          {
            "Option": "Docker Compose (Postgres)",
            "Comment l’obtenir": "Cloner le dépôt puis lancer docker compose up"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[Page chatz du développeur](https://ciprian.51k.eu/chatz-generative-ui-ai-chat)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/psyb0t/chatz](https://github.com/psyb0t/chatz), MIT"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Aucune page dédiée trouvée"
          }
        ],
        "note": "Un terminal et Docker sont nécessaires. La documentation conseille une étiquette de version plutôt que latest. L’application démarre sans modèle configuré."
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer chatz",
        "content": [
          "**Ces étapes suivent le [guide de démarrage](https://psyb0t.github.io/chatz/getting-started/) ; la commande est raccourcie, le guide ajoute des options de lecture seule et de limites.**"
        ],
        "numberedItems": [
          "Installez Docker, puis lancez `docker volume create chatz-data`.",
          "Démarrez chatz avec un tag de version comme v0.8.0 à la place de `<tag>` : `docker run --name chatz --detach --publish 127.0.0.1:8080:8080 --env CHATZ_DB_DRIVER=sqlite --volume chatz-data:/data psyb0t/chatz:<tag> run`.",
          "Ouvrez http://localhost:8080/setup et créez le compte administrateur. Le premier compte est l’administrateur.",
          "Copiez `.env.example` vers `.env`, définissez `CHATZ_UPSTREAMS` vers votre serveur de modèle, ajoutez `--env-file .env` et recréez le conteneur.",
          "Avant d’ajouter des serveurs MCP avec identifiants, définissez `CHATZ_SECRETS_KEY` (`openssl rand -base64 32`)."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "items": [
          "**Plateforme :** image Docker pour linux/amd64 et linux/arm64.",
          "**Limites de l’exemple :** la commande documentée plafonne le conteneur à 512 Mo de mémoire et un CPU.",
          "**Base de données :** SQLite dans un volume Docker pour un conteneur, ou Postgres.",
          "**Modèles :** chatz ne les exécute pas ; le matériel d’un modèle local dépend de votre serveur de modèle."
        ],
        "note": "Source : [guide de démarrage](https://psyb0t.github.io/chatz/getting-started/)."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux avec chatz",
        "content": [
          "**Ollama, vLLM et les autres serveurs compatibles OpenAI utilisent le fournisseur `openai`, et un serveur sans clé n’en demande pas.** Une ligne dans `.env` ajoute Ollama : `CHATZ_UPSTREAMS=[{\"name\":\"ollama\",\"provider\":\"openai\",\"baseUrl\":\"http://<host>:11434/v1\"}]`. Remplacez `<host>` par une adresse que le conteneur peut joindre.",
          "Les listes de modèles sont lues au démarrage : redémarrez chatz après un changement. Pour des modèles locaux lents, la page de dépannage conseille d’augmenter `CHATZ_UPSTREAM_FIRST_TOKEN_TIMEOUT` (45 secondes par défaut)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait chatz",
        "content": [
          "**Tout ce qui suit vient de la documentation.**"
        ],
        "items": [
          "**Fournisseurs.** OpenAI, serveurs compatibles comme Ollama ou vLLM, Anthropic et le Z.ai Coding Plan partagent un même sélecteur de modèles.",
          "**Réglages par conversation.** Prompt système, effort de raisonnement, température et autres paramètres, affichés si le modèle les accepte.",
          "**Budget d’historique.** Le prompt est plafonné à 100 000 tokens par défaut ; les tours les plus anciens sont retirés d’abord.",
          "**Réponses interrompues.** Votre message est enregistré avant le flux ; une réponse coupée est signalée et n’est pas renvoyée au modèle.",
          "**Mode démo.** Il répond à sept prompts exacts avec des réponses fixes, sans appeler de modèle."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Voir les graphiques sans modèle :** démarrez avec `CHATZ_SHOWCASE_MODE=true` et envoyez exactement : « Show me what's happening across the production platform right now. »",
          "**Un réglage par tâche :** donnez à chaque chat son modèle, son prompt système et sa température.",
          "**Brancher des outils :** un administrateur importe un fichier `.mcp.json` au format Claude sur la page MCP.",
          "**Surveiller la taille du prompt :** l’anneau près du sélecteur de modèle montre la part du budget d’historique utilisée au prochain tour."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Oublier `run`.** Le conteneur affiche l’aide et s’arrête.",
          "**Liste de modèles vide.** Vérifiez `CHATZ_UPSTREAMS`, l’URL de base et la clé, puis redémarrez.",
          "**Dossier de données monté avec le mauvais propriétaire.** L’appli tourne sous l’utilisateur 1000 ; prenez un volume nommé ou faites `chown 1000:1000`.",
          "**Mise en tampon par le proxy inverse.** Les réponses arrivent d’un bloc ; désactivez le tampon pour `/api/v1/chats`.",
          "**Changer `CHATZ_SECRETS_KEY`.** Les identifiants MCP enregistrés deviennent illisibles."
        ],
        "note": "Source : [page de dépannage](https://psyb0t.github.io/chatz/troubleshooting/)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[Open WebUI](/fr/local-llms/open-webui-review)",
            "Plateformes": "Mac, Windows, Linux, web",
            "Prix / licence": "Gratuit / code disponible avec clause de marque",
            "Différence clé": "Interface plus vaste avec chat documentaire intégré"
          },
          {
            "Application": "[LibreChat](/fr/power-local-llm/librechat-review)",
            "Plateformes": "Web (auto-hébergé)",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Chat multi-fournisseurs avec fonctions d’équipe"
          }
        ],
        "note": "Vérifiez les conditions actuelles auprès de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "chatz fonctionne-t-il sans aucun service cloud ?",
            "a": "Il peut être configuré avec un seul serveur local compatible OpenAI comme Ollama. Le fonctionnement hors ligne dépend des points d’accès et serveurs MCP ajoutés."
          },
          {
            "q": "Peut-on se passer de mot de passe sur un poste mono-utilisateur ?",
            "a": "Oui, un réglage sans mot de passe connecte automatiquement l’unique utilisateur. La documentation le réserve aux réseaux qui limitent déjà l’accès."
          },
          {
            "q": "Les identifiants MCP stockés sont-ils chiffrés ?",
            "a": "Oui, en AES-256-GCM dès qu’une clé de secrets est définie ; sans clé, chatz refuse de les enregistrer. Clé perdue, données illisibles."
          },
          {
            "q": "Que contiennent les journaux ?",
            "a": "Selon la page sécurité, chatz.log enregistre toujours au niveau debug et ne doit pas rejoindre des journaux partagés, le mode debug pouvant inclure des prompts complets."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "chatz convient à qui maîtrise Docker et veut un petit chat auto-hébergé pour soi ou un groupe de confiance, avec des outils MCP et des graphiques dans les réponses. La documentation expose franchement ses limites : ajoutez TLS et une limitation des connexions avant tout accès externe, n’ajoutez que des commandes MCP de confiance et organisez vos sauvegardes. C’est un projet jeune porté par un seul mainteneur ; pour l’authentification unique ou un long historique, voyez les alternatives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[chatz: GitHub](https://github.com/psyb0t/chatz) — README, licence et fonctions, lus le 25 décembre 2026",
          "[chatz: notes de sécurité](https://psyb0t.github.io/chatz/security/)",
          "[CHANGELOG](https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md) — version 0.8.0, 16 novembre 2026",
          "[Ciprian Mandache: chatz](https://ciprian.51k.eu/chatz-generative-ui-ai-chat) — description du développeur",
          "[Docs](https://psyb0t.github.io/chatz/)",
          "[Guide de démarrage](https://psyb0t.github.io/chatz/getting-started/), [modèles](https://psyb0t.github.io/chatz/models/), [dépannage](https://psyb0t.github.io/chatz/troubleshooting/) et [interface générative](https://psyb0t.github.io/chatz/generative-ui/) — lus le 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Open WebUI](/fr/local-llms/open-webui-review) — une interface de chat auto-hébergée plus étendue.",
          "[LibreChat](/fr/power-local-llm/librechat-review) — un chat multi-fournisseurs pour les équipes.",
          "[DEEIX Chat](/fr/power-local-llm/deeix-chat-review) — une autre option de chat auto-hébergé.",
          "[Local LLM Software Directory](/fr/directory) — le catalogue des outils d’IA locale."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "chatz reseña: chat de IA propio con gráficos en vivo",
    "seoTitle": "chatz reseña: chat de IA propio con gráficos en vivo",
    "intro": "chatz es una aplicación web de chat de IA autoalojada de Ciprian Mandache que funciona como una sola [imagen de Docker](https://github.com/psyb0t/chatz) y se conecta a los servidores de modelos que configures. Esta reseña se basa en el repositorio, la documentación y la entrada del desarrollador.",
    "metaDescription": "chatz, reseña: chat de IA autoalojado en una imagen Docker cuyas respuestas dibujan gráficos y tablas. Instalación con Ollama, errores y alternativas.",
    "twitterDescription": "chatz, reseña: una imagen Docker, funciona con Ollama o API en la nube, y las respuestas pueden dibujar gráficos y tablas.",
    "audience": "Para quien quiere alojar su propio chat de IA y necesita saber qué exige chatz y qué deja en sus manos la documentación.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatz reseña",
    "targetKeywords": [
      "chatz reseña",
      "chatz chat ia autoalojado",
      "chatz docker",
      "chatz ollama",
      "psyb0t chatz",
      "chat autoalojado con mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chatz es un chat de IA autoalojado cuyas respuestas pueden dibujar gráficos, tablas y paneles de estado en vivo, según su documentación, todo desde una sola imagen de Docker.** Tiene licencia MIT y no ejecuta modelos por sí mismo: apuntas a un servidor compatible con OpenAI como Ollama, a Anthropic o a Z.ai. **Antes de abrirlo a Internet, pon delante un proxy inverso con TLS que limite los accesos: su página de seguridad indica que no hay límite de intentos y que sirve HTTP simple.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué ofrece chatz?",
        "answer": "Un chat autoalojado en una imagen de Docker en el que, según la documentación, las respuestas del modelo pueden dibujar gráficos, tablas y paneles de estado en vivo. Antes de dar acceso externo necesita un proxy inverso con TLS que además limite los intentos: su página de seguridad indica que no hay límite de inicio de sesión y que sirve HTTP simple.",
        "bullets": [
          "El comando documentado publica el puerto solo en 127.0.0.1.",
          "La cookie de sesión no está marcada como Secure.",
          "Los puertos de métricas y perfilado (9091, 6060) no tienen autenticación."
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
        "label": "Antes de instalar chatz",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es chatz?",
        "anchor": "what-is-chatz"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar chatz",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales con chatz",
        "anchor": "local-models"
      },
      {
        "label": "Qué hace chatz",
        "anchor": "key-features"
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
            "text": "chatz es un chat web en un solo contenedor que guarda tus conversaciones en tu servidor y envía cada prompt al servidor de modelos que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la aplicación, creas una cuenta de administrador, añades la dirección de un modelo y chateas en el navegador; que el texto salga de tu equipo depende de esa dirección."
          }
        ],
        "items": [
          "Última actualización: la versión 0.8.0 figura con fecha 16 de noviembre de 2026 en el registro de cambios, así que no procede aviso de proyecto abandonado.",
          "Precio y licencia: gratis, MIT, sin plan de pago en las fuentes.",
          "Almacenamiento: SQLite o Postgres en tu equipo; chatz no hace copias de seguridad.",
          "Extras: herramientas MCP y respuestas con gráficos y tablas a partir de 26 componentes fijos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Reseña basada en fuentes: sin instalación, pruebas de rendimiento ni auditoría de seguridad de PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar chatz",
        "content": "**Cuatro puntos de la documentación importan antes del primer arranque.**",
        "items": [
          "Dirección del modelo: dentro de un contenedor, localhost suele ser el propio contenedor, así que quizá debas cambiar la dirección de Ollama documentada por una que el contenedor alcance (nuestra lectura). La lista de modelos solo se lee al arrancar.",
          "Comandos MCP: según la [página de seguridad](https://psyb0t.github.io/chatz/security/), un servidor stdio se ejecuta dentro del contenedor y puede leer el entorno, donde están tus claves de API.",
          "Uso compartido: el interruptor MCP de cada chat es una preferencia, no un control de acceso; cualquier usuario puede activar cualquier servidor habilitado.",
          "Borrado: la [página de chats](https://psyb0t.github.io/chatz/chats/) dice que un chat borrado se oculta, pero las filas siguen en la base de datos.",
          "Alternativas: [Open WebUI](/es/local-llms/open-webui-review) o [LibreChat](/es/power-local-llm/librechat-review) si quieres una interfaz más amplia y con más trayectoria."
        ],
        "note": "De la documentación de chatz, leída el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-chatz",
        "title": "¿Qué es chatz?",
        "content": [
          "**chatz es un único programa con la aplicación web incluida: chat, API y administración salen del mismo contenedor.** El desarrollador lo describe como un chat donde el asistente dibuja componentes reales en la respuesta en vez de pegar la imagen de un gráfico.",
          "La primera cuenta creada en /setup es la de administrador. Solo él crea más cuentas y añade servidores MCP; cada chat lo ve únicamente su propietario."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**chatz se distribuye como la imagen de Docker psyb0t/chatz para linux/amd64 y linux/arm64.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Docker (SQLite)",
            "Cómo conseguirlo": "[Primeros pasos](https://psyb0t.github.io/chatz/getting-started/): docker run con un volumen de datos"
          },
          {
            "Opción": "Docker Compose (Postgres)",
            "Cómo conseguirlo": "Clona el repositorio y ejecuta docker compose up"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[Página de chatz del desarrollador](https://ciprian.51k.eu/chatz-generative-ui-ai-chat)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/psyb0t/chatz](https://github.com/psyb0t/chatz), MIT"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "No se encontró una página propia"
          }
        ],
        "note": "Necesitas terminal y Docker. La documentación aconseja usar una etiqueta con número de versión en lugar de latest. La aplicación arranca sin modelos configurados."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar chatz",
        "content": [
          "**Estos pasos siguen la [guía de inicio](https://psyb0t.github.io/chatz/getting-started/); el comando está abreviado y la guía añade opciones de solo lectura y límites.**"
        ],
        "numberedItems": [
          "Instala Docker y ejecuta `docker volume create chatz-data`.",
          "Arranca chatz con una etiqueta de versión como v0.8.0 en lugar de `<tag>`: `docker run --name chatz --detach --publish 127.0.0.1:8080:8080 --env CHATZ_DB_DRIVER=sqlite --volume chatz-data:/data psyb0t/chatz:<tag> run`.",
          "Abre http://localhost:8080/setup y crea la cuenta de administrador. La primera cuenta es la del administrador.",
          "Copia `.env.example` a `.env`, define `CHATZ_UPSTREAMS` con tu servidor de modelos, añade `--env-file .env` y vuelve a crear el contenedor.",
          "Antes de añadir servidores MCP con credenciales, define `CHATZ_SECRETS_KEY` (`openssl rand -base64 32`)."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Plataforma:** imagen Docker para linux/amd64 y linux/arm64.",
          "**Límites del ejemplo:** el comando documentado limita el contenedor a 512 MB de memoria y una CPU.",
          "**Base de datos:** SQLite en un volumen Docker para un contenedor, o Postgres.",
          "**Modelos:** chatz no los ejecuta; el hardware de un modelo local depende de tu servidor de modelos."
        ],
        "note": "Fuente: [guía de inicio](https://psyb0t.github.io/chatz/getting-started/)."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales con chatz",
        "content": [
          "**Ollama, vLLM y otros servidores compatibles con OpenAI usan el proveedor `openai`, y un servidor sin clave no la necesita.** Una línea en `.env` añade Ollama: `CHATZ_UPSTREAMS=[{\"name\":\"ollama\",\"provider\":\"openai\",\"baseUrl\":\"http://<host>:11434/v1\"}]`. Sustituye `<host>` por una dirección que el contenedor pueda alcanzar.",
          "Las listas de modelos se leen al arrancar: reinicia chatz tras cambiarlas. Con modelos locales lentos, la página de errores aconseja subir `CHATZ_UPSTREAM_FIRST_TOKEN_TIMEOUT` (45 segundos por defecto)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace chatz",
        "content": [
          "**Todo lo siguiente procede de la documentación.**"
        ],
        "items": [
          "**Proveedores.** OpenAI, servidores compatibles como Ollama o vLLM, Anthropic y Z.ai Coding Plan conviven en un mismo selector de modelos.",
          "**Ajustes por chat.** Prompt de sistema, esfuerzo de razonamiento, temperatura y otros controles, visibles si el modelo los admite.",
          "**Presupuesto de historial.** El prompt se limita a 100.000 tokens por defecto; los turnos más antiguos se descartan primero.",
          "**Respuestas interrumpidas.** Tu mensaje se guarda antes de la transmisión; una respuesta cortada se marca y no vuelve al modelo.",
          "**Modo demo.** Responde a siete prompts exactos con textos fijos, sin llamar a un modelo."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Ver los gráficos sin modelo:** arranca con `CHATZ_SHOWCASE_MODE=true` y envía exactamente: «Show me what's happening across the production platform right now.»",
          "**Un ajuste por tarea:** da a cada chat su modelo, prompt de sistema y temperatura.",
          "**Conectar herramientas:** un administrador importa un `.mcp.json` al estilo de Claude en la página MCP.",
          "**Controlar el tamaño del prompt:** el anillo junto al selector de modelo muestra cuánto del presupuesto de historial usará el siguiente turno."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Olvidar `run`.** El contenedor muestra la ayuda y termina.",
          "**Selector de modelos vacío.** Revisa `CHATZ_UPSTREAMS`, la URL base y la clave, y reinicia.",
          "**Carpeta de datos montada con otro propietario.** La app corre como usuario 1000; usa un volumen con nombre o `chown 1000:1000`.",
          "**Búfer en el proxy inverso.** Las respuestas llegan de golpe; desactívalo para `/api/v1/chats`.",
          "**Cambiar `CHATZ_SECRETS_KEY`.** Las credenciales MCP guardadas dejan de poder leerse."
        ],
        "note": "Fuente: [página de solución de problemas](https://psyb0t.github.io/chatz/troubleshooting/)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Aplicación": "[Open WebUI](/es/local-llms/open-webui-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Precio / licencia": "Gratis / código disponible con cláusula de marca",
            "Diferencia clave": "Interfaz más amplia con chat de documentos"
          },
          {
            "Aplicación": "[LibreChat](/es/power-local-llm/librechat-review)",
            "Plataformas": "Web (autoalojado)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Chat con varios proveedores y funciones de equipo"
          }
        ],
        "note": "Comprueba las condiciones actuales en cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona chatz sin ningún servicio en la nube?",
            "a": "Puede configurarse solo con un servidor local compatible con OpenAI, como Ollama. Que quede sin conexión depende de los servidores de modelos y MCP que añadas."
          },
          {
            "q": "¿Puedo saltarme el inicio de sesión en un equipo de un solo usuario?",
            "a": "Sí, un ajuste sin contraseña identifica automáticamente al único usuario. La documentación lo reserva a redes que ya restringen el acceso."
          },
          {
            "q": "¿Se cifran las credenciales MCP guardadas?",
            "a": "Sí, con AES-256-GCM cuando defines una clave de secretos; sin ella chatz se niega a guardarlas. Si pierdes la clave, quedan ilegibles."
          },
          {
            "q": "¿Qué contienen los registros?",
            "a": "Según la página de seguridad, chatz.log registra siempre en nivel debug y no debe ir a sistemas de registro compartidos, porque debug puede incluir prompts completos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "chatz encaja con quien domina Docker y quiere un chat autoalojado pequeño para sí o para un grupo de confianza, con herramientas MCP y gráficos en las respuestas. La documentación explica con franqueza sus límites: añade TLS y limitación de accesos antes de abrirlo fuera, agrega solo comandos MCP de confianza y organiza tus copias. Es un proyecto joven con un solo mantenedor; si necesitas inicio de sesión único o trayectoria, mira las alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[chatz: GitHub](https://github.com/psyb0t/chatz) — README, licencia y funciones, leídos el 25 de diciembre de 2026",
          "[chatz: notas de seguridad](https://psyb0t.github.io/chatz/security/)",
          "[CHANGELOG](https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md) — versión 0.8.0, 16 de noviembre de 2026",
          "[Ciprian Mandache: chatz](https://ciprian.51k.eu/chatz-generative-ui-ai-chat) — descripción del desarrollador",
          "[Docs](https://psyb0t.github.io/chatz/)",
          "[Guía de inicio](https://psyb0t.github.io/chatz/getting-started/), [modelos](https://psyb0t.github.io/chatz/models/), [solución de problemas](https://psyb0t.github.io/chatz/troubleshooting/) e [interfaz generativa](https://psyb0t.github.io/chatz/generative-ui/) — leídos el 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Open WebUI](/es/local-llms/open-webui-review) — una interfaz de chat autoalojada más amplia.",
          "[LibreChat](/es/power-local-llm/librechat-review) — chat con varios proveedores para equipos.",
          "[DEEIX Chat](/es/power-local-llm/deeix-chat-review) — otra opción de chat autoalojado.",
          "[Local LLM Software Directory](/es/directory) — el catálogo de herramientas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "chatz: análise do chat de IA com gráficos ao vivo",
    "seoTitle": "chatz: análise do chat de IA com gráficos ao vivo",
    "intro": "O chatz é um app web de chat com IA auto-hospedado, de Ciprian Mandache, que roda como uma única [imagem Docker](https://github.com/psyb0t/chatz) e se conecta aos endpoints de modelos que você configurar. Esta análise se baseia no repositório, na documentação e no texto do desenvolvedor.",
    "metaDescription": "chatz, análise: chat de IA auto-hospedado em uma imagem Docker cujas respostas desenham gráficos e tabelas. Instalação com Ollama, erros e alternativas.",
    "twitterDescription": "chatz, análise: uma imagem Docker, funciona com Ollama ou APIs na nuvem, e as respostas podem desenhar gráficos e tabelas.",
    "audience": "Para quem quer hospedar o próprio chat com IA e precisa saber o que o chatz exige e o que a documentação deixa por sua conta.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatz análise",
    "targetKeywords": [
      "chatz análise",
      "chatz chat ia auto-hospedado",
      "chatz docker",
      "chatz ollama",
      "psyb0t chatz",
      "chat auto-hospedado com mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O chatz é um chat de IA auto-hospedado cujas respostas podem desenhar gráficos, tabelas e painéis de status ao vivo, segundo a documentação, tudo em uma única imagem Docker.** Ele tem licença MIT e não roda modelos sozinho: você aponta para um servidor compatível com OpenAI, como o Ollama, para a Anthropic ou para a Z.ai. **Antes de abri-lo na internet, coloque na frente um proxy reverso com TLS que limite os logins: a página de segurança diz que não há limite de tentativas e que ele serve HTTP simples.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o chatz oferece?",
        "answer": "Um chat auto-hospedado em uma imagem Docker em que, segundo a documentação, as respostas do modelo podem desenhar gráficos, tabelas e painéis de status ao vivo. Antes de liberar acesso externo, ele precisa de um proxy reverso com TLS que também limite as tentativas: a página de segurança diz que não há limite de login e que o chatz serve HTTP simples.",
        "bullets": [
          "O comando documentado publica a porta apenas em 127.0.0.1.",
          "O cookie de sessão não é marcado como Secure.",
          "As portas de métricas e profiling (9091, 6060) não têm autenticação."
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
        "label": "Antes de instalar o chatz",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o chatz?",
        "anchor": "what-is-chatz"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o chatz",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais com o chatz",
        "anchor": "local-models"
      },
      {
        "label": "O que o chatz faz",
        "anchor": "key-features"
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
            "text": "O chatz é um chat web em um único contêiner que guarda as conversas no seu servidor e envia cada prompt ao endpoint escolhido."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o app, cria a conta de administrador, adiciona o endereço de um modelo e conversa pelo navegador; se o texto sai da sua máquina depende desse endereço."
          }
        ],
        "items": [
          "Última atualização: a versão 0.8.0 está datada de 16 de novembro de 2026 no changelog, então não cabe aviso de projeto abandonado.",
          "Preço e licença: gratuito, MIT, sem plano pago nas fontes.",
          "Armazenamento: SQLite ou Postgres no seu servidor; o chatz não faz backups.",
          "Extras: ferramentas MCP e respostas com gráficos e tabelas montados a partir de 26 componentes fixos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Análise baseada em fontes: sem instalação, benchmark ou auditoria de segurança pela PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o chatz",
        "content": "**Quatro pontos da documentação importam antes da primeira execução.**",
        "items": [
          "Endereço do modelo: dentro de um contêiner, localhost costuma ser o próprio contêiner; talvez seja preciso trocar o endereço do Ollama documentado por um que o contêiner alcance (nossa leitura). A lista de modelos só é lida na inicialização.",
          "Comandos MCP: segundo a [página de segurança](https://psyb0t.github.io/chatz/security/), um servidor stdio roda dentro do contêiner e pode ler o ambiente, onde ficam suas chaves de API.",
          "Uso compartilhado: a chave MCP de cada chat é uma preferência, não controle de acesso; qualquer usuário pode ligar qualquer servidor habilitado.",
          "Exclusão: a [página de chats](https://psyb0t.github.io/chatz/chats/) diz que um chat apagado fica oculto, mas as linhas continuam no banco.",
          "Alternativas: [Open WebUI](/pt/local-llms/open-webui-review) ou [LibreChat](/pt/power-local-llm/librechat-review) se você quer uma interface maior e mais consolidada."
        ],
        "note": "Da documentação do chatz, lida em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-chatz",
        "title": "O que é o chatz?",
        "content": [
          "**O chatz é um único programa com o app web embutido: chat, API e administração saem do mesmo contêiner.** O desenvolvedor o descreve como um chat em que o assistente desenha componentes de verdade na resposta, em vez de colar a imagem de um gráfico.",
          "A primeira conta criada em /setup é a de administrador. Só ele cria outras contas e adiciona servidores MCP; cada chat é visível apenas para o dono."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O chatz é distribuído como a imagem Docker psyb0t/chatz para linux/amd64 e linux/arm64.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Docker (SQLite)",
            "Como obter": "[Primeiros passos](https://psyb0t.github.io/chatz/getting-started/): docker run com um volume de dados"
          },
          {
            "Opção": "Docker Compose (Postgres)",
            "Como obter": "Clone o repositório e rode docker compose up"
          },
          {
            "Opção": "Site",
            "Como obter": "[Página do chatz do desenvolvedor](https://ciprian.51k.eu/chatz-generative-ui-ai-chat)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/psyb0t/chatz](https://github.com/psyb0t/chatz), MIT"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma página própria encontrada"
          }
        ],
        "note": "É preciso terminal e Docker. A documentação recomenda uma tag com número de versão em vez de latest. O app inicia mesmo sem modelo configurado."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o chatz",
        "content": [
          "**Os passos seguem o [guia de início](https://psyb0t.github.io/chatz/getting-started/); o comando está resumido e o guia acrescenta opções de somente leitura e limites.**"
        ],
        "numberedItems": [
          "Instale o Docker e execute `docker volume create chatz-data`.",
          "Inicie o chatz com uma tag de versão como v0.8.0 no lugar de `<tag>`: `docker run --name chatz --detach --publish 127.0.0.1:8080:8080 --env CHATZ_DB_DRIVER=sqlite --volume chatz-data:/data psyb0t/chatz:<tag> run`.",
          "Abra http://localhost:8080/setup e crie a conta de administrador. A primeira conta é a do administrador.",
          "Copie `.env.example` para `.env`, defina `CHATZ_UPSTREAMS` com o seu servidor de modelos, acrescente `--env-file .env` e recrie o contêiner.",
          "Antes de adicionar servidores MCP com credenciais, defina `CHATZ_SECRETS_KEY` (`openssl rand -base64 32`)."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Plataforma:** imagem Docker para linux/amd64 e linux/arm64.",
          "**Limites do exemplo:** o comando documentado limita o contêiner a 512 MB de memória e uma CPU.",
          "**Banco de dados:** SQLite em um volume Docker para um contêiner, ou Postgres.",
          "**Modelos:** o chatz não os executa; o hardware de um modelo local depende do seu servidor de modelos."
        ],
        "note": "Fonte: [guia de início](https://psyb0t.github.io/chatz/getting-started/)."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais com o chatz",
        "content": [
          "**Ollama, vLLM e outros servidores compatíveis com OpenAI usam o provedor `openai`, e um servidor sem chave não precisa de chave.** Uma linha no `.env` adiciona o Ollama: `CHATZ_UPSTREAMS=[{\"name\":\"ollama\",\"provider\":\"openai\",\"baseUrl\":\"http://<host>:11434/v1\"}]`. Troque `<host>` por um endereço que o contêiner alcance.",
          "As listas de modelos são lidas na inicialização: reinicie o chatz após mudanças. Com modelos locais lentos, a página de problemas orienta aumentar `CHATZ_UPSTREAM_FIRST_TOKEN_TIMEOUT` (45 segundos por padrão)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que o chatz faz",
        "content": [
          "**Tudo abaixo vem da documentação.**"
        ],
        "items": [
          "**Provedores.** OpenAI, servidores compatíveis como Ollama ou vLLM, Anthropic e Z.ai Coding Plan ficam no mesmo seletor de modelos.",
          "**Ajustes por chat.** Prompt de sistema, esforço de raciocínio, temperatura e outros controles, exibidos quando o modelo aceita.",
          "**Orçamento de histórico.** O prompt é limitado a 100.000 tokens por padrão; os turnos mais antigos saem primeiro.",
          "**Respostas interrompidas.** Sua mensagem é salva antes do streaming; uma resposta cortada é marcada e não volta ao modelo.",
          "**Modo demo.** Responde a sete prompts exatos com textos fixos, sem chamar um modelo."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ver os gráficos sem modelo:** inicie com `CHATZ_SHOWCASE_MODE=true` e envie exatamente: “Show me what's happening across the production platform right now.”",
          "**Um ajuste por tarefa:** dê a cada conversa o seu modelo, prompt de sistema e temperatura.",
          "**Conectar ferramentas:** um administrador importa um `.mcp.json` no estilo do Claude na página MCP.",
          "**Conferir o tamanho do prompt:** o anel ao lado do seletor de modelo mostra quanto do orçamento de histórico a próxima rodada usa."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esquecer o `run`.** O contêiner mostra a ajuda e encerra.",
          "**Seletor de modelos vazio.** Verifique `CHATZ_UPSTREAMS`, a URL base e a chave, e reinicie.",
          "**Pasta de dados montada com o dono errado.** O app roda como usuário 1000; use um volume nomeado ou `chown 1000:1000`.",
          "**Buffer no proxy reverso.** As respostas chegam de uma vez; desligue o buffer para `/api/v1/chats`.",
          "**Trocar `CHATZ_SECRETS_KEY`.** As credenciais MCP salvas deixam de ser legíveis."
        ],
        "note": "Fonte: [página de solução de problemas](https://psyb0t.github.io/chatz/troubleshooting/)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Open WebUI](/pt/local-llms/open-webui-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Preço / licença": "Gratuito / código disponível com cláusula de marca",
            "Diferença principal": "Interface maior com chat de documentos embutido"
          },
          {
            "App": "[LibreChat](/pt/power-local-llm/librechat-review)",
            "Plataformas": "Web (auto-hospedado)",
            "Preço / licença": "Gratuito / MIT",
            "Diferença principal": "Chat com vários provedores e recursos de equipe"
          }
        ],
        "note": "Confira as condições atuais em cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O chatz funciona sem nenhum serviço de nuvem?",
            "a": "Ele pode ser configurado apenas com um servidor local compatível com OpenAI, como o Ollama. Ficar offline depende dos endpoints e servidores MCP que você adicionar."
          },
          {
            "q": "Posso pular o login em uma máquina de um só usuário?",
            "a": "Sim, um ajuste sem senha autentica automaticamente o único usuário. A documentação reserva isso a redes que já restringem o acesso."
          },
          {
            "q": "As credenciais MCP salvas são criptografadas?",
            "a": "Sim, com AES-256-GCM quando você define uma chave de segredos; sem ela o chatz se recusa a salvar. Perdida a chave, ficam ilegíveis."
          },
          {
            "q": "O que vai para os logs?",
            "a": "Segundo a página de segurança, o chatz.log sempre registra em nível debug e não deve ir para sistemas de log compartilhados, pois o debug pode incluir prompts completos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O chatz serve a quem está à vontade com Docker e quer um chat auto-hospedado pequeno para si ou um grupo de confiança, com ferramentas MCP e gráficos nas respostas. A documentação é franca sobre os limites: coloque TLS e limite de tentativas antes de liberar acesso externo, adicione só comandos MCP confiáveis e cuide dos backups. É um projeto novo, de um único mantenedor; quem precisa de login único ou histórico longo deve olhar as alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[chatz: GitHub](https://github.com/psyb0t/chatz) — README, licença e recursos, lidos em 25 de dezembro de 2026",
          "[chatz: notas de segurança](https://psyb0t.github.io/chatz/security/)",
          "[CHANGELOG](https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md) — versão 0.8.0, 16 de novembro de 2026",
          "[Ciprian Mandache: chatz](https://ciprian.51k.eu/chatz-generative-ui-ai-chat) — descrição do desenvolvedor",
          "[Docs](https://psyb0t.github.io/chatz/)",
          "[Guia de início](https://psyb0t.github.io/chatz/getting-started/), [modelos](https://psyb0t.github.io/chatz/models/), [solução de problemas](https://psyb0t.github.io/chatz/troubleshooting/) e [interface generativa](https://psyb0t.github.io/chatz/generative-ui/) — lidos em 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Open WebUI](/pt/local-llms/open-webui-review) — uma interface de chat auto-hospedada mais ampla.",
          "[LibreChat](/pt/power-local-llm/librechat-review) — chat com vários provedores para equipes.",
          "[DEEIX Chat](/pt/power-local-llm/deeix-chat-review) — outra opção de chat auto-hospedado.",
          "[Local LLM Software Directory](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "chatzレビュー：グラフを描くセルフホストAIチャット",
    "seoTitle": "chatzレビュー：グラフを描くセルフホストAIチャット",
    "intro": "chatzは、Ciprian Mandache氏によるセルフホスト型のAIチャットWebアプリです。[Dockerイメージ](https://github.com/psyb0t/chatz)一つで動き、設定したモデルのエンドポイントに接続します。本レビューはリポジトリ、ドキュメント、開発者の記事に基づきます。",
    "metaDescription": "chatzレビュー。Dockerイメージ一つで動くセルフホスト型AIチャットで、返答内にグラフや表を描けます。Ollamaとの設定手順、よくある失敗、代替候補を紹介します。",
    "twitterDescription": "chatzレビュー：Dockerイメージ一つで、OllamaやクラウドAPIに対応し、返答内にグラフや表を描けます。",
    "audience": "自分のAIチャットを運用したく、chatzの要件と利用者側に任される対策を知りたい方向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatz レビュー",
    "targetKeywords": [
      "chatz レビュー",
      "chatz セルフホスト AIチャット",
      "chatz docker",
      "chatz ollama",
      "psyb0t chatz",
      "mcp対応 セルフホストチャット"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chatzは、ドキュメントによると返答の中にグラフ、表、ステータス表示をその場で描けるセルフホスト型AIチャットで、Dockerイメージ一つで動きます。** MITライセンスで、モデル自体は実行せず、OllamaのようなOpenAI互換サーバー、AnthropicまたはZ.aiを指定して使います。**インターネットに公開する前に、ログイン回数も制限するTLS対応のリバースプロキシを前に置いてください。セキュリティ説明には、ログイン試行の回数制限がなく平文HTTPで配信すると書かれています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "chatzで何ができますか？",
        "answer": "Dockerイメージ一つのセルフホスト型チャットで、ドキュメントによるとモデルの返答内にグラフ、表、ステータス表示を描けます。外部公開の前には、ログイン試行も制限するTLS対応のリバースプロキシが必要です。セキュリティ説明には回数制限がなく平文HTTPで配信すると書かれています。",
        "bullets": [
          "公式の起動コマンドはポートを127.0.0.1にのみ公開します。",
          "セッションCookieにはSecure属性がありません。",
          "メトリクスとプロファイリングのポート（9091、6060）には認証がありません。"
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
        "label": "chatzをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "chatzとは",
        "anchor": "what-is-chatz"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "chatzの設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "chatzでローカルモデルを使う",
        "anchor": "local-models"
      },
      {
        "label": "chatzでできること",
        "anchor": "key-features"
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
        "label": "競合と代替候補",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "chatzは、会話を自分のサーバーに保存し、各プロンプトを選んだエンドポイントに送る、コンテナ一つのWebチャットです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを入れて管理者アカウントを作り、モデルの宛先を登録してブラウザで会話します。文章が端末の外に出るかどうかはその宛先次第です。"
          }
        ],
        "items": [
          "最終更新：変更履歴ではバージョン0.8.0の日付が2026年11月16日で、放置プロジェクトの警告は不要です。",
          "価格とライセンス：無料、MIT。出典に有料プランはありません。",
          "保存先：自分のホスト上のSQLiteまたはPostgres。バックアップはchatz自体では行いません。",
          "追加機能：MCPツールと、26種類の固定部品でグラフや表を描く返答。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "出典に基づくレビューです。PromptQuorumによるインストール、ベンチマーク、セキュリティ監査はありません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "chatzをインストールする前に",
        "content": "**初回起動の前に知っておくべき点が、ドキュメントに四つあります。**",
        "items": [
          "モデルの宛先：コンテナ内のlocalhostは通常コンテナ自身を指すため、文書にあるOllamaのアドレスはコンテナから届くものに変える必要があるかもしれません（当方の解釈）。モデル一覧は起動時のみ取得されます。",
          "MCPコマンド：[セキュリティ説明](https://psyb0t.github.io/chatz/security/)によると、stdioサーバーはコンテナ内で動き、APIキーが入った環境変数を読めます。",
          "共同利用：チャットごとのMCP切り替えは好みの設定でアクセス制御ではなく、どの利用者も有効なサーバーをすべて使えます。",
          "削除：[チャットの説明](https://psyb0t.github.io/chatz/chats/)によると、削除したチャットは非表示になりますがデータ行はデータベースに残ります。",
          "代替候補：より大きく実績の長い画面がよければ[Open WebUI](/ja/local-llms/open-webui-review)または[LibreChat](/ja/power-local-llm/librechat-review)。"
        ],
        "note": "2026年12月25日に読んだchatzの公式ドキュメントより。"
      },
      "overview": {
        "id": "what-is-chatz",
        "title": "chatzとは",
        "content": [
          "**chatzはWebアプリを内蔵した一つのプログラムで、チャット、API、管理画面が同じコンテナから提供されます。** 開発者は、グラフの画像を貼るのではなく、返答内に実際の部品を描くチャットと説明しています。",
          "/setupで最初に作るアカウントが管理者です。ほかのアカウント作成とMCPサーバー追加は管理者のみで、各チャットは本人だけが閲覧できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**chatzはlinux/amd64とlinux/arm64向けのDockerイメージpsyb0t/chatzとして配布されています。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "Docker（SQLite）",
            "入手先・内容": "[導入ガイド](https://psyb0t.github.io/chatz/getting-started/)：データ用ボリューム付きのdocker run"
          },
          {
            "項目": "Docker Compose（Postgres）",
            "入手先・内容": "リポジトリを取得してdocker compose upを実行"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[開発者のchatzページ](https://ciprian.51k.eu/chatz-generative-ui-ai-chat)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[github.com/psyb0t/chatz](https://github.com/psyb0t/chatz)、MIT"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・内容": "専用ページは見つかりませんでした"
          }
        ],
        "note": "ターミナルとDockerが必要です。文書はlatestではなくバージョン番号付きタグの利用を勧めています。モデル未設定でも起動します。"
      },
      "setup": {
        "id": "setup",
        "title": "chatzの設定手順",
        "content": [
          "**手順は[スタートガイド](https://psyb0t.github.io/chatz/getting-started/)に沿っています。コマンドは短縮版で、ガイドには読み取り専用や上限の指定もあります。**"
        ],
        "numberedItems": [
          "Dockerを入れて`docker volume create chatz-data`を実行します。",
          "`<tag>`の部分にv0.8.0などのリリースタグを入れて起動します：`docker run --name chatz --detach --publish 127.0.0.1:8080:8080 --env CHATZ_DB_DRIVER=sqlite --volume chatz-data:/data psyb0t/chatz:<tag> run`。",
          "http://localhost:8080/setup を開き、管理者アカウントを作ります。最初のアカウントが管理者です。",
          "`.env.example`を`.env`にコピーし、`CHATZ_UPSTREAMS`にモデルサーバーを指定して、`--env-file .env`を加えてコンテナを作り直します。",
          "認証情報が必要なMCPサーバーを追加する前に`CHATZ_SECRETS_KEY`を設定します（`openssl rand -base64 32`）。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "items": [
          "**対応環境：** linux/amd64とlinux/arm64向けのDockerイメージ。",
          "**例の上限値：** 公式コマンドはコンテナをメモリ512MB、CPU 1個に制限します。",
          "**データベース：** コンテナ1台ならDockerボリューム上のSQLite、またはPostgres。",
          "**モデル：** chatzは実行しないため、ローカルモデルの必要性能はモデルサーバー次第です。"
        ],
        "note": "出典：[スタートガイド](https://psyb0t.github.io/chatz/getting-started/)。"
      },
      "localModels": {
        "id": "local-models",
        "title": "chatzでローカルモデルを使う",
        "content": [
          "**Ollama、vLLMなどのOpenAI互換サーバーは`openai`プロバイダーを使い、キー不要のサーバーはキーを指定しません。** `.env`に1行加えるとOllamaを追加できます：`CHATZ_UPSTREAMS=[{\"name\":\"ollama\",\"provider\":\"openai\",\"baseUrl\":\"http://<host>:11434/v1\"}]`。`<host>`はコンテナから届くアドレスに置き換えます。",
          "モデル一覧は起動時に読み込むため、変更後は再起動します。遅いローカルモデルでは、トラブルシューティングは`CHATZ_UPSTREAM_FIRST_TOKEN_TIMEOUT`（既定45秒）を延ばすよう案内しています。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "chatzでできること",
        "content": [
          "**以下はすべてドキュメントの記載です。**"
        ],
        "items": [
          "**接続先。** OpenAI、OllamaやvLLMなどの互換サーバー、Anthropic、Z.ai Coding Planを一つのモデル選択欄に並べられます。",
          "**チャットごとの設定。** システムプロンプト、推論の強度、temperatureなど。モデルが受け付ける項目だけが表示されます。",
          "**履歴の上限。** 送信するプロンプトは既定で10万トークンまで。古いやり取りから省かれます。",
          "**中断された返答。** 送信文はストリーミング前に保存され、途切れた返答は明示されてモデルに再送されません。",
          "**デモモード。** 決まった七つの入力に、モデルを呼ばず固定の返答を返します。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**モデルなしでグラフを試す：**`CHATZ_SHOWCASE_MODE=true`で起動し、次の文をそのまま送ります：「Show me what's happening across the production platform right now.」",
          "**用途ごとに設定する：**チャットごとにモデル、システムプロンプト、温度を指定します。",
          "**ツールをつなぐ：**管理者がMCPページでClaude形式の`.mcp.json`を取り込みます。",
          "**プロンプトの大きさを確認する：**モデル選択の横のリングで、次のやり取りが履歴の予算をどれだけ使うか分かります。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**`run`を付け忘れる。** コンテナはヘルプを表示して終了します。",
          "**モデル一覧が空。** `CHATZ_UPSTREAMS`、ベースURL、キーを確認して再起動します。",
          "**所有者の違うデータフォルダーをマウントする。** アプリはユーザー1000で動きます。名前付きボリュームを使うか`chown 1000:1000`します。",
          "**リバースプロキシのバッファリング。** 返答がまとめて届くので、`/api/v1/chats`のバッファを切ります。",
          "**`CHATZ_SECRETS_KEY`を変える。** 保存済みのMCP認証情報が読めなくなります。"
        ],
        "note": "出典：[トラブルシューティング](https://psyb0t.github.io/chatz/troubleshooting/)。"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Open WebUI](/ja/local-llms/open-webui-review)",
            "対応環境": "Mac・Windows・Linux・Web",
            "価格・ライセンス": "無料／ブランド条項付きのソース公開",
            "主な違い": "文書チャットを内蔵するより大きな画面"
          },
          {
            "アプリ": "[LibreChat](/ja/power-local-llm/librechat-review)",
            "対応環境": "Web（セルフホスト）",
            "価格・ライセンス": "無料／MIT",
            "主な違い": "チーム機能を持つ複数プロバイダー対応チャット"
          }
        ],
        "note": "最新の条件は各プロジェクトで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "クラウドサービスなしで使えますか？",
            "a": "OllamaのようなローカルのOpenAI互換サーバーだけで構成できます。オフラインになるかは追加するエンドポイントとMCPサーバー次第です。"
          },
          {
            "q": "一人用の環境でログインを省けますか？",
            "a": "はい。パスワードなし設定で唯一の利用者が自動ログインします。接続元がネットワーク側で制限されている場合に限るよう案内されています。"
          },
          {
            "q": "保存したMCPの認証情報は暗号化されますか？",
            "a": "秘密鍵を設定すればAES-256-GCMで暗号化されます。鍵がないと保存を拒否し、鍵を失うと読めなくなります。"
          },
          {
            "q": "ログには何が残りますか？",
            "a": "セキュリティ説明によるとchatz.logは常にdebugレベルで記録され、debugにはプロンプト全文が含まれ得るため、共有ログに送らないよう案内されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "chatzは、Dockerに慣れていて、自分や信頼できる少人数向けに小さなセルフホストチャットを求め、MCPツールと返答内のグラフを使いたい人に向きます。文書は限界を率直に示しています。外部公開の前にTLSとログイン制限を加え、信頼できるMCPコマンドだけを登録し、バックアップは自分で用意してください。開発者一人の新しいプロジェクトなので、シングルサインオンや長い実績が必要なら代替候補を検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[chatz: GitHub](https://github.com/psyb0t/chatz) — README、ライセンス、機能（2026年12月25日閲覧）",
          "[chatz: セキュリティ説明](https://psyb0t.github.io/chatz/security/)",
          "[CHANGELOG](https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md) — バージョン0.8.0、2026年11月16日",
          "[Ciprian Mandache: chatz](https://ciprian.51k.eu/chatz-generative-ui-ai-chat) — 開発者による説明",
          "[Docs](https://psyb0t.github.io/chatz/)",
          "[スタートガイド](https://psyb0t.github.io/chatz/getting-started/)、[モデル](https://psyb0t.github.io/chatz/models/)、[トラブルシューティング](https://psyb0t.github.io/chatz/troubleshooting/)、[生成UI](https://psyb0t.github.io/chatz/generative-ui/) — 2027-01-01確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Open WebUI](/ja/local-llms/open-webui-review) — より大規模なセルフホスト型チャット画面。",
          "[LibreChat](/ja/power-local-llm/librechat-review) — チーム向けの複数プロバイダー対応チャット。",
          "[DEEIX Chat](/ja/power-local-llm/deeix-chat-review) — 別のセルフホスト型チャット。",
          "[Local LLM Software Directory](/ja/directory) — ローカルAIツールの一覧。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "chatz 评测：能画实时图表的自托管 AI 聊天",
    "seoTitle": "chatz 评测：能画实时图表的自托管 AI 聊天",
    "intro": "chatz是Ciprian Mandache开发的自托管AI聊天网页应用，以单个[Docker镜像](https://github.com/psyb0t/chatz)运行，连接你配置的模型端点。本评测依据代码仓库、官方文档和开发者文章。",
    "metaDescription": "chatz 评测：单个 Docker 镜像运行的自托管 AI 聊天，回复中可直接绘制图表和表格。本文介绍搭配 Ollama 的设置步骤、常见错误，以及可替代的同类工具。",
    "twitterDescription": "chatz 评测：单个 Docker 镜像，支持 Ollama 或云端 API，回复中可以绘制图表和表格。",
    "audience": "适合想自己托管AI聊天、需要了解chatz的运行条件以及哪些安全工作需自行完成的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatz评测",
    "targetKeywords": [
      "chatz评测",
      "chatz自托管AI聊天",
      "chatz docker",
      "chatz ollama",
      "psyb0t chatz",
      "支持MCP的自托管聊天"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chatz 是一款自托管 AI 聊天，据其文档，模型回复可以直接绘制实时图表、表格和状态面板，整个应用只需一个 Docker 镜像。** 它采用 MIT 许可，本身不运行模型，需要指向 Ollama 这类 OpenAI 兼容服务器、Anthropic 或 Z.ai。**对公网开放前，请在前面放一个带 TLS 并限制登录尝试的反向代理：其安全说明写明登录没有次数限制，且以明文 HTTP 提供服务。**",
    "quickAnswerTop": {
      "zh": {
        "question": "chatz 能带来什么？",
        "answer": "一个单 Docker 镜像的自托管聊天，据文档，模型回复里可以绘制实时图表、表格和状态面板。对外开放前需要带 TLS 且限制登录尝试的反向代理：安全说明写明登录没有次数限制，chatz 以明文 HTTP 提供服务。",
        "bullets": [
          "官方启动命令只把端口发布到127.0.0.1。",
          "会话Cookie未标记Secure。",
          "指标与性能分析端口（9091、6060）没有任何认证。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装chatz之前",
        "anchor": "before-you-install"
      },
      {
        "label": "chatz是什么？",
        "anchor": "what-is-chatz"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 chatz",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "在 chatz 中使用本地模型",
        "anchor": "local-models"
      },
      {
        "label": "chatz能做什么",
        "anchor": "key-features"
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "chatz是单容器网页聊天应用，把对话存放在你自己的服务器上，并将每条提示词发送到所选的模型端点。"
          },
          {
            "type": "plain-terms",
            "text": "安装应用、创建管理员账号、填写模型地址，然后在浏览器里聊天；文字是否离开你的机器取决于这个地址。"
          }
        ],
        "items": [
          "最近更新：更新日志中0.8.0版本的日期是2026年11月16日，因此无需发出项目停滞提醒。",
          "价格与许可：免费，MIT，资料中没有付费方案。",
          "存储：在自己的主机上用SQLite或Postgres；chatz自身不做备份。",
          "附加功能：MCP工具，以及用26个固定组件在回复中渲染图表和表格。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于公开资料：PromptQuorum未安装、未做性能测试，也未做安全审计。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装chatz之前",
        "content": "**首次启动前，文档中有四点值得注意。**",
        "items": [
          "模型地址：容器内的localhost通常指容器本身，文档里的Ollama地址可能需要换成容器能访问的地址（本站理解）。模型列表只在启动时读取。",
          "MCP命令：据[安全说明](https://psyb0t.github.io/chatz/security/)，stdio服务器在容器内运行，能读取包含模型API密钥的环境变量。",
          "多人使用：每个对话里的MCP开关只是偏好设置，不是访问控制，任何用户都能开启任一已启用的服务器。",
          "删除：[对话说明](https://psyb0t.github.io/chatz/chats/)称，删除的对话会被隐藏，但数据行仍保留在数据库中。",
          "替代方案：若想要功能更多、历史更长的界面，可看[Open WebUI](/zh/local-llms/open-webui-review)或[LibreChat](/zh/power-local-llm/librechat-review)。"
        ],
        "note": "内容来自chatz官方文档，阅读于2026年12月25日。"
      },
      "overview": {
        "id": "what-is-chatz",
        "title": "chatz是什么？",
        "content": [
          "**chatz是内置网页应用的单一程序：聊天、API和管理页面都来自同一个容器。** 开发者称它让助手直接在回复里绘制可用组件，而不是贴一张图表图片。",
          "在/setup创建的第一个账号即管理员。只有管理员能创建其他账号、添加MCP服务器；每个对话仅本人可见。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**chatz以Docker镜像psyb0t/chatz发布，支持linux/amd64和linux/arm64。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Docker（SQLite）",
            "获取方式": "[入门指南](https://psyb0t.github.io/chatz/getting-started/)：带数据卷的docker run"
          },
          {
            "项目": "Docker Compose（Postgres）",
            "获取方式": "克隆仓库后执行docker compose up"
          },
          {
            "项目": "网站",
            "获取方式": "[开发者的chatz页面](https://ciprian.51k.eu/chatz-generative-ui-ai-chat)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/psyb0t/chatz](https://github.com/psyb0t/chatz)，MIT"
          },
          {
            "项目": "隐私政策",
            "获取方式": "未找到单独页面"
          }
        ],
        "note": "需要终端和Docker。文档建议使用带版本号的标签而非latest。未配置模型时应用也能启动。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 chatz",
        "content": [
          "**步骤依据[入门指南](https://psyb0t.github.io/chatz/getting-started/)；命令为精简版，指南中还加了只读和资源限制选项。**"
        ],
        "numberedItems": [
          "安装 Docker，然后运行 `docker volume create chatz-data`。",
          "用 v0.8.0 这样的发布标签替换 `<tag>`，启动 chatz：`docker run --name chatz --detach --publish 127.0.0.1:8080:8080 --env CHATZ_DB_DRIVER=sqlite --volume chatz-data:/data psyb0t/chatz:<tag> run`。",
          "打开 http://localhost:8080/setup 创建管理员账号。第一个账号即管理员。",
          "把 `.env.example` 复制为 `.env`，将 `CHATZ_UPSTREAMS` 指向你的模型服务器，加上 `--env-file .env` 后重建容器。",
          "添加需要凭据的 MCP 服务器前，先设置 `CHATZ_SECRETS_KEY`（`openssl rand -base64 32`）。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**平台：** 适用于 linux/amd64 和 linux/arm64 的 Docker 镜像。",
          "**示例限额：** 官方命令将容器限制为 512MB 内存和一个 CPU。",
          "**数据库：** 单容器用 Docker 卷中的 SQLite，或使用 Postgres。",
          "**模型：** chatz 不运行模型，本地模型需要什么硬件取决于你的模型服务器。"
        ],
        "note": "来源：[入门指南](https://psyb0t.github.io/chatz/getting-started/)。"
      },
      "localModels": {
        "id": "local-models",
        "title": "在 chatz 中使用本地模型",
        "content": [
          "**Ollama、vLLM 等 OpenAI 兼容服务器使用 `openai` 提供方，无需密钥的服务器不用填密钥。** 在 `.env` 中加一行即可添加 Ollama：`CHATZ_UPSTREAMS=[{\"name\":\"ollama\",\"provider\":\"openai\",\"baseUrl\":\"http://<host>:11434/v1\"}]`。把 `<host>` 换成容器能访问的地址。",
          "模型列表在启动时读取，改动后请重启 chatz。本地模型较慢时，故障排查页面建议调高 `CHATZ_UPSTREAM_FIRST_TOKEN_TIMEOUT`（默认 45 秒）。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "chatz能做什么",
        "content": [
          "**以下内容均来自文档。**"
        ],
        "items": [
          "**模型来源。** OpenAI、Ollama或vLLM等兼容服务器、Anthropic以及Z.ai Coding Plan可在同一个模型列表中选择。",
          "**单个对话设置。** 系统提示词、推理强度、temperature等参数，仅在模型支持时显示。",
          "**历史预算。** 默认提示词上限为10万token，最早的轮次先被舍弃。",
          "**中断的回复。** 你的消息在流式输出前已保存；被截断的回复会标注，且不再发回模型。",
          "**演示模式。** 对七条固定提问返回预设回复，不调用模型。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**不接模型先看图表：** 以 `CHATZ_SHOWCASE_MODE=true` 启动，原样发送：“Show me what's happening across the production platform right now.”",
          "**按任务分别设置：** 每个聊天单独指定模型、系统提示词和温度。",
          "**接入工具：** 管理员在 MCP 页面导入 Claude 格式的 `.mcp.json` 文件。",
          "**查看提示长度：** 模型选择器旁的圆环显示下一轮会用掉多少历史预算。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**漏写 `run`。** 容器只打印帮助信息然后退出。",
          "**模型列表为空。** 检查 `CHATZ_UPSTREAMS`、基础地址和密钥后重启。",
          "**挂载了属主不对的数据目录。** 应用以用户 1000 运行；请用命名卷或执行 `chown 1000:1000`。",
          "**反向代理开了缓冲。** 回复会一次性到达；请对 `/api/v1/chats` 关闭缓冲。",
          "**更换 `CHATZ_SECRETS_KEY`。** 已保存的 MCP 凭据将无法读取。"
        ],
        "note": "来源：[故障排查页面](https://psyb0t.github.io/chatz/troubleshooting/)。"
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
            "应用": "[Open WebUI](/zh/local-llms/open-webui-review)",
            "平台": "Mac、Windows、Linux、网页",
            "价格 / 许可证": "免费 / 带品牌条款的源码可用许可",
            "主要区别": "界面更大，内置文档对话"
          },
          {
            "应用": "[LibreChat](/zh/power-local-llm/librechat-review)",
            "平台": "网页（自托管）",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "支持多家提供商并带团队功能"
          }
        ],
        "note": "请在各项目页面核对最新条款。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不用任何云服务能运行chatz吗？",
            "a": "可以只配置本地的OpenAI兼容服务器，例如Ollama。是否完全离线取决于你添加的端点和MCP服务器。"
          },
          {
            "q": "单人电脑上能跳过登录吗？",
            "a": "可以，免密设置会自动登录唯一用户。文档要求仅在网络层已限制访问时使用。"
          },
          {
            "q": "保存的MCP凭据会加密吗？",
            "a": "设置密钥后以AES-256-GCM加密；没有密钥时chatz拒绝保存。密钥丢失后无法读取。"
          },
          {
            "q": "日志里会有什么？",
            "a": "安全说明称chatz.log始终以debug级别记录，debug日志可能包含完整提示词，因此不应接入共享日志系统。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "chatz适合熟悉Docker、想为自己或可信小团队搭建小型自托管聊天，并希望使用MCP工具和回复内图表的人。文档对限制说得很直接：对外访问前加上TLS和登录限制，只添加可信的MCP命令，备份自行安排。这是单人维护的年轻项目，需要单点登录或长期记录的用户应看看替代方案。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[chatz: GitHub](https://github.com/psyb0t/chatz) — README、许可证与功能，2026年12月25日阅读",
          "[chatz: 安全说明](https://psyb0t.github.io/chatz/security/)",
          "[CHANGELOG](https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md) — 0.8.0版本，2026年11月16日",
          "[Ciprian Mandache: chatz](https://ciprian.51k.eu/chatz-generative-ui-ai-chat) — 开发者介绍",
          "[Docs](https://psyb0t.github.io/chatz/)",
          "[入门指南](https://psyb0t.github.io/chatz/getting-started/)、[模型](https://psyb0t.github.io/chatz/models/)、[故障排查](https://psyb0t.github.io/chatz/troubleshooting/)和[生成式界面](https://psyb0t.github.io/chatz/generative-ui/) — 2027-01-01 阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Open WebUI](/zh/local-llms/open-webui-review) — 功能更多的自托管聊天界面。",
          "[LibreChat](/zh/power-local-llm/librechat-review) — 面向团队的多提供商聊天。",
          "[DEEIX Chat](/zh/power-local-llm/deeix-chat-review) — 另一款自托管聊天应用。",
          "[Local LLM Software Directory](/zh/directory) — 本地AI工具目录。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة chatz: دردشة ذكاء اصطناعي ترسم مخططات حية",
    "seoTitle": "مراجعة chatz: دردشة ذكاء اصطناعي ترسم مخططات حية",
    "intro": "chatz تطبيق ويب للدردشة بالذكاء الاصطناعي تستضيفه بنفسك، طوّره Ciprian Mandache ويعمل كصورة [Docker واحدة](https://github.com/psyb0t/chatz) ويتصل بنقاط النماذج التي تضبطها. تستند هذه المراجعة إلى المستودع والوثائق ومقال المطوّر.",
    "metaDescription": "مراجعة chatz: دردشة ذاتية الاستضافة في صورة Docker واحدة ترسم ردودها المخططات والجداول. خطوات الإعداد مع Ollama والأخطاء الشائعة والبدائل.",
    "twitterDescription": "مراجعة chatz: صورة Docker واحدة تعمل مع Ollama أو واجهات سحابية، ويمكن للردود رسم المخططات والجداول.",
    "audience": "لمن يريد استضافة دردشة ذكاء اصطناعي خاصة به ويحتاج إلى معرفة متطلبات chatz وما تتركه الوثائق على عاتقه.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة chatz",
    "targetKeywords": [
      "مراجعة chatz",
      "chatz دردشة ذاتية الاستضافة",
      "chatz docker",
      "chatz ollama",
      "psyb0t chatz",
      "دردشة ذاتية الاستضافة مع MCP"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chatz دردشة ذكاء اصطناعي تستضيفها بنفسك، ويمكن لردودها بحسب الوثائق أن ترسم مخططات وجداول ولوحات حالة حية، وكل ذلك من صورة Docker واحدة.** ترخيصه MIT ولا يشغّل النماذج بنفسه: توجّهه إلى خادم متوافق مع OpenAI مثل Ollama أو إلى Anthropic أو Z.ai. **قبل فتحه على الإنترنت ضع أمامه وكيلًا عكسيًا بـ TLS يحدّ محاولات الدخول: تقول صفحة الأمان إنه لا حدّ لمحاولات تسجيل الدخول وإنه يقدّم HTTP عاديًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يقدّم chatz؟",
        "answer": "دردشة ذاتية الاستضافة في صورة Docker واحدة، يمكن لردود النموذج فيها بحسب الوثائق رسم مخططات وجداول ولوحات حالة حية. قبل إتاحتها من الخارج تحتاج إلى وكيل عكسي بـ TLS يحدّ المحاولات أيضًا: تقول صفحة الأمان إنه لا حدّ لتسجيل الدخول وإن chatz يقدّم HTTP عاديًا.",
        "bullets": [
          "أمر التشغيل الموثّق ينشر المنفذ على 127.0.0.1 فقط.",
          "ملف تعريف الجلسة غير موسوم بـ Secure.",
          "منفذا المقاييس والتحليل (9091 و6060) بلا مصادقة."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت chatz",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو chatz؟",
        "anchor": "what-is-chatz"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد chatz",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "النماذج المحلية مع chatz",
        "anchor": "local-models"
      },
      {
        "label": "ما الذي يفعله chatz",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "chatz دردشة ويب في حاوية واحدة تحفظ محادثاتك على خادمك وترسل كل طلب إلى نقطة النموذج التي تختارها."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق وتنشئ حساب مدير وتضيف عنوان نموذج ثم تدردش في المتصفح؛ وخروج النص من جهازك يتوقف على ذلك العنوان."
          }
        ],
        "items": [
          "آخر تحديث: الإصدار 0.8.0 مؤرّخ في سجل التغييرات بـ 16 نوفمبر 2026، فلا حاجة لتحذير من مشروع متوقف.",
          "السعر والترخيص: مجاني برخصة MIT، ولا خطة مدفوعة في المصادر.",
          "التخزين: SQLite أو Postgres على خادمك؛ ولا ينشئ chatz نسخاً احتياطية بنفسه.",
          "إضافات: أدوات MCP وردود ترسم مخططات وجداول من 26 مكوّناً محدداً."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مراجعة مبنية على المصادر: لا تثبيت ولا قياس أداء ولا تدقيق أمني من PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت chatz",
        "content": "**أربع نقاط في الوثائق مهمة قبل أول تشغيل.**",
        "items": [
          "عنوان النموذج: داخل الحاوية يشير localhost عادةً إلى الحاوية نفسها، لذا قد يلزم استبدال عنوان Ollama الموثّق بعنوان تصل إليه الحاوية (هذا تقديرنا). تُقرأ قائمة النماذج عند التشغيل فقط.",
          "أوامر MCP: وفق [صفحة الأمان](https://psyb0t.github.io/chatz/security/) يعمل خادم stdio داخل الحاوية ويستطيع قراءة البيئة التي تحوي مفاتيح API الخاصة بك.",
          "الاستخدام المشترك: مفتاح MCP في كل محادثة تفضيل وليس تحكماً بالوصول، ويمكن لأي مستخدم تفعيل أي خادم متاح.",
          "الحذف: تذكر [صفحة المحادثات](https://psyb0t.github.io/chatz/chats/) أن المحادثة المحذوفة تُخفى لكن صفوفها تبقى في قاعدة البيانات.",
          "البدائل: [Open WebUI](/ar/local-llms/open-webui-review) أو [LibreChat](/ar/power-local-llm/librechat-review) إن أردت واجهة أوسع وأقدم عهداً."
        ],
        "note": "من وثائق chatz، قُرئت في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-chatz",
        "title": "ما هو chatz؟",
        "content": [
          "**chatz برنامج واحد يتضمن تطبيق الويب: الدردشة والواجهة البرمجية والإدارة من الحاوية نفسها.** ويصفه المطوّر بأنه دردشة يرسم فيها المساعد مكوّنات حقيقية داخل الرد بدلاً من إلصاق صورة مخطط.",
          "أول حساب تنشئه في /setup هو المدير. وحده ينشئ حسابات أخرى ويضيف خوادم MCP، ولا يرى كل محادثة إلا صاحبها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُوزَّع chatz كصورة Docker باسم psyb0t/chatz لمعماريتي linux/amd64 وlinux/arm64.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Docker (SQLite)",
            "طريقة الحصول عليه": "[دليل البدء](https://psyb0t.github.io/chatz/getting-started/): docker run مع وحدة تخزين للبيانات"
          },
          {
            "الخيار": "Docker Compose (Postgres)",
            "طريقة الحصول عليه": "استنسخ المستودع ثم شغّل docker compose up"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[صفحة chatz لدى المطوّر](https://ciprian.51k.eu/chatz-generative-ui-ai-chat)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/psyb0t/chatz](https://github.com/psyb0t/chatz)، MIT"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "لم نجد صفحة مستقلة"
          }
        ],
        "note": "يلزم وجود طرفية وDocker. تنصح الوثائق باستخدام وسم برقم إصدار بدلاً من latest. ويبدأ التطبيق حتى دون نموذج مضبوط."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد chatz",
        "content": [
          "**تتبع هذه الخطوات [دليل البدء](https://psyb0t.github.io/chatz/getting-started/)؛ الأمر مختصر، ويضيف الدليل خيارات القراءة فقط وحدود الموارد.**"
        ],
        "numberedItems": [
          "ثبّت Docker ثم شغّل `docker volume create chatz-data`.",
          "شغّل chatz بوسم إصدار مثل v0.8.0 مكان `<tag>`: `docker run --name chatz --detach --publish 127.0.0.1:8080:8080 --env CHATZ_DB_DRIVER=sqlite --volume chatz-data:/data psyb0t/chatz:<tag> run`.",
          "افتح http://localhost:8080/setup وأنشئ حساب المدير. الحساب الأول هو المدير.",
          "انسخ `.env.example` إلى `.env`، ووجّه `CHATZ_UPSTREAMS` إلى خادم النماذج، وأضف `--env-file .env` ثم أعد إنشاء الحاوية.",
          "قبل إضافة خوادم MCP ببيانات اعتماد اضبط `CHATZ_SECRETS_KEY` (`openssl rand -base64 32`)."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**المنصة:** صورة Docker لمعماريتي linux/amd64 وlinux/arm64.",
          "**حدود المثال:** الأمر الموثّق يحدّ الحاوية بذاكرة 512 MB ومعالج واحد.",
          "**قاعدة البيانات:** SQLite في وحدة تخزين Docker لحاوية واحدة، أو Postgres.",
          "**النماذج:** لا يشغّلها chatz، لذا يعتمد عتاد النموذج المحلي على خادم النماذج لديك."
        ],
        "note": "المصدر: [دليل البدء](https://psyb0t.github.io/chatz/getting-started/)."
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية مع chatz",
        "content": [
          "**تستخدم Ollama وvLLM وغيرهما من الخوادم المتوافقة مع OpenAI المزوّد `openai`، والخادم بلا مفتاح لا يحتاج إلى مفتاح.** سطر واحد في `.env` يضيف Ollama: `CHATZ_UPSTREAMS=[{\"name\":\"ollama\",\"provider\":\"openai\",\"baseUrl\":\"http://<host>:11434/v1\"}]`. استبدل `<host>` بعنوان تصل إليه الحاوية.",
          "تُقرأ قوائم النماذج عند التشغيل، فأعد تشغيل chatz بعد التغيير. وللنماذج المحلية البطيئة تنصح صفحة استكشاف الأخطاء برفع `CHATZ_UPSTREAM_FIRST_TOKEN_TIMEOUT` (45 ثانية افتراضيًا)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ما الذي يفعله chatz",
        "content": [
          "**كل ما يلي مأخوذ من الوثائق.**"
        ],
        "items": [
          "**المزوّدون.** OpenAI والخوادم المتوافقة مثل Ollama أو vLLM وAnthropic وZ.ai Coding Plan في قائمة نماذج واحدة.",
          "**إعدادات كل محادثة.** موجه النظام وجهد الاستدلال وtemperature وغيرها، وتظهر فقط إذا قبلها النموذج.",
          "**ميزانية السجل.** حدّ الموجه 100,000 رمز افتراضياً، وتُحذف أقدم الأدوار أولاً.",
          "**الردود المقطوعة.** تُحفظ رسالتك قبل البث، ويُعلَّم الرد المقطوع ولا يُعاد إلى النموذج.",
          "**وضع العرض.** يردّ على سبعة طلبات محددة بإجابات ثابتة دون استدعاء نموذج."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**جرّب المخططات بلا نموذج:** شغّل بـ `CHATZ_SHOWCASE_MODE=true` وأرسل النص حرفيًا: «Show me what's happening across the production platform right now.»",
          "**إعداد لكل مهمة:** أعط كل محادثة نموذجها وتعليمات النظام ودرجة الحرارة.",
          "**صِل الأدوات:** يستورد المدير ملف `.mcp.json` بصيغة Claude من صفحة MCP.",
          "**راقب حجم الموجّه:** تُظهر الحلقة بجوار منتقي النموذج مقدار ميزانية السجل التي سيستخدمها الدور التالي."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**إغفال `run`.** تطبع الحاوية نص المساعدة ثم تتوقف.",
          "**قائمة نماذج فارغة.** تحقق من `CHATZ_UPSTREAMS` وعنوان القاعدة والمفتاح ثم أعد التشغيل.",
          "**مجلد بيانات مربوط بمالك خاطئ.** يعمل التطبيق بالمستخدم 1000؛ استخدم وحدة تخزين مسماة أو `chown 1000:1000`.",
          "**تخزين مؤقت في الوكيل العكسي.** تصل الردود دفعة واحدة؛ أوقف التخزين المؤقت لـ `/api/v1/chats`.",
          "**تغيير `CHATZ_SECRETS_KEY`.** لا يمكن بعدها قراءة بيانات اعتماد MCP المحفوظة."
        ],
        "note": "المصدر: [صفحة استكشاف الأخطاء](https://psyb0t.github.io/chatz/troubleshooting/)."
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
            "التطبيق": "[Open WebUI](/ar/local-llms/open-webui-review)",
            "المنصات": "Mac وWindows وLinux والويب",
            "السعر / الترخيص": "مجاني / مصدر متاح مع شرط العلامة",
            "الفرق الأساسي": "واجهة أوسع مع دردشة مستندات مدمجة"
          },
          {
            "التطبيق": "[LibreChat](/ar/power-local-llm/librechat-review)",
            "المنصات": "ويب (استضافة ذاتية)",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "دردشة متعددة المزوّدين مع ميزات للفرق"
          }
        ],
        "note": "تحقّق من الشروط الحالية لدى كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل chatz دون أي خدمة سحابية؟",
            "a": "يمكن ضبطه على خادم محلي متوافق مع OpenAI فقط مثل Ollama. وبقاؤه دون اتصال يتوقف على النقاط وخوادم MCP التي تضيفها."
          },
          {
            "q": "هل أستطيع تجاوز تسجيل الدخول على جهاز بمستخدم واحد؟",
            "a": "نعم، إعداد دون كلمة مرور يسجّل دخول المستخدم الوحيد تلقائياً. وتقصره الوثائق على الشبكات التي تقيّد الوصول أصلاً."
          },
          {
            "q": "هل تُشفَّر بيانات اعتماد MCP المحفوظة؟",
            "a": "نعم بخوارزمية AES-256-GCM عند ضبط مفتاح الأسرار؛ ودونه يرفض chatz حفظها. وفقدان المفتاح يجعلها غير قابلة للقراءة."
          },
          {
            "q": "ماذا تحوي السجلات؟",
            "a": "تقول صفحة الأمان إن chatz.log يسجّل دائماً بمستوى debug ويجب إبعاده عن أنظمة السجلات المشتركة لأن debug قد يتضمن الموجهات كاملة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يناسب chatz من يرتاح لاستخدام Docker ويريد دردشة صغيرة ذاتية الاستضافة له أو لمجموعة يثق بها، مع أدوات MCP ومخططات داخل الردود. والوثائق صريحة بشأن حدوده: أضف TLS وتقييد الدخول قبل أي وصول خارجي، ولا تضف إلا أوامر MCP موثوقة، ورتّب نسخك الاحتياطية بنفسك. إنه مشروع حديث بمشرف واحد، فمن يحتاج إلى دخول موحّد أو سجل طويل فلينظر في البدائل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[chatz: GitHub](https://github.com/psyb0t/chatz) — README والرخصة والميزات، قُرئت في 25 ديسمبر 2026",
          "[chatz: ملاحظات الأمان](https://psyb0t.github.io/chatz/security/)",
          "[CHANGELOG](https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md) — الإصدار 0.8.0 بتاريخ 16 نوفمبر 2026",
          "[Ciprian Mandache: chatz](https://ciprian.51k.eu/chatz-generative-ui-ai-chat) — وصف المطوّر",
          "[Docs](https://psyb0t.github.io/chatz/)",
          "[دليل البدء](https://psyb0t.github.io/chatz/getting-started/) و[النماذج](https://psyb0t.github.io/chatz/models/) و[استكشاف الأخطاء](https://psyb0t.github.io/chatz/troubleshooting/) و[الواجهة التوليدية](https://psyb0t.github.io/chatz/generative-ui/) — قُرئت في 2027-01-01."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Open WebUI](/ar/local-llms/open-webui-review) — واجهة دردشة ذاتية الاستضافة أوسع نطاقاً.",
          "[LibreChat](/ar/power-local-llm/librechat-review) — دردشة متعددة المزوّدين للفرق.",
          "[DEEIX Chat](/ar/power-local-llm/deeix-chat-review) — خيار آخر للدردشة ذاتية الاستضافة.",
          "[Local LLM Software Directory](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "chatz 리뷰: 답변에 차트를 그리는 셀프호스팅 AI 채팅",
    "seoTitle": "chatz 리뷰: 답변에 차트를 그리는 셀프호스팅 AI 채팅",
    "intro": "chatz는 Ciprian Mandache가 만든 셀프호스팅 AI 채팅 웹 앱으로, [Docker 이미지](https://github.com/psyb0t/chatz) 하나로 실행하며 설정한 모델 엔드포인트에 연결합니다. 이 리뷰는 저장소, 문서, 개발자의 글을 바탕으로 합니다.",
    "metaDescription": "chatz 리뷰: Docker 이미지 하나로 실행하는 셀프호스팅 AI 채팅으로, 답변에 차트와 표를 바로 그립니다. Ollama 연결 설정, 자주 하는 실수, 대안을 정리했습니다.",
    "twitterDescription": "chatz 리뷰: Docker 이미지 하나로 Ollama나 클라우드 API와 연결하고, 답변에 차트와 표를 그릴 수 있습니다.",
    "audience": "직접 AI 채팅을 운영하려는 분, chatz의 요구 사항과 사용자가 맡아야 할 보안 작업을 알고 싶은 분을 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chatz 리뷰",
    "targetKeywords": [
      "chatz 리뷰",
      "chatz 셀프호스팅 AI 채팅",
      "chatz docker",
      "chatz ollama",
      "psyb0t chatz",
      "MCP 셀프호스팅 채팅"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chatz는 문서에 따르면 답변 안에 실시간 차트, 표, 상태 패널을 그릴 수 있는 셀프호스팅 AI 채팅이며, Docker 이미지 하나로 실행합니다.** MIT 라이선스이고 모델을 직접 실행하지 않으며, Ollama 같은 OpenAI 호환 서버, Anthropic 또는 Z.ai를 지정해 사용합니다. **인터넷에 공개하기 전에 로그인 시도를 제한하는 TLS 리버스 프록시를 앞에 두세요. 보안 문서에 따르면 로그인 시도 제한이 없고 일반 HTTP로 제공합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "chatz로 무엇을 할 수 있나요?",
        "answer": "Docker 이미지 하나로 실행하는 셀프호스팅 채팅이며, 문서에 따르면 모델 답변 안에 실시간 차트, 표, 상태 패널을 그릴 수 있습니다. 외부에 열기 전에는 로그인 시도까지 제한하는 TLS 리버스 프록시가 필요합니다. 보안 문서에 로그인 제한이 없고 일반 HTTP로 제공한다고 나와 있기 때문입니다.",
        "bullets": [
          "문서의 실행 명령은 포트를 127.0.0.1에만 공개합니다.",
          "세션 쿠키에는 Secure 표시가 없습니다.",
          "지표와 프로파일링 포트(9091, 6060)에는 인증이 없습니다."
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
        "label": "chatz 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "chatz란?",
        "anchor": "what-is-chatz"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "chatz 설정 순서",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "chatz에서 로컬 모델 사용하기",
        "anchor": "local-models"
      },
      {
        "label": "chatz의 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "chatz는 대화를 사용자의 서버에 저장하고 각 프롬프트를 선택한 엔드포인트로 보내는 단일 컨테이너 웹 채팅입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하고 관리자 계정을 만든 뒤 모델 주소를 추가해 브라우저에서 대화합니다. 글이 기기 밖으로 나가는지는 그 주소에 달려 있습니다."
          }
        ],
        "items": [
          "최근 업데이트: 변경 기록에서 0.8.0 버전 날짜는 2026년 11월 16일이므로 방치 프로젝트 경고는 필요하지 않습니다.",
          "가격과 라이선스: 무료, MIT이며 출처에 유료 요금제는 없습니다.",
          "저장: 사용자 서버의 SQLite 또는 Postgres를 씁니다. chatz 자체는 백업하지 않습니다.",
          "추가 기능: MCP 도구, 그리고 26개 고정 구성 요소로 차트와 표를 그리는 답변."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "출처 기반 리뷰입니다. PromptQuorum은 설치, 벤치마크, 보안 감사를 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "chatz 설치 전에 확인할 점",
        "content": "**첫 실행 전에 문서에서 확인할 점이 네 가지 있습니다.**",
        "items": [
          "모델 주소: 컨테이너 안의 localhost는 보통 컨테이너 자신을 가리키므로, 문서의 Ollama 주소를 컨테이너에서 접근 가능한 주소로 바꿔야 할 수 있습니다(당사 해석). 모델 목록은 시작할 때만 읽습니다.",
          "MCP 명령: [보안 문서](https://psyb0t.github.io/chatz/security/)에 따르면 stdio 서버는 컨테이너 안에서 실행되며 모델 API 키가 있는 환경 변수를 읽을 수 있습니다.",
          "공동 사용: 채팅별 MCP 스위치는 선호 설정일 뿐 접근 제어가 아니며, 어느 사용자든 활성화된 서버를 켤 수 있습니다.",
          "삭제: [채팅 문서](https://psyb0t.github.io/chatz/chats/)에 따르면 삭제한 채팅은 숨겨지지만 데이터 행은 데이터베이스에 남습니다.",
          "대안: 더 크고 오래 쓰인 화면을 원하면 [Open WebUI](/ko/local-llms/open-webui-review) 또는 [LibreChat](/ko/power-local-llm/librechat-review)를 살펴보십시오."
        ],
        "note": "2026년 12월 25일에 읽은 chatz 문서 기준입니다."
      },
      "overview": {
        "id": "what-is-chatz",
        "title": "chatz란?",
        "content": [
          "**chatz는 웹 앱이 내장된 하나의 프로그램으로, 채팅과 API, 관리 화면이 같은 컨테이너에서 제공됩니다.** 개발자는 차트 그림을 붙이는 대신 답변 안에 실제 구성 요소를 그리는 채팅이라고 설명합니다.",
          "/setup에서 처음 만드는 계정이 관리자입니다. 다른 계정 생성과 MCP 서버 추가는 관리자만 할 수 있고, 각 채팅은 본인만 볼 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**chatz는 linux/amd64와 linux/arm64용 Docker 이미지 psyb0t/chatz로 배포됩니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳·내용"
        ],
        "rows": [
          {
            "항목": "Docker (SQLite)",
            "받는 곳·내용": "[시작 안내](https://psyb0t.github.io/chatz/getting-started/): 데이터 볼륨과 함께 docker run"
          },
          {
            "항목": "Docker Compose (Postgres)",
            "받는 곳·내용": "저장소를 복제한 뒤 docker compose up 실행"
          },
          {
            "항목": "웹사이트",
            "받는 곳·내용": "[개발자의 chatz 페이지](https://ciprian.51k.eu/chatz-generative-ui-ai-chat)"
          },
          {
            "항목": "소스 코드",
            "받는 곳·내용": "[github.com/psyb0t/chatz](https://github.com/psyb0t/chatz), MIT"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 곳·내용": "별도 페이지를 찾지 못했습니다"
          }
        ],
        "note": "터미널과 Docker가 필요합니다. 문서는 latest 대신 버전 번호 태그를 권합니다. 모델을 설정하지 않아도 앱은 시작됩니다."
      },
      "setup": {
        "id": "setup",
        "title": "chatz 설정 순서",
        "content": [
          "**이 순서는 [시작 안내](https://psyb0t.github.io/chatz/getting-started/)를 따릅니다. 명령은 줄인 것이며, 안내에는 읽기 전용과 자원 제한 옵션이 더 있습니다.**"
        ],
        "numberedItems": [
          "Docker를 설치한 뒤 `docker volume create chatz-data`를 실행합니다.",
          "`<tag>` 자리에 v0.8.0 같은 릴리스 태그를 넣어 chatz를 시작합니다: `docker run --name chatz --detach --publish 127.0.0.1:8080:8080 --env CHATZ_DB_DRIVER=sqlite --volume chatz-data:/data psyb0t/chatz:<tag> run`.",
          "http://localhost:8080/setup 을 열어 관리자 계정을 만듭니다. 첫 계정이 관리자입니다.",
          "`.env.example`을 `.env`로 복사하고 `CHATZ_UPSTREAMS`에 모델 서버를 지정한 뒤 `--env-file .env`를 추가해 컨테이너를 다시 만듭니다.",
          "자격 증명이 필요한 MCP 서버를 추가하기 전에 `CHATZ_SECRETS_KEY`를 설정합니다(`openssl rand -base64 32`)."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**플랫폼:** linux/amd64와 linux/arm64용 Docker 이미지.",
          "**예시 제한값:** 문서의 명령은 컨테이너를 메모리 512MB, CPU 1개로 제한합니다.",
          "**데이터베이스:** 컨테이너 하나라면 Docker 볼륨의 SQLite, 또는 Postgres.",
          "**모델:** chatz는 모델을 실행하지 않으므로 로컬 모델에 필요한 하드웨어는 모델 서버에 달려 있습니다."
        ],
        "note": "출처: [시작 안내](https://psyb0t.github.io/chatz/getting-started/)."
      },
      "localModels": {
        "id": "local-models",
        "title": "chatz에서 로컬 모델 사용하기",
        "content": [
          "**Ollama, vLLM 등 OpenAI 호환 서버는 `openai` 제공자를 쓰며, 키가 없는 서버는 키가 필요 없습니다.** `.env`에 한 줄을 넣으면 Ollama가 추가됩니다: `CHATZ_UPSTREAMS=[{\"name\":\"ollama\",\"provider\":\"openai\",\"baseUrl\":\"http://<host>:11434/v1\"}]`. `<host>`는 컨테이너에서 접근할 수 있는 주소로 바꿉니다.",
          "모델 목록은 시작할 때 읽으므로 변경한 뒤에는 chatz를 다시 시작합니다. 느린 로컬 모델이라면 문제 해결 문서는 `CHATZ_UPSTREAM_FIRST_TOKEN_TIMEOUT`(기본 45초)을 늘리라고 안내합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "chatz의 기능",
        "content": [
          "**아래 내용은 모두 문서에서 가져왔습니다.**"
        ],
        "items": [
          "**제공자.** OpenAI, Ollama나 vLLM 같은 호환 서버, Anthropic, Z.ai Coding Plan을 하나의 모델 목록에서 고릅니다.",
          "**채팅별 설정.** 시스템 프롬프트, 추론 강도, temperature 등이며 모델이 받는 항목만 표시됩니다.",
          "**기록 예산.** 프롬프트는 기본 10만 토큰까지이며 오래된 대화부터 제외됩니다.",
          "**중단된 답변.** 메시지는 스트리밍 전에 저장되고, 끊긴 답변은 표시되며 모델에 다시 보내지 않습니다.",
          "**데모 모드.** 정해진 일곱 개 입력에 모델 호출 없이 고정 답변을 돌려줍니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**모델 없이 차트 보기:** `CHATZ_SHOWCASE_MODE=true`로 시작하고 다음 문장을 그대로 보냅니다: “Show me what's happening across the production platform right now.”",
          "**작업별 설정:** 채팅마다 모델, 시스템 프롬프트, 온도를 따로 지정합니다.",
          "**도구 연결:** 관리자가 MCP 페이지에서 Claude 형식의 `.mcp.json` 파일을 가져옵니다.",
          "**프롬프트 크기 확인:** 모델 선택기 옆의 고리가 다음 턴이 기록 예산을 얼마나 쓰는지 보여 줍니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**`run` 빠뜨리기.** 컨테이너가 도움말만 출력하고 종료합니다.",
          "**모델 목록이 비어 있음.** `CHATZ_UPSTREAMS`, 기본 URL, 키를 확인하고 다시 시작합니다.",
          "**소유자가 다른 데이터 폴더 마운트.** 앱은 사용자 1000으로 실행됩니다. 이름 있는 볼륨을 쓰거나 `chown 1000:1000` 합니다.",
          "**리버스 프록시의 버퍼링.** 답변이 한꺼번에 도착하므로 `/api/v1/chats`의 버퍼링을 끕니다.",
          "**`CHATZ_SECRETS_KEY` 변경.** 저장한 MCP 자격 증명을 더는 읽을 수 없습니다."
        ],
        "note": "출처: [문제 해결 문서](https://psyb0t.github.io/chatz/troubleshooting/)."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Open WebUI](/ko/local-llms/open-webui-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "가격 / 라이선스": "무료 / 브랜드 조항이 있는 소스 공개",
            "핵심 차이": "문서 채팅이 내장된 더 큰 화면"
          },
          {
            "앱": "[LibreChat](/ko/power-local-llm/librechat-review)",
            "플랫폼": "웹(셀프호스팅)",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "팀 기능이 있는 멀티 제공자 채팅"
          }
        ],
        "note": "최신 조건은 각 프로젝트에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "클라우드 서비스 없이 chatz를 쓸 수 있습니까?",
            "a": "Ollama 같은 로컬 OpenAI 호환 서버만으로 구성할 수 있습니다. 오프라인 여부는 추가한 엔드포인트와 MCP 서버에 달려 있습니다."
          },
          {
            "q": "1인용 환경에서 로그인을 생략할 수 있습니까?",
            "a": "가능합니다. 비밀번호 없는 설정이 유일한 사용자를 자동 로그인합니다. 문서는 네트워크가 이미 접근을 제한하는 곳에서만 쓰도록 안내합니다."
          },
          {
            "q": "저장한 MCP 인증 정보는 암호화됩니까?",
            "a": "비밀 키를 설정하면 AES-256-GCM으로 암호화합니다. 키가 없으면 저장을 거부하며, 키를 잃으면 읽을 수 없습니다."
          },
          {
            "q": "로그에는 무엇이 남습니까?",
            "a": "보안 문서에 따르면 chatz.log는 항상 debug 수준으로 기록되며, debug 로그에는 전체 프롬프트가 포함될 수 있어 공유 로그 시스템에 보내지 말아야 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "chatz는 Docker에 익숙하고, 본인이나 신뢰하는 소수를 위한 작은 셀프호스팅 채팅에 MCP 도구와 답변 속 차트를 원하는 사람에게 맞습니다. 문서는 한계를 솔직하게 밝힙니다. 외부에 열기 전에 TLS와 로그인 제한을 더하고, 신뢰하는 MCP 명령만 추가하며, 백업은 직접 준비해야 합니다. 관리자 한 명의 신생 프로젝트이므로 SSO나 긴 이력이 필요하면 대안을 검토하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[chatz: GitHub](https://github.com/psyb0t/chatz) — README, 라이선스, 기능(2026년 12월 25일 확인)",
          "[chatz: 보안 문서](https://psyb0t.github.io/chatz/security/)",
          "[CHANGELOG](https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md) — 버전 0.8.0, 2026년 11월 16일",
          "[Ciprian Mandache: chatz](https://ciprian.51k.eu/chatz-generative-ui-ai-chat) — 개발자 설명",
          "[Docs](https://psyb0t.github.io/chatz/)",
          "[시작 안내](https://psyb0t.github.io/chatz/getting-started/), [모델](https://psyb0t.github.io/chatz/models/), [문제 해결](https://psyb0t.github.io/chatz/troubleshooting/), [생성형 UI](https://psyb0t.github.io/chatz/generative-ui/) — 2027-01-01 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Open WebUI](/ko/local-llms/open-webui-review) — 규모가 더 큰 셀프호스팅 채팅 화면.",
          "[LibreChat](/ko/power-local-llm/librechat-review) — 팀을 위한 멀티 제공자 채팅.",
          "[DEEIX Chat](/ko/power-local-llm/deeix-chat-review) — 또 다른 셀프호스팅 채팅.",
          "[Local LLM Software Directory](/ko/directory) — 로컬 AI 도구 목록."
        ]
      }
    }
  }
}
