// NanoClaw Review: self-hosted personal AI agent with per-session containers (NanoCo AI Inc.)
// Slug: nanoclaw-review
// Sources (all read 2026-12-25, no hands-on testing): nanoclaw.dev (home, privacy policy 2026-11-01, terms 2026-11-04),
// github.com/nanocoai/nanoclaw (README, docs/ollama.md, SECURITY.md, releases, commits, security advisories). Free MIT software:
// no prices published, so no currency localisation applies.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://nanoclaw.dev",
    nugget: {
      angle: "each agent session in its own container",
      fact: "NanoClaw isolates every agent session in its own Docker container, with agents seeing only mounted folders.",
      sourceUrl: "https://github.com/nanocoai/nanoclaw",
      readDate: "2027-01-01"
    },
    title: "NanoClaw Review: Each AI Agent in Its Own Container",
    seoTitle: "NanoClaw Review: Each AI Agent in Its Own Container",
    intro: "NanoClaw is an open-source assistant that runs AI agents in their own containers and connects them to chat apps, maintained by [NanoCo](https://nanoclaw.dev).",
    metaDescription: "NanoClaw is a free MIT agent host that runs each session in its own Docker container, with Claude by default and a documented route to local Ollama models.",
    twitterDescription: "NanoClaw is a free MIT agent host that runs each session in its own Docker container, with Claude by default and a documented route to local Ollama models.",
    audience: "People who want a self-hosted agent in their chat apps and care where the model runs and what setup reports.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanoclaw review",
    targetKeywords: [
      "nanoclaw review",
      "nanoclaw ollama",
      "nanoclaw local model",
      "nanoclaw security",
      "nanoclaw docker",
      "nanoclaw vs openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NanoClaw is a free, MIT-licensed agent host for macOS, Linux and Windows via WSL2 that isolates every session in a Docker container.** Its agents call Claude by default, and the project documents routes to local models through Ollama or OpenCode.",
    quickAnswerTop: {
      en: {
        question: "Can NanoClaw run with a local model?",
        answer: "Yes. The project documents a route to Ollama and a second one through OpenCode to local OpenAI-compatible servers.",
        bullets: [
          "One script installs it from a cloned repository.",
          "About 4 GB of RAM for NanoClaw itself.",
          "An account is optional."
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
        label: "Before You Install NanoClaw",
        anchor: "before-you-install"
      },
      {
        label: "What Is NanoClaw?",
        anchor: "what-is-nanoclaw"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set It Up",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "How to Use It",
        anchor: "usage"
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
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "NanoClaw is a small self-hosted program that routes chat messages to AI agents, each working inside its own container."
          },
          {
            type: "plain-terms",
            text: "You message your assistant in an app such as Telegram or Slack, and it works in a fenced-off box on your computer."
          }
        ],
        items: [
          "Maintenance: the latest stable release is 2026.11.0, a beta followed on 23 December 2026 and the code last changed on 1 January 2027.",
          "License and price: MIT and free; you pay your model provider yourself.",
          "Channels: WhatsApp, Telegram, Slack, Discord, Signal, iMessage and others are added one at a time.",
          "Maker: NanoCo AI Inc., whose terms choose Delaware law."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not tested NanoClaw hands-on; this review is based on published sources. Isolation and performance statements are the project's own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install NanoClaw",
        content: "**Local use is possible, but it is not what the installer gives you.**",
        items: [
          "Agents run Claude through the Claude Agent SDK by default, and switching to Ollama or another provider takes a skill run by a coding agent or manual file changes.",
          "Known limit: the [Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) says the direct route re-reads the whole system prompt on each reply unless you run a small cache proxy it provides.",
          "Be careful: without opting out, setup and uninstall diagnostics go to PostHog under a random install id, and error messages can include a name you typed; `NANOCLAW_NO_DIAGNOSTICS=1` turns this off, per the [README](https://github.com/nanocoai/nanoclaw#readme).",
          "Alternatives: [OpenClaw](/power-local-llm/openclaw-review) for a larger feature set, [ZeroClaw](/power-local-llm/zeroclaw-review) for a single Rust binary, [nanobot](/power-local-llm/nanobot-review) for another lightweight agent."
        ]
      },
      overview: {
        id: "what-is-nanoclaw",
        title: "What Is NanoClaw?",
        content: [
          "**NanoClaw is one Node host process that receives messages, starts a container for each session and sends the reply back to the chat.** Each agent group keeps its own instructions, memory and allowed folders.",
          "The maker presents it as a smaller alternative to OpenClaw that you fork and change to suit yourself. Channels and extra model providers are not in the core; skills copy them into your checkout."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**You clone the repository and run one script, which installs Node, pnpm and Docker if they are missing.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Install",
            "How to get it": "`git clone https://github.com/nanocoai/nanoclaw.git`, then `bash nanoclaw.sh`"
          },
          {
            Option: "Local Ollama",
            "How to get it": "`/add-ollama-provider` skill or the manual steps in the Ollama guide"
          },
          {
            Option: "Other local servers",
            "How to get it": "`/add-opencode` for local OpenAI-compatible servers"
          },
          {
            Option: "Uninstall",
            "How to get it": "`bash nanoclaw.sh --uninstall`"
          },
          {
            Option: "Website",
            "How to get it": "[nanoclaw.dev](https://nanoclaw.dev)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[nanoclaw.dev/privacy](https://nanoclaw.dev/privacy)"
          }
        ],
        note: "Version reviewed: 2026.11.0, the latest stable release; 2026.12.0-beta.1 is marked as a pre-release. A terminal is required, and the skills are written for Claude Code, with Codex reading the same folder."
      },
      setup: {
        id: "setup",
        title: "Set It Up",
        content: [
          "**Setup is a clone and one script.** The steps follow the README."
        ],
        numberedItems: [
          "`git clone https://github.com/nanocoai/nanoclaw.git` and `cd nanoclaw`.",
          "Run `bash nanoclaw.sh`; it installs Node, pnpm and Docker if they are missing.",
          "Add the chat channels you want; each is installed on demand.",
          "For a local model, run `/add-ollama-provider` or follow the Ollama guide."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**NanoClaw is light; a capable local model is the demanding part.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "System",
            "What the sources say": "macOS or Linux; Windows through WSL2"
          },
          {
            Item: "Memory for NanoClaw",
            "What the sources say": "About 4 GB of RAM, setup warns below that"
          },
          {
            Item: "Memory for Ollama route",
            "What the sources say": "16 GB or more, per the Ollama guide"
          },
          {
            Item: "Software",
            "What the sources say": "git, Node.js with pnpm 10 or later, jq and Docker"
          },
          {
            Item: "Model",
            "What the sources say": "Claude, Codex, Cursor or OpenCode account or key, or a local server"
          }
        ],
        note: "The guide advises picking a model that handles tool calls reliably, since the agent reads and writes files and runs commands."
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The project describes these functions.**"
        ],
        items: [
          "**Chat channels.** Installed on demand, and several can run at once.",
          "**Container isolation.** Agents see only the folders you mount.",
          "**Credential gateway.** Keys stay in a gateway, OneCLI’s Agent Vault by default, instead of the container.",
          "**Scheduled tasks.** One-off or recurring jobs started from chat.",
          "**Web access.** Search and page fetching.",
          "**Templates.** Ready-made agents from a local folder or a public library."
        ]
      },
      usage: {
        id: "usage",
        title: "How to Use It",
        items: [
          "Message the assistant from Telegram, Slack or another connected channel.",
          "Start a one-off or recurring task from chat.",
          "Mount only the folders the agent should see."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "Less than about 4 GB of RAM: setup shows a warning.",
          "Ollama replies are slow: the direct route re-reads the whole system prompt, which the guide's small cache proxy avoids.",
          "The agent cannot reach Ollama: set `NO_PROXY=host.docker.internal`, as the guide does."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Your messages go to the model provider you choose and to the chat apps you connect.** The README states that NanoClaw never sends your messages, files or API keys to the maker.",
          "A free account is optional. If you use it, the maker receives details such as your email address, a host id, system information and, for managed Slack, workspace and user IDs; the README lists them one by one. Outbound traffic from agents is not blocked by default; `NANOCLAW_EGRESS_LOCKDOWN=true` turns that on."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements. The privacy policy also covers the separate hosted service at nano.me, which is not the software reviewed here."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**People comfortable with a terminal** who want an agent in their messaging apps.",
          "**Users who prefer a small codebase** they can read or have a coding agent explain.",
          "**Claude subscribers or API users**, for whom the default path needs the least work."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[OpenClaw](/power-local-llm/openclaw-review)",
            "Price / license": "Free, MIT",
            "Key difference": "Much broader codebase; isolation design differs, per NanoClaw’s own comparison"
          },
          {
            App: "[ZeroClaw](/power-local-llm/zeroclaw-review)",
            "Price / license": "Free, MIT or Apache 2.0",
            "Key difference": "Single Rust binary with approvals and sandboxes"
          },
          {
            App: "[nanobot](/power-local-llm/nanobot-review)",
            "Price / license": "Free, MIT",
            "Key difference": "Lightweight agent with memory and MCP tools"
          }
        ],
        note: "Check each project’s current documentation before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is NanoClaw free?",
            a: "The software is MIT-licensed and free. Model usage is billed by whoever you connect, and a local model has no per-token charge."
          },
          {
            q: "Does it run on Windows?",
            a: "Through WSL2, according to the README; a native Windows setup is not listed."
          },
          {
            q: "Are there known security issues?",
            a: "The project publishes advisories, including a critical one about a default database password in the OneCLI setup, fixed before 2026.11.0. Run that release or newer."
          },
          {
            q: "Is nano.me the same thing?",
            a: "No. nano.me is the maker’s hosted platform on its own servers; NanoClaw is the software you run yourself."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "NanoClaw suits people who want a readable, container-based agent in their chat apps and accept Claude or another cloud model as the easy path. A fully local setup is documented but takes manual steps and capable hardware. Before installing, decide on diagnostics, keep the egress setting in mind and run a current release."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[NanoClaw website](https://nanoclaw.dev) — product description, read 25 December 2026.",
          "[README](https://github.com/nanocoai/nanoclaw#readme) — features, accounts and data sent, read 25 December 2026.",
          "[Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) — local model setup and limits, read 25 December 2026.",
          "[Releases](https://github.com/nanocoai/nanoclaw/releases) — versions and dates, read 25 December 2026.",
          "[Security advisories](https://github.com/nanocoai/nanoclaw/security/advisories) — published issues and fixed versions, read 25 December 2026.",
          "[Privacy policy](https://nanoclaw.dev/privacy) — policy dated 1 November 2026, read 25 December 2026.",
          "[Terms of Service](https://nanoclaw.dev/terms) — terms dated 4 November 2026, read 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenClaw Review](/power-local-llm/openclaw-review) — the larger agent framework NanoClaw compares itself with.",
          "[ZeroClaw Review](/power-local-llm/zeroclaw-review) — a Rust agent runtime with approvals.",
          "[nanobot Review](/power-local-llm/nanobot-review) — a lightweight self-hosted agent.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "NanoClaw Review: Each AI Agent in Its Own Container",
      description: "NanoClaw is a free MIT agent host that runs each session in its own Docker container, with Claude by default and a documented route to local Ollama models.",
      url: "https://www.promptquorum.com/power-local-llm/nanoclaw-review",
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
      audience: {
        "@type": "Audience",
        audienceType: "People who want a self-hosted agent in their chat apps and care where the model runs and what setup reports."
      },
      about: [
        {
          "@type": "Thing",
          name: "NanoClaw"
        },
        {
          "@type": "Thing",
          name: "AI agents"
        },
        {
          "@type": "Thing",
          name: "Docker containers"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nanoclaw-review"
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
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
          name: "NanoClaw Review",
          item: "https://www.promptquorum.com/power-local-llm/nanoclaw-review"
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
    title: "NanoClaw Review: Jeder KI-Agent im eigenen Container",
    seoTitle: "NanoClaw Review: Jeder KI-Agent im eigenen Container",
    intro: "NanoClaw ist ein quelloffener Assistent, der KI-Agenten in eigenen Containern ausführt und mit Chat-Apps verbindet, gepflegt von [NanoCo](https://nanoclaw.dev).",
    metaDescription: "NanoClaw: kostenloser Agenten-Host (MIT), jede Sitzung im eigenen Docker-Container, ab Werk mit Claude, mit dokumentiertem Weg zu lokalem Ollama.",
    twitterDescription: "NanoClaw: kostenloser Agenten-Host (MIT), jede Sitzung im eigenen Docker-Container, ab Werk mit Claude, mit dokumentiertem Weg zu lokalem Ollama.",
    audience: "Alle, die einen selbst gehosteten Agenten in ihren Chat-Apps wollen und wissen möchten, wo das Modell läuft und was beim Setup gemeldet wird.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanoclaw test",
    targetKeywords: [
      "nanoclaw test",
      "nanoclaw ollama",
      "nanoclaw lokales modell",
      "nanoclaw sicherheit",
      "nanoclaw docker",
      "nanoclaw vs openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NanoClaw ist ein kostenloser Agenten-Host unter MIT-Lizenz für macOS, Linux und Windows mit WSL2, der jede Sitzung in einem Docker-Container isoliert.** Die Agenten nutzen ab Werk Claude, und das Projekt dokumentiert Wege zu lokalen Modellen über Ollama oder OpenCode.",
    quickAnswerTop: {
      de: {
        question: "Läuft NanoClaw mit einem lokalen Modell?",
        answer: "Ja. Das Projekt dokumentiert einen Weg zu Ollama und einen zweiten über OpenCode zu lokalen OpenAI-kompatiblen Servern.",
        bullets: [
          "Ein Skript installiert es aus dem geklonten Repository.",
          "Etwa 4 GB RAM für NanoClaw selbst.",
          "Ein Konto ist freiwillig."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie NanoClaw installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist NanoClaw?",
        anchor: "what-is-nanoclaw"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Einrichtung",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "So nutzen Sie es",
        anchor: "usage"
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
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Konkurrenz und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "NanoClaw ist ein kleines selbst gehostetes Programm, das Chat-Nachrichten an KI-Agenten leitet, von denen jeder in einem eigenen Container arbeitet."
          },
          {
            type: "plain-terms",
            text: "Sie schreiben Ihrem Assistenten in einer App wie Telegram oder Slack, und er arbeitet in einem abgeschotteten Bereich auf Ihrem Rechner."
          }
        ],
        items: [
          "Wartung: Die neueste stabile Version ist 2026.11.0, am 23. Dezember 2026 folgte eine Beta, und der Code wurde zuletzt am 1. Januar 2027 geändert.",
          "Lizenz und Preis: MIT und kostenlos; den Modellanbieter bezahlen Sie selbst.",
          "Kanäle: WhatsApp, Telegram, Slack, Discord, Signal, iMessage und weitere werden einzeln hinzugefügt.",
          "Anbieter: NanoCo AI Inc., dessen Bedingungen das Recht von Delaware vorsehen."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat NanoClaw nicht selbst getestet; diese Rezension beruht auf veröffentlichten Quellen. Angaben zu Isolation und Leistung stammen vom Projekt."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie NanoClaw installieren",
        content: "**Lokaler Betrieb ist möglich, aber nicht das, was der Installer liefert.**",
        items: [
          "Die Agenten laufen standardmäßig mit Claude über das Claude Agent SDK; der Wechsel zu Ollama oder einem anderen Anbieter braucht einen Skill, den ein Coding-Agent ausführt, oder manuelle Dateiänderungen.",
          "Bekannte Grenze: Laut [Ollama-Anleitung](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) liest der direkte Weg bei jeder Antwort den gesamten System-Prompt neu, sofern Sie nicht den dort beschriebenen kleinen Cache-Proxy betreiben.",
          "Vorsicht: Ohne Widerspruch gehen Diagnosedaten zu Installation und Deinstallation unter einer zufälligen ID an PostHog, Fehlermeldungen können einen von Ihnen getippten Namen enthalten; `NANOCLAW_NO_DIAGNOSTICS=1` schaltet das laut [README](https://github.com/nanocoai/nanoclaw#readme) ab.",
          "Alternativen: [OpenClaw](/de/power-local-llm/openclaw-review) für mehr Funktionsumfang, [ZeroClaw](/de/power-local-llm/zeroclaw-review) als einzelne Rust-Binärdatei, [nanobot](/de/power-local-llm/nanobot-review) als weiterer schlanker Agent."
        ]
      },
      overview: {
        id: "what-is-nanoclaw",
        title: "Was ist NanoClaw?",
        content: [
          "**NanoClaw ist ein einzelner Node-Prozess, der Nachrichten empfängt, je Sitzung einen Container startet und die Antwort in den Chat zurückschickt.** Jede Agentengruppe hat eigene Anweisungen, eigenes Gedächtnis und freigegebene Ordner.",
          "Der Anbieter stellt es als kleinere Alternative zu OpenClaw dar, die man forkt und selbst anpasst. Kanäle und zusätzliche Modellanbieter sind nicht im Kern; Skills kopieren sie in Ihr Verzeichnis."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Sie klonen das Repository und starten ein Skript, das Node, pnpm und Docker bei Bedarf installiert.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Installation",
            "So bekommen Sie es": "`git clone https://github.com/nanocoai/nanoclaw.git`, dann `bash nanoclaw.sh`"
          },
          {
            Option: "Lokales Ollama",
            "So bekommen Sie es": "Skill `/add-ollama-provider` oder die manuellen Schritte der Ollama-Anleitung"
          },
          {
            Option: "Andere lokale Server",
            "So bekommen Sie es": "`/add-opencode` für lokale OpenAI-kompatible Server"
          },
          {
            Option: "Deinstallation",
            "So bekommen Sie es": "`bash nanoclaw.sh --uninstall`"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[nanoclaw.dev](https://nanoclaw.dev)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[github.com/nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw)"
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "[nanoclaw.dev/privacy](https://nanoclaw.dev/privacy)"
          }
        ],
        note: "Geprüfte Version: 2026.11.0, die neueste stabile; 2026.12.0-beta.1 ist als Vorabversion markiert. Ein Terminal ist erforderlich, und die Skills sind für Claude Code geschrieben, Codex liest denselben Ordner."
      },
      setup: {
        id: "setup",
        title: "Einrichtung",
        content: [
          "**Die Einrichtung besteht aus Klonen und einem Skript.** Die Schritte folgen dem README."
        ],
        numberedItems: [
          "`git clone https://github.com/nanocoai/nanoclaw.git` und `cd nanoclaw`.",
          "`bash nanoclaw.sh` ausführen; fehlende Programme wie Node, pnpm und Docker werden installiert.",
          "Gewünschte Chat-Kanäle hinzufügen; jeder wird bei Bedarf installiert.",
          "Für ein lokales Modell `/add-ollama-provider` ausführen oder der Ollama-Anleitung folgen."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Voraussetzungen",
        content: [
          "**NanoClaw ist leicht; anspruchsvoll ist ein brauchbares lokales Modell.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "System",
            "Laut Quellen": "macOS oder Linux; Windows über WSL2"
          },
          {
            Punkt: "Speicher für NanoClaw",
            "Laut Quellen": "Etwa 4 GB RAM, darunter warnt das Setup"
          },
          {
            Punkt: "Speicher für den Ollama-Weg",
            "Laut Quellen": "16 GB oder mehr laut Ollama-Anleitung"
          },
          {
            Punkt: "Software",
            "Laut Quellen": "git, Node.js mit pnpm 10 oder neuer, jq und Docker"
          },
          {
            Punkt: "Modell",
            "Laut Quellen": "Konto oder Schlüssel für Claude, Codex, Cursor oder OpenCode, oder ein lokaler Server"
          }
        ],
        note: "Die Anleitung rät zu einem Modell mit zuverlässigen Werkzeugaufrufen, da der Agent Dateien liest und schreibt und Befehle ausführt."
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen beschreibt das Projekt.**"
        ],
        items: [
          "**Chat-Kanäle.** Werden bei Bedarf installiert, mehrere können gleichzeitig laufen.",
          "**Container-Isolation.** Agenten sehen nur die eingebundenen Ordner.",
          "**Zugangsdaten-Gateway.** Schlüssel bleiben im Gateway, standardmäßig OneCLI Agent Vault, statt im Container.",
          "**Geplante Aufgaben.** Einmalig oder wiederkehrend, aus dem Chat gestartet.",
          "**Webzugriff.** Suche und Abruf von Seiten.",
          "**Vorlagen.** Fertige Agenten aus einem lokalen Ordner oder einer öffentlichen Bibliothek."
        ]
      },
      usage: {
        id: "usage",
        title: "So nutzen Sie es",
        items: [
          "Dem Assistenten aus Telegram, Slack oder einem anderen verbundenen Kanal schreiben.",
          "Einmalige oder wiederkehrende Aufgaben aus dem Chat starten.",
          "Nur die Ordner einbinden, die der Agent sehen soll."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "Weniger als etwa 4 GB RAM: Das Setup warnt.",
          "Ollama antwortet langsam: Der direkte Weg liest jedes Mal den ganzen System-Prompt; der kleine Cache-Proxy aus der Anleitung vermeidet das.",
          "Der Agent erreicht Ollama nicht: wie in der Anleitung `NO_PROXY=host.docker.internal` setzen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Ihre Nachrichten gehen an den gewählten Modellanbieter und an die verbundenen Chat-Apps.** Laut README sendet NanoClaw weder Nachrichten noch Dateien oder API-Schlüssel an den Anbieter.",
          "Ein kostenloses Konto ist freiwillig. Wenn Sie es nutzen, erhält der Anbieter unter anderem E-Mail-Adresse, Host-ID, Systemangaben und beim verwalteten Slack Workspace- und Benutzer-IDs; die README listet sie einzeln auf. Ausgehender Verkehr der Agenten ist standardmäßig nicht gesperrt; `NANOCLAW_EGRESS_LOCKDOWN=true` aktiviert die Sperre."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Anbieters. Die Datenschutzerklärung deckt auch den separaten gehosteten Dienst nano.me ab, der nicht Gegenstand dieser Rezension ist."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Terminal-geübte Nutzer**, die einen Agenten in ihren Messenger-Apps wollen.",
          "**Wer eine kleine Codebasis bevorzugt**, die man lesen oder von einem Coding-Agenten erklären lassen kann.",
          "**Claude-Abonnenten oder API-Nutzer**, für die der Standardweg am wenigsten Arbeit macht."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenz und Alternativen",
        columns: [
          "App",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Deutlich größere Codebasis; laut Vergleich von NanoClaw anderes Isolationskonzept"
          },
          {
            App: "[ZeroClaw](/de/power-local-llm/zeroclaw-review)",
            "Preis / Lizenz": "Kostenlos, MIT oder Apache 2.0",
            "Wichtigster Unterschied": "Einzelne Rust-Binärdatei mit Freigaben und Sandboxen"
          },
          {
            App: "[nanobot](/de/power-local-llm/nanobot-review)",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Schlanker Agent mit Gedächtnis und MCP-Werkzeugen"
          }
        ],
        note: "Prüfen Sie vor der Wahl die aktuelle Dokumentation jedes Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist NanoClaw kostenlos?",
            a: "Die Software steht unter MIT-Lizenz und ist kostenlos. Die Modellnutzung rechnet der jeweilige Anbieter ab, ein lokales Modell hat keine Token-Gebühr."
          },
          {
            q: "Läuft es unter Windows?",
            a: "Laut README über WSL2; eine native Windows-Einrichtung ist nicht aufgeführt."
          },
          {
            q: "Gibt es bekannte Sicherheitslücken?",
            a: "Das Projekt veröffentlicht Hinweise, darunter eine kritische Lücke wegen eines Standard-Datenbankpassworts im OneCLI-Setup, behoben vor 2026.11.0. Nutzen Sie diese oder eine neuere Version."
          },
          {
            q: "Ist nano.me dasselbe?",
            a: "Nein. nano.me ist die gehostete Plattform des Anbieters auf dessen Servern; NanoClaw ist die Software, die Sie selbst betreiben."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "NanoClaw passt zu allen, die einen nachvollziehbaren, containerbasierten Agenten in ihren Chat-Apps wollen und Claude oder ein anderes Cloud-Modell als einfachen Weg akzeptieren. Ein vollständig lokaler Aufbau ist dokumentiert, verlangt aber Handarbeit und passende Hardware. Entscheiden Sie vor der Installation über die Diagnosedaten, denken Sie an die Ausgangssperre und nutzen Sie eine aktuelle Version."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[NanoClaw website](https://nanoclaw.dev) — Produktbeschreibung, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/nanocoai/nanoclaw#readme) — Funktionen, Konten und gesendete Daten, gelesen am 25. Dezember 2026.",
          "[Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) — Einrichtung lokaler Modelle und Grenzen, gelesen am 25. Dezember 2026.",
          "[Releases](https://github.com/nanocoai/nanoclaw/releases) — Versionen und Daten, gelesen am 25. Dezember 2026.",
          "[Security advisories](https://github.com/nanocoai/nanoclaw/security/advisories) — veröffentlichte Lücken und behobene Versionen, gelesen am 25. Dezember 2026.",
          "[Privacy policy](https://nanoclaw.dev/privacy) — Erklärung vom 1. November 2026, gelesen am 25. Dezember 2026.",
          "[Terms of Service](https://nanoclaw.dev/terms) — Bedingungen vom 4. November 2026, gelesen am 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenClaw im Test](/de/power-local-llm/openclaw-review) — das größere Agenten-Framework, mit dem sich NanoClaw vergleicht.",
          "[ZeroClaw im Test](/de/power-local-llm/zeroclaw-review) — eine Rust-Agentenlaufzeit mit Freigaben.",
          "[nanobot im Test](/de/power-local-llm/nanobot-review) — ein schlanker selbst gehosteter Agent.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Reseña de NanoClaw: cada agente en su propio contenedor",
    seoTitle: "Reseña de NanoClaw: cada agente en su propio contenedor",
    intro: "NanoClaw es un asistente de código abierto que ejecuta agentes de IA en sus propios contenedores y los conecta a aplicaciones de chat, mantenido por [NanoCo](https://nanoclaw.dev).",
    metaDescription: "NanoClaw: host de agentes gratuito (MIT), cada sesión en su contenedor Docker, Claude por defecto y una vía documentada hacia Ollama local.",
    twitterDescription: "NanoClaw: host de agentes gratuito (MIT), cada sesión en su contenedor Docker, Claude por defecto y una vía documentada hacia Ollama local.",
    audience: "Personas que quieren un agente autoalojado en sus apps de chat y saber dónde se ejecuta el modelo y qué informa la instalación.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanoclaw opiniones",
    targetKeywords: [
      "nanoclaw opiniones",
      "nanoclaw ollama",
      "nanoclaw modelo local",
      "nanoclaw seguridad",
      "nanoclaw docker",
      "nanoclaw vs openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NanoClaw es un anfitrión de agentes gratuito, con licencia MIT, para macOS, Linux y Windows mediante WSL2, que aísla cada sesión en un contenedor Docker.** Sus agentes usan Claude por defecto, y el proyecto documenta vías hacia modelos locales con Ollama u OpenCode.",
    quickAnswerTop: {
      es: {
        question: "¿Puede NanoClaw usar un modelo local?",
        answer: "Sí. El proyecto documenta una vía hacia Ollama y otra mediante OpenCode hacia servidores locales compatibles con OpenAI.",
        bullets: [
          "Un script lo instala desde el repositorio clonado.",
          "Unos 4 GB de RAM para NanoClaw.",
          "La cuenta es opcional."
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
        label: "Antes de instalar NanoClaw",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es NanoClaw?",
        anchor: "what-is-nanoclaw"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Configuración",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Cómo se usa",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "NanoClaw es un programa autoalojado y pequeño que dirige mensajes de chat a agentes de IA, cada uno en su propio contenedor."
          },
          {
            type: "plain-terms",
            text: "Escribes a tu asistente en una app como Telegram o Slack y trabaja en un espacio aislado de tu ordenador."
          }
        ],
        items: [
          "Mantenimiento: la última versión estable es la 2026.11.0, el 23 de diciembre de 2026 salió una beta y el código cambió por última vez el 1 de enero de 2027.",
          "Licencia y precio: MIT y gratis; el proveedor del modelo lo pagas tú.",
          "Canales: WhatsApp, Telegram, Slack, Discord, Signal, iMessage y otros se añaden uno a uno.",
          "Fabricante: NanoCo AI Inc., cuyas condiciones eligen el derecho de Delaware."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado NanoClaw en la práctica; esta reseña se basa en fuentes publicadas. Las afirmaciones sobre aislamiento y rendimiento son del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar NanoClaw",
        content: "**El uso local es posible, pero no es lo que deja el instalador.**",
        items: [
          "Los agentes usan Claude mediante el Claude Agent SDK por defecto, y pasar a Ollama u otro proveedor exige una skill ejecutada por un agente de programación o cambios manuales en archivos.",
          "Límite conocido: la [guía de Ollama](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) dice que la vía directa vuelve a leer todo el prompt de sistema en cada respuesta salvo que ejecutes el pequeño proxy de caché que incluye.",
          "Precaución: si no lo desactivas, los diagnósticos de instalación y desinstalación van a PostHog con un identificador aleatorio y los errores pueden incluir un nombre que hayas escrito; `NANOCLAW_NO_DIAGNOSTICS=1` lo apaga, según el [README](https://github.com/nanocoai/nanoclaw#readme).",
          "Alternativas: [OpenClaw](/es/power-local-llm/openclaw-review) para más funciones, [ZeroClaw](/es/power-local-llm/zeroclaw-review) como binario único en Rust, [nanobot](/es/power-local-llm/nanobot-review) como otro agente ligero."
        ]
      },
      overview: {
        id: "what-is-nanoclaw",
        title: "¿Qué es NanoClaw?",
        content: [
          "**NanoClaw es un único proceso Node que recibe mensajes, arranca un contenedor por sesión y devuelve la respuesta al chat.** Cada grupo de agentes tiene sus instrucciones, su memoria y las carpetas permitidas.",
          "El fabricante lo presenta como una alternativa más pequeña a OpenClaw que se bifurca y se adapta. Los canales y proveedores extra no están en el núcleo; las skills los copian a tu carpeta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Clonas el repositorio y ejecutas un script que instala Node, pnpm y Docker si faltan.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Instalación",
            "Cómo obtenerlo": "`git clone https://github.com/nanocoai/nanoclaw.git` y luego `bash nanoclaw.sh`"
          },
          {
            "Opción": "Ollama local",
            "Cómo obtenerlo": "Skill `/add-ollama-provider` o los pasos manuales de la guía"
          },
          {
            "Opción": "Otros servidores locales",
            "Cómo obtenerlo": "`/add-opencode` para servidores locales compatibles con OpenAI"
          },
          {
            "Opción": "Desinstalación",
            "Cómo obtenerlo": "`bash nanoclaw.sh --uninstall`"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[nanoclaw.dev](https://nanoclaw.dev)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[nanoclaw.dev/privacy](https://nanoclaw.dev/privacy)"
          }
        ],
        note: "Versión analizada: 2026.11.0, la última estable; 2026.12.0-beta.1 figura como preliminar. Se necesita terminal, y las skills están escritas para Claude Code, con Codex leyendo la misma carpeta."
      },
      setup: {
        id: "setup",
        title: "Configuración",
        content: [
          "**La instalación es clonar y ejecutar un script.** Los pasos siguen el README."
        ],
        numberedItems: [
          "`git clone https://github.com/nanocoai/nanoclaw.git` y `cd nanoclaw`.",
          "Ejecuta `bash nanoclaw.sh`; instala Node, pnpm y Docker si faltan.",
          "Añade los canales de chat que quieras; cada uno se instala cuando se necesita.",
          "Para un modelo local, ejecuta `/add-ollama-provider` o sigue la guía de Ollama."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**NanoClaw es ligero; lo exigente es un modelo local capaz.**"
        ],
        columns: [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Aspecto: "Sistema",
            "Qué dicen las fuentes": "macOS o Linux; Windows mediante WSL2"
          },
          {
            Aspecto: "Memoria para NanoClaw",
            "Qué dicen las fuentes": "Unos 4 GB de RAM; la instalación avisa por debajo"
          },
          {
            Aspecto: "Memoria para la vía Ollama",
            "Qué dicen las fuentes": "16 GB o más, según la guía de Ollama"
          },
          {
            Aspecto: "Software",
            "Qué dicen las fuentes": "git, Node.js con pnpm 10 o posterior, jq y Docker"
          },
          {
            Aspecto: "Modelo",
            "Qué dicen las fuentes": "Cuenta o clave de Claude, Codex, Cursor u OpenCode, o un servidor local"
          }
        ],
        note: "La guía aconseja un modelo que maneje bien las llamadas a herramientas, porque el agente lee y escribe archivos y ejecuta comandos."
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**El proyecto describe estas funciones.**"
        ],
        items: [
          "**Canales de chat.** Se instalan bajo demanda y pueden funcionar varios a la vez.",
          "**Aislamiento en contenedores.** Los agentes solo ven las carpetas montadas.",
          "**Pasarela de credenciales.** Las claves quedan en una pasarela, por defecto OneCLI Agent Vault, y no en el contenedor.",
          "**Tareas programadas.** Puntuales o periódicas, lanzadas desde el chat.",
          "**Acceso web.** Búsqueda y lectura de páginas.",
          "**Plantillas.** Agentes preparados desde una carpeta local o una biblioteca pública."
        ]
      },
      usage: {
        id: "usage",
        title: "Cómo se usa",
        items: [
          "Escribe al asistente desde Telegram, Slack u otro canal conectado.",
          "Inicia desde el chat una tarea puntual o recurrente.",
          "Monta solo las carpetas que el agente deba ver."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "Menos de unos 4 GB de RAM: la instalación avisa.",
          "Ollama responde despacio: la vía directa relee todo el prompt de sistema; el pequeño proxy de caché de la guía lo evita.",
          "El agente no llega a Ollama: define `NO_PROXY=host.docker.internal`, como en la guía."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Tus mensajes van al proveedor de modelos que elijas y a las apps de chat que conectes.** El README afirma que NanoClaw nunca envía mensajes, archivos ni claves API al fabricante.",
          "La cuenta gratuita es opcional. Si la usas, el fabricante recibe datos como tu correo, un identificador del equipo, información del sistema y, con Slack gestionado, identificadores de espacio y usuario; el README los enumera. El tráfico saliente de los agentes no se bloquea por defecto; `NANOCLAW_EGRESS_LOCKDOWN=true` activa el bloqueo."
        ],
        callouts: [
          {
            type: "note",
            text: "Son afirmaciones del desarrollador. La política de privacidad también cubre el servicio alojado nano.me, que no es el software analizado aquí."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios cómodos con la terminal** que quieren un agente en sus apps de mensajería.",
          "**Quien prefiere un código pequeño** que pueda leer o pedir que un agente le explique.",
          "**Suscriptores o usuarios de la API de Claude**, para quienes la vía por defecto requiere menos trabajo."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Código mucho mayor; aislamiento distinto según la comparación de NanoClaw"
          },
          {
            App: "[ZeroClaw](/es/power-local-llm/zeroclaw-review)",
            "Precio / licencia": "Gratis, MIT o Apache 2.0",
            "Diferencia principal": "Binario único en Rust con aprobaciones y sandboxes"
          },
          {
            App: "[nanobot](/es/power-local-llm/nanobot-review)",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Agente ligero con memoria y herramientas MCP"
          }
        ],
        note: "Consulta la documentación actual de cada proyecto antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿NanoClaw es gratis?",
            a: "El software tiene licencia MIT y es gratuito. El uso del modelo lo cobra quien conectes, y un modelo local no tiene coste por token."
          },
          {
            q: "¿Funciona en Windows?",
            a: "Mediante WSL2, según el README; no se indica una instalación nativa."
          },
          {
            q: "¿Hay problemas de seguridad conocidos?",
            a: "El proyecto publica avisos, entre ellos uno crítico sobre una contraseña por defecto de la base de datos en la instalación de OneCLI, corregido antes de 2026.11.0. Usa esa versión o una posterior."
          },
          {
            q: "¿Es lo mismo que nano.me?",
            a: "No. nano.me es la plataforma alojada del fabricante en sus servidores; NanoClaw es el software que ejecutas tú."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "NanoClaw encaja con quien quiere un agente comprensible, basado en contenedores, en sus apps de chat y acepta Claude u otro modelo en la nube como vía fácil. La instalación totalmente local está documentada, pero pide pasos manuales y hardware suficiente. Antes de instalar, decide sobre los diagnósticos, ten presente el bloqueo de salida y usa una versión actual."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[NanoClaw website](https://nanoclaw.dev) — descripción del producto, leído el 25 de diciembre de 2026.",
          "[README](https://github.com/nanocoai/nanoclaw#readme) — funciones, cuentas y datos enviados, leído el 25 de diciembre de 2026.",
          "[Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) — configuración de modelos locales y límites, leído el 25 de diciembre de 2026.",
          "[Releases](https://github.com/nanocoai/nanoclaw/releases) — versiones y fechas, leído el 25 de diciembre de 2026.",
          "[Security advisories](https://github.com/nanocoai/nanoclaw/security/advisories) — avisos publicados y versiones corregidas, leído el 25 de diciembre de 2026.",
          "[Privacy policy](https://nanoclaw.dev/privacy) — política del 1 de noviembre de 2026, leída el 25 de diciembre de 2026.",
          "[Terms of Service](https://nanoclaw.dev/terms) — condiciones del 4 de noviembre de 2026, leídas el 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de OpenClaw](/es/power-local-llm/openclaw-review) — el framework de agentes más grande con el que NanoClaw se compara.",
          "[Análisis de ZeroClaw](/es/power-local-llm/zeroclaw-review) — un entorno de agentes en Rust con aprobaciones.",
          "[Análisis de nanobot](/es/power-local-llm/nanobot-review) — un agente autoalojado ligero.",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Avis sur NanoClaw : chaque agent dans son conteneur",
    seoTitle: "Avis sur NanoClaw : chaque agent dans son conteneur",
    intro: "NanoClaw est un assistant open source qui exécute des agents d’IA dans leurs propres conteneurs et les relie à des messageries, maintenu par [NanoCo](https://nanoclaw.dev).",
    metaDescription: "NanoClaw : hôte d’agents gratuit (MIT), chaque session dans son conteneur Docker, Claude par défaut et une voie documentée vers Ollama en local.",
    twitterDescription: "NanoClaw : hôte d’agents gratuit (MIT), chaque session dans son conteneur Docker, Claude par défaut et une voie documentée vers Ollama en local.",
    audience: "Les personnes qui veulent un agent auto-hébergé dans leurs messageries et savoir où tourne le modèle et ce que l’installation transmet.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test nanoclaw",
    targetKeywords: [
      "test nanoclaw",
      "nanoclaw ollama",
      "nanoclaw modèle local",
      "nanoclaw sécurité",
      "nanoclaw docker",
      "nanoclaw vs openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NanoClaw est un hôte d’agents gratuit sous licence MIT pour macOS, Linux et Windows via WSL2, qui isole chaque session dans un conteneur Docker.** Ses agents utilisent Claude par défaut, et le projet documente des voies vers des modèles locaux via Ollama ou OpenCode.",
    quickAnswerTop: {
      fr: {
        question: "NanoClaw peut-il fonctionner avec un modèle local ?",
        answer: "Oui. Le projet documente un chemin vers Ollama et un second, via OpenCode, vers des serveurs locaux compatibles OpenAI.",
        bullets: [
          "Un script l’installe depuis le dépôt cloné.",
          "Environ 4 Go de RAM pour NanoClaw.",
          "Le compte est facultatif."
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
        label: "Avant d’installer NanoClaw",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que NanoClaw ?",
        anchor: "what-is-nanoclaw"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Comment l’utiliser",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Circulation des données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui s’adresse l’outil",
        anchor: "who-should-use"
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
        label: "À lire aussi",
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
            text: "NanoClaw est un petit programme auto-hébergé qui achemine des messages vers des agents d’IA, chacun dans son conteneur."
          },
          {
            type: "plain-terms",
            text: "Vous écrivez à votre assistant dans Telegram ou Slack, et il travaille dans un espace cloisonné de votre ordinateur."
          }
        ],
        items: [
          "Maintenance : la dernière version stable est la 2026.11.0, une bêta a suivi le 23 décembre 2026 et le code a été modifié pour la dernière fois le 1er janvier 2027.",
          "Licence et prix : MIT et gratuit ; vous réglez vous-même le fournisseur de modèles.",
          "Canaux : WhatsApp, Telegram, Slack, Discord, Signal, iMessage et d’autres s’ajoutent un par un.",
          "Éditeur : NanoCo AI Inc., dont les conditions retiennent le droit du Delaware."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé NanoClaw en pratique ; cet article repose sur des sources publiées. Les affirmations sur l’isolation et les performances viennent du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer NanoClaw",
        content: "**L’usage local est possible, mais ce n’est pas ce que produit l’installateur.**",
        items: [
          "Les agents utilisent Claude via le Claude Agent SDK par défaut ; passer à Ollama ou à un autre fournisseur exige une skill lancée par un agent de code ou des modifications manuelles de fichiers.",
          "Limite connue : le [guide Ollama](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) indique que la voie directe relit tout le prompt système à chaque réponse, sauf avec le petit proxy de cache qu’il fournit.",
          "Prudence : sans désactivation, les diagnostics d’installation et de désinstallation partent vers PostHog sous un identifiant aléatoire et les messages d’erreur peuvent contenir un nom saisi ; `NANOCLAW_NO_DIAGNOSTICS=1` les coupe, selon le [README](https://github.com/nanocoai/nanoclaw#readme).",
          "Alternatives : [OpenClaw](/fr/power-local-llm/openclaw-review) pour plus de fonctions, [ZeroClaw](/fr/power-local-llm/zeroclaw-review) en binaire Rust unique, [nanobot](/fr/power-local-llm/nanobot-review) comme autre agent léger."
        ]
      },
      overview: {
        id: "what-is-nanoclaw",
        title: "Qu’est-ce que NanoClaw ?",
        content: [
          "**NanoClaw est un unique processus Node qui reçoit les messages, démarre un conteneur par session et renvoie la réponse dans la conversation.** Chaque groupe d’agents garde ses instructions, sa mémoire et ses dossiers autorisés.",
          "L’éditeur le présente comme une alternative plus petite à OpenClaw, que l’on duplique et adapte. Les canaux et fournisseurs supplémentaires ne sont pas dans le cœur ; des skills les copient dans votre dossier."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Vous clonez le dépôt et lancez un script qui installe Node, pnpm et Docker s’ils manquent.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Installation",
            "Comment l’obtenir": "`git clone https://github.com/nanocoai/nanoclaw.git` puis `bash nanoclaw.sh`"
          },
          {
            Option: "Ollama local",
            "Comment l’obtenir": "Skill `/add-ollama-provider` ou les étapes manuelles du guide"
          },
          {
            Option: "Autres serveurs locaux",
            "Comment l’obtenir": "`/add-opencode` pour les serveurs locaux compatibles OpenAI"
          },
          {
            Option: "Désinstallation",
            "Comment l’obtenir": "`bash nanoclaw.sh --uninstall`"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[nanoclaw.dev](https://nanoclaw.dev)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[nanoclaw.dev/privacy](https://nanoclaw.dev/privacy)"
          }
        ],
        note: "Version examinée : 2026.11.0, la dernière stable ; 2026.12.0-beta.1 est marquée comme préversion. Un terminal est nécessaire, et les skills sont écrites pour Claude Code, Codex lisant le même dossier."
      },
      setup: {
        id: "setup",
        title: "Configuration",
        content: [
          "**L’installation se résume à cloner et lancer un script.** Les étapes suivent le README."
        ],
        numberedItems: [
          "`git clone https://github.com/nanocoai/nanoclaw.git` puis `cd nanoclaw`.",
          "Lancez `bash nanoclaw.sh` ; Node, pnpm et Docker sont installés s’ils manquent.",
          "Ajoutez les canaux de discussion voulus ; chacun s’installe à la demande.",
          "Pour un modèle local, lancez `/add-ollama-provider` ou suivez le guide Ollama."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**NanoClaw est léger ; l’exigence vient d’un modèle local capable.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système",
            "Ce que disent les sources": "macOS ou Linux ; Windows via WSL2"
          },
          {
            "Élément": "Mémoire pour NanoClaw",
            "Ce que disent les sources": "Environ 4 Go de RAM, l’installation avertit en dessous"
          },
          {
            "Élément": "Mémoire pour la voie Ollama",
            "Ce que disent les sources": "16 Go ou plus, selon le guide Ollama"
          },
          {
            "Élément": "Logiciels",
            "Ce que disent les sources": "git, Node.js avec pnpm 10 ou plus, jq et Docker"
          },
          {
            "Élément": "Modèle",
            "Ce que disent les sources": "Compte ou clé Claude, Codex, Cursor ou OpenCode, ou serveur local"
          }
        ],
        note: "Le guide conseille un modèle fiable pour les appels d’outils, car l’agent lit et écrit des fichiers et lance des commandes."
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Le projet décrit ces fonctions.**"
        ],
        items: [
          "**Canaux de discussion.** Installés à la demande, plusieurs peuvent tourner ensemble.",
          "**Isolation par conteneurs.** Les agents ne voient que les dossiers montés.",
          "**Passerelle d’identifiants.** Les clés restent dans une passerelle, OneCLI Agent Vault par défaut, et non dans le conteneur.",
          "**Tâches planifiées.** Ponctuelles ou récurrentes, lancées depuis la messagerie.",
          "**Accès au web.** Recherche et lecture de pages.",
          "**Modèles d’agents.** Agents prêts depuis un dossier local ou une bibliothèque publique."
        ]
      },
      usage: {
        id: "usage",
        title: "Comment l’utiliser",
        items: [
          "Écrivez à l’assistant depuis Telegram, Slack ou un autre canal connecté.",
          "Lancez une tâche ponctuelle ou récurrente depuis la discussion.",
          "Ne montez que les dossiers que l’agent doit voir."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "Moins d’environ 4 Go de RAM : l’installation affiche un avertissement.",
          "Les réponses d’Ollama sont lentes : la voie directe relit tout le prompt système, ce qu’évite le petit proxy de cache du guide.",
          "L’agent n’atteint pas Ollama : définissez `NO_PROXY=host.docker.internal`, comme dans le guide."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Circulation des données et confidentialité",
        content: [
          "**Vos messages vont au fournisseur de modèles choisi et aux messageries reliées.** Le README affirme que NanoClaw n’envoie jamais vos messages, fichiers ou clés API à l’éditeur.",
          "Le compte gratuit est facultatif. Si vous l’utilisez, l’éditeur reçoit notamment votre adresse e-mail, un identifiant de machine, des informations système et, pour Slack géré, les identifiants d’espace et d’utilisateur ; le README les énumère. Le trafic sortant des agents n’est pas bloqué par défaut ; `NANOCLAW_EGRESS_LOCKDOWN=true` l’active."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’éditeur. La politique de confidentialité couvre aussi le service hébergé distinct nano.me, qui n’est pas le logiciel présenté ici."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s’adresse l’outil",
        items: [
          "**Les personnes à l’aise en terminal** qui veulent un agent dans leurs messageries.",
          "**Ceux qui préfèrent un petit code** qu’ils peuvent lire ou faire expliquer par un agent.",
          "**Les abonnés ou utilisateurs de l’API Claude**, pour qui la voie par défaut demande le moins d’efforts."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Code bien plus vaste ; isolation différente selon la comparaison de NanoClaw"
          },
          {
            Application: "[ZeroClaw](/fr/power-local-llm/zeroclaw-review)",
            "Prix / licence": "Gratuit, MIT ou Apache 2.0",
            "Différence principale": "Binaire Rust unique avec validations et bacs à sable"
          },
          {
            Application: "[nanobot](/fr/power-local-llm/nanobot-review)",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Agent léger avec mémoire et outils MCP"
          }
        ],
        note: "Consultez la documentation actuelle de chaque projet avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "NanoClaw est-il gratuit ?",
            a: "Le logiciel est sous licence MIT et gratuit. L’usage du modèle est facturé par le fournisseur connecté ; un modèle local n’a pas de coût par jeton."
          },
          {
            q: "Fonctionne-t-il sous Windows ?",
            a: "Via WSL2 d’après le README ; aucune installation native n’est indiquée."
          },
          {
            q: "Y a-t-il des failles connues ?",
            a: "Le projet publie des avis, dont un critique sur un mot de passe de base de données par défaut dans l’installation OneCLI, corrigé avant 2026.11.0. Utilisez cette version ou une plus récente."
          },
          {
            q: "nano.me est-il la même chose ?",
            a: "Non. nano.me est la plateforme hébergée de l’éditeur sur ses serveurs ; NanoClaw est le logiciel que vous exécutez."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "NanoClaw convient à qui veut un agent lisible, fondé sur des conteneurs, dans ses messageries et accepte Claude ou un autre modèle cloud comme voie simple. L’installation entièrement locale est documentée mais demande des manipulations et un matériel adapté. Avant d’installer, décidez pour les diagnostics, pensez au blocage sortant et prenez une version récente."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[NanoClaw website](https://nanoclaw.dev) — description du produit, lu le 25 décembre 2026.",
          "[README](https://github.com/nanocoai/nanoclaw#readme) — fonctions, comptes et données envoyées, lu le 25 décembre 2026.",
          "[Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) — mise en place d’un modèle local et limites, lu le 25 décembre 2026.",
          "[Releases](https://github.com/nanocoai/nanoclaw/releases) — versions et dates, lu le 25 décembre 2026.",
          "[Security advisories](https://github.com/nanocoai/nanoclaw/security/advisories) — avis publiés et versions corrigées, lus le 25 décembre 2026.",
          "[Privacy policy](https://nanoclaw.dev/privacy) — politique du 1er novembre 2026, lue le 25 décembre 2026.",
          "[Terms of Service](https://nanoclaw.dev/terms) — conditions du 4 novembre 2026, lues le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test d’OpenClaw](/fr/power-local-llm/openclaw-review) — le framework d’agents plus vaste auquel NanoClaw se compare.",
          "[Test de ZeroClaw](/fr/power-local-llm/zeroclaw-review) — un moteur d’agents en Rust avec validations.",
          "[Test de nanobot](/fr/power-local-llm/nanobot-review) — un agent auto-hébergé léger.",
          "[Annuaire des logiciels pour LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "NanoClawレビュー：AIエージェントを個別コンテナで",
    seoTitle: "NanoClawレビュー：AIエージェントを個別コンテナで",
    intro: "",
    metaDescription: "NanoClawは無料のMITライセンスのエージェントホスト。セッションごとに専用のDockerコンテナで動き、標準はClaude、ローカルOllamaへの手順も公開。",
    twitterDescription: "NanoClawは無料のMITライセンスのエージェントホスト。セッションごとに専用のDockerコンテナで動き、標準はClaude、ローカルOllamaへの手順も公開。",
    audience: "チャットアプリで使うセルフホスト型エージェントを探し、モデルの実行場所と送信内容を確認したい人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanoclaw レビュー",
    targetKeywords: [
      "nanoclaw レビュー",
      "nanoclaw ollama",
      "nanoclaw ローカルモデル",
      "nanoclaw セキュリティ",
      "nanoclaw docker",
      "nanoclaw openclaw 比較"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NanoClawはMITライセンスの無料エージェント基盤で、macOS、Linux、WSL2経由のWindowsに対応し、セッションごとにDockerコンテナで隔離します。**エージェントは標準でClaudeを呼び出し、OllamaやOpenCode経由でローカルモデルを使う手順も公開されています。",
    quickAnswerTop: {
      ja: {
        question: "NanoClawはローカルモデルで使えますか。",
        answer: "使えます。Ollamaへの接続手順と、OpenCode経由でOpenAI互換のローカルサーバーにつなぐ方法が文書化されています。",
        bullets: [
          "クローンしたリポジトリのスクリプトで導入します。",
          "NanoClaw本体には約4GBのRAMが必要です。",
          "アカウントは任意です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "NanoClawを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "NanoClawとは",
        anchor: "what-is-nanoclaw"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "セットアップ",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方",
        anchor: "usage"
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
        label: "向いている人",
        anchor: "who-should-use"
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
        label: "まとめ",
        anchor: "verdict"
      },
      {
        label: "情報源",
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
            text: "NanoClawは、チャットの投稿をAIエージェントに振り分ける小型のセルフホストプログラムで、各エージェントは専用コンテナで動きます。"
          },
          {
            type: "plain-terms",
            text: "TelegramやSlackでアシスタントに話しかけると、自分のPC内の区切られた領域で作業します。"
          }
        ],
        items: [
          "メンテナンス：最新の安定版は2026.11.0です。2026年12月23日にベータ版が出て、コードは2027年1月1日に最後に変更されました。",
          "ライセンスと価格：MITで無料。モデル提供元への支払いは利用者負担です。",
          "対応チャネル：WhatsApp、Telegram、Slack、Discord、Signal、iMessageなどを個別に追加します。",
          "開発元：NanoCo AI Inc.。利用規約はデラウェア州法を準拠法としています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはNanoClawを実機で検証していません。このレビューは公開情報に基づいています。分離性や性能に関する記述はプロジェクト自身によるものです。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "NanoClawを導入する前に",
        content: "**ローカル利用は可能ですが、インストーラーの初期状態ではありません。**",
        items: [
          "エージェントは標準でClaude Agent SDK経由のClaudeを使い、Ollamaなどへの切り替えにはコーディングエージェントで実行するスキルか、ファイルの手作業の変更が必要です。",
          "既知の制限：[Ollamaの手順書](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md)によると、直接接続では付属の小さなキャッシュ用プロキシを使わない限り、返信のたびにシステムプロンプト全体を読み直します。",
          "注意点：無効にしない限り、導入と削除の診断情報がランダムなIDでPostHogに送られ、エラー文には入力した名前が含まれる場合があります。[README](https://github.com/nanocoai/nanoclaw#readme)によると`NANOCLAW_NO_DIAGNOSTICS=1`で停止できます。",
          "代替手段：機能の多さなら[OpenClaw](/ja/power-local-llm/openclaw-review)、Rust単一バイナリなら[ZeroClaw](/ja/power-local-llm/zeroclaw-review)、別の軽量エージェントなら[nanobot](/ja/power-local-llm/nanobot-review)があります。"
        ]
      },
      overview: {
        id: "what-is-nanoclaw",
        title: "NanoClawとは",
        content: [
          "**NanoClawは単一のNodeプロセスで、投稿を受け取り、セッションごとにコンテナを起動して返信をチャットに戻します。** エージェントグループごとに指示、記憶、許可したフォルダーを持ちます。",
          "開発元は、フォークして自分向けに直す、OpenClawより小さな代替と説明しています。チャネルや追加のモデル提供元は本体に含まれず、スキルが手元にコピーします。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**リポジトリをクローンしてスクリプトを実行します。Node、pnpm、Dockerが無ければ導入されます。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "導入",
            "入手方法": "`git clone https://github.com/nanocoai/nanoclaw.git`の後に`bash nanoclaw.sh`"
          },
          {
            "項目": "ローカルOllama",
            "入手方法": "スキル`/add-ollama-provider`、または手順書の手作業"
          },
          {
            "項目": "その他のローカルサーバー",
            "入手方法": "`/add-opencode`でOpenAI互換サーバーに接続"
          },
          {
            "項目": "削除",
            "入手方法": "`bash nanoclaw.sh --uninstall`"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[nanoclaw.dev](https://nanoclaw.dev)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[nanoclaw.dev/privacy](https://nanoclaw.dev/privacy)"
          }
        ],
        note: "確認したのは最新の安定版2026.11.0で、2026.12.0-beta.1はプレリリースです。ターミナル操作が必要で、スキルはClaude Code向けに書かれ、Codexも同じフォルダーを読みます。"
      },
      setup: {
        id: "setup",
        title: "セットアップ",
        content: [
          "**導入はクローンしてスクリプトを1つ実行するだけです。** 手順はREADMEに沿っています。"
        ],
        numberedItems: [
          "`git clone https://github.com/nanocoai/nanoclaw.git` の後、`cd nanoclaw` します。",
          "`bash nanoclaw.sh` を実行します。Node、pnpm、Dockerがなければ自動で入ります。",
          "使いたいチャットの接続先を追加します。必要なものだけが導入されます。",
          "ローカルモデルを使う場合は `/add-ollama-provider` を実行するか、Ollamaの手順書に従います。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**NanoClaw自体は軽量で、負荷が大きいのは実用的なローカルモデルです。**"
        ],
        columns: [
          "条件",
          "情報源の記載"
        ],
        rows: [
          {
            "条件": "対応OS",
            "情報源の記載": "macOSまたはLinux。WindowsはWSL2経由"
          },
          {
            "条件": "本体のメモリ",
            "情報源の記載": "約4GBのRAM。下回ると導入時に警告"
          },
          {
            "条件": "Ollama利用時のメモリ",
            "情報源の記載": "手順書では16GB以上"
          },
          {
            "条件": "必要なソフト",
            "情報源の記載": "git、Node.jsとpnpm 10以降、jq、Docker"
          },
          {
            "条件": "モデル",
            "情報源の記載": "Claude、Codex、Cursor、OpenCodeのアカウントかキー、またはローカルサーバー"
          }
        ],
        note: "エージェントはファイルの読み書きやコマンド実行をするため、手順書はツール呼び出しが安定したモデルを勧めています。"
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**次の機能はプロジェクトが説明しているものです。**"
        ],
        items: [
          "**チャットチャネル。** 必要なものだけ追加し、複数を同時に使えます。",
          "**コンテナ隔離。** エージェントはマウントしたフォルダーしか見えません。",
          "**認証情報ゲートウェイ。** キーはコンテナではなく、標準ではOneCLIのAgent Vaultに置かれます。",
          "**予約タスク。** 単発や定期の作業をチャットから指示できます。",
          "**Webアクセス。** 検索とページ取得に対応します。",
          "**テンプレート。** ローカルフォルダーや公開ライブラリから用意済みのエージェントを作れます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方",
        items: [
          "TelegramやSlackなど接続したチャンネルからアシスタントに話しかけます。",
          "チャットから単発または定期のタスクを開始します。",
          "エージェントに見せたいフォルダーだけをマウントします。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "RAMが約4 GB未満の場合、セットアップが警告します。",
          "Ollamaの応答が遅い：直接接続は毎回システムプロンプト全体を読み直します。手順書の小さなキャッシュプロキシで回避できます。",
          "エージェントがOllamaに接続できない：手順書どおり `NO_PROXY=host.docker.internal` を設定します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**投稿内容は、選んだモデル提供元と接続したチャットアプリに送られます。** READMEは、投稿、ファイル、APIキーを開発元に送ることはないと述べています。",
          "無料アカウントは任意です。利用すると、メールアドレス、ホストID、システム情報、管理型Slackではワークスペースとユーザーの IDなどが開発元に渡り、READMEに一覧があります。エージェントの外向き通信は標準では遮断されず、`NANOCLAW_EGRESS_LOCKDOWN=true`で有効になります。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の記述です。プライバシーポリシーは別のホスト型サービスnano.meも対象にしていますが、本記事で扱うソフトウェアではありません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**ターミナルに慣れていて、メッセージアプリでエージェントを使いたい人。**",
          "**読める規模のコードや、エージェントに説明させられるコードを好む人。**",
          "**Claudeの契約やAPIがあり、標準の方法を手間なく使いたい人。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "コード規模がはるかに大きく、NanoClawの比較では隔離方式が異なる"
          },
          {
            "アプリ": "[ZeroClaw](/ja/power-local-llm/zeroclaw-review)",
            "価格・ライセンス": "無料・MITまたはApache 2.0",
            "主な違い": "承認とサンドボックスを備えたRust単一バイナリ"
          },
          {
            "アプリ": "[nanobot](/ja/power-local-llm/nanobot-review)",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "記憶とMCPツールを持つ軽量エージェント"
          }
        ],
        note: "選ぶ前に各プロジェクトの最新の文書を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "NanoClawは無料ですか。",
            a: "ソフトはMITライセンスで無料です。モデル利用料は接続先が請求し、ローカルモデルならトークン課金はありません。"
          },
          {
            q: "Windowsで動きますか。",
            a: "READMEによるとWSL2経由です。ネイティブ版の手順は示されていません。"
          },
          {
            q: "既知の脆弱性はありますか。",
            a: "OneCLI導入時のデータベース標準パスワードに関する重大なものを含め、情報が公開されています。2026.11.0より前に修正済みのため、同版以降を使ってください。"
          },
          {
            q: "nano.meと同じですか。",
            a: "違います。nano.meは開発元のサーバーで動くホスト型サービスで、NanoClawは自分で動かすソフトです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "NanoClawは、中身を追えるコンテナ型エージェントをチャットアプリで使いたく、手軽な方法としてClaudeなどのクラウドモデルを受け入れる人に向きます。完全なローカル構成は文書化されていますが、手作業と相応のハードウェアが必要です。導入前に診断送信の可否を決め、外向き通信の設定を意識し、最新版を使ってください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[NanoClaw website](https://nanoclaw.dev) — 製品説明。2026年12月25日確認。",
          "[README](https://github.com/nanocoai/nanoclaw#readme) — 機能、アカウント、送信データ。2026年12月25日確認。",
          "[Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) — ローカルモデルの設定と制限。2026年12月25日確認。",
          "[Releases](https://github.com/nanocoai/nanoclaw/releases) — バージョンと日付。2026年12月25日確認。",
          "[Security advisories](https://github.com/nanocoai/nanoclaw/security/advisories) — 公開済みの問題と修正版。2026年12月25日確認。",
          "[Privacy policy](https://nanoclaw.dev/privacy) — 2026年11月1日付のポリシー。2026年12月25日確認。",
          "[Terms of Service](https://nanoclaw.dev/terms) — 2026年11月4日付の規約。2026年12月25日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — NanoClawが比較対象にする大型のエージェント基盤。",
          "[ZeroClawレビュー](/ja/power-local-llm/zeroclaw-review) — 承認機能を備えたRust製エージェント実行環境。",
          "[nanobotレビュー](/ja/power-local-llm/nanobot-review) — 軽量なセルフホスト型エージェント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。"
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
    title: "NanoClaw em análise: cada agente no próprio contêiner",
    seoTitle: "NanoClaw em análise: cada agente no próprio contêiner",
    intro: "NanoClaw é um assistente de código aberto que executa agentes de IA em contêineres próprios e os conecta a aplicativos de conversa, mantido pela [NanoCo](https://nanoclaw.dev).",
    metaDescription: "NanoClaw: host de agentes gratuito (MIT), cada sessão em seu contêiner Docker, Claude por padrão e um caminho documentado até o Ollama local.",
    twitterDescription: "NanoClaw: host de agentes gratuito (MIT), cada sessão em seu contêiner Docker, Claude por padrão e um caminho documentado até o Ollama local.",
    audience: "Quem quer um agente auto-hospedado nos apps de conversa e saber onde o modelo roda e o que a instalação informa.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanoclaw análise",
    targetKeywords: [
      "nanoclaw análise",
      "nanoclaw ollama",
      "nanoclaw modelo local",
      "nanoclaw segurança",
      "nanoclaw docker",
      "nanoclaw vs openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NanoClaw é um hospedeiro de agentes gratuito, sob licença MIT, para macOS, Linux e Windows via WSL2, que isola cada sessão em um contêiner Docker.** Os agentes usam o Claude por padrão, e o projeto documenta caminhos para modelos locais via Ollama ou OpenCode.",
    quickAnswerTop: {
      pt: {
        question: "O NanoClaw funciona com um modelo local?",
        answer: "Sim. O projeto documenta um caminho para o Ollama e outro, via OpenCode, para servidores locais compatíveis com OpenAI.",
        bullets: [
          "Um script instala a partir do repositório clonado.",
          "Cerca de 4 GB de RAM para o NanoClaw.",
          "A conta é opcional."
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
        label: "Antes de instalar o NanoClaw",
        anchor: "before-you-install"
      },
      {
        label: "O que é o NanoClaw?",
        anchor: "what-is-nanoclaw"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Configuração",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Como usar",
        anchor: "usage"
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
        label: "Para quem é",
        anchor: "who-should-use"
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
        label: "Leia também",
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
            text: "NanoClaw é um pequeno programa auto-hospedado que encaminha mensagens a agentes de IA, cada um no seu contêiner."
          },
          {
            type: "plain-terms",
            text: "Você escreve ao assistente em um app como Telegram ou Slack, e ele trabalha em um espaço isolado do seu computador."
          }
        ],
        items: [
          "Manutenção: a versão estável mais recente é a 2026.11.0, uma beta saiu em 23 de dezembro de 2026 e o código foi alterado pela última vez em 1º de janeiro de 2027.",
          "Licença e preço: MIT e gratuito; o provedor do modelo é pago por você.",
          "Canais: WhatsApp, Telegram, Slack, Discord, Signal, iMessage e outros são adicionados um a um.",
          "Fabricante: NanoCo AI Inc., cujos termos adotam a lei de Delaware."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o NanoClaw na prática; esta análise se baseia em fontes publicadas. As afirmações sobre isolamento e desempenho são do próprio projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o NanoClaw",
        content: "**O uso local é possível, mas não é o que o instalador entrega.**",
        items: [
          "Os agentes usam o Claude pelo Claude Agent SDK por padrão, e mudar para o Ollama ou outro provedor exige uma skill executada por um agente de programação ou alterações manuais em arquivos.",
          "Limite conhecido: o [guia do Ollama](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) diz que o caminho direto relê todo o prompt de sistema a cada resposta, a menos que você rode o pequeno proxy de cache que ele fornece.",
          "Cuidado: sem desativar, diagnósticos de instalação e desinstalação vão para o PostHog com um identificador aleatório, e mensagens de erro podem conter um nome digitado; `NANOCLAW_NO_DIAGNOSTICS=1` desliga isso, segundo o [README](https://github.com/nanocoai/nanoclaw#readme).",
          "Alternativas: [OpenClaw](/pt/power-local-llm/openclaw-review) para mais recursos, [ZeroClaw](/pt/power-local-llm/zeroclaw-review) como binário único em Rust, [nanobot](/pt/power-local-llm/nanobot-review) como outro agente leve."
        ]
      },
      overview: {
        id: "what-is-nanoclaw",
        title: "O que é o NanoClaw?",
        content: [
          "**NanoClaw é um único processo Node que recebe mensagens, inicia um contêiner por sessão e devolve a resposta à conversa.** Cada grupo de agentes tem instruções, memória e pastas permitidas próprias.",
          "O fabricante o apresenta como alternativa menor ao OpenClaw, que você bifurca e adapta. Canais e provedores extras não estão no núcleo; skills os copiam para a sua pasta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Você clona o repositório e roda um script que instala Node, pnpm e Docker se faltarem.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Instalação",
            "Como obter": "`git clone https://github.com/nanocoai/nanoclaw.git` e depois `bash nanoclaw.sh`"
          },
          {
            "Opção": "Ollama local",
            "Como obter": "Skill `/add-ollama-provider` ou os passos manuais do guia"
          },
          {
            "Opção": "Outros servidores locais",
            "Como obter": "`/add-opencode` para servidores locais compatíveis com OpenAI"
          },
          {
            "Opção": "Desinstalação",
            "Como obter": "`bash nanoclaw.sh --uninstall`"
          },
          {
            "Opção": "Site",
            "Como obter": "[nanoclaw.dev](https://nanoclaw.dev)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[nanoclaw.dev/privacy](https://nanoclaw.dev/privacy)"
          }
        ],
        note: "Versão analisada: 2026.11.0, a estável mais recente; a 2026.12.0-beta.1 é marcada como pré-lançamento. É preciso usar o terminal, e as skills são escritas para o Claude Code, com o Codex lendo a mesma pasta."
      },
      setup: {
        id: "setup",
        title: "Configuração",
        content: [
          "**A instalação é clonar e executar um script.** Os passos seguem o README."
        ],
        numberedItems: [
          "`git clone https://github.com/nanocoai/nanoclaw.git` e `cd nanoclaw`.",
          "Execute `bash nanoclaw.sh`; Node, pnpm e Docker são instalados se faltarem.",
          "Adicione os canais de chat desejados; cada um é instalado sob demanda.",
          "Para um modelo local, execute `/add-ollama-provider` ou siga o guia do Ollama."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O NanoClaw é leve; exigente é um modelo local capaz.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Sistema",
            "O que dizem as fontes": "macOS ou Linux; Windows via WSL2"
          },
          {
            Item: "Memória para o NanoClaw",
            "O que dizem as fontes": "Cerca de 4 GB de RAM; a instalação avisa abaixo disso"
          },
          {
            Item: "Memória para o caminho Ollama",
            "O que dizem as fontes": "16 GB ou mais, segundo o guia do Ollama"
          },
          {
            Item: "Software",
            "O que dizem as fontes": "git, Node.js com pnpm 10 ou mais novo, jq e Docker"
          },
          {
            Item: "Modelo",
            "O que dizem as fontes": "Conta ou chave do Claude, Codex, Cursor ou OpenCode, ou um servidor local"
          }
        ],
        note: "O guia recomenda um modelo confiável em chamadas de ferramentas, pois o agente lê e grava arquivos e executa comandos."
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**O projeto descreve estes recursos.**"
        ],
        items: [
          "**Canais de conversa.** Instalados sob demanda; vários podem funcionar juntos.",
          "**Isolamento em contêineres.** Os agentes só veem as pastas montadas.",
          "**Gateway de credenciais.** As chaves ficam em um gateway, por padrão o OneCLI Agent Vault, e não no contêiner.",
          "**Tarefas agendadas.** Avulsas ou recorrentes, iniciadas pela conversa.",
          "**Acesso à web.** Busca e leitura de páginas.",
          "**Modelos de agentes.** Agentes prontos de uma pasta local ou de uma biblioteca pública."
        ]
      },
      usage: {
        id: "usage",
        title: "Como usar",
        items: [
          "Envie mensagens ao assistente pelo Telegram, Slack ou outro canal conectado.",
          "Inicie pelo chat uma tarefa única ou recorrente.",
          "Monte apenas as pastas que o agente deve ver."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "Menos de cerca de 4 GB de RAM: a instalação avisa.",
          "O Ollama responde devagar: o caminho direto relê todo o prompt de sistema; o pequeno proxy de cache do guia evita isso.",
          "O agente não alcança o Ollama: defina `NO_PROXY=host.docker.internal`, como no guia."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Suas mensagens vão para o provedor de modelos escolhido e para os apps conectados.** O README afirma que o NanoClaw nunca envia mensagens, arquivos ou chaves de API ao fabricante.",
          "A conta gratuita é opcional. Se usada, o fabricante recebe dados como e-mail, identificador da máquina, informações do sistema e, no Slack gerenciado, IDs de espaço e usuário; o README os lista. O tráfego de saída dos agentes não é bloqueado por padrão; `NANOCLAW_EGRESS_LOCKDOWN=true` ativa o bloqueio."
        ],
        callouts: [
          {
            type: "note",
            text: "São afirmações do desenvolvedor. A política de privacidade também cobre o serviço hospedado nano.me, que não é o software analisado aqui."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Quem se sente à vontade no terminal** e quer um agente nos apps de mensagens.",
          "**Quem prefere um código pequeno** que possa ler ou pedir a um agente que explique.",
          "**Assinantes ou usuários da API do Claude**, para quem o caminho padrão dá menos trabalho."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Preço / licença": "Gratuito, MIT",
            "Principal diferença": "Código muito maior; isolamento diferente, segundo a comparação do NanoClaw"
          },
          {
            App: "[ZeroClaw](/pt/power-local-llm/zeroclaw-review)",
            "Preço / licença": "Gratuito, MIT ou Apache 2.0",
            "Principal diferença": "Binário único em Rust com aprovações e sandboxes"
          },
          {
            App: "[nanobot](/pt/power-local-llm/nanobot-review)",
            "Preço / licença": "Gratuito, MIT",
            "Principal diferença": "Agente leve com memória e ferramentas MCP"
          }
        ],
        note: "Consulte a documentação atual de cada projeto antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O NanoClaw é gratuito?",
            a: "O software é MIT e gratuito. O uso do modelo é cobrado por quem você conectar, e um modelo local não tem custo por token."
          },
          {
            q: "Funciona no Windows?",
            a: "Via WSL2, segundo o README; não há instalação nativa indicada."
          },
          {
            q: "Há problemas de segurança conhecidos?",
            a: "O projeto publica avisos, inclusive um crítico sobre senha padrão do banco de dados na instalação do OneCLI, corrigido antes da 2026.11.0. Use essa versão ou mais nova."
          },
          {
            q: "nano.me é a mesma coisa?",
            a: "Não. nano.me é a plataforma hospedada do fabricante nos servidores dele; o NanoClaw é o software que você roda."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O NanoClaw serve a quem quer um agente compreensível, baseado em contêineres, nos apps de conversa e aceita o Claude ou outro modelo na nuvem como caminho fácil. A instalação totalmente local é documentada, mas exige passos manuais e hardware adequado. Antes de instalar, decida sobre os diagnósticos, lembre do bloqueio de saída e use uma versão atual."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[NanoClaw website](https://nanoclaw.dev) — descrição do produto, lido em 25 de dezembro de 2026.",
          "[README](https://github.com/nanocoai/nanoclaw#readme) — recursos, contas e dados enviados, lido em 25 de dezembro de 2026.",
          "[Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) — configuração de modelo local e limites, lido em 25 de dezembro de 2026.",
          "[Releases](https://github.com/nanocoai/nanoclaw/releases) — versões e datas, lido em 25 de dezembro de 2026.",
          "[Security advisories](https://github.com/nanocoai/nanoclaw/security/advisories) — avisos publicados e versões corrigidas, lidos em 25 de dezembro de 2026.",
          "[Privacy policy](https://nanoclaw.dev/privacy) — política de 1 de novembro de 2026, lida em 25 de dezembro de 2026.",
          "[Terms of Service](https://nanoclaw.dev/terms) — termos de 4 de novembro de 2026, lidos em 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — o framework de agentes maior com o qual o NanoClaw se compara.",
          "[Análise do ZeroClaw](/pt/power-local-llm/zeroclaw-review) — um ambiente de agentes em Rust com aprovações.",
          "[Análise do nanobot](/pt/power-local-llm/nanobot-review) — um agente auto-hospedado leve.",
          "[Diretório de software para LLMs locais](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة NanoClaw: كل وكيل ذكاء في حاويته الخاصة",
    seoTitle: "مراجعة NanoClaw: كل وكيل ذكاء في حاويته الخاصة",
    intro: "NanoClaw مساعد مفتوح المصدر يشغّل وكلاء الذكاء الاصطناعي في حاويات مستقلة ويربطهم بتطبيقات المحادثة، وتتولى صيانته [NanoCo](https://nanoclaw.dev).",
    metaDescription: "NanoClaw مضيف وكلاء مجاني برخصة MIT يشغّل كل جلسة في حاوية Docker خاصة، ويستخدم Claude افتراضيًا مع طريقة موثقة لربط Ollama محليًا.",
    twitterDescription: "NanoClaw مضيف وكلاء مجاني برخصة MIT يشغّل كل جلسة في حاوية Docker خاصة، ويستخدم Claude افتراضيًا مع طريقة موثقة لربط Ollama محليًا.",
    audience: "من يريد وكيلًا مستضافًا ذاتيًا داخل تطبيقات المحادثة ويهمه مكان تشغيل النموذج وما يُبلَّغ عند الإعداد.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة nanoclaw",
    targetKeywords: [
      "مراجعة nanoclaw",
      "nanoclaw ollama",
      "nanoclaw نموذج محلي",
      "أمان nanoclaw",
      "nanoclaw docker",
      "nanoclaw مقابل openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NanoClaw مضيف وكلاء مجاني برخصة MIT يعمل على macOS وLinux وWindows عبر WSL2، ويعزل كل جلسة في حاوية Docker.** ويستدعي وكلاؤه Claude افتراضيًا، ويوثّق المشروع طرقًا لتشغيل نماذج محلية عبر Ollama أو OpenCode.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل NanoClaw بنموذج محلي؟",
        answer: "نعم. يوثّق المشروع طريقًا إلى Ollama وآخر عبر OpenCode إلى خوادم محلية متوافقة مع OpenAI.",
        bullets: [
          "سكربت واحد يثبّته من المستودع المستنسخ.",
          "نحو 4 GB من الذاكرة لـ NanoClaw نفسه.",
          "الحساب اختياري."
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
        label: "قبل تثبيت NanoClaw",
        anchor: "before-you-install"
      },
      {
        label: "ما هو NanoClaw؟",
        anchor: "what-is-nanoclaw"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "الإعداد",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "طريقة الاستخدام",
        anchor: "usage"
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
        label: "لمن يناسب",
        anchor: "who-should-use"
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
            text: "NanoClaw برنامج صغير تستضيفه بنفسك يوجّه رسائل المحادثة إلى وكلاء ذكاء اصطناعي يعمل كل منهم في حاويته."
          },
          {
            type: "plain-terms",
            text: "تراسل مساعدك في تطبيق مثل Telegram أو Slack فيعمل داخل مساحة معزولة على جهازك."
          }
        ],
        items: [
          "الصيانة: أحدث إصدار مستقر هو 2026.11.0، وصدرت نسخة تجريبية في 23 ديسمبر 2026، وكان آخر تعديل للشيفرة في 1 يناير 2027.",
          "الترخيص والسعر: MIT ومجاني، وتدفع لمزوّد النموذج بنفسك.",
          "القنوات: تُضاف WhatsApp وTelegram وSlack وDiscord وSignal وiMessage وغيرها واحدة تلو الأخرى.",
          "الجهة المطوّرة: NanoCo AI Inc.، وتعتمد شروطها قانون ولاية Delaware."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق NanoClaw عمليًا؛ وتستند هذه المراجعة إلى مصادر منشورة. ما يُذكر عن العزل والأداء صادر عن المشروع نفسه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت NanoClaw",
        content: "**التشغيل المحلي ممكن، لكنه ليس ما ينتج عن المثبّت.**",
        items: [
          "يستخدم الوكلاء افتراضيًا Claude عبر Claude Agent SDK، والانتقال إلى Ollama أو مزوّد آخر يتطلب مهارة ينفّذها وكيل برمجة أو تعديلًا يدويًا للملفات.",
          "قيد معروف: يذكر [دليل Ollama](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) أن المسار المباشر يعيد قراءة موجّه النظام كاملًا مع كل رد ما لم تشغّل وكيل التخزين المؤقت الصغير الوارد فيه.",
          "تنبيه: ما لم تعطّلها، تُرسل بيانات تشخيص التثبيت والإزالة إلى PostHog بمعرّف عشوائي، وقد تتضمن رسائل الخطأ اسمًا كتبته. ويوقف الإعداد `NANOCLAW_NO_DIAGNOSTICS=1` ذلك وفق [ملف README](https://github.com/nanocoai/nanoclaw#readme).",
          "البدائل: [OpenClaw](/ar/power-local-llm/openclaw-review) لمزايا أوسع، و[ZeroClaw](/ar/power-local-llm/zeroclaw-review) ملفًا تنفيذيًا واحدًا بلغة Rust، و[nanobot](/ar/power-local-llm/nanobot-review) وكيلًا خفيفًا آخر."
        ]
      },
      overview: {
        id: "what-is-nanoclaw",
        title: "ما هو NanoClaw؟",
        content: [
          "**NanoClaw عملية Node واحدة تستقبل الرسائل وتشغّل حاوية لكل جلسة وتعيد الرد إلى المحادثة.** ولكل مجموعة وكلاء تعليماتها وذاكرتها ومجلداتها المسموح بها.",
          "يقدّمه المطوّر بديلًا أصغر من OpenClaw تنسخه وتعدّله بنفسك. القنوات والمزوّدون الإضافيون ليسوا في النواة، بل تنسخها المهارات إلى مجلدك."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**تستنسخ المستودع وتشغّل سكربتًا يثبّت Node وpnpm وDocker إن غابت.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "التثبيت",
            "طريقة الحصول": "`git clone https://github.com/nanocoai/nanoclaw.git` ثم `bash nanoclaw.sh`"
          },
          {
            "الخيار": "Ollama المحلي",
            "طريقة الحصول": "المهارة `/add-ollama-provider` أو الخطوات اليدوية في الدليل"
          },
          {
            "الخيار": "خوادم محلية أخرى",
            "طريقة الحصول": "`/add-opencode` للخوادم المحلية المتوافقة مع OpenAI"
          },
          {
            "الخيار": "الإزالة",
            "طريقة الحصول": "`bash nanoclaw.sh --uninstall`"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[nanoclaw.dev](https://nanoclaw.dev)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[nanoclaw.dev/privacy](https://nanoclaw.dev/privacy)"
          }
        ],
        note: "الإصدار المراجَع: 2026.11.0 وهو أحدث مستقر، أما 2026.12.0-beta.1 فمعلَّم إصدارًا تمهيديًا. يلزم استخدام الطرفية، والمهارات مكتوبة لـ Claude Code ويقرأ Codex المجلد نفسه."
      },
      setup: {
        id: "setup",
        title: "الإعداد",
        content: [
          "**الإعداد هو نسخ المستودع وتشغيل سكربت واحد.** تتبع الخطوات ملف README."
        ],
        numberedItems: [
          "نفّذ `git clone https://github.com/nanocoai/nanoclaw.git` ثم `cd nanoclaw`.",
          "شغّل `bash nanoclaw.sh`؛ ويُثبّت Node وpnpm وDocker إن لم تكن موجودة.",
          "أضف قنوات الدردشة التي تريدها؛ وتُثبَّت كل واحدة عند الحاجة.",
          "لنموذج محلي شغّل `/add-ollama-provider` أو اتبع دليل Ollama."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**NanoClaw خفيف، والمتطلب الثقيل هو نموذج محلي قادر.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "النظام",
            "ما تقوله المصادر": "macOS أو Linux، وWindows عبر WSL2"
          },
          {
            "البند": "ذاكرة NanoClaw",
            "ما تقوله المصادر": "نحو 4 GB، ويحذّر الإعداد دون ذلك"
          },
          {
            "البند": "ذاكرة مسار Ollama",
            "ما تقوله المصادر": "16 GB أو أكثر وفق دليل Ollama"
          },
          {
            "البند": "البرمجيات",
            "ما تقوله المصادر": "git وNode.js مع pnpm 10 أو أحدث وjq وDocker"
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "حساب أو مفتاح Claude أو Codex أو Cursor أو OpenCode، أو خادم محلي"
          }
        ],
        note: "ينصح الدليل بنموذج يتعامل مع استدعاء الأدوات بثبات لأن الوكيل يقرأ الملفات ويكتبها وينفّذ الأوامر."
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**يصف المشروع هذه الوظائف.**"
        ],
        items: [
          "**قنوات المحادثة.** تُثبّت عند الحاجة ويمكن تشغيل عدة منها معًا.",
          "**العزل بالحاويات.** لا يرى الوكلاء إلا المجلدات المربوطة.",
          "**بوابة الاعتماد.** تبقى المفاتيح في بوابة، OneCLI Agent Vault افتراضيًا، لا داخل الحاوية.",
          "**المهام المجدولة.** لمرة واحدة أو متكررة وتُطلق من المحادثة.",
          "**الوصول إلى الويب.** البحث وجلب الصفحات.",
          "**القوالب.** وكلاء جاهزون من مجلد محلي أو مكتبة عامة."
        ]
      },
      usage: {
        id: "usage",
        title: "طريقة الاستخدام",
        items: [
          "راسل المساعد من Telegram أو Slack أو قناة مربوطة أخرى.",
          "ابدأ من الدردشة مهمة لمرة واحدة أو متكررة.",
          "اربط فقط المجلدات التي ينبغي للوكيل رؤيتها."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "ذاكرة أقل من نحو 4 GB: يعرض الإعداد تحذيرًا.",
          "ردود Ollama بطيئة: يعيد المسار المباشر قراءة موجّه النظام كله، ويتجنّب ذلك وكيل التخزين المؤقت الصغير في الدليل.",
          "لا يصل الوكيل إلى Ollama: اضبط `NO_PROXY=host.docker.internal` كما في الدليل."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تذهب رسائلك إلى مزوّد النماذج الذي تختاره وإلى تطبيقات المحادثة المتصلة.** ويذكر ملف README أن NanoClaw لا يرسل رسائلك أو ملفاتك أو مفاتيح API إلى المطوّر.",
          "الحساب المجاني اختياري. وعند استخدامه يتلقى المطوّر بيانات مثل بريدك ومعرّف الجهاز ومعلومات النظام، ومع Slack المُدار معرّفات مساحة العمل والمستخدم، ويسردها ملف README. حركة الوكلاء الصادرة غير محظورة افتراضيًا، ويفعّل `NANOCLAW_EGRESS_LOCKDOWN=true` الحظر."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه عبارات المطوّر. تغطي سياسة الخصوصية أيضًا الخدمة المستضافة المنفصلة nano.me، وهي ليست البرنامج المراجَع هنا."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المرتاحون لاستخدام الطرفية** الذين يريدون وكيلًا داخل تطبيقات المراسلة.",
          "**من يفضّل شيفرة صغيرة** يقرؤها أو يطلب من وكيل شرحها.",
          "**مشتركو Claude أو مستخدمو واجهته البرمجية**، فالمسار الافتراضي أقلها جهدًا لهم."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "شيفرة أكبر بكثير، وتصميم عزل مختلف وفق مقارنة NanoClaw"
          },
          {
            "التطبيق": "[ZeroClaw](/ar/power-local-llm/zeroclaw-review)",
            "السعر / الترخيص": "مجاني، MIT أو Apache 2.0",
            "الفرق الأساسي": "ملف Rust واحد مع موافقات وبيئات معزولة"
          },
          {
            "التطبيق": "[nanobot](/ar/power-local-llm/nanobot-review)",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "وكيل خفيف بذاكرة وأدوات MCP"
          }
        ],
        note: "راجع التوثيق الحالي لكل مشروع قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل NanoClaw مجاني؟",
            a: "البرنامج برخصة MIT ومجاني. يحاسبك على النموذج من تتصل به، ولا رسوم لكل رمز مع نموذج محلي."
          },
          {
            q: "هل يعمل على Windows؟",
            a: "عبر WSL2 وفق ملف README، ولا يُذكر تثبيت أصلي."
          },
          {
            q: "هل توجد ثغرات معروفة؟",
            a: "ينشر المشروع تنبيهات، منها ثغرة حرجة تخص كلمة مرور افتراضية لقاعدة البيانات في إعداد OneCLI أُصلحت قبل 2026.11.0. استخدم ذلك الإصدار أو أحدث."
          },
          {
            q: "هل nano.me هو الشيء نفسه؟",
            a: "لا. nano.me منصة المطوّر المستضافة على خوادمه، وNanoClaw برنامج تشغّله بنفسك."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب NanoClaw من يريد وكيلًا مفهوم البنية يعمل بالحاويات داخل تطبيقات المحادثة ويقبل Claude أو نموذجًا سحابيًا آخر طريقًا سهلًا. الإعداد المحلي الكامل موثّق لكنه يحتاج خطوات يدوية وعتادًا مناسبًا. قبل التثبيت قرّر بشأن بيانات التشخيص، وتذكّر حظر الاتصالات الصادرة، واستخدم إصدارًا حديثًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[NanoClaw website](https://nanoclaw.dev) — وصف المنتج، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/nanocoai/nanoclaw#readme) — الوظائف والحسابات والبيانات المرسلة، قُرئ في 25 ديسمبر 2026.",
          "[Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) — إعداد النموذج المحلي وحدوده، قُرئ في 25 ديسمبر 2026.",
          "[Releases](https://github.com/nanocoai/nanoclaw/releases) — الإصدارات والتواريخ، قُرئت في 25 ديسمبر 2026.",
          "[Security advisories](https://github.com/nanocoai/nanoclaw/security/advisories) — التنبيهات المنشورة والإصدارات المصلَحة، قُرئت في 25 ديسمبر 2026.",
          "[Privacy policy](https://nanoclaw.dev/privacy) — سياسة مؤرخة 1 نوفمبر 2026، قُرئت في 25 ديسمبر 2026.",
          "[Terms of Service](https://nanoclaw.dev/terms) — شروط مؤرخة 4 نوفمبر 2026، قُرئت في 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — إطار الوكلاء الأكبر الذي يقارن NanoClaw نفسه به.",
          "[مراجعة ZeroClaw](/ar/power-local-llm/zeroclaw-review) — بيئة وكلاء بلغة Rust مع موافقات.",
          "[مراجعة nanobot](/ar/power-local-llm/nanobot-review) — وكيل خفيف تستضيفه بنفسك.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "NanoClaw 评测：每个 AI 智能体独立容器运行",
    seoTitle: "NanoClaw 评测：每个 AI 智能体独立容器运行",
    intro: "NanoClaw 是一款开源助手，让 AI 智能体在各自的容器中运行并接入聊天应用，由 [NanoCo](https://nanoclaw.dev) 维护。",
    metaDescription: "NanoClaw 是免费的 MIT 智能体宿主：每个会话在独立 Docker 容器中运行，默认使用 Claude，并提供接入本地 Ollama 的文档。",
    twitterDescription: "NanoClaw 是免费的 MIT 智能体宿主：每个会话在独立 Docker 容器中运行，默认使用 Claude，并提供接入本地 Ollama 的文档。",
    audience: "想在聊天应用里使用自托管智能体，并关心模型在哪里运行、安装会上报什么的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanoclaw 评测",
    targetKeywords: [
      "nanoclaw 评测",
      "nanoclaw ollama",
      "nanoclaw 本地模型",
      "nanoclaw 安全",
      "nanoclaw docker",
      "nanoclaw 对比 openclaw"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NanoClaw 是 MIT 许可证的免费智能体宿主程序，支持 macOS、Linux 和经 WSL2 的 Windows，每个会话隔离在一个 Docker 容器中。**其智能体默认调用 Claude，项目也提供经 Ollama 或 OpenCode 使用本地模型的文档。",
    quickAnswerTop: {
      zh: {
        question: "NanoClaw 能用本地模型吗？",
        answer: "可以。项目文档提供了接入 Ollama 的方法，也可经 OpenCode 连接兼容 OpenAI 的本地服务器。",
        bullets: [
          "克隆仓库后运行一个脚本即可安装。",
          "NanoClaw 本身约需 4 GB 内存。",
          "账号是可选的。"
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
        label: "安装 NanoClaw 之前",
        anchor: "before-you-install"
      },
      {
        label: "NanoClaw 是什么？",
        anchor: "what-is-nanoclaw"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "设置步骤",
        anchor: "setup"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage"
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
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "同类工具与替代方案",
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
        label: "延伸阅读",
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
            text: "NanoClaw 是一个小型自托管程序，把聊天消息分发给 AI 智能体，每个智能体在自己的容器中工作。"
          },
          {
            type: "plain-terms",
            text: "在 Telegram 或 Slack 等应用里给助手发消息，它就在你电脑上的隔离空间里干活。"
          }
        ],
        items: [
          "维护：最新稳定版为 2026.11.0，2026 年 12 月 23 日发布了测试版，代码最近一次改动在 2027 年 1 月 1 日。",
          "许可与价格：MIT、免费；模型费用由你向提供方支付。",
          "聊天渠道：WhatsApp、Telegram、Slack、Discord、Signal、iMessage 等按需逐个添加。",
          "开发方：NanoCo AI Inc.，其条款适用美国特拉华州法律。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 NanoClaw，本评测基于公开资料。有关隔离和性能的说法均来自项目方。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 NanoClaw 之前",
        content: "**可以本地使用，但安装脚本给出的并不是本地配置。**",
        items: [
          "智能体默认通过 Claude Agent SDK 使用 Claude，改用 Ollama 或其他提供方，需要由编程智能体执行技能或手动修改文件。",
          "已知限制：据 [Ollama 指南](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md)，直连方式若不运行其中提供的小型缓存代理，每次回复都会重新读取整个系统提示词。",
          "需要注意：如不关闭，安装和卸载的诊断信息会以随机安装编号发给 PostHog，错误信息可能包含你输入过的名称；据 [README](https://github.com/nanocoai/nanoclaw#readme)，设置 `NANOCLAW_NO_DIAGNOSTICS=1` 即可关闭。",
          "替代方案：要更多功能看 [OpenClaw](/zh/power-local-llm/openclaw-review)，要单一 Rust 二进制看 [ZeroClaw](/zh/power-local-llm/zeroclaw-review)，另一款轻量智能体是 [nanobot](/zh/power-local-llm/nanobot-review)。"
        ]
      },
      overview: {
        id: "what-is-nanoclaw",
        title: "NanoClaw 是什么？",
        content: [
          "**NanoClaw 是一个单独的 Node 进程：接收消息、为每个会话启动容器，再把回复送回聊天。** 每个智能体组有自己的指令、记忆和允许访问的文件夹。",
          "开发方称它是比 OpenClaw 更小的替代品，用户可复刻后按需修改。聊天渠道和额外的模型提供方不在核心代码里，由技能复制到你的目录。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**克隆仓库并运行脚本，缺少 Node、pnpm 或 Docker 时脚本会安装。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "安装",
            "获取方式": "`git clone https://github.com/nanocoai/nanoclaw.git`，然后 `bash nanoclaw.sh`"
          },
          {
            "项目": "本地 Ollama",
            "获取方式": "`/add-ollama-provider` 技能，或按指南手动配置"
          },
          {
            "项目": "其他本地服务器",
            "获取方式": "用 `/add-opencode` 连接兼容 OpenAI 的本地服务器"
          },
          {
            "项目": "卸载",
            "获取方式": "`bash nanoclaw.sh --uninstall`"
          },
          {
            "项目": "官网",
            "获取方式": "[nanoclaw.dev](https://nanoclaw.dev)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[nanoclaw.dev/privacy](https://nanoclaw.dev/privacy)"
          }
        ],
        note: "本文查看的是最新稳定版 2026.11.0；2026.12.0-beta.1 标记为预发布版。需要使用终端，技能按 Claude Code 编写，Codex 读取同一目录。"
      },
      setup: {
        id: "setup",
        title: "设置步骤",
        content: [
          "**安装只需克隆仓库并运行一个脚本。** 步骤依据 README。"
        ],
        numberedItems: [
          "执行 `git clone https://github.com/nanocoai/nanoclaw.git`，然后 `cd nanoclaw`。",
          "运行 `bash nanoclaw.sh`；缺少 Node、pnpm 和 Docker 时会自动安装。",
          "添加需要的聊天渠道，每个渠道按需安装。",
          "使用本地模型时运行 `/add-ollama-provider`，或按 Ollama 指南手动配置。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: [
          "**NanoClaw 本身很轻，吃资源的是够用的本地模型。**"
        ],
        columns: [
          "条件",
          "来源说明"
        ],
        rows: [
          {
            "条件": "系统",
            "来源说明": "macOS 或 Linux；Windows 经 WSL2"
          },
          {
            "条件": "NanoClaw 所需内存",
            "来源说明": "约 4 GB，低于此值安装时会提示"
          },
          {
            "条件": "Ollama 方式内存",
            "来源说明": "Ollama 指南要求 16 GB 以上"
          },
          {
            "条件": "软件",
            "来源说明": "git、Node.js 与 pnpm 10 以上、jq、Docker"
          },
          {
            "条件": "模型",
            "来源说明": "Claude、Codex、Cursor 或 OpenCode 的账号或密钥，或本地服务器"
          }
        ],
        note: "指南建议选择工具调用稳定的模型，因为智能体会读写文件并执行命令。"
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自项目说明。**"
        ],
        items: [
          "**聊天渠道。** 按需安装，可同时运行多个。",
          "**容器隔离。** 智能体只能看到挂载的文件夹。",
          "**凭据网关。** 密钥保存在网关中（默认 OneCLI Agent Vault），不进入容器。",
          "**定时任务。** 可从聊天中下达一次性或周期性任务。",
          "**联网。** 支持搜索和抓取网页。",
          "**模板。** 从本地文件夹或公共库创建现成的智能体。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "在 Telegram、Slack 等已连接的渠道给助手发消息。",
          "在聊天中启动一次性或周期性任务。",
          "只挂载智能体需要看到的文件夹。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "内存不足约 4 GB 时，安装程序会提示警告。",
          "Ollama 回复慢：直连方式每次都重读整个系统提示词，指南中的小型缓存代理可避免。",
          "智能体连不上 Ollama：按指南设置 `NO_PROXY=host.docker.internal`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**消息会发给你选择的模型提供方和所连接的聊天应用。** README 称 NanoClaw 从不向开发方发送消息、文件或 API 密钥。",
          "免费账号是可选的。使用账号时，开发方会收到邮箱、主机编号、系统信息，托管 Slack 功能还包括工作区和用户 ID 等，README 逐项列出。智能体的外发流量默认不拦截，设置 `NANOCLAW_EGRESS_LOCKDOWN=true` 才会启用。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为开发方的说法。隐私政策还涵盖独立的托管服务 nano.me，它并非本文评测的软件。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**熟悉终端、想在聊天应用里用智能体的人。**",
          "**偏好代码量小、可自行阅读或让智能体讲解的人。**",
          "**已订阅 Claude 或使用其 API 的人，默认路径最省事。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "价格 / 许可证": "免费，MIT",
            "主要区别": "代码量大得多；据 NanoClaw 的对比，隔离设计不同"
          },
          {
            "应用": "[ZeroClaw](/zh/power-local-llm/zeroclaw-review)",
            "价格 / 许可证": "免费，MIT 或 Apache 2.0",
            "主要区别": "单一 Rust 二进制，带审批与沙箱"
          },
          {
            "应用": "[nanobot](/zh/power-local-llm/nanobot-review)",
            "价格 / 许可证": "免费，MIT",
            "主要区别": "带记忆和 MCP 工具的轻量智能体"
          }
        ],
        note: "选择前请查看各项目的最新文档。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "NanoClaw 免费吗？",
            a: "软件为 MIT 许可证、免费。模型费用由所连接的服务收取，本地模型没有按 token 计费。"
          },
          {
            q: "支持 Windows 吗？",
            a: "据 README 需经 WSL2，未列出原生安装方式。"
          },
          {
            q: "有已知安全问题吗？",
            a: "项目发布了安全公告，其中一项严重问题涉及 OneCLI 安装中的数据库默认密码，已在 2026.11.0 之前修复。请使用该版本或更新版本。"
          },
          {
            q: "它和 nano.me 是一回事吗？",
            a: "不是。nano.me 是开发方在自有服务器上的托管平台，NanoClaw 是你自己运行的软件。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "NanoClaw 适合想在聊天应用里使用结构清晰、基于容器的智能体，并接受以 Claude 等云模型作为简便路径的用户。完全本地的配置有文档，但需要手动步骤和相应硬件。安装前请决定是否发送诊断信息，留意外发流量设置，并使用新版本。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[NanoClaw website](https://nanoclaw.dev) — 产品介绍，2026年12月25日阅读。",
          "[README](https://github.com/nanocoai/nanoclaw#readme) — 功能、账号与发送的数据，2026年12月25日阅读。",
          "[Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) — 本地模型配置与限制，2026年12月25日阅读。",
          "[Releases](https://github.com/nanocoai/nanoclaw/releases) — 版本与日期，2026年12月25日阅读。",
          "[Security advisories](https://github.com/nanocoai/nanoclaw/security/advisories) — 已公开问题与修复版本，2026年12月25日阅读。",
          "[Privacy policy](https://nanoclaw.dev/privacy) — 2026年11月1日版政策，2026年12月25日阅读。",
          "[Terms of Service](https://nanoclaw.dev/terms) — 2026年11月4日版条款，2026年12月25日阅读。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review) — NanoClaw 用来对比的大型智能体框架。",
          "[ZeroClaw 评测](/zh/power-local-llm/zeroclaw-review) — 带审批功能的 Rust 智能体运行时。",
          "[nanobot 评测](/zh/power-local-llm/nanobot-review) — 轻量级自托管智能体。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    title: "NanoClaw 리뷰: AI 에이전트마다 전용 컨테이너",
    seoTitle: "NanoClaw 리뷰: AI 에이전트마다 전용 컨테이너",
    intro: "",
    metaDescription: "NanoClaw는 세션마다 전용 Docker 컨테이너에서 실행하는 무료 MIT 에이전트 호스트입니다. 기본은 Claude이며 로컬 Ollama 경로도 안내합니다.",
    twitterDescription: "NanoClaw는 세션마다 전용 Docker 컨테이너에서 실행하는 무료 MIT 에이전트 호스트입니다. 기본은 Claude이며 로컬 Ollama 경로도 안내합니다.",
    audience: "채팅 앱에서 쓸 셀프 호스팅 에이전트를 원하고 모델 실행 위치와 설치 중 전송 정보를 확인하려는 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "nanoclaw 리뷰",
    targetKeywords: [
      "nanoclaw 리뷰",
      "nanoclaw ollama",
      "nanoclaw 로컬 모델",
      "nanoclaw 보안",
      "nanoclaw docker",
      "nanoclaw openclaw 비교"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NanoClaw는 MIT 라이선스의 무료 에이전트 호스트로 macOS, Linux, WSL2 기반 Windows를 지원하며 세션마다 Docker 컨테이너로 격리합니다.** 에이전트는 기본적으로 Claude를 호출하며, Ollama나 OpenCode로 로컬 모델을 쓰는 방법도 문서화되어 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "NanoClaw를 로컬 모델로 쓸 수 있습니까?",
        answer: "가능합니다. 프로젝트는 Ollama 연결 방법과 OpenCode를 통한 OpenAI 호환 로컬 서버 연결 방법을 문서화합니다.",
        bullets: [
          "복제한 저장소의 스크립트 하나로 설치합니다.",
          "NanoClaw 자체에 약 4GB RAM이 필요합니다.",
          "계정은 선택 사항입니다."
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
        label: "NanoClaw 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "NanoClaw란 무엇입니까",
        anchor: "what-is-nanoclaw"
      },
      {
        label: "설치 경로",
        anchor: "get-it"
      },
      {
        label: "설정 방법",
        anchor: "setup"
      },
      {
        label: "요구 사양",
        anchor: "requirements"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage"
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
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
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
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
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
            text: "NanoClaw는 채팅 메시지를 AI 에이전트에게 전달하는 작은 셀프 호스팅 프로그램이며 각 에이전트는 전용 컨테이너에서 일합니다."
          },
          {
            type: "plain-terms",
            text: "Telegram이나 Slack에서 어시스턴트에게 말을 걸면 내 컴퓨터의 격리된 공간에서 작업합니다."
          }
        ],
        items: [
          "유지 관리: 최신 안정 버전은 2026.11.0이며 2026년 12월 23일에 베타가 나왔고, 코드는 2027년 1월 1일에 마지막으로 변경되었습니다.",
          "라이선스와 가격: MIT, 무료이며 모델 제공업체 비용은 직접 냅니다.",
          "채널: WhatsApp, Telegram, Slack, Discord, Signal, iMessage 등을 하나씩 추가합니다.",
          "개발사: NanoCo AI Inc.이며 약관은 델라웨어주 법을 따릅니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 NanoClaw을(를) 직접 테스트하지 않았으며, 이 리뷰는 공개된 자료를 바탕으로 합니다. 격리와 성능에 관한 설명은 프로젝트 측의 주장입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "NanoClaw 설치 전에 확인할 것",
        content: "**로컬 사용은 가능하지만 설치 프로그램이 만들어 주는 구성은 아닙니다.**",
        items: [
          "에이전트는 기본적으로 Claude Agent SDK를 통해 Claude를 쓰며, Ollama나 다른 제공업체로 바꾸려면 코딩 에이전트로 스킬을 실행하거나 파일을 직접 고쳐야 합니다.",
          "알려진 한계: [Ollama 안내서](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md)에 따르면 직접 연결 방식은 함께 제공하는 작은 캐시 프록시를 쓰지 않으면 답할 때마다 시스템 프롬프트 전체를 다시 읽습니다.",
          "주의할 점: 끄지 않으면 설치·제거 진단 정보가 임의의 설치 ID로 PostHog에 전송되고 오류 메시지에 입력한 이름이 담길 수 있습니다. [README](https://github.com/nanocoai/nanoclaw#readme)에 따르면 `NANOCLAW_NO_DIAGNOSTICS=1`로 끕니다.",
          "대안: 기능이 더 많은 [OpenClaw](/ko/power-local-llm/openclaw-review), Rust 단일 바이너리인 [ZeroClaw](/ko/power-local-llm/zeroclaw-review), 또 다른 경량 에이전트 [nanobot](/ko/power-local-llm/nanobot-review)이 있습니다."
        ]
      },
      overview: {
        id: "what-is-nanoclaw",
        title: "NanoClaw란 무엇입니까",
        content: [
          "**NanoClaw는 단일 Node 프로세스로 메시지를 받아 세션마다 컨테이너를 띄우고 답을 채팅으로 돌려보냅니다.** 에이전트 그룹마다 지침, 기억, 허용 폴더가 따로 있습니다.",
          "개발사는 포크해서 직접 고쳐 쓰는, OpenClaw보다 작은 대안이라고 소개합니다. 채널과 추가 모델 제공업체는 핵심 코드에 없고 스킬이 내 작업 폴더로 복사합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 경로",
        content: [
          "**저장소를 복제하고 스크립트를 실행하면 Node, pnpm, Docker가 없을 때 설치합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "설치",
            "받는 방법": "`git clone https://github.com/nanocoai/nanoclaw.git` 후 `bash nanoclaw.sh`"
          },
          {
            "항목": "로컬 Ollama",
            "받는 방법": "`/add-ollama-provider` 스킬 또는 안내서의 수동 절차"
          },
          {
            "항목": "기타 로컬 서버",
            "받는 방법": "`/add-opencode`로 OpenAI 호환 로컬 서버 연결"
          },
          {
            "항목": "제거",
            "받는 방법": "`bash nanoclaw.sh --uninstall`"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[nanoclaw.dev](https://nanoclaw.dev)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[nanoclaw.dev/privacy](https://nanoclaw.dev/privacy)"
          }
        ],
        note: "확인한 버전은 최신 안정판 2026.11.0이며 2026.12.0-beta.1은 사전 릴리스입니다. 터미널이 필요하고 스킬은 Claude Code용으로 작성되었으며 Codex도 같은 폴더를 읽습니다."
      },
      setup: {
        id: "setup",
        title: "설정 방법",
        content: [
          "**설치는 저장소를 클론하고 스크립트 하나를 실행하면 됩니다.** 단계는 README를 따릅니다."
        ],
        numberedItems: [
          "`git clone https://github.com/nanocoai/nanoclaw.git` 후 `cd nanoclaw`.",
          "`bash nanoclaw.sh`를 실행합니다. Node, pnpm, Docker가 없으면 설치합니다.",
          "원하는 채팅 채널을 추가합니다. 필요한 것만 설치됩니다.",
          "로컬 모델은 `/add-ollama-provider`를 실행하거나 Ollama 가이드를 따릅니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사양",
        content: [
          "**NanoClaw는 가볍고, 부담이 되는 것은 쓸 만한 로컬 모델입니다.**"
        ],
        columns: [
          "조건",
          "출처의 설명"
        ],
        rows: [
          {
            "조건": "운영체제",
            "출처의 설명": "macOS 또는 Linux, Windows는 WSL2"
          },
          {
            "조건": "NanoClaw 메모리",
            "출처의 설명": "약 4GB RAM, 그보다 적으면 설치 시 경고"
          },
          {
            "조건": "Ollama 방식 메모리",
            "출처의 설명": "Ollama 안내서 기준 16GB 이상"
          },
          {
            "조건": "소프트웨어",
            "출처의 설명": "git, Node.js와 pnpm 10 이상, jq, Docker"
          },
          {
            "조건": "모델",
            "출처의 설명": "Claude, Codex, Cursor, OpenCode 계정이나 키 또는 로컬 서버"
          }
        ],
        note: "에이전트가 파일을 읽고 쓰며 명령을 실행하므로 안내서는 도구 호출이 안정적인 모델을 권합니다."
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**아래는 프로젝트가 설명하는 기능입니다.**"
        ],
        items: [
          "**채팅 채널.** 필요할 때 설치하고 여러 개를 함께 씁니다.",
          "**컨테이너 격리.** 에이전트는 마운트한 폴더만 봅니다.",
          "**자격 증명 게이트웨이.** 키는 컨테이너가 아니라 게이트웨이(기본 OneCLI Agent Vault)에 둡니다.",
          "**예약 작업.** 일회성 또는 반복 작업을 채팅에서 시작합니다.",
          "**웹 접근.** 검색과 페이지 가져오기를 지원합니다.",
          "**템플릿.** 로컬 폴더나 공개 라이브러리에서 준비된 에이전트를 만듭니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "Telegram, Slack 등 연결한 채널에서 어시스턴트에게 메시지를 보냅니다.",
          "채팅에서 일회성 또는 반복 작업을 시작합니다.",
          "에이전트가 봐야 할 폴더만 마운트합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "RAM이 약 4 GB 미만이면 설치 중 경고가 나옵니다.",
          "Ollama 응답이 느린 경우: 직접 연결은 매번 시스템 프롬프트 전체를 다시 읽으며, 가이드의 작은 캐시 프록시로 피할 수 있습니다.",
          "에이전트가 Ollama에 연결하지 못하면 가이드처럼 `NO_PROXY=host.docker.internal`을 설정합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**메시지는 선택한 모델 제공업체와 연결한 채팅 앱으로 전송됩니다.** README는 NanoClaw가 메시지, 파일, API 키를 개발사에 보내지 않는다고 밝힙니다.",
          "무료 계정은 선택 사항입니다. 사용하면 이메일 주소, 호스트 ID, 시스템 정보, 관리형 Slack의 경우 워크스페이스와 사용자 ID 등이 개발사에 전달되며 README에 항목별로 나옵니다. 에이전트의 외부 통신은 기본적으로 차단되지 않으며 `NANOCLAW_EGRESS_LOCKDOWN=true`로 켭니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명입니다. 개인정보 처리방침은 별도의 호스팅 서비스 nano.me도 다루지만, 이 리뷰의 대상 소프트웨어는 아닙니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**터미널에 익숙하고 메신저에서 에이전트를 쓰려는 분.**",
          "**직접 읽거나 에이전트에게 설명을 맡길 수 있는 작은 코드를 선호하는 분.**",
          "**Claude 구독이나 API를 쓰는 분. 기본 경로가 가장 손이 덜 갑니다.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "코드 규모가 훨씬 크며 NanoClaw의 비교에 따르면 격리 방식이 다름"
          },
          {
            "앱": "[ZeroClaw](/ko/power-local-llm/zeroclaw-review)",
            "가격 / 라이선스": "무료, MIT 또는 Apache 2.0",
            "주요 차이": "승인과 샌드박스를 갖춘 Rust 단일 바이너리"
          },
          {
            "앱": "[nanobot](/ko/power-local-llm/nanobot-review)",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "기억과 MCP 도구를 갖춘 경량 에이전트"
          }
        ],
        note: "선택 전에 각 프로젝트의 최신 문서를 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "NanoClaw는 무료입니까?",
            a: "소프트웨어는 MIT 라이선스로 무료입니다. 모델 사용료는 연결한 곳에서 청구하며 로컬 모델은 토큰당 요금이 없습니다."
          },
          {
            q: "Windows에서 실행됩니까?",
            a: "README에 따르면 WSL2를 통해서이며 네이티브 설치는 안내되어 있지 않습니다."
          },
          {
            q: "알려진 보안 문제가 있습니까?",
            a: "OneCLI 설치의 데이터베이스 기본 암호에 관한 심각한 문제를 포함해 권고가 공개되어 있고 2026.11.0 이전에 수정되었습니다. 해당 버전 이상을 쓰십시오."
          },
          {
            q: "nano.me와 같은 것입니까?",
            a: "아닙니다. nano.me는 개발사 서버의 호스팅 플랫폼이고 NanoClaw는 직접 실행하는 소프트웨어입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "NanoClaw는 구조를 파악할 수 있는 컨테이너 기반 에이전트를 채팅 앱에서 쓰고 싶고, 쉬운 길로 Claude 같은 클라우드 모델을 받아들이는 분께 맞습니다. 완전한 로컬 구성은 문서화되어 있지만 수동 작업과 적절한 하드웨어가 필요합니다. 설치 전에 진단 전송 여부를 정하고 외부 통신 설정을 염두에 두며 최신 버전을 쓰십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[NanoClaw website](https://nanoclaw.dev) — 제품 설명, 2026년 12월 25일 확인.",
          "[README](https://github.com/nanocoai/nanoclaw#readme) — 기능, 계정, 전송 데이터, 2026년 12월 25일 확인.",
          "[Ollama guide](https://github.com/nanocoai/nanoclaw/blob/main/docs/ollama.md) — 로컬 모델 설정과 한계, 2026년 12월 25일 확인.",
          "[Releases](https://github.com/nanocoai/nanoclaw/releases) — 버전과 날짜, 2026년 12월 25일 확인.",
          "[Security advisories](https://github.com/nanocoai/nanoclaw/security/advisories) — 공개된 문제와 수정 버전, 2026년 12월 25일 확인.",
          "[Privacy policy](https://nanoclaw.dev/privacy) — 2026년 11월 1일자 방침, 2026년 12월 25일 확인.",
          "[Terms of Service](https://nanoclaw.dev/terms) — 2026년 11월 4일자 약관, 2026년 12월 25일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — NanoClaw가 비교 대상으로 삼는 더 큰 에이전트 프레임워크.",
          "[ZeroClaw 리뷰](/ko/power-local-llm/zeroclaw-review) — 승인 기능을 갖춘 Rust 에이전트 런타임.",
          "[nanobot 리뷰](/ko/power-local-llm/nanobot-review) — 가벼운 셀프 호스팅 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
