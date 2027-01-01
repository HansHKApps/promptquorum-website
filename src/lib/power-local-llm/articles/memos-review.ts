// MemOS Review: memory layer for LLMs and AI agents (MemTensor)
// Slug: memos-review
// Companion to: hindsight-review, letta-review, cognee-review, memmy-agent-review
// Sources (read 2026-12-25, no hands-on testing): memos.openmem.net (redirects to memos.memtensor.com/en/), GitHub MemTensor/MemOS (README, LICENSE,
// releases, docker compose + env examples, src/memos/api/server_api.py, routers, middleware/auth.py, local plugin telemetry README, issue 2553).
// Releases: v2.0.36 (2026-11-09), local plugin 2.0.22 (2026-12-19). No privacy policy or impressum found, so no HQ flag.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    originalSource: "https://github.com/MemTensor/MemOS",
    nugget: {
      angle: "local plugin keeps agent memory in a SQLite file on your own machine",
      fact: "The README says the local plugin gives 100% on-device memory with local SQLite.",
      sourceUrl: "https://github.com/MemTensor/MemOS",
      readDate: "2027-01-01"
    },
    theme: "Local AI Agents & Tool Use",
    title: "MemOS Review: Long-Term Memory for AI Agents on Your Own Machine",
    seoTitle: "MemOS Review: Self-Hosted Long-Term Memory for AI Agents",
    intro: "MemOS is an Apache-2.0 memory layer for AI agents from MemTensor, with a [website](https://memos.memtensor.com/en/) and code on [GitHub](https://github.com/MemTensor/MemOS). It comes as a cloud service, a self-hosted server and a local plugin for agent tools. This review is based on those sources, read on 25 December 2026.",
    metaDescription: "MemOS gives AI agents long-term memory as a local plugin, a self-hosted server or a cloud service. Setup steps, requirements and data flow.",
    twitterDescription: "MemOS gives AI agents long-term memory. Its local plugin keeps that memory in a SQLite file on your own computer.",
    audience: "Developers and agent users who want persistent memory on their own hardware and need to know what is exposed and what leaves the machine.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "MemOS review",
    targetKeywords: [
      "MemOS review",
      "memos memtensor",
      "memos self hosted",
      "memos local plugin",
      "llm agent memory",
      "memos openclaw",
      "memos docker"
    ],
    current_models_mentioned: [
      "Qwen",
      "GPT",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Server",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**MemOS gives AI agents long-term memory, and its local plugin keeps that memory in a SQLite file on your own computer.** A self-hosted server on your hardware and a cloud service from MemTensor are the other editions.",
    quickAnswerTop: {
      en: {
        question: "Can MemOS run fully on my own machine?",
        answer: "The local plugin keeps memory in a SQLite file and uses a local embedding model by default ([plugin](https://github.com/MemTensor/MemOS/tree/main/apps/memos-local-plugin)). The language model it calls follows your agent’s setup, so a cloud model still receives text.",
        bullets: [
          "Server release 2.0.36 (9 November 2026); local plugin 2.0.22 (19 December 2026).",
          "Self-hosting uses Docker with Neo4j and Qdrant.",
          "Apache-2.0; hosted cloud plans are separate."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install MemOS",
        anchor: "before-you-install"
      },
      {
        label: "What Is MemOS?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up MemOS",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "What the Sources Confirm",
        anchor: "key-features"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Skip It, and Open Points",
        anchor: "limits"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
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
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "MemOS is a memory system that lets AI agents save, search and correct what they learned in earlier conversations."
          },
          {
            type: "plain-terms",
            text: "Your assistant stops starting from zero, because MemOS hands it the relevant notes from past sessions."
          }
        ],
        items: [
          "Maker’s description: a memory operating system for LLM and AI agents.",
          "Three routes: Cloud API, self-hosted server, or a plugin for OpenClaw, Hermes Agent and DeepSeek Harness.",
          "Newest releases: local plugin 2.0.22 (19 December 2026) and server 2.0.36 (9 November 2026); the code was last updated on 31 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested MemOS. This review rests on the maker’s README, code and documentation."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install MemOS",
        content: "**Pick the edition first, then lock down what it exposes.**",
        items: [
          "No login found on the self-hosted routes: [server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) on the main branch showed no authentication on the memory API when PromptQuorum read it. Keep it off open networks or put a protected proxy in front.",
          "Defaults to change: the [Compose file](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) publishes the API, Neo4j and Qdrant ports and sets a default Neo4j password.",
          "Auth module caveat: [issue 2553](https://github.com/MemTensor/MemOS/issues/2553), still open, says that enabling it without INTERNAL_SERVICE_SECRET lets any request through; the reported line was still on main.",
          "Cloud default: the [example environment file](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) points at Alibaba’s DashScope service, so change the API addresses for local models.",
          "Telemetry: the local plugin sends usage counts by default. The [maker says](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) no conversation text is included; set telemetry.enabled to false to stop it."
        ],
        note: "Read on 25 December 2026. Code changes often, so check the current files."
      },
      overview: {
        id: "what-is",
        title: "What Is MemOS?",
        content: [
          "**MemOS is a memory service with one interface for adding, searching, editing and deleting memories.** According to the README it handles text, images, tool traces and personas, and can keep separate memory cubes per user, project or agent.",
          "The local plugin is a different package: it records agent steps, derives reusable strategies and skills, and shows them in a viewer in the browser."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The local plugin needs one install command; the server route needs Docker and a model service.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Local plugin, Mac/Linux",
            "How to get it": "Install script in the [README](https://github.com/MemTensor/MemOS#readme)"
          },
          {
            Option: "Local plugin, Windows",
            "How to get it": "PowerShell install script in the README"
          },
          {
            Option: "Self-hosted server",
            "How to get it": "`docker compose up` in the docker folder"
          },
          {
            Option: "Cloud service",
            "How to get it": "Sign up via the [website](https://memos.memtensor.com/en/)"
          },
          {
            Option: "Website",
            "How to get it": "[memos.memtensor.com](https://memos.memtensor.com/en/)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/MemTensor/MemOS)"
          }
        ],
        note: "The plugin needs Node.js 22 or newer and an installed OpenClaw, Hermes Agent or DeepSeek Harness. The older address memos.openmem.net redirects to the website above."
      },
      setup: {
        id: "setup",
        title: "How to Set Up MemOS",
        content: [
          "**The self-hosted server starts with Docker; the local plugin installs with one script.**"
        ],
        numberedItems: [
          "Clone the repository: `git clone https://github.com/MemTensor/MemOS.git`, then `cd MemOS`.",
          "Copy the settings file with `cp docker/.env.example .env` and fill in your API keys and model addresses.",
          "Change the default Neo4j password and restrict the published ports before starting.",
          "Run `cd docker` and `docker compose up`; the API is served at `http://localhost:8000`.",
          "For OpenClaw or Hermes on macOS or Linux, install the local plugin with `curl -fsSL https://raw.githubusercontent.com/MemTensor/MemOS/main/apps/memos-local-plugin/install.sh | bash` (read the script first)."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Requirements differ by edition.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Local plugin",
            "What the sources say": "Node.js 22+ and a supported agent"
          },
          {
            Item: "Server",
            "What the sources say": "Docker, Neo4j, Qdrant"
          },
          {
            Item: "Model for the server",
            "What the sources say": "OpenAI-style endpoint or listed provider"
          },
          {
            Item: "Embeddings",
            "What the sources say": "Local in plugin; API or Ollama on server"
          },
          {
            Item: "Cloud",
            "What the sources say": "An API key from the dashboard"
          }
        ],
        note: "No RAM or graphics-card minimum is published in the sources read."
      },
      features: {
        id: "key-features",
        title: "Main Features",
        content: [
          "**According to the README, MemOS offers these features.**"
        ],
        items: [
          "**Memory API:** add, retrieve, edit and delete entries through one interface.",
          "**Feedback:** correct or replace stored memories in natural language.",
          "**Cubes:** separate or share memory between users, projects and agents.",
          "**Plugin retrieval:** full-text plus vector search, with duplicate handling.",
          "**Viewer:** a local web page for the plugin, on 127.0.0.1 by default."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Remember preferences.** Add a conversation under a `user_id`, then search it in a later session.",
          "**Separate projects.** Create a memory cube per user, project or agent.",
          "**Correct a memory.** Fix or replace a stored entry with feedback in plain language.",
          "**See the API calls.** The [README quick start](https://github.com/MemTensor/MemOS#-quick-start) has Python examples for create, add and search."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Keeping the sample password.** The Compose file sets a default Neo4j password.",
          "**Expecting local models by default.** The example settings point at Alibaba’s DashScope service.",
          "**Running the plugin on Node 20.** The current plugin code requires Node.js 22 or newer.",
          "**Enabling auth without a secret.** [Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) (open) says all requests pass if INTERNAL_SERVICE_SECRET is unset."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Where your data goes depends on the edition.** The cloud API and cloud plugin store memory on MemTensor’s service; a self-hosted server and the local plugin store it on your hardware.",
          "Any model you connect receives the text it processes, including for extracting memories. The pricing page lists cloud plans, including a free one. No privacy policy was found on the website, so ask MemTensor before sending personal data to the cloud service."
        ],
        callouts: []
      },
      limits: {
        id: "limits",
        title: "Who Should Skip It, and Open Points",
        items: [
          "**Not for** anyone who needs a finished end-user app: MemOS is infrastructure for agents and developers.",
          "**Internet exposure:** skip the default server setup if you cannot restrict access to it.",
          "**Open bugs:** the issue tracker lists reports on the plugin and on retrieval; check the ones that touch your setup."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Hindsight](/power-local-llm/hindsight-review)",
            Platforms: "Mac, Win, Linux, server",
            "Price / license": "Free / MIT",
            "Key difference": "Memory service with a plain MIT licence"
          },
          {
            App: "[Letta](/power-local-llm/letta-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / Apache 2.0",
            "Key difference": "Framework for agents that keep state"
          },
          {
            App: "[Cognee](/power-local-llm/cognee-review)",
            Platforms: "Self-hosted",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Memory and knowledge graph for developers"
          },
          {
            App: "[Memmy Agent](/power-local-llm/memmy-agent-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop agent from the same organisation"
          }
        ],
        note: "Choose by where memory should live and which agent you use."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is MemOS free?",
            a: "The code is Apache-2.0. The cloud service has its own plans, and model providers may charge separately."
          },
          {
            q: "Can I use it with Ollama?",
            a: "Yes for embeddings: the server settings include an Ollama option, and model calls use OpenAI-style addresses. Test a fully local setup on your own hardware."
          },
          {
            q: "Is MemOS the same as the Memos note app?",
            a: "No. This MemOS is MemTensor’s agent memory project."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "MemOS fits developers who want agent memory they can host and inspect, and users of OpenClaw, Hermes or DeepSeek Harness who want a local plugin. Before running the server, restrict access, change the default password and point the model settings where you intend."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[MemOS website](https://memos.memtensor.com/en/) — product pages and cloud plans.",
          "[MemOS repository and README](https://github.com/MemTensor/MemOS) — features, editions and install commands.",
          "[Releases](https://github.com/MemTensor/MemOS/releases) — versions and dates.",
          "[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) — server routes and middleware.",
          "[docker-compose.yml](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) — exposed ports and default password.",
          "[docker/.env.example](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) — default model addresses.",
          "[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) — report about the auth module.",
          "[Local plugin telemetry notes](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) — what the plugin sends."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Hindsight](/power-local-llm/hindsight-review) — another memory service you can host.",
          "[Letta](/power-local-llm/letta-review) — agents with persistent state.",
          "[Cognee](/power-local-llm/cognee-review) — memory built on a knowledge graph.",
          "[Memmy Agent](/power-local-llm/memmy-agent-review) — a desktop agent with shared memory.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "MemOS Review: Long-Term Memory for AI Agents on Your Own Machine",
      description: "MemOS gives AI agents long-term memory as a local plugin, a self-hosted server or a cloud service. Setup steps, requirements and data flow.",
      url: "https://www.promptquorum.com/power-local-llm/memos-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "MemOS"
        },
        {
          "@type": "Thing",
          name: "AI agent memory"
        },
        {
          "@type": "Thing",
          name: "Self-hosting"
        },
        {
          "@type": "Thing",
          name: "OpenClaw"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/memos-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "MemOS Review",
          item: "https://www.promptquorum.com/power-local-llm/memos-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "MemOS Review: Langzeitgedächtnis für KI-Agenten auf eigenem Rechner",
    seoTitle: "MemOS Review: Selbst gehostetes Gedächtnis für KI-Agenten",
    intro: "MemOS ist eine Gedächtnisschicht für KI-Agenten von MemTensor unter Apache-2.0, mit [Website](https://memos.memtensor.com/en/) und Code auf [GitHub](https://github.com/MemTensor/MemOS). Es gibt sie als Cloud-Dienst, selbst gehosteten Server und lokales Plugin für Agenten-Tools. Diese Rezension stützt sich auf diese Quellen, gelesen am 25. Dezember 2026.",
    metaDescription: "MemOS gibt KI-Agenten ein Langzeitgedächtnis: lokales Plugin, eigener Server oder Cloud. Einrichtung, Anforderungen und Datenfluss.",
    twitterDescription: "MemOS gibt KI-Agenten ein Langzeitgedächtnis. Das lokale Plugin speichert es in einer SQLite-Datei auf Ihrem Rechner.",
    audience: "Entwickler und Agenten-Nutzer, die ein dauerhaftes Gedächtnis auf eigener Hardware wollen und wissen müssen, was offenliegt und was den Rechner verlässt.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "MemOS Rezension",
    targetKeywords: [
      "MemOS Rezension",
      "memos memtensor",
      "memos selbst hosten",
      "memos lokales plugin",
      "gedächtnis für llm agenten",
      "memos openclaw",
      "memos docker"
    ],
    current_models_mentioned: [
      "Qwen",
      "GPT",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Server",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**MemOS gibt KI-Agenten ein Langzeitgedächtnis, und sein lokales Plugin speichert es in einer SQLite-Datei auf Ihrem eigenen Rechner.** Die anderen Varianten sind ein selbst gehosteter Server auf Ihrer Hardware und ein Cloud-Dienst von MemTensor.",
    quickAnswerTop: {
      de: {
        question: "Läuft MemOS vollständig auf meinem Rechner?",
        answer: "Das lokale Plugin legt das Gedächtnis in einer SQLite-Datei ab und nutzt standardmäßig ein lokales Embedding-Modell ([Plugin](https://github.com/MemTensor/MemOS/tree/main/apps/memos-local-plugin)). Das Sprachmodell richtet sich nach Ihrem Agenten; ein Cloud-Modell erhält also weiterhin Text.",
        bullets: [
          "Server 2.0.36 (9. November 2026); lokales Plugin 2.0.22 (19. Dezember 2026).",
          "Selbsthosting läuft mit Docker, Neo4j und Qdrant.",
          "Apache-2.0; Cloud-Tarife sind getrennt."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von MemOS",
        anchor: "before-you-install"
      },
      {
        label: "Was ist MemOS?",
        anchor: "what-is"
      },
      {
        label: "Download und Installation",
        anchor: "get-it"
      },
      {
        label: "MemOS einrichten",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Was die Quellen belegen",
        anchor: "key-features"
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen es nicht passt und offene Punkte",
        anchor: "limits"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "MemOS ist ein Gedächtnissystem, mit dem KI-Agenten Wissen aus früheren Gesprächen speichern, durchsuchen und korrigieren."
          },
          {
            type: "plain-terms",
            text: "Ihr Assistent beginnt nicht mehr bei null, weil MemOS ihm die passenden Notizen aus früheren Sitzungen reicht."
          }
        ],
        items: [
          "Selbstbeschreibung des Herstellers: ein Gedächtnis-Betriebssystem für LLM- und KI-Agenten.",
          "Drei Wege: Cloud-API, eigener Server oder Plugin für OpenClaw, Hermes Agent und DeepSeek Harness.",
          "Neueste Versionen: lokales Plugin 2.0.22 (19. Dezember 2026) und Server 2.0.36 (9. November 2026); der Code wurde zuletzt am 31. Dezember 2026 aktualisiert."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat MemOS nicht selbst getestet. Diese Rezension stützt sich auf README, Code und Dokumentation des Herstellers."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von MemOS",
        content: "**Erst die Variante wählen, dann absichern, was sie offenlegt.**",
        items: [
          "Keine Anmeldung auf den selbst gehosteten Routen gefunden: [server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) im main-Branch zeigte beim Lesen durch PromptQuorum keine Authentifizierung für die Gedächtnis-API. Nicht ins offene Netz stellen oder einen geschützten Proxy davorsetzen.",
          "Voreinstellungen ändern: Die [Compose-Datei](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) veröffentlicht die Ports von API, Neo4j und Qdrant und setzt ein Standardpasswort für Neo4j.",
          "Hinweis zum Auth-Modul: Laut dem noch offenen [Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) lässt es ohne INTERNAL_SERVICE_SECRET jede Anfrage durch; die genannte Zeile stand noch im main-Branch.",
          "Cloud-Voreinstellung: Die [Beispiel-Umgebungsdatei](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) zeigt auf den DashScope-Dienst von Alibaba. Für lokale Modelle die API-Adressen ändern.",
          "Telemetrie: Das lokale Plugin sendet standardmäßig Nutzungszähler. [Laut Hersteller](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) ohne Gesprächstext; telemetry.enabled auf false schaltet sie ab."
        ],
        note: "Gelesen am 25. Dezember 2026. Der Code ändert sich oft, prüfen Sie die aktuellen Dateien."
      },
      overview: {
        id: "what-is",
        title: "Was ist MemOS?",
        content: [
          "**MemOS ist ein Gedächtnisdienst mit einer Schnittstelle zum Anlegen, Suchen, Bearbeiten und Löschen von Einträgen.** Laut README verarbeitet er Text, Bilder, Werkzeugprotokolle und Personas und führt getrennte Speicherwürfel pro Nutzer, Projekt oder Agent.",
          "Das lokale Plugin ist ein eigenes Paket: Es zeichnet Agentenschritte auf, leitet wiederverwendbare Strategien und Skills ab und zeigt sie in einer Ansicht im Browser."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download und Installation",
        content: [
          "**Das lokale Plugin braucht einen Installationsbefehl; der Server braucht Docker und einen Modelldienst.**"
        ],
        columns: [
          "Option",
          "Bezugsweg"
        ],
        rows: [
          {
            Option: "Plugin, Mac/Linux",
            Bezugsweg: "Installationsskript im [README](https://github.com/MemTensor/MemOS#readme)"
          },
          {
            Option: "Plugin, Windows",
            Bezugsweg: "PowerShell-Skript im README"
          },
          {
            Option: "Eigener Server",
            Bezugsweg: "`docker compose up` im Ordner docker"
          },
          {
            Option: "Cloud-Dienst",
            Bezugsweg: "Anmeldung über die [Website](https://memos.memtensor.com/en/)"
          },
          {
            Option: "Website",
            Bezugsweg: "[memos.memtensor.com](https://memos.memtensor.com/en/)"
          },
          {
            Option: "Quellcode",
            Bezugsweg: "[GitHub](https://github.com/MemTensor/MemOS)"
          }
        ],
        note: "Das Plugin braucht Node.js 22 oder neuer und ein installiertes OpenClaw, Hermes Agent oder DeepSeek Harness. Die ältere Adresse memos.openmem.net leitet auf die Website weiter."
      },
      setup: {
        id: "setup",
        title: "MemOS einrichten",
        content: [
          "**Der eigene Server startet mit Docker; das lokale Plugin wird mit einem Skript installiert.**"
        ],
        numberedItems: [
          "Repository klonen: `git clone https://github.com/MemTensor/MemOS.git`, dann `cd MemOS`.",
          "Einstellungsdatei mit `cp docker/.env.example .env` kopieren und API-Schlüssel sowie Modelladressen eintragen.",
          "Vor dem Start das Standardpasswort von Neo4j ändern und die veröffentlichten Ports absichern.",
          "`cd docker` und `docker compose up` ausführen; die API läuft unter `http://localhost:8000`.",
          "Für OpenClaw oder Hermes unter macOS oder Linux das lokale Plugin mit `curl -fsSL https://raw.githubusercontent.com/MemTensor/MemOS/main/apps/memos-local-plugin/install.sh | bash` installieren (Skript vorher lesen)."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Voraussetzungen",
        content: [
          "**Die Anforderungen hängen von der Variante ab.**"
        ],
        columns: [
          "Punkt",
          "Angaben der Quellen"
        ],
        rows: [
          {
            Punkt: "Lokales Plugin",
            "Angaben der Quellen": "Node.js 22+ und ein unterstützter Agent"
          },
          {
            Punkt: "Server",
            "Angaben der Quellen": "Docker, Neo4j, Qdrant"
          },
          {
            Punkt: "Modell für den Server",
            "Angaben der Quellen": "OpenAI-kompatibel oder gelisteter Anbieter"
          },
          {
            Punkt: "Embeddings",
            "Angaben der Quellen": "Plugin lokal; Server API oder Ollama"
          },
          {
            Punkt: "Cloud",
            "Angaben der Quellen": "API-Schlüssel aus dem Dashboard"
          }
        ],
        note: "Ein RAM- oder Grafikkarten-Minimum steht in den gelesenen Quellen nicht."
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Laut README bietet MemOS diese Funktionen.**"
        ],
        items: [
          "**Gedächtnis-API:** Einträge über eine Schnittstelle anlegen, abrufen, ändern und löschen.",
          "**Feedback:** Erinnerungen in natürlicher Sprache korrigieren oder ersetzen.",
          "**Würfel:** Gedächtnis zwischen Nutzern, Projekten und Agenten trennen oder teilen.",
          "**Suche im Plugin:** Volltext plus Vektorsuche mit Umgang mit Dubletten.",
          "**Ansicht:** eine lokale Webseite zum Plugin, standardmäßig auf 127.0.0.1."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Vorlieben merken.** Ein Gespräch unter einer `user_id` speichern und in einer späteren Sitzung durchsuchen.",
          "**Projekte trennen.** Je Nutzer, Projekt oder Agent einen eigenen Memory Cube anlegen.",
          "**Erinnerung korrigieren.** Einen Eintrag per Rückmeldung in normaler Sprache berichtigen.",
          "**API-Aufrufe ansehen.** Der [Schnellstart im README](https://github.com/MemTensor/MemOS#-quick-start) zeigt Python-Beispiele zum Anlegen, Speichern und Suchen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Beispielpasswort behalten.** Die Compose-Datei setzt ein Standardpasswort für Neo4j.",
          "**Lokale Modelle als Standard erwarten.** Die Beispieleinstellungen zeigen auf Alibabas DashScope-Dienst.",
          "**Plugin unter Node 20 starten.** Der aktuelle Plugin-Code verlangt Node.js 22 oder neuer.",
          "**Auth ohne Secret aktivieren.** Laut [Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) (offen) passieren alle Anfragen, wenn INTERNAL_SERVICE_SECRET fehlt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Wohin Ihre Daten gehen, hängt von der Variante ab.** Cloud-API und Cloud-Plugin speichern beim Dienst von MemTensor; eigener Server und lokales Plugin auf Ihrer Hardware.",
          "Jedes angebundene Modell erhält den Text, den es verarbeitet, auch beim Extrahieren von Erinnerungen. Die Preisseite nennt Cloud-Tarife, darunter einen kostenlosen. Auf der Website wurde keine Datenschutzerklärung gefunden; fragen Sie MemTensor, bevor Sie personenbezogene Daten an den Cloud-Dienst senden."
        ],
        callouts: []
      },
      limits: {
        id: "limits",
        title: "Für wen es nicht passt und offene Punkte",
        items: [
          "**Nicht geeignet** für alle, die eine fertige Endanwender-App suchen: MemOS ist Infrastruktur für Agenten und Entwickler.",
          "**Erreichbarkeit:** Die Standard-Server-Einrichtung nicht nutzen, wenn Sie den Zugriff nicht einschränken können.",
          "**Offene Fehler:** Der Issue-Tracker führt Meldungen zu Plugin und Suche; prüfen Sie die für Ihr Setup relevanten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Hindsight](/de/power-local-llm/hindsight-review)",
            Plattformen: "Mac, Win, Linux, server",
            "Preis / Lizenz": "Free / MIT",
            "Wichtigster Unterschied": "Gedächtnisdienst unter reiner MIT-Lizenz"
          },
          {
            App: "[Letta](/de/power-local-llm/letta-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Apache 2.0",
            "Wichtigster Unterschied": "Framework für Agenten mit dauerhaftem Zustand"
          },
          {
            App: "[Cognee](/de/power-local-llm/cognee-review)",
            Plattformen: "Self-hosted",
            "Preis / Lizenz": "Free / Apache-2.0",
            "Wichtigster Unterschied": "Gedächtnis mit Wissensgraph für Entwickler"
          },
          {
            App: "[Memmy Agent](/de/power-local-llm/memmy-agent-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Free / MIT",
            "Wichtigster Unterschied": "Desktop-Agent derselben Organisation"
          }
        ],
        note: "Entscheiden Sie nach Speicherort und Agent."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist MemOS kostenlos?",
            a: "Der Code steht unter Apache-2.0. Der Cloud-Dienst hat eigene Tarife, Modellanbieter können zusätzlich abrechnen."
          },
          {
            q: "Geht es mit Ollama?",
            a: "Für Embeddings ja: Die Servereinstellungen bieten Ollama, Modellaufrufe nutzen OpenAI-kompatible Adressen. Testen Sie ein vollständig lokales Setup auf eigener Hardware."
          },
          {
            q: "Ist MemOS die Notiz-App Memos?",
            a: "Nein. Dieses MemOS ist das Agenten-Gedächtnisprojekt von MemTensor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "MemOS passt zu Entwicklern, die ein selbst gehostetes, einsehbares Agentengedächtnis wollen, und zu Nutzern von OpenClaw, Hermes oder DeepSeek Harness, die ein lokales Plugin suchen. Vor dem Serverbetrieb den Zugriff einschränken, das Standardpasswort ändern und die Modelladressen prüfen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[MemOS website](https://memos.memtensor.com/en/) — Produktseiten und Cloud-Tarife.",
          "[MemOS repository and README](https://github.com/MemTensor/MemOS) — Funktionen, Varianten und Installationsbefehle.",
          "[Releases](https://github.com/MemTensor/MemOS/releases) — Versionen und Daten.",
          "[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) — Server-Routen und Middleware.",
          "[docker-compose.yml](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) — veröffentlichte Ports und Standardpasswort.",
          "[docker/.env.example](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) — voreingestellte Modelladressen.",
          "[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) — Meldung zum Auth-Modul.",
          "[Local plugin telemetry notes](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) — was das Plugin sendet."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Hindsight](/de/power-local-llm/hindsight-review) — ein weiterer Gedächtnisdienst zum Selbsthosten.",
          "[Letta](/de/power-local-llm/letta-review) — Agenten mit dauerhaftem Zustand.",
          "[Cognee](/de/power-local-llm/cognee-review) — Gedächtnis auf Basis eines Wissensgraphen.",
          "[Memmy Agent](/de/power-local-llm/memmy-agent-review) — ein Desktop-Agent mit gemeinsamem Gedächtnis.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "MemOS Avis : mémoire à long terme pour agents IA, chez vous",
    seoTitle: "MemOS Avis : mémoire auto-hébergée pour agents IA",
    intro: "MemOS est une couche de mémoire pour agents IA, publiée par MemTensor sous Apache-2.0, avec un [site](https://memos.memtensor.com/en/) et du code sur [GitHub](https://github.com/MemTensor/MemOS). Elle existe en service cloud, en serveur auto-hébergé et en plugin local pour des outils d’agents. Cet avis repose sur ces sources, lues le 25 décembre 2026.",
    metaDescription: "MemOS donne aux agents IA une mémoire à long terme : plugin local, serveur auto-hébergé ou cloud. Installation, prérequis et flux de données.",
    twitterDescription: "MemOS donne aux agents IA une mémoire à long terme. Son plugin local la garde dans un fichier SQLite sur votre ordinateur.",
    audience: "Développeurs et utilisateurs d’agents qui veulent une mémoire persistante sur leur matériel et doivent savoir ce qui est exposé et ce qui sort de la machine.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis MemOS",
    targetKeywords: [
      "avis MemOS",
      "memos memtensor",
      "memos auto-hébergé",
      "memos plugin local",
      "mémoire pour agents llm",
      "memos openclaw",
      "memos docker"
    ],
    current_models_mentioned: [
      "Qwen",
      "GPT",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Server",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**MemOS donne aux agents IA une mémoire à long terme, et son plugin local la conserve dans un fichier SQLite sur votre propre ordinateur.** Les autres éditions sont un serveur auto-hébergé sur votre matériel et un service cloud de MemTensor.",
    quickAnswerTop: {
      fr: {
        question: "MemOS peut-il tourner entièrement sur ma machine ?",
        answer: "Le plugin local conserve la mémoire dans un fichier SQLite et utilise par défaut un modèle d’embedding local ([plugin](https://github.com/MemTensor/MemOS/tree/main/apps/memos-local-plugin)). Le modèle de langage suit la configuration de votre agent : un modèle cloud reçoit donc toujours du texte.",
        bullets: [
          "Serveur 2.0.36 (9 novembre 2026) ; plugin local 2.0.22 (19 décembre 2026).",
          "L’auto-hébergement utilise Docker, Neo4j et Qdrant.",
          "Apache-2.0 ; les offres cloud sont à part."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer MemOS",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que MemOS ?",
        anchor: "what-is"
      },
      {
        label: "Obtenir l’application",
        anchor: "get-it"
      },
      {
        label: "Installer MemOS",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Ce que les sources confirment",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Pour qui ce n’est pas adapté, et points ouverts",
        anchor: "limits"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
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
        label: "Lectures connexes",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "MemOS est un système de mémoire qui permet aux agents IA d’enregistrer, de chercher et de corriger ce qu’ils ont appris."
          },
          {
            type: "plain-terms",
            text: "Votre assistant ne repart plus de zéro : MemOS lui transmet les notes utiles des sessions précédentes."
          }
        ],
        items: [
          "Description de l’éditeur : un système d’exploitation de mémoire pour LLM et agents IA.",
          "Trois voies : API cloud, serveur auto-hébergé ou plugin pour OpenClaw, Hermes Agent et DeepSeek Harness.",
          "Dernières versions : plugin local 2.0.22 (19 décembre 2026) et serveur 2.0.36 (9 novembre 2026) ; code mis à jour le 31 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé MemOS en conditions réelles. Cet avis s’appuie sur le README, le code et la documentation de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer MemOS",
        content: "**Choisissez l’édition, puis verrouillez ce qu’elle expose.**",
        items: [
          "Aucune connexion trouvée sur les routes auto-hébergées : [server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) sur la branche main ne montrait aucune authentification de l’API mémoire lors de la lecture par PromptQuorum. Ne l’exposez pas, ou placez un proxy protégé devant.",
          "Réglages à changer : le [fichier Compose](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) publie les ports de l’API, de Neo4j et de Qdrant et fixe un mot de passe Neo4j par défaut.",
          "Réserve sur le module d’authentification : l’[issue 2553](https://github.com/MemTensor/MemOS/issues/2553), toujours ouverte, indique que sans INTERNAL_SERVICE_SECRET toute requête passe ; la ligne visée était encore sur main.",
          "Valeur cloud par défaut : le [fichier d’environnement d’exemple](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) vise le service DashScope d’Alibaba. Changez les adresses pour des modèles locaux.",
          "Télémétrie : le plugin local envoie des compteurs d’usage par défaut. [Selon l’éditeur](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md), sans texte des conversations ; telemetry.enabled sur false l’arrête."
        ],
        note: "Lu le 25 décembre 2026. Le code change souvent, vérifiez les fichiers actuels."
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que MemOS ?",
        content: [
          "**MemOS est un service de mémoire avec une seule interface pour ajouter, chercher, modifier et supprimer des souvenirs.** Selon le README, il gère texte, images, traces d’outils et personas, avec des cubes de mémoire séparés par utilisateur, projet ou agent.",
          "Le plugin local est un paquet distinct : il enregistre les étapes de l’agent, en tire des stratégies et des compétences réutilisables et les montre dans une vue web."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir l’application",
        content: [
          "**Le plugin local s’installe en une commande ; le serveur demande Docker et un service de modèle.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Plugin, Mac/Linux",
            "Comment l’obtenir": "Script d’installation dans le [README](https://github.com/MemTensor/MemOS#readme)"
          },
          {
            Option: "Plugin, Windows",
            "Comment l’obtenir": "Script PowerShell du README"
          },
          {
            Option: "Serveur auto-hébergé",
            "Comment l’obtenir": "`docker compose up` dans le dossier docker"
          },
          {
            Option: "Service cloud",
            "Comment l’obtenir": "Inscription via le [site](https://memos.memtensor.com/en/)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[memos.memtensor.com](https://memos.memtensor.com/en/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/MemTensor/MemOS)"
          }
        ],
        note: "Le plugin demande Node.js 22 ou plus et un OpenClaw, Hermes Agent ou DeepSeek Harness installé. L’ancienne adresse memos.openmem.net redirige vers ce site."
      },
      setup: {
        id: "setup",
        title: "Installer MemOS",
        content: [
          "**Le serveur auto-hébergé démarre avec Docker ; le plugin local s’installe avec un script.**"
        ],
        numberedItems: [
          "Clonez le dépôt : `git clone https://github.com/MemTensor/MemOS.git`, puis `cd MemOS`.",
          "Copiez les réglages avec `cp docker/.env.example .env` et renseignez clés d’API et adresses de modèles.",
          "Changez le mot de passe Neo4j par défaut et restreignez les ports publiés avant de démarrer.",
          "Lancez `cd docker` puis `docker compose up` ; l’API répond sur `http://localhost:8000`.",
          "Pour OpenClaw ou Hermes sous macOS ou Linux, installez le plugin local avec `curl -fsSL https://raw.githubusercontent.com/MemTensor/MemOS/main/apps/memos-local-plugin/install.sh | bash` (lisez d’abord le script)."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Les prérequis dépendent de l’édition.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Plugin local",
            "Ce que disent les sources": "Node.js 22+ et un agent pris en charge"
          },
          {
            "Élément": "Serveur",
            "Ce que disent les sources": "Docker, Neo4j, Qdrant"
          },
          {
            "Élément": "Modèle du serveur",
            "Ce que disent les sources": "Adresse de type OpenAI ou fournisseur listé"
          },
          {
            "Élément": "Embeddings",
            "Ce que disent les sources": "Local (plugin) ; API ou Ollama (serveur)"
          },
          {
            "Élément": "Cloud",
            "Ce que disent les sources": "Clé API du tableau de bord"
          }
        ],
        note: "Aucun minimum de RAM ou de carte graphique dans les sources lues."
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Selon le README, MemOS propose les fonctions suivantes.**"
        ],
        items: [
          "**API mémoire :** ajouter, retrouver, modifier et supprimer via une seule interface.",
          "**Retour :** corriger ou remplacer des souvenirs en langage courant.",
          "**Cubes :** isoler ou partager la mémoire entre utilisateurs, projets et agents.",
          "**Recherche du plugin :** texte intégral et vecteurs, avec gestion des doublons.",
          "**Vue :** une page web locale du plugin, sur 127.0.0.1 par défaut."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Retenir des préférences.** Ajoutez une conversation sous un `user_id`, puis recherchez-la lors d’une session ultérieure.",
          "**Séparer les projets.** Créez un cube de mémoire par utilisateur, projet ou agent.",
          "**Corriger un souvenir.** Rectifiez une entrée par un retour en langage courant.",
          "**Voir les appels d’API.** Le [démarrage rapide du README](https://github.com/MemTensor/MemOS#-quick-start) donne des exemples Python pour créer, ajouter et chercher."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Garder le mot de passe d’exemple.** Le fichier Compose définit un mot de passe Neo4j par défaut.",
          "**Attendre des modèles locaux par défaut.** Les réglages d’exemple pointent vers le service DashScope d’Alibaba.",
          "**Lancer le plugin sous Node 20.** Le code actuel du plugin exige Node.js 22 ou plus récent.",
          "**Activer l’authentification sans secret.** Selon l’[issue 2553](https://github.com/MemTensor/MemOS/issues/2553) (ouverte), toute requête passe sans INTERNAL_SERVICE_SECRET."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La destination de vos données dépend de l’édition.** L’API et le plugin cloud stockent chez le service de MemTensor ; le serveur et le plugin locaux sur votre matériel.",
          "Tout modèle connecté reçoit le texte qu’il traite, y compris pour extraire les souvenirs. La page tarifaire liste des offres cloud, dont une gratuite. Aucune politique de confidentialité n’a été trouvée sur le site : demandez-la à MemTensor avant d’envoyer des données personnelles au service cloud."
        ],
        callouts: []
      },
      limits: {
        id: "limits",
        title: "Pour qui ce n’est pas adapté, et points ouverts",
        items: [
          "**Pas pour** qui veut une application grand public : MemOS est une infrastructure pour agents et développeurs.",
          "**Exposition réseau :** évitez la configuration serveur par défaut si vous ne pouvez pas restreindre l’accès.",
          "**Bugs ouverts :** le suivi liste des signalements sur le plugin et la recherche ; vérifiez ceux qui vous concernent."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Hindsight](/fr/power-local-llm/hindsight-review)",
            Plateformes: "Mac, Win, Linux, server",
            "Prix / licence": "Free / MIT",
            "Différence principale": "Service de mémoire sous licence MIT simple"
          },
          {
            Application: "[Letta](/fr/power-local-llm/letta-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / Apache 2.0",
            "Différence principale": "Framework pour agents à état persistant"
          },
          {
            Application: "[Cognee](/fr/power-local-llm/cognee-review)",
            Plateformes: "Self-hosted",
            "Prix / licence": "Free / Apache-2.0",
            "Différence principale": "Mémoire et graphe de connaissances pour développeurs"
          },
          {
            Application: "[Memmy Agent](/fr/power-local-llm/memmy-agent-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Free / MIT",
            "Différence principale": "Agent de bureau de la même organisation"
          }
        ],
        note: "Choisissez selon l’emplacement de la mémoire et l’agent utilisé."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "MemOS est-il gratuit ?",
            a: "Le code est sous Apache-2.0. Le service cloud a ses offres et les fournisseurs de modèles peuvent facturer à part."
          },
          {
            q: "Fonctionne-t-il avec Ollama ?",
            a: "Oui pour les embeddings : le serveur propose Ollama, et les appels de modèle utilisent des adresses de type OpenAI. Testez une installation entièrement locale sur votre matériel."
          },
          {
            q: "Est-ce l’application de notes Memos ?",
            a: "Non. Ce MemOS est le projet de mémoire d’agents de MemTensor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "MemOS convient aux développeurs qui veulent une mémoire d’agent hébergée et inspectable, et aux utilisateurs d’OpenClaw, Hermes ou DeepSeek Harness qui cherchent un plugin local. Avant de lancer le serveur, limitez l’accès, changez le mot de passe par défaut et vérifiez les adresses des modèles."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[MemOS website](https://memos.memtensor.com/en/) — pages produit et offres cloud.",
          "[MemOS repository and README](https://github.com/MemTensor/MemOS) — fonctions, éditions et commandes d’installation.",
          "[Releases](https://github.com/MemTensor/MemOS/releases) — versions et dates.",
          "[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) — routes et middleware du serveur.",
          "[docker-compose.yml](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) — ports publiés et mot de passe par défaut.",
          "[docker/.env.example](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) — adresses de modèle par défaut.",
          "[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) — signalement sur le module d’authentification.",
          "[Local plugin telemetry notes](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) — ce que le plugin envoie."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures connexes",
        items: [
          "[Hindsight](/fr/power-local-llm/hindsight-review) — un autre service de mémoire à héberger.",
          "[Letta](/fr/power-local-llm/letta-review) — des agents à état persistant.",
          "[Cognee](/fr/power-local-llm/cognee-review) — une mémoire fondée sur un graphe.",
          "[Memmy Agent](/fr/power-local-llm/memmy-agent-review) — un agent de bureau à mémoire partagée.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "MemOS Reseña: memoria a largo plazo para agentes de IA propia",
    seoTitle: "MemOS Reseña: memoria autoalojada para agentes de IA",
    intro: "MemOS es una capa de memoria para agentes de IA de MemTensor, bajo Apache-2.0, con [sitio web](https://memos.memtensor.com/en/) y código en [GitHub](https://github.com/MemTensor/MemOS). Existe como servicio en la nube, servidor autoalojado y plugin local para herramientas de agentes. Esta reseña se basa en esas fuentes, leídas el 25 de diciembre de 2026.",
    metaDescription: "MemOS da a los agentes de IA memoria a largo plazo: plugin local, servidor propio o nube. Instalación, requisitos y flujo de datos.",
    twitterDescription: "MemOS da memoria a largo plazo a los agentes de IA. Su plugin local la guarda en un archivo SQLite en tu ordenador.",
    audience: "Desarrolladores y usuarios de agentes que quieren memoria persistente en su hardware y necesitan saber qué queda expuesto y qué sale del equipo.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña MemOS",
    targetKeywords: [
      "reseña MemOS",
      "memos memtensor",
      "memos autoalojado",
      "memos plugin local",
      "memoria para agentes llm",
      "memos openclaw",
      "memos docker"
    ],
    current_models_mentioned: [
      "Qwen",
      "GPT",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Server",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**MemOS da a los agentes de IA memoria a largo plazo, y su plugin local la guarda en un archivo SQLite en tu propio ordenador.** Las otras ediciones son un servidor autoalojado en tu hardware y un servicio en la nube de MemTensor.",
    quickAnswerTop: {
      es: {
        question: "¿Puede MemOS funcionar por completo en mi equipo?",
        answer: "El plugin local guarda la memoria en un archivo SQLite y usa por defecto un modelo de embeddings local ([plugin](https://github.com/MemTensor/MemOS/tree/main/apps/memos-local-plugin)). El modelo de lenguaje depende de la configuración de tu agente, así que un modelo en la nube sigue recibiendo texto.",
        bullets: [
          "Servidor 2.0.36 (9 de noviembre de 2026); plugin local 2.0.22 (19 de diciembre de 2026).",
          "El autoalojamiento usa Docker con Neo4j y Qdrant.",
          "Apache-2.0; los planes en la nube van aparte."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar MemOS",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es MemOS?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar MemOS",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Lo que confirman las fuentes",
        anchor: "key-features"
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Quién no debería usarlo y puntos abiertos",
        anchor: "limits"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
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
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "MemOS es un sistema de memoria con el que los agentes de IA guardan, buscan y corrigen lo aprendido antes."
          },
          {
            type: "plain-terms",
            text: "Tu asistente deja de empezar de cero porque MemOS le pasa las notas útiles de sesiones anteriores."
          }
        ],
        items: [
          "Descripción del fabricante: un sistema operativo de memoria para LLM y agentes de IA.",
          "Tres vías: API en la nube, servidor propio o plugin para OpenClaw, Hermes Agent y DeepSeek Harness.",
          "Últimas versiones: plugin local 2.0.22 (19 de diciembre de 2026) y servidor 2.0.36 (9 de noviembre de 2026); código actualizado el 31 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado MemOS en la práctica. Esta reseña se basa en el README, el código y la documentación del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar MemOS",
        content: "**Elige primero la edición y después protege lo que expone.**",
        items: [
          "No se halló inicio de sesión en las rutas autoalojadas: [server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) en la rama main no mostraba autenticación en la API de memoria cuando PromptQuorum lo leyó. No la expongas o pon delante un proxy protegido.",
          "Cambia los valores por defecto: el [archivo Compose](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) publica los puertos de la API, Neo4j y Qdrant y fija una contraseña de Neo4j.",
          "Nota sobre el módulo de autenticación: la [incidencia 2553](https://github.com/MemTensor/MemOS/issues/2553), aún abierta, dice que sin INTERNAL_SERVICE_SECRET pasa cualquier petición; la línea señalada seguía en main.",
          "Nube por defecto: el [archivo de entorno de ejemplo](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) apunta al servicio DashScope de Alibaba. Cambia las direcciones para usar modelos locales.",
          "Telemetría: el plugin local envía contadores de uso por defecto. [Según el fabricante](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md), sin texto de las conversaciones; con telemetry.enabled en false se detiene."
        ],
        note: "Leído el 25 de diciembre de 2026. El código cambia a menudo; revisa los archivos actuales."
      },
      overview: {
        id: "what-is",
        title: "¿Qué es MemOS?",
        content: [
          "**MemOS es un servicio de memoria con una sola interfaz para añadir, buscar, editar y borrar recuerdos.** Según el README, admite texto, imágenes, trazas de herramientas y perfiles, con cubos de memoria separados por usuario, proyecto o agente.",
          "El plugin local es un paquete aparte: registra los pasos del agente, deriva estrategias y skills reutilizables y las muestra en un visor web."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**El plugin local se instala con un comando; el servidor necesita Docker y un servicio de modelos.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Plugin, Mac/Linux",
            "Cómo conseguirlo": "Script de instalación del [README](https://github.com/MemTensor/MemOS#readme)"
          },
          {
            "Opción": "Plugin, Windows",
            "Cómo conseguirlo": "Script de PowerShell del README"
          },
          {
            "Opción": "Servidor propio",
            "Cómo conseguirlo": "`docker compose up` en la carpeta docker"
          },
          {
            "Opción": "Servicio en la nube",
            "Cómo conseguirlo": "Registro desde el [sitio web](https://memos.memtensor.com/en/)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[memos.memtensor.com](https://memos.memtensor.com/en/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/MemTensor/MemOS)"
          }
        ],
        note: "El plugin requiere Node.js 22 o superior y OpenClaw, Hermes Agent o DeepSeek Harness instalado. La dirección antigua memos.openmem.net redirige al sitio."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar MemOS",
        content: [
          "**El servidor propio arranca con Docker; el plugin local se instala con un script.**"
        ],
        numberedItems: [
          "Clona el repositorio: `git clone https://github.com/MemTensor/MemOS.git` y después `cd MemOS`.",
          "Copia los ajustes con `cp docker/.env.example .env` y añade tus claves de API y direcciones de modelos.",
          "Cambia la contraseña predeterminada de Neo4j y restringe los puertos publicados antes de arrancar.",
          "Ejecuta `cd docker` y `docker compose up`; la API queda en `http://localhost:8000`.",
          "Para OpenClaw o Hermes en macOS o Linux, instala el plugin local con `curl -fsSL https://raw.githubusercontent.com/MemTensor/MemOS/main/apps/memos-local-plugin/install.sh | bash` (lee antes el script)."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Los requisitos cambian según la edición.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Plugin local",
            "Lo que dicen las fuentes": "Node.js 22+ y un agente compatible"
          },
          {
            Elemento: "Servidor",
            "Lo que dicen las fuentes": "Docker, Neo4j, Qdrant"
          },
          {
            Elemento: "Modelo del servidor",
            "Lo que dicen las fuentes": "Dirección tipo OpenAI o proveedor listado"
          },
          {
            Elemento: "Embeddings",
            "Lo que dicen las fuentes": "Local (plugin); API u Ollama (servidor)"
          },
          {
            Elemento: "Nube",
            "Lo que dicen las fuentes": "Clave API del panel"
          }
        ],
        note: "Las fuentes leídas no publican mínimo de RAM ni de tarjeta gráfica."
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Según el README, MemOS ofrece estas funciones.**"
        ],
        items: [
          "**API de memoria:** añadir, recuperar, editar y borrar desde una interfaz.",
          "**Correcciones:** enmendar o sustituir recuerdos en lenguaje natural.",
          "**Cubos:** separar o compartir memoria entre usuarios, proyectos y agentes.",
          "**Búsqueda del plugin:** texto completo y vectores, con gestión de duplicados.",
          "**Visor:** una página web local del plugin, en 127.0.0.1 por defecto."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Recordar preferencias.** Añade una conversación con un `user_id` y búscala en una sesión posterior.",
          "**Separar proyectos.** Crea un cubo de memoria por usuario, proyecto o agente.",
          "**Corregir un recuerdo.** Rectifica una entrada con una indicación en lenguaje corriente.",
          "**Ver las llamadas a la API.** El [inicio rápido del README](https://github.com/MemTensor/MemOS#-quick-start) tiene ejemplos en Python para crear, añadir y buscar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Dejar la contraseña de ejemplo.** El archivo Compose fija una contraseña Neo4j predeterminada.",
          "**Esperar modelos locales por defecto.** Los ajustes de ejemplo apuntan al servicio DashScope de Alibaba.",
          "**Ejecutar el plugin con Node 20.** El código actual del plugin exige Node.js 22 o posterior.",
          "**Activar la autenticación sin secreto.** Según el [issue 2553](https://github.com/MemTensor/MemOS/issues/2553) (abierto), toda petición pasa si falta INTERNAL_SERVICE_SECRET."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El destino de tus datos depende de la edición.** La API y el plugin en la nube guardan en el servicio de MemTensor; el servidor propio y el plugin local, en tu hardware.",
          "Todo modelo conectado recibe el texto que procesa, también al extraer recuerdos. La página de precios lista planes en la nube, incluido uno gratuito. No se encontró política de privacidad en el sitio: pídela a MemTensor antes de enviar datos personales al servicio en la nube."
        ],
        callouts: []
      },
      limits: {
        id: "limits",
        title: "Quién no debería usarlo y puntos abiertos",
        items: [
          "**No es para** quien busca una app lista para el usuario final: MemOS es infraestructura para agentes y desarrolladores.",
          "**Exposición a la red:** evita la configuración de servidor por defecto si no puedes restringir el acceso.",
          "**Errores abiertos:** el gestor de incidencias recoge avisos sobre el plugin y la búsqueda; revisa los que te afecten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            "Aplicación": "[Hindsight](/es/power-local-llm/hindsight-review)",
            Plataformas: "Mac, Win, Linux, server",
            "Precio / licencia": "Free / MIT",
            "Diferencia clave": "Servicio de memoria con licencia MIT"
          },
          {
            "Aplicación": "[Letta](/es/power-local-llm/letta-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / Apache 2.0",
            "Diferencia clave": "Framework para agentes con estado persistente"
          },
          {
            "Aplicación": "[Cognee](/es/power-local-llm/cognee-review)",
            Plataformas: "Self-hosted",
            "Precio / licencia": "Free / Apache-2.0",
            "Diferencia clave": "Memoria con grafo de conocimiento para desarrolladores"
          },
          {
            "Aplicación": "[Memmy Agent](/es/power-local-llm/memmy-agent-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Free / MIT",
            "Diferencia clave": "Agente de escritorio de la misma organización"
          }
        ],
        note: "Elige según dónde quieras la memoria y qué agente uses."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis MemOS?",
            a: "El código es Apache-2.0. El servicio en la nube tiene sus planes y los proveedores de modelos pueden cobrar aparte."
          },
          {
            q: "¿Sirve con Ollama?",
            a: "Sí para embeddings: el servidor ofrece Ollama y las llamadas a modelos usan direcciones tipo OpenAI. Prueba una instalación totalmente local en tu hardware."
          },
          {
            q: "¿Es la app de notas Memos?",
            a: "No. Este MemOS es el proyecto de memoria para agentes de MemTensor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "MemOS encaja en desarrolladores que quieren una memoria de agentes alojable e inspeccionable y en usuarios de OpenClaw, Hermes o DeepSeek Harness que buscan un plugin local. Antes de arrancar el servidor, restringe el acceso, cambia la contraseña por defecto y revisa las direcciones de los modelos."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[MemOS website](https://memos.memtensor.com/en/) — páginas del producto y planes en la nube.",
          "[MemOS repository and README](https://github.com/MemTensor/MemOS) — funciones, ediciones y comandos de instalación.",
          "[Releases](https://github.com/MemTensor/MemOS/releases) — versiones y fechas.",
          "[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) — rutas y middleware del servidor.",
          "[docker-compose.yml](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) — puertos publicados y contraseña por defecto.",
          "[docker/.env.example](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) — direcciones de modelo predeterminadas.",
          "[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) — aviso sobre el módulo de autenticación.",
          "[Local plugin telemetry notes](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) — qué envía el plugin."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Hindsight](/es/power-local-llm/hindsight-review) — otro servicio de memoria que puedes alojar.",
          "[Letta](/es/power-local-llm/letta-review) — agentes con estado persistente.",
          "[Cognee](/es/power-local-llm/cognee-review) — memoria sobre un grafo de conocimiento.",
          "[Memmy Agent](/es/power-local-llm/memmy-agent-review) — un agente de escritorio con memoria compartida.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "MemOS Análise: memória de longo prazo para agentes de IA própria",
    seoTitle: "MemOS Análise: memória auto-hospedada para agentes de IA",
    intro: "O MemOS é uma camada de memória para agentes de IA da MemTensor, sob Apache-2.0, com [site](https://memos.memtensor.com/en/) e código no [GitHub](https://github.com/MemTensor/MemOS). Existe como serviço na nuvem, servidor auto-hospedado e plugin local para ferramentas de agentes. Esta análise se baseia nessas fontes, lidas em 25 de dezembro de 2026.",
    metaDescription: "O MemOS dá aos agentes de IA memória de longo prazo: plugin local, servidor próprio ou nuvem. Instalação, requisitos e fluxo de dados.",
    twitterDescription: "O MemOS dá memória de longo prazo a agentes de IA. O plugin local a guarda em um arquivo SQLite no seu computador.",
    audience: "Desenvolvedores e usuários de agentes que querem memória persistente no próprio hardware e precisam saber o que fica exposto e o que sai da máquina.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise MemOS",
    targetKeywords: [
      "análise MemOS",
      "memos memtensor",
      "memos auto-hospedado",
      "memos plugin local",
      "memória para agentes llm",
      "memos openclaw",
      "memos docker"
    ],
    current_models_mentioned: [
      "Qwen",
      "GPT",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Server",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**O MemOS dá aos agentes de IA uma memória de longo prazo, e o plugin local a guarda em um arquivo SQLite no seu próprio computador.** As outras edições são um servidor auto-hospedado no seu hardware e um serviço na nuvem da MemTensor.",
    quickAnswerTop: {
      pt: {
        question: "O MemOS roda inteiramente na minha máquina?",
        answer: "O plugin local guarda a memória em um arquivo SQLite e usa por padrão um modelo de embeddings local ([plugin](https://github.com/MemTensor/MemOS/tree/main/apps/memos-local-plugin)). O modelo de linguagem segue a configuração do seu agente, então um modelo na nuvem continua recebendo texto.",
        bullets: [
          "Servidor 2.0.36 (9 de novembro de 2026); plugin local 2.0.22 (19 de dezembro de 2026).",
          "A auto-hospedagem usa Docker com Neo4j e Qdrant.",
          "Apache-2.0; os planos na nuvem são à parte."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o MemOS",
        anchor: "before-you-install"
      },
      {
        label: "O que é o MemOS?",
        anchor: "what-is"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o MemOS",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "O que as fontes confirmam",
        anchor: "key-features"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Quem deve evitar e pontos em aberto",
        anchor: "limits"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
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
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O MemOS é um sistema de memória para agentes de IA salvarem, buscarem e corrigirem o que aprenderam antes."
          },
          {
            type: "plain-terms",
            text: "Seu assistente deixa de começar do zero porque o MemOS entrega as notas úteis das sessões anteriores."
          }
        ],
        items: [
          "Descrição do fabricante: um sistema operacional de memória para LLMs e agentes de IA.",
          "Três caminhos: API na nuvem, servidor próprio ou plugin para OpenClaw, Hermes Agent e DeepSeek Harness.",
          "Versões mais recentes: plugin local 2.0.22 (19 de dezembro de 2026) e servidor 2.0.36 (9 de novembro de 2026); código atualizado em 31 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o MemOS na prática. Esta análise se baseia no README, no código e na documentação do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o MemOS",
        content: "**Escolha a edição e depois proteja o que ela expõe.**",
        items: [
          "Nenhum login encontrado nas rotas auto-hospedadas: [server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) na branch main não mostrava autenticação na API de memória quando o PromptQuorum o leu. Não a exponha ou coloque um proxy protegido na frente.",
          "Troque os padrões: o [arquivo Compose](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) publica as portas da API, do Neo4j e do Qdrant e define uma senha padrão do Neo4j.",
          "Ressalva no módulo de autenticação: a [issue 2553](https://github.com/MemTensor/MemOS/issues/2553), ainda aberta, diz que sem INTERNAL_SERVICE_SECRET qualquer requisição passa; a linha citada continuava no main.",
          "Nuvem por padrão: o [arquivo de ambiente de exemplo](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) aponta para o serviço DashScope da Alibaba. Troque os endereços para usar modelos locais.",
          "Telemetria: o plugin local envia contagens de uso por padrão. [Segundo o fabricante](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md), sem texto das conversas; telemetry.enabled em false desliga."
        ],
        note: "Lido em 25 de dezembro de 2026. O código muda com frequência; confira os arquivos atuais."
      },
      overview: {
        id: "what-is",
        title: "O que é o MemOS?",
        content: [
          "**O MemOS é um serviço de memória com uma única interface para adicionar, buscar, editar e apagar registros.** Segundo o README, aceita texto, imagens, rastros de ferramentas e personas, com cubos de memória separados por usuário, projeto ou agente.",
          "O plugin local é um pacote à parte: registra os passos do agente, extrai estratégias e skills reutilizáveis e as mostra em um visualizador no navegador."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O plugin local se instala com um comando; o servidor precisa de Docker e de um serviço de modelos.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Plugin, Mac/Linux",
            "Como obter": "Script de instalação do [README](https://github.com/MemTensor/MemOS#readme)"
          },
          {
            "Opção": "Plugin, Windows",
            "Como obter": "Script PowerShell do README"
          },
          {
            "Opção": "Servidor próprio",
            "Como obter": "`docker compose up` na pasta docker"
          },
          {
            "Opção": "Serviço na nuvem",
            "Como obter": "Cadastro pelo [site](https://memos.memtensor.com/en/)"
          },
          {
            "Opção": "Site",
            "Como obter": "[memos.memtensor.com](https://memos.memtensor.com/en/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/MemTensor/MemOS)"
          }
        ],
        note: "O plugin exige Node.js 22 ou mais recente e OpenClaw, Hermes Agent ou DeepSeek Harness instalado. O endereço antigo memos.openmem.net redireciona para o site."
      },
      setup: {
        id: "setup",
        title: "Como instalar o MemOS",
        content: [
          "**O servidor próprio sobe com Docker; o plugin local é instalado com um script.**"
        ],
        numberedItems: [
          "Clone o repositório: `git clone https://github.com/MemTensor/MemOS.git` e depois `cd MemOS`.",
          "Copie as configurações com `cp docker/.env.example .env` e preencha chaves de API e endereços dos modelos.",
          "Troque a senha padrão do Neo4j e restrinja as portas publicadas antes de iniciar.",
          "Execute `cd docker` e `docker compose up`; a API fica em `http://localhost:8000`.",
          "Para OpenClaw ou Hermes no macOS ou Linux, instale o plugin local com `curl -fsSL https://raw.githubusercontent.com/MemTensor/MemOS/main/apps/memos-local-plugin/install.sh | bash` (leia o script antes)."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Os requisitos mudam conforme a edição.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Plugin local",
            "O que dizem as fontes": "Node.js 22+ e um agente compatível"
          },
          {
            Item: "Servidor",
            "O que dizem as fontes": "Docker, Neo4j, Qdrant"
          },
          {
            Item: "Modelo do servidor",
            "O que dizem as fontes": "Endereço estilo OpenAI ou provedor listado"
          },
          {
            Item: "Embeddings",
            "O que dizem as fontes": "Local (plugin); API ou Ollama (servidor)"
          },
          {
            Item: "Nuvem",
            "O que dizem as fontes": "Chave de API do painel"
          }
        ],
        note: "As fontes lidas não publicam mínimo de RAM nem de placa de vídeo."
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Segundo o README, o MemOS oferece estes recursos.**"
        ],
        items: [
          "**API de memória:** adicionar, buscar, editar e apagar por uma interface.",
          "**Correções:** ajustar ou substituir lembranças em linguagem natural.",
          "**Cubos:** separar ou compartilhar memória entre usuários, projetos e agentes.",
          "**Busca do plugin:** texto completo e vetores, com tratamento de duplicatas.",
          "**Visualizador:** uma página web local do plugin, em 127.0.0.1 por padrão."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Lembrar preferências.** Adicione uma conversa com um `user_id` e pesquise em uma sessão posterior.",
          "**Separar projetos.** Crie um cubo de memória por usuário, projeto ou agente.",
          "**Corrigir uma lembrança.** Ajuste um registro com um retorno em linguagem comum.",
          "**Ver as chamadas da API.** O [início rápido do README](https://github.com/MemTensor/MemOS#-quick-start) traz exemplos em Python para criar, adicionar e buscar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Manter a senha de exemplo.** O arquivo Compose define uma senha padrão do Neo4j.",
          "**Esperar modelos locais por padrão.** As configurações de exemplo apontam para o serviço DashScope da Alibaba.",
          "**Rodar o plugin no Node 20.** O código atual do plugin exige Node.js 22 ou superior.",
          "**Ativar a autenticação sem segredo.** Segundo a [issue 2553](https://github.com/MemTensor/MemOS/issues/2553) (aberta), todo pedido passa sem INTERNAL_SERVICE_SECRET."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O destino dos seus dados depende da edição.** A API e o plugin em nuvem guardam no serviço da MemTensor; o servidor próprio e o plugin local, no seu hardware.",
          "Todo modelo conectado recebe o texto que processa, inclusive ao extrair lembranças. A página de preços lista planos na nuvem, incluindo um gratuito. Não foi encontrada política de privacidade no site: peça-a à MemTensor antes de enviar dados pessoais ao serviço na nuvem."
        ],
        callouts: []
      },
      limits: {
        id: "limits",
        title: "Quem deve evitar e pontos em aberto",
        items: [
          "**Não é para** quem quer um app pronto para o usuário final: o MemOS é infraestrutura para agentes e desenvolvedores.",
          "**Exposição na rede:** evite a configuração padrão do servidor se não puder restringir o acesso.",
          "**Falhas abertas:** o rastreador lista relatos sobre o plugin e a busca; confira os que afetam você."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[Hindsight](/pt/power-local-llm/hindsight-review)",
            Plataformas: "Mac, Win, Linux, server",
            "Preço / licença": "Free / MIT",
            "Principal diferença": "Serviço de memória sob licença MIT"
          },
          {
            Aplicativo: "[Letta](/pt/power-local-llm/letta-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / Apache 2.0",
            "Principal diferença": "Framework para agentes com estado persistente"
          },
          {
            Aplicativo: "[Cognee](/pt/power-local-llm/cognee-review)",
            Plataformas: "Self-hosted",
            "Preço / licença": "Free / Apache-2.0",
            "Principal diferença": "Memória com grafo de conhecimento para devs"
          },
          {
            Aplicativo: "[Memmy Agent](/pt/power-local-llm/memmy-agent-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Free / MIT",
            "Principal diferença": "Agente de desktop da mesma organização"
          }
        ],
        note: "Escolha pelo local da memória e pelo agente que usa."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O MemOS é gratuito?",
            a: "O código é Apache-2.0. O serviço na nuvem tem planos próprios e os provedores de modelos podem cobrar à parte."
          },
          {
            q: "Funciona com Ollama?",
            a: "Sim para embeddings: o servidor oferece Ollama e as chamadas de modelo usam endereços estilo OpenAI. Teste uma instalação totalmente local no seu hardware."
          },
          {
            q: "É o app de notas Memos?",
            a: "Não. Este MemOS é o projeto de memória para agentes da MemTensor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O MemOS serve a desenvolvedores que querem uma memória de agentes hospedável e inspecionável e a quem usa OpenClaw, Hermes ou DeepSeek Harness e busca um plugin local. Antes de subir o servidor, restrinja o acesso, troque a senha padrão e confira os endereços dos modelos."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[MemOS website](https://memos.memtensor.com/en/) — páginas do produto e planos na nuvem.",
          "[MemOS repository and README](https://github.com/MemTensor/MemOS) — funções, edições e comandos de instalação.",
          "[Releases](https://github.com/MemTensor/MemOS/releases) — versões e datas.",
          "[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) — rotas e middleware do servidor.",
          "[docker-compose.yml](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) — portas publicadas e senha padrão.",
          "[docker/.env.example](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) — endereços de modelo predefinidos.",
          "[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) — relato sobre o módulo de autenticação.",
          "[Local plugin telemetry notes](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) — o que o plugin envia."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Hindsight](/pt/power-local-llm/hindsight-review) — outro serviço de memória para hospedar.",
          "[Letta](/pt/power-local-llm/letta-review) — agentes com estado persistente.",
          "[Cognee](/pt/power-local-llm/cognee-review) — memória sobre grafo de conhecimento.",
          "[Memmy Agent](/pt/power-local-llm/memmy-agent-review) — um agente de desktop com memória compartilhada.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "MemOSレビュー：AIエージェントの長期記憶を手元で運用",
    seoTitle: "MemOSレビュー：自前運用できるAIエージェント向け記憶",
    intro: "MemOSは、MemTensorがApache-2.0で公開するAIエージェント向けの記憶レイヤーです。[公式サイト](https://memos.memtensor.com/en/)と[GitHub](https://github.com/MemTensor/MemOS)のコードがあり、クラウドサービス、自前サーバー、エージェントツール用のローカルプラグインの3形態があります。本レビューは2026年12月25日に確認したこれらの情報に基づきます。",
    metaDescription: "MemOSはAIエージェントに長期記憶を与えます。ローカルプラグイン、自前サーバー、クラウドの3形態。導入手順、要件、データの流れを整理。",
    twitterDescription: "MemOSはAIエージェントに長期記憶を与えます。ローカルプラグインは記憶を自分のコンピューターのSQLiteファイルに保存します。",
    audience: "自分のハードウェアに永続的な記憶を持たせたい開発者やエージェント利用者で、何が公開され何が外に出るかを知る必要がある人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "MemOS レビュー",
    targetKeywords: [
      "MemOS レビュー",
      "memos memtensor",
      "memos セルフホスト",
      "memos ローカルプラグイン",
      "LLMエージェント 記憶",
      "memos openclaw",
      "memos docker"
    ],
    current_models_mentioned: [
      "Qwen",
      "GPT",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Server",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**MemOSはAIエージェントに長期記憶を与え、ローカルプラグインはその記憶を自分のコンピューターのSQLiteファイルに保存します。** ほかに、自分の機器で動かすサーバーと、MemTensorのクラウドサービスがあります。",
    quickAnswerTop: {
      ja: {
        question: "MemOSは自分のマシンだけで動きますか？",
        answer: "ローカルプラグインは記憶をSQLiteファイルに保存し、埋め込みモデルは既定でローカルです（[プラグイン](https://github.com/MemTensor/MemOS/tree/main/apps/memos-local-plugin)）。言語モデルはエージェント側の設定に従うため、クラウドモデルを使えばテキストは送られます。",
        bullets: [
          "サーバーは2.0.36（2026年11月9日）、ローカルプラグインは2.0.22（2026年12月19日）。",
          "自前運用はDockerとNeo4j、Qdrantを使います。",
          "Apache-2.0。クラウドの料金プランは別です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "MemOSをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "MemOSとは？",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "MemOSの導入手順",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "情報源で確認できること",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向かない人と未確認の点",
        anchor: "limits"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "MemOSは、AIエージェントが過去の会話で得た知識を保存、検索、修正できる記憶システムです。"
          },
          {
            type: "plain-terms",
            text: "過去のセッションの関連メモをMemOSが渡すので、アシスタントが毎回ゼロから始めずに済みます。"
          }
        ],
        items: [
          "開発元の説明：LLMとAIエージェント向けのメモリOS。",
          "利用方法は3つ：クラウドAPI、自前サーバー、OpenClaw・Hermes Agent・DeepSeek Harness用プラグイン。",
          "最新版：ローカルプラグイン2.0.22（2026年12月19日）、サーバー2.0.36（2026年11月9日）。コードの最終更新は2026年12月31日です。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはMemOSを実機で試していません。本レビューは開発元のREADME、コード、ドキュメントに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "MemOSをインストールする前に",
        content: "**まず形態を選び、次に公開される部分を閉じてください。**",
        items: [
          "自前サーバーの経路に認証が見つかりません：mainブランチの[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py)には、PromptQuorumが確認した時点で記憶APIの認証が見当たりませんでした。外部に公開せず、保護付きのプロキシを置いてください。",
          "既定値を変更：[Composeファイル](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml)はAPI、Neo4j、Qdrantのポートを公開し、Neo4jの既定パスワードを設定します。",
          "認証モジュールの注意：未解決の[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553)は、INTERNAL_SERVICE_SECRETがないと全リクエストが通ると指摘しています。該当行はmainに残っていました。",
          "クラウドが既定：[サンプル環境ファイル](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example)はAlibabaのDashScopeを指しています。ローカルモデルを使うにはAPIアドレスを変更してください。",
          "テレメトリ：ローカルプラグインは利用回数を既定で送信します。[開発元によれば](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md)会話文は含まれず、telemetry.enabledをfalseにすると停止します。"
        ],
        note: "2026年12月25日に確認しました。コードはよく変わるので、最新のファイルを確認してください。"
      },
      overview: {
        id: "what-is",
        title: "MemOSとは？",
        content: [
          "**MemOSは、記憶の追加、検索、編集、削除を一つのインターフェースで行う記憶サービスです。** READMEによると、テキスト、画像、ツール実行の記録、ペルソナを扱い、ユーザー、プロジェクト、エージェントごとに記憶キューブを分けられます。",
          "ローカルプラグインは別のパッケージで、エージェントの手順を記録し、再利用できる戦略やスキルを抽出して、ブラウザの画面に表示します。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**ローカルプラグインはコマンド一つで導入でき、サーバーはDockerとモデルサービスが必要です。**"
        ],
        columns: [
          "項目",
          "入手先・手順"
        ],
        rows: [
          {
            "項目": "プラグイン Mac/Linux",
            "入手先・手順": "[README](https://github.com/MemTensor/MemOS#readme)のインストールスクリプト"
          },
          {
            "項目": "プラグイン Windows",
            "入手先・手順": "READMEのPowerShellスクリプト"
          },
          {
            "項目": "自前サーバー",
            "入手先・手順": "dockerフォルダで`docker compose up`"
          },
          {
            "項目": "クラウド",
            "入手先・手順": "[公式サイト](https://memos.memtensor.com/en/)から登録"
          },
          {
            "項目": "公式サイト",
            "入手先・手順": "[memos.memtensor.com](https://memos.memtensor.com/en/)"
          },
          {
            "項目": "ソースコード",
            "入手先・手順": "[GitHub](https://github.com/MemTensor/MemOS)"
          }
        ],
        note: "プラグインにはNode.js 22以上と、OpenClaw、Hermes Agent、DeepSeek Harnessのいずれかが必要です。旧アドレスmemos.openmem.netは上記サイトに転送されます。"
      },
      setup: {
        id: "setup",
        title: "MemOSの導入手順",
        content: [
          "**自前サーバーはDockerで起動し、ローカルプラグインはスクリプトで導入します。**"
        ],
        numberedItems: [
          "`git clone https://github.com/MemTensor/MemOS.git`でリポジトリを取得し、`cd MemOS`を実行します。",
          "`cp docker/.env.example .env`で設定ファイルを作り、APIキーとモデルの接続先を記入します。",
          "起動前にNeo4jの初期パスワードを変更し、公開ポートを制限します。",
          "`cd docker`の後に`docker compose up`を実行すると、APIは`http://localhost:8000`で利用できます。",
          "macOSかLinuxのOpenClawまたはHermesには、`curl -fsSL https://raw.githubusercontent.com/MemTensor/MemOS/main/apps/memos-local-plugin/install.sh | bash`でローカルプラグインを導入します（実行前にスクリプトを確認）。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要な環境",
        content: [
          "**必要な環境は形態ごとに異なります。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "ローカルプラグイン",
            "情報源の記載": "Node.js 22以上と対応エージェント"
          },
          {
            "項目": "サーバー",
            "情報源の記載": "Docker、Neo4j、Qdrant"
          },
          {
            "項目": "サーバーのモデル",
            "情報源の記載": "OpenAI形式の接続先か掲載プロバイダー"
          },
          {
            "項目": "埋め込み",
            "情報源の記載": "プラグインはローカル、サーバーはAPIかOllama"
          },
          {
            "項目": "クラウド",
            "情報源の記載": "ダッシュボードのAPIキー"
          }
        ],
        note: "確認した資料にはRAMやGPUの最低要件はありません。"
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**READMEによると、MemOSには次の機能があります。**"
        ],
        items: [
          "**記憶API：** 一つのインターフェースで追加、取得、編集、削除。",
          "**フィードバック：** 自然な言葉で記憶を修正・置換。",
          "**キューブ：** ユーザー、プロジェクト、エージェント間で記憶を分離・共有。",
          "**プラグインの検索：** 全文検索とベクトル検索、重複処理付き。",
          "**ビューア：** プラグインのローカル画面。既定は127.0.0.1。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**好みを覚えさせる。** `user_id`を付けて会話を登録し、後のセッションで検索します。",
          "**プロジェクトを分ける。** 利用者、プロジェクト、エージェントごとにメモリーキューブを作ります。",
          "**記憶を直す。** 普通の言葉で指摘して保存内容を修正します。日本語の会話もそのまま登録できますが、検索精度はご自身で確認してください。",
          "**API呼び出しを確認する。** [READMEのクイックスタート](https://github.com/MemTensor/MemOS#-quick-start)に作成・登録・検索のPython例があります。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**サンプルのパスワードのまま使う。** ComposeファイルはNeo4jの初期パスワードを設定しています。",
          "**最初からローカルモデルだと思う。** 設定例はAlibabaのDashScopeを指しています。",
          "**Node 20でプラグインを動かす。** 現在のプラグインはNode.js 22以降が必要です。",
          "**秘密鍵なしで認証を有効にする。** [Issue 2553](https://github.com/MemTensor/MemOS/issues/2553)（未解決）では、INTERNAL_SERVICE_SECRETが未設定だと全リクエストが通ると報告されています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**データの行き先は形態で変わります。** クラウドAPIとクラウドプラグインはMemTensorのサービスに、自前サーバーとローカルプラグインは自分の機器に保存します。",
          "接続したモデルには、記憶の抽出を含め処理するテキストが送られます。料金ページには無料枠を含むクラウドプランがあります。サイト上にプライバシーポリシーは見つかりませんでした。クラウドに個人データを送る前にMemTensorへ確認してください。"
        ],
        callouts: []
      },
      limits: {
        id: "limits",
        title: "向かない人と未確認の点",
        items: [
          "**完成した一般向けアプリ**を求める人には向きません。MemOSはエージェントと開発者向けの基盤です。",
          "**公開範囲：** アクセスを制限できない場合、既定のサーバー設定は使わないでください。",
          "**未解決の不具合：** Issueにはプラグインや検索の報告があります。自分の構成に関わるものを確認してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Hindsight](/ja/power-local-llm/hindsight-review)",
            "対応環境": "Mac, Win, Linux, server",
            "価格・ライセンス": "Free / MIT",
            "主な違い": "MITライセンスの記憶サービス"
          },
          {
            "アプリ": "[Letta](/ja/power-local-llm/letta-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "Freemium / Apache 2.0",
            "主な違い": "状態を保持するエージェント用フレームワーク"
          },
          {
            "アプリ": "[Cognee](/ja/power-local-llm/cognee-review)",
            "対応環境": "Self-hosted",
            "価格・ライセンス": "Free / Apache-2.0",
            "主な違い": "知識グラフを使う開発者向けの記憶"
          },
          {
            "アプリ": "[Memmy Agent](/ja/power-local-llm/memmy-agent-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "Free / MIT",
            "主な違い": "同じ組織のデスクトップエージェント"
          }
        ],
        note: "記憶の置き場所と使うエージェントで選んでください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "MemOSは無料ですか？",
            a: "コードはApache-2.0です。クラウドには独自のプランがあり、モデル提供元の料金は別にかかる場合があります。"
          },
          {
            q: "Ollamaと使えますか？",
            a: "埋め込みは可能です。サーバー設定にOllamaの指定があり、モデル呼び出しはOpenAI形式の接続先を使います。完全ローカル構成は手元の機器で確認してください。"
          },
          {
            q: "ノートアプリのMemosと同じですか？",
            a: "いいえ。このMemOSはMemTensorのエージェント記憶プロジェクトです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "MemOSは、自分で運用して中身を確認できるエージェント記憶を求める開発者や、ローカルプラグインを使いたいOpenClaw、Hermes、DeepSeek Harnessの利用者に向きます。サーバーを動かす前にアクセスを制限し、既定パスワードを変え、モデルの接続先を確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[MemOS website](https://memos.memtensor.com/en/) — 製品ページとクラウドのプラン。",
          "[MemOS repository and README](https://github.com/MemTensor/MemOS) — 機能、形態、導入コマンド。",
          "[Releases](https://github.com/MemTensor/MemOS/releases) — 版と日付。",
          "[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) — サーバーの経路とミドルウェア。",
          "[docker-compose.yml](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) — 公開ポートと既定パスワード。",
          "[docker/.env.example](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) — 既定のモデル接続先。",
          "[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) — 認証モジュールに関する報告。",
          "[Local plugin telemetry notes](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) — プラグインの送信内容。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Hindsight](/ja/power-local-llm/hindsight-review) — 自分で運用できる別の記憶サービス。",
          "[Letta](/ja/power-local-llm/letta-review) — 状態を保持するエージェント。",
          "[Cognee](/ja/power-local-llm/cognee-review) — 知識グラフを使う記憶。",
          "[Memmy Agent](/ja/power-local-llm/memmy-agent-review) — 記憶を共有するデスクトップエージェント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ."
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "MemOS 评测：在自己电脑上为 AI 智能体提供长期记忆",
    seoTitle: "MemOS 评测：可自部署的 AI 智能体长期记忆",
    intro: "MemOS 是 MemTensor 以 Apache-2.0 发布的 AI 智能体记忆层，有[官网](https://memos.memtensor.com/en/)和 [GitHub](https://github.com/MemTensor/MemOS) 代码。它提供云服务、自部署服务器和面向智能体工具的本地插件三种形态。本评测依据这些资料（2026年12月25日查阅）。",
    metaDescription: "MemOS 为 AI 智能体提供长期记忆：本地插件、自部署服务器或云服务。本文整理部署步骤、环境要求和数据流向。",
    twitterDescription: "MemOS 为 AI 智能体提供长期记忆，本地插件把记忆保存在你电脑上的 SQLite 文件中。",
    audience: "希望在自己硬件上保存持久记忆、需要了解哪些接口会暴露、哪些数据会离开本机的开发者和智能体用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "MemOS 评测",
    targetKeywords: [
      "MemOS 评测",
      "memos memtensor",
      "memos 私有化部署",
      "memos 本地插件",
      "大模型智能体记忆",
      "memos openclaw",
      "memos docker"
    ],
    current_models_mentioned: [
      "Qwen",
      "GPT",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Server",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**MemOS 为 AI 智能体提供长期记忆，其本地插件把记忆保存在你自己电脑上的 SQLite 文件中。** 另外两种形态是在自有硬件上运行的服务器和 MemTensor 的云服务。",
    quickAnswerTop: {
      zh: {
        question: "MemOS 能完全在本机运行吗？",
        answer: "本地插件把记忆存入 SQLite 文件，默认使用本地嵌入模型（[插件](https://github.com/MemTensor/MemOS/tree/main/apps/memos-local-plugin)）。语言模型取决于智能体的设置，使用云端模型时文本仍会发送出去。",
        bullets: [
          "服务端版本 2.0.36（2026年11月9日），本地插件 2.0.22（2026年12月19日）。",
          "自部署使用 Docker，配合 Neo4j 和 Qdrant。",
          "Apache-2.0；云端套餐另计。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 MemOS 之前",
        anchor: "before-you-install"
      },
      {
        label: "MemOS 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何部署 MemOS",
        anchor: "setup"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "资料可以确认的内容",
        anchor: "key-features"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "不适合谁，以及未解问题",
        anchor: "limits"
      },
      {
        label: "同类与替代方案",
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
        label: "资料来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "MemOS 是一套记忆系统，让 AI 智能体保存、检索和修正以往对话中学到的内容。"
          },
          {
            type: "plain-terms",
            text: "助手不必每次从零开始，MemOS 会把过去会话中相关的笔记交给它。"
          }
        ],
        items: [
          "开发方定位：面向 LLM 和 AI 智能体的记忆操作系统。",
          "三种方式：云 API、自部署服务器，或 OpenClaw、Hermes Agent、DeepSeek Harness 插件。",
          "最新版本：本地插件 2.0.22（2026年12月19日），服务端 2.0.36（2026年11月9日）；代码最近更新于 2026年12月31日。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 MemOS 进行实测。本评测依据开发者的 README、代码和文档。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 MemOS 之前",
        content: "**先选定形态，再关闭它对外暴露的部分。**",
        items: [
          "自部署接口未发现登录机制：main 分支的 [server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) 在 PromptQuorum 查阅时未见记忆 API 的认证。请勿暴露到公网，或在前面加受保护的代理。",
          "修改默认值：[Compose 文件](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml)会开放 API、Neo4j 和 Qdrant 端口，并设置 Neo4j 默认密码。",
          "认证模块注意事项：仍未关闭的 [Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) 称，未设置 INTERNAL_SERVICE_SECRET 时任何请求都会通过；相关代码行当时仍在 main 上。",
          "默认指向云端：[示例环境文件](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example)使用阿里云 DashScope 服务。要用本地模型请改 API 地址。",
          "遥测：本地插件默认发送使用计数。[开发方称](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md)不含对话文本；将 telemetry.enabled 设为 false 即可关闭。"
        ],
        note: "2026年12月25日查阅。代码经常变动，请核对最新文件。"
      },
      overview: {
        id: "what-is",
        title: "MemOS 是什么？",
        content: [
          "**MemOS 是一个记忆服务，用同一接口添加、检索、编辑和删除记忆。** README 称它支持文本、图片、工具轨迹和人设，并可按用户、项目或智能体划分独立的记忆立方体。",
          "本地插件是另一个软件包：记录智能体的操作步骤，提炼可复用的策略和技能，并在浏览器查看器中展示。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**本地插件一条命令即可安装；服务端需要 Docker 和模型服务。**"
        ],
        columns: [
          "项目",
          "获取方法"
        ],
        rows: [
          {
            "项目": "插件 Mac/Linux",
            "获取方法": "[README](https://github.com/MemTensor/MemOS#readme) 中的安装脚本"
          },
          {
            "项目": "插件 Windows",
            "获取方法": "README 中的 PowerShell 脚本"
          },
          {
            "项目": "自部署服务器",
            "获取方法": "在 docker 目录运行 `docker compose up`"
          },
          {
            "项目": "云服务",
            "获取方法": "从[官网](https://memos.memtensor.com/en/)注册"
          },
          {
            "项目": "官网",
            "获取方法": "[memos.memtensor.com](https://memos.memtensor.com/en/)"
          },
          {
            "项目": "源代码",
            "获取方法": "[GitHub](https://github.com/MemTensor/MemOS)"
          }
        ],
        note: "插件需要 Node.js 22 及以上版本，以及已安装的 OpenClaw、Hermes Agent 或 DeepSeek Harness。旧网址 memos.openmem.net 会跳转到上述官网。"
      },
      setup: {
        id: "setup",
        title: "如何部署 MemOS",
        content: [
          "**自部署服务器用 Docker 启动，本地插件用脚本安装。**"
        ],
        numberedItems: [
          "克隆仓库：`git clone https://github.com/MemTensor/MemOS.git`，然后 `cd MemOS`。",
          "用 `cp docker/.env.example .env` 复制配置文件，填入 API 密钥和模型地址。",
          "启动前修改 Neo4j 默认密码，并限制对外发布的端口。",
          "运行 `cd docker` 和 `docker compose up`，API 位于 `http://localhost:8000`。",
          "在 macOS 或 Linux 上给 OpenClaw 或 Hermes 安装本地插件：`curl -fsSL https://raw.githubusercontent.com/MemTensor/MemOS/main/apps/memos-local-plugin/install.sh | bash`（运行前先查看脚本）。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: [
          "**各形态要求不同。**"
        ],
        columns: [
          "项目",
          "资料说明"
        ],
        rows: [
          {
            "项目": "本地插件",
            "资料说明": "Node.js 22+ 与受支持的智能体"
          },
          {
            "项目": "服务端",
            "资料说明": "Docker、Neo4j、Qdrant"
          },
          {
            "项目": "服务端模型",
            "资料说明": "OpenAI 格式接口或列出的服务商"
          },
          {
            "项目": "嵌入模型",
            "资料说明": "插件默认本地；服务端用 API 或 Ollama"
          },
          {
            "项目": "云端",
            "资料说明": "控制台的 API 密钥"
          }
        ],
        note: "查阅的资料未给出内存或显卡最低要求。"
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**根据 README，MemOS 提供以下功能。**"
        ],
        items: [
          "**记忆 API：** 通过一个接口添加、检索、编辑、删除。",
          "**反馈修正：** 用自然语言纠正或替换记忆。",
          "**记忆立方体：** 在用户、项目、智能体之间隔离或共享。",
          "**插件检索：** 全文检索加向量检索，并处理重复。",
          "**查看器：** 插件的本地网页，默认监听 127.0.0.1。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**记住偏好。** 以某个 `user_id` 写入对话，在之后的会话中检索。",
          "**区分项目。** 为每个用户、项目或智能体建立独立的记忆立方体。",
          "**纠正记忆。** 用日常语言反馈来修改已存条目；中文内容的检索效果请自行验证。",
          "**查看 API 调用。** [README 快速开始](https://github.com/MemTensor/MemOS#-quick-start)提供创建、写入和检索的 Python 示例。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**沿用示例密码。** Compose 文件设置了默认的 Neo4j 密码。",
          "**以为默认使用本地模型。** 示例配置指向阿里巴巴的 DashScope 服务。",
          "**在 Node 20 上运行插件。** 当前插件代码要求 Node.js 22 或更高版本。",
          "**未设密钥就启用认证。** [Issue 2553](https://github.com/MemTensor/MemOS/issues/2553)（未关闭）称未设置 INTERNAL_SERVICE_SECRET 时所有请求都会放行。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**数据流向取决于形态。** 云 API 和云插件存放在 MemTensor 服务上；自部署服务器和本地插件存放在你的设备上。",
          "接入的任何模型都会收到它处理的文本，包括提取记忆时。价格页列出了含免费档的云端套餐。网站上未找到隐私政策，向云服务发送个人数据前请先向 MemTensor 确认。"
        ],
        callouts: []
      },
      limits: {
        id: "limits",
        title: "不适合谁，以及未解问题",
        items: [
          "**不适合**想要现成终端应用的人：MemOS 是面向智能体和开发者的基础设施。",
          "**网络暴露：** 如果无法限制访问，请不要使用默认服务端配置。",
          "**未解决问题：** Issue 中有插件与检索方面的反馈，请查看与自己配置相关的条目。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Hindsight](/zh/power-local-llm/hindsight-review)",
            "平台": "Mac, Win, Linux, server",
            "价格 / 许可证": "Free / MIT",
            "主要区别": "MIT 许可证的记忆服务"
          },
          {
            "应用": "[Letta](/zh/power-local-llm/letta-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "Freemium / Apache 2.0",
            "主要区别": "用于持久状态智能体的框架"
          },
          {
            "应用": "[Cognee](/zh/power-local-llm/cognee-review)",
            "平台": "Self-hosted",
            "价格 / 许可证": "Free / Apache-2.0",
            "主要区别": "基于知识图谱、面向开发者的记忆"
          },
          {
            "应用": "[Memmy Agent](/zh/power-local-llm/memmy-agent-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "Free / MIT",
            "主要区别": "同一组织的桌面智能体"
          }
        ],
        note: "按记忆存放位置和所用智能体选择。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "MemOS 免费吗？",
            a: "代码为 Apache-2.0。云服务有自己的套餐，模型服务商可能另行收费。"
          },
          {
            q: "能配合 Ollama 吗？",
            a: "嵌入模型可以：服务端设置中可选 Ollama，模型调用使用 OpenAI 格式地址。完全本地的部署请在自己的硬件上验证。"
          },
          {
            q: "它和笔记应用 Memos 是同一个吗？",
            a: "不是。这里的 MemOS 是 MemTensor 的智能体记忆项目。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "MemOS 适合希望自行托管、可查看内容的智能体记忆的开发者，以及想用本地插件的 OpenClaw、Hermes、DeepSeek Harness 用户。运行服务端之前，请限制访问、修改默认密码并确认模型地址。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[MemOS website](https://memos.memtensor.com/en/) — 产品页面与云端套餐。",
          "[MemOS repository and README](https://github.com/MemTensor/MemOS) — 功能、形态与安装命令。",
          "[Releases](https://github.com/MemTensor/MemOS/releases) — 版本与日期。",
          "[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) — 服务端路由与中间件。",
          "[docker-compose.yml](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) — 开放端口与默认密码。",
          "[docker/.env.example](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) — 默认模型地址。",
          "[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) — 关于认证模块的报告。",
          "[Local plugin telemetry notes](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) — 插件发送的内容。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Hindsight](/zh/power-local-llm/hindsight-review) — 另一款可自行托管的记忆服务。",
          "[Letta](/zh/power-local-llm/letta-review) — 具有持久状态的智能体。",
          "[Cognee](/zh/power-local-llm/cognee-review) — 基于知识图谱的记忆。",
          "[Memmy Agent](/zh/power-local-llm/memmy-agent-review) — 共享记忆的桌面智能体。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة MemOS: ذاكرة طويلة الأمد لوكلاء الذكاء الاصطناعي",
    seoTitle: "مراجعة MemOS: ذاكرة ذاتية الاستضافة للوكلاء",
    intro: "MemOS طبقة ذاكرة لوكلاء الذكاء الاصطناعي من MemTensor برخصة Apache-2.0، لها [موقع](https://memos.memtensor.com/en/) وكود على [GitHub](https://github.com/MemTensor/MemOS). تتوفر كخدمة سحابية وخادم تستضيفه بنفسك وإضافة محلية لأدوات الوكلاء. تستند هذه المراجعة إلى هذه المصادر كما قُرئت في 25 ديسمبر 2026.",
    metaDescription: "يمنح MemOS وكلاء الذكاء الاصطناعي ذاكرة طويلة الأمد: إضافة محلية أو خادم خاص أو سحابة. خطوات الإعداد والمتطلبات ومسار البيانات.",
    twitterDescription: "يمنح MemOS وكلاء الذكاء الاصطناعي ذاكرة طويلة الأمد، وتحفظها إضافته المحلية في ملف SQLite على حاسوبك.",
    audience: "المطوّرون ومستخدمو الوكلاء الذين يريدون ذاكرة دائمة على عتادهم ويحتاجون إلى معرفة ما يُكشف وما يغادر الجهاز.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة MemOS",
    targetKeywords: [
      "مراجعة MemOS",
      "memos memtensor",
      "استضافة memos ذاتياً",
      "إضافة memos المحلية",
      "ذاكرة وكلاء LLM",
      "memos openclaw",
      "memos docker"
    ],
    current_models_mentioned: [
      "Qwen",
      "GPT",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Server",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**يمنح MemOS وكلاء الذكاء الاصطناعي ذاكرة طويلة الأمد، وتحفظ إضافته المحلية هذه الذاكرة في ملف SQLite على حاسوبك.** والنسختان الأخريان هما خادم تستضيفه على عتادك وخدمة سحابية من MemTensor.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل MemOS بالكامل على جهازي؟",
        answer: "تحفظ الإضافة المحلية الذاكرة في ملف SQLite وتستخدم افتراضياً نموذج تضمين محلياً ([الإضافة](https://github.com/MemTensor/MemOS/tree/main/apps/memos-local-plugin)). أما النموذج اللغوي فيتبع إعداد وكيلك، لذا يظل النموذج السحابي يتلقى النص.",
        bullets: [
          "الخادم 2.0.36 (9 نوفمبر 2026) والإضافة المحلية 2.0.22 (19 ديسمبر 2026).",
          "الاستضافة الذاتية تعتمد Docker مع Neo4j وQdrant.",
          "Apache-2.0، وخطط السحابة منفصلة."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت MemOS",
        anchor: "before-you-install"
      },
      {
        label: "ما هو MemOS؟",
        anchor: "what-is"
      },
      {
        label: "الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد MemOS",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "ما تؤكده المصادر",
        anchor: "key-features"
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن لا يناسب، ونقاط مفتوحة",
        anchor: "limits"
      },
      {
        label: "المنافسون والبدائل",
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
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "MemOS نظام ذاكرة يتيح لوكلاء الذكاء الاصطناعي حفظ ما تعلموه سابقاً والبحث فيه وتصحيحه."
          },
          {
            type: "plain-terms",
            text: "لا يبدأ مساعدك من الصفر لأن MemOS يمده بالملاحظات المناسبة من الجلسات السابقة."
          }
        ],
        items: [
          "وصف المطوّر: نظام تشغيل للذاكرة لنماذج LLM ووكلاء الذكاء الاصطناعي.",
          "ثلاثة مسارات: واجهة سحابية أو خادم خاص أو إضافة لـ OpenClaw وHermes Agent وDeepSeek Harness.",
          "أحدث الإصدارات: الإضافة المحلية 2.0.22 (19 ديسمبر 2026) والخادم 2.0.36 (9 نوفمبر 2026)، وآخر تحديث للكود في 31 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum أداة MemOS عمليًا. تستند هذه المراجعة إلى ملف README والكود ووثائق المطوّر."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت MemOS",
        content: "**اختر النسخة أولاً ثم أغلق ما تكشفه.**",
        items: [
          "لم يُعثر على تسجيل دخول في مسارات الاستضافة الذاتية: ملف [server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) في فرع main لم يُظهر أي مصادقة على واجهة الذاكرة عند قراءة PromptQuorum له. لا تعرضها للشبكة المفتوحة أو ضع أمامها وسيطاً محمياً.",
          "غيّر القيم الافتراضية: [ملف Compose](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) يفتح منافذ الواجهة وNeo4j وQdrant ويضبط كلمة مرور افتراضية لـ Neo4j.",
          "ملاحظة على وحدة المصادقة: تفيد [المشكلة 2553](https://github.com/MemTensor/MemOS/issues/2553) التي لم تُغلق بعد أن غياب INTERNAL_SERVICE_SECRET يمرر أي طلب، وكان السطر المشار إليه لا يزال في main.",
          "السحابة افتراضياً: [ملف البيئة النموذجي](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) يشير إلى خدمة DashScope من Alibaba. غيّر العناوين لاستخدام نماذج محلية.",
          "القياس عن بعد: ترسل الإضافة المحلية أعداد الاستخدام افتراضياً. [يقول المطوّر](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) إنها لا تتضمن نص المحادثات، ويوقفها ضبط telemetry.enabled على false."
        ],
        note: "قُرئ في 25 ديسمبر 2026. يتغير الكود كثيراً، فافحص الملفات الحالية."
      },
      overview: {
        id: "what-is",
        title: "ما هو MemOS؟",
        content: [
          "**MemOS خدمة ذاكرة بواجهة واحدة للإضافة والبحث والتعديل والحذف.** ووفق README تتعامل مع النص والصور وسجلات الأدوات والشخصيات، مع مكعبات ذاكرة منفصلة لكل مستخدم أو مشروع أو وكيل.",
          "الإضافة المحلية حزمة مستقلة: تسجل خطوات الوكيل وتستخلص استراتيجيات ومهارات قابلة لإعادة الاستخدام وتعرضها في صفحة بالمتصفح."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه",
        content: [
          "**تُثبّت الإضافة المحلية بأمر واحد، ويحتاج الخادم إلى Docker وخدمة نماذج.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الإضافة Mac/Linux",
            "طريقة الحصول": "سكريبت التثبيت في [README](https://github.com/MemTensor/MemOS#readme)"
          },
          {
            "الخيار": "الإضافة Windows",
            "طريقة الحصول": "سكريبت PowerShell في README"
          },
          {
            "الخيار": "الخادم الخاص",
            "طريقة الحصول": "`docker compose up` في مجلد docker"
          },
          {
            "الخيار": "الخدمة السحابية",
            "طريقة الحصول": "التسجيل من [الموقع](https://memos.memtensor.com/en/)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[memos.memtensor.com](https://memos.memtensor.com/en/)"
          },
          {
            "الخيار": "الكود المصدري",
            "طريقة الحصول": "[GitHub](https://github.com/MemTensor/MemOS)"
          }
        ],
        note: "تتطلب الإضافة Node.js 22 أو أحدث وأحد OpenClaw أو Hermes Agent أو DeepSeek Harness مثبتاً. العنوان القديم memos.openmem.net يحوّل إلى الموقع أعلاه."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد MemOS",
        content: [
          "**يعمل الخادم الخاص عبر Docker، وتُثبَّت الإضافة المحلية بسكربت.**"
        ],
        numberedItems: [
          "استنسخ المستودع: `git clone https://github.com/MemTensor/MemOS.git` ثم `cd MemOS`.",
          "انسخ ملف الإعدادات بالأمر `cp docker/.env.example .env` وأدخل مفاتيح API وعناوين النماذج.",
          "غيّر كلمة مرور Neo4j الافتراضية وقيّد المنافذ المنشورة قبل التشغيل.",
          "نفّذ `cd docker` ثم `docker compose up`؛ تعمل الواجهة على `http://localhost:8000`.",
          "مع OpenClaw أو Hermes على macOS أو Linux ثبّت الإضافة المحلية بالأمر `curl -fsSL https://raw.githubusercontent.com/MemTensor/MemOS/main/apps/memos-local-plugin/install.sh | bash` (اقرأ السكربت أولًا)."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**تختلف المتطلبات حسب النسخة.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "الإضافة المحلية",
            "ما تقوله المصادر": "Node.js 22+ ووكيل مدعوم"
          },
          {
            "البند": "الخادم",
            "ما تقوله المصادر": "Docker وNeo4j وQdrant"
          },
          {
            "البند": "نموذج الخادم",
            "ما تقوله المصادر": "عنوان بصيغة OpenAI أو مزوّد مدرج"
          },
          {
            "البند": "التضمين",
            "ما تقوله المصادر": "محلي بالإضافة؛ API أو Ollama بالخادم"
          },
          {
            "البند": "السحابة",
            "ما تقوله المصادر": "مفتاح API من لوحة التحكم"
          }
        ],
        note: "لا تنشر المصادر المقروءة حداً أدنى من RAM أو بطاقة الرسوميات."
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**بحسب ملف README يقدم MemOS الميزات التالية.**"
        ],
        items: [
          "**واجهة الذاكرة:** الإضافة والاسترجاع والتعديل والحذف من واجهة واحدة.",
          "**التصحيح:** تعديل الذكريات أو استبدالها بلغة طبيعية.",
          "**المكعبات:** فصل الذاكرة أو مشاركتها بين المستخدمين والمشاريع والوكلاء.",
          "**بحث الإضافة:** بحث نصي ومتجهي مع معالجة التكرار.",
          "**العارض:** صفحة ويب محلية للإضافة على 127.0.0.1 افتراضياً."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**تذكّر التفضيلات.** أضف محادثة تحت `user_id` ثم ابحث فيها في جلسة لاحقة.",
          "**فصل المشاريع.** أنشئ مكعب ذاكرة لكل مستخدم أو مشروع أو وكيل.",
          "**تصحيح ذكرى.** عدّل مدخلًا بملاحظة بلغة عادية.",
          "**الاطلاع على استدعاءات الواجهة.** يضم [البدء السريع في README](https://github.com/MemTensor/MemOS#-quick-start) أمثلة Python للإنشاء والإضافة والبحث."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**إبقاء كلمة المرور المثال.** يضبط ملف Compose كلمة مرور افتراضية لـ Neo4j.",
          "**توقع نماذج محلية افتراضيًا.** تشير الإعدادات المثال إلى خدمة DashScope من Alibaba.",
          "**تشغيل الإضافة على Node 20.** يتطلب كود الإضافة الحالي Node.js 22 أو أحدث.",
          "**تفعيل المصادقة دون سر.** تقول [المشكلة 2553](https://github.com/MemTensor/MemOS/issues/2553) (مفتوحة) إن كل الطلبات تمر إذا لم يُضبط INTERNAL_SERVICE_SECRET."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وجهة بياناتك تعتمد على النسخة.** تخزّن الواجهة والإضافة السحابيتان في خدمة MemTensor، والخادم والإضافة المحليان على عتادك.",
          "يتلقى أي نموذج تربطه النص الذي يعالجه، بما في ذلك عند استخلاص الذكريات. تعرض صفحة الأسعار خططاً سحابية منها خطة مجانية. ولم يُعثر على سياسة خصوصية في الموقع، فاسأل MemTensor قبل إرسال بيانات شخصية إلى الخدمة السحابية."
        ],
        callouts: []
      },
      limits: {
        id: "limits",
        title: "لمن لا يناسب، ونقاط مفتوحة",
        items: [
          "**لا يناسب** من يريد تطبيقاً جاهزاً للمستخدم النهائي: MemOS بنية تحتية للوكلاء والمطوّرين.",
          "**التعرض للشبكة:** لا تستخدم إعداد الخادم الافتراضي إن لم تستطع تقييد الوصول.",
          "**أخطاء مفتوحة:** تتضمن قائمة المشكلات بلاغات عن الإضافة والبحث، فراجع ما يخص إعدادك."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Hindsight](/ar/power-local-llm/hindsight-review)",
            "المنصات": "Mac, Win, Linux, server",
            "السعر / الترخيص": "Free / MIT",
            "الفرق الرئيسي": "خدمة ذاكرة برخصة MIT"
          },
          {
            "التطبيق": "[Letta](/ar/power-local-llm/letta-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "Freemium / Apache 2.0",
            "الفرق الرئيسي": "إطار لوكلاء ذوي حالة دائمة"
          },
          {
            "التطبيق": "[Cognee](/ar/power-local-llm/cognee-review)",
            "المنصات": "Self-hosted",
            "السعر / الترخيص": "Free / Apache-2.0",
            "الفرق الرئيسي": "ذاكرة برسم معرفي للمطوّرين"
          },
          {
            "التطبيق": "[Memmy Agent](/ar/power-local-llm/memmy-agent-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "Free / MIT",
            "الفرق الرئيسي": "وكيل سطح مكتب من المؤسسة نفسها"
          }
        ],
        note: "اختر حسب مكان الذاكرة والوكيل الذي تستخدمه."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل MemOS مجاني؟",
            a: "الكود برخصة Apache-2.0. للخدمة السحابية خططها وقد يحاسبك مزوّدو النماذج بشكل منفصل."
          },
          {
            q: "هل يعمل مع Ollama؟",
            a: "نعم للتضمين: تتيح إعدادات الخادم Ollama، وتستخدم استدعاءات النماذج عناوين بصيغة OpenAI. اختبر الإعداد المحلي الكامل على عتادك."
          },
          {
            q: "هل هو تطبيق الملاحظات Memos؟",
            a: "لا. هذا MemOS هو مشروع ذاكرة الوكلاء من MemTensor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب MemOS المطوّرين الذين يريدون ذاكرة وكلاء يستضيفونها ويفحصونها، ومستخدمي OpenClaw أو Hermes أو DeepSeek Harness الباحثين عن إضافة محلية. قبل تشغيل الخادم قيّد الوصول وغيّر كلمة المرور الافتراضية وتحقق من عناوين النماذج."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[MemOS website](https://memos.memtensor.com/en/) — صفحات المنتج وخطط السحابة.",
          "[MemOS repository and README](https://github.com/MemTensor/MemOS) — الوظائف والنسخ وأوامر التثبيت.",
          "[Releases](https://github.com/MemTensor/MemOS/releases) — الإصدارات والتواريخ.",
          "[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) — مسارات الخادم والوسائط.",
          "[docker-compose.yml](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) — المنافذ المفتوحة وكلمة المرور الافتراضية.",
          "[docker/.env.example](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) — عناوين النماذج الافتراضية.",
          "[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) — بلاغ عن وحدة المصادقة.",
          "[Local plugin telemetry notes](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) — ما ترسله الإضافة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Hindsight](/ar/power-local-llm/hindsight-review) — خدمة ذاكرة أخرى تستضيفها.",
          "[Letta](/ar/power-local-llm/letta-review) — وكلاء بحالة دائمة.",
          "[Cognee](/ar/power-local-llm/cognee-review) — ذاكرة مبنية على رسم معرفي.",
          "[Memmy Agent](/ar/power-local-llm/memmy-agent-review) — وكيل سطح مكتب بذاكرة مشتركة.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "MemOS 리뷰: AI 에이전트 장기 기억을 내 컴퓨터에",
    seoTitle: "MemOS 리뷰: 직접 운영하는 AI 에이전트 장기 기억",
    intro: "MemOS는 MemTensor가 Apache-2.0으로 공개한 AI 에이전트용 메모리 계층으로, [웹사이트](https://memos.memtensor.com/en/)와 [GitHub](https://github.com/MemTensor/MemOS) 코드를 제공합니다. 클라우드 서비스, 직접 운영하는 서버, 에이전트 도구용 로컬 플러그인의 세 가지 형태가 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 자료를 근거로 하며..",
    metaDescription: "MemOS는 AI 에이전트에 장기 기억을 줍니다. 로컬 플러그인, 직접 운영 서버, 클라우드 중에서 고를 수 있습니다. 설치, 요구 사항, 데이터 흐름.",
    twitterDescription: "MemOS는 AI 에이전트에 장기 기억을 주며, 로컬 플러그인은 그 기억을 내 컴퓨터의 SQLite 파일에 저장합니다.",
    audience: "자신의 장비에 지속 메모리를 두고 싶고 무엇이 노출되고 무엇이 외부로 나가는지 알아야 하는 개발자와 에이전트 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "MemOS 리뷰",
    targetKeywords: [
      "MemOS 리뷰",
      "memos memtensor",
      "memos 셀프 호스팅",
      "memos 로컬 플러그인",
      "LLM 에이전트 메모리",
      "memos openclaw",
      "memos docker"
    ],
    current_models_mentioned: [
      "Qwen",
      "GPT",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Server",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**MemOS는 AI 에이전트에 장기 기억을 주고, 로컬 플러그인은 그 기억을 내 컴퓨터의 SQLite 파일에 보관합니다.** 그 밖에 내 하드웨어에서 돌리는 서버와 MemTensor의 클라우드 서비스가 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "MemOS는 내 컴퓨터에서만 실행됩니까?",
        answer: "로컬 플러그인은 메모리를 SQLite 파일에 저장하고 임베딩 모델은 기본적으로 로컬입니다([플러그인](https://github.com/MemTensor/MemOS/tree/main/apps/memos-local-plugin)). 언어 모델은 에이전트 설정을 따르므로 클라우드 모델을 쓰면 텍스트가 전송됩니다.",
        bullets: [
          "서버 2.0.36(2026년 11월 9일), 로컬 플러그인 2.0.22(2026년 12월 19일).",
          "직접 운영은 Docker와 Neo4j, Qdrant를 사용합니다.",
          "Apache-2.0이며 클라우드 요금제는 별도입니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "MemOS 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "MemOS란 무엇입니까?",
        anchor: "what-is"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "MemOS 설치 방법",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "requirements"
      },
      {
        label: "자료에서 확인되는 내용",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "맞지 않는 사용자와 미확인 사항",
        anchor: "limits"
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "MemOS는 AI 에이전트가 이전 대화에서 배운 것을 저장, 검색, 수정하는 메모리 시스템입니다."
          },
          {
            type: "plain-terms",
            text: "MemOS가 지난 세션의 관련 메모를 건네므로 도우미가 처음부터 다시 시작하지 않습니다."
          }
        ],
        items: [
          "개발사의 설명: LLM과 AI 에이전트를 위한 메모리 운영체제입니다.",
          "이용 방법은 세 가지: 클라우드 API, 자체 서버, OpenClaw·Hermes Agent·DeepSeek Harness용 플러그인.",
          "최신 버전: 로컬 플러그인 2.0.22(2026년 12월 19일), 서버 2.0.36(2026년 11월 9일). 코드는 2026년 12월 31일에 마지막으로 업데이트되었습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 MemOS를 직접 테스트하지 않았습니다. 이 리뷰는 개발사의 README, 코드, 문서를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "MemOS 설치 전에",
        content: "**먼저 형태를 고른 뒤 노출되는 부분을 잠그십시오.**",
        items: [
          "자체 서버 경로에서 로그인이 확인되지 않았습니다: main 브랜치의 [server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py)에서는 PromptQuorum이 확인할 당시 메모리 API 인증이 보이지 않았습니다. 외부에 공개하지 말고 보호된 프록시를 앞에 두십시오.",
          "기본값 변경: [Compose 파일](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml)은 API, Neo4j, Qdrant 포트를 열고 Neo4j 기본 비밀번호를 설정합니다.",
          "인증 모듈 주의: 아직 열린 [이슈 2553](https://github.com/MemTensor/MemOS/issues/2553)은 INTERNAL_SERVICE_SECRET이 없으면 모든 요청이 통과한다고 보고합니다. 해당 코드 줄은 main에 남아 있었습니다.",
          "클라우드 기본값: [예시 환경 파일](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example)은 Alibaba의 DashScope를 가리킵니다. 로컬 모델을 쓰려면 API 주소를 바꾸십시오.",
          "원격 측정: 로컬 플러그인은 기본적으로 사용 횟수를 보냅니다. [개발사에 따르면](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) 대화 내용은 포함되지 않으며 telemetry.enabled를 false로 하면 중단됩니다."
        ],
        note: "2026년 12월 25일에 확인했습니다. 코드는 자주 바뀌므로 최신 파일을 확인하십시오."
      },
      overview: {
        id: "what-is",
        title: "MemOS란 무엇입니까?",
        content: [
          "**MemOS는 하나의 인터페이스로 메모리를 추가, 검색, 수정, 삭제하는 메모리 서비스입니다.** README에 따르면 텍스트, 이미지, 도구 실행 기록, 페르소나를 다루며 사용자, 프로젝트, 에이전트별로 분리된 메모리 큐브를 둘 수 있습니다.",
          "로컬 플러그인은 별도 패키지로, 에이전트의 단계를 기록해 재사용 가능한 전략과 스킬을 추출하고 브라우저 화면에 보여 줍니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**로컬 플러그인은 명령 한 줄로 설치하고, 서버는 Docker와 모델 서비스가 필요합니다.**"
        ],
        columns: [
          "옵션",
          "받는 방법"
        ],
        rows: [
          {
            "옵션": "플러그인 Mac/Linux",
            "받는 방법": "[README](https://github.com/MemTensor/MemOS#readme)의 설치 스크립트"
          },
          {
            "옵션": "플러그인 Windows",
            "받는 방법": "README의 PowerShell 스크립트"
          },
          {
            "옵션": "자체 서버",
            "받는 방법": "docker 폴더에서 `docker compose up`"
          },
          {
            "옵션": "클라우드 서비스",
            "받는 방법": "[웹사이트](https://memos.memtensor.com/en/)에서 가입"
          },
          {
            "옵션": "웹사이트",
            "받는 방법": "[memos.memtensor.com](https://memos.memtensor.com/en/)"
          },
          {
            "옵션": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/MemTensor/MemOS)"
          }
        ],
        note: "플러그인에는 Node.js 22 이상과 OpenClaw, Hermes Agent, DeepSeek Harness 중 하나가 필요합니다. 이전 주소 memos.openmem.net은 위 사이트로 연결됩니다."
      },
      setup: {
        id: "setup",
        title: "MemOS 설치 방법",
        content: [
          "**직접 운영 서버는 Docker로 시작하고, 로컬 플러그인은 스크립트로 설치합니다.**"
        ],
        numberedItems: [
          "`git clone https://github.com/MemTensor/MemOS.git`으로 저장소를 받고 `cd MemOS`를 실행합니다.",
          "`cp docker/.env.example .env`로 설정 파일을 만들고 API 키와 모델 주소를 입력합니다.",
          "시작 전에 Neo4j 기본 비밀번호를 바꾸고 공개 포트를 제한합니다.",
          "`cd docker` 후 `docker compose up`을 실행하면 API가 `http://localhost:8000`에서 열립니다.",
          "macOS나 Linux의 OpenClaw 또는 Hermes에는 `curl -fsSL https://raw.githubusercontent.com/MemTensor/MemOS/main/apps/memos-local-plugin/install.sh | bash`로 로컬 플러그인을 설치합니다(스크립트를 먼저 읽으십시오)."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "시스템 요구 사항",
        content: [
          "**요구 사항은 형태마다 다릅니다.**"
        ],
        columns: [
          "항목",
          "자료의 설명"
        ],
        rows: [
          {
            "항목": "로컬 플러그인",
            "자료의 설명": "Node.js 22+와 지원 에이전트"
          },
          {
            "항목": "서버",
            "자료의 설명": "Docker, Neo4j, Qdrant"
          },
          {
            "항목": "서버용 모델",
            "자료의 설명": "OpenAI 형식 주소 또는 지원 제공자"
          },
          {
            "항목": "임베딩",
            "자료의 설명": "플러그인은 로컬, 서버는 API나 Ollama"
          },
          {
            "항목": "클라우드",
            "자료의 설명": "대시보드의 API 키"
          }
        ],
        note: "확인한 자료에는 RAM이나 그래픽 카드 최소 사양이 없습니다."
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**README에 따르면 MemOS는 다음 기능을 제공합니다.**"
        ],
        items: [
          "**메모리 API:** 한 인터페이스에서 추가, 조회, 수정, 삭제합니다.",
          "**피드백:** 자연어로 메모리를 고치거나 바꿉니다.",
          "**큐브:** 사용자, 프로젝트, 에이전트 간에 메모리를 분리하거나 공유합니다.",
          "**플러그인 검색:** 전문 검색과 벡터 검색, 중복 처리.",
          "**뷰어:** 플러그인의 로컬 웹 화면으로 기본 주소는 127.0.0.1입니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**선호 기억하기.** `user_id`로 대화를 추가하고 이후 세션에서 검색합니다.",
          "**프로젝트 분리.** 사용자, 프로젝트, 에이전트마다 메모리 큐브를 만듭니다.",
          "**기억 고치기.** 일상 언어 피드백으로 저장 항목을 수정합니다. 한국어 검색 품질은 직접 확인하십시오.",
          "**API 호출 보기.** [README 빠른 시작](https://github.com/MemTensor/MemOS#-quick-start)에 생성, 추가, 검색 Python 예제가 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**예시 비밀번호 그대로 두기.** Compose 파일은 Neo4j 기본 비밀번호를 설정합니다.",
          "**기본이 로컬 모델이라 생각하기.** 예시 설정은 Alibaba의 DashScope를 가리킵니다.",
          "**Node 20에서 플러그인 실행.** 현재 플러그인 코드는 Node.js 22 이상이 필요합니다.",
          "**비밀값 없이 인증 켜기.** [Issue 2553](https://github.com/MemTensor/MemOS/issues/2553)(미해결)은 INTERNAL_SERVICE_SECRET이 없으면 모든 요청이 통과한다고 설명합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**데이터가 가는 곳은 형태에 따라 다릅니다.** 클라우드 API와 클라우드 플러그인은 MemTensor 서비스에, 자체 서버와 로컬 플러그인은 내 장비에 저장합니다.",
          "연결한 모델은 메모리 추출을 포함해 처리하는 텍스트를 받습니다. 가격 페이지에는 무료 플랜을 포함한 클라우드 요금제가 있습니다. 웹사이트에서 개인정보 처리방침을 찾지 못했으므로, 클라우드에 개인정보를 보내기 전에 MemTensor에 문의하십시오."
        ],
        callouts: []
      },
      limits: {
        id: "limits",
        title: "맞지 않는 사용자와 미확인 사항",
        items: [
          "**완성형 일반 사용자 앱**을 원하는 사람에게는 맞지 않습니다. MemOS는 에이전트와 개발자를 위한 기반입니다.",
          "**네트워크 노출:** 접근을 제한할 수 없다면 기본 서버 설정을 사용하지 마십시오.",
          "**열린 버그:** 이슈 목록에 플러그인과 검색 관련 보고가 있으니 내 환경에 해당하는 항목을 확인하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Hindsight](/ko/power-local-llm/hindsight-review)",
            "플랫폼": "Mac, Win, Linux, server",
            "가격 / 라이선스": "Free / MIT",
            "주요 차이": "MIT 라이선스의 메모리 서비스"
          },
          {
            "앱": "[Letta](/ko/power-local-llm/letta-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "Freemium / Apache 2.0",
            "주요 차이": "상태를 유지하는 에이전트용 프레임워크"
          },
          {
            "앱": "[Cognee](/ko/power-local-llm/cognee-review)",
            "플랫폼": "Self-hosted",
            "가격 / 라이선스": "Free / Apache-2.0",
            "주요 차이": "지식 그래프 기반 개발자용 메모리"
          },
          {
            "앱": "[Memmy Agent](/ko/power-local-llm/memmy-agent-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "Free / MIT",
            "주요 차이": "같은 조직의 데스크톱 에이전트"
          }
        ],
        note: "메모리 위치와 사용하는 에이전트에 따라 선택하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "MemOS는 무료입니까?",
            a: "코드는 Apache-2.0입니다. 클라우드 서비스에는 자체 요금제가 있고 모델 제공사 요금은 따로 청구될 수 있습니다."
          },
          {
            q: "Ollama와 함께 쓸 수 있습니까?",
            a: "임베딩은 가능합니다. 서버 설정에서 Ollama를 선택할 수 있고 모델 호출은 OpenAI 형식 주소를 씁니다. 완전 로컬 구성은 내 하드웨어에서 확인하십시오."
          },
          {
            q: "메모 앱 Memos와 같은 것입니까?",
            a: "아닙니다. 이 MemOS는 MemTensor의 에이전트 메모리 프로젝트입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "MemOS는 직접 호스팅하고 들여다볼 수 있는 에이전트 메모리를 원하는 개발자, 로컬 플러그인을 찾는 OpenClaw·Hermes·DeepSeek Harness 사용자에게 맞습니다. 서버를 실행하기 전에 접근을 제한하고 기본 비밀번호를 바꾸며 모델 주소를 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[MemOS website](https://memos.memtensor.com/en/) — 제품 페이지와 클라우드 요금제.",
          "[MemOS repository and README](https://github.com/MemTensor/MemOS) — 기능, 형태, 설치 명령.",
          "[Releases](https://github.com/MemTensor/MemOS/releases) — 버전과 날짜.",
          "[server_api.py](https://github.com/MemTensor/MemOS/blob/main/src/memos/api/server_api.py) — 서버 경로와 미들웨어.",
          "[docker-compose.yml](https://github.com/MemTensor/MemOS/blob/main/docker/docker-compose.yml) — 열리는 포트와 기본 비밀번호.",
          "[docker/.env.example](https://github.com/MemTensor/MemOS/blob/main/docker/.env.example) — 기본 모델 주소.",
          "[Issue 2553](https://github.com/MemTensor/MemOS/issues/2553) — 인증 모듈 관련 보고.",
          "[Local plugin telemetry notes](https://github.com/MemTensor/MemOS/blob/main/apps/memos-local-plugin/core/telemetry/README.md) — 플러그인이 보내는 내용."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Hindsight](/ko/power-local-llm/hindsight-review) — 직접 운영할 수 있는 다른 메모리 서비스.",
          "[Letta](/ko/power-local-llm/letta-review) — 상태를 유지하는 에이전트.",
          "[Cognee](/ko/power-local-llm/cognee-review) — 지식 그래프 기반 메모리.",
          "[Memmy Agent](/ko/power-local-llm/memmy-agent-review) — 메모리를 공유하는 데스크톱 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
