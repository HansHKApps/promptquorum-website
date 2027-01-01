// Libre WebUI Review: self-hosted web workspace for chat, document answers and agent tasks, connects to Ollama and cloud providers (Apache 2.0)
// Slug: libre-webui-review
// Facts read 2026-12-24 from the GitHub repository libre-webui/libre-webui (README, LICENSE, SECURITY.md, GitHub API, release v0.47.0, docs/22-ELECTRON_DESKTOP_APP.md, docs/25-HARDWARE_REQUIREMENTS.md),
// the official website librewebui.org (home, privacy policy, terms), docs.librewebui.org (Quick Start) and kroonen.ai (about, legal register). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release v0.47.0 on 2026-12-22, newest commit on main 2026-12-22). HQ flag US from kroonen.ai/legal (Delaware corporation, Dover address, Delaware governing law).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/libre-webui-review-hero-en.webp",
    title: "Libre WebUI Review: Self-Hosted Chat Workspace for Ollama",
    seoTitle: "Libre WebUI Review: Self-Hosted Workspace, Apache 2.0",
    intro: "Libre WebUI is a self-hosted web workspace from Kroonen AI, Inc. that, according to the maker, works with models run through Ollama and with cloud providers the operator adds. This review covers features, privacy limits, security notes and alternatives.",
    metaDescription: "Libre WebUI is an Apache 2.0 web workspace you host yourself, for Ollama and cloud providers. Setup, hardware, features, security notes and limits.",
    twitterDescription: "Libre WebUI review: self-hosted web workspace for chat, documents and agent tasks, connects to Ollama and cloud providers.",
    audience: "People who run a workstation, home server or team server and want a browser workspace for Ollama and optional cloud models, and who want to know which features reach the network or the host.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "libre webui review",
    targetKeywords: [
      "libre webui review",
      "libre webui vs open webui",
      "self-hosted ollama web interface",
      "libre webui docker install",
      "libre webui apache 2.0 workspace"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Libre WebUI is a self-hosted web workspace for chat, document answers and agent tasks that connects to Ollama and to cloud providers the operator chooses.** The maker, Kroonen AI, Inc., releases it under Apache 2.0 and says it ships without application telemetry.",
    quickAnswerTop: {
      en: {
        question: "Do my chats stay on my own machine with Libre WebUI?",
        answer: "Only as far as the providers you connect allow, according to the maker. The README says that with a local provider such as Ollama, prompts and responses remain on the infrastructure where that provider runs, and that a remote provider receives the requests sent to it. The maker also says the software ships without application telemetry.",
        bullets: [
          "Apache 2.0 licence, according to the repository.",
          "Runs as a web app started with npx or Docker; connects to Ollama and optional cloud providers.",
          "Latest release: 0.48.0, published on 30 December 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Libre WebUI",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Libre WebUI Does",
        anchor: "what-is-libre-webui"
      },
      {
        label: "Models and Limits",
        anchor: "model-and-limits"
      },
      {
        label: "Privacy and Security",
        anchor: "privacy"
      },
      {
        label: "How to Set Up Libre WebUI",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Libre WebUI is a self-hosted web workspace for chat, document answers and tools that connects to Ollama and to cloud providers the operator chooses."
          },
          {
            type: "plain-terms",
            text: "You start it with one npx command or with Docker on your own computer or server, open it in a browser, create the first account, which becomes the administrator, and then connect the models you want."
          }
        ],
        items: [
          "Maker: Kroonen AI, Inc. Licence: Apache 2.0, according to the repository. The maker says it is not a hosted service and needs no vendor account.",
          "Models: Ollama, plus providers such as OpenAI, Anthropic, Google and Mistral that the operator adds; the maker calls cloud connections optional.",
          "According to the maker, the software ships without application telemetry; a remote provider receives the requests sent to it.",
          "Work, the agent feature that runs commands in containers, is off for regular users by default; the README warns that the default Docker setup gives root-equivalent control of the host.",
          "Latest release: 0.48.0, published on 30 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the repository, the documentation and the privacy policy, read on 24 December 2026 and 1 January 2027. Libre WebUI was not run hands-on."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Libre WebUI",
        content: [
          "**Run `npx libre-webui@latest` (Node.js 22.22 or newer) and open `http://localhost:8080`; the first account created becomes the administrator.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[librewebui.org](https://librewebui.org/)"
          },
          {
            Item: "Downloads (desktop client)",
            Link: "[Libre WebUI releases](https://github.com/libre-webui/libre-webui/releases)"
          },
          {
            Item: "Source code",
            Link: "[Libre WebUI on GitHub](https://github.com/libre-webui/libre-webui)"
          },
          {
            Item: "Quick start",
            Link: "[Quick start docs](https://docs.librewebui.org/QUICK_START)"
          },
          {
            Item: "Docker guide",
            Link: "[Docker deployment](https://docs.librewebui.org/DOCKER)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://librewebui.org/privacy/)"
          },
          {
            Item: "Terms of service",
            Link: "[Terms of service](https://librewebui.org/terms/)"
          },
          {
            Item: "Maker",
            Link: "[Kroonen AI legal register](https://kroonen.ai/legal/)"
          }
        ],
        note: "On the npx route, Ollama is installed separately when you want models on your own hardware; the repository’s default Docker Compose stack also starts an Ollama container. A Helm chart and desktop installers are also documented; the desktop app is a client that needs a Libre WebUI server, and the macOS build uses an ad-hoc signature that is not notarized, according to the docs. For production the README advises stable secrets, backing up the database together with the encryption key, and HTTPS."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Libre WebUI"
        ],
        rows: [
          {
            Attribute: "Version",
            "Libre WebUI": "0.48.0"
          },
          {
            Attribute: "Released",
            "Libre WebUI": "30 December 2026"
          },
          {
            Attribute: "Last commit (main)",
            "Libre WebUI": "30 December 2026"
          },
          {
            Attribute: "Licence",
            "Libre WebUI": "Apache 2.0"
          },
          {
            Attribute: "Platform",
            "Libre WebUI": "Web app; npx, Docker, Helm; desktop client"
          },
          {
            Attribute: "Models",
            "Libre WebUI": "Ollama or cloud providers, per the maker"
          },
          {
            Attribute: "Price",
            "Libre WebUI": "No charge per the maker; paid services optional"
          },
          {
            Attribute: "Maker",
            "Libre WebUI": "Kroonen AI, Inc. (US, Delaware)"
          },
          {
            Attribute: "Requirements",
            "Libre WebUI": "Node.js 22.22+; 8 GB RAM minimum (docs)"
          }
        ]
      },
      whatIs: {
        id: "what-is-libre-webui",
        title: "What Libre WebUI Does",
        content: [
          "**Libre WebUI is a browser-based workspace for working with language models: chat, answers from your documents, generated artifacts and agent tasks.** The README lists streaming chat with multi-model comparison and chat forking, document chat with cited sources, SearXNG web search, HTML, SVG and code artifacts, voice dictation and playback, image and video generation, and notes.",
          "Beyond single-user chat, the maker lists team channels, shared calendars, roles and groups, single sign-on, an OpenAI-compatible API on scoped tokens, OpenAPI and MCP tool servers, usage cost tracking and model evaluations.",
          "Work gives a model a persistent project environment with files, a terminal and a preview inside a container. According to the README it is disabled for regular users by default, needs Docker on the backend host and has outbound internet access by design."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Models and Limits",
        content: [
          "**Libre WebUI drives the model providers the operator configures.** The Quick Start has you pull a model with Ollama, the maker names Ollama as the default path, and the maker says the provider list changes between releases."
        ],
        columns: [
          "Item",
          "What the maker says",
          "Limit"
        ],
        rows: [
          {
            Item: "Models",
            "What the maker says": "Ollama; OpenAI, Anthropic, Google, Mistral, others",
            Limit: "Provider list changes per release"
          },
          {
            Item: "Hardware",
            "What the maker says": "8 GB RAM minimum, 16 GB+ advised, GPU optional",
            Limit: "Model size sets the real need"
          },
          {
            Item: "Runtime",
            "What the maker says": "Node.js 22.22+; Docker optional",
            Limit: "Docker needed for Work; npx does not install it"
          },
          {
            Item: "Desktop",
            "What the maker says": "macOS (Apple Silicon), Windows, Linux installers",
            Limit: "A client; needs a server; macOS not notarized (docs)"
          },
          {
            Item: "Mobile",
            "What the maker says": "No iOS or Android app listed",
            Limit: "Use the web interface in a mobile browser"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Security",
        content: [
          "**According to the maker, the software ships without application telemetry, and what leaves your server depends on the providers and tools you enable.**"
        ],
        items: [
          "The README says Libre WebUI ships without application telemetry or analytics. The privacy policy says the project receives no product-usage telemetry and that OpenTelemetry export happens only when an operator enables it.",
          "Per the README, with a local provider such as Ollama, prompts and responses remain on the infrastructure where that provider runs; with a remote provider, prompts, responses, documents and tool results may be sent to that provider.",
          "The maker says sensitive values are encrypted with AES-256-GCM and states that this is not full-disk or end-to-end encryption.",
          "The README security notes say the default Docker Compose setup mounts the Docker socket, which gives the application root-equivalent control of the host, so every administrator should be treated as a host administrator; it suggests a socket proxy, Kubernetes sandboxes or a separate host.",
          "The optional installed-agent-CLI models can expose Claude Code or Codex CLIs using the server user’s credentials, which the README equates to shell access; the maker says it can be turned off.",
          "The website privacy policy covers librewebui.org, which is hosted on Cloudflare Pages and loads the maker’s Libre Bot chat widget; that is separate from the software."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Libre WebUI",
        numberedItems: [
          "Install Node.js 22.22 or newer.",
          "Run `npx libre-webui@latest` and open `http://localhost:8080`.",
          "Create the first account. It becomes the administrator; later sign-up is off unless you set `ENABLE_SIGNUP=true`.",
          "For local models, install Ollama and run `ollama pull gemma4:12b`.",
          "For document search, also run `ollama pull nomic-embed-text`.",
          "Add cloud provider keys only if you want them. The Work feature needs Docker on the server."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "The [hardware guide](https://docs.librewebui.org/HARDWARE_REQUIREMENTS) gives these starting points for quantized models:",
          "**8 GB RAM, no GPU:** 1B to 4B parameters.",
          "**16 GB RAM:** 4B to 8B.",
          "**8 GB VRAM:** 4B to 8B. **12 to 16 GB VRAM:** 8B to 14B.",
          "**24 GB VRAM:** 14B to 32B. **48 GB or more:** 32B to 70B.",
          "**Work containers:** 2 GB memory and 2 CPUs by default."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Compare models:** send one prompt to several models in the same chat view.",
          "**Ask your documents:** upload files and get answers with cited sources.",
          "**Build artifacts:** have a model write HTML, SVG or code and preview it.",
          "**New in 0.48.0:** a switch to show tool activity, a tool picker that remembers your choice, and ElevenLabs voices from your own account ([release notes](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**An older Node.js.** Version 22.22 or newer is required.",
          "**A busy port.** Check whether 8080 or 3001 is already in use.",
          "**Work shows “Runtime unavailable”.** Docker is missing or not running.",
          "**A phone that opens `localhost`.** Use the server’s network address instead.",
          "**A reverse proxy without WebSocket upgrade**, or a data folder the server cannot write to.",
          "**A blocked macOS desktop app.** Use “Open Anyway” for this app only; leave Gatekeeper on, and do this only for a download from the official releases page. The app is a client and needs a running server."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Libre WebUI vs. Alternatives",
        content: [
          "These self-hosted and desktop chat tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Licence"
        ],
        rows: [
          {
            Tool: "Libre WebUI",
            "Pick it when": "You want a self-hosted browser workspace with team and agent features",
            Licence: "Apache 2.0"
          },
          {
            Tool: "[LibreChat](/power-local-llm/librechat-review)",
            "Pick it when": "You want another self-hosted multi-provider chat interface",
            Licence: "MIT"
          },
          {
            Tool: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want document chat in a desktop or self-hosted app",
            Licence: "MIT"
          },
          {
            Tool: "[Msty](/power-local-llm/msty-review)",
            "Pick it when": "You prefer a desktop chat app for Ollama and cloud models",
            Licence: "Closed source, freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Libre WebUI the same as Open WebUI or LibreChat?",
            a: "No. Libre WebUI is developed by Kroonen AI, Inc. in the libre-webui/libre-webui repository. Open WebUI and LibreChat are separate projects. The Libre WebUI documentation includes a page comparing it with Open WebUI."
          },
          {
            q: "Does Libre WebUI cost anything?",
            a: "According to the website, no vendor account, hosted seat or trial is required, and the licence is Apache 2.0. The README says Kroonen AI funds development and offers optional paid services such as deployment help, security review and support. Cloud providers you connect bill you under their own terms."
          },
          {
            q: "Which models does Libre WebUI use?",
            a: "The Quick Start has you pull a model with Ollama, and the default Docker Compose stack includes an Ollama container. The README lists cloud providers, llama.cpp and MLX LM on Apple Silicon as further options. Cloud connections are optional, according to the maker."
          },
          {
            q: "What hardware does Libre WebUI need?",
            a: "The Quick Start lists Node.js 22.22 or newer, 8 GB RAM as the minimum, 16 GB or more as recommended, 5 GB of disk and an optional GPU. The hardware page says 8 GB RAM without a GPU suits quantized models of 1B to 4B parameters. Docker is only needed for Work."
          },
          {
            q: "Does Libre WebUI work offline?",
            a: "The maker says conversations with a local provider such as Ollama stay on the infrastructure where it runs and that cloud connections are never a silent default. Whether an install stays offline depends on the providers, web search and tools the operator enables."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Libre WebUI suits people who want a self-hosted, browser-based workspace under Apache 2.0 that connects to Ollama and to cloud providers they choose, and who are comfortable running a server, as the maker describes it.",
          "The reservations: the default Docker setup of the optional Work feature gives root-equivalent host control according to the README; and the desktop client needs a server and, according to its docs, ships a macOS build that is not notarized. Speed and accuracy depend on the models you connect. The 0.47.0 release notes describe changes to session handling and sign-in checks, so read them before upgrading a shared server."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/libre-webui/libre-webui) — README and licence.",
          "[Release v0.48.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0) — current version, date and release notes.",
          "[Release v0.47.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0) — version, date and release notes.",
          "[Website](https://librewebui.org/) — features, install paths and maker.",
          "[Privacy policy](https://librewebui.org/privacy/) — telemetry and data handling.",
          "[Terms of service](https://librewebui.org/terms/) — licence, provider costs and responsibilities.",
          "[Quick start](https://docs.librewebui.org/QUICK_START) — requirements and first start.",
          "[Hardware requirements](https://github.com/libre-webui/libre-webui/blob/main/docs/25-HARDWARE_REQUIREMENTS.md) — RAM, VRAM and model sizes.",
          "[Desktop app](https://github.com/libre-webui/libre-webui/blob/main/docs/22-ELECTRON_DESKTOP_APP.md) — installers and signing.",
          "[Security policy](https://github.com/libre-webui/libre-webui/blob/main/SECURITY.md) — reporting and scope.",
          "[Kroonen AI legal register](https://kroonen.ai/legal/) — entity, address and governing law."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local LLM Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat apps side by side.",
          "[AnythingLLM vs PrivateGPT vs Open WebUI for RAG](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — document chat compared.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://librewebui.org",
    nugget: {
      angle: "one npx command to a browser workspace for Ollama",
      fact: "The maker documents starting Libre WebUI with npx libre-webui@latest and connecting it to Ollama; the first account becomes the administrator.",
      sourceUrl: "https://github.com/libre-webui/libre-webui",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/libre-webui-review-hero-de.webp",
    title: "Libre WebUI Rezension: selbst gehosteter Chat für Ollama",
    seoTitle: "Libre WebUI Rezension: selbst gehostet, Apache 2.0",
    intro: "Libre WebUI ist ein selbst gehosteter Web-Arbeitsbereich von Kroonen AI, Inc., der laut Hersteller mit Modellen über Ollama und mit Cloud-Anbietern arbeitet, die der Betreiber hinzufügt. Behandelt werden Funktionen, Datenschutzgrenzen, Sicherheitshinweise und Alternativen.",
    metaDescription: "Libre WebUI: selbst gehosteter Web-Arbeitsbereich unter Apache 2.0 für Ollama und Cloud-Anbieter. Einrichtung, Hardware, Sicherheit, Grenzen.",
    twitterDescription: "Libre WebUI: selbst gehosteter Arbeitsbereich für Chat, Dokumente und Agenten-Aufgaben, mit Ollama und Cloud-Anbietern.",
    audience: "Menschen, die eine Workstation, einen Heimserver oder einen Teamserver betreiben und einen Browser-Arbeitsbereich für Ollama und optionale Cloud-Modelle suchen und wissen wollen, welche Funktionen das Netz oder den Host erreichen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "libre webui test",
    targetKeywords: [
      "libre webui test",
      "libre webui vs open webui",
      "selbst gehostete ollama weboberfläche",
      "libre webui docker installation",
      "libre webui apache 2.0 arbeitsbereich"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Libre WebUI ist ein selbst gehosteter Web-Arbeitsbereich für Chat, Dokumentantworten und Agenten-Aufgaben, der sich mit Ollama und mit Cloud-Anbietern verbindet, die der Betreiber wählt.** Der Hersteller Kroonen AI, Inc. veröffentlicht ihn unter Apache 2.0 und gibt an, dass die Software ohne Anwendungs-Telemetrie ausgeliefert wird.",
    quickAnswerTop: {
      de: {
        question: "Bleiben meine Chats mit Libre WebUI auf meinem eigenen Rechner?",
        answer: "Nur so weit, wie die verbundenen Anbieter es zulassen, laut Hersteller. Die README sagt, dass bei einem lokalen Anbieter wie Ollama Prompts und Antworten dort bleiben, wo der Anbieter läuft, und dass ein entfernter Anbieter die an ihn gesendeten Anfragen erhält. Der Hersteller gibt außerdem an, dass die Software ohne Anwendungs-Telemetrie ausgeliefert wird.",
        bullets: [
          "Apache-2.0-Lizenz, laut Repository.",
          "Webanwendung, gestartet mit npx oder Docker; verbindet sich mit Ollama und optionalen Cloud-Anbietern.",
          "Aktuelle Version: 0.48.0, veröffentlicht am 30. Dezember 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Libre WebUI bekommen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Libre WebUI kann",
        anchor: "what-is-libre-webui"
      },
      {
        label: "Modelle und Grenzen",
        anchor: "model-and-limits"
      },
      {
        label: "Datenschutz und Sicherheit",
        anchor: "privacy"
      },
      {
        label: "Libre WebUI einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Libre WebUI ist ein selbst gehosteter Web-Arbeitsbereich für Chat, Dokumentantworten und Werkzeuge, der sich mit Ollama und mit Cloud-Anbietern verbindet, die der Betreiber wählt."
          },
          {
            type: "plain-terms",
            text: "Sie starten ihn mit einem npx-Befehl oder mit Docker auf dem eigenen Rechner oder Server, öffnen ihn im Browser, legen das erste Konto an, das zum Administrator wird, und verbinden dann die gewünschten Modelle."
          }
        ],
        items: [
          "Hersteller: Kroonen AI, Inc. Lizenz: Apache 2.0, laut Repository. Laut Hersteller ist es kein gehosteter Dienst und braucht kein Herstellerkonto.",
          "Modelle: Ollama sowie Anbieter wie OpenAI, Anthropic, Google und Mistral, die der Betreiber hinzufügt; der Hersteller nennt Cloud-Verbindungen optional.",
          "Laut Hersteller wird die Software ohne Anwendungs-Telemetrie ausgeliefert; ein entfernter Anbieter erhält die an ihn gesendeten Anfragen.",
          "Work, die Agenten-Funktion mit Befehlen in Containern, ist für normale Nutzer standardmäßig aus; die README warnt, dass die Standard-Docker-Einrichtung root-äquivalente Kontrolle über den Host gibt.",
          "Aktuelle Version: 0.48.0, veröffentlicht am 30. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension beruht auf Repository, Dokumentation und Datenschutzerklärung, gelesen am 24. Dezember 2026 und 1. Januar 2027. Libre WebUI wurde nicht selbst ausprobiert."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Libre WebUI bekommen",
        content: [
          "**Führen Sie `npx libre-webui@latest` aus (Node.js 22.22 oder neuer) und öffnen Sie `http://localhost:8080`; das erste angelegte Konto wird zum Administrator.**"
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[librewebui.org](https://librewebui.org/de/)"
          },
          {
            Angebot: "Downloads (Desktop-Client)",
            Link: "[Libre-WebUI-Releases](https://github.com/libre-webui/libre-webui/releases)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Libre WebUI auf GitHub](https://github.com/libre-webui/libre-webui)"
          },
          {
            Angebot: "Schnellstart",
            Link: "[Schnellstart-Dokumentation](https://docs.librewebui.org/de/QUICK_START)"
          },
          {
            Angebot: "Docker-Anleitung",
            Link: "[Docker-Bereitstellung](https://docs.librewebui.org/de/DOCKER)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung](https://librewebui.org/de/privacy/)"
          },
          {
            Angebot: "Nutzungsbedingungen",
            Link: "[Nutzungsbedingungen](https://librewebui.org/de/terms/)"
          },
          {
            Angebot: "Hersteller",
            Link: "[Rechtsregister von Kroonen AI](https://kroonen.ai/legal/)"
          }
        ],
        note: "Bei der npx-Variante wird Ollama separat installiert, wenn Sie Modelle auf eigener Hardware nutzen möchten; der Standard-Docker-Compose-Stack im Repository startet ebenfalls einen Ollama-Container. Ein Helm-Chart und Desktop-Installer sind ebenfalls dokumentiert; die Desktop-App ist ein Client, der einen Libre-WebUI-Server braucht, und der macOS-Build trägt laut Dokumentation eine Ad-hoc-Signatur ohne Notarisierung. Für den Produktivbetrieb rät die README zu festen Geheimnissen, zur Sicherung der Datenbank zusammen mit dem Verschlüsselungsschlüssel und zu HTTPS."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Libre WebUI"
        ],
        rows: [
          {
            Merkmal: "Version",
            "Libre WebUI": "0.48.0"
          },
          {
            Merkmal: "Veröffentlicht",
            "Libre WebUI": "30. Dezember 2026"
          },
          {
            Merkmal: "Letzter Commit (main)",
            "Libre WebUI": "30. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            "Libre WebUI": "Apache 2.0"
          },
          {
            Merkmal: "Plattform",
            "Libre WebUI": "Web-App; npx, Docker, Helm; Desktop-Client"
          },
          {
            Merkmal: "Modelle",
            "Libre WebUI": "Ollama oder Cloud-Anbieter, laut Hersteller"
          },
          {
            Merkmal: "Preis",
            "Libre WebUI": "Laut Hersteller ohne Gebühr; Services optional"
          },
          {
            Merkmal: "Hersteller",
            "Libre WebUI": "Kroonen AI, Inc. (USA, Delaware)"
          },
          {
            Merkmal: "Voraussetzungen",
            "Libre WebUI": "Node.js 22.22+; mind. 8 GB RAM (Doku)"
          }
        ]
      },
      whatIs: {
        id: "what-is-libre-webui",
        title: "Was Libre WebUI kann",
        content: [
          "**Libre WebUI ist ein browserbasierter Arbeitsbereich für den Umgang mit Sprachmodellen: Chat, Antworten aus Ihren Dokumenten, erzeugte Artefakte und Agenten-Aufgaben.** Die README nennt Streaming-Chat mit Mehrmodell-Vergleich und Chat-Verzweigung, Dokumentchat mit Quellenangaben, SearXNG-Websuche, HTML-, SVG- und Code-Artefakte, Spracheingabe und Wiedergabe, Bild- und Videoerzeugung sowie Notizen.",
          "Über den Einzelchat hinaus nennt der Hersteller Team-Kanäle, geteilte Kalender, Rollen und Gruppen, Single Sign-on, eine OpenAI-kompatible API mit begrenzten Tokens, OpenAPI- und MCP-Tool-Server, Kostenerfassung und Modellbewertungen.",
          "Work gibt einem Modell eine dauerhafte Projektumgebung mit Dateien, Terminal und Vorschau in einem Container. Laut README ist es für normale Nutzer standardmäßig deaktiviert, braucht Docker auf dem Backend-Host und hat absichtlich Zugang zum Internet."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Modelle und Grenzen",
        content: [
          "**Libre WebUI steuert die Modellanbieter, die der Betreiber einrichtet.** Der Schnellstart lässt ein Modell mit Ollama laden, der Hersteller nennt Ollama als Standardweg und sagt, die Anbieterliste ändere sich zwischen Versionen."
        ],
        columns: [
          "Punkt",
          "Laut Hersteller",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Modelle",
            "Laut Hersteller": "Ollama; OpenAI, Anthropic, Google, Mistral, weitere",
            Grenze: "Anbieterliste ändert sich je Version"
          },
          {
            Punkt: "Hardware",
            "Laut Hersteller": "Mind. 8 GB RAM, 16 GB+ empfohlen, GPU optional",
            Grenze: "Modellgröße bestimmt den Bedarf"
          },
          {
            Punkt: "Laufzeit",
            "Laut Hersteller": "Node.js 22.22+; Docker optional",
            Grenze: "Docker für Work; npx installiert es nicht"
          },
          {
            Punkt: "Desktop",
            "Laut Hersteller": "Installer für macOS (Apple Silicon), Windows, Linux",
            Grenze: "Client mit Server; macOS nicht notarisiert (Doku)"
          },
          {
            Punkt: "Mobil",
            "Laut Hersteller": "Keine iOS- oder Android-App genannt",
            Grenze: "Weboberfläche im mobilen Browser nutzen"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Sicherheit",
        content: [
          "**Laut Hersteller wird die Software ohne Anwendungs-Telemetrie ausgeliefert, und was den Server verlässt, hängt von den aktivierten Anbietern und Werkzeugen ab.**"
        ],
        items: [
          "Die README sagt, Libre WebUI werde ohne Anwendungs-Telemetrie oder Analysen ausgeliefert. Die Datenschutzerklärung sagt, das Projekt erhalte keine Nutzungstelemetrie und ein OpenTelemetry-Export finde nur statt, wenn ein Betreiber ihn aktiviert.",
          "Laut README bleiben bei einem lokalen Anbieter wie Ollama Prompts und Antworten auf der Infrastruktur, auf der dieser Anbieter läuft; bei einem entfernten Anbieter können Prompts, Antworten, Dokumente und Werkzeugergebnisse an diesen Anbieter gesendet werden.",
          "Der Hersteller sagt, sensible Werte würden mit AES-256-GCM verschlüsselt, und stellt klar, dass dies keine Festplatten- oder Ende-zu-Ende-Verschlüsselung ist.",
          "Die Sicherheitshinweise der README sagen, die Standard-Docker-Compose-Einrichtung binde den Docker-Socket ein, was der Anwendung root-äquivalente Kontrolle über den Host gibt; jeder Administrator sei daher wie ein Host-Administrator zu behandeln. Empfohlen werden ein Socket-Proxy, Kubernetes-Sandboxen oder ein eigener Host.",
          "Die optionalen Modelle über installierte Agenten-CLIs können Claude Code oder Codex mit den Zugangsdaten des Serverbenutzers verfügbar machen, was die README mit Shell-Zugriff gleichsetzt; laut Hersteller lässt sich das abschalten.",
          "Die Datenschutzerklärung der Website betrifft librewebui.org, das bei Cloudflare Pages gehostet ist und das Libre-Bot-Chat-Widget des Herstellers lädt; das ist von der Software getrennt."
        ]
      },
      setup: {
        id: "setup",
        title: "Libre WebUI einrichten",
        numberedItems: [
          "Node.js 22.22 oder neuer installieren.",
          "`npx libre-webui@latest` ausführen und `http://localhost:8080` öffnen.",
          "Das erste Konto anlegen. Es wird Administrator; weitere Registrierungen sind aus, außer Sie setzen `ENABLE_SIGNUP=true`.",
          "Für lokale Modelle Ollama installieren und `ollama pull gemma4:12b` ausführen.",
          "Für die Dokumentsuche zusätzlich `ollama pull nomic-embed-text` ausführen.",
          "Cloud-Schlüssel nur bei Bedarf eintragen. Die Work-Funktion braucht Docker auf dem Server."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "Der [Hardware-Leitfaden](https://docs.librewebui.org/HARDWARE_REQUIREMENTS) nennt diese Startwerte für quantisierte Modelle:",
          "**8 GB RAM ohne GPU:** 1B bis 4B Parameter.",
          "**16 GB RAM:** 4B bis 8B.",
          "**8 GB VRAM:** 4B bis 8B. **12 bis 16 GB VRAM:** 8B bis 14B.",
          "**24 GB VRAM:** 14B bis 32B. **48 GB oder mehr:** 32B bis 70B.",
          "**Work-Container:** standardmäßig 2 GB Speicher und 2 CPUs."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Modelle vergleichen:** einen Prompt in derselben Chat-Ansicht an mehrere Modelle senden.",
          "**Dokumente befragen:** Dateien hochladen und Antworten mit Quellenangaben erhalten.",
          "**Artefakte bauen:** ein Modell HTML, SVG oder Code schreiben lassen und ansehen.",
          "**Neu in 0.48.0:** ein Schalter für die Anzeige der Werkzeugaktivität, eine Werkzeugauswahl mit Gedächtnis und ElevenLabs-Stimmen aus dem eigenen Konto ([Versionshinweise](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Zu altes Node.js.** Nötig ist Version 22.22 oder neuer.",
          "**Belegter Port.** Prüfen, ob 8080 oder 3001 schon genutzt wird.",
          "**Work meldet „Runtime unavailable“.** Docker fehlt oder läuft nicht.",
          "**Das Handy öffnet `localhost`.** Stattdessen die Netzwerkadresse des Servers verwenden.",
          "**Reverse-Proxy ohne WebSocket-Upgrade** oder ein Datenordner, in den der Server nicht schreiben darf.",
          "**macOS blockiert die Desktop-App.** „Trotzdem öffnen“ nur für diese App wählen und Gatekeeper eingeschaltet lassen; das nur bei einem Download von der offiziellen Releases-Seite tun. Die App ist ein Client und braucht einen laufenden Server."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Libre WebUI im Vergleich",
        content: [
          "Diese selbst gehosteten und Desktop-Chat-Tools stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Lizenz"
        ],
        rows: [
          {
            Tool: "Libre WebUI",
            "Wählen, wenn": "Sie einen selbst gehosteten Browser-Arbeitsbereich mit Team- und Agenten-Funktionen wollen",
            Lizenz: "Apache 2.0"
          },
          {
            Tool: "[LibreChat](/de/power-local-llm/librechat-review)",
            "Wählen, wenn": "Sie eine weitere selbst gehostete Chat-Oberfläche für mehrere Anbieter wollen",
            Lizenz: "MIT"
          },
          {
            Tool: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Wählen, wenn": "Sie Dokumentchat in einer Desktop- oder selbst gehosteten App wollen",
            Lizenz: "MIT"
          },
          {
            Tool: "[Msty](/de/power-local-llm/msty-review)",
            "Wählen, wenn": "Sie eine Desktop-Chat-App für Ollama und Cloud-Modelle bevorzugen",
            Lizenz: "Closed Source, Freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Libre WebUI dasselbe wie Open WebUI oder LibreChat?",
            a: "Nein. Libre WebUI wird von Kroonen AI, Inc. im Repository libre-webui/libre-webui entwickelt. Open WebUI und LibreChat sind eigene Projekte. Die Dokumentation von Libre WebUI enthält eine Seite, die es mit Open WebUI vergleicht."
          },
          {
            q: "Kostet Libre WebUI etwas?",
            a: "Laut Website sind weder ein Herstellerkonto noch ein gehosteter Platz oder eine Testphase nötig, und die Lizenz ist Apache 2.0. Die README sagt, Kroonen AI finanziere die Entwicklung und biete optionale kostenpflichtige Leistungen wie Einrichtungshilfe, Sicherheitsprüfung und Support an. Verbundene Cloud-Anbieter rechnen nach ihren eigenen Bedingungen ab."
          },
          {
            q: "Welche Modelle nutzt Libre WebUI?",
            a: "Der Schnellstart lässt ein Modell mit Ollama laden, und der Standard-Docker-Compose-Stack enthält einen Ollama-Container. Die README nennt Cloud-Anbieter, llama.cpp und MLX LM auf Apple Silicon als weitere Optionen. Cloud-Verbindungen sind laut Hersteller optional."
          },
          {
            q: "Welche Hardware braucht Libre WebUI?",
            a: "Der Schnellstart nennt Node.js 22.22 oder neuer, mindestens 8 GB RAM, empfohlen 16 GB oder mehr, 5 GB Speicher und eine optionale GPU. Die Hardware-Seite sagt, 8 GB RAM ohne GPU passten zu quantisierten Modellen mit 1 bis 4 Milliarden Parametern. Docker ist nur für Work nötig."
          },
          {
            q: "Funktioniert Libre WebUI offline?",
            a: "Der Hersteller sagt, Unterhaltungen mit einem lokalen Anbieter wie Ollama blieben auf der Infrastruktur, auf der dieser läuft, und Cloud-Verbindungen seien nie ein stiller Standard. Ob eine Installation offline bleibt, hängt von den Anbietern, der Websuche und den Werkzeugen ab, die der Betreiber aktiviert."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Libre WebUI passt zu Menschen, die einen selbst gehosteten, browserbasierten Arbeitsbereich unter Apache 2.0 wollen, der sich mit Ollama und mit gewählten Cloud-Anbietern verbindet, und die einen Server betreiben können, so wie der Hersteller es beschreibt.",
          "Die Vorbehalte: Die Standard-Docker-Einrichtung der optionalen Work-Funktion gibt laut README root-äquivalente Kontrolle über den Host; und der Desktop-Client braucht einen Server und liefert laut Dokumentation einen nicht notarisierten macOS-Build. Tempo und Genauigkeit hängen von den angebundenen Modellen ab. Die Versionshinweise zu 0.47.0 beschreiben Änderungen an Sitzungen und Anmeldeprüfungen, lesen Sie sie vor einem Update eines gemeinsam genutzten Servers."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/libre-webui/libre-webui) — README und Lizenz.",
          "[Release v0.48.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0) — aktuelle Version, Datum und Versionshinweise.",
          "[Release v0.47.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0) — Version, Datum und Versionshinweise.",
          "[Website](https://librewebui.org/de/) — Funktionen, Installationswege und Hersteller.",
          "[Datenschutzerklärung](https://librewebui.org/de/privacy/) — Telemetrie und Datenverarbeitung.",
          "[Nutzungsbedingungen](https://librewebui.org/de/terms/) — Lizenz, Anbieterkosten und Pflichten.",
          "[Schnellstart](https://docs.librewebui.org/de/QUICK_START) — Voraussetzungen und erster Start.",
          "[Hardware-Anforderungen](https://github.com/libre-webui/libre-webui/blob/main/docs/25-HARDWARE_REQUIREMENTS.md) — RAM, VRAM und Modellgrößen.",
          "[Desktop-App](https://github.com/libre-webui/libre-webui/blob/main/docs/22-ELECTRON_DESKTOP_APP.md) — Installer und Signierung.",
          "[Sicherheitsrichtlinie](https://github.com/libre-webui/libre-webui/blob/main/SECURITY.md) — Meldung und Umfang.",
          "[Rechtsregister von Kroonen AI](https://kroonen.ai/legal/) — Unternehmen, Adresse und anwendbares Recht."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale LLM-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat-Apps nebeneinander.",
          "[AnythingLLM, PrivateGPT und Open WebUI für RAG im Vergleich](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Dokumentchat im Vergleich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/libre-webui-review-hero-es.webp",
    title: "Libre WebUI: análisis del espacio de chat autoalojado para Ollama",
    seoTitle: "Libre WebUI: análisis del espacio autoalojado, Apache 2.0",
    intro: "Libre WebUI es un espacio de trabajo web autoalojado de Kroonen AI, Inc. que, según el fabricante, funciona con modelos ejecutados mediante Ollama y con los proveedores en la nube que añada el operador. El análisis cubre funciones, límites de privacidad, avisos de seguridad y alternativas.",
    metaDescription: "Libre WebUI: espacio web autoalojado con licencia Apache 2.0 para Ollama y la nube. Instalación, hardware, funciones, seguridad y límites.",
    twitterDescription: "Análisis de Libre WebUI: espacio web autoalojado para chat, documentos y tareas de agentes, se conecta a Ollama y a proveedores en la nube.",
    audience: "Personas que gestionan una estación de trabajo, un servidor doméstico o un servidor de equipo y quieren un espacio en el navegador para Ollama y modelos en la nube opcionales, y que desean saber qué funciones llegan a la red o al host.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis libre webui",
    targetKeywords: [
      "análisis libre webui",
      "libre webui vs open webui",
      "interfaz web autoalojada para ollama",
      "instalar libre webui con docker",
      "libre webui apache 2.0"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Libre WebUI es un espacio de trabajo web autoalojado para chat, respuestas sobre documentos y tareas de agentes que se conecta a Ollama y a los proveedores en la nube que elija el operador.** El fabricante, Kroonen AI, Inc., lo publica con licencia Apache 2.0 y afirma que el software se entrega sin telemetría de la aplicación.",
    quickAnswerTop: {
      es: {
        question: "¿Se quedan mis chats en mi propio equipo con Libre WebUI?",
        answer: "Solo en la medida que permitan los proveedores que conectes, según el fabricante. El README dice que con un proveedor local como Ollama los prompts y las respuestas permanecen en la infraestructura donde se ejecuta ese proveedor, y que un proveedor remoto recibe las solicitudes que se le envían. El fabricante también afirma que el software se entrega sin telemetría de la aplicación.",
        bullets: [
          "Licencia Apache 2.0, según el repositorio.",
          "Aplicación web que se inicia con npx o Docker; se conecta a Ollama y a proveedores en la nube opcionales.",
          "Última versión: 0.48.0, publicada el 30 de diciembre de 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Libre WebUI",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Libre WebUI",
        anchor: "what-is-libre-webui"
      },
      {
        label: "Modelos y límites",
        anchor: "model-and-limits"
      },
      {
        label: "Privacidad y seguridad",
        anchor: "privacy"
      },
      {
        label: "Cómo configurar Libre WebUI",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Libre WebUI es un espacio de trabajo web autoalojado para chat, respuestas sobre documentos y herramientas que se conecta a Ollama y a los proveedores en la nube que elija el operador."
          },
          {
            type: "plain-terms",
            text: "Lo inicias con un comando npx o con Docker en tu propio equipo o servidor, lo abres en el navegador, creas la primera cuenta, que pasa a ser la de administrador, y después conectas los modelos que quieras."
          }
        ],
        items: [
          "Fabricante: Kroonen AI, Inc. Licencia: Apache 2.0, según el repositorio. Según el fabricante, no es un servicio alojado y no requiere cuenta del fabricante.",
          "Modelos: Ollama y proveedores como OpenAI, Anthropic, Google y Mistral que añada el operador; el fabricante llama opcionales a las conexiones en la nube.",
          "Según el fabricante, el software se entrega sin telemetría de la aplicación; un proveedor remoto recibe las solicitudes que se le envían.",
          "Work, la función de agentes que ejecuta comandos en contenedores, está desactivada para usuarios normales por defecto; el README advierte de que la configuración Docker por defecto da control equivalente a root sobre el host.",
          "Última versión: 0.48.0, publicada el 30 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en el repositorio, la documentación y la política de privacidad, leídos el 24 de diciembre de 2026 y el 1 de enero de 2027. No hemos probado Libre WebUI."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Libre WebUI",
        content: [
          "**Ejecuta `npx libre-webui@latest` (Node.js 22.22 o superior) y abre `http://localhost:8080`; la primera cuenta creada pasa a ser la de administrador.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[librewebui.org](https://librewebui.org/es/)"
          },
          {
            Elemento: "Descargas (cliente de escritorio)",
            Enlace: "[Versiones de Libre WebUI](https://github.com/libre-webui/libre-webui/releases)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Libre WebUI en GitHub](https://github.com/libre-webui/libre-webui)"
          },
          {
            Elemento: "Inicio rápido",
            Enlace: "[Documentación de inicio rápido](https://docs.librewebui.org/es/QUICK_START)"
          },
          {
            Elemento: "Guía de Docker",
            Enlace: "[Despliegue con Docker](https://docs.librewebui.org/es/DOCKER)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad](https://librewebui.org/es/privacy/)"
          },
          {
            Elemento: "Términos del servicio",
            Enlace: "[Términos del servicio](https://librewebui.org/es/terms/)"
          },
          {
            Elemento: "Fabricante",
            Enlace: "[Registro legal de Kroonen AI](https://kroonen.ai/legal/)"
          }
        ],
        note: "En la vía npx, Ollama se instala por separado cuando quieres modelos en tu propio hardware; la pila Docker Compose por defecto del repositorio también arranca un contenedor de Ollama. También están documentados un chart de Helm y instaladores de escritorio; la app de escritorio es un cliente que necesita un servidor de Libre WebUI, y la compilación para macOS usa una firma ad hoc sin notarizar, según la documentación. Para producción, el README aconseja secretos estables, copia de seguridad de la base de datos junto con la clave de cifrado y HTTPS."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Libre WebUI"
        ],
        rows: [
          {
            Atributo: "Versión",
            "Libre WebUI": "0.48.0"
          },
          {
            Atributo: "Publicada",
            "Libre WebUI": "30 de diciembre de 2026"
          },
          {
            Atributo: "Último commit (main)",
            "Libre WebUI": "30 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            "Libre WebUI": "Apache 2.0"
          },
          {
            Atributo: "Plataforma",
            "Libre WebUI": "App web; npx, Docker, Helm; cliente de escritorio"
          },
          {
            Atributo: "Modelos",
            "Libre WebUI": "Ollama o proveedores en la nube, según el fabricante"
          },
          {
            Atributo: "Precio",
            "Libre WebUI": "Sin coste según el fabricante; servicios opcionales"
          },
          {
            Atributo: "Fabricante",
            "Libre WebUI": "Kroonen AI, Inc. (EE. UU., Delaware)"
          },
          {
            Atributo: "Requisitos",
            "Libre WebUI": "Node.js 22.22+; 8 GB de RAM mínimo (docs)"
          }
        ]
      },
      whatIs: {
        id: "what-is-libre-webui",
        title: "Qué hace Libre WebUI",
        content: [
          "**Libre WebUI es un espacio de trabajo en el navegador para trabajar con modelos de lenguaje: chat, respuestas a partir de tus documentos, artefactos generados y tareas de agentes.** El README enumera chat con streaming, comparación de varios modelos y bifurcación de chats, chat con documentos y fuentes citadas, búsqueda web con SearXNG, artefactos HTML, SVG y de código, dictado y reproducción de voz, generación de imágenes y vídeo, y notas.",
          "Más allá del chat individual, el fabricante cita canales de equipo, calendarios compartidos, roles y grupos, inicio de sesión único, una API compatible con OpenAI con tokens acotados, servidores de herramientas OpenAPI y MCP, seguimiento de costes de uso y evaluaciones de modelos.",
          "Work da a un modelo un entorno de proyecto persistente con archivos, terminal y vista previa dentro de un contenedor. Según el README, está desactivado para usuarios normales por defecto, necesita Docker en el host del backend y tiene acceso a internet por diseño."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Modelos y límites",
        content: [
          "**Libre WebUI maneja los proveedores de modelos que configura el operador.** El inicio rápido hace descargar un modelo con Ollama, el fabricante nombra Ollama como vía por defecto y dice que la lista de proveedores cambia entre versiones."
        ],
        columns: [
          "Elemento",
          "Según el fabricante",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Modelos",
            "Según el fabricante": "Ollama; OpenAI, Anthropic, Google, Mistral, otros",
            "Límite": "La lista cambia entre versiones"
          },
          {
            Elemento: "Hardware",
            "Según el fabricante": "Mín. 8 GB de RAM, 16 GB+ aconsejados, GPU opcional",
            "Límite": "El tamaño del modelo fija la necesidad"
          },
          {
            Elemento: "Entorno",
            "Según el fabricante": "Node.js 22.22+; Docker opcional",
            "Límite": "Docker para Work; npx no lo instala"
          },
          {
            Elemento: "Escritorio",
            "Según el fabricante": "Instaladores para macOS (Apple Silicon), Windows, Linux",
            "Límite": "Cliente con servidor; macOS sin notarizar (docs)"
          },
          {
            Elemento: "Móvil",
            "Según el fabricante": "Sin app para iOS ni Android listada",
            "Límite": "Usa la interfaz web en el navegador móvil"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y seguridad",
        content: [
          "**Según el fabricante, el software se entrega sin telemetría de la aplicación, y lo que sale de tu servidor depende de los proveedores y herramientas que actives.**"
        ],
        items: [
          "El README dice que Libre WebUI se entrega sin telemetría ni analítica de la aplicación. La política de privacidad dice que el proyecto no recibe telemetría de uso del producto y que la exportación de OpenTelemetry solo se produce si un operador la activa.",
          "Según el README, con un proveedor local como Ollama los prompts y las respuestas permanecen en la infraestructura donde se ejecuta ese proveedor; con un proveedor remoto, los prompts, las respuestas, los documentos y los resultados de herramientas pueden enviarse a ese proveedor.",
          "El fabricante dice que los valores sensibles se cifran con AES-256-GCM y aclara que no se trata de cifrado de disco completo ni de extremo a extremo.",
          "Las notas de seguridad del README dicen que la configuración por defecto de Docker Compose monta el socket de Docker, lo que da a la aplicación control equivalente a root sobre el host, por lo que cada administrador debe tratarse como administrador del host; sugiere un proxy de socket, sandboxes de Kubernetes o un host aparte.",
          "Los modelos opcionales mediante CLI de agentes instalados pueden exponer Claude Code o Codex con las credenciales del usuario del servidor, lo que el README equipara a dar acceso al shell; según el fabricante, puede desactivarse.",
          "La política de privacidad del sitio web cubre librewebui.org, alojado en Cloudflare Pages y que carga el widget de chat Libre Bot del fabricante; es independiente del software."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Libre WebUI",
        numberedItems: [
          "Instala Node.js 22.22 o posterior.",
          "Ejecuta `npx libre-webui@latest` y abre `http://localhost:8080`.",
          "Crea la primera cuenta. Será la administradora; los registros posteriores están cerrados salvo con `ENABLE_SIGNUP=true`.",
          "Para modelos locales, instala Ollama y ejecuta `ollama pull gemma4:12b`.",
          "Para buscar en documentos, ejecuta además `ollama pull nomic-embed-text`.",
          "Añade claves de la nube solo si las quieres. La función Work necesita Docker en el servidor."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "La [guía de hardware](https://docs.librewebui.org/HARDWARE_REQUIREMENTS) da estos puntos de partida para modelos cuantizados:",
          "**8 GB de RAM sin GPU:** de 1B a 4B parámetros.",
          "**16 GB de RAM:** 4B a 8B.",
          "**8 GB de VRAM:** 4B a 8B. **12 a 16 GB de VRAM:** 8B a 14B.",
          "**24 GB de VRAM:** 14B a 32B. **48 GB o más:** 32B a 70B.",
          "**Contenedores de Work:** 2 GB de memoria y 2 CPU por defecto."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Comparar modelos:** envía una misma instrucción a varios modelos en la misma vista.",
          "**Preguntar a tus documentos:** sube archivos y recibe respuestas con fuentes citadas.",
          "**Crear artefactos:** pide HTML, SVG o código y previsualízalo.",
          "**Nuevo en 0.48.0:** un interruptor para mostrar la actividad de las herramientas, un selector que recuerda tu elección y las voces de ElevenLabs de tu cuenta ([notas](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Un Node.js antiguo.** Se necesita la 22.22 o posterior.",
          "**Un puerto ocupado.** Comprueba si 8080 o 3001 ya están en uso.",
          "**Work muestra «Runtime unavailable».** Docker falta o no está en marcha.",
          "**El móvil abre `localhost`.** Usa la dirección de red del servidor.",
          "**Un proxy inverso sin actualización a WebSocket**, o una carpeta de datos sin permiso de escritura.",
          "**macOS bloquea la app de escritorio.** Usa «Abrir igualmente» solo para esta app y deja Gatekeeper activo, y hazlo solo con una descarga de la página oficial de releases. La app es un cliente y necesita un servidor en marcha."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Libre WebUI frente a alternativas",
        content: [
          "Estas herramientas de chat autoalojadas y de escritorio también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Licencia"
        ],
        rows: [
          {
            Herramienta: "Libre WebUI",
            "Elígela cuando": "Quieres un espacio autoalojado en el navegador con funciones de equipo y agentes",
            Licencia: "Apache 2.0"
          },
          {
            Herramienta: "[LibreChat](/es/power-local-llm/librechat-review)",
            "Elígela cuando": "Quieres otra interfaz de chat autoalojada para varios proveedores",
            Licencia: "MIT"
          },
          {
            Herramienta: "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela cuando": "Quieres chat con documentos en una app de escritorio o autoalojada",
            Licencia: "MIT"
          },
          {
            Herramienta: "[Msty](/es/power-local-llm/msty-review)",
            "Elígela cuando": "Prefieres una app de chat de escritorio para Ollama y modelos en la nube",
            Licencia: "Código cerrado, freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Libre WebUI es lo mismo que Open WebUI o LibreChat?",
            a: "No. Libre WebUI lo desarrolla Kroonen AI, Inc. en el repositorio libre-webui/libre-webui. Open WebUI y LibreChat son proyectos distintos. La documentación de Libre WebUI incluye una página que lo compara con Open WebUI."
          },
          {
            q: "¿Libre WebUI cuesta algo?",
            a: "Según el sitio web, no hace falta cuenta del fabricante, plaza alojada ni periodo de prueba, y la licencia es Apache 2.0. El README dice que Kroonen AI financia el desarrollo y ofrece servicios de pago opcionales, como ayuda con el despliegue, revisión de seguridad y soporte. Los proveedores en la nube que conectes te facturan según sus propios términos."
          },
          {
            q: "¿Qué modelos usa Libre WebUI?",
            a: "El inicio rápido hace descargar un modelo con Ollama, y la pila Docker Compose por defecto incluye un contenedor de Ollama. El README cita proveedores en la nube, llama.cpp y MLX LM en Apple Silicon como otras opciones. Las conexiones en la nube son opcionales, según el fabricante."
          },
          {
            q: "¿Qué hardware necesita Libre WebUI?",
            a: "El inicio rápido indica Node.js 22.22 o superior, 8 GB de RAM como mínimo, 16 GB o más como recomendación, 5 GB de disco y una GPU opcional. La página de hardware dice que 8 GB de RAM sin GPU encajan con modelos cuantizados de 1B a 4B parámetros. Docker solo hace falta para Work."
          },
          {
            q: "¿Libre WebUI funciona sin conexión?",
            a: "El fabricante dice que las conversaciones con un proveedor local como Ollama permanecen en la infraestructura donde se ejecuta y que las conexiones en la nube nunca son un valor por defecto silencioso. Que una instalación siga sin conexión depende de los proveedores, la búsqueda web y las herramientas que active el operador."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Libre WebUI encaja con quienes quieren un espacio de trabajo autoalojado en el navegador, con licencia Apache 2.0, que se conecte a Ollama y a los proveedores en la nube que elijan, y que se sienten cómodos gestionando un servidor, tal como lo describe el fabricante.",
          "Las reservas: la configuración Docker por defecto de la función opcional Work da control equivalente a root sobre el host según el README; y el cliente de escritorio necesita un servidor e incluye, según su documentación, una compilación para macOS sin notarizar. La velocidad y la precisión dependen de los modelos que conectes. Las notas de la versión 0.47.0 describen cambios en las sesiones y en las comprobaciones de inicio de sesión, así que léelas antes de actualizar un servidor compartido."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/libre-webui/libre-webui) — README y licencia.",
          "[Versión v0.48.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0) — versión actual, fecha y notas.",
          "[Versión v0.47.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0) — versión, fecha y notas.",
          "[Sitio web](https://librewebui.org/es/) — funciones, vías de instalación y fabricante.",
          "[Política de privacidad](https://librewebui.org/es/privacy/) — telemetría y tratamiento de datos.",
          "[Términos del servicio](https://librewebui.org/es/terms/) — licencia, costes de proveedores y responsabilidades.",
          "[Inicio rápido](https://docs.librewebui.org/es/QUICK_START) — requisitos y primer arranque.",
          "[Requisitos de hardware](https://github.com/libre-webui/libre-webui/blob/main/docs/25-HARDWARE_REQUIREMENTS.md) — RAM, VRAM y tamaños de modelo.",
          "[App de escritorio](https://github.com/libre-webui/libre-webui/blob/main/docs/22-ELECTRON_DESKTOP_APP.md) — instaladores y firma.",
          "[Política de seguridad](https://github.com/libre-webui/libre-webui/blob/main/SECURITY.md) — notificación y alcance.",
          "[Registro legal de Kroonen AI](https://kroonen.ai/legal/) — entidad, dirección y ley aplicable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Asistentes de chat con LLM locales: comparativa](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat lado a lado.",
          "[AnythingLLM, PrivateGPT y Open WebUI para RAG](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — chat con documentos comparado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/libre-webui-review-hero-fr.webp",
    title: "Avis Libre WebUI : chat auto-hébergé pour Ollama",
    seoTitle: "Avis Libre WebUI : auto-hébergé, Apache 2.0",
    intro: "Libre WebUI est un espace de travail web auto-hébergé de Kroonen AI, Inc. qui, selon l’éditeur, fonctionne avec des modèles exécutés via Ollama et avec les fournisseurs cloud ajoutés par l’opérateur. Nous présentons les fonctions, les limites de confidentialité, les notes de sécurité et les alternatives.",
    metaDescription: "Libre WebUI : espace web auto-hébergé sous licence Apache 2.0 pour Ollama et le cloud. Installation, matériel, fonctions, sécurité et limites.",
    twitterDescription: "Libre WebUI : espace auto-hébergé pour le chat, les documents et les tâches d’agents, relié à Ollama et à des fournisseurs cloud.",
    audience: "Personnes qui exploitent un poste de travail, un serveur domestique ou un serveur d’équipe et veulent un espace dans le navigateur pour Ollama et des modèles cloud optionnels, et qui veulent savoir quelles fonctions atteignent le réseau ou l’hôte.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test libre webui",
    targetKeywords: [
      "test libre webui",
      "libre webui vs open webui",
      "interface web auto-hébergée pour ollama",
      "installer libre webui avec docker",
      "libre webui apache 2.0"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Libre WebUI est un espace de travail web auto-hébergé pour le chat, les réponses sur documents et les tâches d’agents, relié à Ollama et aux fournisseurs cloud choisis par l’opérateur.** L’éditeur, Kroonen AI, Inc., le publie sous licence Apache 2.0 et indique que le logiciel est livré sans télémétrie d’application.",
    quickAnswerTop: {
      fr: {
        question: "Mes conversations restent-elles sur ma propre machine avec Libre WebUI ?",
        answer: "Seulement dans la mesure où les fournisseurs connectés le permettent, selon l’éditeur. Le README indique qu’avec un fournisseur local comme Ollama, les prompts et les réponses restent sur l’infrastructure où ce fournisseur s’exécute, et qu’un fournisseur distant reçoit les requêtes qui lui sont envoyées. L’éditeur indique aussi que le logiciel est livré sans télémétrie d’application.",
        bullets: [
          "Licence Apache 2.0, selon le dépôt.",
          "Application web lancée avec npx ou Docker ; se connecte à Ollama et à des fournisseurs cloud optionnels.",
          "Dernière version : 0.48.0, publiée le 30 décembre 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Libre WebUI",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Libre WebUI",
        anchor: "what-is-libre-webui"
      },
      {
        label: "Modèles et limites",
        anchor: "model-and-limits"
      },
      {
        label: "Confidentialité et sécurité",
        anchor: "privacy"
      },
      {
        label: "Installer et configurer Libre WebUI",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Libre WebUI est un espace de travail web auto-hébergé pour le chat, les réponses sur documents et les outils, relié à Ollama et aux fournisseurs cloud choisis par l’opérateur."
          },
          {
            type: "plain-terms",
            text: "Vous le lancez avec une commande npx ou avec Docker sur votre propre ordinateur ou serveur, l’ouvrez dans le navigateur, créez le premier compte, qui devient administrateur, puis connectez les modèles de votre choix."
          }
        ],
        items: [
          "Éditeur : Kroonen AI, Inc. Licence : Apache 2.0, selon le dépôt. Selon l’éditeur, ce n’est pas un service hébergé et il ne demande aucun compte chez l’éditeur.",
          "Modèles : Ollama, plus des fournisseurs comme OpenAI, Anthropic, Google et Mistral ajoutés par l’opérateur ; l’éditeur qualifie les connexions cloud d’optionnelles.",
          "Selon l’éditeur, le logiciel est livré sans télémétrie d’application ; un fournisseur distant reçoit les requêtes qui lui sont envoyées.",
          "Work, la fonction d’agents qui exécute des commandes dans des conteneurs, est désactivée par défaut pour les utilisateurs ordinaires ; le README avertit que la configuration Docker par défaut donne un contrôle équivalent à root sur l’hôte.",
          "Dernière version : 0.48.0, publiée le 30 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur le dépôt, la documentation et la politique de confidentialité, lus le 24 décembre 2026 et le 1er janvier 2027. Libre WebUI n’a pas été essayé par nous."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Libre WebUI",
        content: [
          "**Exécutez `npx libre-webui@latest` (Node.js 22.22 ou plus récent) et ouvrez `http://localhost:8080` ; le premier compte créé devient administrateur.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[librewebui.org](https://librewebui.org/fr/)"
          },
          {
            "Élément": "Téléchargements (client de bureau)",
            Lien: "[Versions de Libre WebUI](https://github.com/libre-webui/libre-webui/releases)"
          },
          {
            "Élément": "Code source",
            Lien: "[Libre WebUI sur GitHub](https://github.com/libre-webui/libre-webui)"
          },
          {
            "Élément": "Démarrage rapide",
            Lien: "[Documentation de démarrage rapide](https://docs.librewebui.org/fr/QUICK_START)"
          },
          {
            "Élément": "Guide Docker",
            Lien: "[Déploiement avec Docker](https://docs.librewebui.org/fr/DOCKER)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité](https://librewebui.org/fr/privacy/)"
          },
          {
            "Élément": "Conditions d’utilisation",
            Lien: "[Conditions d’utilisation](https://librewebui.org/fr/terms/)"
          },
          {
            "Élément": "Éditeur",
            Lien: "[Registre légal de Kroonen AI](https://kroonen.ai/legal/)"
          }
        ],
        note: "Avec npx, Ollama s’installe séparément quand vous voulez des modèles sur votre propre matériel ; la pile Docker Compose par défaut du dépôt démarre aussi un conteneur Ollama. Un chart Helm et des installateurs de bureau sont également documentés ; l’application de bureau est un client qui a besoin d’un serveur Libre WebUI, et la version macOS utilise une signature ad hoc non notariée, selon la documentation. Pour la production, le README conseille des secrets stables, la sauvegarde de la base avec la clé de chiffrement et HTTPS."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Libre WebUI"
        ],
        rows: [
          {
            "Critère": "Version",
            "Libre WebUI": "0.48.0"
          },
          {
            "Critère": "Publiée",
            "Libre WebUI": "30 décembre 2026"
          },
          {
            "Critère": "Dernier commit (main)",
            "Libre WebUI": "30 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Libre WebUI": "Apache 2.0"
          },
          {
            "Critère": "Plateforme",
            "Libre WebUI": "App web ; npx, Docker, Helm ; client de bureau"
          },
          {
            "Critère": "Modèles",
            "Libre WebUI": "Ollama ou fournisseurs cloud, selon l’éditeur"
          },
          {
            "Critère": "Prix",
            "Libre WebUI": "Sans frais selon l’éditeur ; services optionnels"
          },
          {
            "Critère": "Éditeur",
            "Libre WebUI": "Kroonen AI, Inc. (États-Unis, Delaware)"
          },
          {
            "Critère": "Prérequis",
            "Libre WebUI": "Node.js 22.22+ ; 8 Go de RAM minimum (docs)"
          }
        ]
      },
      whatIs: {
        id: "what-is-libre-webui",
        title: "Ce que fait Libre WebUI",
        content: [
          "**Libre WebUI est un espace de travail dans le navigateur pour utiliser des modèles de langage : chat, réponses tirées de vos documents, artefacts générés et tâches d’agents.** Le README cite le chat en streaming avec comparaison de plusieurs modèles et bifurcation de conversations, le chat sur documents avec sources citées, la recherche web SearXNG, des artefacts HTML, SVG et code, la dictée et la lecture vocales, la génération d’images et de vidéos, et des notes.",
          "Au-delà du chat individuel, l’éditeur cite des canaux d’équipe, des agendas partagés, des rôles et des groupes, l’authentification unique, une API compatible OpenAI avec des jetons à portée limitée, des serveurs d’outils OpenAPI et MCP, le suivi des coûts d’usage et des évaluations de modèles.",
          "Work donne à un modèle un environnement de projet persistant avec fichiers, terminal et aperçu dans un conteneur. Selon le README, il est désactivé par défaut pour les utilisateurs ordinaires, exige Docker sur l’hôte du backend et dispose d’un accès internet par conception."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Modèles et limites",
        content: [
          "**Libre WebUI pilote les fournisseurs de modèles que configure l’opérateur.** Le démarrage rapide fait télécharger un modèle avec Ollama, l’éditeur désigne Ollama comme voie par défaut et dit que la liste des fournisseurs change entre les versions."
        ],
        columns: [
          "Élément",
          "Selon l’éditeur",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Modèles",
            "Selon l’éditeur": "Ollama ; OpenAI, Anthropic, Google, Mistral, autres",
            Limite: "Liste variable selon la version"
          },
          {
            "Élément": "Matériel",
            "Selon l’éditeur": "8 Go de RAM min., 16 Go+ conseillés, GPU optionnel",
            Limite: "La taille du modèle fixe le besoin"
          },
          {
            "Élément": "Exécution",
            "Selon l’éditeur": "Node.js 22.22+ ; Docker optionnel",
            Limite: "Docker pour Work ; npx ne l’installe pas"
          },
          {
            "Élément": "Bureau",
            "Selon l’éditeur": "Installateurs macOS (Apple Silicon), Windows, Linux",
            Limite: "Client avec serveur ; macOS non notarié (docs)"
          },
          {
            "Élément": "Mobile",
            "Selon l’éditeur": "Aucune appli iOS ou Android listée",
            Limite: "Utiliser l’interface web du navigateur mobile"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et sécurité",
        content: [
          "**Selon l’éditeur, le logiciel est livré sans télémétrie d’application, et ce qui quitte votre serveur dépend des fournisseurs et des outils que vous activez.**"
        ],
        items: [
          "Le README indique que Libre WebUI est livré sans télémétrie ni analytique d’application. La politique de confidentialité dit que le projet ne reçoit aucune télémétrie d’usage et que l’export OpenTelemetry n’a lieu que si un opérateur l’active.",
          "Selon le README, avec un fournisseur local comme Ollama, les prompts et les réponses restent sur l’infrastructure où ce fournisseur s’exécute ; avec un fournisseur distant, les prompts, réponses, documents et résultats d’outils peuvent lui être envoyés.",
          "L’éditeur dit que les valeurs sensibles sont chiffrées avec AES-256-GCM et précise qu’il ne s’agit ni d’un chiffrement de disque complet ni d’un chiffrement de bout en bout.",
          "Les notes de sécurité du README indiquent que la configuration Docker Compose par défaut monte le socket Docker, ce qui donne à l’application un contrôle équivalent à root sur l’hôte ; chaque administrateur doit donc être traité comme administrateur de l’hôte. Il suggère un proxy de socket, des bacs à sable Kubernetes ou un hôte séparé.",
          "Les modèles optionnels via des CLI d’agents installées peuvent exposer Claude Code ou Codex avec les identifiants de l’utilisateur du serveur, ce que le README assimile à un accès shell ; selon l’éditeur, cela peut être désactivé.",
          "La politique de confidentialité du site couvre librewebui.org, hébergé sur Cloudflare Pages et qui charge le widget de chat Libre Bot de l’éditeur ; elle est distincte du logiciel."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Libre WebUI",
        numberedItems: [
          "Installez Node.js 22.22 ou plus récent.",
          "Lancez `npx libre-webui@latest` puis ouvrez `http://localhost:8080`.",
          "Créez le premier compte. Il devient administrateur ; les inscriptions suivantes sont fermées sauf avec `ENABLE_SIGNUP=true`.",
          "Pour des modèles locaux, installez Ollama et lancez `ollama pull gemma4:12b`.",
          "Pour la recherche dans les documents, lancez aussi `ollama pull nomic-embed-text`.",
          "N’ajoutez des clés cloud que si vous en voulez. La fonction Work exige Docker sur le serveur."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        items: [
          "Le [guide matériel](https://docs.librewebui.org/HARDWARE_REQUIREMENTS) donne ces repères pour des modèles quantifiés :",
          "**8 Go de RAM sans GPU :** 1 à 4 milliards de paramètres.",
          "**16 Go de RAM :** 4B à 8B.",
          "**8 Go de VRAM :** 4B à 8B. **12 à 16 Go de VRAM :** 8B à 14B.",
          "**24 Go de VRAM :** 14B à 32B. **48 Go ou plus :** 32B à 70B.",
          "**Conteneurs Work :** 2 Go de mémoire et 2 CPU par défaut."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Comparer des modèles :** envoyez une même requête à plusieurs modèles dans une seule vue.",
          "**Interroger vos documents :** déposez des fichiers et obtenez des réponses avec les sources.",
          "**Créer des artefacts :** faites écrire du HTML, du SVG ou du code et prévisualisez-le.",
          "**Nouveau en 0.48.0 :** un interrupteur pour afficher l’activité des outils, un sélecteur d’outils qui mémorise votre choix et les voix ElevenLabs de votre compte ([notes de version](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Un Node.js trop ancien.** Il faut la version 22.22 ou plus.",
          "**Un port occupé.** Vérifiez si 8080 ou 3001 est déjà utilisé.",
          "**Work affiche « Runtime unavailable ».** Docker est absent ou arrêté.",
          "**Un téléphone qui ouvre `localhost`.** Utilisez l’adresse réseau du serveur.",
          "**Un proxy inverse sans mise à niveau WebSocket**, ou un dossier de données où le serveur ne peut pas écrire.",
          "**macOS bloque l’application de bureau.** Utilisez « Ouvrir quand même » pour cette seule application et laissez Gatekeeper actif, et seulement pour un fichier issu de la page officielle des releases. L’application est un client et exige un serveur en marche."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Libre WebUI face aux alternatives",
        content: [
          "Ces outils de chat auto-hébergés et de bureau figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Licence"
        ],
        rows: [
          {
            Outil: "Libre WebUI",
            "À choisir si": "Vous voulez un espace auto-hébergé dans le navigateur avec des fonctions d’équipe et d’agents",
            Licence: "Apache 2.0"
          },
          {
            Outil: "[LibreChat](/fr/power-local-llm/librechat-review)",
            "À choisir si": "Vous voulez une autre interface de chat auto-hébergée multi-fournisseurs",
            Licence: "MIT"
          },
          {
            Outil: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez du chat sur documents dans une appli de bureau ou auto-hébergée",
            Licence: "MIT"
          },
          {
            Outil: "[Msty](/fr/power-local-llm/msty-review)",
            "À choisir si": "Vous préférez une appli de chat de bureau pour Ollama et les modèles cloud",
            Licence: "Code fermé, freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Libre WebUI est-il identique à Open WebUI ou à LibreChat ?",
            a: "Non. Libre WebUI est développé par Kroonen AI, Inc. dans le dépôt libre-webui/libre-webui. Open WebUI et LibreChat sont des projets distincts. La documentation de Libre WebUI comprend une page qui le compare à Open WebUI."
          },
          {
            q: "Libre WebUI coûte-t-il quelque chose ?",
            a: "Selon le site, aucun compte chez l’éditeur, aucune place hébergée ni période d’essai n’est requis, et la licence est Apache 2.0. Le README indique que Kroonen AI finance le développement et propose des services payants optionnels, comme l’aide au déploiement, l’audit de sécurité et le support. Les fournisseurs cloud connectés vous facturent selon leurs propres conditions."
          },
          {
            q: "Quels modèles Libre WebUI utilise-t-il ?",
            a: "Le démarrage rapide fait télécharger un modèle avec Ollama, et la pile Docker Compose par défaut inclut un conteneur Ollama. Le README cite des fournisseurs cloud, llama.cpp et MLX LM sur Apple Silicon comme autres options. Les connexions cloud sont optionnelles, selon l’éditeur."
          },
          {
            q: "De quel matériel Libre WebUI a-t-il besoin ?",
            a: "Le démarrage rapide indique Node.js 22.22 ou plus récent, 8 Go de RAM au minimum, 16 Go ou plus recommandés, 5 Go de disque et un GPU optionnel. La page matériel dit que 8 Go de RAM sans GPU conviennent à des modèles quantifiés de 1 à 4 milliards de paramètres. Docker n’est nécessaire que pour Work."
          },
          {
            q: "Libre WebUI fonctionne-t-il hors ligne ?",
            a: "L’éditeur dit que les conversations avec un fournisseur local comme Ollama restent sur l’infrastructure où il s’exécute et que les connexions cloud ne sont jamais un réglage par défaut silencieux. Qu’une installation reste hors ligne dépend des fournisseurs, de la recherche web et des outils que l’opérateur active."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Libre WebUI convient à ceux qui veulent un espace de travail auto-hébergé dans le navigateur, sous licence Apache 2.0, relié à Ollama et aux fournisseurs cloud de leur choix, et qui savent exploiter un serveur, tel que l’éditeur le décrit.",
          "Les réserves : la configuration Docker par défaut de la fonction optionnelle Work donne un contrôle équivalent à root sur l’hôte selon le README ; et le client de bureau exige un serveur et fournit, selon sa documentation, une version macOS non notariée. La vitesse et la précision dépendent des modèles reliés. Les notes de la version 0.47.0 décrivent des changements dans les sessions et les vérifications de connexion : lisez-les avant de mettre à jour un serveur partagé."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/libre-webui/libre-webui) — README et licence.",
          "[Version v0.48.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0) — version actuelle, date et notes de version.",
          "[Version v0.47.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0) — version, date et notes de version.",
          "[Site web](https://librewebui.org/fr/) — fonctions, voies d’installation et éditeur.",
          "[Politique de confidentialité](https://librewebui.org/fr/privacy/) — télémétrie et traitement des données.",
          "[Conditions d’utilisation](https://librewebui.org/fr/terms/) — licence, coûts des fournisseurs et responsabilités.",
          "[Démarrage rapide](https://docs.librewebui.org/fr/QUICK_START) — prérequis et premier lancement.",
          "[Exigences matérielles](https://github.com/libre-webui/libre-webui/blob/main/docs/25-HARDWARE_REQUIREMENTS.md) — RAM, VRAM et tailles de modèles.",
          "[Application de bureau](https://github.com/libre-webui/libre-webui/blob/main/docs/22-ELECTRON_DESKTOP_APP.md) — installateurs et signature.",
          "[Politique de sécurité](https://github.com/libre-webui/libre-webui/blob/main/SECURITY.md) — signalement et périmètre.",
          "[Registre légal de Kroonen AI](https://kroonen.ai/legal/) — entité, adresse et droit applicable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Assistants de chat LLM locaux : comparatif](/fr/power-local-llm/local-llm-chat-assistants-compared) — applis de chat côte à côte.",
          "[AnythingLLM, PrivateGPT et Open WebUI pour le RAG](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — chat sur documents comparé.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/libre-webui-review-hero-ja.webp",
    title: "Libre WebUI レビュー：Ollama向けのセルフホスト型チャット環境",
    seoTitle: "Libre WebUI評価：セルフホスト、Apache 2.0",
    intro: "Libre WebUIは、Kroonen AI, Inc.が提供するセルフホスト型のWebワークスペースです。メーカーによると、Ollama経由で動かすモデルと、運用者が追加するクラウドプロバイダーの両方に対応します。本レビューでは機能、プライバシー上の限界、セキュリティ上の注意点、代替ツールを扱います。",
    metaDescription: "Libre WebUIはApache 2.0のセルフホスト型Webワークスペースで、Ollamaやクラウドに接続します。導入手順、必要な性能、機能、注意点を解説。",
    twitterDescription: "Libre WebUIレビュー：チャット、文書、エージェント作業のためのセルフホスト型Webワークスペース。OllamaとクラウドAPIに接続。",
    audience: "ワークステーション、自宅サーバー、チーム用サーバーを運用し、Ollamaと任意のクラウドモデル向けにブラウザ上の作業環境を探していて、どの機能がネットワークやホストに影響するかを知りたい方。",
    readTime: "読了6分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "libre webui レビュー",
    targetKeywords: [
      "libre webui レビュー",
      "libre webui open webui 違い",
      "ollama セルフホスト Web UI",
      "libre webui docker 導入",
      "libre webui apache 2.0"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Libre WebUIは、チャット、文書への回答、エージェント作業のためのセルフホスト型Webワークスペースで、Ollamaと、運用者が選ぶクラウドプロバイダーに接続します。** 開発元のKroonen AI, Inc.はApache 2.0で公開し、アプリケーションのテレメトリなしで配布していると述べています。",
    quickAnswerTop: {
      ja: {
        question: "Libre WebUIでは、チャットは自分のマシン内にとどまりますか？",
        answer: "メーカーによると、接続するプロバイダー次第です。READMEは、Ollamaのようなローカルプロバイダーではプロンプトと応答がそのプロバイダーの動くインフラ内に残り、リモートプロバイダーには送信したリクエストが渡ると説明しています。メーカーはまた、アプリケーションのテレメトリなしで配布していると述べています。",
        bullets: [
          "リポジトリによるとライセンスはApache 2.0。",
          "npxまたはDockerで起動するWebアプリで、Ollamaと任意のクラウドプロバイダーに接続。",
          "最新リリース：0.48.0（2026年12月30日公開）。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Libre WebUIの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-libre-webui"
      },
      {
        label: "モデルと限界",
        anchor: "model-and-limits"
      },
      {
        label: "プライバシーとセキュリティ",
        anchor: "privacy"
      },
      {
        label: "Libre WebUIのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Libre WebUIは、チャット、文書への回答、ツールのためのセルフホスト型Webワークスペースで、Ollamaと運用者が選ぶクラウドプロバイダーに接続します。"
          },
          {
            type: "plain-terms",
            text: "自分のコンピューターやサーバーでnpxコマンド1つまたはDockerで起動し、ブラウザで開き、最初に作成したアカウントを管理者として、使いたいモデルを接続します。"
          }
        ],
        items: [
          "メーカー：Kroonen AI, Inc.。ライセンスはリポジトリによるとApache 2.0。メーカーによると、ホスト型サービスではなく、メーカーのアカウントも不要です。",
          "モデル：Ollamaのほか、運用者が追加するOpenAI、Anthropic、Google、Mistralなどのプロバイダー。メーカーはクラウド接続を任意としています。",
          "メーカーによると、アプリケーションのテレメトリなしで配布されます。リモートプロバイダーには送信したリクエストが渡ります。",
          "コンテナ内でコマンドを実行するエージェント機能「Work」は、通常ユーザーには既定で無効です。READMEは、既定のDocker構成ではホストのroot相当の権限が与えられると警告しています。",
          "最新リリース：0.48.0（2026年12月30日公開）。"
        ],
        callouts: [
          {
            type: "note",
            text: "本レビューは、2026年12月24日と2027年1月1日に確認したリポジトリ、ドキュメント、プライバシーポリシーに基づきます。Libre WebUIの実機テストは行っていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Libre WebUIを入手する",
        content: [
          "**`npx libre-webui@latest`（Node.js 22.22以降）を実行し、`http://localhost:8080`を開きます。最初に作成したアカウントが管理者になります。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[librewebui.org](https://librewebui.org/ja/)"
          },
          {
            "項目": "ダウンロード（デスクトップクライアント）",
            "リンク": "[Libre WebUIのリリース](https://github.com/libre-webui/libre-webui/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのLibre WebUI](https://github.com/libre-webui/libre-webui)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[クイックスタートのドキュメント](https://docs.librewebui.org/ja/QUICK_START)"
          },
          {
            "項目": "Dockerガイド",
            "リンク": "[Dockerでのデプロイ](https://docs.librewebui.org/ja/DOCKER)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://librewebui.org/ja/privacy/)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://librewebui.org/ja/terms/)"
          },
          {
            "項目": "メーカー",
            "リンク": "[Kroonen AIの法的情報](https://kroonen.ai/legal/)"
          }
        ],
        note: "npxで始める場合、自分のハードウェアでモデルを動かすにはOllamaを別途インストールします。リポジトリの既定のDocker Compose構成はOllamaコンテナも起動します。Helmチャート、デスクトップ用インストーラーも文書化されています。ドキュメントによると、デスクトップアプリはLibre WebUIのサーバーを必要とするクライアントで、macOS版はノータリゼーションされていないアドホック署名です。本番運用では、READMEは固定のシークレット、データベースと暗号鍵を合わせたバックアップ、HTTPSを勧めています。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Libre WebUI"
        ],
        rows: [
          {
            "項目": "バージョン",
            "Libre WebUI": "0.48.0"
          },
          {
            "項目": "公開日",
            "Libre WebUI": "2026年12月30日"
          },
          {
            "項目": "最終コミット（main）",
            "Libre WebUI": "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            "Libre WebUI": "Apache 2.0"
          },
          {
            "項目": "プラットフォーム",
            "Libre WebUI": "Webアプリ。npx、Docker、Helm、デスクトップ"
          },
          {
            "項目": "モデル",
            "Libre WebUI": "メーカーによるとOllamaまたはクラウド"
          },
          {
            "項目": "料金",
            "Libre WebUI": "メーカーによると無償。有料サービスは任意"
          },
          {
            "項目": "メーカー",
            "Libre WebUI": "Kroonen AI, Inc.（米国デラウェア州）"
          },
          {
            "項目": "要件",
            "Libre WebUI": "Node.js 22.22以降、RAM 8 GB以上（docs）"
          }
        ]
      },
      whatIs: {
        id: "what-is-libre-webui",
        title: "Libre WebUIでできること",
        content: [
          "**Libre WebUIは、言語モデルを使うためのブラウザ上のワークスペースで、チャット、文書からの回答、生成した成果物、エージェント作業を扱います。** READMEには、複数モデルの比較とチャット分岐を備えたストリーミングチャット、出典付きの文書チャット、SearXNGによるWeb検索、HTML・SVG・コードの成果物、音声入力と読み上げ、画像・動画生成、ノートが挙げられています。",
          "単独のチャットに加え、メーカーはチームチャンネル、共有カレンダー、ロールとグループ、シングルサインオン、スコープ付きトークンのOpenAI互換API、OpenAPIとMCPのツールサーバー、利用コストの追跡、モデル評価を挙げています。",
          "Workは、モデルにコンテナ内の永続的なプロジェクト環境（ファイル、ターミナル、プレビュー）を与えます。READMEによると、通常ユーザーには既定で無効で、バックエンドのホストにDockerが必要です。また、設計上、外部インターネットに接続できます。"
        ]
      },
      details: {
        id: "model-and-limits",
        title: "モデルと限界",
        content: [
          "**Libre WebUIは、運用者が設定したモデルプロバイダーを操作します。** クイックスタートではOllamaでモデルを取得する手順になっており、メーカーはOllamaを標準の経路とし、プロバイダー一覧はリリースごとに変わると述べています。"
        ],
        columns: [
          "項目",
          "メーカーの説明",
          "限界"
        ],
        rows: [
          {
            "項目": "モデル",
            "メーカーの説明": "Ollama、OpenAI、Anthropic、Google、Mistralなど",
            "限界": "一覧はリリースごとに変わる"
          },
          {
            "項目": "ハードウェア",
            "メーカーの説明": "RAM 8 GB以上、16 GB以上推奨、GPUは任意",
            "限界": "必要量はモデルの大きさで決まる"
          },
          {
            "項目": "実行環境",
            "メーカーの説明": "Node.js 22.22以降、Dockerは任意",
            "限界": "WorkにはDocker必須、npxは導入しない"
          },
          {
            "項目": "デスクトップ",
            "メーカーの説明": "macOS（Apple Silicon）、Windows、Linuxの各インストーラー",
            "限界": "サーバーが必要、macOS版は未ノータリゼーション（docs）"
          },
          {
            "項目": "モバイル",
            "メーカーの説明": "iOS・Androidアプリの記載なし",
            "限界": "モバイルブラウザでWeb画面を利用"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーとセキュリティ",
        content: [
          "**メーカーによると、アプリケーションのテレメトリなしで配布されます。サーバーの外へ出る情報は、有効にしたプロバイダーとツールで決まります。**"
        ],
        items: [
          "READMEは、Libre WebUIがアプリケーションのテレメトリや分析なしで配布されると述べています。プライバシーポリシーは、プロジェクトが製品利用のテレメトリを受け取らず、OpenTelemetryのエクスポートは運用者が有効にした場合に限ると述べています。",
          "READMEによると、Ollamaのようなローカルプロバイダーでは、プロンプトと応答はそのプロバイダーが動くインフラ内に残ります。リモートプロバイダーでは、プロンプト、応答、文書、ツールの結果がそのプロバイダーに送られることがあります。",
          "メーカーは、機密性の高い値をAES-256-GCMで暗号化すると述べ、これはディスク全体の暗号化でもエンドツーエンド暗号化でもないと明記しています。",
          "READMEのセキュリティ注記によると、既定のDocker ComposeはDockerソケットをマウントし、アプリケーションにホストのroot相当の権限を与えます。そのため管理者は全員ホスト管理者として扱う必要があります。ソケットプロキシ、Kubernetesのサンドボックス、専用ホストの利用が提案されています。",
          "インストール済みのエージェントCLI経由のモデル（任意）は、サーバーユーザーの認証情報でClaude CodeやCodexを使えるようにする場合があり、READMEはこれをシェルアクセスの付与と同等としています。メーカーによると無効化できます。",
          "ウェブサイトのプライバシーポリシーはlibrewebui.orgを対象とします。同サイトはCloudflare Pagesでホストされ、メーカーのチャットウィジェット「Libre Bot」を読み込みます。これはソフトウェアとは別です。"
        ]
      },
      setup: {
        id: "setup",
        title: "Libre WebUIのセットアップ手順",
        numberedItems: [
          "Node.js 22.22以降をインストールします。",
          "`npx libre-webui@latest`を実行し、`http://localhost:8080`を開きます。",
          "最初のアカウントを作成します。これが管理者になり、以後の登録は`ENABLE_SIGNUP=true`を設定しない限り無効です。",
          "ローカルモデルを使うにはOllamaを導入し、`ollama pull gemma4:12b`を実行します。",
          "文書検索を使うには`ollama pull nomic-embed-text`も実行します。",
          "クラウドのキーは必要な場合だけ追加します。Work機能にはサーバー側のDockerが必要です。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "[ハードウェアガイド](https://docs.librewebui.org/HARDWARE_REQUIREMENTS)は量子化モデルの目安を次のように示しています。",
          "**RAM 8GB・GPUなし：** 1B〜4Bパラメータ。",
          "**RAM 16GB：** 4B〜8B。",
          "**VRAM 8GB：** 4B〜8B。**VRAM 12〜16GB：** 8B〜14B。",
          "**VRAM 24GB：** 14B〜32B。**48GB以上：** 32B〜70B。",
          "**Workコンテナ：** 既定でメモリ2GB、CPU 2基。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**モデル比較：** 同じチャット画面で複数のモデルに同じプロンプトを送ります。",
          "**文書への質問：** ファイルをアップロードし、出典付きの回答を得ます。",
          "**成果物の作成：** HTML、SVG、コードを書かせてプレビューします。",
          "**0.48.0の新機能：** ツールの動作を表示する切り替え、選択を記憶するツール選択、自分のアカウントのElevenLabs音声（[リリースノート](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0)）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**古いNode.js。** 22.22以降が必要です。",
          "**ポートの競合。** 8080や3001が使用中でないか確認します。",
          "**Workに「Runtime unavailable」と表示される。** Dockerがないか、起動していません。",
          "**スマートフォンで`localhost`を開いている。** サーバーのネットワークアドレスを使います。",
          "**WebSocketのアップグレードがないリバースプロキシ**、またはサーバーが書き込めないデータフォルダー。",
          "**macOSがデスクトップ版をブロックする。** このアプリに限り「このまま開く」を選び、Gatekeeperは有効のままにします。公式のリリースページから入手したファイルに限ってください。デスクトップ版はクライアントなので、稼働中のサーバーが必要です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Libre WebUIと代替ツールの比較",
        content: [
          "次のセルフホスト型・デスクトップ型のチャットツールもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "ライセンス"
        ],
        rows: [
          {
            "ツール": "Libre WebUI",
            "向いている場合": "チームやエージェント機能を備えたセルフホスト型のブラウザ環境が欲しい",
            "ライセンス": "Apache 2.0"
          },
          {
            "ツール": "[LibreChat](/ja/power-local-llm/librechat-review)",
            "向いている場合": "複数プロバイダー対応の別のセルフホスト型チャット画面が欲しい",
            "ライセンス": "MIT"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "デスクトップまたはセルフホストで文書チャットをしたい",
            "ライセンス": "MIT"
          },
          {
            "ツール": "[Msty](/ja/power-local-llm/msty-review)",
            "向いている場合": "Ollamaとクラウドモデル向けのデスクトップチャットを好む",
            "ライセンス": "クローズドソース、フリーミアム"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Libre WebUIはOpen WebUIやLibreChatと同じですか？",
            a: "いいえ。Libre WebUIはKroonen AI, Inc.がlibre-webui/libre-webuiリポジトリで開発しており、Open WebUIとLibreChatは別のプロジェクトです。Libre WebUIのドキュメントには、Open WebUIとの比較ページがあります。"
          },
          {
            q: "Libre WebUIは料金がかかりますか？",
            a: "ウェブサイトによると、メーカーのアカウント、ホスト型の席、トライアルは不要で、ライセンスはApache 2.0です。READMEによると、Kroonen AIは開発資金を賄い、導入支援、セキュリティレビュー、サポートなどの有料サービスを任意で提供します。接続するクラウドプロバイダーは、各社の規約で課金されます。"
          },
          {
            q: "Libre WebUIはどのモデルを使いますか？",
            a: "クイックスタートではOllamaでモデルを取得する手順で、既定のDocker Compose構成にはOllamaコンテナが含まれます。READMEはクラウドプロバイダー、llama.cpp、Apple Silicon向けのMLX LMを別の選択肢として挙げています。メーカーによると、クラウド接続は任意です。"
          },
          {
            q: "Libre WebUIにはどのようなハードウェアが必要ですか？",
            a: "クイックスタートでは、Node.js 22.22以降、RAMは最低8 GBで16 GB以上を推奨、ディスク5 GB、GPUは任意とされています。ハードウェアのページは、GPUなしのRAM 8 GBは1B〜4Bパラメーターの量子化モデルに向くとしています。DockerはWorkにのみ必要です。"
          },
          {
            q: "Libre WebUIはオフラインで使えますか？",
            a: "メーカーは、Ollamaのようなローカルプロバイダーとの会話はそのプロバイダーが動くインフラ内に残り、クラウド接続が黙って既定になることはないと述べています。オフラインのままかどうかは、運用者が有効にするプロバイダー、Web検索、ツールによって決まります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Libre WebUIは、Apache 2.0のセルフホスト型ブラウザワークスペースで、Ollamaと自分で選んだクラウドプロバイダーに接続したく、サーバーの運用に抵抗のない方に向いています。これはメーカーの説明に沿った評価です。",
          "留保点：任意のWork機能の既定のDocker構成は、READMEによるとホストのroot相当の権限を与えます。デスクトップクライアントはサーバーが必要で、ドキュメントによるとmacOS版は未ノータリゼーションです。速度と精度は接続するモデル次第です。0.47.0のリリースノートにはセッション処理とサインイン確認の変更が記載されているため、共有サーバーを更新する前に確認してください。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/libre-webui/libre-webui) — READMEとライセンス。",
          "[リリースv0.48.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0) — 最新版のバージョン、日付、リリースノート。",
          "[リリースv0.47.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0) — バージョン、日付、リリースノート。",
          "[公式サイト](https://librewebui.org/ja/) — 機能、導入方法、メーカー。",
          "[プライバシーポリシー](https://librewebui.org/ja/privacy/) — テレメトリとデータの扱い。",
          "[利用規約](https://librewebui.org/ja/terms/) — ライセンス、プロバイダー費用、責任。",
          "[クイックスタート](https://docs.librewebui.org/ja/QUICK_START) — 要件と最初の起動。",
          "[ハードウェア要件](https://github.com/libre-webui/libre-webui/blob/main/docs/25-HARDWARE_REQUIREMENTS.md) — RAM、VRAM、モデルサイズ。",
          "[デスクトップアプリ](https://github.com/libre-webui/libre-webui/blob/main/docs/22-ELECTRON_DESKTOP_APP.md) — インストーラーと署名。",
          "[セキュリティポリシー](https://github.com/libre-webui/libre-webui/blob/main/SECURITY.md) — 報告方法と対象範囲。",
          "[Kroonen AIの法的情報](https://kroonen.ai/legal/) — 法人、住所、準拠法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルLLMチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットアプリの並列比較。",
          "[RAG向け AnythingLLM・PrivateGPT・Open WebUI の比較](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文書チャットの比較。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/libre-webui-review-hero-zh.webp",
    title: "Libre WebUI 评测：面向 Ollama 的自托管聊天工作区",
    seoTitle: "Libre WebUI 评测：自托管，Apache 2.0",
    intro: "Libre WebUI 是 Kroonen AI, Inc. 推出的自托管网页工作区，据开发方称，它可配合通过 Ollama 运行的模型以及运营者添加的云端提供商使用。本评测涵盖功能、隐私限制、安全提示和同类工具。",
    metaDescription: "Libre WebUI 是采用 Apache 2.0 的自托管网页工作区，可连接 Ollama 和云端提供商。介绍安装步骤、硬件要求、功能、安全提示与限制。",
    twitterDescription: "Libre WebUI 评测：用于聊天、文档和智能体任务的自托管网页工作区，可连接 Ollama 和云端提供商。",
    audience: "运行工作站、家用服务器或团队服务器，想要一个用于 Ollama 和可选云端模型的浏览器工作区，并想了解哪些功能会触达网络或主机的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "libre webui 评测",
    targetKeywords: [
      "libre webui 评测",
      "libre webui 与 open webui 区别",
      "ollama 自托管网页界面",
      "libre webui docker 安装",
      "libre webui apache 2.0"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Libre WebUI 是用于聊天、文档问答和智能体任务的自托管网页工作区，可连接 Ollama 以及运营者选择的云端提供商。** 开发方 Kroonen AI, Inc. 以 Apache 2.0 发布，并称软件发布时不带应用遥测。",
    quickAnswerTop: {
      zh: {
        question: "使用 Libre WebUI 时，我的聊天会留在自己的机器上吗？",
        answer: "据开发方称，取决于你所连接的提供商。README 说明，使用 Ollama 这类本地提供商时，提示词和回复留在该提供商运行的基础设施上；远程提供商则会收到发给它的请求。开发方还称软件发布时不带应用遥测。",
        bullets: [
          "据代码仓库，许可证为 Apache 2.0。",
          "通过 npx 或 Docker 启动的网页应用，可连接 Ollama 和可选的云端提供商。",
          "最新版本：0.48.0，发布于 2026年12月30日。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Libre WebUI",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "Libre WebUI 能做什么",
        anchor: "what-is-libre-webui"
      },
      {
        label: "模型与限制",
        anchor: "model-and-limits"
      },
      {
        label: "隐私与安全",
        anchor: "privacy"
      },
      {
        label: "如何设置 Libre WebUI",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "同类工具",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Libre WebUI 是用于聊天、文档问答和工具的自托管网页工作区，可连接 Ollama 以及运营者选择的云端提供商。"
          },
          {
            type: "plain-terms",
            text: "你在自己的电脑或服务器上用一条 npx 命令或 Docker 启动它，在浏览器中打开，创建的第一个账户即为管理员，然后连接想用的模型。"
          }
        ],
        items: [
          "开发方：Kroonen AI, Inc.。据代码仓库，许可证为 Apache 2.0。据开发方称，它不是托管服务，也不需要开发方账户。",
          "模型：Ollama，以及运营者添加的 OpenAI、Anthropic、Google、Mistral 等提供商；开发方称云端连接是可选的。",
          "据开发方称，软件发布时不带应用遥测；远程提供商会收到发给它的请求。",
          "Work 是在容器中执行命令的智能体功能，默认对普通用户关闭；README 警告，默认的 Docker 配置会让应用获得相当于主机 root 的控制权。",
          "最新版本：0.48.0，发布于 2026年12月30日。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据代码仓库、文档和隐私政策，查阅日期为 2026年12月24日和 2027年1月1日。我们没有实际运行 Libre WebUI。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Libre WebUI",
        content: [
          "**运行 `npx libre-webui@latest`（需要 Node.js 22.22 或更高版本），然后打开 `http://localhost:8080`；创建的第一个账户即为管理员。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[librewebui.org](https://librewebui.org/zh/)"
          },
          {
            "项目": "下载（桌面客户端）",
            "链接": "[Libre WebUI 发布页](https://github.com/libre-webui/libre-webui/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Libre WebUI](https://github.com/libre-webui/libre-webui)"
          },
          {
            "项目": "快速开始",
            "链接": "[快速开始文档](https://docs.librewebui.org/zh-Hans/QUICK_START)"
          },
          {
            "项目": "Docker 指南",
            "链接": "[Docker 部署](https://docs.librewebui.org/zh-Hans/DOCKER)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://librewebui.org/zh/privacy/)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://librewebui.org/zh/terms/)"
          },
          {
            "项目": "开发方",
            "链接": "[Kroonen AI 法律信息](https://kroonen.ai/legal/)"
          }
        ],
        note: "使用 npx 时，若想在自己的硬件上运行模型，需另行安装 Ollama；仓库默认的 Docker Compose 方案也会启动一个 Ollama 容器。文档中还介绍了 Helm chart 和桌面安装包；据文档，桌面应用是需要 Libre WebUI 服务器的客户端，macOS 版本使用未经公证的临时签名。用于生产环境时，README 建议使用固定的密钥、将数据库与加密密钥一起备份，并启用 HTTPS。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Libre WebUI"
        ],
        rows: [
          {
            "项目": "版本",
            "Libre WebUI": "0.48.0"
          },
          {
            "项目": "发布日期",
            "Libre WebUI": "2026年12月30日"
          },
          {
            "项目": "最近提交（main）",
            "Libre WebUI": "2026年12月30日"
          },
          {
            "项目": "许可证",
            "Libre WebUI": "Apache 2.0"
          },
          {
            "项目": "平台",
            "Libre WebUI": "网页应用；npx、Docker、Helm；桌面客户端"
          },
          {
            "项目": "模型",
            "Libre WebUI": "据开发方称为 Ollama 或云端提供商"
          },
          {
            "项目": "价格",
            "Libre WebUI": "据开发方称不收费；付费服务可选"
          },
          {
            "项目": "开发方",
            "Libre WebUI": "Kroonen AI, Inc.（美国特拉华州）"
          },
          {
            "项目": "要求",
            "Libre WebUI": "Node.js 22.22+；至少 8 GB 内存（文档）"
          }
        ]
      },
      whatIs: {
        id: "what-is-libre-webui",
        title: "Libre WebUI 能做什么",
        content: [
          "**Libre WebUI 是在浏览器中使用语言模型的工作区，涵盖聊天、基于文档的回答、生成的产出物和智能体任务。** README 列出了支持多模型对比与对话分支的流式聊天、带引用来源的文档聊天、SearXNG 网页搜索、HTML、SVG 和代码产出物、语音输入与朗读、图像和视频生成，以及笔记。",
          "除个人聊天外，开发方还列出团队频道、共享日历、角色与分组、单点登录、使用范围受限令牌的 OpenAI 兼容 API、OpenAPI 与 MCP 工具服务器、用量成本跟踪和模型评估。",
          "Work 在容器内为模型提供持久的项目环境，包含文件、终端和预览。据 README，它默认对普通用户关闭，需要后端主机上有 Docker，并且按设计可以访问外部互联网。"
        ]
      },
      details: {
        id: "model-and-limits",
        title: "模型与限制",
        content: [
          "**Libre WebUI 驱动运营者配置的模型提供商。** 快速开始让你用 Ollama 拉取模型，开发方将 Ollama 作为默认途径，并称提供商列表会随版本变化。"
        ],
        columns: [
          "项目",
          "开发方所述",
          "限制"
        ],
        rows: [
          {
            "项目": "模型",
            "开发方所述": "Ollama；OpenAI、Anthropic、Google、Mistral 等",
            "限制": "提供商列表随版本变化"
          },
          {
            "项目": "硬件",
            "开发方所述": "至少 8 GB 内存，建议 16 GB 以上，GPU 可选",
            "限制": "实际需求取决于模型大小"
          },
          {
            "项目": "运行环境",
            "开发方所述": "Node.js 22.22+；Docker 可选",
            "限制": "Work 需要 Docker；npx 不安装它"
          },
          {
            "项目": "桌面端",
            "开发方所述": "macOS（Apple Silicon）、Windows、Linux 安装包",
            "限制": "需要服务器；macOS 版未公证（文档）"
          },
          {
            "项目": "移动端",
            "开发方所述": "未列出 iOS 或 Android 应用",
            "限制": "在手机浏览器中使用网页界面"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与安全",
        content: [
          "**据开发方称，软件发布时不带应用遥测，离开你服务器的数据取决于你启用的提供商和工具。**"
        ],
        items: [
          "README 称 Libre WebUI 发布时不带应用遥测或统计分析。隐私政策称项目不接收产品使用遥测，OpenTelemetry 导出仅在运营者启用时才发生。",
          "据 README，使用 Ollama 这类本地提供商时，提示词和回复留在该提供商运行的基础设施上；使用远程提供商时，提示词、回复、文档和工具结果可能会发送给该提供商。",
          "开发方称敏感值使用 AES-256-GCM 加密，并说明这不是全盘加密，也不是端到端加密。",
          "README 的安全说明指出，默认的 Docker Compose 配置会挂载 Docker socket，使应用获得相当于主机 root 的控制权，因此每位管理员都应视为主机管理员；它建议使用 socket 代理、Kubernetes 沙箱或单独的主机。",
          "可选的“已安装智能体 CLI”模型可能以服务器用户的凭据开放 Claude Code 或 Codex，README 将其等同于授予 shell 访问；据开发方称可以关闭。",
          "网站隐私政策适用于 librewebui.org，该站托管在 Cloudflare Pages，并加载开发方的 Libre Bot 聊天组件；这与软件本身是分开的。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 Libre WebUI",
        numberedItems: [
          "安装 Node.js 22.22 或更高版本。",
          "运行 `npx libre-webui@latest`，然后打开 `http://localhost:8080`。",
          "创建第一个账号，它会成为管理员；之后的注册默认关闭，除非设置 `ENABLE_SIGNUP=true`。",
          "使用本地模型时，安装 Ollama 并运行 `ollama pull gemma4:12b`。",
          "使用文档搜索时，再运行 `ollama pull nomic-embed-text`。",
          "仅在需要时添加云端密钥。Work 功能要求服务器装有 Docker。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "[硬件指南](https://docs.librewebui.org/HARDWARE_REQUIREMENTS)对量化模型给出如下参考：",
          "**8GB 内存、无显卡：** 1B 至 4B 参数。",
          "**16GB 内存：** 4B 至 8B。",
          "**8GB 显存：** 4B 至 8B。**12 至 16GB 显存：** 8B 至 14B。",
          "**24GB 显存：** 14B 至 32B。**48GB 及以上：** 32B 至 70B。",
          "**Work 容器：** 默认 2GB 内存、2 个 CPU。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**对比模型：** 在同一聊天界面把一个提示发给多个模型。",
          "**向文档提问：** 上传文件，获得带引用来源的回答。",
          "**生成作品：** 让模型编写 HTML、SVG 或代码并预览。",
          "**0.48.0 新增：** 显示工具活动的开关、记住选择的工具选择器，以及来自你自己账号的 ElevenLabs 声音（[发布说明](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0)）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**Node.js 版本过旧。** 需要 22.22 或更高版本。",
          "**端口被占用。** 检查 8080 或 3001 是否已在使用。",
          "**Work 显示“Runtime unavailable”。** 未安装或未启动 Docker。",
          "**手机打开的是 `localhost`。** 应改用服务器的局域网地址。",
          "**反向代理未支持 WebSocket 升级**，或服务器无法写入数据目录。",
          "**macOS 阻止桌面应用。** 仅对该应用选择“仍要打开”，保持 Gatekeeper 开启；仅对官方发布页下载的文件这样做。桌面应用只是客户端，需要正在运行的服务器。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Libre WebUI 与替代方案",
        content: [
          "以下自托管和桌面聊天工具也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合的情况",
          "许可证"
        ],
        rows: [
          {
            "工具": "Libre WebUI",
            "适合的情况": "想要带团队和智能体功能的自托管浏览器工作区",
            "许可证": "Apache 2.0"
          },
          {
            "工具": "[LibreChat](/zh/power-local-llm/librechat-review)",
            "适合的情况": "想要另一个支持多提供商的自托管聊天界面",
            "许可证": "MIT"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合的情况": "想在桌面或自托管应用中进行文档聊天",
            "许可证": "MIT"
          },
          {
            "工具": "[Msty](/zh/power-local-llm/msty-review)",
            "适合的情况": "更喜欢用于 Ollama 和云端模型的桌面聊天应用",
            "许可证": "闭源，免费增值"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Libre WebUI 和 Open WebUI 或 LibreChat 是同一个项目吗？",
            a: "不是。Libre WebUI 由 Kroonen AI, Inc. 在 libre-webui/libre-webui 仓库中开发；Open WebUI 和 LibreChat 是独立的项目。Libre WebUI 的文档中有一页将其与 Open WebUI 做了对比。"
          },
          {
            q: "使用 Libre WebUI 需要付费吗？",
            a: "据官网，无需开发方账户、托管席位或试用，许可证为 Apache 2.0。README 称 Kroonen AI 为开发提供资金，并可选提供部署协助、安全审查和支持等付费服务。你所连接的云端提供商按其各自条款向你收费。"
          },
          {
            q: "Libre WebUI 使用哪些模型？",
            a: "快速开始让你用 Ollama 拉取模型，默认的 Docker Compose 方案包含一个 Ollama 容器。README 还列出云端提供商、llama.cpp 和 Apple Silicon 上的 MLX LM 作为其他选项。据开发方称，云端连接是可选的。"
          },
          {
            q: "Libre WebUI 需要什么硬件？",
            a: "快速开始列出：Node.js 22.22 或更高版本，最低 8 GB 内存，建议 16 GB 以上，5 GB 磁盘，GPU 可选。硬件页面称，没有 GPU 的 8 GB 内存适合 1B 到 4B 参数的量化模型。只有 Work 才需要 Docker。"
          },
          {
            q: "Libre WebUI 能离线使用吗？",
            a: "开发方称，与 Ollama 这类本地提供商的对话会留在其运行的基础设施上，云端连接也不会悄悄成为默认设置。安装是否保持离线，取决于运营者启用的提供商、网页搜索和工具。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Libre WebUI 适合想要采用 Apache 2.0 的自托管浏览器工作区、希望连接 Ollama 和自选云端提供商、并且能自己运行服务器的人，这也是开发方对它的描述。",
          "保留意见：据 README，可选 Work 功能的默认 Docker 配置会让应用获得相当于主机 root 的控制权；桌面客户端需要服务器，且据文档 macOS 版本未经公证。速度和准确性取决于所接入的模型。0.47.0 的发布说明描述了会话处理和登录确认方面的变化，更新共享服务器之前请先阅读。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/libre-webui/libre-webui) — README 和许可证。",
          "[版本 v0.48.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0) — 当前版本、日期和发布说明。",
          "[版本 v0.47.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0) — 版本、日期和发布说明。",
          "[官网](https://librewebui.org/zh/) — 功能、安装方式和开发方。",
          "[隐私政策](https://librewebui.org/zh/privacy/) — 遥测与数据处理。",
          "[服务条款](https://librewebui.org/zh/terms/) — 许可证、提供商费用与责任。",
          "[快速开始](https://docs.librewebui.org/zh-Hans/QUICK_START) — 要求与首次启动。",
          "[硬件要求](https://github.com/libre-webui/libre-webui/blob/main/docs/25-HARDWARE_REQUIREMENTS.md) — 内存、显存与模型大小。",
          "[桌面应用](https://github.com/libre-webui/libre-webui/blob/main/docs/22-ELECTRON_DESKTOP_APP.md) — 安装包与签名。",
          "[安全政策](https://github.com/libre-webui/libre-webui/blob/main/SECURITY.md) — 漏洞报告与范围。",
          "[Kroonen AI 法律信息](https://kroonen.ai/legal/) — 实体、地址与适用法律。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 LLM 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天应用并排比较。",
          "[面向 RAG 的 AnythingLLM、PrivateGPT 与 Open WebUI 对比](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文档聊天对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/libre-webui-review-hero-pt.webp",
    title: "Libre WebUI: análise do espaço de chat auto-hospedado para Ollama",
    seoTitle: "Libre WebUI: análise do espaço auto-hospedado, Apache 2.0",
    intro: "O Libre WebUI é um espaço de trabalho web auto-hospedado da Kroonen AI, Inc. que, segundo o fabricante, funciona com modelos executados pelo Ollama e com os provedores de nuvem que o operador adicionar. A análise cobre recursos, limites de privacidade, avisos de segurança e alternativas.",
    metaDescription: "Libre WebUI: espaço web auto-hospedado sob Apache 2.0 para Ollama e provedores de nuvem. Instalação, hardware, recursos, segurança e limites.",
    twitterDescription: "Análise do Libre WebUI: espaço web auto-hospedado para chat, documentos e tarefas de agentes, conecta-se ao Ollama e a provedores de nuvem.",
    audience: "Pessoas que mantêm uma estação de trabalho, um servidor doméstico ou um servidor de equipe e querem um espaço no navegador para o Ollama e modelos de nuvem opcionais, e que desejam saber quais recursos alcançam a rede ou o host.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise libre webui",
    targetKeywords: [
      "análise libre webui",
      "libre webui vs open webui",
      "interface web auto-hospedada para ollama",
      "instalar libre webui com docker",
      "libre webui apache 2.0"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Libre WebUI é um espaço de trabalho web auto-hospedado para chat, respostas sobre documentos e tarefas de agentes que se conecta ao Ollama e aos provedores de nuvem escolhidos pelo operador.** O fabricante, Kroonen AI, Inc., o publica sob Apache 2.0 e afirma que o software é entregue sem telemetria do aplicativo.",
    quickAnswerTop: {
      pt: {
        question: "Meus chats ficam na minha própria máquina com o Libre WebUI?",
        answer: "Só na medida em que os provedores conectados permitirem, segundo o fabricante. O README diz que, com um provedor local como o Ollama, prompts e respostas permanecem na infraestrutura em que esse provedor roda, e que um provedor remoto recebe as solicitações enviadas a ele. O fabricante também afirma que o software é entregue sem telemetria do aplicativo.",
        bullets: [
          "Licença Apache 2.0, segundo o repositório.",
          "Aplicativo web iniciado com npx ou Docker; conecta-se ao Ollama e a provedores de nuvem opcionais.",
          "Última versão: 0.48.0, publicada em 30 de dezembro de 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Libre WebUI",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Libre WebUI faz",
        anchor: "what-is-libre-webui"
      },
      {
        label: "Modelos e limites",
        anchor: "model-and-limits"
      },
      {
        label: "Privacidade e segurança",
        anchor: "privacy"
      },
      {
        label: "Como configurar o Libre WebUI",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Libre WebUI é um espaço de trabalho web auto-hospedado para chat, respostas sobre documentos e ferramentas que se conecta ao Ollama e aos provedores de nuvem escolhidos pelo operador."
          },
          {
            type: "plain-terms",
            text: "Você o inicia com um comando npx ou com Docker no seu próprio computador ou servidor, abre no navegador, cria a primeira conta, que vira a de administrador, e depois conecta os modelos que quiser."
          }
        ],
        items: [
          "Fabricante: Kroonen AI, Inc. Licença: Apache 2.0, segundo o repositório. Segundo o fabricante, não é um serviço hospedado e não exige conta do fabricante.",
          "Modelos: Ollama e provedores como OpenAI, Anthropic, Google e Mistral que o operador adicionar; o fabricante chama as conexões de nuvem de opcionais.",
          "Segundo o fabricante, o software é entregue sem telemetria do aplicativo; um provedor remoto recebe as solicitações enviadas a ele.",
          "O Work, recurso de agentes que executa comandos em contêineres, vem desativado por padrão para usuários comuns; o README avisa que a configuração Docker padrão dá controle equivalente a root sobre o host.",
          "Última versão: 0.48.0, publicada em 30 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia no repositório, na documentação e na política de privacidade, lidos em 24 de dezembro de 2026 e 1º de janeiro de 2027. Não testamos o Libre WebUI."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Libre WebUI",
        content: [
          "**Execute `npx libre-webui@latest` (Node.js 22.22 ou superior) e abra `http://localhost:8080`; a primeira conta criada vira a de administrador.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[librewebui.org](https://librewebui.org/pt/)"
          },
          {
            Item: "Downloads (cliente desktop)",
            Link: "[Versões do Libre WebUI](https://github.com/libre-webui/libre-webui/releases)"
          },
          {
            Item: "Código-fonte",
            Link: "[Libre WebUI no GitHub](https://github.com/libre-webui/libre-webui)"
          },
          {
            Item: "Início rápido",
            Link: "[Documentação de início rápido](https://docs.librewebui.org/pt-BR/QUICK_START)"
          },
          {
            Item: "Guia do Docker",
            Link: "[Implantação com Docker](https://docs.librewebui.org/pt-BR/DOCKER)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade](https://librewebui.org/pt/privacy/)"
          },
          {
            Item: "Termos de serviço",
            Link: "[Termos de serviço](https://librewebui.org/pt/terms/)"
          },
          {
            Item: "Fabricante",
            Link: "[Registro legal da Kroonen AI](https://kroonen.ai/legal/)"
          }
        ],
        note: "Na via npx, o Ollama é instalado separadamente quando você quer modelos no seu próprio hardware; a pilha Docker Compose padrão do repositório também inicia um contêiner do Ollama. Um chart Helm e instaladores desktop também estão documentados; o app desktop é um cliente que precisa de um servidor Libre WebUI, e a versão para macOS usa uma assinatura ad hoc sem notarização, segundo a documentação. Para produção, o README aconselha segredos estáveis, backup do banco de dados junto com a chave de criptografia e HTTPS."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Libre WebUI"
        ],
        rows: [
          {
            Atributo: "Versão",
            "Libre WebUI": "0.48.0"
          },
          {
            Atributo: "Publicada",
            "Libre WebUI": "30 de dezembro de 2026"
          },
          {
            Atributo: "Último commit (main)",
            "Libre WebUI": "30 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            "Libre WebUI": "Apache 2.0"
          },
          {
            Atributo: "Plataforma",
            "Libre WebUI": "App web; npx, Docker, Helm; cliente desktop"
          },
          {
            Atributo: "Modelos",
            "Libre WebUI": "Ollama ou provedores de nuvem, segundo o fabricante"
          },
          {
            Atributo: "Preço",
            "Libre WebUI": "Sem custo segundo o fabricante; serviços opcionais"
          },
          {
            Atributo: "Fabricante",
            "Libre WebUI": "Kroonen AI, Inc. (EUA, Delaware)"
          },
          {
            Atributo: "Requisitos",
            "Libre WebUI": "Node.js 22.22+; mín. 8 GB de RAM (docs)"
          }
        ]
      },
      whatIs: {
        id: "what-is-libre-webui",
        title: "O que o Libre WebUI faz",
        content: [
          "**O Libre WebUI é um espaço de trabalho no navegador para usar modelos de linguagem: chat, respostas a partir dos seus documentos, artefatos gerados e tarefas de agentes.** O README lista chat com streaming, comparação de vários modelos e ramificação de conversas, chat com documentos e fontes citadas, busca na web com SearXNG, artefatos HTML, SVG e de código, ditado e leitura por voz, geração de imagens e vídeo, e notas.",
          "Além do chat individual, o fabricante cita canais de equipe, calendários compartilhados, papéis e grupos, login único, uma API compatível com OpenAI com tokens de escopo limitado, servidores de ferramentas OpenAPI e MCP, acompanhamento de custos de uso e avaliações de modelos.",
          "O Work dá a um modelo um ambiente de projeto persistente com arquivos, terminal e pré-visualização dentro de um contêiner. Segundo o README, vem desativado por padrão para usuários comuns, exige Docker no host do backend e tem acesso à internet por design."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "Modelos e limites",
        content: [
          "**O Libre WebUI controla os provedores de modelos que o operador configura.** O início rápido manda baixar um modelo com o Ollama, o fabricante cita o Ollama como caminho padrão e diz que a lista de provedores muda entre versões."
        ],
        columns: [
          "Item",
          "Segundo o fabricante",
          "Limite"
        ],
        rows: [
          {
            Item: "Modelos",
            "Segundo o fabricante": "Ollama; OpenAI, Anthropic, Google, Mistral, outros",
            Limite: "Lista muda entre versões"
          },
          {
            Item: "Hardware",
            "Segundo o fabricante": "Mín. 8 GB de RAM, 16 GB+ aconselhados, GPU opcional",
            Limite: "O tamanho do modelo define a necessidade"
          },
          {
            Item: "Ambiente",
            "Segundo o fabricante": "Node.js 22.22+; Docker opcional",
            Limite: "Docker para o Work; npx não o instala"
          },
          {
            Item: "Desktop",
            "Segundo o fabricante": "Instaladores para macOS (Apple Silicon), Windows, Linux",
            Limite: "Cliente com servidor; macOS sem notarização (docs)"
          },
          {
            Item: "Celular",
            "Segundo o fabricante": "Sem app para iOS ou Android listado",
            Limite: "Use a interface web no navegador do celular"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e segurança",
        content: [
          "**Segundo o fabricante, o software é entregue sem telemetria do aplicativo, e o que sai do seu servidor depende dos provedores e das ferramentas que você ativar.**"
        ],
        items: [
          "O README diz que o Libre WebUI é entregue sem telemetria ou análises do aplicativo. A política de privacidade diz que o projeto não recebe telemetria de uso do produto e que a exportação do OpenTelemetry só ocorre se um operador a ativar.",
          "Segundo o README, com um provedor local como o Ollama, prompts e respostas permanecem na infraestrutura em que esse provedor roda; com um provedor remoto, prompts, respostas, documentos e resultados de ferramentas podem ser enviados a ele.",
          "O fabricante diz que valores sensíveis são criptografados com AES-256-GCM e esclarece que isso não é criptografia de disco inteiro nem de ponta a ponta.",
          "As notas de segurança do README dizem que a configuração padrão do Docker Compose monta o socket do Docker, o que dá à aplicação controle equivalente a root sobre o host, e por isso cada administrador deve ser tratado como administrador do host; sugere um proxy de socket, sandboxes do Kubernetes ou um host separado.",
          "Os modelos opcionais por meio de CLIs de agentes instaladas podem expor o Claude Code ou o Codex com as credenciais do usuário do servidor, o que o README equipara a dar acesso ao shell; segundo o fabricante, pode ser desativado.",
          "A política de privacidade do site cobre o librewebui.org, hospedado no Cloudflare Pages e que carrega o widget de chat Libre Bot do fabricante; isso é separado do software."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o Libre WebUI",
        numberedItems: [
          "Instale o Node.js 22.22 ou mais recente.",
          "Rode `npx libre-webui@latest` e abra `http://localhost:8080`.",
          "Crie a primeira conta. Ela vira administradora; novos cadastros ficam fechados, salvo com `ENABLE_SIGNUP=true`.",
          "Para modelos locais, instale o Ollama e rode `ollama pull gemma4:12b`.",
          "Para a busca em documentos, rode também `ollama pull nomic-embed-text`.",
          "Adicione chaves de nuvem só se quiser. O recurso Work precisa de Docker no servidor."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "O [guia de hardware](https://docs.librewebui.org/HARDWARE_REQUIREMENTS) dá estes pontos de partida para modelos quantizados:",
          "**8 GB de RAM sem GPU:** de 1B a 4B parâmetros.",
          "**16 GB de RAM:** 4B a 8B.",
          "**8 GB de VRAM:** 4B a 8B. **12 a 16 GB de VRAM:** 8B a 14B.",
          "**24 GB de VRAM:** 14B a 32B. **48 GB ou mais:** 32B a 70B.",
          "**Contêineres do Work:** 2 GB de memória e 2 CPUs por padrão."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Comparar modelos:** envie o mesmo prompt a vários modelos na mesma tela.",
          "**Perguntar aos documentos:** envie arquivos e receba respostas com as fontes.",
          "**Criar artefatos:** peça HTML, SVG ou código e pré-visualize.",
          "**Novo na 0.48.0:** uma chave para mostrar a atividade das ferramentas, um seletor que lembra sua escolha e as vozes ElevenLabs da sua conta ([notas](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Node.js antigo.** É preciso a versão 22.22 ou mais recente.",
          "**Porta ocupada.** Veja se 8080 ou 3001 já estão em uso.",
          "**Work mostra “Runtime unavailable”.** O Docker falta ou não está rodando.",
          "**O celular abre `localhost`.** Use o endereço de rede do servidor.",
          "**Proxy reverso sem upgrade de WebSocket**, ou pasta de dados sem permissão de escrita.",
          "**O macOS bloqueia o app de desktop.** Use “Abrir Mesmo Assim” só para este app e deixe o Gatekeeper ligado, e faça isso só com um download da página oficial de releases. O app é um cliente e precisa de um servidor rodando."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Libre WebUI vs. alternativas",
        content: [
          "Estas ferramentas de chat auto-hospedadas e para desktop também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Licença"
        ],
        rows: [
          {
            Ferramenta: "Libre WebUI",
            "Escolha quando": "Você quer um espaço auto-hospedado no navegador com recursos de equipe e agentes",
            "Licença": "Apache 2.0"
          },
          {
            Ferramenta: "[LibreChat](/pt/power-local-llm/librechat-review)",
            "Escolha quando": "Você quer outra interface de chat auto-hospedada para vários provedores",
            "Licença": "MIT"
          },
          {
            Ferramenta: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "Você quer chat com documentos em um app desktop ou auto-hospedado",
            "Licença": "MIT"
          },
          {
            Ferramenta: "[Msty](/pt/power-local-llm/msty-review)",
            "Escolha quando": "Você prefere um app de chat desktop para Ollama e modelos de nuvem",
            "Licença": "Código fechado, freemium"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Libre WebUI é o mesmo que o Open WebUI ou o LibreChat?",
            a: "Não. O Libre WebUI é desenvolvido pela Kroonen AI, Inc. no repositório libre-webui/libre-webui. Open WebUI e LibreChat são projetos separados. A documentação do Libre WebUI inclui uma página que o compara com o Open WebUI."
          },
          {
            q: "O Libre WebUI custa alguma coisa?",
            a: "Segundo o site, não é preciso conta do fabricante, vaga hospedada nem período de teste, e a licença é Apache 2.0. O README diz que a Kroonen AI financia o desenvolvimento e oferece serviços pagos opcionais, como ajuda na implantação, revisão de segurança e suporte. Os provedores de nuvem que você conectar cobram segundo seus próprios termos."
          },
          {
            q: "Quais modelos o Libre WebUI usa?",
            a: "O início rápido manda baixar um modelo com o Ollama, e a pilha Docker Compose padrão inclui um contêiner do Ollama. O README cita provedores de nuvem, llama.cpp e MLX LM no Apple Silicon como outras opções. As conexões de nuvem são opcionais, segundo o fabricante."
          },
          {
            q: "De que hardware o Libre WebUI precisa?",
            a: "O início rápido indica Node.js 22.22 ou superior, 8 GB de RAM no mínimo, 16 GB ou mais recomendados, 5 GB de disco e GPU opcional. A página de hardware diz que 8 GB de RAM sem GPU servem para modelos quantizados de 1B a 4B de parâmetros. O Docker só é necessário para o Work."
          },
          {
            q: "O Libre WebUI funciona offline?",
            a: "O fabricante diz que conversas com um provedor local como o Ollama permanecem na infraestrutura em que ele roda e que conexões de nuvem nunca são um padrão silencioso. Se uma instalação continua offline depende dos provedores, da busca na web e das ferramentas que o operador ativar. A"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Libre WebUI serve para quem quer um espaço de trabalho auto-hospedado no navegador, sob Apache 2.0, conectado ao Ollama e aos provedores de nuvem que escolher, e que se sente à vontade para manter um servidor, como o fabricante o descreve.",
          "As ressalvas: a configuração Docker padrão do recurso opcional Work dá controle equivalente a root sobre o host, segundo o README; e o cliente desktop precisa de um servidor e, segundo a documentação, traz uma versão para macOS sem notarização. Velocidade e precisão dependem dos modelos conectados. As notas da versão 0.47.0 descrevem mudanças em sessões e verificações de login, então leia-as antes de atualizar um servidor compartilhado."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/libre-webui/libre-webui) — README e licença.",
          "[Versão v0.48.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0) — versão atual, data e notas.",
          "[Versão v0.47.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0) — versão, data e notas.",
          "[Site](https://librewebui.org/pt/) — recursos, formas de instalação e fabricante.",
          "[Política de privacidade](https://librewebui.org/pt/privacy/) — telemetria e tratamento de dados.",
          "[Termos de serviço](https://librewebui.org/pt/terms/) — licença, custos de provedores e responsabilidades.",
          "[Início rápido](https://docs.librewebui.org/pt-BR/QUICK_START) — requisitos e primeira execução.",
          "[Requisitos de hardware](https://github.com/libre-webui/libre-webui/blob/main/docs/25-HARDWARE_REQUIREMENTS.md) — RAM, VRAM e tamanhos de modelo.",
          "[App desktop](https://github.com/libre-webui/libre-webui/blob/main/docs/22-ELECTRON_DESKTOP_APP.md) — instaladores e assinatura.",
          "[Política de segurança](https://github.com/libre-webui/libre-webui/blob/main/SECURITY.md) — como reportar e escopo.",
          "[Registro legal da Kroonen AI](https://kroonen.ai/legal/) — entidade, endereço e lei aplicável."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Assistentes de chat com LLMs locais comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat lado a lado.",
          "[AnythingLLM, PrivateGPT e Open WebUI para RAG](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — chat com documentos comparado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/libre-webui-review-hero-ar.webp",
    title: "مراجعة Libre WebUI: مساحة دردشة مستضافة ذاتيًا لـ Ollama",
    seoTitle: "مراجعة Libre WebUI: مساحة مستضافة ذاتيًا، Apache 2.0",
    intro: "Libre WebUI مساحة عمل ويب مستضافة ذاتيًا من شركة Kroonen AI, Inc. تعمل، بحسب الجهة المطوّرة، مع نماذج تُشغَّل عبر Ollama ومع مزوّدي سحابة يضيفهم المشغّل. تتناول المراجعة الميزات وحدود الخصوصية وملاحظات الأمان والبدائل.",
    metaDescription: "Libre WebUI مساحة عمل ويب مستضافة ذاتيًا بترخيص Apache 2.0 لـ Ollama والسحابة. الإعداد والعتاد والميزات وملاحظات الأمان والحدود.",
    twitterDescription: "مراجعة Libre WebUI: مساحة ويب مستضافة ذاتيًا للدردشة والمستندات ومهام الوكلاء، تتصل بـ Ollama ومزوّدي السحابة.",
    audience: "من يشغّلون محطة عمل أو خادمًا منزليًا أو خادم فريق ويريدون مساحة عمل في المتصفح لـ Ollama ونماذج سحابية اختيارية، ويريدون معرفة الميزات التي تصل إلى الشبكة أو المضيف.",
    readTime: "قراءة 6 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة libre webui",
    targetKeywords: [
      "مراجعة libre webui",
      "libre webui مقابل open webui",
      "واجهة ويب مستضافة ذاتيًا لـ ollama",
      "تثبيت libre webui باستخدام docker",
      "libre webui apache 2.0"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Libre WebUI مساحة عمل ويب مستضافة ذاتيًا للدردشة والإجابات عن المستندات ومهام الوكلاء، وتتصل بـ Ollama وبمزوّدي السحابة الذين يختارهم المشغّل.** تنشرها الجهة المطوّرة Kroonen AI, Inc. بترخيص Apache 2.0 وتقول إن البرنامج يُسلَّم بلا قياس عن بُعد على مستوى التطبيق.",
    quickAnswerTop: {
      ar: {
        question: "هل تبقى محادثاتي على جهازي عند استخدام Libre WebUI؟",
        answer: "بقدر ما يسمح به المزوّدون الذين تربطهم، بحسب الجهة المطوّرة. يذكر ملف README أنه مع مزوّد محلي مثل Ollama تبقى الأوامر والردود على البنية التي يعمل عليها ذلك المزوّد، وأن المزوّد البعيد يتلقى الطلبات المرسلة إليه. وتقول الجهة المطوّرة أيضًا إن البرنامج يُسلَّم بلا قياس عن بُعد على مستوى التطبيق.",
        bullets: [
          "ترخيص Apache 2.0 بحسب المستودع.",
          "تطبيق ويب يبدأ بـ npx أو Docker، ويتصل بـ Ollama ومزوّدي سحابة اختياريين.",
          "آخر إصدار: 0.48.0، نُشر في 30 ديسمبر 2026."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Libre WebUI",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما يفعله Libre WebUI",
        anchor: "what-is-libre-webui"
      },
      {
        label: "النماذج والحدود",
        anchor: "model-and-limits"
      },
      {
        label: "الخصوصية والأمان",
        anchor: "privacy"
      },
      {
        label: "طريقة إعداد Libre WebUI",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Libre WebUI مساحة عمل ويب مستضافة ذاتيًا للدردشة والإجابات عن المستندات والأدوات، وتتصل بـ Ollama وبمزوّدي السحابة الذين يختارهم المشغّل."
          },
          {
            type: "plain-terms",
            text: "تشغّله بأمر npx واحد أو عبر Docker على حاسوبك أو خادمك، وتفتحه في المتصفح، وتنشئ الحساب الأول الذي يصبح حساب المسؤول، ثم تربط النماذج التي تريدها."
          }
        ],
        items: [
          "الجهة المطوّرة: Kroonen AI, Inc. الترخيص: Apache 2.0 بحسب المستودع. وبحسب الجهة المطوّرة ليس خدمة مستضافة ولا يتطلب حسابًا لديها.",
          "النماذج: Ollama، إضافة إلى مزوّدين مثل OpenAI وAnthropic وGoogle وMistral يضيفهم المشغّل؛ وتصف الجهة المطوّرة الاتصالات السحابية بأنها اختيارية.",
          "بحسب الجهة المطوّرة، يُسلَّم البرنامج بلا قياس عن بُعد على مستوى التطبيق؛ والمزوّد البعيد يتلقى الطلبات المرسلة إليه.",
          "ميزة Work التي تنفّذ أوامر داخل حاويات للوكلاء معطّلة افتراضيًا للمستخدمين العاديين؛ ويحذّر README من أن إعداد Docker الافتراضي يمنح التطبيق تحكمًا يعادل root في المضيف.",
          "آخر إصدار: 0.48.0، نُشر في 30 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى المستودع والوثائق وسياسة الخصوصية، وقد قُرئت في 24 ديسمبر 2026 و1 يناير 2027. لم نجرّب Libre WebUI بأنفسنا."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Libre WebUI",
        content: [
          "**شغّل `npx libre-webui@latest` (يتطلب Node.js 22.22 أو أحدث) وافتح `http://localhost:8080`؛ يصبح أول حساب يُنشأ حساب المسؤول.**"
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[librewebui.org](https://librewebui.org/ar/)"
          },
          {
            "البند": "التنزيلات (عميل سطح المكتب)",
            "الرابط": "[إصدارات Libre WebUI](https://github.com/libre-webui/libre-webui/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Libre WebUI على GitHub](https://github.com/libre-webui/libre-webui)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[وثائق البدء السريع](https://docs.librewebui.org/ar/QUICK_START)"
          },
          {
            "البند": "دليل Docker",
            "الرابط": "[النشر باستخدام Docker](https://docs.librewebui.org/ar/DOCKER)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://librewebui.org/ar/privacy/)"
          },
          {
            "البند": "شروط الخدمة",
            "الرابط": "[شروط الخدمة](https://librewebui.org/ar/terms/)"
          },
          {
            "البند": "الجهة المطوّرة",
            "الرابط": "[السجل القانوني لـ Kroonen AI](https://kroonen.ai/legal/)"
          }
        ],
        note: "في مسار npx يُثبَّت Ollama بشكل منفصل عندما تريد نماذج على عتادك الخاص؛ كما تشغّل حزمة Docker Compose الافتراضية في المستودع حاوية Ollama أيضًا. وتُوثَّق كذلك مخططات Helm ومثبّتات سطح المكتب؛ وبحسب الوثائق فإن تطبيق سطح المكتب عميل يحتاج إلى خادم Libre WebUI، ونسخة macOS تستخدم توقيعًا مؤقتًا غير موثّق. وللإنتاج ينصح README بأسرار ثابتة ونسخ احتياطي لقاعدة البيانات مع مفتاح التشفير واستخدام HTTPS."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Libre WebUI"
        ],
        rows: [
          {
            "البند": "الإصدار",
            "Libre WebUI": "0.48.0"
          },
          {
            "البند": "تاريخ النشر",
            "Libre WebUI": "30 ديسمبر 2026"
          },
          {
            "البند": "آخر commit (main)",
            "Libre WebUI": "30 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Libre WebUI": "Apache 2.0"
          },
          {
            "البند": "المنصة",
            "Libre WebUI": "تطبيق ويب؛ npx وDocker وHelm؛ عميل سطح مكتب"
          },
          {
            "البند": "النماذج",
            "Libre WebUI": "Ollama أو مزوّدو سحابة بحسب الجهة المطوّرة"
          },
          {
            "البند": "السعر",
            "Libre WebUI": "بلا رسوم بحسب الجهة المطوّرة؛ خدمات مدفوعة اختيارية"
          },
          {
            "البند": "الجهة المطوّرة",
            "Libre WebUI": "Kroonen AI, Inc. (الولايات المتحدة، ديلاوير)"
          },
          {
            "البند": "المتطلبات",
            "Libre WebUI": "Node.js 22.22+؛ 8 GB RAM كحد أدنى (الوثائق)"
          }
        ]
      },
      whatIs: {
        id: "what-is-libre-webui",
        title: "ما يفعله Libre WebUI",
        content: [
          "**Libre WebUI مساحة عمل في المتصفح للتعامل مع النماذج اللغوية: دردشة وإجابات من مستنداتك ومخرجات مُولَّدة ومهام وكلاء.** يذكر README دردشة متدفقة مع مقارنة عدة نماذج وتفريع المحادثات، ودردشة مع المستندات بمصادر مستشهد بها، وبحثًا على الويب عبر SearXNG، ومخرجات HTML وSVG وشيفرة، وإملاءً صوتيًا وقراءة صوتية، وتوليد صور وفيديو، وملاحظات.",
          "وإلى جانب الدردشة الفردية، تذكر الجهة المطوّرة قنوات للفرق وتقاويم مشتركة وأدوارًا ومجموعات وتسجيل دخول موحّدًا وواجهة API متوافقة مع OpenAI برموز محدودة النطاق وخوادم أدوات OpenAPI وMCP وتتبعًا لتكلفة الاستخدام وتقييمات للنماذج.",
          "تمنح ميزة Work النموذج بيئة مشروع دائمة تضم ملفات وطرفية ومعاينة داخل حاوية. وبحسب README فهي معطّلة افتراضيًا للمستخدمين العاديين وتتطلب Docker على مضيف الخلفية ولها وصول إلى الإنترنت بحكم تصميمها."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "النماذج والحدود",
        content: [
          "**يتحكم Libre WebUI بمزوّدي النماذج الذين يضبطهم المشغّل.** يطلب البدء السريع سحب نموذج عبر Ollama، وتذكر الجهة المطوّرة Ollama كمسار افتراضي وتقول إن قائمة المزوّدين تتغير بين الإصدارات."
        ],
        columns: [
          "البند",
          "بحسب الجهة المطوّرة",
          "الحد"
        ],
        rows: [
          {
            "البند": "النماذج",
            "بحسب الجهة المطوّرة": "Ollama؛ OpenAI وAnthropic وGoogle وMistral وغيرهم",
            "الحد": "القائمة تتغير بين الإصدارات"
          },
          {
            "البند": "العتاد",
            "بحسب الجهة المطوّرة": "8 GB RAM كحد أدنى، يُنصح بـ 16 GB+، GPU اختياري",
            "الحد": "حجم النموذج يحدد الحاجة الفعلية"
          },
          {
            "البند": "بيئة التشغيل",
            "بحسب الجهة المطوّرة": "Node.js 22.22+؛ Docker اختياري",
            "الحد": "Docker لميزة Work؛ npx لا يثبّته"
          },
          {
            "البند": "سطح المكتب",
            "بحسب الجهة المطوّرة": "مثبّتات macOS (Apple Silicon) وWindows وLinux",
            "الحد": "عميل يحتاج خادمًا؛ macOS غير موثّق (الوثائق)"
          },
          {
            "البند": "الجوال",
            "بحسب الجهة المطوّرة": "لا يوجد تطبيق iOS أو Android مذكور",
            "الحد": "استخدم واجهة الويب في متصفح الجوال"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والأمان",
        content: [
          "**بحسب الجهة المطوّرة، يُسلَّم البرنامج بلا قياس عن بُعد على مستوى التطبيق، وما يغادر خادمك يعتمد على المزوّدين والأدوات التي تفعّلها.**"
        ],
        items: [
          "يقول README إن Libre WebUI يُسلَّم بلا قياس عن بُعد أو تحليلات على مستوى التطبيق. وتقول سياسة الخصوصية إن المشروع لا يتلقى قياسات استخدام المنتج وإن تصدير OpenTelemetry لا يحدث إلا إذا فعّله المشغّل.",
          "بحسب README، مع مزوّد محلي مثل Ollama تبقى الأوامر والردود على البنية التي يعمل عليها ذلك المزوّد؛ ومع مزوّد بعيد قد تُرسَل الأوامر والردود والمستندات ونتائج الأدوات إلى ذلك المزوّد.",
          "تقول الجهة المطوّرة إن القيم الحساسة تُشفَّر بـ AES-256-GCM وتوضّح أن هذا ليس تشفيرًا للقرص كاملًا ولا تشفيرًا من طرف إلى طرف.",
          "تذكر ملاحظات الأمان في README أن إعداد Docker Compose الافتراضي يربط مقبس Docker، ما يمنح التطبيق تحكمًا يعادل root في المضيف، ولذلك يجب التعامل مع كل مسؤول كمسؤول عن المضيف؛ ويقترح وكيل مقبس أو بيئات معزولة في Kubernetes أو مضيفًا منفصلًا.",
          "قد تتيح النماذج الاختيارية عبر واجهات CLI للوكلاء المثبّتة استخدام Claude Code أو Codex ببيانات اعتماد مستخدم الخادم، ويعدّ README ذلك بمثابة منح وصول إلى الطرفية؛ وبحسب الجهة المطوّرة يمكن تعطيله.",
          "تغطي سياسة خصوصية الموقع librewebui.org المستضاف على Cloudflare Pages والذي يحمّل أداة دردشة Libre Bot التابعة للجهة المطوّرة؛ وهذا منفصل عن البرنامج."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Libre WebUI",
        numberedItems: [
          "ثبّت Node.js 22.22 أو أحدث.",
          "شغّل `npx libre-webui@latest` ثم افتح `http://localhost:8080`.",
          "أنشئ الحساب الأول فيصبح حساب المدير؛ والتسجيل بعده مغلق ما لم تضبط `ENABLE_SIGNUP=true`.",
          "للنماذج المحلية ثبّت Ollama وشغّل `ollama pull gemma4:12b`.",
          "وللبحث في المستندات شغّل أيضاً `ollama pull nomic-embed-text`.",
          "أضف مفاتيح السحابة عند الحاجة فقط. وتحتاج ميزة Work إلى Docker على الخادم."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "يقدّم [دليل العتاد](https://docs.librewebui.org/HARDWARE_REQUIREMENTS) نقاط البداية التالية للنماذج المكمّمة:",
          "**8 جيجابايت RAM دون GPU:** من 1B إلى 4B معامل.",
          "**16 جيجابايت RAM:** من 4B إلى 8B.",
          "**8 جيجابايت VRAM:** من 4B إلى 8B. **من 12 إلى 16 جيجابايت VRAM:** من 8B إلى 14B.",
          "**24 جيجابايت VRAM:** من 14B إلى 32B. **48 جيجابايت أو أكثر:** من 32B إلى 70B.",
          "**حاويات Work:** ‏2 جيجابايت ذاكرة ومعالجان افتراضياً."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**مقارنة النماذج:** أرسل طلباً واحداً إلى عدة نماذج في العرض نفسه.",
          "**سؤال مستنداتك:** ارفع الملفات واحصل على إجابات مع ذكر المصادر.",
          "**إنشاء مخرجات:** اطلب HTML أو SVG أو شيفرة وعاينها.",
          "**الجديد في 0.48.0:** مفتاح لإظهار نشاط الأدوات، ومنتقي أدوات يتذكر اختيارك، وأصوات ElevenLabs من حسابك ([ملاحظات الإصدار](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**Node.js قديم.** المطلوب 22.22 أو أحدث.",
          "**منفذ مشغول.** تحقق من أن 8080 أو 3001 غير مستخدم.",
          "**تظهر في Work رسالة «Runtime unavailable».** Docker غير مثبت أو متوقف.",
          "**الهاتف يفتح `localhost`.** استخدم عنوان الخادم على الشبكة.",
          "**وكيل عكسي دون ترقية WebSocket**، أو مجلد بيانات لا يستطيع الخادم الكتابة فيه.",
          "**macOS يحظر تطبيق سطح المكتب.** اختر «فتح على أي حال» لهذا التطبيق فقط وأبقِ Gatekeeper مفعّلاً، ولا تفعل ذلك إلا مع ملف من صفحة الإصدارات الرسمية. التطبيق عميل ويحتاج إلى خادم يعمل."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Libre WebUI مقابل البدائل",
        content: [
          "هذه أدوات الدردشة المستضافة ذاتيًا ولسطح المكتب مدرجة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "الترخيص"
        ],
        rows: [
          {
            "الأداة": "Libre WebUI",
            "اخترها عندما": "تريد مساحة عمل مستضافة ذاتيًا في المتصفح بميزات للفرق والوكلاء",
            "الترخيص": "Apache 2.0"
          },
          {
            "الأداة": "[LibreChat](/ar/power-local-llm/librechat-review)",
            "اخترها عندما": "تريد واجهة دردشة مستضافة ذاتيًا أخرى لعدة مزوّدين",
            "الترخيص": "MIT"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اخترها عندما": "تريد الدردشة مع المستندات في تطبيق سطح مكتب أو مستضاف ذاتيًا",
            "الترخيص": "MIT"
          },
          {
            "الأداة": "[Msty](/ar/power-local-llm/msty-review)",
            "اخترها عندما": "تفضّل تطبيق دردشة لسطح المكتب لـ Ollama والنماذج السحابية",
            "الترخيص": "مغلق المصدر، فريميوم"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Libre WebUI هو نفسه Open WebUI أو LibreChat؟",
            a: "لا. تطوّر Kroonen AI, Inc. مشروع Libre WebUI في مستودع libre-webui/libre-webui. أما Open WebUI وLibreChat فمشروعان منفصلان. وتتضمن وثائق Libre WebUI صفحة تقارنه بـ Open WebUI."
          },
          {
            q: "هل يكلّف Libre WebUI شيئًا؟",
            a: "بحسب الموقع، لا يلزم حساب لدى الجهة المطوّرة ولا مقعد مستضاف ولا فترة تجريبية، والترخيص هو Apache 2.0. ويقول README إن Kroonen AI تموّل التطوير وتقدّم خدمات مدفوعة اختيارية مثل المساعدة في النشر ومراجعة الأمان والدعم. ويحاسبك مزوّدو السحابة الذين تربطهم وفق شروطهم الخاصة."
          },
          {
            q: "ما النماذج التي يستخدمها Libre WebUI؟",
            a: "يطلب البدء السريع سحب نموذج عبر Ollama، وتتضمن حزمة Docker Compose الافتراضية حاوية Ollama. ويذكر README مزوّدي السحابة وllama.cpp وMLX LM على Apple Silicon كخيارات أخرى. والاتصالات السحابية اختيارية بحسب الجهة المطوّرة."
          },
          {
            q: "ما العتاد الذي يحتاجه Libre WebUI؟",
            a: "يذكر البدء السريع Node.js 22.22 أو أحدث، و8 GB من الذاكرة كحد أدنى، و16 GB أو أكثر موصى بها، و5 GB من القرص، وGPU اختياريًا. وتقول صفحة العتاد إن 8 GB من الذاكرة بلا GPU تناسب نماذج مكمّمة بحجم 1B إلى 4B معامل. ولا يلزم Docker إلا لميزة Work."
          },
          {
            q: "هل يعمل Libre WebUI دون اتصال بالإنترنت؟",
            a: "تقول الجهة المطوّرة إن المحادثات مع مزوّد محلي مثل Ollama تبقى على البنية التي يعمل عليها وإن الاتصالات السحابية ليست أبدًا خيارًا افتراضيًا صامتًا. وبقاء التثبيت دون اتصال يعتمد على المزوّدين والبحث على الويب والأدوات التي يفعّلها المشغّل. لم تختبر"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Libre WebUI من يريد مساحة عمل في المتصفح مستضافة ذاتيًا بترخيص Apache 2.0 تتصل بـ Ollama وبمزوّدي السحابة الذين يختارهم، ومن يرتاح لتشغيل خادم، كما تصفه الجهة المطوّرة.",
          "التحفظات: إعداد Docker الافتراضي لميزة Work الاختيارية يمنح تحكمًا يعادل root في المضيف بحسب README؛ وعميل سطح المكتب يحتاج إلى خادم ويأتي، بحسب الوثائق، بنسخة macOS غير موثّقة. وتتوقف السرعة والدقة على النماذج التي تربطها. وتصف ملاحظات الإصدار 0.47.0 تغييرات في الجلسات وفحوص تسجيل الدخول، لذا اقرأها قبل تحديث خادم مشترك."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/libre-webui/libre-webui) — README والترخيص.",
          "[الإصدار v0.48.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0) — الإصدار الحالي وتاريخه وملاحظاته.",
          "[الإصدار v0.47.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0) — الإصدار والتاريخ وملاحظات الإصدار.",
          "[الموقع](https://librewebui.org/ar/) — الميزات وطرق التثبيت والجهة المطوّرة.",
          "[سياسة الخصوصية](https://librewebui.org/ar/privacy/) — القياس عن بُعد ومعالجة البيانات.",
          "[شروط الخدمة](https://librewebui.org/ar/terms/) — الترخيص وتكاليف المزوّدين والمسؤوليات.",
          "[البدء السريع](https://docs.librewebui.org/ar/QUICK_START) — المتطلبات والتشغيل الأول.",
          "[متطلبات العتاد](https://github.com/libre-webui/libre-webui/blob/main/docs/25-HARDWARE_REQUIREMENTS.md) — الذاكرة وVRAM وأحجام النماذج.",
          "[تطبيق سطح المكتب](https://github.com/libre-webui/libre-webui/blob/main/docs/22-ELECTRON_DESKTOP_APP.md) — المثبّتات والتوقيع.",
          "[سياسة الأمان](https://github.com/libre-webui/libre-webui/blob/main/SECURITY.md) — الإبلاغ والنطاق.",
          "[السجل القانوني لـ Kroonen AI](https://kroonen.ai/legal/) — الكيان والعنوان والقانون الحاكم."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة مساعدات الدردشة بنماذج LLM المحلية](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات الدردشة جنبًا إلى جنب.",
          "[AnythingLLM وPrivateGPT وOpen WebUI للـ RAG](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — مقارنة الدردشة مع المستندات.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/libre-webui-review-hero-ko.webp",
    title: "Libre WebUI 리뷰: Ollama용 셀프 호스팅 채팅 작업 공간",
    seoTitle: "Libre WebUI 리뷰: 셀프 호스팅, Apache 2.0",
    intro: "Libre WebUI는 Kroonen AI, Inc.가 만든 셀프 호스팅 웹 작업 공간입니다. 개발사에 따르면 Ollama로 실행하는 모델과 운영자가 추가하는 클라우드 제공업체를 함께 사용할 수 있습니다. 이 리뷰는 기능, 개인정보 한계, 보안 참고 사항, 대안을 다룹니다.",
    metaDescription: "Libre WebUI는 Ollama와 클라우드에 연결하는 Apache 2.0 셀프 호스팅 웹 작업 공간입니다. 설치, 하드웨어, 기능, 보안, 한계.",
    twitterDescription: "Libre WebUI 리뷰: 채팅, 문서, 에이전트 작업용 셀프 호스팅 웹 작업 공간. Ollama와 클라우드 제공업체에 연결.",
    audience: "워크스테이션, 홈 서버, 팀 서버를 운영하며 Ollama와 선택형 클라우드 모델을 위한 브라우저 작업 공간을 찾고, 어떤 기능이 네트워크나 호스트에 닿는지 알고 싶은 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "libre webui 리뷰",
    targetKeywords: [
      "libre webui 리뷰",
      "libre webui open webui 차이",
      "ollama 셀프 호스팅 웹 인터페이스",
      "libre webui docker 설치",
      "libre webui apache 2.0"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Libre WebUI는 채팅, 문서 답변, 에이전트 작업을 위한 셀프 호스팅 웹 작업 공간으로, Ollama와 운영자가 고른 클라우드 제공업체에 연결됩니다.** 개발사 Kroonen AI, Inc.는 Apache 2.0으로 공개하며 애플리케이션 텔레메트리 없이 배포한다고 밝힙니다.",
    quickAnswerTop: {
      ko: {
        question: "Libre WebUI를 쓰면 내 채팅이 내 컴퓨터에 머무르나요?",
        answer: "개발사에 따르면 연결하는 제공업체가 허용하는 범위까지만 그렇습니다. README는 Ollama 같은 로컬 제공업체를 쓰면 프롬프트와 응답이 해당 제공업체가 실행되는 인프라에 남고, 원격 제공업체는 보낸 요청을 받는다고 설명합니다. 개발사는 애플리케이션 텔레메트리 없이 배포한다고도 밝힙니다.",
        bullets: [
          "저장소에 따르면 라이선스는 Apache 2.0입니다.",
          "npx 또는 Docker로 시작하는 웹 앱이며 Ollama와 선택형 클라우드 제공업체에 연결됩니다.",
          "최신 릴리스: 0.48.0, 2026년 12월 30일 공개."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Libre WebUI 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "하는 일",
        anchor: "what-is-libre-webui"
      },
      {
        label: "모델과 한계",
        anchor: "model-and-limits"
      },
      {
        label: "개인정보와 보안",
        anchor: "privacy"
      },
      {
        label: "Libre WebUI 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Libre WebUI는 채팅, 문서 답변, 도구를 위한 셀프 호스팅 웹 작업 공간으로, Ollama와 운영자가 고른 클라우드 제공업체에 연결됩니다."
          },
          {
            type: "plain-terms",
            text: "내 컴퓨터나 서버에서 npx 명령 한 줄 또는 Docker로 시작해 브라우저에서 열고, 처음 만든 계정이 관리자가 되며, 이후 원하는 모델을 연결합니다."
          }
        ],
        items: [
          "개발사: Kroonen AI, Inc. 라이선스는 저장소에 따르면 Apache 2.0입니다. 개발사에 따르면 호스팅 서비스가 아니며 개발사 계정이 필요 없습니다.",
          "모델: Ollama와 운영자가 추가하는 OpenAI, Anthropic, Google, Mistral 등의 제공업체. 개발사는 클라우드 연결을 선택 사항이라고 설명합니다.",
          "개발사에 따르면 애플리케이션 텔레메트리 없이 배포되며, 원격 제공업체는 보낸 요청을 받습니다.",
          "컨테이너에서 명령을 실행하는 에이전트 기능 Work는 일반 사용자에게 기본적으로 꺼져 있습니다. README는 기본 Docker 구성이 호스트에 대한 root 수준의 제어권을 준다고 경고합니다.",
          "최신 릴리스: 0.48.0, 2026년 12월 30일 공개."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 2026년 12월 24일과 2027년 1월 1일에 확인한 저장소, 문서, 개인정보 처리방침을 바탕으로 합니다. Libre WebUI를 직접 실행해 보지는 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Libre WebUI 받기",
        content: [
          "**`npx libre-webui@latest`(Node.js 22.22 이상)를 실행하고 `http://localhost:8080`을 엽니다. 처음 만든 계정이 관리자가 됩니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[librewebui.org](https://librewebui.org/ko/)"
          },
          {
            "항목": "다운로드(데스크톱 클라이언트)",
            "링크": "[Libre WebUI 릴리스](https://github.com/libre-webui/libre-webui/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Libre WebUI](https://github.com/libre-webui/libre-webui)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[빠른 시작 문서](https://docs.librewebui.org/ko/QUICK_START)"
          },
          {
            "항목": "Docker 가이드",
            "링크": "[Docker 배포](https://docs.librewebui.org/ko/DOCKER)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://librewebui.org/ko/privacy/)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관](https://librewebui.org/ko/terms/)"
          },
          {
            "항목": "개발사",
            "링크": "[Kroonen AI 법적 정보](https://kroonen.ai/legal/)"
          }
        ],
        note: "npx로 시작할 때는 자신의 하드웨어에서 모델을 실행하려면 Ollama를 따로 설치하며, 저장소의 기본 Docker Compose 구성은 Ollama 컨테이너도 함께 시작합니다. Helm 차트와 데스크톱 설치 파일도 문서에 있으며, 문서에 따르면 데스크톱 앱은 Libre WebUI 서버가 필요한 클라이언트이고 macOS 빌드는 공증되지 않은 임시 서명을 사용합니다. 운영 환경에서는 고정된 비밀 값, 데이터베이스와 암호화 키의 함께 백업, HTTPS를 README가 권합니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Libre WebUI"
        ],
        rows: [
          {
            "항목": "버전",
            "Libre WebUI": "0.48.0"
          },
          {
            "항목": "공개일",
            "Libre WebUI": "2026년 12월 30일"
          },
          {
            "항목": "마지막 커밋(main)",
            "Libre WebUI": "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            "Libre WebUI": "Apache 2.0"
          },
          {
            "항목": "플랫폼",
            "Libre WebUI": "웹 앱, npx·Docker·Helm, 데스크톱 클라이언트"
          },
          {
            "항목": "모델",
            "Libre WebUI": "개발사에 따르면 Ollama 또는 클라우드"
          },
          {
            "항목": "가격",
            "Libre WebUI": "개발사에 따르면 무료. 유료 서비스는 선택"
          },
          {
            "항목": "개발사",
            "Libre WebUI": "Kroonen AI, Inc.(미국 델라웨어)"
          },
          {
            "항목": "요구 사항",
            "Libre WebUI": "Node.js 22.22+, RAM 8 GB 이상(문서)"
          }
        ]
      },
      whatIs: {
        id: "what-is-libre-webui",
        title: "Libre WebUI가 하는 일",
        content: [
          "**Libre WebUI는 언어 모델을 쓰기 위한 브라우저 작업 공간으로, 채팅, 내 문서 기반 답변, 생성 결과물, 에이전트 작업을 다룹니다.** README에는 여러 모델 비교와 채팅 분기를 지원하는 스트리밍 채팅, 출처가 달린 문서 채팅, SearXNG 웹 검색, HTML·SVG·코드 결과물, 음성 받아쓰기와 읽어주기, 이미지·영상 생성, 노트가 나옵니다.",
          "개인 채팅 외에도 개발사는 팀 채널, 공유 캘린더, 역할과 그룹, 싱글 사인온, 범위가 제한된 토큰의 OpenAI 호환 API, OpenAPI·MCP 도구 서버, 사용 비용 추적, 모델 평가를 제시합니다.",
          "Work는 컨테이너 안에서 파일, 터미널, 미리보기를 갖춘 지속적인 프로젝트 환경을 모델에 제공합니다. README에 따르면 일반 사용자에게 기본적으로 꺼져 있고, 백엔드 호스트에 Docker가 필요하며, 설계상 외부 인터넷에 접근할 수 있습니다."
        ]
      },
      details: {
        id: "model-and-limits",
        title: "모델과 한계",
        content: [
          "**Libre WebUI는 운영자가 설정한 모델 제공업체를 제어합니다.** 빠른 시작은 Ollama로 모델을 받도록 안내하고, 개발사는 Ollama를 기본 경로로 꼽으며, 제공업체 목록은 릴리스마다 바뀐다고 말합니다."
        ],
        columns: [
          "항목",
          "개발사 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "모델",
            "개발사 설명": "Ollama, OpenAI, Anthropic, Google, Mistral 등",
            "한계": "목록은 릴리스마다 바뀜"
          },
          {
            "항목": "하드웨어",
            "개발사 설명": "RAM 8 GB 이상, 16 GB 이상 권장, GPU는 선택",
            "한계": "필요량은 모델 크기에 따름"
          },
          {
            "항목": "실행 환경",
            "개발사 설명": "Node.js 22.22+, Docker는 선택",
            "한계": "Work에 Docker 필요, npx는 설치 안 함"
          },
          {
            "항목": "데스크톱",
            "개발사 설명": "macOS(Apple Silicon)·Windows·Linux 설치 파일",
            "한계": "서버 필요, macOS는 공증 안 됨(문서)"
          },
          {
            "항목": "모바일",
            "개발사 설명": "iOS·Android 앱은 언급 없음",
            "한계": "모바일 브라우저에서 웹 화면 사용"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 보안",
        content: [
          "**개발사에 따르면 애플리케이션 텔레메트리 없이 배포되며, 서버 밖으로 나가는 정보는 사용자가 켜는 제공업체와 도구에 따라 달라집니다.**"
        ],
        items: [
          "README는 Libre WebUI가 애플리케이션 텔레메트리나 분석 없이 배포된다고 밝힙니다. 개인정보 처리방침은 프로젝트가 제품 사용 텔레메트리를 받지 않으며 OpenTelemetry 내보내기는 운영자가 켠 경우에만 이루어진다고 밝힙니다.",
          "README에 따르면 Ollama 같은 로컬 제공업체를 쓰면 프롬프트와 응답이 해당 제공업체가 실행되는 인프라에 남고, 원격 제공업체를 쓰면 프롬프트, 응답, 문서, 도구 결과가 그 제공업체로 전송될 수 있습니다.",
          "개발사는 민감한 값을 AES-256-GCM으로 암호화한다고 밝히며, 이것이 전체 디스크 암호화나 종단 간 암호화는 아니라고 설명합니다.",
          "README의 보안 참고에 따르면 기본 Docker Compose 구성은 Docker 소켓을 마운트해 애플리케이션에 호스트에 대한 root 수준의 제어권을 주므로, 모든 관리자를 호스트 관리자로 취급해야 합니다. 소켓 프록시, Kubernetes 샌드박스, 별도 호스트를 제안합니다.",
          "설치된 에이전트 CLI를 통한 선택형 모델은 서버 사용자의 자격 증명으로 Claude Code나 Codex를 노출할 수 있으며, README는 이를 셸 접근 권한 부여와 같다고 봅니다. 개발사에 따르면 끌 수 있습니다.",
          "웹사이트 개인정보 처리방침은 librewebui.org를 대상으로 하며, 이 사이트는 Cloudflare Pages에서 호스팅되고 개발사의 채팅 위젯 Libre Bot을 불러옵니다. 이는 소프트웨어와 별개입니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Libre WebUI 설정 방법",
        numberedItems: [
          "Node.js 22.22 이상을 설치합니다.",
          "`npx libre-webui@latest`를 실행하고 `http://localhost:8080`을 엽니다.",
          "첫 계정을 만듭니다. 이 계정이 관리자가 되며, 이후 가입은 `ENABLE_SIGNUP=true`를 설정하지 않으면 막힙니다.",
          "로컬 모델은 Ollama를 설치하고 `ollama pull gemma4:12b`을 실행합니다.",
          "문서 검색을 쓰려면 `ollama pull nomic-embed-text`도 실행합니다.",
          "클라우드 키는 필요할 때만 추가합니다. Work 기능은 서버에 Docker가 필요합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "[하드웨어 안내](https://docs.librewebui.org/HARDWARE_REQUIREMENTS)는 양자화 모델의 출발점을 다음과 같이 제시합니다.",
          "**RAM 8GB, GPU 없음:** 1B~4B 파라미터.",
          "**RAM 16GB:** 4B~8B.",
          "**VRAM 8GB:** 4B~8B. **VRAM 12~16GB:** 8B~14B.",
          "**VRAM 24GB:** 14B~32B. **48GB 이상:** 32B~70B.",
          "**Work 컨테이너:** 기본 메모리 2GB, CPU 2개."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**모델 비교:** 같은 채팅 화면에서 여러 모델에 같은 프롬프트를 보냅니다.",
          "**문서에 질문:** 파일을 올리고 출처가 표시된 답을 받습니다.",
          "**결과물 만들기:** HTML, SVG, 코드를 작성하게 하고 미리 봅니다.",
          "**0.48.0의 새 기능:** 도구 활동 표시 스위치, 선택을 기억하는 도구 선택기, 내 계정의 ElevenLabs 음성([릴리스 노트](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0))."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**오래된 Node.js.** 22.22 이상이 필요합니다.",
          "**사용 중인 포트.** 8080이나 3001이 이미 쓰이는지 확인합니다.",
          "**Work에 ‘Runtime unavailable’이 표시됨.** Docker가 없거나 실행 중이 아닙니다.",
          "**휴대폰에서 `localhost`를 여는 경우.** 서버의 네트워크 주소를 사용합니다.",
          "**WebSocket 업그레이드가 없는 리버스 프록시**, 또는 서버가 쓸 수 없는 데이터 폴더.",
          "**macOS가 데스크톱 앱을 차단함.** 이 앱에만 ‘그래도 열기’를 선택하고 Gatekeeper는 켜 둡니다. 공식 릴리스 페이지에서 받은 파일에만 적용하세요. 앱은 클라이언트라서 실행 중인 서버가 필요합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Libre WebUI와 대안 비교",
        content: [
          "다음 셀프 호스팅 및 데스크톱 채팅 도구도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "라이선스"
        ],
        rows: [
          {
            "도구": "Libre WebUI",
            "이럴 때 선택": "팀과 에이전트 기능이 있는 셀프 호스팅 브라우저 작업 공간을 원할 때",
            "라이선스": "Apache 2.0"
          },
          {
            "도구": "[LibreChat](/ko/power-local-llm/librechat-review)",
            "이럴 때 선택": "여러 제공업체를 지원하는 다른 셀프 호스팅 채팅 화면을 원할 때",
            "라이선스": "MIT"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "데스크톱 또는 셀프 호스팅 앱에서 문서 채팅을 원할 때",
            "라이선스": "MIT"
          },
          {
            "도구": "[Msty](/ko/power-local-llm/msty-review)",
            "이럴 때 선택": "Ollama와 클라우드 모델용 데스크톱 채팅 앱을 선호할 때",
            "라이선스": "비공개 소스, 프리미엄"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Libre WebUI는 Open WebUI나 LibreChat과 같은 것인가요?",
            a: "아닙니다. Libre WebUI는 Kroonen AI, Inc.가 libre-webui/libre-webui 저장소에서 개발하며, Open WebUI와 LibreChat은 별도 프로젝트입니다. Libre WebUI 문서에는 Open WebUI와 비교하는 페이지가 있습니다."
          },
          {
            q: "Libre WebUI는 비용이 드나요?",
            a: "웹사이트에 따르면 개발사 계정, 호스팅 좌석, 체험판이 필요 없고 라이선스는 Apache 2.0입니다. README에 따르면 Kroonen AI가 개발 자금을 대며 배포 지원, 보안 검토, 지원 같은 유료 서비스를 선택적으로 제공합니다. 연결하는 클라우드 제공업체는 각자의 약관에 따라 요금을 청구합니다."
          },
          {
            q: "Libre WebUI는 어떤 모델을 쓰나요?",
            a: "빠른 시작은 Ollama로 모델을 받도록 안내하고, 기본 Docker Compose 구성에는 Ollama 컨테이너가 포함됩니다. README는 클라우드 제공업체, llama.cpp, Apple Silicon용 MLX LM을 다른 선택지로 꼽습니다. 개발사에 따르면 클라우드 연결은 선택 사항입니다."
          },
          {
            q: "Libre WebUI에는 어떤 하드웨어가 필요한가요?",
            a: "빠른 시작은 Node.js 22.22 이상, 최소 RAM 8 GB, 16 GB 이상 권장, 디스크 5 GB, 선택형 GPU를 제시합니다. 하드웨어 페이지는 GPU 없는 RAM 8 GB가 1B~4B 파라미터 양자화 모델에 맞는다고 설명합니다. Docker는 Work에만 필요합니다."
          },
          {
            q: "Libre WebUI는 오프라인에서 작동하나요?",
            a: "개발사는 Ollama 같은 로컬 제공업체와의 대화가 그 제공업체가 실행되는 인프라에 남고, 클라우드 연결이 조용히 기본값이 되는 일은 없다고 말합니다. 설치가 오프라인으로 유지되는지는 운영자가 켜는 제공업체, 웹 검색, 도구에 달려 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Libre WebUI는 Apache 2.0의 셀프 호스팅 브라우저 작업 공간에서 Ollama와 직접 고른 클라우드 제공업체를 연결하고 싶으며 서버 운영이 부담스럽지 않은 분에게 맞습니다. 이는 개발사의 설명에 따른 평가입니다.",
          "유의할 점: 선택 기능인 Work의 기본 Docker 구성은 README에 따르면 호스트에 대한 root 수준의 제어권을 줍니다. 데스크톱 클라이언트는 서버가 필요하며 문서에 따르면 macOS 빌드는 공증되지 않았습니다. 속도와 정확도는 연결하는 모델에 달려 있습니다. 0.47.0 릴리스 노트에는 세션 처리와 로그인 확인 변경이 적혀 있으므로, 공유 서버를 업데이트하기 전에 읽어 보세요."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/libre-webui/libre-webui) — README와 라이선스.",
          "[릴리스 v0.48.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.48.0) — 현재 버전, 날짜, 릴리스 노트.",
          "[릴리스 v0.47.0](https://github.com/libre-webui/libre-webui/releases/tag/v0.47.0) — 버전, 날짜, 릴리스 노트.",
          "[웹사이트](https://librewebui.org/ko/) — 기능, 설치 방법, 개발사.",
          "[개인정보 처리방침](https://librewebui.org/ko/privacy/) — 텔레메트리와 데이터 처리.",
          "[이용약관](https://librewebui.org/ko/terms/) — 라이선스, 제공업체 비용, 책임.",
          "[빠른 시작](https://docs.librewebui.org/ko/QUICK_START) — 요구 사항과 첫 실행.",
          "[하드웨어 요구 사항](https://github.com/libre-webui/libre-webui/blob/main/docs/25-HARDWARE_REQUIREMENTS.md) — RAM, VRAM, 모델 크기.",
          "[데스크톱 앱](https://github.com/libre-webui/libre-webui/blob/main/docs/22-ELECTRON_DESKTOP_APP.md) — 설치 파일과 서명.",
          "[보안 정책](https://github.com/libre-webui/libre-webui/blob/main/SECURITY.md) — 신고 방법과 범위.",
          "[Kroonen AI 법적 정보](https://kroonen.ai/legal/) — 법인, 주소, 준거법."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 LLM 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅 앱 나란히 비교.",
          "[RAG용 AnythingLLM·PrivateGPT·Open WebUI 비교](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 문서 채팅 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
