// OpenAgent Review: self-hosted open-source AI assistant (single Go binary) with Ollama among 30+ providers
// Slug: openagent-review
// Facts read 2026-12-23 from the the-open-agent/openagent README, releases and GitHub API, openagentai.org and its docs. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest push 2026-12-19; latest tagged release 2.95.1 on 2026-10-05, 79 days before the check).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/openagent-review-hero-en.webp",
    "title": "OpenAgent Review: Self-Hosted AI Assistant with Ollama Support",
    "seoTitle": "OpenAgent Review: Self-Hosted AI Assistant for Ollama",
    "intro": "OpenAgent is an open-source AI assistant that you host yourself as a single program with a web interface. It combines a document knowledge base, browser and shell tools, MCP and more than 30 model providers including Ollama. This review covers installation, local models, data handling and alternatives.",
    "metaDescription": "OpenAgent is an Apache-2.0 self-hosted AI assistant in one binary: web UI, knowledge base, browser and shell tools, MCP and Ollama. Install and privacy.",
    "twitterDescription": "OpenAgent review: a self-hosted open-source AI assistant in one binary with Ollama among 30+ providers. Sources checked, not hands-on tested.",
    "audience": "People comfortable running a small self-hosted server who want one web assistant with a knowledge base, agent tools and a choice between local and cloud models.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openagent review",
    "targetKeywords": [
      "openagent review",
      "openagent ai",
      "openagent ollama",
      "self-hosted ai assistant",
      "open source ai agent single binary"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenAgent is an Apache-2.0 self-hosted AI assistant that ships as one binary and can use local models through Ollama, but it has no installer package and you must connect a model provider yourself.** The software is free; model usage is billed by the provider you pick, or costs only your own hardware when you run a local model. This review is based on the repository and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can OpenAgent use local models?",
        "answer": "It appears so. The README lists Ollama among its more than 30 model providers and mentions local embedding models; PromptQuorum did not test the connection.",
        "bullets": [
          "Free Apache-2.0 server for macOS, Linux and Windows (x86_64 and arm64), also as a Docker image.",
          "Browser use, web search, shell commands, Office files and MCP tools are built into the agent loop.",
          "PromptQuorum found no privacy policy or company details on the website, so treat its privacy wording as vendor claims."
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
        "label": "Get OpenAgent",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Setup",
        "anchor": "local-setup"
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
            "text": "OpenAgent is a self-hosted, open-source AI assistant that runs as one Go program with a web interface, a document knowledge base and agent tools."
          },
          {
            "type": "plain-terms",
            "text": "You run one file or Docker image on your own computer or server, open the web page, connect a model provider and then chat, upload documents or let the agent use tools."
          }
        ],
        "items": [
          "Install: a one-line script or raw binary from the releases page, no installer package; the web interface listens on port 14000.",
          "Models: more than 30 providers including Ollama; the knowledge base also needs an embedding model.",
          "Agent tools: browser control, web search, shell, Word, Excel and PowerPoint files and MCP servers.",
          "Team features: single sign-on, multi-tenant workspaces, audit logs and usage statistics per model and user.",
          "Latest tagged release 2.95.1 is from 5 October 2026; the repository still received commits on 19 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get OpenAgent",
        "content": [
          "**Run the install script for your system or start the Docker image, then open the web interface on port 14000 and connect a model provider.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[openagentai.org](https://www.openagentai.org)"
          },
          {
            "Item": "Documentation",
            "Link": "[OpenAgent documentation](https://www.openagentai.org/docs)"
          },
          {
            "Item": "Source code",
            "Link": "[OpenAgent on GitHub](https://github.com/the-open-agent/openagent)"
          },
          {
            "Item": "Releases",
            "Link": "[OpenAgent releases](https://github.com/the-open-agent/openagent/releases)"
          },
          {
            "Item": "Live demo",
            "Link": "[demo.openagentai.org](https://demo.openagentai.org)"
          }
        ],
        "note": "On macOS, Linux and WSL the README gives a `curl ... | bash` install script, on Windows a PowerShell script; you can also download a binary from the releases page or use the `casbin/openagent` Docker image. The 2.95.1 release ships raw binaries for macOS, Linux and Windows (x86_64 and arm64) plus checksums, no installer package. A fixed hardware minimum was not found; local models depend on your hardware."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "OpenAgent"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "OpenAgent": "2.95.1"
          },
          {
            "Attribute": "Last updated",
            "OpenAgent": "19 December 2026"
          },
          {
            "Attribute": "Licence",
            "OpenAgent": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "OpenAgent": "Windows, macOS, Linux, Docker"
          },
          {
            "Attribute": "Local models",
            "OpenAgent": "Ollama listed among 30+ providers"
          },
          {
            "Attribute": "Price",
            "OpenAgent": "Free (model usage billed by your provider)"
          },
          {
            "Attribute": "Company",
            "OpenAgent": "Not stated on the website"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What OpenAgent Does",
        "content": [
          "**OpenAgent is a self-hosted web assistant that combines language models, a document knowledge base and agent tools in one program.** The README describes it as a personal AI assistant built on LLMs, RAG and agent loops.",
          "Agents can drive a browser, search and fetch web pages, run shell commands, read and write Word, Excel and PowerPoint files and call MCP servers over SSE, stdio or streamable HTTP. Each tool call is shown step by step.",
          "For teams it adds single sign-on (OIDC, OAuth2, LDAP, SAML), isolated workspaces, audit logs, a workflow editor, scheduled jobs and token and cost statistics per model and user."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**Start OpenAgent, open the web page and add a model provider: pick Ollama or another local endpoint for local inference, or a cloud provider with your own API key.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Local models",
            "What the sources say": "Ollama is listed among the supported providers"
          },
          {
            "Item": "Cloud models",
            "What the sources say": "30+ providers, for example OpenAI, Anthropic Claude, Google Gemini, DeepSeek and Mistral"
          },
          {
            "Item": "Knowledge base",
            "What the sources say": "Uploaded documents are chunked and embedded; cloud or local embedding models"
          },
          {
            "Item": "Database",
            "What the sources say": "Embedded SQLite by default; MySQL optional"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**OpenAgent is self-hosted, so the server and its data run where you install them, but prompts still go to whichever model provider you connect.** The website says your data never leaves your infrastructure and that it can run air-gapped; PromptQuorum did not verify this or inspect network traffic."
        ],
        "items": [
          "With Ollama or another local endpoint, inference can stay on your own machine; with a cloud provider, prompts and any knowledge-base passages sent to the model go to that provider.",
          "The README and install documentation read by PromptQuorum contain no telemetry statement either way, and PromptQuorum found no privacy policy, terms or company address on the website.",
          "The agent tools can browse, run shell commands and edit Office files on the host, so run OpenAgent in a controlled environment such as a virtual machine or container and protect the web port with sign-in.",
          "The public demo is read-only and the playground resets its data every five minutes; do not enter real data there."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenAgent vs. Alternatives",
        "content": [
          "These are also assistants and agents you run yourself."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "OpenAgent",
            "Pick it when": "You want a web assistant with a knowledge base, browser and shell tools in one binary",
            "Price": "Free"
          },
          {
            "Tool": "[LobsterAI](/power-local-llm/lobsterai-review)",
            "Pick it when": "You want a desktop agent that edits Office files and controls the browser",
            "Price": "Free"
          },
          {
            "Tool": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Pick it when": "You want long-term memory and many chat-app channels",
            "Price": "Free"
          },
          {
            "Tool": "[Nanobot](/power-local-llm/nanobot-review)",
            "Pick it when": "You want a self-hosted agent with persistent memory and chat-app links",
            "Price": "Free"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving agent with persistent memory",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenAgent free?",
            "a": "The software is open source under Apache-2.0 and free to run. Model usage is billed by the provider you connect; a local model costs only your own hardware and power."
          },
          {
            "q": "Does it need an installer?",
            "a": "No. It is distributed as a single binary, installed by a script or downloaded from the releases page, and also as a Docker image. There is no installer package."
          },
          {
            "q": "Can I try it before installing?",
            "a": "Yes. The project runs a read-only live demo and a playground whose data resets every five minutes."
          },
          {
            "q": "Do I need an account?",
            "a": "The README describes a self-hosted server with its own sign-in layer and does not mention an account with the project; PromptQuorum did not check the first-run flow."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenAgent suits people who are comfortable running a self-hosted server and want one web assistant with a knowledge base, browser and shell tools and MCP in a single binary.",
          "The reservations: there is no installer package, a model provider must be configured first, PromptQuorum found no privacy policy or company details on the website, the latest tagged release is from 5 October 2026 and PromptQuorum did not test it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/the-open-agent/openagent#readme) — features, install commands, providers, demo.",
          "[Website](https://www.openagentai.org) — positioning, self-hosting and air-gap wording.",
          "[Documentation](https://www.openagentai.org/docs) — install and tutorials.",
          "[Releases](https://github.com/the-open-agent/openagent/releases) — version 2.95.1 and binaries."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LobsterAI Review](/power-local-llm/lobsterai-review) — a desktop agent for files and tasks.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime OpenAgent can use.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/openagent-review-hero-de.webp",
    "title": "OpenAgent Test: Selbst gehosteter KI-Assistent mit Ollama-Unterstützung",
    "seoTitle": "OpenAgent Test: Selbst gehosteter KI-Assistent mit Ollama",
    "intro": "OpenAgent ist ein quelloffener KI-Assistent, den Sie als einzelnes Programm mit Weboberfläche selbst betreiben. Er verbindet eine Dokumenten-Wissensbasis, Browser- und Shell-Werkzeuge, MCP und mehr als 30 Modellanbieter, darunter Ollama. Dieser Test zeigt Installation, lokale Modelle, Datenverarbeitung und Alternativen.",
    "metaDescription": "OpenAgent: selbst gehosteter KI-Assistent (Apache-2.0) in einer Datei mit Web-UI, Wissensbasis, Browser-/Shell-Tools, MCP und Ollama. Setup, Datenschutz.",
    "twitterDescription": "OpenAgent im Test: selbst gehosteter, quelloffener KI-Assistent in einer Binärdatei, Ollama unter 30+ Anbietern. Quellen geprüft, nicht selbst getestet.",
    "audience": "Menschen, die einen kleinen eigenen Server betreiben können und einen Web-Assistenten mit Wissensbasis, Agent-Werkzeugen und freier Wahl zwischen lokalen und Cloud-Modellen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openagent review",
    "targetKeywords": [
      "openagent test",
      "openagent ki",
      "openagent ollama",
      "selbst gehosteter ki assistent",
      "open source ki agent binärdatei"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenAgent ist ein selbst gehosteter KI-Assistent unter Apache-2.0, der als eine Binärdatei kommt und lokale Modelle über Ollama nutzen kann, aber ohne Installationspaket auskommen muss und einen selbst verbundenen Modellanbieter braucht.** Die Software ist kostenlos; die Modellnutzung rechnet der gewählte Anbieter ab, bei einem lokalen Modell fallen nur Kosten für die eigene Hardware an. Dieser Test stützt sich auf Repository und Website, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann OpenAgent lokale Modelle nutzen?",
        "answer": "Es sieht so aus. Das README nennt Ollama unter seinen mehr als 30 Modellanbietern und erwähnt lokale Embedding-Modelle; PromptQuorum hat die Anbindung nicht getestet.",
        "bullets": [
          "Kostenloser Apache-2.0-Server für macOS, Linux und Windows (x86_64 und arm64), auch als Docker-Image.",
          "Browser-Steuerung, Websuche, Shell-Befehle, Office-Dateien und MCP-Werkzeuge sind in die Agent-Schleife eingebaut.",
          "PromptQuorum fand auf der Website weder Datenschutzerklärung noch Firmenangaben; Datenschutzaussagen dort sind daher Herstellerangaben."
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
        "label": "OpenAgent holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Einrichtung",
        "anchor": "local-setup"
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
            "text": "OpenAgent ist ein selbst gehosteter, quelloffener KI-Assistent, der als ein Go-Programm mit Weboberfläche, Dokumenten-Wissensbasis und Agent-Werkzeugen läuft."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten eine Datei oder ein Docker-Image auf Ihrem Rechner oder Server, öffnen die Webseite, verbinden einen Modellanbieter und chatten dann, laden Dokumente hoch oder lassen den Agenten Werkzeuge nutzen."
          }
        ],
        "items": [
          "Installation: ein Einzeiler-Skript oder die rohe Binärdatei von der Releases-Seite, kein Installationspaket; die Weboberfläche lauscht auf Port 14000.",
          "Modelle: mehr als 30 Anbieter, darunter Ollama; die Wissensbasis braucht zusätzlich ein Embedding-Modell.",
          "Agent-Werkzeuge: Browser-Steuerung, Websuche, Shell, Word-, Excel- und PowerPoint-Dateien sowie MCP-Server.",
          "Team-Funktionen: Single Sign-on, mandantenfähige Arbeitsbereiche, Audit-Logs und Nutzungsstatistiken pro Modell und Nutzer.",
          "Das jüngste getaggte Release 2.95.1 stammt vom 5. Oktober 2026; im Repository gab es am 19. Dezember 2026 weiter Commits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenAgent herunterladen",
        "content": [
          "**Führen Sie das Installationsskript für Ihr System aus oder starten Sie das Docker-Image, öffnen Sie dann die Weboberfläche auf Port 14000 und verbinden Sie einen Modellanbieter.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[openagentai.org](https://www.openagentai.org)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[OpenAgent-Dokumentation](https://www.openagentai.org/docs)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[OpenAgent auf GitHub](https://github.com/the-open-agent/openagent)"
          },
          {
            "Angebot": "Releases",
            "Link": "[OpenAgent-Releases](https://github.com/the-open-agent/openagent/releases)"
          },
          {
            "Angebot": "Live-Demo",
            "Link": "[demo.openagentai.org](https://demo.openagentai.org)"
          }
        ],
        "note": "Unter macOS, Linux und WSL nennt das README ein Installationsskript per `curl ... | bash`, unter Windows ein PowerShell-Skript; alternativ laden Sie eine Binärdatei von der Releases-Seite oder nutzen das Docker-Image `casbin/openagent`. Das Release 2.95.1 enthält rohe Binärdateien für macOS, Linux und Windows (x86_64 und arm64) samt Prüfsummen, kein Installationspaket. Eine feste Hardware-Mindestanforderung wurde nicht gefunden; lokale Modelle hängen von Ihrer Hardware ab."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "OpenAgent"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "OpenAgent": "2.95.1"
          },
          {
            "Merkmal": "Letztes Update",
            "OpenAgent": "19. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "OpenAgent": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "OpenAgent": "Windows, macOS, Linux, Docker"
          },
          {
            "Merkmal": "Lokale Modelle",
            "OpenAgent": "Ollama unter 30+ Anbietern gelistet"
          },
          {
            "Merkmal": "Preis",
            "OpenAgent": "Kostenlos (Modellnutzung beim Anbieter)"
          },
          {
            "Merkmal": "Firma",
            "OpenAgent": "Auf der Website nicht genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was OpenAgent macht",
        "content": [
          "**OpenAgent ist ein selbst gehosteter Web-Assistent, der Sprachmodelle, eine Dokumenten-Wissensbasis und Agent-Werkzeuge in einem Programm verbindet.** Das README beschreibt ihn als persönlichen KI-Assistenten auf Basis von LLMs, RAG und Agent-Schleifen.",
          "Agenten können einen Browser steuern, Webseiten suchen und abrufen, Shell-Befehle ausführen, Word-, Excel- und PowerPoint-Dateien lesen und schreiben und MCP-Server über SSE, stdio oder Streamable HTTP aufrufen. Jeder Werkzeugaufruf wird Schritt für Schritt angezeigt.",
          "Für Teams kommen Single Sign-on (OIDC, OAuth2, LDAP, SAML), getrennte Arbeitsbereiche, Audit-Logs, ein Workflow-Editor, geplante Jobs sowie Token- und Kostenstatistiken pro Modell und Nutzer hinzu."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Starten Sie OpenAgent, öffnen Sie die Webseite und fügen Sie einen Modellanbieter hinzu: Ollama oder einen anderen lokalen Endpunkt für lokale Inferenz oder einen Cloud-Anbieter mit eigenem API-Schlüssel.**"
        ],
        "columns": [
          "Bereich",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Bereich": "Lokale Modelle",
            "Das sagen die Quellen": "Ollama ist unter den unterstützten Anbietern gelistet"
          },
          {
            "Bereich": "Cloud-Modelle",
            "Das sagen die Quellen": "Über 30 Anbieter, zum Beispiel OpenAI, Anthropic Claude, Google Gemini, DeepSeek und Mistral"
          },
          {
            "Bereich": "Wissensbasis",
            "Das sagen die Quellen": "Hochgeladene Dokumente werden zerlegt und eingebettet; Cloud- oder lokale Embedding-Modelle"
          },
          {
            "Bereich": "Datenbank",
            "Das sagen die Quellen": "Standardmäßig eingebettetes SQLite; MySQL optional"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**OpenAgent wird selbst gehostet, daher laufen Server und Daten dort, wo Sie es installieren, doch Prompts gehen weiterhin an den Modellanbieter, den Sie anbinden.** Laut Website verlassen Ihre Daten nie Ihre Infrastruktur und der Betrieb ohne Netzanbindung ist möglich; PromptQuorum hat das nicht überprüft und den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Mit Ollama oder einem anderen lokalen Endpunkt kann die Inferenz auf Ihrem eigenen Rechner bleiben; bei einem Cloud-Anbieter gehen Prompts und mitgesendete Passagen der Wissensbasis an diesen Anbieter.",
          "README und Installationsdokumentation, die PromptQuorum gelesen hat, enthalten keine Aussage zu Telemetrie, weder dafür noch dagegen, und PromptQuorum fand auf der Website weder Datenschutzerklärung noch Nutzungsbedingungen noch Firmenadresse.",
          "Die Agent-Werkzeuge können im Browser surfen, Shell-Befehle ausführen und Office-Dateien auf dem Host bearbeiten; betreiben Sie OpenAgent daher in einer kontrollierten Umgebung wie einer virtuellen Maschine oder einem Container und schützen Sie den Web-Port mit einer Anmeldung.",
          "Die öffentliche Demo ist schreibgeschützt, und der Playground setzt seine Daten alle fünf Minuten zurück; geben Sie dort keine echten Daten ein."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenAgent im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge sind Assistenten und Agenten zum Selbstbetrieb."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "OpenAgent",
            "Sinnvoll, wenn": "Sie wollen einen Web-Assistenten mit Wissensbasis, Browser- und Shell-Werkzeugen in einer Binärdatei",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LobsterAI](/de/power-local-llm/lobsterai-review)",
            "Sinnvoll, wenn": "Sie wollen einen Desktop-Agenten, der Office-Dateien bearbeitet und den Browser steuert",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Sinnvoll, wenn": "Sie wollen Langzeitgedächtnis und viele Chat-Kanäle",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Nanobot](/de/power-local-llm/nanobot-review)",
            "Sinnvoll, wenn": "Sie wollen einen selbst gehosteten Agenten mit dauerhaftem Gedächtnis und Chat-App-Anbindung",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Sinnvoll, wenn": "Sie wollen einen selbstverbessernden Agenten mit dauerhaftem Gedächtnis",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenAgent kostenlos?",
            "a": "Die Software ist quelloffen unter Apache-2.0 und kostenlos zu betreiben. Die Modellnutzung rechnet der angebundene Anbieter ab; ein lokales Modell kostet nur Ihre eigene Hardware und den Strom."
          },
          {
            "q": "Braucht es einen Installer?",
            "a": "Nein. Es wird als einzelne Binärdatei verteilt, per Skript installiert oder von der Releases-Seite geladen, außerdem als Docker-Image. Ein Installationspaket gibt es nicht."
          },
          {
            "q": "Kann ich es vor der Installation ausprobieren?",
            "a": "Ja. Das Projekt betreibt eine schreibgeschützte Live-Demo und einen Playground, dessen Daten alle fünf Minuten zurückgesetzt werden."
          },
          {
            "q": "Brauche ich ein Konto?",
            "a": "Das README beschreibt einen selbst gehosteten Server mit eigener Anmeldeschicht und erwähnt kein Konto beim Projekt; PromptQuorum hat den Ablauf beim ersten Start nicht geprüft."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "OpenAgent eignet sich für Menschen, die einen selbst gehosteten Server betreiben können und einen Web-Assistenten mit Wissensbasis, Browser- und Shell-Werkzeugen und MCP in einer Binärdatei wollen.",
          "Die Vorbehalte: Es gibt kein Installationspaket, zuerst muss ein Modellanbieter eingerichtet werden, PromptQuorum fand auf der Website weder Datenschutzerklärung noch Firmenangaben, das jüngste getaggte Release stammt vom 5. Oktober 2026, und PromptQuorum hat die Software nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/the-open-agent/openagent#readme) — Funktionen, Installationsbefehle, Anbieter, Demo.",
          "[Website](https://www.openagentai.org) — Positionierung, Selbsthosting und Aussagen zum Betrieb ohne Netz.",
          "[Dokumentation](https://www.openagentai.org/docs) — Installation und Tutorials.",
          "[Releases](https://github.com/the-open-agent/openagent/releases) — Version 2.95.1 und Binärdateien."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LobsterAI Test](/de/power-local-llm/lobsterai-review) — ein Desktop-Agent für Dateien und Aufgaben.",
          "[Ollama Test](/de/power-local-llm/ollama-review) — eine Laufzeit, die OpenAgent nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/openagent-review-hero-es.webp",
    "title": "OpenAgent: reseña del asistente de IA autoalojado compatible con Ollama",
    "seoTitle": "OpenAgent: reseña del asistente de IA autoalojado",
    "intro": "OpenAgent es un asistente de IA de código abierto que alojas tú mismo como un único programa con interfaz web. Reúne una base de conocimiento de documentos, herramientas de navegador y shell, MCP y más de 30 proveedores de modelos, entre ellos Ollama. Esta reseña cubre instalación, modelos locales, tratamiento de datos y alternativas.",
    "metaDescription": "OpenAgent: asistente de IA autoalojado Apache-2.0 en un binario, con interfaz web, base de conocimiento, herramientas de navegador y shell, MCP y Ollama.",
    "twitterDescription": "Reseña de OpenAgent: asistente de IA autoalojado y de código abierto en un binario, con Ollama entre más de 30 proveedores. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas que se manejan con un pequeño servidor propio y quieren un asistente web con base de conocimiento, herramientas de agente y la opción de modelos locales o en la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openagent review",
    "targetKeywords": [
      "openagent reseña",
      "openagent ia",
      "openagent ollama",
      "asistente ia autoalojado",
      "agente ia código abierto binario"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenAgent es un asistente de IA autoalojado con licencia Apache-2.0 que se distribuye como un solo binario y puede usar modelos locales con Ollama, pero no tiene paquete instalador y tú debes conectar un proveedor de modelos.** El software es gratuito; el uso de modelos lo factura el proveedor que elijas y, con un modelo local, solo cuesta tu propio hardware. Esta reseña se basa en el repositorio y el sitio web, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede OpenAgent usar modelos locales?",
        "answer": "Parece que sí. El README incluye Ollama entre sus más de 30 proveedores de modelos y menciona modelos de embeddings locales; PromptQuorum no probó la conexión.",
        "bullets": [
          "Servidor gratuito Apache-2.0 para macOS, Linux y Windows (x86_64 y arm64), también como imagen de Docker.",
          "Navegador, búsqueda web, comandos de shell, archivos de Office y herramientas MCP están integrados en el bucle del agente.",
          "PromptQuorum no encontró en el sitio web política de privacidad ni datos de la empresa, así que sus textos sobre privacidad son afirmaciones del proveedor."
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
        "label": "Conseguir OpenAgent",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y configuración local",
        "anchor": "local-setup"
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
        "label": "FAQ",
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
            "text": "OpenAgent es un asistente de IA autoalojado y de código abierto que funciona como un programa en Go con interfaz web, base de conocimiento de documentos y herramientas de agente."
          },
          {
            "type": "plain-terms",
            "text": "Ejecutas un archivo o una imagen de Docker en tu ordenador o servidor, abres la página web, conectas un proveedor de modelos y después chateas, subes documentos o dejas que el agente use herramientas."
          }
        ],
        "items": [
          "Instalación: un script de una línea o el binario sin empaquetar de la página de releases, sin paquete instalador; la interfaz web escucha en el puerto 14000.",
          "Modelos: más de 30 proveedores, entre ellos Ollama; la base de conocimiento necesita además un modelo de embeddings.",
          "Herramientas del agente: control del navegador, búsqueda web, shell, archivos de Word, Excel y PowerPoint, y servidores MCP.",
          "Funciones de equipo: inicio de sesión único, espacios de trabajo multiinquilino, registros de auditoría y estadísticas de uso por modelo y usuario.",
          "La última versión etiquetada, 2.95.1, es del 5 de octubre de 2026; el repositorio siguió recibiendo commits el 19 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir OpenAgent",
        "content": [
          "**Ejecuta el script de instalación de tu sistema o inicia la imagen de Docker, abre la interfaz web en el puerto 14000 y conecta un proveedor de modelos.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[openagentai.org](https://www.openagentai.org)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de OpenAgent](https://www.openagentai.org/docs)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[OpenAgent en GitHub](https://github.com/the-open-agent/openagent)"
          },
          {
            "Elemento": "Releases",
            "Enlace": "[Releases de OpenAgent](https://github.com/the-open-agent/openagent/releases)"
          },
          {
            "Elemento": "Demo en vivo",
            "Enlace": "[demo.openagentai.org](https://demo.openagentai.org)"
          }
        ],
        "note": "En macOS, Linux y WSL el README ofrece un script de instalación con `curl ... | bash`, en Windows un script de PowerShell; también puedes descargar un binario de la página de releases o usar la imagen de Docker `casbin/openagent`. La versión 2.95.1 incluye binarios sin empaquetar para macOS, Linux y Windows (x86_64 y arm64) y sumas de comprobación, pero ningún paquete instalador. No se encontró un mínimo de hardware fijo; los modelos locales dependen de tu equipo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "OpenAgent"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "OpenAgent": "2.95.1"
          },
          {
            "Atributo": "Última actualización",
            "OpenAgent": "19 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "OpenAgent": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "OpenAgent": "Windows, macOS, Linux, Docker"
          },
          {
            "Atributo": "Modelos locales",
            "OpenAgent": "Ollama entre más de 30 proveedores"
          },
          {
            "Atributo": "Precio",
            "OpenAgent": "Gratis (el uso de modelos lo factura tu proveedor)"
          },
          {
            "Atributo": "Empresa",
            "OpenAgent": "No se indica en el sitio web"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace OpenAgent",
        "content": [
          "**OpenAgent es un asistente web autoalojado que combina modelos de lenguaje, una base de conocimiento de documentos y herramientas de agente en un solo programa.** El README lo describe como un asistente de IA personal basado en LLM, RAG y bucles de agente.",
          "Los agentes pueden manejar un navegador, buscar y descargar páginas web, ejecutar comandos de shell, leer y escribir archivos de Word, Excel y PowerPoint y llamar a servidores MCP por SSE, stdio o HTTP en streaming. Cada llamada a una herramienta se muestra paso a paso.",
          "Para equipos añade inicio de sesión único (OIDC, OAuth2, LDAP, SAML), espacios de trabajo aislados, registros de auditoría, un editor de flujos de trabajo, tareas programadas y estadísticas de tokens y costes por modelo y usuario."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Inicia OpenAgent, abre la página web y añade un proveedor de modelos: elige Ollama u otro endpoint local para inferencia local, o un proveedor en la nube con tu propia clave de API.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Modelos locales",
            "Lo que dicen las fuentes": "Ollama figura entre los proveedores compatibles"
          },
          {
            "Elemento": "Modelos en la nube",
            "Lo que dicen las fuentes": "Más de 30 proveedores, por ejemplo OpenAI, Anthropic Claude, Google Gemini, DeepSeek y Mistral"
          },
          {
            "Elemento": "Base de conocimiento",
            "Lo que dicen las fuentes": "Los documentos subidos se dividen y se convierten en embeddings; modelos de embeddings locales o en la nube"
          },
          {
            "Elemento": "Base de datos",
            "Lo que dicen las fuentes": "SQLite integrada por defecto; MySQL opcional"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**OpenAgent se autoaloja, así que el servidor y sus datos están donde lo instales, pero los prompts siguen yendo al proveedor de modelos que conectes.** El sitio web afirma que tus datos nunca salen de tu infraestructura y que puede funcionar sin conexión a redes externas; PromptQuorum no lo verificó ni inspeccionó el tráfico de red."
        ],
        "items": [
          "Con Ollama u otro endpoint local, la inferencia puede quedarse en tu equipo; con un proveedor en la nube, los prompts y los fragmentos de la base de conocimiento enviados al modelo van a ese proveedor.",
          "El README y la documentación de instalación que leyó PromptQuorum no contienen ninguna declaración sobre telemetría, ni a favor ni en contra, y PromptQuorum no encontró en el sitio web política de privacidad, términos ni dirección de la empresa.",
          "Las herramientas del agente pueden navegar, ejecutar comandos de shell y editar archivos de Office en el equipo anfitrión, así que ejecuta OpenAgent en un entorno controlado, como una máquina virtual o un contenedor, y protege el puerto web con inicio de sesión.",
          "La demo pública es de solo lectura y el playground restablece sus datos cada cinco minutos; no introduzcas datos reales allí."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenAgent frente a alternativas",
        "content": [
          "Estas herramientas también son asistentes y agentes que ejecutas tú mismo."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "OpenAgent",
            "Elígela si": "Quieres un asistente web con base de conocimiento y herramientas de navegador y shell en un solo binario",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LobsterAI](/es/power-local-llm/lobsterai-review)",
            "Elígela si": "Quieres un agente de escritorio que edite archivos de Office y controle el navegador",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Elígela si": "Quieres memoria a largo plazo y muchos canales de chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Nanobot](/es/power-local-llm/nanobot-review)",
            "Elígela si": "Quieres un agente autoalojado con memoria persistente y enlaces a apps de chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente que se automejora con memoria persistente",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenAgent es gratis?",
            "a": "El software es de código abierto con licencia Apache-2.0 y gratuito de ejecutar. El uso de modelos lo factura el proveedor que conectes; un modelo local solo cuesta tu propio hardware y la electricidad."
          },
          {
            "q": "¿Necesita un instalador?",
            "a": "No. Se distribuye como un solo binario, que se instala con un script o se descarga de la página de releases, y también como imagen de Docker. No hay paquete instalador."
          },
          {
            "q": "¿Puedo probarlo antes de instalarlo?",
            "a": "Sí. El proyecto mantiene una demo en vivo de solo lectura y un playground cuyos datos se restablecen cada cinco minutos."
          },
          {
            "q": "¿Necesito una cuenta?",
            "a": "El README describe un servidor autoalojado con su propia capa de inicio de sesión y no menciona ninguna cuenta con el proyecto; PromptQuorum no revisó el flujo del primer arranque."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "OpenAgent encaja con quien se maneja con un servidor autoalojado y quiere un asistente web con base de conocimiento, herramientas de navegador y shell y MCP en un solo binario.",
          "Las reservas: no hay paquete instalador, primero hay que configurar un proveedor de modelos, PromptQuorum no encontró en el sitio web política de privacidad ni datos de la empresa, la última versión etiquetada es del 5 de octubre de 2026 y PromptQuorum no lo probó."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/the-open-agent/openagent#readme) — funciones, comandos de instalación, proveedores, demo.",
          "[Sitio web](https://www.openagentai.org) — posicionamiento, autoalojamiento y menciones al uso sin conexión.",
          "[Documentación](https://www.openagentai.org/docs) — instalación y tutoriales.",
          "[Releases](https://github.com/the-open-agent/openagent/releases) — versión 2.95.1 y binarios."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de LobsterAI](/es/power-local-llm/lobsterai-review) — un agente de escritorio para archivos y tareas.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime que OpenAgent puede usar.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/openagent-review-hero-fr.webp",
    "title": "Test d’OpenAgent : assistant d’IA auto-hébergé compatible Ollama",
    "seoTitle": "Test d’OpenAgent : assistant d’IA auto-hébergé, Ollama",
    "intro": "OpenAgent est un assistant d’IA open source que vous hébergez vous-même, sous la forme d’un seul programme avec interface web. Il réunit une base de connaissances documentaire, des outils navigateur et shell, MCP et plus de 30 fournisseurs de modèles, dont Ollama. Ce test couvre l’installation, les modèles locaux, le traitement des données et les alternatives.",
    "metaDescription": "OpenAgent : assistant d’IA auto-hébergé Apache-2.0 en un binaire, avec interface web, base de connaissances, outils navigateur et shell, MCP et Ollama.",
    "twitterDescription": "Test d’OpenAgent : assistant d’IA open source auto-hébergé en un binaire, Ollama parmi plus de 30 fournisseurs. Sources vérifiées, sans test pratique.",
    "audience": "Les personnes à l’aise avec un petit serveur personnel qui veulent un assistant web avec base de connaissances, outils d’agent et le choix entre modèles locaux et cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openagent review",
    "targetKeywords": [
      "test openagent",
      "openagent ia",
      "openagent ollama",
      "assistant ia auto-hébergé",
      "agent ia open source binaire unique"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenAgent est un assistant d’IA auto-hébergé sous licence Apache-2.0, livré en un seul binaire et capable d’utiliser des modèles locaux via Ollama, mais sans paquet d’installation et avec un fournisseur de modèles à connecter vous-même.** Le logiciel est gratuit ; l’usage des modèles est facturé par le fournisseur choisi, ou ne coûte que votre matériel avec un modèle local. Ce test repose sur le dépôt et le site web, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenAgent peut-il utiliser des modèles locaux ?",
        "answer": "Il semble que oui. Le README cite Ollama parmi ses plus de 30 fournisseurs de modèles et mentionne des modèles d’embeddings locaux ; PromptQuorum n’a pas testé la connexion.",
        "bullets": [
          "Serveur gratuit sous Apache-2.0 pour macOS, Linux et Windows (x86_64 et arm64), aussi en image Docker.",
          "Navigation web, recherche, commandes shell, fichiers Office et outils MCP sont intégrés à la boucle de l’agent.",
          "PromptQuorum n’a trouvé sur le site ni politique de confidentialité ni coordonnées de l’entreprise ; ses formulations sur la vie privée sont donc des déclarations du fournisseur."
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
        "label": "Obtenir OpenAgent",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et installation locale",
        "anchor": "local-setup"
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
        "label": "Lectures associées",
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
            "text": "OpenAgent est un assistant d’IA open source auto-hébergé qui fonctionne comme un programme Go avec interface web, base de connaissances documentaire et outils d’agent."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un fichier ou une image Docker sur votre ordinateur ou serveur, ouvrez la page web, connectez un fournisseur de modèles, puis discutez, importez des documents ou laissez l’agent utiliser des outils."
          }
        ],
        "items": [
          "Installation : un script d’une ligne ou le binaire brut de la page des releases, sans paquet d’installation ; l’interface web écoute sur le port 14000.",
          "Modèles : plus de 30 fournisseurs dont Ollama ; la base de connaissances exige aussi un modèle d’embeddings.",
          "Outils d’agent : pilotage du navigateur, recherche web, shell, fichiers Word, Excel et PowerPoint, et serveurs MCP.",
          "Fonctions d’équipe : authentification unique, espaces de travail multi-locataires, journaux d’audit et statistiques d’usage par modèle et par utilisateur.",
          "La dernière version étiquetée, 2.95.1, date du 5 octobre 2026 ; le dépôt recevait encore des commits le 19 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir OpenAgent",
        "content": [
          "**Exécutez le script d’installation de votre système ou démarrez l’image Docker, puis ouvrez l’interface web sur le port 14000 et connectez un fournisseur de modèles.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[openagentai.org](https://www.openagentai.org)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation d’OpenAgent](https://www.openagentai.org/docs)"
          },
          {
            "Élément": "Code source",
            "Lien": "[OpenAgent sur GitHub](https://github.com/the-open-agent/openagent)"
          },
          {
            "Élément": "Releases",
            "Lien": "[Releases d’OpenAgent](https://github.com/the-open-agent/openagent/releases)"
          },
          {
            "Élément": "Démo en ligne",
            "Lien": "[demo.openagentai.org](https://demo.openagentai.org)"
          }
        ],
        "note": "Sous macOS, Linux et WSL, le README donne un script d’installation `curl ... | bash`, sous Windows un script PowerShell ; vous pouvez aussi télécharger un binaire depuis la page des releases ou utiliser l’image Docker `casbin/openagent`. La version 2.95.1 fournit des binaires bruts pour macOS, Linux et Windows (x86_64 et arm64) avec des sommes de contrôle, mais aucun paquet d’installation. Aucune configuration minimale n’a été trouvée ; les modèles locaux dépendent de votre matériel."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "OpenAgent"
        ],
        "rows": [
          {
            "Critère": "Version",
            "OpenAgent": "2.95.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "OpenAgent": "19 décembre 2026"
          },
          {
            "Critère": "Licence",
            "OpenAgent": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "OpenAgent": "Windows, macOS, Linux, Docker"
          },
          {
            "Critère": "Modèles locaux",
            "OpenAgent": "Ollama parmi plus de 30 fournisseurs"
          },
          {
            "Critère": "Prix",
            "OpenAgent": "Gratuit (usage des modèles facturé par votre fournisseur)"
          },
          {
            "Critère": "Société",
            "OpenAgent": "Non indiquée sur le site"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait OpenAgent",
        "content": [
          "**OpenAgent est un assistant web auto-hébergé qui associe modèles de langage, base de connaissances documentaire et outils d’agent dans un seul programme.** Le README le décrit comme un assistant d’IA personnel fondé sur les LLM, le RAG et des boucles d’agent.",
          "Les agents peuvent piloter un navigateur, chercher et récupérer des pages web, exécuter des commandes shell, lire et écrire des fichiers Word, Excel et PowerPoint et appeler des serveurs MCP en SSE, stdio ou HTTP streamable. Chaque appel d’outil s’affiche pas à pas.",
          "Pour les équipes, il ajoute l’authentification unique (OIDC, OAuth2, LDAP, SAML), des espaces de travail isolés, des journaux d’audit, un éditeur de workflows, des tâches planifiées et des statistiques de jetons et de coûts par modèle et par utilisateur."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et installation locale",
        "content": [
          "**Démarrez OpenAgent, ouvrez la page web et ajoutez un fournisseur de modèles : Ollama ou un autre point d’accès local pour l’inférence locale, ou un fournisseur cloud avec votre propre clé d’API.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Modèles locaux",
            "Ce que disent les sources": "Ollama figure parmi les fournisseurs pris en charge"
          },
          {
            "Élément": "Modèles cloud",
            "Ce que disent les sources": "Plus de 30 fournisseurs, par exemple OpenAI, Anthropic Claude, Google Gemini, DeepSeek et Mistral"
          },
          {
            "Élément": "Base de connaissances",
            "Ce que disent les sources": "Les documents importés sont découpés et vectorisés ; modèles d’embeddings cloud ou locaux"
          },
          {
            "Élément": "Base de données",
            "Ce que disent les sources": "SQLite intégrée par défaut ; MySQL en option"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**OpenAgent est auto-hébergé : le serveur et ses données se trouvent là où vous l’installez, mais les prompts partent toujours vers le fournisseur de modèles que vous connectez.** Le site affirme que vos données ne quittent jamais votre infrastructure et qu’il peut fonctionner sans accès réseau externe ; PromptQuorum ne l’a pas vérifié et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Avec Ollama ou un autre point d’accès local, l’inférence peut rester sur votre machine ; avec un fournisseur cloud, les prompts et les passages de la base de connaissances envoyés au modèle vont chez ce fournisseur.",
          "Le README et la documentation d’installation lus par PromptQuorum ne contiennent aucune déclaration sur la télémétrie, ni dans un sens ni dans l’autre, et PromptQuorum n’a trouvé sur le site ni politique de confidentialité, ni conditions, ni adresse d’entreprise.",
          "Les outils d’agent peuvent naviguer, exécuter des commandes shell et modifier des fichiers Office sur l’hôte ; exécutez donc OpenAgent dans un environnement contrôlé, comme une machine virtuelle ou un conteneur, et protégez le port web par une authentification.",
          "La démo publique est en lecture seule et le playground réinitialise ses données toutes les cinq minutes ; n’y saisissez pas de données réelles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenAgent face aux alternatives",
        "content": [
          "Ces outils sont aussi des assistants et des agents que vous exécutez vous-même."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "OpenAgent",
            "À choisir si": "Vous voulez un assistant web avec base de connaissances et outils navigateur et shell en un seul binaire",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LobsterAI](/fr/power-local-llm/lobsterai-review)",
            "À choisir si": "Vous voulez un agent de bureau qui modifie des fichiers Office et pilote le navigateur",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "À choisir si": "Vous voulez une mémoire à long terme et de nombreux canaux de messagerie",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Nanobot](/fr/power-local-llm/nanobot-review)",
            "À choisir si": "Vous voulez un agent auto-hébergé avec mémoire persistante et liens vers des applis de chat",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent qui s’améliore seul, avec mémoire persistante",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenAgent est-il gratuit ?",
            "a": "Le logiciel est open source sous Apache-2.0 et gratuit à exécuter. L’usage des modèles est facturé par le fournisseur connecté ; un modèle local ne coûte que votre matériel et l’électricité."
          },
          {
            "q": "Faut-il un installeur ?",
            "a": "Non. Il est distribué comme un seul binaire, installé par un script ou téléchargé depuis la page des releases, ainsi que sous forme d’image Docker. Il n’existe pas de paquet d’installation."
          },
          {
            "q": "Puis-je l’essayer avant de l’installer ?",
            "a": "Oui. Le projet propose une démo en ligne en lecture seule et un playground dont les données sont réinitialisées toutes les cinq minutes."
          },
          {
            "q": "Faut-il un compte ?",
            "a": "Le README décrit un serveur auto-hébergé avec sa propre couche d’authentification et ne mentionne aucun compte auprès du projet ; PromptQuorum n’a pas vérifié le déroulement du premier lancement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenAgent convient à ceux qui savent gérer un serveur auto-hébergé et veulent un assistant web avec base de connaissances, outils navigateur et shell et MCP en un seul binaire.",
          "Les réserves : pas de paquet d’installation, un fournisseur de modèles à configurer d’abord, ni politique de confidentialité ni coordonnées d’entreprise trouvées sur le site, une dernière version étiquetée datant du 5 octobre 2026, et aucun essai par PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/the-open-agent/openagent#readme) — fonctions, commandes d’installation, fournisseurs, démo.",
          "[Site web](https://www.openagentai.org) — positionnement, auto-hébergement et mentions du mode hors réseau.",
          "[Documentation](https://www.openagentai.org/docs) — installation et tutoriels.",
          "[Releases](https://github.com/the-open-agent/openagent/releases) — version 2.95.1 et binaires."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de LobsterAI](/fr/power-local-llm/lobsterai-review) — un agent de bureau pour fichiers et tâches.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime qu’OpenAgent peut utiliser.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/openagent-review-hero-ja.webp",
    "title": "OpenAgentレビュー：Ollama対応の自己ホスト型AIアシスタント",
    "seoTitle": "OpenAgentレビュー：自己ホスト型AIアシスタント",
    "intro": "OpenAgentは、Web画面付きの単一プログラムとして自分で動かせるオープンソースのAIアシスタントです。文書ナレッジベース、ブラウザとシェルの操作、MCP、Ollamaを含む30以上のモデル提供元をまとめています。このレビューでは導入、ローカルモデル、データの扱い、代替候補を扱います。",
    "metaDescription": "OpenAgentはApache-2.0の自己ホスト型AIアシスタントで、単一バイナリで動作します。Web画面、ナレッジベース、ブラウザ・シェル操作、MCP、Ollamaに対応。導入とプライバシーを解説します。",
    "twitterDescription": "OpenAgentレビュー：単一バイナリで動く自己ホスト型のオープンソースAIアシスタント。Ollamaを含む30以上に対応。資料で確認しましたが、実機テストはしていません。",
    "audience": "小さな自前サーバーを運用でき、ナレッジベースとエージェント機能を備えたWebアシスタントで、ローカルモデルとクラウドモデルを選びたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openagent review",
    "targetKeywords": [
      "openagent レビュー",
      "openagent ai",
      "openagent ollama",
      "自己ホスト ai アシスタント",
      "オープンソース ai エージェント 単一バイナリ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenAgentはApache-2.0の自己ホスト型AIアシスタントで、単一のバイナリとして配布され、Ollama経由でローカルモデルも使えるとされますが、インストーラーパッケージはなく、モデルプロバイダーは自分で接続する必要があります。** ソフトウェアは無料で、モデルの利用料は選んだプロバイダーが請求し、ローカルモデルなら自分のハードウェアの費用だけです。このレビューはリポジトリと公式サイトに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenAgentはローカルモデルを使えますか？",
        "answer": "使えるようです。READMEは30以上のモデルプロバイダーの中にOllamaを挙げ、ローカルの埋め込みモデルにも触れています。PromptQuorumは接続を試していません。",
        "bullets": [
          "macOS、Linux、Windows（x86_64とarm64）向けの無料のApache-2.0サーバーで、Dockerイメージもあります。",
          "ブラウザ操作、Web検索、シェルコマンド、Officeファイル、MCPツールがエージェントのループに組み込まれています。",
          "公式サイトにプライバシーポリシーも会社情報も見つからなかったため、プライバシーに関する記載は提供元の主張として扱ってください。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenAgentの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル設定",
        "anchor": "local-setup"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
            "text": "OpenAgentは、Web画面、文書ナレッジベース、エージェント用ツールを備えたGo製の単一プログラムとして動く、自己ホスト型のオープンソースAIアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "自分のパソコンやサーバーでファイル1つまたはDockerイメージを動かし、Webページを開いてモデルプロバイダーを接続すれば、チャット、文書のアップロード、エージェントによるツール利用ができます。"
          }
        ],
        "items": [
          "導入：1行のスクリプトか、リリースページの生のバイナリを使います。インストーラーパッケージはなく、Web画面はポート14000で待ち受けます。",
          "モデル：Ollamaを含む30以上のプロバイダーに対応し、ナレッジベースには埋め込みモデルも必要です。",
          "エージェントのツール：ブラウザ操作、Web検索、シェル、Word・Excel・PowerPointファイル、MCPサーバー。",
          "チーム向け機能：シングルサインオン、マルチテナントのワークスペース、監査ログ、モデル別・ユーザー別の利用統計。",
          "最新のタグ付きリリース2.95.1は2026年10月5日のものですが、リポジトリには2026年12月19日にもコミットがありました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenAgentの入手",
        "content": [
          "**お使いのOS向けのインストールスクリプトを実行するかDockerイメージを起動し、ポート14000のWeb画面を開いてモデルプロバイダーを接続します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[openagentai.org](https://www.openagentai.org)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[OpenAgentのドキュメント](https://www.openagentai.org/docs)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのOpenAgent](https://github.com/the-open-agent/openagent)"
          },
          {
            "項目": "リリース",
            "リンク": "[OpenAgentのリリース](https://github.com/the-open-agent/openagent/releases)"
          },
          {
            "項目": "ライブデモ",
            "リンク": "[demo.openagentai.org](https://demo.openagentai.org)"
          }
        ],
        "note": "READMEには、macOS・Linux・WSL向けの`curl ... | bash`によるインストールスクリプトと、Windows向けのPowerShellスクリプトが載っています。リリースページからバイナリを入手するか、Dockerイメージ`casbin/openagent`も使えます。2.95.1のリリースにはmacOS、Linux、Windows（x86_64とarm64）向けの生のバイナリとチェックサムが含まれ、インストーラーパッケージはありません。固定のハードウェア要件は見つかりませんでした。ローカルモデルは使う機器によって変わります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "OpenAgent"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "OpenAgent": "2.95.1"
          },
          {
            "項目": "最終更新",
            "OpenAgent": "2026年12月19日"
          },
          {
            "項目": "ライセンス",
            "OpenAgent": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "OpenAgent": "Windows、macOS、Linux、Docker"
          },
          {
            "項目": "ローカルモデル",
            "OpenAgent": "30以上のプロバイダーにOllamaを掲載"
          },
          {
            "項目": "料金",
            "OpenAgent": "無料（モデルの利用料はプロバイダーが請求）"
          },
          {
            "項目": "運営会社",
            "OpenAgent": "公式サイトに記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "OpenAgentができること",
        "content": [
          "**OpenAgentは、言語モデル、文書ナレッジベース、エージェント用ツールを1つのプログラムにまとめた、自己ホスト型のWebアシスタントです。** READMEは、LLM、RAG、エージェントのループを土台にした個人用AIアシスタントと説明しています。",
          "エージェントはブラウザの操作、Webページの検索と取得、シェルコマンドの実行、Word・Excel・PowerPointファイルの読み書き、SSE・stdio・ストリーミング可能なHTTP経由のMCPサーバー呼び出しができます。ツールの呼び出しは1ステップずつ表示されます。",
          "チーム向けには、シングルサインオン（OIDC、OAuth2、LDAP、SAML）、分離されたワークスペース、監査ログ、ワークフローエディター、定期ジョブ、モデル別・ユーザー別のトークンとコストの統計が加わります。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**OpenAgentを起動してWebページを開き、モデルプロバイダーを追加します。ローカル推論ならOllamaなどのローカルエンドポイント、クラウドなら自分のAPIキーを使うプロバイダーを選びます。**"
        ],
        "columns": [
          "項目",
          "資料の記載"
        ],
        "rows": [
          {
            "項目": "ローカルモデル",
            "資料の記載": "対応プロバイダーの一覧にOllamaがある"
          },
          {
            "項目": "クラウドモデル",
            "資料の記載": "30以上のプロバイダー。例：OpenAI、Anthropic Claude、Google Gemini、DeepSeek、Mistral"
          },
          {
            "項目": "ナレッジベース",
            "資料の記載": "アップロードした文書を分割して埋め込み化。クラウドまたはローカルの埋め込みモデル"
          },
          {
            "項目": "データベース",
            "資料の記載": "既定は組み込みSQLite。MySQLも選択可"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**OpenAgentは自己ホスト型なので、サーバーとデータはインストールした場所にありますが、プロンプトは接続したモデルプロバイダーに送られます。** 公式サイトは、データがインフラの外に出ることはなく、エアギャップ環境でも動かせると述べています。PromptQuorumはこれを検証しておらず、通信内容も調べていません。"
        ],
        "items": [
          "Ollamaなどのローカルエンドポイントなら推論は自分のマシン上にとどめられますが、クラウドのプロバイダーでは、モデルに送るプロンプトとナレッジベースの抜粋がそのプロバイダーに渡ります。",
          "PromptQuorumが読んだREADMEとインストール文書には、テレメトリーについての記述が肯定も否定もなく、公式サイトではプライバシーポリシー、利用規約、会社の住所も見つかりませんでした。",
          "エージェントのツールは、ホスト上でブラウジング、シェルコマンドの実行、Officeファイルの編集ができます。仮想マシンやコンテナなど管理された環境で動かし、Webポートはサインインで保護してください。",
          "公開デモは読み取り専用で、プレイグラウンドは5分ごとにデータがリセットされます。実際のデータは入力しないでください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenAgentと代替候補",
        "content": [
          "次のツールも、自分で運用するアシスタントやエージェントです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "OpenAgent",
            "向いている場合": "ナレッジベースとブラウザ・シェル操作を備えたWebアシスタントを単一バイナリで使いたい",
            "料金": "無料"
          },
          {
            "ツール": "[LobsterAI](/ja/power-local-llm/lobsterai-review)",
            "向いている場合": "Officeファイルの編集とブラウザ操作をするデスクトップ用エージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "向いている場合": "長期記憶と多くのチャット連携がほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Nanobot](/ja/power-local-llm/nanobot-review)",
            "向いている場合": "永続メモリとチャットアプリ連携を備えた自己ホスト型エージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "自己改善する永続メモリ付きのエージェントがほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenAgentは無料ですか？",
            "a": "ソフトウェアはApache-2.0のオープンソースで、無料で動かせます。モデルの利用料は接続したプロバイダーが請求し、ローカルモデルなら自分のハードウェアと電気代だけです。"
          },
          {
            "q": "インストーラーは必要ですか？",
            "a": "不要です。単一のバイナリとして配布され、スクリプトで導入するかリリースページから入手します。Dockerイメージもあります。インストーラーパッケージはありません。"
          },
          {
            "q": "インストール前に試せますか？",
            "a": "試せます。プロジェクトは読み取り専用のライブデモと、5分ごとにデータがリセットされるプレイグラウンドを公開しています。"
          },
          {
            "q": "アカウントは必要ですか？",
            "a": "READMEは独自のサインイン層を持つ自己ホスト型サーバーと説明し、プロジェクト側のアカウントには触れていません。初回起動の流れはPromptQuorumでは確認していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "OpenAgentは、自己ホスト型サーバーを運用でき、ナレッジベース、ブラウザ・シェル操作、MCPを備えたWebアシスタントを単一バイナリで使いたい人に向いています。",
          "留意点：インストーラーパッケージはなく、先にモデルプロバイダーの設定が必要で、公式サイトでプライバシーポリシーも会社情報も見つからず、最新のタグ付きリリースは2026年10月5日のもので、PromptQuorumは試していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/the-open-agent/openagent#readme) — 機能、インストールコマンド、プロバイダー、デモ。",
          "[公式サイト](https://www.openagentai.org) — 位置づけ、自己ホスト、エアギャップに関する記載。",
          "[ドキュメント](https://www.openagentai.org/docs) — 導入とチュートリアル。",
          "[Releases](https://github.com/the-open-agent/openagent/releases) — バージョン2.95.1とバイナリ。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LobsterAIレビュー](/ja/power-local-llm/lobsterai-review) — ファイルとタスク向けのデスクトップ用エージェント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — OpenAgentが使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/openagent-review-hero-zh.webp",
    "title": "OpenAgent 评测：支持 Ollama 的自托管 AI 助手",
    "seoTitle": "OpenAgent 评测：自托管 AI 助手与 Ollama",
    "intro": "OpenAgent 是一款开源 AI 助手，以带网页界面的单个程序形式由你自己托管。它整合了文档知识库、浏览器与 Shell 工具、MCP，以及包括 Ollama 在内的 30 多个模型提供商。本文介绍安装、本地模型、数据处理和同类工具。",
    "metaDescription": "OpenAgent 是采用 Apache-2.0 许可的自托管 AI 助手，单个可执行文件即可运行，带网页界面、知识库、浏览器与 Shell 工具、MCP，并支持 Ollama。介绍安装与隐私。",
    "twitterDescription": "OpenAgent 评测：单个可执行文件运行的开源自托管 AI 助手，30 多个提供商中包括 Ollama。已核对来源，未做实测。",
    "audience": "能够运行小型自托管服务器，并想要一个带知识库和智能体工具、可在本地与云端模型之间选择的网页助手的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openagent review",
    "targetKeywords": [
      "openagent 评测",
      "openagent ai",
      "openagent ollama",
      "自托管 ai 助手",
      "开源 ai 智能体 单文件"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenAgent 是采用 Apache-2.0 许可的自托管 AI 助手，以单个可执行文件发布，可通过 Ollama 使用本地模型，但没有安装包，模型提供商需要你自己连接。** 软件免费；模型用量由你选择的提供商计费，使用本地模型则只需承担自己的硬件成本。本文基于代码仓库和官网，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenAgent 能使用本地模型吗？",
        "answer": "看起来可以。README 在 30 多个模型提供商中列出了 Ollama，并提到本地嵌入模型；PromptQuorum 未测试该连接。",
        "bullets": [
          "免费的 Apache-2.0 服务端，支持 macOS、Linux 和 Windows（x86_64 与 arm64），也提供 Docker 镜像。",
          "浏览器操作、网页搜索、Shell 命令、Office 文件和 MCP 工具都内置在智能体循环中。",
          "PromptQuorum 在官网上未找到隐私政策和公司信息，其中的隐私表述应视为厂商声明。"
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
        "label": "获取 OpenAgent",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地设置",
        "anchor": "local-setup"
      },
      {
        "label": "隐私与局限",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
            "text": "OpenAgent 是一款开源的自托管 AI 助手，以带网页界面、文档知识库和智能体工具的 Go 程序形式运行。"
          },
          {
            "type": "plain-terms",
            "text": "你在自己的电脑或服务器上运行一个文件或 Docker 镜像，打开网页，连接模型提供商，然后就能聊天、上传文档，或让智能体使用工具。"
          }
        ],
        "items": [
          "安装：一行脚本，或从发布页下载原始可执行文件，没有安装包；网页界面监听 14000 端口。",
          "模型：包括 Ollama 在内的 30 多个提供商；知识库还需要一个嵌入模型。",
          "智能体工具：浏览器控制、网页搜索、Shell、Word、Excel 和 PowerPoint 文件，以及 MCP 服务器。",
          "团队功能：单点登录、多租户工作区、审计日志，以及按模型和用户统计的用量。",
          "最新的带标签版本 2.95.1 发布于 2026 年 10 月 5 日；仓库在 2026 年 12 月 19 日仍有提交。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 OpenAgent",
        "content": [
          "**运行适合你系统的安装脚本或启动 Docker 镜像，然后打开 14000 端口的网页界面并连接模型提供商。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[openagentai.org](https://www.openagentai.org)"
          },
          {
            "项目": "文档",
            "链接": "[OpenAgent 文档](https://www.openagentai.org/docs)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 OpenAgent](https://github.com/the-open-agent/openagent)"
          },
          {
            "项目": "发布页",
            "链接": "[OpenAgent 发布页](https://github.com/the-open-agent/openagent/releases)"
          },
          {
            "项目": "在线演示",
            "链接": "[demo.openagentai.org](https://demo.openagentai.org)"
          }
        ],
        "note": "README 为 macOS、Linux 和 WSL 提供了 `curl ... | bash` 安装脚本，为 Windows 提供了 PowerShell 脚本；你也可以从发布页下载可执行文件，或使用 Docker 镜像 `casbin/openagent`。2.95.1 版本提供适用于 macOS、Linux 和 Windows（x86_64 与 arm64）的原始可执行文件及校验和，没有安装包。未找到固定的硬件最低要求；本地模型取决于你的硬件。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "OpenAgent"
        ],
        "rows": [
          {
            "项目": "版本",
            "OpenAgent": "2.95.1"
          },
          {
            "项目": "最后更新",
            "OpenAgent": "2026年12月19日"
          },
          {
            "项目": "许可证",
            "OpenAgent": "Apache-2.0"
          },
          {
            "项目": "平台",
            "OpenAgent": "Windows、macOS、Linux、Docker"
          },
          {
            "项目": "本地模型",
            "OpenAgent": "30 多个提供商中列有 Ollama"
          },
          {
            "项目": "价格",
            "OpenAgent": "免费（模型用量由提供商计费）"
          },
          {
            "项目": "公司",
            "OpenAgent": "官网未说明"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "OpenAgent 能做什么",
        "content": [
          "**OpenAgent 是一款自托管的网页助手，把语言模型、文档知识库和智能体工具整合在一个程序里。** README 称它是基于 LLM、RAG 和智能体循环的个人 AI 助手。",
          "智能体可以操作浏览器、搜索并抓取网页、运行 Shell 命令、读写 Word、Excel 和 PowerPoint 文件，并通过 SSE、stdio 或可流式 HTTP 调用 MCP 服务器。每次工具调用都会逐步显示。",
          "面向团队，它还提供单点登录（OIDC、OAuth2、LDAP、SAML）、隔离的工作区、审计日志、工作流编辑器、定时任务，以及按模型和用户统计的 token 与成本。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**启动 OpenAgent，打开网页并添加模型提供商：本地推理选择 Ollama 或其他本地端点，云端则选择带你自己 API 密钥的提供商。**"
        ],
        "columns": [
          "项目",
          "资料中的说法"
        ],
        "rows": [
          {
            "项目": "本地模型",
            "资料中的说法": "支持的提供商列表中有 Ollama"
          },
          {
            "项目": "云端模型",
            "资料中的说法": "30 多个提供商，例如 OpenAI、Anthropic Claude、Google Gemini、DeepSeek 和 Mistral"
          },
          {
            "项目": "知识库",
            "资料中的说法": "上传的文档会被切分并嵌入；可用云端或本地嵌入模型"
          },
          {
            "项目": "数据库",
            "资料中的说法": "默认内置 SQLite；可选 MySQL"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与局限",
        "content": [
          "**OpenAgent 是自托管的，服务端和数据就在你安装的地方，但提示词仍会发送到你所连接的模型提供商。** 官网称你的数据不会离开你的基础设施，也可在隔离网络中运行；PromptQuorum 未验证这一点，也未检查网络流量。"
        ],
        "items": [
          "使用 Ollama 或其他本地端点时，推理可以留在你自己的机器上；使用云端提供商时，发送给模型的提示词和知识库片段会交给该提供商。",
          "PromptQuorum 读到的 README 和安装文档中没有关于遥测的说明，既没有肯定也没有否定，PromptQuorum 也未在官网找到隐私政策、条款或公司地址。",
          "智能体工具可以在主机上浏览网页、运行 Shell 命令并编辑 Office 文件，因此请在虚拟机或容器等受控环境中运行 OpenAgent，并用登录保护网页端口。",
          "公开演示为只读，playground 每五分钟重置一次数据；请勿在其中输入真实数据。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenAgent 与同类工具",
        "content": [
          "下面这些也是你自己运行的助手和智能体。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "OpenAgent",
            "适合场景": "你想要一个带知识库、浏览器与 Shell 工具的单文件网页助手",
            "价格": "免费"
          },
          {
            "工具": "[LobsterAI](/zh/power-local-llm/lobsterai-review)",
            "适合场景": "你想要能编辑 Office 文件并控制浏览器的桌面智能体",
            "价格": "免费"
          },
          {
            "工具": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "适合场景": "你想要长期记忆和多个聊天渠道",
            "价格": "免费"
          },
          {
            "工具": "[Nanobot](/zh/power-local-llm/nanobot-review)",
            "适合场景": "你想要带持久记忆和聊天应用连接的自托管智能体",
            "价格": "免费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "你想要具备持久记忆、可自我改进的智能体",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenAgent 免费吗？",
            "a": "软件以 Apache-2.0 开源，运行免费。模型用量由你连接的提供商计费；使用本地模型只需承担自己的硬件和电费。"
          },
          {
            "q": "需要安装程序吗？",
            "a": "不需要。它以单个可执行文件发布，通过脚本安装或从发布页下载，也提供 Docker 镜像。没有安装包。"
          },
          {
            "q": "安装前可以先试用吗？",
            "a": "可以。项目提供只读的在线演示，以及每五分钟重置数据的 playground。"
          },
          {
            "q": "需要账号吗？",
            "a": "README 描述的是带自有登录层的自托管服务端，没有提到项目方的账号；PromptQuorum 未检查首次启动流程。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "OpenAgent 适合能运行自托管服务器，并想用单个可执行文件获得带知识库、浏览器与 Shell 工具和 MCP 的网页助手的用户。",
          "需要注意：没有安装包，需要先配置模型提供商，官网上未找到隐私政策和公司信息，最新的带标签版本发布于 2026 年 10 月 5 日，PromptQuorum 未做实测。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/the-open-agent/openagent#readme) — 功能、安装命令、提供商、演示。",
          "[官网](https://www.openagentai.org) — 定位、自托管及隔离网络相关表述。",
          "[文档](https://www.openagentai.org/docs) — 安装与教程。",
          "[Releases](https://github.com/the-open-agent/openagent/releases) — 2.95.1 版本与可执行文件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LobsterAI 评测](/zh/power-local-llm/lobsterai-review) — 处理文件和任务的桌面智能体。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — OpenAgent 可使用的运行时。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/openagent-review-hero-pt.webp",
    "title": "OpenAgent: análise do assistente de IA auto-hospedado compatível com Ollama",
    "seoTitle": "OpenAgent: assistente de IA auto-hospedado, análise",
    "intro": "OpenAgent é um assistente de IA de código aberto que você hospeda por conta própria, como um único programa com interface web. Ele reúne uma base de conhecimento de documentos, ferramentas de navegador e shell, MCP e mais de 30 provedores de modelos, incluindo o Ollama. Esta análise cobre instalação, modelos locais, tratamento de dados e alternativas.",
    "metaDescription": "OpenAgent: assistente de IA auto-hospedado Apache-2.0 em um binário, com interface web, base de conhecimento, ferramentas de navegador/shell, MCP e Ollama.",
    "twitterDescription": "Análise do OpenAgent: assistente de IA auto-hospedado e de código aberto em um binário, com Ollama entre mais de 30 provedores. Fontes conferidas, sem testes próprios.",
    "audience": "Pessoas que sabem manter um pequeno servidor próprio e querem um assistente web com base de conhecimento, ferramentas de agente e a escolha entre modelos locais e na nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openagent review",
    "targetKeywords": [
      "openagent análise",
      "openagent ia",
      "openagent ollama",
      "assistente ia auto-hospedado",
      "agente ia código aberto binário único"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenAgent é um assistente de IA auto-hospedado com licença Apache-2.0, distribuído como um único binário e capaz de usar modelos locais via Ollama, mas sem pacote instalador e com um provedor de modelos que você mesmo precisa conectar.** O software é gratuito; o uso de modelos é cobrado pelo provedor escolhido e, com um modelo local, custa apenas o seu hardware. Esta análise se baseia no repositório e no site, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenAgent consegue usar modelos locais?",
        "answer": "Parece que sim. O README lista o Ollama entre seus mais de 30 provedores de modelos e menciona modelos de embeddings locais; o PromptQuorum não testou a conexão.",
        "bullets": [
          "Servidor gratuito Apache-2.0 para macOS, Linux e Windows (x86_64 e arm64), também como imagem Docker.",
          "Navegador, busca na web, comandos de shell, arquivos do Office e ferramentas MCP estão integrados ao ciclo do agente.",
          "O PromptQuorum não encontrou no site política de privacidade nem dados da empresa, então suas frases sobre privacidade são afirmações do fornecedor."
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
        "label": "Obter o OpenAgent",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e configuração local",
        "anchor": "local-setup"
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
        "label": "FAQ",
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
            "text": "OpenAgent é um assistente de IA auto-hospedado e de código aberto que roda como um programa em Go com interface web, base de conhecimento de documentos e ferramentas de agente."
          },
          {
            "type": "plain-terms",
            "text": "Você executa um arquivo ou uma imagem Docker no seu computador ou servidor, abre a página web, conecta um provedor de modelos e depois conversa, envia documentos ou deixa o agente usar ferramentas."
          }
        ],
        "items": [
          "Instalação: um script de uma linha ou o binário bruto da página de releases, sem pacote instalador; a interface web escuta na porta 14000.",
          "Modelos: mais de 30 provedores, incluindo o Ollama; a base de conhecimento também precisa de um modelo de embeddings.",
          "Ferramentas do agente: controle do navegador, busca na web, shell, arquivos do Word, Excel e PowerPoint e servidores MCP.",
          "Recursos de equipe: login único, espaços de trabalho multi-inquilino, registros de auditoria e estatísticas de uso por modelo e usuário.",
          "A última versão etiquetada, 2.95.1, é de 5 de outubro de 2026; o repositório ainda recebeu commits em 19 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o OpenAgent",
        "content": [
          "**Execute o script de instalação do seu sistema ou inicie a imagem Docker, depois abra a interface web na porta 14000 e conecte um provedor de modelos.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[openagentai.org](https://www.openagentai.org)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do OpenAgent](https://www.openagentai.org/docs)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[OpenAgent no GitHub](https://github.com/the-open-agent/openagent)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases do OpenAgent](https://github.com/the-open-agent/openagent/releases)"
          },
          {
            "Item": "Demonstração online",
            "Link": "[demo.openagentai.org](https://demo.openagentai.org)"
          }
        ],
        "note": "No macOS, Linux e WSL o README traz um script de instalação com `curl ... | bash`, no Windows um script do PowerShell; também é possível baixar um binário na página de releases ou usar a imagem Docker `casbin/openagent`. A versão 2.95.1 inclui binários brutos para macOS, Linux e Windows (x86_64 e arm64) e somas de verificação, mas nenhum pacote instalador. Não foi encontrado um mínimo de hardware fixo; os modelos locais dependem do seu equipamento."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "OpenAgent"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "OpenAgent": "2.95.1"
          },
          {
            "Atributo": "Última atualização",
            "OpenAgent": "19 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "OpenAgent": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "OpenAgent": "Windows, macOS, Linux, Docker"
          },
          {
            "Atributo": "Modelos locais",
            "OpenAgent": "Ollama entre mais de 30 provedores"
          },
          {
            "Atributo": "Preço",
            "OpenAgent": "Grátis (uso de modelos cobrado pelo seu provedor)"
          },
          {
            "Atributo": "Empresa",
            "OpenAgent": "Não informada no site"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o OpenAgent faz",
        "content": [
          "**OpenAgent é um assistente web auto-hospedado que combina modelos de linguagem, uma base de conhecimento de documentos e ferramentas de agente em um único programa.** O README o descreve como um assistente de IA pessoal baseado em LLMs, RAG e ciclos de agente.",
          "Os agentes podem controlar um navegador, buscar e baixar páginas da web, executar comandos de shell, ler e gravar arquivos do Word, Excel e PowerPoint e chamar servidores MCP por SSE, stdio ou HTTP em streaming. Cada chamada de ferramenta é exibida passo a passo.",
          "Para equipes, acrescenta login único (OIDC, OAuth2, LDAP, SAML), espaços de trabalho isolados, registros de auditoria, um editor de fluxos de trabalho, tarefas agendadas e estatísticas de tokens e custos por modelo e usuário."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Inicie o OpenAgent, abra a página web e adicione um provedor de modelos: escolha o Ollama ou outro endpoint local para inferência local, ou um provedor na nuvem com a sua própria chave de API.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Modelos locais",
            "O que dizem as fontes": "O Ollama consta entre os provedores compatíveis"
          },
          {
            "Item": "Modelos na nuvem",
            "O que dizem as fontes": "Mais de 30 provedores, por exemplo OpenAI, Anthropic Claude, Google Gemini, DeepSeek e Mistral"
          },
          {
            "Item": "Base de conhecimento",
            "O que dizem as fontes": "Os documentos enviados são divididos e convertidos em embeddings; modelos de embeddings na nuvem ou locais"
          },
          {
            "Item": "Banco de dados",
            "O que dizem as fontes": "SQLite embutido por padrão; MySQL opcional"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O OpenAgent é auto-hospedado, então o servidor e os dados ficam onde você o instalar, mas os prompts continuam indo para o provedor de modelos que você conectar.** O site afirma que seus dados nunca saem da sua infraestrutura e que ele pode rodar isolado da rede; o PromptQuorum não verificou isso nem inspecionou o tráfego de rede."
        ],
        "items": [
          "Com o Ollama ou outro endpoint local, a inferência pode ficar na sua máquina; com um provedor na nuvem, os prompts e os trechos da base de conhecimento enviados ao modelo vão para esse provedor.",
          "O README e a documentação de instalação lidos pelo PromptQuorum não trazem nenhuma declaração sobre telemetria, nem a favor nem contra, e o PromptQuorum não encontrou no site política de privacidade, termos nem endereço da empresa.",
          "As ferramentas do agente podem navegar, executar comandos de shell e editar arquivos do Office no host; por isso, execute o OpenAgent em um ambiente controlado, como uma máquina virtual ou contêiner, e proteja a porta web com login.",
          "A demonstração pública é somente leitura e o playground redefine seus dados a cada cinco minutos; não insira dados reais ali."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenAgent frente às alternativas",
        "content": [
          "Estas ferramentas também são assistentes e agentes que você mesmo executa."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "OpenAgent",
            "Escolha se": "Você quer um assistente web com base de conhecimento e ferramentas de navegador e shell em um só binário",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[LobsterAI](/pt/power-local-llm/lobsterai-review)",
            "Escolha se": "Você quer um agente de desktop que edite arquivos do Office e controle o navegador",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Escolha se": "Você quer memória de longo prazo e muitos canais de chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Nanobot](/pt/power-local-llm/nanobot-review)",
            "Escolha se": "Você quer um agente auto-hospedado com memória persistente e ligação a apps de chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha se": "Você quer um agente que se aprimora sozinho, com memória persistente",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenAgent é gratuito?",
            "a": "O software é de código aberto com licença Apache-2.0 e gratuito de executar. O uso de modelos é cobrado pelo provedor conectado; um modelo local custa apenas o seu hardware e a energia."
          },
          {
            "q": "Precisa de instalador?",
            "a": "Não. Ele é distribuído como um único binário, instalado por script ou baixado da página de releases, e também como imagem Docker. Não há pacote instalador."
          },
          {
            "q": "Posso testar antes de instalar?",
            "a": "Sim. O projeto mantém uma demonstração online somente leitura e um playground cujos dados são redefinidos a cada cinco minutos."
          },
          {
            "q": "Preciso de uma conta?",
            "a": "O README descreve um servidor auto-hospedado com sua própria camada de login e não menciona conta no projeto; o PromptQuorum não verificou o fluxo da primeira inicialização."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O OpenAgent serve para quem sabe manter um servidor auto-hospedado e quer um assistente web com base de conhecimento, ferramentas de navegador e shell e MCP em um só binário.",
          "As ressalvas: não há pacote instalador, é preciso configurar antes um provedor de modelos, não foram encontrados no site política de privacidade nem dados da empresa, a última versão etiquetada é de 5 de outubro de 2026 e o PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/the-open-agent/openagent#readme) — recursos, comandos de instalação, provedores, demonstração.",
          "[Site](https://www.openagentai.org) — posicionamento, auto-hospedagem e menções ao uso isolado da rede.",
          "[Documentação](https://www.openagentai.org/docs) — instalação e tutoriais.",
          "[Releases](https://github.com/the-open-agent/openagent/releases) — versão 2.95.1 e binários."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do LobsterAI](/pt/power-local-llm/lobsterai-review) — um agente de desktop para arquivos e tarefas.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime que o OpenAgent pode usar.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/openagent-review-hero-ar.webp",
    "title": "مراجعة OpenAgent: مساعد ذكاء اصطناعي مستضاف ذاتياً يدعم Ollama",
    "seoTitle": "مراجعة OpenAgent: مساعد ذكاء اصطناعي مستضاف ذاتياً",
    "intro": "OpenAgent مساعد ذكاء اصطناعي مفتوح المصدر تستضيفه بنفسك كبرنامج واحد بواجهة ويب. يجمع قاعدة معرفة للمستندات وأدوات للمتصفح وسطر الأوامر ودعم MCP وأكثر من 30 مزوّد نماذج، منها Ollama. تغطي هذه المراجعة التثبيت والنماذج المحلية ومعالجة البيانات والبدائل.",
    "metaDescription": "OpenAgent مساعد ذكاء اصطناعي مستضاف ذاتياً برخصة Apache-2.0 في ملف تنفيذي واحد، بواجهة ويب وقاعدة معرفة وأدوات للمتصفح وسطر الأوامر ودعم MCP وOllama.",
    "twitterDescription": "مراجعة OpenAgent: مساعد ذكاء اصطناعي مفتوح المصدر ومستضاف ذاتياً في ملف واحد، وOllama بين أكثر من 30 مزوّداً. راجعنا المصادر دون اختبار عملي.",
    "audience": "من يستطيعون تشغيل خادم صغير خاص بهم ويريدون مساعد ويب بقاعدة معرفة وأدوات وكيل وخيار بين النماذج المحلية والسحابية.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openagent review",
    "targetKeywords": [
      "مراجعة openagent",
      "openagent ذكاء اصطناعي",
      "openagent ollama",
      "مساعد ذكاء اصطناعي مستضاف ذاتياً",
      "وكيل ذكاء اصطناعي مفتوح المصدر ملف واحد"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenAgent مساعد ذكاء اصطناعي مستضاف ذاتياً برخصة Apache-2.0 يأتي في ملف تنفيذي واحد ويمكنه استخدام نماذج محلية عبر Ollama، لكن لا توجد له حزمة تثبيت وعليك ربط مزوّد النماذج بنفسك.** البرنامج مجاني؛ ويحاسبك مزوّد النماذج الذي تختاره على الاستخدام، أما النموذج المحلي فلا يكلّف إلا عتادك. تستند هذه المراجعة إلى المستودع والموقع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع OpenAgent استخدام نماذج محلية؟",
        "answer": "يبدو ذلك. يذكر ملف README برنامج Ollama بين أكثر من 30 مزوّد نماذج ويشير إلى نماذج تضمين محلية؛ ولم تختبر PromptQuorum هذا الاتصال.",
        "bullets": [
          "خادم مجاني برخصة Apache-2.0 لأنظمة macOS وLinux وWindows (x86_64 وarm64)، ويتوفر أيضاً كصورة Docker.",
          "التحكم بالمتصفح والبحث على الويب وأوامر سطر الأوامر وملفات Office وأدوات MCP مدمجة في حلقة الوكيل.",
          "لم تجد PromptQuorum في الموقع سياسة خصوصية ولا بيانات عن الشركة، لذا تُعدّ عباراته عن الخصوصية ادعاءات من المطوّر."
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
        "label": "الحصول على OpenAgent",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والإعداد المحلي",
        "anchor": "local-setup"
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
            "text": "OpenAgent مساعد ذكاء اصطناعي مفتوح المصدر ومستضاف ذاتياً يعمل كبرنامج واحد مكتوب بلغة Go بواجهة ويب وقاعدة معرفة للمستندات وأدوات للوكيل."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل ملفاً واحداً أو صورة Docker على حاسوبك أو خادمك، وتفتح صفحة الويب، وتربط مزوّد نماذج، ثم تدردش أو ترفع مستندات أو تدع الوكيل يستخدم الأدوات."
          }
        ],
        "items": [
          "التثبيت: سكربت بسطر واحد أو الملف التنفيذي الخام من صفحة الإصدارات، دون حزمة تثبيت؛ وتستمع واجهة الويب على المنفذ 14000.",
          "النماذج: أكثر من 30 مزوّداً منها Ollama؛ وتحتاج قاعدة المعرفة أيضاً إلى نموذج تضمين.",
          "أدوات الوكيل: التحكم بالمتصفح والبحث على الويب وسطر الأوامر وملفات Word وExcel وPowerPoint وخوادم MCP.",
          "ميزات الفرق: تسجيل دخول موحّد ومساحات عمل متعددة المستأجرين وسجلات تدقيق وإحصاءات استخدام لكل نموذج ومستخدم.",
          "أحدث إصدار موسوم هو 2.95.1 بتاريخ 5 أكتوبر 2026؛ وما زال المستودع يتلقى إيداعات في 19 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على OpenAgent",
        "content": [
          "**شغّل سكربت التثبيت المناسب لنظامك أو ابدأ صورة Docker، ثم افتح واجهة الويب على المنفذ 14000 واربط مزوّد نماذج.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[openagentai.org](https://www.openagentai.org)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق OpenAgent](https://www.openagentai.org/docs)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[OpenAgent على GitHub](https://github.com/the-open-agent/openagent)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات OpenAgent](https://github.com/the-open-agent/openagent/releases)"
          },
          {
            "البند": "العرض التجريبي",
            "الرابط": "[demo.openagentai.org](https://demo.openagentai.org)"
          }
        ],
        "note": "يقدّم ملف README سكربت تثبيت عبر `curl ... | bash` لأنظمة macOS وLinux وWSL وسكربت PowerShell لنظام Windows؛ ويمكنك أيضاً تنزيل ملف تنفيذي من صفحة الإصدارات أو استخدام صورة Docker باسم `casbin/openagent`. يتضمن الإصدار 2.95.1 ملفات تنفيذية خام لأنظمة macOS وLinux وWindows (x86_64 وarm64) مع مجاميع تحقق، دون حزمة تثبيت. لم يُعثر على حد أدنى ثابت للعتاد؛ وتعتمد النماذج المحلية على جهازك."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "OpenAgent"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "OpenAgent": "2.95.1"
          },
          {
            "البند": "آخر تحديث",
            "OpenAgent": "19 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "OpenAgent": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "OpenAgent": "Windows وmacOS وLinux وDocker"
          },
          {
            "البند": "النماذج المحلية",
            "OpenAgent": "Ollama ضمن أكثر من 30 مزوّداً"
          },
          {
            "البند": "السعر",
            "OpenAgent": "مجاني (يحاسبك المزوّد على استخدام النماذج)"
          },
          {
            "البند": "الشركة",
            "OpenAgent": "غير مذكورة في الموقع"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله OpenAgent",
        "content": [
          "**OpenAgent مساعد ويب مستضاف ذاتياً يجمع نماذج اللغة وقاعدة معرفة للمستندات وأدوات الوكيل في برنامج واحد.** يصفه README بأنه مساعد ذكاء اصطناعي شخصي قائم على نماذج اللغة والتوليد المعزَّز بالاسترجاع (RAG) وحلقات الوكيل.",
          "يستطيع الوكلاء تشغيل متصفح والبحث في صفحات الويب وجلبها وتنفيذ أوامر سطر الأوامر وقراءة ملفات Word وExcel وPowerPoint وكتابتها واستدعاء خوادم MCP عبر SSE أو stdio أو HTTP القابل للتدفق. ويُعرض كل استدعاء أداة خطوة بخطوة.",
          "وللفرق يضيف تسجيل دخول موحّداً (OIDC وOAuth2 وLDAP وSAML) ومساحات عمل معزولة وسجلات تدقيق ومحرر سير عمل ومهاماً مجدولة وإحصاءات الرموز والتكلفة لكل نموذج ومستخدم."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**شغّل OpenAgent وافتح صفحة الويب وأضف مزوّد نماذج: اختر Ollama أو نقطة نهاية محلية أخرى للاستدلال المحلي، أو مزوّداً سحابياً بمفتاح API الخاص بك.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "النماذج المحلية",
            "ما تقوله المصادر": "Ollama مذكور بين المزوّدين المدعومين"
          },
          {
            "البند": "النماذج السحابية",
            "ما تقوله المصادر": "أكثر من 30 مزوّداً، منها OpenAI وAnthropic Claude وGoogle Gemini وDeepSeek وMistral"
          },
          {
            "البند": "قاعدة المعرفة",
            "ما تقوله المصادر": "تُقسَّم المستندات المرفوعة وتُحوَّل إلى تضمينات؛ بنماذج تضمين سحابية أو محلية"
          },
          {
            "البند": "قاعدة البيانات",
            "ما تقوله المصادر": "SQLite مدمجة افتراضياً؛ وMySQL اختيارية"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**OpenAgent مستضاف ذاتياً، فالخادم وبياناته يعملان حيث تثبّته، لكن الأوامر النصية تُرسل مع ذلك إلى مزوّد النماذج الذي تربطه.** يقول الموقع إن بياناتك لا تغادر بنيتك التحتية أبداً وإنه يمكن تشغيله في بيئة معزولة عن الشبكة؛ ولم تتحقق PromptQuorum من ذلك ولم تفحص حركة الشبكة."
        ],
        "items": [
          "مع Ollama أو نقطة نهاية محلية أخرى يمكن أن يبقى الاستدلال على جهازك؛ ومع مزوّد سحابي تذهب الأوامر النصية ومقاطع قاعدة المعرفة المرسلة إلى النموذج إلى ذلك المزوّد.",
          "لا يتضمن README ووثائق التثبيت التي قرأتها PromptQuorum أي بيان عن القياس عن بُعد، لا بالإثبات ولا بالنفي، ولم تجد PromptQuorum في الموقع سياسة خصوصية ولا شروطاً ولا عنوان شركة.",
          "تستطيع أدوات الوكيل تصفّح الويب وتنفيذ أوامر سطر الأوامر وتعديل ملفات Office على الجهاز المضيف، لذا شغّل OpenAgent في بيئة خاضعة للتحكم مثل آلة افتراضية أو حاوية واحمِ منفذ الويب بتسجيل الدخول.",
          "العرض التجريبي العام للقراءة فقط، ويعيد playground ضبط بياناته كل خمس دقائق؛ فلا تُدخل بيانات حقيقية فيه."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenAgent مقابل البدائل",
        "content": [
          "هذه أيضاً مساعدات ووكلاء تشغّلها بنفسك."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "OpenAgent",
            "اخترها إذا": "تريد مساعد ويب بقاعدة معرفة وأدوات للمتصفح وسطر الأوامر في ملف واحد",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LobsterAI](/ar/power-local-llm/lobsterai-review)",
            "اخترها إذا": "تريد وكيل سطح مكتب يعدّل ملفات Office ويتحكم بالمتصفح",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "اخترها إذا": "تريد ذاكرة طويلة الأمد وقنوات دردشة كثيرة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Nanobot](/ar/power-local-llm/nanobot-review)",
            "اخترها إذا": "تريد وكيلاً مستضافاً ذاتياً بذاكرة دائمة وربط بتطبيقات الدردشة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اخترها إذا": "تريد وكيلاً يحسّن نفسه بذاكرة دائمة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenAgent مجاني؟",
            "a": "البرنامج مفتوح المصدر برخصة Apache-2.0 وتشغيله مجاني. ويحاسبك المزوّد الذي تربطه على استخدام النماذج؛ أما النموذج المحلي فلا يكلّفك إلا عتادك والكهرباء."
          },
          {
            "q": "هل يحتاج إلى مثبّت؟",
            "a": "لا. يوزَّع كملف تنفيذي واحد يُثبَّت بسكربت أو يُنزَّل من صفحة الإصدارات، ويتوفر أيضاً كصورة Docker. لا توجد حزمة تثبيت."
          },
          {
            "q": "هل أستطيع تجربته قبل التثبيت؟",
            "a": "نعم. يشغّل المشروع عرضاً تجريبياً للقراءة فقط وplayground تُعاد بياناته كل خمس دقائق."
          },
          {
            "q": "هل أحتاج إلى حساب؟",
            "a": "يصف README خادماً مستضافاً ذاتياً بطبقة تسجيل دخول خاصة به ولا يذكر حساباً لدى المشروع؛ ولم تتحقق PromptQuorum من خطوات أول تشغيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب OpenAgent من يستطيعون تشغيل خادم مستضاف ذاتياً ويريدون مساعد ويب بقاعدة معرفة وأدوات للمتصفح وسطر الأوامر ودعم MCP في ملف تنفيذي واحد.",
          "التحفظات: لا توجد حزمة تثبيت، ويجب إعداد مزوّد نماذج أولاً، ولم تجد PromptQuorum في الموقع سياسة خصوصية ولا بيانات عن الشركة، وأحدث إصدار موسوم بتاريخ 5 أكتوبر 2026، ولم تختبره PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/the-open-agent/openagent#readme) — الميزات وأوامر التثبيت والمزوّدون والعرض التجريبي.",
          "[الموقع](https://www.openagentai.org) — التموضع والاستضافة الذاتية وعبارات التشغيل المعزول عن الشبكة.",
          "[التوثيق](https://www.openagentai.org/docs) — التثبيت والدروس.",
          "[الإصدارات](https://github.com/the-open-agent/openagent/releases) — الإصدار 2.95.1 والملفات التنفيذية."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة LobsterAI](/ar/power-local-llm/lobsterai-review) — وكيل سطح مكتب للملفات والمهام.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يستطيع OpenAgent استخدامها.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/openagent-review-hero-ko.webp",
    "title": "OpenAgent 리뷰: Ollama를 지원하는 자체 호스팅 AI 비서",
    "seoTitle": "OpenAgent 리뷰: 자체 호스팅 AI 비서와 Ollama",
    "intro": "OpenAgent는 웹 화면이 달린 단일 프로그램으로 직접 호스팅하는 오픈소스 AI 비서입니다. 문서 지식 베이스, 브라우저와 셸 도구, MCP, Ollama를 포함한 30개 이상의 모델 제공업체를 한데 모았습니다. 설치, 로컬 모델, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "OpenAgent는 파일 하나로 동작하는 Apache-2.0 자체 호스팅 AI 비서. 웹 화면, 지식 베이스, 브라우저·셸 도구, MCP, Ollama를 지원하며 설치와 개인정보를 정리했습니다.",
    "twitterDescription": "OpenAgent 리뷰: 실행 파일 하나로 동작하는 오픈소스 자체 호스팅 AI 비서. 30개 이상의 제공업체에 Ollama 포함. 자료로 확인했고 직접 테스트하지는 않았습니다.",
    "audience": "작은 자체 서버를 운영할 수 있고, 지식 베이스와 에이전트 도구를 갖춘 웹 비서에서 로컬 모델과 클라우드 모델을 고르고 싶은 사람.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openagent review",
    "targetKeywords": [
      "openagent 리뷰",
      "openagent ai",
      "openagent ollama",
      "자체 호스팅 ai 비서",
      "오픈소스 ai 에이전트 단일 실행 파일"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenAgent는 실행 파일 하나로 배포되는 Apache-2.0 자체 호스팅 AI 비서로, Ollama를 통해 로컬 모델을 쓸 수 있는 것으로 보이지만 설치 패키지는 없고 모델 제공업체는 직접 연결해야 합니다.** 소프트웨어는 무료이고, 모델 사용료는 고른 제공업체가 청구하며 로컬 모델이면 내 하드웨어 비용만 듭니다. 이 리뷰는 저장소와 웹사이트를 바탕으로 했으며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenAgent는 로컬 모델을 쓸 수 있나요?",
        "answer": "그런 것으로 보입니다. README는 30개 이상의 모델 제공업체 중에 Ollama를 올려 두었고 로컬 임베딩 모델도 언급합니다. PromptQuorum은 연결을 테스트하지 않았습니다.",
        "bullets": [
          "macOS, Linux, Windows(x86_64와 arm64)용 무료 Apache-2.0 서버이며 Docker 이미지도 있습니다.",
          "브라우저 조작, 웹 검색, 셸 명령, Office 파일, MCP 도구가 에이전트 루프에 들어 있습니다.",
          "PromptQuorum은 웹사이트에서 개인정보처리방침도 회사 정보도 찾지 못했으므로, 개인정보 관련 문구는 제공 측의 주장으로 보세요."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenAgent 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 설정",
        "anchor": "local-setup"
      },
      {
        "label": "개인정보와 한계",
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
            "text": "OpenAgent는 웹 화면, 문서 지식 베이스, 에이전트 도구를 갖춘 Go 프로그램 하나로 동작하는 오픈소스 자체 호스팅 AI 비서입니다."
          },
          {
            "type": "plain-terms",
            "text": "내 컴퓨터나 서버에서 파일 하나 또는 Docker 이미지를 실행하고, 웹 페이지를 열어 모델 제공업체를 연결하면 채팅, 문서 업로드, 에이전트의 도구 사용이 가능합니다."
          }
        ],
        "items": [
          "설치: 한 줄 스크립트 또는 릴리스 페이지의 실행 파일을 쓰며 설치 패키지는 없고, 웹 화면은 14000번 포트에서 열립니다.",
          "모델: Ollama를 포함해 30개 이상의 제공업체를 지원하며, 지식 베이스에는 임베딩 모델도 필요합니다.",
          "에이전트 도구: 브라우저 제어, 웹 검색, 셸, Word·Excel·PowerPoint 파일, MCP 서버.",
          "팀 기능: 싱글 사인온, 멀티 테넌트 워크스페이스, 감사 로그, 모델·사용자별 사용 통계.",
          "최신 태그 릴리스 2.95.1은 2026년 10월 5일 것이며, 저장소에는 2026년 12월 19일에도 커밋이 있었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenAgent 받기",
        "content": [
          "**내 시스템용 설치 스크립트를 실행하거나 Docker 이미지를 시작한 뒤, 14000번 포트의 웹 화면을 열어 모델 제공업체를 연결합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[openagentai.org](https://www.openagentai.org)"
          },
          {
            "항목": "문서",
            "링크": "[OpenAgent 문서](https://www.openagentai.org/docs)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 OpenAgent](https://github.com/the-open-agent/openagent)"
          },
          {
            "항목": "릴리스",
            "링크": "[OpenAgent 릴리스](https://github.com/the-open-agent/openagent/releases)"
          },
          {
            "항목": "라이브 데모",
            "링크": "[demo.openagentai.org](https://demo.openagentai.org)"
          }
        ],
        "note": "README는 macOS·Linux·WSL용으로 `curl ... | bash` 설치 스크립트를, Windows용으로 PowerShell 스크립트를 안내합니다. 릴리스 페이지에서 실행 파일을 받거나 Docker 이미지 `casbin/openagent`를 쓸 수도 있습니다. 2.95.1 릴리스에는 macOS, Linux, Windows(x86_64와 arm64)용 실행 파일과 체크섬이 들어 있고 설치 패키지는 없습니다. 고정된 하드웨어 요구 사양은 찾지 못했으며, 로컬 모델은 내 하드웨어에 따라 달라집니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "OpenAgent"
        ],
        "rows": [
          {
            "항목": "버전",
            "OpenAgent": "2.95.1"
          },
          {
            "항목": "최근 업데이트",
            "OpenAgent": "2026년 12월 19일"
          },
          {
            "항목": "라이선스",
            "OpenAgent": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "OpenAgent": "Windows, macOS, Linux, Docker"
          },
          {
            "항목": "로컬 모델",
            "OpenAgent": "30개 이상 제공업체 중 Ollama 포함"
          },
          {
            "항목": "가격",
            "OpenAgent": "무료(모델 사용료는 제공업체가 청구)"
          },
          {
            "항목": "회사",
            "OpenAgent": "웹사이트에 명시 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "OpenAgent가 하는 일",
        "content": [
          "**OpenAgent는 언어 모델, 문서 지식 베이스, 에이전트 도구를 한 프로그램에 합친 자체 호스팅 웹 비서입니다.** README는 LLM, RAG, 에이전트 루프를 바탕으로 한 개인용 AI 비서라고 설명합니다.",
          "에이전트는 브라우저를 조작하고, 웹 페이지를 검색해 가져오고, 셸 명령을 실행하고, Word·Excel·PowerPoint 파일을 읽고 쓰며, SSE·stdio·스트리밍 HTTP로 MCP 서버를 호출할 수 있습니다. 도구 호출은 단계별로 표시됩니다.",
          "팀용으로는 싱글 사인온(OIDC, OAuth2, LDAP, SAML), 분리된 워크스페이스, 감사 로그, 워크플로 편집기, 예약 작업, 모델·사용자별 토큰과 비용 통계가 더해집니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**OpenAgent를 시작해 웹 페이지를 열고 모델 제공업체를 추가합니다. 로컬 추론이면 Ollama 같은 로컬 엔드포인트를, 클라우드이면 내 API 키를 쓰는 제공업체를 고르세요.**"
        ],
        "columns": [
          "항목",
          "자료의 설명"
        ],
        "rows": [
          {
            "항목": "로컬 모델",
            "자료의 설명": "지원 제공업체 목록에 Ollama가 있음"
          },
          {
            "항목": "클라우드 모델",
            "자료의 설명": "30개 이상의 제공업체. 예: OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Mistral"
          },
          {
            "항목": "지식 베이스",
            "자료의 설명": "업로드한 문서를 나누어 임베딩. 클라우드 또는 로컬 임베딩 모델"
          },
          {
            "항목": "데이터베이스",
            "자료의 설명": "기본은 내장 SQLite, MySQL은 선택 사항"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**OpenAgent는 자체 호스팅이라 서버와 데이터가 설치한 곳에 있지만, 프롬프트는 연결한 모델 제공업체로 전송됩니다.** 웹사이트는 데이터가 인프라 밖으로 나가지 않으며 에어갭 환경에서도 운영할 수 있다고 밝힙니다. PromptQuorum은 이를 검증하지 않았고 네트워크 트래픽도 점검하지 않았습니다."
        ],
        "items": [
          "Ollama 같은 로컬 엔드포인트를 쓰면 추론이 내 기기에 머물 수 있고, 클라우드 제공업체를 쓰면 모델에 보내는 프롬프트와 지식 베이스 발췌문이 그 제공업체로 갑니다.",
          "PromptQuorum이 읽은 README와 설치 문서에는 원격 측정에 대한 언급이 찬반 어느 쪽으로도 없고, PromptQuorum은 웹사이트에서 개인정보처리방침, 이용 약관, 회사 주소를 찾지 못했습니다.",
          "에이전트 도구는 호스트에서 웹 탐색, 셸 명령 실행, Office 파일 편집을 할 수 있으므로, OpenAgent는 가상 머신이나 컨테이너 같은 통제된 환경에서 실행하고 웹 포트는 로그인으로 보호하세요.",
          "공개 데모는 읽기 전용이고 플레이그라운드는 5분마다 데이터가 초기화됩니다. 실제 데이터는 입력하지 마세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenAgent와 대안 비교",
        "content": [
          "다음 도구도 직접 운영하는 비서이자 에이전트입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "OpenAgent",
            "이럴 때 선택": "지식 베이스와 브라우저·셸 도구를 갖춘 웹 비서를 실행 파일 하나로 쓰고 싶다",
            "가격": "무료"
          },
          {
            "도구": "[LobsterAI](/ko/power-local-llm/lobsterai-review)",
            "이럴 때 선택": "Office 파일을 편집하고 브라우저를 제어하는 데스크톱 에이전트를 원한다",
            "가격": "무료"
          },
          {
            "도구": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "이럴 때 선택": "장기 기억과 많은 채팅 채널을 원한다",
            "가격": "무료"
          },
          {
            "도구": "[Nanobot](/ko/power-local-llm/nanobot-review)",
            "이럴 때 선택": "지속 기억과 채팅 앱 연동을 갖춘 자체 호스팅 에이전트를 원한다",
            "가격": "무료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "지속 기억을 가진 자기 개선형 에이전트를 원한다",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenAgent는 무료인가요?",
            "a": "소프트웨어는 Apache-2.0 오픈소스이며 무료로 실행할 수 있습니다. 모델 사용료는 연결한 제공업체가 청구하고, 로컬 모델이면 내 하드웨어와 전기 요금만 듭니다."
          },
          {
            "q": "설치 프로그램이 필요한가요?",
            "a": "아니요. 실행 파일 하나로 배포되며 스크립트로 설치하거나 릴리스 페이지에서 받습니다. Docker 이미지도 있습니다. 설치 패키지는 없습니다."
          },
          {
            "q": "설치 전에 써 볼 수 있나요?",
            "a": "네. 프로젝트는 읽기 전용 라이브 데모와, 5분마다 데이터가 초기화되는 플레이그라운드를 운영합니다."
          },
          {
            "q": "계정이 필요한가요?",
            "a": "README는 자체 로그인 계층을 가진 자체 호스팅 서버로 설명하며 프로젝트 쪽 계정은 언급하지 않습니다. 첫 실행 흐름은 PromptQuorum이 확인하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "OpenAgent는 자체 호스팅 서버를 운영할 수 있고, 지식 베이스, 브라우저·셸 도구, MCP를 갖춘 웹 비서를 실행 파일 하나로 쓰고 싶은 사람에게 맞습니다.",
          "유의할 점: 설치 패키지가 없고, 먼저 모델 제공업체를 설정해야 하며, 웹사이트에서 개인정보처리방침과 회사 정보를 찾지 못했고, 최신 태그 릴리스는 2026년 10월 5일 것이며, PromptQuorum은 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/the-open-agent/openagent#readme) — 기능, 설치 명령, 제공업체, 데모.",
          "[웹사이트](https://www.openagentai.org) — 포지셔닝, 자체 호스팅, 에어갭 관련 문구.",
          "[문서](https://www.openagentai.org/docs) — 설치와 튜토리얼.",
          "[Releases](https://github.com/the-open-agent/openagent/releases) — 버전 2.95.1과 실행 파일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LobsterAI 리뷰](/ko/power-local-llm/lobsterai-review) — 파일과 작업을 위한 데스크톱 에이전트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — OpenAgent가 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
