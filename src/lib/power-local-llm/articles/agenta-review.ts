// Agenta review (FeatureAppPost). Source-based; written 2026-12-25 from the Agenta-AI/agenta repository, agenta.ai docs,
// pricing, imprint and GitHub security advisories. PromptQuorum has not installed or tested the app.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    originalSource: "https://github.com/Agenta-AI/agenta",
    nugget: {
      angle: "agents built by chatting and shared with a team, self-hostable",
      fact: "The README says Agenta is an open-source workspace where you build AI coworkers by chatting and share them with your team.",
      sourceUrl: "https://github.com/Agenta-AI/agenta/blob/main/README.md",
      readDate: "2027-01-01"
    },
    heroImage: "/images/agenta-review-hero-en.webp",
    title: "Agenta Review: Build Shared AI Agents by Chatting",
    seoTitle: "Agenta Review: Build Shared AI Agents by Chatting",
    intro: "Agenta is an open-source workspace from a Berlin company where you build AI agents by chatting with them and share them with a team. You can use the hosted cloud or run it yourself with Docker, including with local AI models through Ollama. This review is based on the [README](https://github.com/Agenta-AI/agenta/blob/main/README.md), the [documentation](https://agenta.ai/docs), the license, the pricing page and the security advisories.",
    metaDescription: "Agenta builds AI agents by chat and shares them with a team, in the cloud or on your own server with Ollama. Setup, requirements and security settings.",
    twitterDescription: "Agenta builds AI agents by chat and shares them with a team, in the cloud or on your own server with Ollama. Setup, requirements and security settings.",
    audience: "Teams and self-hosters who want shared AI agents and need to know the default security settings, the local model setup, the costs and the data flow before installing.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Agenta",
    targetKeywords: [
      "agenta",
      "agenta self-hosting",
      "agenta ai review",
      "agenta ollama",
      "open-source agent platform",
      "agenta pricing"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenta lets you build AI agents by chatting with them and share them with your team, in the cloud or self-hosted with Docker.** According to its documentation, a self-hosted instance can also use local models through Ollama. **Before more people join your own install, restrict sign-ups and use a cloud sandbox for multi-user setups, because [local runs are not isolated from each other](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security).**",
    quickAnswerTop: {
      en: {
        question: "Can a team use self-hosted Agenta?",
        answer: "Yes. Agents are built by chat and shared with a team, and self-hosting is free. Restrict sign-ups, run a current version and use the Daytona cloud sandbox for multi-user setups, because local runs share one container.",
        bullets: [
          "Open source, MIT license apart from the `ee/` folders.",
          "Self-hosting is free; the cloud has a free plan and paid plans.",
          "Works with Ollama and other OpenAI-compatible endpoints.",
          "Needs Docker, Docker Compose, Bash and Python 3."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is Agenta?",
        anchor: "what-is-agenta"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Agenta",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "What It Can Do",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Data Flow and Access",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Limits to Know",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternatives",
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
            text: "Agenta is an open-source web workspace for building AI agents by chat and running them for a team, in the cloud or on your own server."
          },
          {
            type: "plain-terms",
            text: "You describe a job in a chat, connect the apps the agent needs, and it does the work on request, on a schedule or when something happens."
          }
        ],
        items: [
          "Maker: Agentatech UG, Berlin, Germany.",
          "Current release: [v0.133.10](https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10), published 29 December 2026.",
          "The project was known for prompt management and evaluation; those tools are now part of a developer mode inside an agent workspace.",
          "Chat channels: web app, Slack, Telegram and WhatsApp Business.",
          "Cloud plans start free; Starter costs $29 per month (read 1 January 2027)."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the README, documentation, license and advisories, read on 1 January 2027. PromptQuorum has not installed, run or security-tested Agenta."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Agenta",
        content: "**Start with the version: Agenta's [security advisories](https://github.com/Agenta-AI/agenta/security/advisories) list critical flaws in older releases, with fixes up to v0.133.6.**",
        items: [
          "Update: self-hosters on anything older than v0.133.6 should upgrade; the current release is v0.133.10.",
          "Sign-ups: they are [open by default](https://agenta.ai/docs/self-host/quick-start), so anyone who can reach the instance can register.",
          "Isolation: decide between local runs and a cloud sandbox; see Data Flow and Access.",
          "Local models: reaching Ollama needs extra settings; see Requirements.",
          "Telemetry: it is [on by default](https://agenta.ai/docs/self-host/reference/telemetry)."
        ],
        note: "Read on 1 January 2027 from the README, documentation, license and GitHub advisories."
      },
      overview: {
        id: "what-is-agenta",
        title: "What Is Agenta?",
        content: [
          "**Agenta is a workspace for agents that do recurring work, published in the [Agenta-AI/agenta](https://github.com/Agenta-AI/agenta) repository.** The [README](https://github.com/Agenta-AI/agenta/blob/main/README.md) says it is not a coding environment, not a single-user personal assistant and not a visual workflow builder: you do not draw the steps, the agent works them out.",
          "Each agent has instructions, tools, memory and skills, and runs on a harness (the program that drives the model): Claude Code, Pi or Codex."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The documented self-host route is Docker Compose; the block below shows the main commands after cloning.** The [quick start](https://agenta.ai/docs/self-host/quick-start) also asks you to set nine secret keys before the first start."
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Cloud",
            "How to get it": "[Agenta Cloud](https://cloud.agenta.ai); [plans](https://agenta.ai/pricing)"
          },
          {
            Option: "Self-host",
            "How to get it": "[Docker Compose quick start](https://agenta.ai/docs/self-host/quick-start)"
          },
          {
            Option: "Website",
            "How to get it": "[agenta.ai](https://agenta.ai)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub repository](https://github.com/Agenta-AI/agenta)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Agenta privacy policy](https://agenta.ai/docs/administration/security/privacy-policy)"
          }
        ],
        codeBlock: "git clone --depth 1 --filter=blob:none --sparse https://github.com/Agenta-AI/agenta\ncd agenta\ngit sparse-checkout set hosting/docker-compose api/oss/databases/postgres api/ee/databases/postgres\ncp hosting/docker-compose/oss/env.oss.gh.example hosting/docker-compose/oss/.env.oss.gh\n# set the nine secret keys in .env.oss.gh (see the quick start)\nbash hosting/docker-compose/store-keys.sh hosting/docker-compose/oss/.env.oss.gh\nbash hosting/docker-compose/run.sh --oss --gh --env-file .env.oss.gh --no-tunnel --up\n# then open http://localhost",
        codeLanguage: "bash",
        note: "Cloud prices on [the pricing page](https://agenta.ai/pricing): Hobby $0, Starter $29 per month, Business $299 per month, Enterprise on request. Self-hosting the open-source version is free. Without a license key an instance has [one project per organization](https://agenta.ai/docs/self-host/reference/license-keys); a free registration key removes that limit, and some enterprise functions need a paid key."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Agenta",
        content: [
          "**These steps follow the [self-host quick start](https://agenta.ai/docs/self-host/quick-start).**"
        ],
        numberedItems: [
          "Clone the repository with a sparse checkout, as in the block above.",
          "Copy env.oss.gh.example to .env.oss.gh.",
          "Set the nine secret keys; the API and the start script refuse placeholder values for several of them.",
          "Run store-keys.sh, then run.sh with the --oss --gh options.",
          "Open http://localhost and sign up, then restrict sign-ups if others can reach the server.",
          "To upgrade later, run git pull and start again with --pull always."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Agenta needs Docker, Docker Compose, Bash and Python 3; the quick start gives no minimum RAM or disk figure.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Software",
            "What the sources say": "Docker, Docker Compose, Bash, Python 3"
          },
          {
            Item: "Memory",
            "What the sources say": "No figure in the quick start; give Docker more memory if the web app restarts"
          },
          {
            Item: "Models",
            "What the sources say": "Hosted API keys, a subscription or a local model"
          },
          {
            Item: "Local models",
            "What the sources say": "OpenAI-compatible or Ollama, through the Pi harness"
          },
          {
            Item: "Cloud sandbox",
            "What the sources say": "Optional Daytona account; API must be public"
          }
        ],
        note: "For Ollama on a private or plain-HTTP address, the [networking page](https://agenta.ai/docs/self-host/reference/networking) says the standard Compose files block the call until you set `AGENTA_GATEWAYS_INSECURE_EGRESS_ALLOWED=true` and, to save and test the provider, `AGENTA_INSECURE_EGRESS_ALLOWED=true`. With these open, any user who can add a custom provider can make the server call addresses inside your network."
      },
      features: {
        id: "key-features",
        title: "What It Can Do",
        content: [
          "**According to the README and documentation, these are the main functions.**"
        ],
        items: [
          "**Build by chat.** Describe the job, connect apps and correct the agent with feedback.",
          "**Automations.** Runs on a schedule or on an event in a connected app, with a history of each run.",
          "**Tools.** MCP servers, your own secrets, and more than 1,000 apps through the third-party service Composio.",
          "**Its own computer.** Each agent gets a browser and a file system, plus memory and skills it can refine.",
          "**Choice of models.** [Hosted providers, OpenAI-compatible endpoints and Ollama](https://agenta.ai/docs/concepts/harnesses-and-models); what you can pick depends on the harness.",
          "**Developer mode.** Prompts, traces and evaluations that score an agent on test cases.",
          "**Teams.** Shared agents, roles, version history and agents that call other agents."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "Describe a recurring job in the chat, such as research or support, and correct the agent with feedback.",
          "Connect the apps it needs through MCP or Composio.",
          "Set a schedule or an event trigger and check the run history.",
          "Talk to the agent from Slack, Telegram or WhatsApp Business.",
          "Use developer mode to read traces and score the agent on test cases."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Access",
        content: [
          "**The README says each session runs in its own isolated sandbox; the self-host documentation says this does not hold for local runs, which are the default.** Local runs [share the runner container](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security), including its environment variables, the runner token and any subscription login you mounted. The documentation calls the protection between session folders accident protection, not a security boundary. It advises a Daytona cloud sandbox for multi-user setups, which moves agent code to a third party; you can also [refuse unsandboxed runs](https://agenta.ai/docs/self-host/reference/configuration).",
          "Prompts go to whichever model provider you connect. With a local model they can stay on your hardware, but connected apps, Composio and a cloud sandbox are network services.",
          "Self-hosted [telemetry](https://agenta.ai/docs/self-host/reference/telemetry) reports usage but, per the documentation, no prompts, traces or outputs. `AGENTA_TELEMETRY_ENABLED=false` turns most of it off; a new instance still sends one install ping, and the update check has its own switch."
        ],
        callouts: [
          {
            type: "note",
            text: "An Agenta [advisory](https://github.com/Agenta-AI/agenta/security/advisories) also describes a flaw in Agenta Cloud that could expose other projects' provider keys; it says the fix shipped in February 2026 and self-hosted installations were not affected."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Leaving sign-ups open.** By default anyone who can reach the instance gets their own organization.",
          "**Ollama calls blocked.** The standard Compose files block private addresses until you change the [egress settings](https://agenta.ai/docs/self-host/reference/networking), which also widens what custom providers can reach.",
          "**Too little Docker memory.** If the web app container keeps restarting, give Docker more memory.",
          "**Port 80 not available.** Rootless Docker needs another port, such as 8090, set in the env file.",
          "**Docker permission errors.** Use sudo or the docker group; that group is equivalent to root on the machine."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Small teams** that want shared agents for recurring work such as research, support or operations.",
          "**Self-hosters comfortable with Docker** who can set keys, restrict sign-ups and keep the version current.",
          "**Developers** who want traces and test-case evaluations next to the agents."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Hardware needs.** The quick start gives no minimum RAM or disk figure.",
          "**Local models.** Tool use depends on the model; small models may handle it poorly.",
          "**Isolation.** Local runs are not a security boundary; use the cloud sandbox for people you do not trust.",
          "**Paid functions.** Some enterprise functions need a paid license key."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Tool",
          "Platforms",
          "License",
          "Choose it when"
        ],
        rows: [
          {
            Tool: "[Agent Zero](/power-local-llm/agent-zero-review)",
            Platforms: "Mac, Windows, Linux",
            License: "MIT",
            "Choose it when": "You want one agent for yourself that can code"
          },
          {
            Tool: "[OpenClaw](/power-local-llm/openclaw-review)",
            Platforms: "Mac, Windows, Linux",
            License: "MIT",
            "Choose it when": "You want a personal assistant framework"
          },
          {
            Tool: "[n8n](/power-local-llm/n8n-review)",
            Platforms: "Web, Mac, Windows, Linux",
            License: "Sustainable Use",
            "Choose it when": "Your steps are fixed and you want to draw them"
          }
        ],
        note: "Agenta remains the fit when a team should share agents, their versions and their run history."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Agenta still a prompt management and evaluation tool?",
            a: "Those functions remain, under developer mode. The main product is now the agent workspace."
          },
          {
            q: "Can I use my Claude or ChatGPT subscription?",
            a: "Yes, the README says so. On self-hosted installs a mounted personal login is meant for a single operator."
          },
          {
            q: "Is all of Agenta open source?",
            a: "The main code is under the MIT license; `ee/` folders and the website folder have their own licenses."
          },
          {
            q: "Can I run it without internet access?",
            a: "Not documented as a supported mode. A local model removes the hosted model calls; Composio apps and a cloud sandbox still need the network."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Agenta is a broad, very actively developed agent workspace with a free self-host route and support for local models. Its defaults suit a single trusted operator or a trusting team more than an open shared server: restrict sign-ups, move multi-user runs to a cloud sandbox and keep up with releases, because advisories describe critical flaws in older versions. Teams willing to configure it get versioned agents and traces; solo users may be happier with a simpler local agent."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/Agenta-AI/agenta/blob/main/README.md) — features and positioning, read 1 January 2027.",
          "[Quick start](https://agenta.ai/docs/self-host/quick-start) — install steps and open sign-ups.",
          "[Sandbox isolation](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security) — what local runs share.",
          "[Networking](https://agenta.ai/docs/self-host/reference/networking) — private model endpoints.",
          "[Telemetry](https://agenta.ai/docs/self-host/reference/telemetry) — what a self-hosted instance sends.",
          "[Security advisories](https://github.com/Agenta-AI/agenta/security/advisories) — affected and fixed versions.",
          "[Pricing](https://agenta.ai/pricing) — plans read 1 January 2027.",
          "[Imprint](https://agenta.ai/imprint) — company and address."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Agent Zero Review](/power-local-llm/agent-zero-review) — an autonomous agent you run yourself.",
          "[OpenClaw Review](/power-local-llm/openclaw-review) — a framework for agent workflows.",
          "[n8n Review](/power-local-llm/n8n-review) — workflow automation with AI steps.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Agenta Review: Build Shared AI Agents by Chatting",
      description: "Agenta builds AI agents by chat and shares them with a team, in the cloud or on your own server with Ollama. Setup, requirements and security settings.",
      url: "https://www.promptquorum.com/power-local-llm/agenta-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Self-hosters and teams"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Agenta",
          url: "https://agenta.ai",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Docker, Web"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/agenta-review"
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
          name: "Agenta Review",
          item: "https://www.promptquorum.com/power-local-llm/agenta-review"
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
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/agenta-review-hero-de.webp",
    title: "Agenta im Check: KI-Agenten im Chat bauen und teilen",
    seoTitle: "Agenta im Check: KI-Agenten im Chat bauen und teilen",
    intro: "Agenta ist ein Open-Source-Arbeitsbereich einer Berliner Firma, in dem Sie KI-Agenten per Chat erstellen und mit einem Team teilen. Sie können die Cloud nutzen oder Agenta mit Docker selbst betreiben, auch mit lokaler KI über Ollama. Diese Rezension beruht auf der [README](https://github.com/Agenta-AI/agenta/blob/main/README.md), der [Dokumentation](https://agenta.ai/docs), der Lizenz, der Preisseite und den Sicherheitshinweisen.",
    metaDescription: "Mit Agenta bauen Sie KI-Agenten im Chat und teilen sie im Team, in der Cloud oder auf dem eigenen Server mit Ollama. Einrichtung, Bedarf und Sicherheit.",
    twitterDescription: "Mit Agenta bauen Sie KI-Agenten im Chat und teilen sie im Team, in der Cloud oder auf dem eigenen Server mit Ollama. Einrichtung, Bedarf und Sicherheit.",
    audience: "Für Teams und Selbsthoster, die gemeinsame KI-Agenten wollen und vorab Sicherheitsvoreinstellungen, lokale Modelle, Kosten und Datenfluss kennen müssen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Agenta",
    targetKeywords: [
      "agenta",
      "agenta selbst hosten",
      "agenta ai test",
      "agenta ollama",
      "open-source agentenplattform",
      "agenta preise"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit Agenta bauen Sie KI-Agenten im Chat und teilen sie mit Ihrem Team, in der Cloud oder selbst gehostet mit Docker.** Laut Dokumentation kann eine eigene Installation auch lokale Modelle über Ollama nutzen. **Bevor weitere Personen Ihre Installation nutzen, schränken Sie die Registrierung ein und setzen bei mehreren Nutzern eine Cloud-Sandbox ein, denn [lokale Läufe sind nicht voneinander isoliert](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security).**",
    quickAnswerTop: {
      de: {
        question: "Kann ein Team selbst gehostetes Agenta nutzen?",
        answer: "Ja. Agenten werden im Chat gebaut und im Team geteilt, das Selbsthosten ist kostenlos. Schränken Sie die Registrierung ein, nutzen Sie eine aktuelle Version und bei mehreren Nutzern die Daytona-Cloud-Sandbox, denn lokale Läufe teilen sich einen Container.",
        bullets: [
          "Open Source unter MIT-Lizenz, ausgenommen die `ee/`-Ordner.",
          "Selbsthosten ist kostenlos; die Cloud hat eine Gratisstufe und Bezahltarife.",
          "Funktioniert mit Ollama und anderen OpenAI-kompatiblen Endpunkten.",
          "Benötigt Docker, Docker Compose, Bash und Python 3."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Agenta?",
        anchor: "what-is-agenta"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Agenta ein",
        anchor: "setup"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Was die App kann",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Datenfluss und Zugriff",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen sie sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen, die man kennen sollte",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativen",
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
            text: "Agenta ist ein webbasierter Open-Source-Arbeitsbereich, in dem Sie Agenten per Chat bauen und für ein Team betreiben, in der Cloud oder auf eigenem Server."
          },
          {
            type: "plain-terms",
            text: "Sie beschreiben eine Aufgabe im Chat, verbinden die nötigen Apps, und der Agent erledigt sie auf Anfrage, nach Zeitplan oder bei einem Ereignis."
          }
        ],
        items: [
          "Anbieter: Agentatech UG, Berlin.",
          "Aktuelle Version: [v0.133.10](https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10), veröffentlicht am 29. Dezember 2026.",
          "Bekannt war das Projekt für Prompt-Verwaltung und Evaluation; diese Werkzeuge gehören nun zu einem Entwicklermodus innerhalb eines Agenten-Arbeitsbereichs.",
          "Chatkanäle: Web-App, Slack, Telegram und WhatsApp Business.",
          "Cloud-Tarife beginnen kostenlos; Starter kostet 29 $ pro Monat (Stand 1. Januar 2027)."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind README, Dokumentation, Lizenz und Sicherheitshinweise, gelesen am 1. Januar 2027. PromptQuorum hat Agenta weder installiert noch ausgeführt oder auf Sicherheit getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Agenta",
        content: "**Beginnen Sie bei der Version: Agentas [Sicherheitshinweise](https://github.com/Agenta-AI/agenta/security/advisories) nennen kritische Lücken in älteren Ausgaben, mit Korrekturen bis v0.133.6.**",
        items: [
          "Aktualisieren: Wer selbst hostet und eine ältere Version als v0.133.6 nutzt, sollte aktualisieren; aktuell ist v0.133.10.",
          "Registrierung: Sie ist [ab Werk offen](https://agenta.ai/docs/self-host/quick-start); wer die Instanz erreicht, kann ein Konto anlegen.",
          "Isolierung: Entscheiden Sie zwischen lokalen Läufen und einer Cloud-Sandbox; siehe Datenfluss und Zugriff.",
          "Lokale Modelle: Für den Zugriff auf Ollama sind Zusatzeinstellungen nötig; siehe Anforderungen.",
          "Telemetrie: Sie ist [ab Werk eingeschaltet](https://agenta.ai/docs/self-host/reference/telemetry)."
        ],
        note: "Gelesen am 1. Januar 2027 in README, Dokumentation, Lizenz und den Hinweisen auf GitHub."
      },
      overview: {
        id: "what-is-agenta",
        title: "Was ist Agenta?",
        content: [
          "**Agenta ist ein Arbeitsbereich für Agenten, die wiederkehrende Arbeit erledigen, veröffentlicht im Repository [Agenta-AI/agenta](https://github.com/Agenta-AI/agenta).** Laut [README](https://github.com/Agenta-AI/agenta/blob/main/README.md) ist es weder eine Programmierumgebung noch ein Assistent für Einzelpersonen noch ein visueller Workflow-Baukasten: Sie zeichnen die Schritte nicht, der Agent ermittelt sie selbst.",
          "Jeder Agent hat Anweisungen, Werkzeuge, Gedächtnis und Skills und läuft auf einem Harness (dem Programm, das das Modell steuert): Claude Code, Pi oder Codex."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Der dokumentierte Weg zum Selbsthosten ist Docker Compose; der Block unten zeigt die wichtigsten Befehle nach dem Klonen.** Der [Quick Start](https://agenta.ai/docs/self-host/quick-start) verlangt außerdem neun geheime Schlüssel vor dem ersten Start."
        ],
        columns: [
          "Weg",
          "Bezug"
        ],
        rows: [
          {
            Weg: "Cloud",
            Bezug: "[Agenta Cloud](https://cloud.agenta.ai); [Tarife](https://agenta.ai/pricing)"
          },
          {
            Weg: "Selbst hosten",
            Bezug: "[Schnellstart mit Docker Compose](https://agenta.ai/docs/self-host/quick-start)"
          },
          {
            Weg: "Website",
            Bezug: "[agenta.ai](https://agenta.ai)"
          },
          {
            Weg: "Quellcode",
            Bezug: "[GitHub-Repository](https://github.com/Agenta-AI/agenta)"
          },
          {
            Weg: "Datenschutz",
            Bezug: "[Datenschutzerklärung](https://agenta.ai/docs/administration/security/privacy-policy)"
          }
        ],
        codeBlock: "git clone --depth 1 --filter=blob:none --sparse https://github.com/Agenta-AI/agenta\ncd agenta\ngit sparse-checkout set hosting/docker-compose api/oss/databases/postgres api/ee/databases/postgres\ncp hosting/docker-compose/oss/env.oss.gh.example hosting/docker-compose/oss/.env.oss.gh\n# neun geheime Schlüssel in .env.oss.gh setzen (siehe Quick Start)\nbash hosting/docker-compose/store-keys.sh hosting/docker-compose/oss/.env.oss.gh\nbash hosting/docker-compose/run.sh --oss --gh --env-file .env.oss.gh --no-tunnel --up\n# then open http://localhost",
        codeLanguage: "bash",
        note: "Cloud-Preise laut [Preisseite](https://agenta.ai/pricing): Hobby 0 $, Starter 29 $ pro Monat, Business 299 $ pro Monat, Enterprise auf Anfrage. Die Open-Source-Version selbst zu betreiben ist kostenlos. Ohne Lizenzschlüssel gilt [ein Projekt je Organisation](https://agenta.ai/docs/self-host/reference/license-keys); ein kostenloser Registrierungsschlüssel hebt die Grenze auf, einige Enterprise-Funktionen brauchen einen bezahlten Schlüssel."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Agenta ein",
        content: [
          "**Die Schritte folgen dem [Quick Start zum Selbsthosten](https://agenta.ai/docs/self-host/quick-start).**"
        ],
        numberedItems: [
          "Klonen Sie das Repository mit Sparse-Checkout wie im Block oben.",
          "Kopieren Sie env.oss.gh.example nach .env.oss.gh.",
          "Setzen Sie die neun geheimen Schlüssel; API und Startskript lehnen bei mehreren davon Platzhalter ab.",
          "Führen Sie store-keys.sh und dann run.sh mit den Optionen --oss --gh aus.",
          "Öffnen Sie http://localhost, registrieren Sie sich und schränken Sie die Registrierung ein, wenn andere den Server erreichen.",
          "Zum Aktualisieren git pull ausführen und erneut mit --pull always starten."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Agenta benötigt Docker, Docker Compose, Bash und Python 3; der Quick Start nennt keine Mindestwerte für RAM oder Speicherplatz.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Software",
            "Laut Quellen": "Docker, Docker Compose, Bash, Python 3"
          },
          {
            Punkt: "Speicher",
            "Laut Quellen": "Kein Wert im Quick Start; bei Neustarts der Web-App Docker mehr Speicher geben"
          },
          {
            Punkt: "Modelle",
            "Laut Quellen": "API-Schlüssel, Abo oder lokales Modell"
          },
          {
            Punkt: "Lokale Modelle",
            "Laut Quellen": "OpenAI-kompatibel oder Ollama, über den Pi-Harness"
          },
          {
            Punkt: "Cloud-Sandbox",
            "Laut Quellen": "Optional Daytona-Konto; API muss öffentlich sein"
          }
        ],
        note: "Für Ollama unter einer privaten oder unverschlüsselten HTTP-Adresse blockieren die Standard-Compose-Dateien laut [Netzwerk-Seite](https://agenta.ai/docs/self-host/reference/networking) den Aufruf, bis Sie `AGENTA_GATEWAYS_INSECURE_EGRESS_ALLOWED=true` setzen und zum Speichern und Testen des Anbieters `AGENTA_INSECURE_EGRESS_ALLOWED=true`. Dann kann jeder Nutzer, der einen eigenen Anbieter anlegen darf, den Server Adressen in Ihrem Netz aufrufen lassen."
      },
      features: {
        id: "key-features",
        title: "Was die App kann",
        content: [
          "**Laut README und Dokumentation sind dies die wichtigsten Funktionen.**"
        ],
        items: [
          "**Bauen per Chat.** Aufgabe beschreiben, Apps verbinden und den Agenten mit Rückmeldungen korrigieren.",
          "**Automatisierungen.** Läufe nach Zeitplan oder bei Ereignissen in verbundenen Apps, mit Verlauf jedes Laufs.",
          "**Werkzeuge.** MCP-Server, eigene Geheimnisse und über 1.000 Apps über den Drittdienst Composio.",
          "**Eigener Computer.** Jeder Agent erhält Browser und Dateisystem sowie Gedächtnis und Skills, die er verfeinern kann.",
          "**Modellwahl.** [Gehostete Anbieter, OpenAI-kompatible Endpunkte und Ollama](https://agenta.ai/docs/concepts/harnesses-and-models); die Auswahl hängt vom Harness ab.",
          "**Entwicklermodus.** Prompts, Traces und Evaluationen, die einen Agenten an Testfällen bewerten.",
          "**Teams.** Geteilte Agenten, Rollen, Versionsverlauf und Agenten, die andere Agenten aufrufen."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "Beschreiben Sie im Chat eine wiederkehrende Aufgabe, etwa Recherche oder Support, und korrigieren Sie den Agenten per Rückmeldung.",
          "Verbinden Sie die nötigen Apps über MCP oder Composio.",
          "Legen Sie einen Zeitplan oder Ereignisauslöser fest und prüfen Sie den Verlauf.",
          "Sprechen Sie den Agenten über Slack, Telegram oder WhatsApp Business an.",
          "Lesen Sie im Entwicklermodus Traces und bewerten Sie den Agenten mit Testfällen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Zugriff",
        content: [
          "**Laut README läuft jede Sitzung in einer eigenen, isolierten Sandbox; die Selbsthosting-Dokumentation sagt, dass dies für die voreingestellten lokalen Läufe nicht gilt.** Lokale Läufe [teilen sich den Runner-Container](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security), samt Umgebungsvariablen, Runner-Token und eingebundenen Abo-Logins. Den Schutz zwischen Sitzungsordnern nennt die Dokumentation einen Schutz vor Versehen, keine Sicherheitsgrenze. Für mehrere Nutzer rät sie zur Daytona-Cloud-Sandbox, die den Agentencode zu einem Dritten verlagert; Sie können außerdem [Läufe ohne Sandbox ablehnen](https://agenta.ai/docs/self-host/reference/configuration).",
          "Prompts gehen an den Modellanbieter, den Sie verbinden. Mit einem lokalen Modell können sie auf Ihrer Hardware bleiben, doch verbundene Apps, Composio und eine Cloud-Sandbox sind Netzdienste.",
          "Die [Telemetrie](https://agenta.ai/docs/self-host/reference/telemetry) beim Selbsthosten meldet Nutzungsdaten, laut Dokumentation aber keine Prompts, Traces oder Ausgaben. `AGENTA_TELEMETRY_ENABLED=false` schaltet das meiste ab; eine neue Instanz sendet weiterhin einen Installations-Ping, und die Update-Prüfung hat einen eigenen Schalter."
        ],
        callouts: [
          {
            type: "note",
            text: "Ein Agenta-[Sicherheitshinweis](https://github.com/Agenta-AI/agenta/security/advisories) beschreibt zudem eine Lücke in Agenta Cloud, durch die Anbieterschlüssel fremder Projekte lesbar sein konnten; laut Hinweis wurde sie im Februar 2026 geschlossen und selbst gehostete Installationen waren nicht betroffen."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Registrierung offen lassen.** Ab Werk erhält jeder, der die Instanz erreicht, eine eigene Organisation.",
          "**Ollama-Aufrufe blockiert.** Die Standard-Compose-Dateien sperren private Adressen, bis Sie die [Egress-Einstellungen](https://agenta.ai/docs/self-host/reference/networking) ändern; das erweitert auch, was eigene Provider erreichen.",
          "**Zu wenig Docker-Speicher.** Startet der Web-App-Container ständig neu, geben Sie Docker mehr Speicher.",
          "**Port 80 nicht verfügbar.** Rootless Docker braucht einen anderen Port, etwa 8090, in der Env-Datei.",
          "**Rechtefehler bei Docker.** Nutzen Sie sudo oder die Gruppe docker; diese Gruppe entspricht Root-Rechten auf dem Rechner."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sie sich eignet",
        items: [
          "**Kleine Teams**, die gemeinsame Agenten für wiederkehrende Arbeit wie Recherche, Support oder Betrieb wollen.",
          "**Selbsthoster mit Docker-Erfahrung**, die Schlüssel setzen, die Registrierung beschränken und die Version aktuell halten.",
          "**Entwickler**, die Traces und Testfall-Evaluationen direkt neben den Agenten brauchen."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen, die man kennen sollte",
        items: [
          "**Hardwarebedarf.** Der Quick Start nennt keine Mindestwerte für RAM oder Speicherplatz.",
          "**Lokale Modelle.** Die Werkzeugnutzung hängt vom Modell ab; kleine Modelle kommen damit womöglich schlecht zurecht.",
          "**Isolierung.** Lokale Läufe sind keine Sicherheitsgrenze; für Personen ohne Vertrauen die Cloud-Sandbox nutzen.",
          "**Bezahlfunktionen.** Einige Enterprise-Funktionen brauchen einen kostenpflichtigen Lizenzschlüssel."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen",
        columns: [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wählen, wenn"
        ],
        rows: [
          {
            Tool: "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "MIT",
            "Wählen, wenn": "Sie einen eigenen Agenten wollen, der programmiert"
          },
          {
            Tool: "[OpenClaw](/de/power-local-llm/openclaw-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "MIT",
            "Wählen, wenn": "Sie ein Framework für Assistenten suchen"
          },
          {
            Tool: "[n8n](/de/power-local-llm/n8n-review)",
            Plattformen: "Web, Mac, Windows, Linux",
            Lizenz: "Sustainable Use",
            "Wählen, wenn": "die Schritte feststehen und gezeichnet werden"
          }
        ],
        note: "Agenta passt, wenn ein Team Agenten, deren Versionen und Laufverlauf teilen soll."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Agenta noch ein Werkzeug für Prompt-Verwaltung und Evaluation?",
            a: "Diese Funktionen gibt es weiter im Entwicklermodus. Das Hauptprodukt ist jetzt der Agenten-Arbeitsbereich."
          },
          {
            q: "Kann ich mein Claude- oder ChatGPT-Abo nutzen?",
            a: "Laut README ja. Beim Selbsthosten ist ein eingebundener persönlicher Login für eine einzelne betreibende Person gedacht."
          },
          {
            q: "Ist ganz Agenta Open Source?",
            a: "Der Hauptcode steht unter MIT-Lizenz; die `ee/`-Ordner und der Website-Ordner haben eigene Lizenzen."
          },
          {
            q: "Läuft es ohne Internetzugang?",
            a: "Das ist nicht als unterstützter Modus dokumentiert. Ein lokales Modell erspart die Aufrufe an gehostete Modelle; Composio-Apps und eine Cloud-Sandbox brauchen weiter das Netz."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Agenta ist ein breiter, sehr aktiv entwickelter Agenten-Arbeitsbereich mit kostenlosem Selbsthosting und Unterstützung lokaler Modelle. Die Voreinstellungen passen eher zu einem einzelnen vertrauenswürdigen Betreiber oder einem Team, das sich vertraut, als zu einem offenen gemeinsamen Server: Registrierung einschränken, Läufe mehrerer Nutzer in eine Cloud-Sandbox verlegen und Releases verfolgen, denn die Sicherheitshinweise beschreiben kritische Lücken in älteren Versionen. Wer die Konfiguration übernimmt, erhält versionierte Agenten und Traces; Einzelnutzer fahren vielleicht mit einem einfacheren lokalen Agenten besser."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/Agenta-AI/agenta/blob/main/README.md) — Funktionen und Ausrichtung, gelesen am 1. Januar 2027.",
          "[Schnellstart](https://agenta.ai/docs/self-host/quick-start) — Installation und offene Registrierung.",
          "[Sandbox-Isolierung](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security) — was lokale Läufe teilen.",
          "[Netzwerk](https://agenta.ai/docs/self-host/reference/networking) — private Modell-Endpunkte.",
          "[Telemetrie](https://agenta.ai/docs/self-host/reference/telemetry) — was eine eigene Instanz sendet.",
          "[Sicherheitshinweise](https://github.com/Agenta-AI/agenta/security/advisories) — betroffene und korrigierte Versionen.",
          "[Preise](https://agenta.ai/pricing) — Tarife, gelesen am 1. Januar 2027.",
          "[Impressum](https://agenta.ai/imprint) — Firma und Anschrift."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review) — ein autonomer Agent zum Selbstbetreiben.",
          "[OpenClaw-Rezension](/de/power-local-llm/openclaw-review) — Framework für Agenten-Workflows.",
          "[n8n-Rezension](/de/power-local-llm/n8n-review) — Workflow-Automatisierung mit KI-Schritten.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der ganze Katalog lokaler KI-Werkzeuge."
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
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/agenta-review-hero-fr.webp",
    title: "Avis Agenta : créer et partager des agents par le chat",
    seoTitle: "Avis Agenta : créer et partager des agents par le chat",
    intro: "Agenta est un espace de travail open source, édité par une société berlinoise, où vous créez des agents IA en discutant avec eux et les partagez avec une équipe. Vous pouvez utiliser le cloud ou l'héberger vous-même avec Docker, y compris avec une IA locale via Ollama. Cet avis repose sur le [README](https://github.com/Agenta-AI/agenta/blob/main/README.md), la [documentation](https://agenta.ai/docs), la licence, la page des tarifs et les avis de sécurité.",
    metaDescription: "Agenta crée des agents IA par la discussion et les partage en équipe, dans le cloud ou sur votre serveur avec Ollama. Installation, besoins et sécurité.",
    twitterDescription: "Agenta crée des agents IA par la discussion et les partage en équipe, dans le cloud ou sur votre serveur avec Ollama. Installation, besoins et sécurité.",
    audience: "Équipes et auto-hébergeurs qui veulent des agents partagés et doivent connaître les réglages de sécurité par défaut, les modèles locaux, les coûts et le flux de données.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Agenta",
    targetKeywords: [
      "agenta",
      "auto-héberger agenta",
      "avis agenta ai",
      "agenta ollama",
      "plateforme d'agents open source",
      "tarifs agenta"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Avec Agenta, vous créez des agents IA en discutant avec eux et vous les partagez avec votre équipe, dans le cloud ou en auto-hébergement avec Docker.** Selon sa documentation, une instance auto-hébergée peut aussi utiliser des modèles locaux via Ollama. **Avant d'ajouter des personnes à votre installation, limitez les inscriptions et utilisez un bac à sable cloud à plusieurs, car [les exécutions locales ne sont pas isolées entre elles](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security).**",
    quickAnswerTop: {
      fr: {
        question: "Une équipe peut-elle utiliser Agenta auto-hébergé ?",
        answer: "Oui. Les agents se créent par la discussion et se partagent en équipe, et l'auto-hébergement est gratuit. Limitez les inscriptions, utilisez une version récente et, à plusieurs, le bac à sable cloud Daytona, car les exécutions locales partagent un conteneur.",
        bullets: [
          "Open source sous licence MIT, hors dossiers `ee/`.",
          "L'auto-hébergement est gratuit ; le cloud a une offre gratuite et des offres payantes.",
          "Fonctionne avec Ollama et d'autres points d'accès compatibles OpenAI.",
          "Nécessite Docker, Docker Compose, Bash et Python 3."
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
        label: "Avant d'installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce qu'Agenta ?",
        anchor: "what-is-agenta"
      },
      {
        label: "Où l'obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Agenta",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Ce qu'il sait faire",
        anchor: "key-features"
      },
      {
        label: "Exemples d'utilisation",
        anchor: "usage"
      },
      {
        label: "Flux de données et accès",
        anchor: "privacy"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Limites à connaître",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternatives",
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
        label: "Pour aller plus loin",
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
            text: "Agenta est un espace de travail web open source pour créer des agents par la discussion et les faire tourner pour une équipe, dans le cloud ou sur votre serveur."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez une tâche dans une conversation, connectez les applications utiles, et l'agent travaille à la demande, selon un horaire ou après un événement."
          }
        ],
        items: [
          "Éditeur : Agentatech UG, Berlin, Allemagne.",
          "Version actuelle : [v0.133.10](https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10), publiée le 29 décembre 2026.",
          "Le projet était connu pour la gestion de prompts et l'évaluation ; ces outils font désormais partie d'un mode développeur au sein d'un espace pour agents.",
          "Canaux : application web, Slack, Telegram et WhatsApp Business.",
          "Les offres cloud commencent gratuitement ; Starter coûte 29 $ par mois (relevé le 1er janvier 2027)."
        ],
        callouts: [
          {
            type: "note",
            text: "D'après le README, la documentation, la licence et les avis de sécurité, lus le 1er janvier 2027. PromptQuorum n'a ni installé, ni exécuté, ni audité Agenta."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer Agenta",
        content: "**Commencez par la version : les [avis de sécurité](https://github.com/Agenta-AI/agenta/security/advisories) d'Agenta signalent des failles critiques dans les anciennes versions, corrigées jusqu'à la v0.133.6.**",
        items: [
          "Mise à jour : en auto-hébergement, toute version antérieure à v0.133.6 doit être mise à niveau ; la version actuelle est la v0.133.10.",
          "Inscriptions : elles sont [ouvertes par défaut](https://agenta.ai/docs/self-host/quick-start) ; toute personne qui atteint l'instance peut créer un compte.",
          "Isolation : choisissez entre exécutions locales et bac à sable cloud ; voir Flux de données et accès.",
          "Modèles locaux : joindre Ollama demande des réglages ; voir Configuration requise.",
          "Télémétrie : elle est [activée par défaut](https://agenta.ai/docs/self-host/reference/telemetry)."
        ],
        note: "Lu le 1er janvier 2027 dans le README, la documentation, la licence et les avis GitHub."
      },
      overview: {
        id: "what-is-agenta",
        title: "Qu'est-ce qu'Agenta ?",
        content: [
          "**Agenta est un espace de travail pour des agents chargés de tâches récurrentes, publié dans le dépôt [Agenta-AI/agenta](https://github.com/Agenta-AI/agenta).** Selon le [README](https://github.com/Agenta-AI/agenta/blob/main/README.md), ce n'est ni un environnement de programmation, ni un assistant personnel mono-utilisateur, ni un constructeur visuel de workflows : vous ne dessinez pas les étapes, l'agent les détermine.",
          "Chaque agent a des instructions, des outils, une mémoire et des compétences, et s'exécute sur un harnais (le programme qui pilote le modèle) : Claude Code, Pi ou Codex."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l'obtenir",
        content: [
          "**La voie documentée pour l'auto-hébergement est Docker Compose ; le bloc ci-dessous montre les principales commandes après le clonage.** Le [guide de démarrage](https://agenta.ai/docs/self-host/quick-start) demande aussi de définir neuf clés secrètes avant le premier lancement."
        ],
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "Cloud",
            "Comment l'obtenir": "[Agenta Cloud](https://cloud.agenta.ai) ; [offres](https://agenta.ai/pricing)"
          },
          {
            Option: "Auto-hébergé",
            "Comment l'obtenir": "[Démarrage Docker Compose](https://agenta.ai/docs/self-host/quick-start)"
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[agenta.ai](https://agenta.ai)"
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[Dépôt GitHub](https://github.com/Agenta-AI/agenta)"
          },
          {
            Option: "Confidentialité",
            "Comment l'obtenir": "[Politique de confidentialité](https://agenta.ai/docs/administration/security/privacy-policy)"
          }
        ],
        codeBlock: "git clone --depth 1 --filter=blob:none --sparse https://github.com/Agenta-AI/agenta\ncd agenta\ngit sparse-checkout set hosting/docker-compose api/oss/databases/postgres api/ee/databases/postgres\ncp hosting/docker-compose/oss/env.oss.gh.example hosting/docker-compose/oss/.env.oss.gh\n# définir les neuf clés secrètes dans .env.oss.gh (voir le guide)\nbash hosting/docker-compose/store-keys.sh hosting/docker-compose/oss/.env.oss.gh\nbash hosting/docker-compose/run.sh --oss --gh --env-file .env.oss.gh --no-tunnel --up\n# then open http://localhost",
        codeLanguage: "bash",
        note: "Tarifs cloud sur la [page des prix](https://agenta.ai/pricing) : Hobby 0 $, Starter 29 $ par mois, Business 299 $ par mois, Enterprise sur demande. Héberger soi-même la version open source est gratuit. Sans clé de licence, une instance est limitée à [un projet par organisation](https://agenta.ai/docs/self-host/reference/license-keys) ; une clé d'enregistrement gratuite lève cette limite et certaines fonctions d'entreprise exigent une clé payante."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Agenta",
        content: [
          "**Les étapes suivent le [guide de démarrage auto-hébergé](https://agenta.ai/docs/self-host/quick-start).**"
        ],
        numberedItems: [
          "Clonez le dépôt en extraction partielle, comme dans le bloc ci-dessus.",
          "Copiez env.oss.gh.example vers .env.oss.gh.",
          "Définissez les neuf clés secrètes ; l'API et le script de lancement refusent les valeurs d'exemple pour plusieurs d'entre elles.",
          "Lancez store-keys.sh, puis run.sh avec les options --oss --gh.",
          "Ouvrez http://localhost, inscrivez-vous, puis limitez les inscriptions si d'autres peuvent atteindre le serveur.",
          "Pour mettre à jour, faites git pull et relancez avec --pull always."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Agenta nécessite Docker, Docker Compose, Bash et Python 3 ; le guide de démarrage ne donne aucun minimum de RAM ou de disque.**"
        ],
        columns: [
          "Élément",
          "Selon les sources"
        ],
        rows: [
          {
            "Élément": "Logiciels",
            "Selon les sources": "Docker, Docker Compose, Bash, Python 3"
          },
          {
            "Élément": "Mémoire",
            "Selon les sources": "Aucun chiffre dans le guide ; ajoutez de la mémoire à Docker si l'application web redémarre"
          },
          {
            "Élément": "Modèles",
            "Selon les sources": "Clés d'API, abonnement ou modèle local"
          },
          {
            "Élément": "Modèles locaux",
            "Selon les sources": "Compatible OpenAI ou Ollama, via le harnais Pi"
          },
          {
            "Élément": "Bac à sable cloud",
            "Selon les sources": "Compte Daytona facultatif ; API publique requise"
          }
        ],
        note: "Pour Ollama à une adresse privée ou en HTTP, la [page réseau](https://agenta.ai/docs/self-host/reference/networking) indique que les fichiers Compose standard bloquent l'appel tant que vous n'ajoutez pas `AGENTA_GATEWAYS_INSECURE_EGRESS_ALLOWED=true` et, pour enregistrer et tester le fournisseur, `AGENTA_INSECURE_EGRESS_ALLOWED=true`. Ensuite, tout utilisateur autorisé à ajouter un fournisseur peut faire appeler au serveur des adresses de votre réseau."
      },
      features: {
        id: "key-features",
        title: "Ce qu'il sait faire",
        content: [
          "**D'après le README et la documentation, voici les fonctions principales.**"
        ],
        items: [
          "**Création par discussion.** Décrivez la tâche, connectez des applications et corrigez l'agent par vos retours.",
          "**Automatisations.** Exécutions planifiées ou déclenchées par un événement, avec l'historique de chacune.",
          "**Outils.** Serveurs MCP, vos propres secrets et plus de 1 000 applications via le service tiers Composio.",
          "**Son propre ordinateur.** Chaque agent dispose d'un navigateur, d'un système de fichiers, d'une mémoire et de compétences qu'il affine.",
          "**Choix des modèles.** [Fournisseurs hébergés, points d'accès compatibles OpenAI et Ollama](https://agenta.ai/docs/concepts/harnesses-and-models) ; le choix dépend du harnais.",
          "**Mode développeur.** Prompts, traces et évaluations qui notent un agent sur des cas de test.",
          "**Équipes.** Agents partagés, rôles, historique des versions et agents qui en appellent d'autres."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'utilisation",
        items: [
          "Décrivez dans le chat une tâche récurrente, comme une recherche ou du support, et corrigez l'agent par vos retours.",
          "Connectez les applications utiles via MCP ou Composio.",
          "Fixez un horaire ou un déclencheur et consultez l'historique des exécutions.",
          "Parlez à l'agent depuis Slack, Telegram ou WhatsApp Business.",
          "En mode développeur, lisez les traces et notez l'agent sur des cas de test."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et accès",
        content: [
          "**Le README indique que chaque session s'exécute dans son propre bac à sable isolé ; la documentation d'auto-hébergement précise que ce n'est pas le cas des exécutions locales, qui sont le réglage par défaut.** Les exécutions locales [partagent le conteneur d'exécution](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security), y compris ses variables d'environnement, le jeton du runner et toute connexion d'abonnement montée. La documentation présente la protection entre dossiers de session comme une protection contre les accidents, pas comme une barrière de sécurité. À plusieurs, elle conseille le bac à sable cloud Daytona, qui déplace le code des agents chez un tiers ; vous pouvez aussi [refuser les exécutions sans bac à sable](https://agenta.ai/docs/self-host/reference/configuration).",
          "Les prompts partent vers le fournisseur de modèle que vous connectez. Avec un modèle local ils peuvent rester sur votre matériel, mais les applications connectées, Composio et un bac à sable cloud sont des services en réseau.",
          "La [télémétrie](https://agenta.ai/docs/self-host/reference/telemetry) en auto-hébergement envoie des données d'usage mais, selon la documentation, ni prompts, ni traces, ni sorties. `AGENTA_TELEMETRY_ENABLED=false` en coupe l'essentiel ; une nouvelle instance envoie tout de même un signal d'installation et la recherche de mises à jour a son propre interrupteur."
        ],
        callouts: [
          {
            type: "note",
            text: "Un [avis de sécurité](https://github.com/Agenta-AI/agenta/security/advisories) d'Agenta décrit aussi une faille d'Agenta Cloud pouvant exposer les clés de fournisseurs d'autres projets ; selon l'avis, elle a été corrigée en février 2026 et les installations auto-hébergées n'étaient pas concernées."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Laisser les inscriptions ouvertes.** Par défaut, toute personne qui atteint l'instance obtient sa propre organisation.",
          "**Appels Ollama bloqués.** Les fichiers Compose standard bloquent les adresses privées tant que vous ne modifiez pas les [réglages de sortie réseau](https://agenta.ai/docs/self-host/reference/networking), ce qui élargit aussi ce que les fournisseurs personnalisés peuvent atteindre.",
          "**Trop peu de mémoire pour Docker.** Si le conteneur web redémarre sans cesse, donnez plus de mémoire à Docker.",
          "**Port 80 indisponible.** Docker sans privilèges a besoin d'un autre port, comme 8090, dans le fichier d'environnement.",
          "**Erreurs de permission Docker.** Utilisez sudo ou le groupe docker ; ce groupe équivaut à root sur la machine."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les petites équipes** qui veulent des agents partagés pour des tâches récurrentes : veille, support, exploitation.",
          "**Les auto-hébergeurs à l'aise avec Docker**, capables de définir les clés, limiter les inscriptions et tenir la version à jour.",
          "**Les développeurs** qui veulent traces et évaluations à côté des agents."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Matériel.** Le guide de démarrage ne donne aucun minimum de RAM ou de disque.",
          "**Modèles locaux.** L'usage des outils dépend du modèle ; les petits modèles risquent de mal s'en sortir.",
          "**Isolation.** Les exécutions locales ne sont pas une barrière de sécurité ; pour des personnes sans confiance, utilisez le bac à sable cloud.",
          "**Fonctions payantes.** Certaines fonctions entreprise exigent une clé de licence payante."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Outil",
          "Plateformes",
          "Licence",
          "À choisir si"
        ],
        rows: [
          {
            Outil: "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "MIT",
            "À choisir si": "vous voulez un agent à vous qui programme"
          },
          {
            Outil: "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "MIT",
            "À choisir si": "vous cherchez un framework d'assistant"
          },
          {
            Outil: "[n8n](/fr/power-local-llm/n8n-review)",
            Plateformes: "Web, Mac, Windows, Linux",
            Licence: "Sustainable Use",
            "À choisir si": "vos étapes sont fixes et à dessiner"
          }
        ],
        note: "Agenta convient quand une équipe doit partager des agents, leurs versions et leur historique."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Agenta reste-t-il un outil de gestion de prompts et d'évaluation ?",
            a: "Ces fonctions existent toujours dans le mode développeur. Le produit principal est désormais l'espace pour agents."
          },
          {
            q: "Puis-je utiliser mon abonnement Claude ou ChatGPT ?",
            a: "Oui, selon le README. En auto-hébergement, un identifiant personnel monté est prévu pour un seul opérateur."
          },
          {
            q: "Tout Agenta est-il open source ?",
            a: "Le code principal est sous licence MIT ; les dossiers `ee/` et celui du site ont leurs propres licences."
          },
          {
            q: "Fonctionne-t-il sans Internet ?",
            a: "Ce n'est pas documenté comme mode pris en charge. Un modèle local évite les appels aux modèles hébergés ; les applications Composio et un bac à sable cloud ont toujours besoin du réseau."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Agenta est un espace de travail pour agents complet et très activement développé, avec auto-hébergement gratuit et prise en charge des modèles locaux. Ses réglages par défaut conviennent davantage à un opérateur unique de confiance ou à une équipe soudée qu'à un serveur partagé ouvert : limitez les inscriptions, déplacez les exécutions à plusieurs vers un bac à sable cloud et suivez les versions, car les avis décrivent des failles critiques dans les anciennes. Les équipes prêtes à le configurer obtiennent des agents versionnés et des traces ; un utilisateur seul préférera peut-être un agent local plus simple."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/Agenta-AI/agenta/blob/main/README.md) — fonctions et positionnement, lu le 1er janvier 2027.",
          "[Démarrage rapide](https://agenta.ai/docs/self-host/quick-start) — installation et inscriptions ouvertes.",
          "[Isolation des bacs à sable](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security) — ce que partagent les exécutions locales.",
          "[Réseau](https://agenta.ai/docs/self-host/reference/networking) — points d'accès privés pour les modèles.",
          "[Télémétrie](https://agenta.ai/docs/self-host/reference/telemetry) — ce qu'envoie une instance.",
          "[Avis de sécurité](https://github.com/Agenta-AI/agenta/security/advisories) — versions concernées et corrigées.",
          "[Tarifs](https://agenta.ai/pricing) — offres lues le 1er janvier 2027.",
          "[Mentions légales](https://agenta.ai/imprint) — société et adresse."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Pour aller plus loin",
        items: [
          "[Avis sur Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome à héberger soi-même.",
          "[Avis sur OpenClaw](/fr/power-local-llm/openclaw-review) — un framework de workflows d'agents.",
          "[Avis sur n8n](/fr/power-local-llm/n8n-review) — automatisation de workflows avec étapes IA.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — tout le catalogue des outils d'IA locale."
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
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/agenta-review-hero-es.webp",
    title: "Reseña de Agenta: crea y comparte agentes por chat",
    seoTitle: "Reseña de Agenta: crea y comparte agentes por chat",
    intro: "Agenta es un espacio de trabajo de código abierto, de una empresa de Berlín, donde creas agentes de IA conversando con ellos y los compartes con un equipo. Puedes usar la nube o alojarlo tú con Docker, también con IA local mediante Ollama. Esta reseña se basa en el [README](https://github.com/Agenta-AI/agenta/blob/main/README.md), la [documentación](https://agenta.ai/docs), la licencia, la página de precios y los avisos de seguridad.",
    metaDescription: "Agenta crea agentes de IA conversando y los comparte en equipo, en la nube o en tu propio servidor con Ollama. Instalación, requisitos y seguridad.",
    twitterDescription: "Agenta crea agentes de IA conversando y los comparte en equipo, en la nube o en tu propio servidor con Ollama. Instalación, requisitos y seguridad.",
    audience: "Equipos y usuarios que autoalojan, quieren agentes compartidos y necesitan conocer la seguridad por defecto, los modelos locales, los costes y el flujo de datos.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Agenta",
    targetKeywords: [
      "agenta",
      "autoalojar agenta",
      "reseña agenta ai",
      "agenta ollama",
      "plataforma de agentes de código abierto",
      "precios agenta"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Con Agenta creas agentes de IA conversando con ellos y los compartes con tu equipo, en la nube o autoalojado con Docker.** Según su documentación, una instalación propia también puede usar modelos locales mediante Ollama. **Antes de sumar personas a tu instalación, restringe el registro y usa un sandbox en la nube si son varios, porque [las ejecuciones locales no están aisladas entre sí](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security).**",
    quickAnswerTop: {
      es: {
        question: "¿Puede un equipo usar Agenta autoalojado?",
        answer: "Sí. Los agentes se crean conversando y se comparten en equipo, y autoalojarlo es gratis. Restringe el registro, usa una versión actual y, si son varios, el sandbox en la nube Daytona, porque las ejecuciones locales comparten un contenedor.",
        bullets: [
          "Código abierto con licencia MIT, salvo las carpetas `ee/`.",
          "Autoalojarlo es gratis; la nube tiene un plan gratuito y planes de pago.",
          "Funciona con Ollama y otros puntos compatibles con OpenAI.",
          "Necesita Docker, Docker Compose, Bash y Python 3."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Agenta?",
        anchor: "what-is-agenta"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Agenta",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Qué puede hacer",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Flujo de datos y acceso",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Límites que conviene conocer",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativas",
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
            text: "Agenta es un espacio de trabajo web y abierto para crear agentes conversando y usarlos en equipo, en la nube o en tu propio servidor."
          },
          {
            type: "plain-terms",
            text: "Describes una tarea en un chat, conectas las aplicaciones necesarias y el agente trabaja cuando se lo pides, según un horario o ante un evento."
          }
        ],
        items: [
          "Desarrollador: Agentatech UG, Berlín, Alemania.",
          "Versión actual: [v0.133.10](https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10), publicada el 29 de diciembre de 2026.",
          "El proyecto era conocido por gestionar y evaluar prompts; esas herramientas forman ahora parte de un modo desarrollador dentro de un espacio para agentes.",
          "Canales: aplicación web, Slack, Telegram y WhatsApp Business.",
          "Los planes en la nube empiezan gratis; Starter cuesta 29 $ al mes (leído el 1 de enero de 2027)."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el README, la documentación, la licencia y los avisos, leídos el 1 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni auditado Agenta."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Agenta",
        content: "**Empieza por la versión: los [avisos de seguridad](https://github.com/Agenta-AI/agenta/security/advisories) de Agenta enumeran fallos críticos en versiones antiguas, con correcciones hasta la v0.133.6.**",
        items: [
          "Actualiza: quien autoaloje una versión anterior a v0.133.6 debe actualizar; la versión actual es la v0.133.10.",
          "Registro: está [abierto por defecto](https://agenta.ai/docs/self-host/quick-start); cualquiera que llegue a la instancia puede crear una cuenta.",
          "Aislamiento: elige entre ejecuciones locales y un sandbox en la nube; consulta Flujo de datos y acceso.",
          "Modelos locales: llegar a Ollama exige ajustes; consulta Requisitos.",
          "Telemetría: está [activada por defecto](https://agenta.ai/docs/self-host/reference/telemetry)."
        ],
        note: "Leído el 1 de enero de 2027 en el README, la documentación, la licencia y los avisos de GitHub."
      },
      overview: {
        id: "what-is-agenta",
        title: "¿Qué es Agenta?",
        content: [
          "**Agenta es un espacio de trabajo para agentes que hacen tareas recurrentes, publicado en el repositorio [Agenta-AI/agenta](https://github.com/Agenta-AI/agenta).** Según el [README](https://github.com/Agenta-AI/agenta/blob/main/README.md), no es un entorno de programación, ni un asistente personal para una sola persona, ni un constructor visual de flujos: no dibujas los pasos, el agente los decide.",
          "Cada agente tiene instrucciones, herramientas, memoria y habilidades, y se ejecuta sobre un arnés (el programa que dirige el modelo): Claude Code, Pi o Codex."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**La vía documentada de autoalojamiento es Docker Compose; el bloque muestra los comandos principales tras clonar.** La [guía de inicio](https://agenta.ai/docs/self-host/quick-start) pide además definir nueve claves secretas antes del primer arranque."
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Nube",
            "Cómo obtenerlo": "[Agenta Cloud](https://cloud.agenta.ai); [planes](https://agenta.ai/pricing)"
          },
          {
            "Opción": "Autoalojado",
            "Cómo obtenerlo": "[Guía rápida con Docker Compose](https://agenta.ai/docs/self-host/quick-start)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[agenta.ai](https://agenta.ai)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[Repositorio en GitHub](https://github.com/Agenta-AI/agenta)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[Política de privacidad](https://agenta.ai/docs/administration/security/privacy-policy)"
          }
        ],
        codeBlock: "git clone --depth 1 --filter=blob:none --sparse https://github.com/Agenta-AI/agenta\ncd agenta\ngit sparse-checkout set hosting/docker-compose api/oss/databases/postgres api/ee/databases/postgres\ncp hosting/docker-compose/oss/env.oss.gh.example hosting/docker-compose/oss/.env.oss.gh\n# define las nueve claves secretas en .env.oss.gh (ver la guía)\nbash hosting/docker-compose/store-keys.sh hosting/docker-compose/oss/.env.oss.gh\nbash hosting/docker-compose/run.sh --oss --gh --env-file .env.oss.gh --no-tunnel --up\n# then open http://localhost",
        codeLanguage: "bash",
        note: "Precios en la nube según la [página de precios](https://agenta.ai/pricing): Hobby 0 $, Starter 29 $ al mes, Business 299 $ al mes, Enterprise a consultar. Alojar tú la versión abierta es gratis. Sin clave de licencia hay [un proyecto por organización](https://agenta.ai/docs/self-host/reference/license-keys); una clave de registro gratuita quita ese límite y algunas funciones de empresa requieren clave de pago."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Agenta",
        content: [
          "**Estos pasos siguen la [guía de autoalojamiento](https://agenta.ai/docs/self-host/quick-start).**"
        ],
        numberedItems: [
          "Clona el repositorio con sparse checkout, como en el bloque anterior.",
          "Copia env.oss.gh.example a .env.oss.gh.",
          "Define las nueve claves secretas; la API y el script de arranque rechazan los valores de ejemplo en varias de ellas.",
          "Ejecuta store-keys.sh y luego run.sh con las opciones --oss --gh.",
          "Abre http://localhost, regístrate y restringe el registro si otros pueden llegar al servidor.",
          "Para actualizar, haz git pull y vuelve a arrancar con --pull always."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Agenta necesita Docker, Docker Compose, Bash y Python 3; la guía de inicio no indica un mínimo de RAM ni de disco.**"
        ],
        columns: [
          "Elemento",
          "Según las fuentes"
        ],
        rows: [
          {
            Elemento: "Software",
            "Según las fuentes": "Docker, Docker Compose, Bash, Python 3"
          },
          {
            Elemento: "Memoria",
            "Según las fuentes": "Sin cifra en la guía; da más memoria a Docker si la aplicación web se reinicia"
          },
          {
            Elemento: "Modelos",
            "Según las fuentes": "Claves de API, suscripción o modelo local"
          },
          {
            Elemento: "Modelos locales",
            "Según las fuentes": "Compatible con OpenAI u Ollama, con el arnés Pi"
          },
          {
            Elemento: "Sandbox en la nube",
            "Según las fuentes": "Cuenta Daytona opcional; la API debe ser pública"
          }
        ],
        note: "Para Ollama en una dirección privada o por HTTP, la [página de red](https://agenta.ai/docs/self-host/reference/networking) indica que los archivos Compose estándar bloquean la llamada hasta que añadas `AGENTA_GATEWAYS_INSECURE_EGRESS_ALLOWED=true` y, para guardar y probar el proveedor, `AGENTA_INSECURE_EGRESS_ALLOWED=true`. A partir de ahí, cualquier usuario que pueda añadir un proveedor puede hacer que el servidor llame a direcciones de tu red."
      },
      features: {
        id: "key-features",
        title: "Qué puede hacer",
        content: [
          "**Según el README y la documentación, estas son las funciones principales.**"
        ],
        items: [
          "**Crear conversando.** Describe la tarea, conecta aplicaciones y corrige al agente con tus comentarios.",
          "**Automatizaciones.** Ejecuciones programadas o por eventos en aplicaciones conectadas, con historial.",
          "**Herramientas.** Servidores MCP, tus propios secretos y más de 1.000 aplicaciones mediante el servicio externo Composio.",
          "**Su propio ordenador.** Cada agente tiene navegador, sistema de archivos, memoria y habilidades que puede mejorar.",
          "**Elección de modelos.** [Proveedores en la nube, puntos compatibles con OpenAI y Ollama](https://agenta.ai/docs/concepts/harnesses-and-models); las opciones dependen del arnés.",
          "**Modo desarrollador.** Prompts, trazas y evaluaciones que puntúan un agente con casos de prueba.",
          "**Equipos.** Agentes compartidos, roles, historial de versiones y agentes que llaman a otros."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "Describe en el chat una tarea recurrente, como investigación o soporte, y corrige al agente con tus comentarios.",
          "Conecta las apps necesarias mediante MCP o Composio.",
          "Define un horario o un disparador y revisa el historial de ejecuciones.",
          "Habla con el agente desde Slack, Telegram o WhatsApp Business.",
          "En el modo desarrollador, lee las trazas y puntúa al agente con casos de prueba."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y acceso",
        content: [
          "**El README dice que cada sesión se ejecuta en su propio sandbox aislado; la documentación de autoalojamiento indica que no es así en las ejecuciones locales, que son las predeterminadas.** Las ejecuciones locales [comparten el contenedor del ejecutor](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security), incluidas sus variables de entorno, el token del ejecutor y cualquier inicio de sesión de suscripción montado. La documentación describe la protección entre carpetas de sesión como protección contra accidentes, no como barrera de seguridad. Para varios usuarios aconseja el sandbox en la nube Daytona, que traslada el código de los agentes a un tercero; también puedes [rechazar ejecuciones sin sandbox](https://agenta.ai/docs/self-host/reference/configuration).",
          "Los prompts van al proveedor de modelos que conectes. Con un modelo local pueden quedarse en tu hardware, pero las aplicaciones conectadas, Composio y un sandbox en la nube son servicios en red.",
          "La [telemetría](https://agenta.ai/docs/self-host/reference/telemetry) al autoalojar envía datos de uso pero, según la documentación, ni prompts, ni trazas, ni salidas. `AGENTA_TELEMETRY_ENABLED=false` desactiva casi todo; una instancia nueva sigue enviando un aviso de instalación y la búsqueda de actualizaciones tiene su propio interruptor."
        ],
        callouts: [
          {
            type: "note",
            text: "Un [aviso de seguridad](https://github.com/Agenta-AI/agenta/security/advisories) de Agenta describe además un fallo en Agenta Cloud que podía exponer claves de proveedores de otros proyectos; según el aviso, se corrigió en febrero de 2026 y las instalaciones autoalojadas no se vieron afectadas."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Dejar el registro abierto.** Por defecto, quien llegue a la instancia obtiene su propia organización.",
          "**Llamadas a Ollama bloqueadas.** Los Compose estándar bloquean direcciones privadas hasta que cambies los [ajustes de salida de red](https://agenta.ai/docs/self-host/reference/networking), lo que también amplía lo que alcanzan los proveedores propios.",
          "**Poca memoria para Docker.** Si el contenedor web se reinicia sin parar, da más memoria a Docker.",
          "**Puerto 80 no disponible.** Docker sin root necesita otro puerto, como 8090, en el archivo de entorno.",
          "**Errores de permisos de Docker.** Usa sudo o el grupo docker; ese grupo equivale a root en la máquina."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos pequeños** que quieren agentes compartidos para trabajo recurrente como investigación, soporte u operaciones.",
          "**Quienes autoalojan y dominan Docker**, capaces de definir claves, limitar el registro y mantener la versión al día.",
          "**Desarrolladores** que quieren trazas y evaluaciones junto a los agentes."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene conocer",
        items: [
          "**Hardware.** La guía de inicio no indica un mínimo de RAM ni de disco.",
          "**Modelos locales.** El uso de herramientas depende del modelo; los modelos pequeños pueden manejarlo mal.",
          "**Aislamiento.** Las ejecuciones locales no son una barrera de seguridad; para personas sin confianza usa el sandbox en la nube.",
          "**Funciones de pago.** Algunas funciones empresariales requieren una clave de licencia de pago."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Elígela si"
        ],
        rows: [
          {
            Herramienta: "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "MIT",
            "Elígela si": "quieres un agente propio que programe"
          },
          {
            Herramienta: "[OpenClaw](/es/power-local-llm/openclaw-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "MIT",
            "Elígela si": "buscas un framework de asistente"
          },
          {
            Herramienta: "[n8n](/es/power-local-llm/n8n-review)",
            Plataformas: "Web, Mac, Windows, Linux",
            Licencia: "Sustainable Use",
            "Elígela si": "tus pasos son fijos y quieres dibujarlos"
          }
        ],
        note: "Agenta encaja cuando un equipo debe compartir agentes, sus versiones y su historial."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Sigue siendo Agenta una herramienta de gestión y evaluación de prompts?",
            a: "Esas funciones siguen en el modo desarrollador. El producto principal es ahora el espacio para agentes."
          },
          {
            q: "¿Puedo usar mi suscripción de Claude o ChatGPT?",
            a: "Sí, según el README. Al autoalojar, un inicio de sesión personal montado está pensado para un solo operador."
          },
          {
            q: "¿Todo Agenta es de código abierto?",
            a: "El código principal usa licencia MIT; las carpetas `ee/` y la del sitio web tienen licencias propias."
          },
          {
            q: "¿Funciona sin internet?",
            a: "No está documentado como modo admitido. Un modelo local evita las llamadas a modelos alojados; las apps de Composio y un sandbox en la nube siguen necesitando la red."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Agenta es un espacio de trabajo para agentes amplio y con un desarrollo muy activo, con autoalojamiento gratuito y soporte para modelos locales. Sus valores por defecto encajan más con un único operador de confianza o un equipo que confía entre sí que con un servidor compartido abierto: restringe el registro, lleva las ejecuciones de varios usuarios a un sandbox en la nube y sigue las versiones, porque los avisos describen fallos críticos en las antiguas. Los equipos dispuestos a configurarlo obtienen agentes versionados y trazas; quien trabaje solo quizá prefiera un agente local más sencillo."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/Agenta-AI/agenta/blob/main/README.md) — funciones y enfoque, leído el 1 de enero de 2027.",
          "[Guía rápida](https://agenta.ai/docs/self-host/quick-start) — instalación y registro abierto.",
          "[Aislamiento del sandbox](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security) — qué comparten las ejecuciones locales.",
          "[Red](https://agenta.ai/docs/self-host/reference/networking) — puntos de modelo privados.",
          "[Telemetría](https://agenta.ai/docs/self-host/reference/telemetry) — qué envía una instancia.",
          "[Avisos de seguridad](https://github.com/Agenta-AI/agenta/security/advisories) — versiones afectadas y corregidas.",
          "[Precios](https://agenta.ai/pricing) — planes leídos el 1 de enero de 2027.",
          "[Aviso legal](https://agenta.ai/imprint) — empresa y dirección."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo que ejecutas tú.",
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review) — framework para flujos de agentes.",
          "[Reseña de n8n](/es/power-local-llm/n8n-review) — automatización de flujos con pasos de IA.",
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
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/agenta-review-hero-pt.webp",
    title: "Análise do Agenta: crie e compartilhe agentes no chat",
    seoTitle: "Análise do Agenta: crie e compartilhe agentes no chat",
    intro: "O Agenta é um espaço de trabalho de código aberto, de uma empresa de Berlim, em que você cria agentes de IA conversando com eles e os compartilha com uma equipe. Dá para usar a nuvem ou hospedar por conta própria com Docker, inclusive com IA local via Ollama. Esta análise se baseia no [README](https://github.com/Agenta-AI/agenta/blob/main/README.md), na [documentação](https://agenta.ai/docs), na licença, na página de preços e nos avisos de segurança.",
    metaDescription: "O Agenta cria agentes de IA por chat e os compartilha em equipe, na nuvem ou no seu próprio servidor com Ollama. Instalação, requisitos e segurança.",
    twitterDescription: "O Agenta cria agentes de IA por chat e os compartilha em equipe, na nuvem ou no seu próprio servidor com Ollama. Instalação, requisitos e segurança.",
    audience: "Equipes e quem hospeda por conta própria, quer agentes compartilhados e precisa conhecer a segurança padrão, os modelos locais, os custos e o fluxo de dados.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Agenta",
    targetKeywords: [
      "agenta",
      "hospedar agenta",
      "análise agenta ai",
      "agenta ollama",
      "plataforma de agentes open source",
      "preços agenta"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Com o Agenta você cria agentes de IA conversando com eles e os compartilha com a equipe, na nuvem ou em servidor próprio com Docker.** Segundo a documentação, uma instalação própria também pode usar modelos locais pelo Ollama. **Antes de incluir mais pessoas na sua instalação, restrinja o cadastro e use um sandbox na nuvem quando houver vários usuários, porque [as execuções locais não são isoladas entre si](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security).**",
    quickAnswerTop: {
      pt: {
        question: "Uma equipe pode usar o Agenta auto-hospedado?",
        answer: "Sim. Os agentes são criados por chat e compartilhados com a equipe, e a auto-hospedagem é grátis. Restrinja o cadastro, use uma versão atual e, com vários usuários, o sandbox na nuvem Daytona, porque as execuções locais dividem um contêiner.",
        bullets: [
          "Código aberto sob licença MIT, exceto as pastas `ee/`.",
          "Hospedar por conta própria é grátis; a nuvem tem plano gratuito e planos pagos.",
          "Funciona com Ollama e outros endpoints compatíveis com OpenAI.",
          "Exige Docker, Docker Compose, Bash e Python 3."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Agenta?",
        anchor: "what-is-agenta"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Agenta",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "O que faz",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Fluxo de dados e acesso",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Limites para conhecer",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativas",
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
        label: "Leitura relacionada",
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
            text: "O Agenta é um espaço de trabalho web de código aberto para criar agentes por chat e usá-los em equipe, na nuvem ou no seu servidor."
          },
          {
            type: "plain-terms",
            text: "Você descreve uma tarefa no chat, conecta os aplicativos necessários e o agente trabalha quando pedido, em horários definidos ou após um evento."
          }
        ],
        items: [
          "Desenvolvedor: Agentatech UG, Berlim, Alemanha.",
          "Versão atual: [v0.133.10](https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10), publicada em 29 de dezembro de 2026.",
          "O projeto era conhecido por gerenciar e avaliar prompts; essas ferramentas agora integram um modo desenvolvedor dentro de um espaço para agentes.",
          "Canais: aplicativo web, Slack, Telegram e WhatsApp Business.",
          "Os planos em nuvem começam grátis; o Starter custa US$ 29 por mês (lido em 1 de janeiro de 2027)."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no README, na documentação, na licença e nos avisos, lidos em 1 de janeiro de 2027. A PromptQuorum não instalou, executou nem auditou o Agenta."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Agenta",
        content: "**Comece pela versão: os [avisos de segurança](https://github.com/Agenta-AI/agenta/security/advisories) do Agenta listam falhas críticas em versões antigas, com correções até a v0.133.6.**",
        items: [
          "Atualize: quem hospeda uma versão anterior à v0.133.6 deve atualizar; a versão atual é a v0.133.10.",
          "Cadastro: está [aberto por padrão](https://agenta.ai/docs/self-host/quick-start); quem alcançar a instância pode criar uma conta.",
          "Isolamento: escolha entre execuções locais e um sandbox em nuvem; veja Fluxo de dados e acesso.",
          "Modelos locais: acessar o Ollama pede ajustes; veja Requisitos.",
          "Telemetria: vem [ligada por padrão](https://agenta.ai/docs/self-host/reference/telemetry)."
        ],
        note: "Lido em 1 de janeiro de 2027 no README, na documentação, na licença e nos avisos do GitHub."
      },
      overview: {
        id: "what-is-agenta",
        title: "O que é o Agenta?",
        content: [
          "**O Agenta é um espaço de trabalho para agentes que fazem tarefas recorrentes, publicado no repositório [Agenta-AI/agenta](https://github.com/Agenta-AI/agenta).** Segundo o [README](https://github.com/Agenta-AI/agenta/blob/main/README.md), não é um ambiente de programação, nem um assistente pessoal para um só usuário, nem um construtor visual de fluxos: você não desenha as etapas, o agente as define.",
          "Cada agente tem instruções, ferramentas, memória e habilidades e roda em um harness (o programa que conduz o modelo): Claude Code, Pi ou Codex."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O caminho documentado de auto-hospedagem é o Docker Compose; o bloco mostra os principais comandos após a clonagem.** O [guia de início](https://agenta.ai/docs/self-host/quick-start) também pede nove chaves secretas antes da primeira execução."
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Nuvem",
            "Como obter": "[Agenta Cloud](https://cloud.agenta.ai); [planos](https://agenta.ai/pricing)"
          },
          {
            "Opção": "Auto-hospedado",
            "Como obter": "[Guia rápido com Docker Compose](https://agenta.ai/docs/self-host/quick-start)"
          },
          {
            "Opção": "Site",
            "Como obter": "[agenta.ai](https://agenta.ai)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Repositório no GitHub](https://github.com/Agenta-AI/agenta)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Política de privacidade](https://agenta.ai/docs/administration/security/privacy-policy)"
          }
        ],
        codeBlock: "git clone --depth 1 --filter=blob:none --sparse https://github.com/Agenta-AI/agenta\ncd agenta\ngit sparse-checkout set hosting/docker-compose api/oss/databases/postgres api/ee/databases/postgres\ncp hosting/docker-compose/oss/env.oss.gh.example hosting/docker-compose/oss/.env.oss.gh\n# defina as nove chaves secretas em .env.oss.gh (veja o guia)\nbash hosting/docker-compose/store-keys.sh hosting/docker-compose/oss/.env.oss.gh\nbash hosting/docker-compose/run.sh --oss --gh --env-file .env.oss.gh --no-tunnel --up\n# then open http://localhost",
        codeLanguage: "bash",
        note: "Preços em nuvem na [página de preços](https://agenta.ai/pricing): Hobby US$ 0, Starter US$ 29 por mês, Business US$ 299 por mês, Enterprise sob consulta. Hospedar a versão aberta é grátis. Sem chave de licença há [um projeto por organização](https://agenta.ai/docs/self-host/reference/license-keys); uma chave de registro gratuita remove o limite e algumas funções empresariais exigem chave paga."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Agenta",
        content: [
          "**Estes passos seguem o [guia de auto-hospedagem](https://agenta.ai/docs/self-host/quick-start).**"
        ],
        numberedItems: [
          "Clone o repositório com sparse checkout, como no bloco acima.",
          "Copie env.oss.gh.example para .env.oss.gh.",
          "Defina as nove chaves secretas; a API e o script de início recusam os valores de exemplo em várias delas.",
          "Execute store-keys.sh e depois run.sh com as opções --oss --gh.",
          "Abra http://localhost, cadastre-se e restrinja o cadastro se outras pessoas alcançarem o servidor.",
          "Para atualizar, faça git pull e inicie de novo com --pull always."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O Agenta exige Docker, Docker Compose, Bash e Python 3; o guia de início não informa um mínimo de RAM ou disco.**"
        ],
        columns: [
          "Item",
          "Segundo as fontes"
        ],
        rows: [
          {
            Item: "Software",
            "Segundo as fontes": "Docker, Docker Compose, Bash, Python 3"
          },
          {
            Item: "Memória",
            "Segundo as fontes": "Sem valor no guia; dê mais memória ao Docker se o app web reiniciar"
          },
          {
            Item: "Modelos",
            "Segundo as fontes": "Chaves de API, assinatura ou modelo local"
          },
          {
            Item: "Modelos locais",
            "Segundo as fontes": "Compatível com OpenAI ou Ollama, via harness Pi"
          },
          {
            Item: "Sandbox em nuvem",
            "Segundo as fontes": "Conta Daytona opcional; API precisa ser pública"
          }
        ],
        note: "Para o Ollama em endereço privado ou HTTP simples, a [página de rede](https://agenta.ai/docs/self-host/reference/networking) diz que os arquivos Compose padrão bloqueiam a chamada até você definir `AGENTA_GATEWAYS_INSECURE_EGRESS_ALLOWED=true` e, para salvar e testar o provedor, `AGENTA_INSECURE_EGRESS_ALLOWED=true`. Com isso, qualquer usuário que possa criar um provedor consegue fazer o servidor chamar endereços da sua rede."
      },
      features: {
        id: "key-features",
        title: "O que faz",
        content: [
          "**Segundo o README e a documentação, estas são as principais funções.**"
        ],
        items: [
          "**Criação por chat.** Descreva a tarefa, conecte aplicativos e corrija o agente com seu retorno.",
          "**Automações.** Execuções agendadas ou por eventos em aplicativos conectados, com histórico.",
          "**Ferramentas.** Servidores MCP, seus próprios segredos e mais de 1.000 aplicativos pelo serviço terceirizado Composio.",
          "**Computador próprio.** Cada agente tem navegador, sistema de arquivos, memória e habilidades que pode aprimorar.",
          "**Escolha de modelos.** [Provedores hospedados, endpoints compatíveis com OpenAI e Ollama](https://agenta.ai/docs/concepts/harnesses-and-models); as opções dependem do harness.",
          "**Modo desenvolvedor.** Prompts, rastros e avaliações que pontuam um agente em casos de teste.",
          "**Equipes.** Agentes compartilhados, funções, histórico de versões e agentes que chamam outros."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "Descreva no chat uma tarefa recorrente, como pesquisa ou suporte, e corrija o agente com seu retorno.",
          "Conecte os apps necessários por MCP ou Composio.",
          "Defina um horário ou gatilho e confira o histórico de execuções.",
          "Fale com o agente pelo Slack, Telegram ou WhatsApp Business.",
          "No modo desenvolvedor, leia os rastros e avalie o agente com casos de teste."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e acesso",
        content: [
          "**O README diz que cada sessão roda em um sandbox próprio e isolado; a documentação de auto-hospedagem informa que isso não vale para as execuções locais, que são o padrão.** As execuções locais [dividem o contêiner do executor](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security), inclusive as variáveis de ambiente, o token do executor e qualquer login de assinatura montado. A documentação descreve a proteção entre pastas de sessão como proteção contra acidentes, não como barreira de segurança. Para vários usuários ela recomenda o sandbox na nuvem Daytona, que leva o código dos agentes a um terceiro; você também pode [recusar execuções sem sandbox](https://agenta.ai/docs/self-host/reference/configuration).",
          "Os prompts vão para o provedor de modelo que você conectar. Com um modelo local eles podem ficar no seu hardware, mas aplicativos conectados, Composio e sandbox em nuvem são serviços de rede.",
          "A [telemetria](https://agenta.ai/docs/self-host/reference/telemetry) na auto-hospedagem envia dados de uso, mas, segundo a documentação, não envia prompts, rastros nem saídas. `AGENTA_TELEMETRY_ENABLED=false` desliga quase tudo; uma instância nova ainda manda um aviso de instalação e a verificação de atualizações tem chave própria."
        ],
        callouts: [
          {
            type: "note",
            text: "Um [aviso de segurança](https://github.com/Agenta-AI/agenta/security/advisories) do Agenta também descreve uma falha no Agenta Cloud que podia expor chaves de provedores de outros projetos; segundo o aviso, foi corrigida em fevereiro de 2026 e instalações auto-hospedadas não foram afetadas."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Deixar o cadastro aberto.** Por padrão, quem alcançar a instância ganha a própria organização.",
          "**Chamadas ao Ollama bloqueadas.** Os arquivos Compose padrão bloqueiam endereços privados até você mudar as [configurações de saída de rede](https://agenta.ai/docs/self-host/reference/networking), o que também amplia o alcance dos provedores personalizados.",
          "**Pouca memória no Docker.** Se o contêiner web reiniciar sem parar, dê mais memória ao Docker.",
          "**Porta 80 indisponível.** O Docker sem root precisa de outra porta, como 8090, no arquivo de ambiente.",
          "**Erros de permissão do Docker.** Use sudo ou o grupo docker; esse grupo equivale a root na máquina."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Equipes pequenas** que querem agentes compartilhados para trabalho recorrente, como pesquisa, suporte ou operações.",
          "**Quem hospeda e domina Docker**, capaz de definir chaves, limitar o cadastro e manter a versão em dia.",
          "**Desenvolvedores** que querem rastros e avaliações junto dos agentes."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites para conhecer",
        items: [
          "**Hardware.** O guia de início não informa um mínimo de RAM ou disco.",
          "**Modelos locais.** O uso de ferramentas depende do modelo; modelos pequenos podem lidar mal com isso.",
          "**Isolamento.** Execuções locais não são barreira de segurança; para pessoas sem confiança, use o sandbox na nuvem.",
          "**Funções pagas.** Algumas funções empresariais exigem uma chave de licença paga."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Escolha se"
        ],
        rows: [
          {
            Ferramenta: "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "MIT",
            "Escolha se": "você quer um agente próprio que programe"
          },
          {
            Ferramenta: "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "MIT",
            "Escolha se": "procura um framework de assistente"
          },
          {
            Ferramenta: "[n8n](/pt/power-local-llm/n8n-review)",
            Plataformas: "Web, Mac, Windows, Linux",
            "Licença": "Sustainable Use",
            "Escolha se": "as etapas são fixas e serão desenhadas"
          }
        ],
        note: "O Agenta faz sentido quando uma equipe precisa compartilhar agentes, versões e histórico."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Agenta ainda é uma ferramenta de gestão e avaliação de prompts?",
            a: "Essas funções continuam no modo desenvolvedor. O produto principal agora é o espaço para agentes."
          },
          {
            q: "Posso usar minha assinatura do Claude ou ChatGPT?",
            a: "Sim, segundo o README. Ao hospedar, um login pessoal montado é pensado para um único operador."
          },
          {
            q: "Todo o Agenta é de código aberto?",
            a: "O código principal usa licença MIT; as pastas `ee/` e a do site têm licenças próprias."
          },
          {
            q: "Funciona sem internet?",
            a: "Não está documentado como modo suportado. Um modelo local evita as chamadas a modelos hospedados; os apps do Composio e um sandbox na nuvem continuam precisando de rede."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Agenta é um espaço de trabalho para agentes amplo e com desenvolvimento muito ativo, com auto-hospedagem gratuita e suporte a modelos locais. Os padrões combinam mais com um único operador confiável ou uma equipe que se confia do que com um servidor compartilhado aberto: restrinja o cadastro, leve execuções de vários usuários para um sandbox na nuvem e acompanhe as versões, porque os avisos descrevem falhas críticas nas antigas. Equipes dispostas a configurá-lo ganham agentes versionados e rastros; quem trabalha sozinho talvez prefira um agente local mais simples."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/Agenta-AI/agenta/blob/main/README.md) — funções e posicionamento, lido em 1 de janeiro de 2027.",
          "[Guia rápido](https://agenta.ai/docs/self-host/quick-start) — instalação e cadastro aberto.",
          "[Isolamento do sandbox](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security) — o que as execuções locais dividem.",
          "[Rede](https://agenta.ai/docs/self-host/reference/networking) — endpoints privados de modelo.",
          "[Telemetria](https://agenta.ai/docs/self-host/reference/telemetry) — o que uma instância envia.",
          "[Avisos de segurança](https://github.com/Agenta-AI/agenta/security/advisories) — versões afetadas e corrigidas.",
          "[Preços](https://agenta.ai/pricing) — planos lidos em 1 de janeiro de 2027.",
          "[Informações legais](https://agenta.ai/imprint) — empresa e endereço."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo que você executa.",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — framework para fluxos de agentes.",
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — automação de fluxos com etapas de IA.",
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
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/agenta-review-hero-ja.webp",
    title: "Agentaレビュー：対話で作り共有するAIエージェント",
    seoTitle: "Agentaレビュー：対話で作り共有するAIエージェント",
    intro: "Agentaはベルリンの企業が開発するオープンソースのワークスペースです。チャットしながらAIエージェントを作り、チームで共有します。クラウド版のほか、Dockerで自前運用でき、Ollama経由のローカルAIも使えます。本レビューは[README](https://github.com/Agenta-AI/agenta/blob/main/README.ja.md)、[ドキュメント](https://agenta.ai/docs)、ライセンス、料金ページ、セキュリティ勧告に基づきます。",
    metaDescription: "AgentaはチャットでAIエージェントを作り、チームで共有できます。クラウドのほか、自分のサーバーでOllamaも使えます。設定手順、必要な環境、安全面の注意を紹介します。",
    twitterDescription: "AgentaはチャットでAIエージェントを作り、チームで共有できます。クラウドのほか、自分のサーバーでOllamaも使えます。設定手順、必要な環境、安全面の注意を紹介します。",
    audience: "共有のAIエージェントを使いたいチームや自前運用者向け。初期のセキュリティ設定、ローカルモデル、費用、データの流れを導入前に把握できます。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Agenta",
    targetKeywords: [
      "agenta",
      "agenta セルフホスト",
      "agenta レビュー",
      "agenta ollama",
      "オープンソース エージェント基盤",
      "agenta 料金"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agentaは、AIエージェントをチャットしながら作り、チームで共有できます。クラウドでも、Dockerによる自前運用でも使えます。** 公式文書によると、自前運用ではOllama経由のローカルモデルも利用できます。**自分の環境に利用者を増やす前に、登録を制限し、複数人で使うならクラウドサンドボックスを使ってください。[ローカル実行は互いに分離されません](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security)。**",
    quickAnswerTop: {
      ja: {
        question: "自前運用のAgentaはチームで使えますか？",
        answer: "はい。エージェントはチャットで作ってチームで共有でき、自前運用は無料です。登録を制限し、最新版を使い、複数人ならDaytonaのクラウドサンドボックスを使ってください。ローカル実行は1つのコンテナを共有します。",
        bullets: [
          "`ee/`フォルダ以外はMITライセンスのオープンソースです。",
          "自前運用は無料。クラウドには無料枠と有料プランがあります。",
          "OllamaなどOpenAI互換のエンドポイントに対応します。",
          "Docker、Docker Compose、Bash、Python 3が必要です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "かんたんな答え",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "Agentaとは",
        anchor: "what-is-agenta"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Agentaのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "できること",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "データの流れとアクセス",
        anchor: "privacy"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "知っておきたい制限",
        anchor: "who-should-not-use"
      },
      {
        label: "代替ツール",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Agentaはチャットでエージェントを作り、チームで動かすオープンソースのWebワークスペースで、クラウドでも自分のサーバーでも使えます。"
          },
          {
            type: "plain-terms",
            text: "仕事の内容をチャットで伝え、必要なアプリを接続すると、依頼時、予定の時刻、出来事の発生時にエージェントが作業します。"
          }
        ],
        items: [
          "開発元：Agentatech UG（ドイツ・ベルリン）。",
          "現行版は[v0.133.10](https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10)（2026年12月29日公開）です。",
          "以前はプロンプト管理と評価のツールとして知られていました。現在それらはエージェント用ワークスペース内の開発者モードの機能です。",
          "利用窓口：Webアプリ、Slack、Telegram、WhatsApp Business。",
          "クラウドは無料から。Starterは月額29ドルです（2027年1月1日時点）。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に確認したREADME、ドキュメント、ライセンス、勧告に基づきます。PromptQuorumはAgentaのインストール、実行、セキュリティ検査を行っていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認",
        content: "**まずバージョンを確認してください。Agentaの[セキュリティ勧告](https://github.com/Agenta-AI/agenta/security/advisories)は旧版の重大な欠陥を挙げており、修正はv0.133.6までに行われています。**",
        items: [
          "更新：v0.133.6より古い版を自前運用している場合は更新してください。現行版はv0.133.10です。",
          "登録：[初期状態で誰でも登録できます](https://agenta.ai/docs/self-host/quick-start)。インスタンスに到達できる人はアカウントを作れます。",
          "分離：ローカル実行かクラウドサンドボックスかを選びます。「データの流れとアクセス」を参照してください。",
          "ローカルモデル：Ollamaに接続するには追加設定が必要です。「動作要件」を参照してください。",
          "テレメトリー：[初期状態で有効です](https://agenta.ai/docs/self-host/reference/telemetry)。"
        ],
        note: "2027年1月1日にREADME、ドキュメント、ライセンス、GitHubの勧告で確認しました。"
      },
      overview: {
        id: "what-is-agenta",
        title: "Agentaとは",
        content: [
          "**Agentaは繰り返しの仕事をこなすエージェントのためのワークスペースで、[Agenta-AI/agenta](https://github.com/Agenta-AI/agenta)で公開されています。** [README](https://github.com/Agenta-AI/agenta/blob/main/README.ja.md)によると、コーディング環境でも、一人用の個人アシスタントでも、視覚的なワークフロー作成ツールでもありません。手順を描くのではなく、エージェントが手順を考えます。",
          "各エージェントは指示、ツール、記憶、スキルを持ち、ハーネス（モデルを動かすプログラム）としてClaude Code、Pi、Codexのいずれかで動きます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**公式の自前運用手順はDocker Composeです。下のブロックはクローン後の主なコマンドです。** [クイックスタート](https://agenta.ai/docs/self-host/quick-start)では、初回起動前に9個の秘密鍵の設定も求められます。"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "クラウド",
            "入手先": "[Agenta Cloud](https://cloud.agenta.ai)／[料金](https://agenta.ai/pricing)"
          },
          {
            "方法": "自前運用",
            "入手先": "[Docker Composeのクイックスタート](https://agenta.ai/docs/self-host/quick-start)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[agenta.ai](https://agenta.ai)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[GitHubリポジトリ](https://github.com/Agenta-AI/agenta)"
          },
          {
            "方法": "プライバシー",
            "入手先": "[プライバシーポリシー](https://agenta.ai/docs/administration/security/privacy-policy)"
          }
        ],
        codeBlock: "git clone --depth 1 --filter=blob:none --sparse https://github.com/Agenta-AI/agenta\ncd agenta\ngit sparse-checkout set hosting/docker-compose api/oss/databases/postgres api/ee/databases/postgres\ncp hosting/docker-compose/oss/env.oss.gh.example hosting/docker-compose/oss/.env.oss.gh\n# .env.oss.ghに9個の秘密鍵を設定（クイックスタート参照）\nbash hosting/docker-compose/store-keys.sh hosting/docker-compose/oss/.env.oss.gh\nbash hosting/docker-compose/run.sh --oss --gh --env-file .env.oss.gh --no-tunnel --up\n# then open http://localhost",
        codeLanguage: "bash",
        note: "[料金ページ](https://agenta.ai/pricing)のクラウド価格は、Hobbyが0ドル、Starterが月29ドル、Businessが月299ドル、Enterpriseは要問い合わせです。オープンソース版の自前運用は無料です。ライセンスキーがなければ[組織ごとに1プロジェクト](https://agenta.ai/docs/self-host/reference/license-keys)まで。無料の登録キーでこの制限は外れ、一部の企業向け機能には有料キーが必要です。"
      },
      setup: {
        id: "setup",
        title: "Agentaのセットアップ手順",
        content: [
          "**手順は[自前運用のクイックスタート](https://agenta.ai/docs/self-host/quick-start)に沿っています。**"
        ],
        numberedItems: [
          "上のブロックのとおり、スパースチェックアウトでリポジトリをクローンします。",
          "env.oss.gh.exampleを.env.oss.ghにコピーします。",
          "9個の秘密鍵を設定します。いくつかはサンプル値のままだとAPIや起動スクリプトが拒否します。",
          "store-keys.shを実行し、次に--oss --ghを付けてrun.shを実行します。",
          "http://localhostを開いて登録し、他の人がサーバーに接続できるなら登録を制限します。",
          "更新するときはgit pullの後、--pull alwaysを付けて起動し直します。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**AgentaにはDocker、Docker Compose、Bash、Python 3が必要です。クイックスタートにはRAMやディスクの最小値がありません。**"
        ],
        columns: [
          "項目",
          "出典の記載"
        ],
        rows: [
          {
            "項目": "ソフトウェア",
            "出典の記載": "Docker、Docker Compose、Bash、Python 3"
          },
          {
            "項目": "メモリ",
            "出典の記載": "クイックスタートに数値なし。Webアプリが再起動を繰り返すならDockerのメモリを増やす"
          },
          {
            "項目": "モデル",
            "出典の記載": "APIキー、サブスクリプション、ローカルモデル"
          },
          {
            "項目": "ローカルモデル",
            "出典の記載": "OpenAI互換かOllama（Piハーネスで利用）"
          },
          {
            "項目": "クラウドサンドボックス",
            "出典の記載": "任意のDaytonaアカウント。APIは公開が必要"
          }
        ],
        note: "[ネットワークのページ](https://agenta.ai/docs/self-host/reference/networking)によると、プライベートアドレスや平文HTTPのOllamaは標準のComposeファイルでは遮断されます。`AGENTA_GATEWAYS_INSECURE_EGRESS_ALLOWED=true`を設定し、プロバイダーの保存と接続テストには`AGENTA_INSECURE_EGRESS_ALLOWED=true`も必要です。有効にすると、独自プロバイダーを追加できる利用者はサーバーに社内ネットワークのアドレスを呼び出させられます。"
      },
      features: {
        id: "key-features",
        title: "できること",
        content: [
          "**READMEとドキュメントによる主な機能は次のとおりです。**"
        ],
        items: [
          "**チャットで作成。** 仕事を説明し、アプリを接続し、フィードバックで直します。",
          "**自動化。** 予定の時刻や接続アプリの出来事で実行し、実行ごとの履歴を残します。",
          "**ツール。** MCPサーバー、独自のシークレット、外部サービスComposio経由の1,000以上のアプリ。",
          "**専用のコンピューター。** 各エージェントはブラウザーとファイルシステム、記憶と改良できるスキルを持ちます。",
          "**モデルの選択。** [ホスト型プロバイダー、OpenAI互換エンドポイント、Ollama](https://agenta.ai/docs/concepts/harnesses-and-models)に対応し、選べる範囲はハーネスで変わります。",
          "**開発者モード。** プロンプト、トレース、テストケースで採点する評価機能。",
          "**チーム。** 共有エージェント、ロール、版の履歴、他のエージェントの呼び出し。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "調査やサポートなど繰り返す仕事をチャットで伝え、フィードバックで直します。",
          "必要なアプリをMCPやComposioで接続します。",
          "予定や出来事のトリガーを設定し、実行履歴を確認します。",
          "Slack、Telegram、WhatsApp Businessからエージェントに話しかけます。",
          "開発者モードでトレースを読み、テストケースでエージェントを評価します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとアクセス",
        content: [
          "**READMEは各セッションが分離されたサンドボックスで動くとしていますが、自前運用のドキュメントは、初期設定のローカル実行には当てはまらないと述べています。** ローカル実行は[ランナーのコンテナを共有](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security)し、環境変数、ランナートークン、マウントしたサブスクリプションのログインも含まれます。セッションのフォルダー間の保護は事故防止であり、セキュリティの境界ではないと説明されています。複数人で使う場合はDaytonaのクラウドサンドボックスが推奨されますが、エージェントのコードは第三者側に移ります。[サンドボックスなしの実行を拒否](https://agenta.ai/docs/self-host/reference/configuration)することもできます。",
          "プロンプトは接続したモデル提供元に送られます。ローカルモデルなら手元の機器に留められますが、接続アプリ、Composio、クラウドサンドボックスはネットワーク経由のサービスです。",
          "自前運用の[テレメトリー](https://agenta.ai/docs/self-host/reference/telemetry)は利用状況を送りますが、ドキュメントによるとプロンプト、トレース、出力は送りません。`AGENTA_TELEMETRY_ENABLED=false`で大半を止められます。新規インスタンスの導入通知は残り、更新確認には別のスイッチがあります。"
        ],
        callouts: [
          {
            type: "note",
            text: "Agentaの[勧告](https://github.com/Agenta-AI/agenta/security/advisories)には、Agenta Cloudで他プロジェクトのプロバイダーキーが読めた可能性のある不具合も載っています。勧告によれば2026年2月に修正され、自前運用は影響を受けていません。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**登録を開いたままにする。** 初期設定では、インスタンスに接続できる人は誰でも自分の組織を持てます。",
          "**Ollamaへの呼び出しが拒否される。** 標準のComposeは[外向き通信の設定](https://agenta.ai/docs/self-host/reference/networking)を変えるまでプライベートアドレスを遮断します。変えると独自プロバイダーが到達できる範囲も広がります。",
          "**Dockerのメモリ不足。** Webアプリのコンテナが再起動を繰り返すなら、Dockerのメモリを増やします。",
          "**80番ポートが使えない。** rootlessのDockerでは、8090などの別ポートを環境ファイルに設定します。",
          "**Dockerの権限エラー。** sudoかdockerグループを使います。このグループはそのマシンのrootに相当します。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**小規模チーム**：調査、サポート、運用などの繰り返し作業を共有エージェントに任せたい場合。",
          "**Dockerに慣れた自前運用者**：鍵の設定、登録の制限、版の更新を続けられる人。",
          "**開発者**：エージェントのそばでトレースと評価を使いたい人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制限",
        items: [
          "**ハードウェア。** クイックスタートにはRAMやディスクの最小値がありません。",
          "**ローカルモデル。** ツールの利用はモデル次第で、小型モデルはうまく扱えない可能性があります。",
          "**分離。** ローカル実行はセキュリティの境界ではありません。信頼できない利用者にはクラウドサンドボックスを使ってください。",
          "**有料機能。** 一部のエンタープライズ機能には有料のライセンスキーが必要です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替ツール",
        columns: [
          "ツール",
          "対応環境",
          "ライセンス",
          "向く場面"
        ],
        rows: [
          {
            "ツール": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応環境": "Mac、Windows、Linux",
            "ライセンス": "MIT",
            "向く場面": "コードも書ける自分用のエージェントが欲しい"
          },
          {
            "ツール": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応環境": "Mac、Windows、Linux",
            "ライセンス": "MIT",
            "向く場面": "アシスタント用のフレームワークを探している"
          },
          {
            "ツール": "[n8n](/ja/power-local-llm/n8n-review)",
            "対応環境": "Web、Mac、Windows、Linux",
            "ライセンス": "Sustainable Use",
            "向く場面": "手順が固定で、図で組み立てたい"
          }
        ],
        note: "チームでエージェントと版、実行履歴を共有したい場合はAgentaが合います。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Agentaは今もプロンプト管理と評価のツールですか？",
            a: "機能は開発者モードに残っています。現在の中心はエージェント用ワークスペースです。"
          },
          {
            q: "ClaudeやChatGPTのサブスクリプションは使えますか？",
            a: "READMEによれば使えます。自前運用でマウントする個人ログインは、運用者1人向けです。"
          },
          {
            q: "Agentaはすべてオープンソースですか？",
            a: "主なコードはMITライセンスです。`ee/`フォルダとWebサイトのフォルダは別のライセンスです。"
          },
          {
            q: "インターネットなしで動きますか？",
            a: "対応モードとしての記載はありません。ローカルモデルならホスト型モデルへの呼び出しは不要ですが、Composioのアプリやクラウドサンドボックスにはネットワークが必要です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Agentaは開発が非常に活発な多機能のエージェント用ワークスペースで、無料で自前運用でき、ローカルモデルにも対応します。初期設定は、開かれた共有サーバーよりも、信頼できる1人の管理者や互いに信頼するチームに向いています。登録を制限し、複数人の実行はクラウドサンドボックスに移し、新しい版を追ってください。勧告は旧版の重大な欠陥を記しています。設定に手をかけるチームはバージョン管理されたエージェントとトレースを得られます。1人なら、より簡素なローカルエージェントが合うかもしれません。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/Agenta-AI/agenta/blob/main/README.ja.md)：機能と位置づけ（2027年1月1日閲覧）。",
          "[クイックスタート](https://agenta.ai/docs/self-host/quick-start)：導入手順と開かれた登録。",
          "[サンドボックスの分離](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security)：ローカル実行が共有するもの。",
          "[ネットワーク](https://agenta.ai/docs/self-host/reference/networking)：プライベートなモデル接続先。",
          "[テレメトリー](https://agenta.ai/docs/self-host/reference/telemetry)：インスタンスが送る内容。",
          "[セキュリティ勧告](https://github.com/Agenta-AI/agenta/security/advisories)：影響する版と修正版。",
          "[料金](https://agenta.ai/pricing)：2027年1月1日のプラン。",
          "[インプリント](https://agenta.ai/imprint)：会社名と所在地。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review)：自分で動かす自律型エージェント。",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review)：エージェントのワークフロー用フレームワーク。",
          "[n8nレビュー](/ja/power-local-llm/n8n-review)：AIステップを持つワークフロー自動化。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。"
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
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/agenta-review-hero-zh.webp",
    title: "Agenta 评测：对话创建并共享 AI 智能体",
    seoTitle: "Agenta 评测：对话创建并共享 AI 智能体",
    intro: "Agenta 是柏林一家公司开发的开源工作区，你通过对话创建 AI 智能体并与团队共享。可以使用云端版，也可以用 Docker 自建，并通过 Ollama 使用本地 AI。本评测依据 [README](https://github.com/Agenta-AI/agenta/blob/main/README.cn.md)、[官方文档](https://agenta.ai/docs)、许可证、价格页面和安全公告。",
    metaDescription: "Agenta 通过对话创建 AI 智能体并在团队内共享，可用云端版，也可在自己的服务器上配合 Ollama 部署。本评测介绍设置步骤、系统要求和安全设置。",
    twitterDescription: "Agenta 通过对话创建 AI 智能体并在团队内共享，可用云端版，也可在自己的服务器上配合 Ollama 部署。本评测介绍设置步骤、系统要求和安全设置。",
    audience: "想使用共享 AI 智能体的团队和自建用户：安装前了解默认安全设置、本地模型接入、费用和数据流向。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Agenta",
    targetKeywords: [
      "agenta",
      "agenta 自建",
      "agenta 评测",
      "agenta ollama",
      "开源智能体平台",
      "agenta 价格"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenta 让你通过对话创建 AI 智能体并与团队共享，可用云端版，也可用 Docker 自建。** 官方文档称，自建实例还能通过 Ollama 使用本地模型。**让更多人使用你的部署之前，请限制注册，多人使用时改用云端沙箱，因为[本地运行之间没有隔离](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security)。**",
    quickAnswerTop: {
      zh: {
        question: "团队能使用自建的 Agenta 吗？",
        answer: "可以。智能体通过对话创建并在团队内共享，自建免费。请限制注册、使用最新版本，多人使用时启用 Daytona 云端沙箱，因为本地运行共用一个容器。",
        bullets: [
          "除 `ee/` 文件夹外采用 MIT 许可证开源。",
          "自建免费；云端有免费版和付费套餐。",
          "支持 Ollama 及其他兼容 OpenAI 的接口。",
          "需要 Docker、Docker Compose、Bash 和 Python 3。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速结论",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "Agenta 是什么",
        anchor: "what-is-agenta"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 Agenta",
        anchor: "setup"
      },
      {
        label: "系统要求",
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
        label: "数据流向与访问",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "需要了解的限制",
        anchor: "who-should-not-use"
      },
      {
        label: "替代方案",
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
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Agenta 是开源的网页工作区，通过对话构建智能体并供团队使用，可用云端版或部署在自己的服务器上。"
          },
          {
            type: "plain-terms",
            text: "你在聊天中描述任务、连接所需应用，智能体就按要求、按计划或在事件发生时完成工作。"
          }
        ],
        items: [
          "开发方：Agentatech UG，德国柏林。",
          "当前版本 [v0.133.10](https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10) 发布于 2026年12月29日。",
          "该项目此前以提示词管理和评测见长；这些工具现在属于智能体工作区中的开发者模式。",
          "使用渠道：网页应用、Slack、Telegram 和 WhatsApp Business。",
          "云端可免费起步；Starter 套餐每月 29 美元（2027年1月1日所见）。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日阅读的 README、文档、许可证和安全公告。PromptQuorum 未安装、运行或对 Agenta 做安全测试。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        content: "**先看版本：Agenta 的[安全公告](https://github.com/Agenta-AI/agenta/security/advisories)列出了旧版本中的严重漏洞，修复已覆盖到 v0.133.6。**",
        items: [
          "更新：自建版本低于 v0.133.6 的应尽快升级；当前版本为 v0.133.10。",
          "注册：[默认开放](https://agenta.ai/docs/self-host/quick-start)，能访问到实例的人都可以注册。",
          "隔离：在本地运行和云端沙箱之间做选择，见“数据流向与访问”。",
          "本地模型：连接 Ollama 需要额外设置，见“系统要求”。",
          "遥测：[默认开启](https://agenta.ai/docs/self-host/reference/telemetry)。"
        ],
        note: "以上内容于 2027年1月1日读自 README、文档、许可证和 GitHub 安全公告。"
      },
      overview: {
        id: "what-is-agenta",
        title: "Agenta 是什么",
        content: [
          "**Agenta 是供智能体处理重复性工作的工作区，发布在 [Agenta-AI/agenta](https://github.com/Agenta-AI/agenta) 仓库。** 据 [README](https://github.com/Agenta-AI/agenta/blob/main/README.cn.md)，它不是编程环境，不是单人个人助理，也不是可视化工作流搭建器：你不用画步骤，由智能体自己决定。",
          "每个智能体有指令、工具、记忆和技能，运行在一个执行框架（驱动模型的程序）上：Claude Code、Pi 或 Codex。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**官方的自建方式是 Docker Compose，下面是克隆之后的主要命令。** [快速开始](https://agenta.ai/docs/self-host/quick-start)还要求在首次启动前设置九个密钥。"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "云端",
            "获取途径": "[Agenta Cloud](https://cloud.agenta.ai)；[套餐](https://agenta.ai/pricing)"
          },
          {
            "方式": "自建",
            "获取途径": "[Docker Compose 快速开始](https://agenta.ai/docs/self-host/quick-start)"
          },
          {
            "方式": "官网",
            "获取途径": "[agenta.ai](https://agenta.ai)"
          },
          {
            "方式": "源代码",
            "获取途径": "[GitHub 仓库](https://github.com/Agenta-AI/agenta)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[Agenta 隐私政策](https://agenta.ai/docs/administration/security/privacy-policy)"
          }
        ],
        codeBlock: "git clone --depth 1 --filter=blob:none --sparse https://github.com/Agenta-AI/agenta\ncd agenta\ngit sparse-checkout set hosting/docker-compose api/oss/databases/postgres api/ee/databases/postgres\ncp hosting/docker-compose/oss/env.oss.gh.example hosting/docker-compose/oss/.env.oss.gh\n# 在 .env.oss.gh 中设置九个密钥（见快速开始）\nbash hosting/docker-compose/store-keys.sh hosting/docker-compose/oss/.env.oss.gh\nbash hosting/docker-compose/run.sh --oss --gh --env-file .env.oss.gh --no-tunnel --up\n# then open http://localhost",
        codeLanguage: "bash",
        note: "[价格页面](https://agenta.ai/pricing)的云端价格：Hobby 0 美元，Starter 每月 29 美元，Business 每月 299 美元，Enterprise 需询价。自建开源版免费。没有许可证密钥时[每个组织只有一个项目](https://agenta.ai/docs/self-host/reference/license-keys)；免费注册密钥可解除限制，部分企业功能需付费密钥。"
      },
      setup: {
        id: "setup",
        title: "如何设置 Agenta",
        content: [
          "**步骤依照[自建快速开始](https://agenta.ai/docs/self-host/quick-start)。**"
        ],
        numberedItems: [
          "按上面的命令用稀疏检出克隆仓库。",
          "把 env.oss.gh.example 复制为 .env.oss.gh。",
          "设置九个密钥；其中几个若保留示例值，API 和启动脚本会拒绝启动。",
          "先运行 store-keys.sh，再用 --oss --gh 参数运行 run.sh。",
          "打开 http://localhost 注册账号；若他人能访问服务器，请限制注册。",
          "升级时执行 git pull，再加 --pull always 重新启动。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**Agenta 需要 Docker、Docker Compose、Bash 和 Python 3；快速开始未给出最低内存或磁盘要求。**"
        ],
        columns: [
          "项目",
          "资料说明"
        ],
        rows: [
          {
            "项目": "软件",
            "资料说明": "Docker、Docker Compose、Bash、Python 3"
          },
          {
            "项目": "内存",
            "资料说明": "快速开始未给出数值；网页应用反复重启时请给 Docker 增加内存"
          },
          {
            "项目": "模型",
            "资料说明": "API 密钥、订阅账号或本地模型"
          },
          {
            "项目": "本地模型",
            "资料说明": "兼容 OpenAI 或 Ollama，经 Pi 框架使用"
          },
          {
            "项目": "云端沙箱",
            "资料说明": "可选 Daytona 账号；API 需公网可达"
          }
        ],
        note: "据[网络页面](https://agenta.ai/docs/self-host/reference/networking)，若 Ollama 位于内网地址或使用明文 HTTP，标准 Compose 文件会拦截调用，需设置 `AGENTA_GATEWAYS_INSECURE_EGRESS_ALLOWED=true`；保存并测试该提供商还需 `AGENTA_INSECURE_EGRESS_ALLOWED=true`。开启后，任何能添加自定义提供商的用户都能让服务器访问你内网中的地址。"
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**根据 README 和文档，主要功能如下。**"
        ],
        items: [
          "**对话创建。** 描述任务、连接应用，并用反馈纠正智能体。",
          "**自动化。** 按计划或由已连接应用的事件触发，每次运行都有记录。",
          "**工具。** MCP 服务器、自定义密钥，以及通过第三方服务 Composio 接入 1000 多个应用。",
          "**独立的电脑。** 每个智能体有浏览器和文件系统，还有记忆和可改进的技能。",
          "**模型选择。** 支持[托管提供商、兼容 OpenAI 的接口和 Ollama](https://agenta.ai/docs/concepts/harnesses-and-models)，可选范围取决于执行框架。",
          "**开发者模式。** 提示词、链路追踪，以及用测试用例给智能体打分的评测。",
          "**团队。** 共享智能体、角色、版本历史，智能体之间可互相调用。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "在对话中描述调研、客服等重复性工作，并用反馈纠正智能体。",
          "通过 MCP 或 Composio 连接所需应用。",
          "设置计划或事件触发器，并查看运行历史。",
          "在 Slack、Telegram 或 WhatsApp Business 中与智能体对话。",
          "在开发者模式中查看轨迹，用测试用例给智能体打分。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与访问",
        content: [
          "**README 称每个会话在独立隔离的沙箱中运行；自建文档则说明，默认的本地运行并非如此。** 本地运行[共用运行器容器](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security)，包括环境变量、运行器令牌以及你挂载的订阅登录信息。文档称会话文件夹之间的保护只是防误操作，不是安全边界。多人使用时建议启用 Daytona 云端沙箱，但智能体代码会交给第三方；你也可以[拒绝无沙箱运行](https://agenta.ai/docs/self-host/reference/configuration)。",
          "提示词会发送给你连接的模型提供商。使用本地模型时可以留在自己的硬件上，但已连接的应用、Composio 和云端沙箱都是网络服务。",
          "自建版的[遥测](https://agenta.ai/docs/self-host/reference/telemetry)会上报使用情况，但文档称不发送提示词、追踪数据或输出。`AGENTA_TELEMETRY_ENABLED=false` 可关闭大部分；新实例仍会发送一次安装信号，更新检查另有开关。"
        ],
        callouts: [
          {
            type: "note",
            text: "Agenta 的一则[安全公告](https://github.com/Agenta-AI/agenta/security/advisories)还描述了 Agenta Cloud 曾可能泄露其他项目提供商密钥的漏洞；公告称已于 2026年2月修复，自建部署不受影响。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**注册保持开放。** 默认情况下，能访问实例的人都会获得自己的组织。",
          "**Ollama 调用被拦截。** 标准 Compose 文件会拦截内网地址，需修改[出站设置](https://agenta.ai/docs/self-host/reference/networking)；这也会扩大自定义提供方的可访问范围。",
          "**Docker 内存不足。** 网页应用容器反复重启时，请增加 Docker 内存。",
          "**80 端口不可用。** rootless Docker 需在环境文件中改用其他端口，例如 8090。",
          "**Docker 权限错误。** 使用 sudo 或 docker 用户组；该组等同于本机 root 权限。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**小团队**：希望用共享智能体处理调研、支持、运营等重复工作。",
          "**熟悉 Docker 的自建用户**：能设置密钥、限制注册并持续更新。",
          "**开发者**：希望在智能体旁边使用链路追踪和评测。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**硬件要求。** 快速开始未给出最低内存或磁盘要求。",
          "**本地模型。** 工具调用取决于模型，小模型可能处理得不好。",
          "**隔离。** 本地运行不是安全边界；对不信任的用户请使用云端沙箱。",
          "**付费功能。** 部分企业功能需要付费许可证密钥。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "替代方案",
        columns: [
          "工具",
          "平台",
          "许可证",
          "适用情况"
        ],
        rows: [
          {
            "工具": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "MIT",
            "适用情况": "想要一个会写代码的个人智能体"
          },
          {
            "工具": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "MIT",
            "适用情况": "在找助理类智能体框架"
          },
          {
            "工具": "[n8n](/zh/power-local-llm/n8n-review)",
            "平台": "Web、Mac、Windows、Linux",
            "许可证": "Sustainable Use",
            "适用情况": "步骤固定、想用画布搭建"
          }
        ],
        note: "当团队需要共享智能体、版本和运行记录时，Agenta 更合适。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Agenta 还是提示词管理和评测工具吗？",
            a: "这些功能保留在开发者模式中。现在的主产品是智能体工作区。"
          },
          {
            q: "可以用 Claude 或 ChatGPT 订阅吗？",
            a: "README 称可以。自建时挂载的个人登录仅适合单一运维者。"
          },
          {
            q: "Agenta 全部开源吗？",
            a: "主体代码采用 MIT 许可证；`ee/` 文件夹和网站文件夹另有许可。"
          },
          {
            q: "没有网络能运行吗？",
            a: "文档未把它列为受支持的模式。使用本地模型可以省去对托管模型的调用，但 Composio 应用和云端沙箱仍需要网络。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Agenta 是功能全面、开发非常活跃的智能体工作区，可免费自建并支持本地模型。它的默认设置更适合单个可信的管理员或彼此信任的团队，而不是开放的共享服务器：请限制注册、把多人运行放到云端沙箱并及时升级，因为安全公告描述了旧版本中的严重漏洞。愿意花时间配置的团队能得到版本化的智能体和运行轨迹；单人用户或许更适合简单的本地智能体。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[README](https://github.com/Agenta-AI/agenta/blob/main/README.cn.md)：功能与定位（2027年1月1日阅读）。",
          "[快速开始](https://agenta.ai/docs/self-host/quick-start)：安装步骤与开放注册。",
          "[沙箱隔离](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security)：本地运行共享哪些内容。",
          "[网络配置](https://agenta.ai/docs/self-host/reference/networking)：内网模型接口。",
          "[遥测](https://agenta.ai/docs/self-host/reference/telemetry)：实例发送的内容。",
          "[安全公告](https://github.com/Agenta-AI/agenta/security/advisories)：受影响与已修复版本。",
          "[价格](https://agenta.ai/pricing)：2027年1月1日的套餐。",
          "[公司信息页](https://agenta.ai/imprint)：公司名称与地址。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Agent Zero 评测](/zh/power-local-llm/agent-zero-review)：可自行运行的自主智能体。",
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review)：智能体工作流框架。",
          "[n8n 评测](/zh/power-local-llm/n8n-review)：带 AI 步骤的工作流自动化。",
          "[本地 LLM 软件目录](/zh/directory)：完整的本地 AI 工具清单。"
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
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/agenta-review-hero-ar.webp",
    title: "مراجعة Agenta: ابنِ وكلاءك بالمحادثة وشاركهم",
    seoTitle: "مراجعة Agenta: ابنِ وكلاءك بالمحادثة وشاركهم",
    intro: "Agenta مساحة عمل مفتوحة المصدر من شركة في برلين، تبني فيها وكلاء ذكاء اصطناعي بالمحادثة وتشاركهم مع فريقك. يمكنك استخدام النسخة السحابية أو استضافتها بنفسك عبر Docker، مع ذكاء اصطناعي محلي من خلال Ollama. تستند هذه المراجعة إلى [README](https://github.com/Agenta-AI/agenta/blob/main/README.md) و[التوثيق](https://agenta.ai/docs) والترخيص وصفحة الأسعار والتنبيهات الأمنية.",
    metaDescription: "يبني Agenta وكلاء ذكاء اصطناعي بالمحادثة ويشاركهم مع الفريق، في السحابة أو على خادمك مع Ollama. خطوات الإعداد والمتطلبات وإعدادات الأمان.",
    twitterDescription: "يبني Agenta وكلاء ذكاء اصطناعي بالمحادثة ويشاركهم مع الفريق، في السحابة أو على خادمك مع Ollama. خطوات الإعداد والمتطلبات وإعدادات الأمان.",
    audience: "للفرق ولمن يستضيف بنفسه ويريد وكلاء مشتركين ويحتاج إلى معرفة إعدادات الأمان الافتراضية والنماذج المحلية والتكلفة ومسار البيانات قبل التثبيت.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Agenta",
    targetKeywords: [
      "agenta",
      "استضافة agenta ذاتياً",
      "مراجعة agenta",
      "agenta ollama",
      "منصة وكلاء مفتوحة المصدر",
      "أسعار agenta"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**مع Agenta تبني وكلاء ذكاء اصطناعي بالمحادثة معهم وتشاركهم مع فريقك، في السحابة أو باستضافة ذاتية عبر Docker.** ويذكر توثيقه أن التثبيت الذاتي يستطيع أيضاً استخدام نماذج محلية عبر Ollama. **قبل إضافة أشخاص إلى تثبيتك، قيّد التسجيل واستخدم صندوقاً رملياً سحابياً عند تعدد المستخدمين، لأن [التشغيل المحلي غير معزول بعضه عن بعض](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security).**",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع فريق استخدام Agenta باستضافة ذاتية؟",
        answer: "نعم. يُبنى الوكلاء بالمحادثة ويُشاركون مع الفريق، والاستضافة الذاتية مجانية. قيّد التسجيل واستخدم إصداراً حديثاً، ومع تعدد المستخدمين صندوق Daytona السحابي، لأن التشغيل المحلي يتقاسم حاوية واحدة.",
        bullets: [
          "مفتوح المصدر بترخيص MIT باستثناء مجلدات `ee/`.",
          "الاستضافة الذاتية مجانية، والسحابة فيها خطة مجانية وخطط مدفوعة.",
          "يعمل مع Ollama ونقاط وصول أخرى متوافقة مع OpenAI.",
          "يتطلب Docker وDocker Compose وBash وPython 3."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Agenta؟",
        anchor: "what-is-agenta"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Agenta",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "ما يمكنه فعله",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage"
      },
      {
        label: "مسار البيانات والوصول",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "حدود ينبغي معرفتها",
        anchor: "who-should-not-use"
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
        label: "الحكم",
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
            text: "Agenta مساحة عمل ويب مفتوحة المصدر لبناء الوكلاء بالمحادثة وتشغيلهم لفريق، في السحابة أو على خادمك."
          },
          {
            type: "plain-terms",
            text: "تصف مهمة في المحادثة وتربط التطبيقات اللازمة، فينجزها الوكيل عند الطلب أو وفق جدول أو عند وقوع حدث."
          }
        ],
        items: [
          "المطوّر: Agentatech UG في برلين بألمانيا.",
          "الإصدار الحالي [v0.133.10](https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10) نُشر في 29 ديسمبر 2026.",
          "عُرف المشروع بإدارة الأوامر وتقييمها، وصارت هذه الأدوات جزءاً من وضع المطوّر داخل مساحة عمل للوكلاء.",
          "قنوات المحادثة: تطبيق الويب وSlack وTelegram وWhatsApp Business.",
          "الخطط السحابية تبدأ مجاناً، وتكلّف Starter نحو 29 دولاراً شهرياً (قُرئت في 1 يناير 2027)."
        ],
        callouts: [
          {
            type: "note",
            text: "استناداً إلى README والتوثيق والترخيص والتنبيهات كما قُرئت في 1 يناير 2027. لم تثبّت PromptQuorum برنامج Agenta ولم تشغّله ولم تختبر أمانه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Agenta",
        content: "**ابدأ بالإصدار: تعرض [التنبيهات الأمنية](https://github.com/Agenta-AI/agenta/security/advisories) لـ Agenta ثغرات حرجة في الإصدارات القديمة، وقد أُصلحت حتى الإصدار v0.133.6.**",
        items: [
          "التحديث: من يستضيف إصداراً أقدم من v0.133.6 ينبغي أن يحدّثه؛ الإصدار الحالي v0.133.10.",
          "التسجيل: [مفتوح افتراضياً](https://agenta.ai/docs/self-host/quick-start)، فكل من يصل إلى النسخة يمكنه إنشاء حساب.",
          "العزل: اختر بين التشغيل المحلي وبيئة معزولة سحابية، انظر «مسار البيانات والوصول».",
          "النماذج المحلية: الوصول إلى Ollama يحتاج إعدادات إضافية، انظر «المتطلبات».",
          "القياس عن بعد: [مفعّل افتراضياً](https://agenta.ai/docs/self-host/reference/telemetry)."
        ],
        note: "قُرئ في 1 يناير 2027 من README والتوثيق والترخيص وتنبيهات GitHub."
      },
      overview: {
        id: "what-is-agenta",
        title: "ما هو Agenta؟",
        content: [
          "**Agenta مساحة عمل لوكلاء ينجزون أعمالاً متكررة، ومنشور في مستودع [Agenta-AI/agenta](https://github.com/Agenta-AI/agenta).** ووفق [README](https://github.com/Agenta-AI/agenta/blob/main/README.md) فهو ليس بيئة برمجة ولا مساعداً شخصياً لمستخدم واحد ولا أداة رسم لسير العمل: لا ترسم الخطوات بل يحددها الوكيل.",
          "لكل وكيل تعليمات وأدوات وذاكرة ومهارات، ويعمل على إطار تشغيل (البرنامج الذي يقود النموذج): Claude Code أو Pi أو Codex."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**الطريقة الموثقة للاستضافة الذاتية هي Docker Compose، ويعرض المربع أدناه الأوامر الرئيسية بعد الاستنساخ.** ويطلب [دليل البدء السريع](https://agenta.ai/docs/self-host/quick-start) أيضاً ضبط تسعة مفاتيح سرية قبل أول تشغيل."
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "السحابة",
            "طريقة الحصول": "[Agenta Cloud](https://cloud.agenta.ai) و[الخطط](https://agenta.ai/pricing)"
          },
          {
            "الخيار": "استضافة ذاتية",
            "طريقة الحصول": "[دليل Docker Compose](https://agenta.ai/docs/self-host/quick-start)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[agenta.ai](https://agenta.ai)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[مستودع GitHub](https://github.com/Agenta-AI/agenta)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[سياسة الخصوصية](https://agenta.ai/docs/administration/security/privacy-policy)"
          }
        ],
        codeBlock: "git clone --depth 1 --filter=blob:none --sparse https://github.com/Agenta-AI/agenta\ncd agenta\ngit sparse-checkout set hosting/docker-compose api/oss/databases/postgres api/ee/databases/postgres\ncp hosting/docker-compose/oss/env.oss.gh.example hosting/docker-compose/oss/.env.oss.gh\n# اضبط المفاتيح السرية التسعة في .env.oss.gh (انظر دليل البدء)\nbash hosting/docker-compose/store-keys.sh hosting/docker-compose/oss/.env.oss.gh\nbash hosting/docker-compose/run.sh --oss --gh --env-file .env.oss.gh --no-tunnel --up\n# then open http://localhost",
        codeLanguage: "bash",
        note: "الأسعار السحابية وفق [صفحة الأسعار](https://agenta.ai/pricing): Hobby بصفر دولار، وStarter بـ29 دولاراً شهرياً، وBusiness بـ299 دولاراً شهرياً، وEnterprise عند الطلب. استضافة النسخة المفتوحة بنفسك مجانية. دون مفتاح ترخيص يقتصر الأمر على [مشروع واحد لكل مؤسسة](https://agenta.ai/docs/self-host/reference/license-keys)، ويزيل مفتاح تسجيل مجاني هذا الحد، وبعض وظائف المؤسسات تحتاج مفتاحاً مدفوعاً."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Agenta",
        content: [
          "**تتبع الخطوات [دليل البدء للاستضافة الذاتية](https://agenta.ai/docs/self-host/quick-start).**"
        ],
        numberedItems: [
          "استنسخ المستودع بسحب جزئي كما في المربع أعلاه.",
          "انسخ env.oss.gh.example إلى .env.oss.gh.",
          "اضبط المفاتيح السرية التسعة؛ فالواجهة وسكربت التشغيل يرفضان القيم النموذجية في عدد منها.",
          "شغّل store-keys.sh ثم run.sh بالخيارين --oss --gh.",
          "افتح http://localhost وسجّل، ثم قيّد التسجيل إن كان غيرك يصل إلى الخادم.",
          "للتحديث لاحقاً نفّذ git pull ثم أعد التشغيل مع --pull always."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يحتاج Agenta إلى Docker وDocker Compose وBash وPython 3، ولا يذكر دليل البدء السريع حداً أدنى للذاكرة أو القرص.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "البرمجيات",
            "ما تقوله المصادر": "Docker وDocker Compose وBash وPython 3"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "لا رقم في دليل البدء؛ امنح Docker ذاكرة أكبر إذا أعاد تطبيق الويب التشغيل"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "مفاتيح API أو اشتراك أو نموذج محلي"
          },
          {
            "البند": "النماذج المحلية",
            "ما تقوله المصادر": "متوافق مع OpenAI أو Ollama عبر إطار Pi"
          },
          {
            "البند": "بيئة سحابية معزولة",
            "ما تقوله المصادر": "حساب Daytona اختياري وواجهة API عامة"
          }
        ],
        note: "وفق [صفحة الشبكة](https://agenta.ai/docs/self-host/reference/networking)، تحظر ملفات Compose القياسية الاتصال بـ Ollama على عنوان خاص أو HTTP غير مشفر حتى تضبط `AGENTA_GATEWAYS_INSECURE_EGRESS_ALLOWED=true`، ولحفظ المزوّد واختباره `AGENTA_INSECURE_EGRESS_ALLOWED=true`. وعندئذ يستطيع أي مستخدم يُسمح له بإضافة مزوّد أن يجعل الخادم يتصل بعناوين داخل شبكتك."
      },
      features: {
        id: "key-features",
        title: "ما يمكنه فعله",
        content: [
          "**وفق README والتوثيق، هذه هي الوظائف الرئيسية.**"
        ],
        items: [
          "**البناء بالمحادثة.** صف المهمة واربط التطبيقات وصحّح الوكيل بملاحظاتك.",
          "**الأتمتة.** تشغيل مجدول أو عند حدث في تطبيق مرتبط، مع سجل لكل تشغيل.",
          "**الأدوات.** خوادم MCP وأسرارك الخاصة وأكثر من 1000 تطبيق عبر خدمة Composio الخارجية.",
          "**حاسوب خاص.** لكل وكيل متصفح ونظام ملفات وذاكرة ومهارات يمكنه تحسينها.",
          "**اختيار النماذج.** [مزودون مستضافون ونقاط متوافقة مع OpenAI وOllama](https://agenta.ai/docs/concepts/harnesses-and-models)، ويتوقف المتاح على إطار التشغيل.",
          "**وضع المطوّر.** أوامر وسجلات تتبع وتقييمات تمنح الوكيل درجات على حالات اختبار.",
          "**الفرق.** وكلاء مشتركون وأدوار وسجل إصدارات ووكلاء يستدعون وكلاء آخرين."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة الاستخدام",
        items: [
          "صف في المحادثة مهمة متكررة كالبحث أو الدعم، وصحّح الوكيل بملاحظاتك.",
          "اربط التطبيقات اللازمة عبر MCP أو Composio.",
          "حدّد جدولاً أو مشغّل حدث وراجع سجل التشغيل.",
          "خاطب الوكيل من Slack أو Telegram أو WhatsApp Business.",
          "في وضع المطوّر اقرأ سجلات التتبع وقيّم الوكيل بحالات اختبار."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والوصول",
        content: [
          "**يقول README إن كل جلسة تعمل في صندوق رملي معزول خاص بها، بينما يذكر توثيق الاستضافة الذاتية أن ذلك لا ينطبق على التشغيل المحلي، وهو الافتراضي.** يتقاسم التشغيل المحلي [حاوية المشغّل](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security)، بما فيها متغيرات البيئة ورمز المشغّل وأي تسجيل دخول لاشتراك ركّبته. ويصف التوثيق الحماية بين مجلدات الجلسات بأنها حماية من الحوادث لا حدٌّ أمني. ويوصي عند تعدد المستخدمين بصندوق Daytona السحابي الذي ينقل شيفرة الوكلاء إلى طرف ثالث، ويمكنك أيضاً [رفض التشغيل دون صندوق رملي](https://agenta.ai/docs/self-host/reference/configuration).",
          "تذهب الأوامر إلى مزود النموذج الذي تربطه. مع نموذج محلي يمكن أن تبقى على عتادك، لكن التطبيقات المرتبطة وComposio والبيئة السحابية خدمات شبكية.",
          "يرسل [القياس عن بعد](https://agenta.ai/docs/self-host/reference/telemetry) في الاستضافة الذاتية بيانات استخدام، لكنه وفق التوثيق لا يرسل الأوامر أو السجلات أو المخرجات. يوقف `AGENTA_TELEMETRY_ENABLED=false` معظمه؛ ولا تزال النسخة الجديدة ترسل إشعار تثبيت واحداً، ولفحص التحديثات مفتاح منفصل."
        ],
        callouts: [
          {
            type: "note",
            text: "ويصف [تنبيه أمني](https://github.com/Agenta-AI/agenta/security/advisories) من Agenta أيضاً ثغرة في Agenta Cloud كان يمكنها كشف مفاتيح مزودين لمشاريع أخرى، ويذكر أنها أُصلحت في فبراير 2026 وأن التثبيتات ذاتية الاستضافة لم تتأثر."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**ترك التسجيل مفتوحاً.** افتراضياً يحصل كل من يصل إلى النسخة على مؤسسة خاصة به.",
          "**حجب استدعاءات Ollama.** تحجب ملفات Compose القياسية العناوين الخاصة حتى تغيّر [إعدادات الاتصال الصادر](https://agenta.ai/docs/self-host/reference/networking)، وهذا يوسّع أيضاً ما يصل إليه المزوّدون المخصّصون.",
          "**ذاكرة Docker قليلة.** إذا أعادت حاوية تطبيق الويب التشغيل باستمرار فزد ذاكرة Docker.",
          "**المنفذ 80 غير متاح.** يحتاج Docker دون صلاحيات الجذر إلى منفذ آخر مثل 8090 في ملف البيئة.",
          "**أخطاء صلاحيات Docker.** استخدم sudo أو مجموعة docker، وهذه المجموعة تعادل صلاحيات الجذر على الجهاز."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**الفرق الصغيرة** التي تريد وكلاء مشتركين لأعمال متكررة كالبحث والدعم والعمليات.",
          "**من يستضيف ويتقن Docker** ويستطيع ضبط المفاتيح وتقييد التسجيل ومتابعة التحديثات.",
          "**المطورون** الذين يريدون سجلات التتبع والتقييم بجانب الوكلاء."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "حدود ينبغي معرفتها",
        items: [
          "**العتاد.** لا يذكر دليل البدء حداً أدنى للذاكرة أو القرص.",
          "**النماذج المحلية.** استخدام الأدوات يعتمد على النموذج، وقد تتعامل النماذج الصغيرة معه بضعف.",
          "**العزل.** التشغيل المحلي ليس حداً أمنياً؛ استخدم الصندوق السحابي لمن لا تثق بهم.",
          "**وظائف مدفوعة.** تحتاج بعض وظائف المؤسسات إلى مفتاح ترخيص مدفوع."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل",
        columns: [
          "الأداة",
          "المنصات",
          "الترخيص",
          "اخترها إذا"
        ],
        rows: [
          {
            "الأداة": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "المنصات": "Mac وWindows وLinux",
            "الترخيص": "MIT",
            "اخترها إذا": "أردت وكيلاً خاصاً بك يبرمج"
          },
          {
            "الأداة": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "Mac وWindows وLinux",
            "الترخيص": "MIT",
            "اخترها إذا": "بحثت عن إطار لمساعد ذكي"
          },
          {
            "الأداة": "[n8n](/ar/power-local-llm/n8n-review)",
            "المنصات": "Web وMac وWindows وLinux",
            "الترخيص": "Sustainable Use",
            "اخترها إذا": "كانت خطواتك ثابتة وتريد رسمها"
          }
        ],
        note: "يناسبك Agenta حين يحتاج فريق إلى مشاركة الوكلاء وإصداراتهم وسجل تشغيلهم."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل ما زال Agenta أداة لإدارة الأوامر وتقييمها؟",
            a: "ما زالت هذه الوظائف في وضع المطوّر، لكن المنتج الرئيسي الآن هو مساحة الوكلاء."
          },
          {
            q: "هل يمكنني استخدام اشتراكي في Claude أو ChatGPT؟",
            a: "نعم وفق README. وفي الاستضافة الذاتية يُقصد بتسجيل الدخول الشخصي المركّب مشغّل واحد."
          },
          {
            q: "هل Agenta مفتوح المصدر بالكامل؟",
            a: "الشيفرة الأساسية بترخيص MIT، ولمجلدات `ee/` ومجلد الموقع تراخيص خاصة."
          },
          {
            q: "هل يعمل دون إنترنت؟",
            a: "لم يوثَّق بوصفه وضعاً مدعوماً. يغني النموذج المحلي عن استدعاء النماذج المستضافة، لكن تطبيقات Composio والصندوق السحابي تظل بحاجة إلى الشبكة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "Agenta مساحة عمل واسعة للوكلاء يجري تطويرها بنشاط كبير، مع استضافة ذاتية مجانية ودعم للنماذج المحلية. إعداداتها الافتراضية تناسب مشغّلاً واحداً موثوقاً أو فريقاً متبادل الثقة أكثر من خادم مشترك مفتوح: قيّد التسجيل، وانقل تشغيل المستخدمين المتعددين إلى صندوق سحابي، وواكب الإصدارات، لأن التنبيهات تصف ثغرات حرجة في القديمة. تحصل الفرق المستعدة لضبطها على وكلاء بإصدارات وسجلات تتبع، أما المستخدم المنفرد فقد يرتاح أكثر لوكيل محلي أبسط."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/Agenta-AI/agenta/blob/main/README.md): الوظائف والتوجه، قُرئ في 1 يناير 2027.",
          "[دليل البدء السريع](https://agenta.ai/docs/self-host/quick-start): التثبيت والتسجيل المفتوح.",
          "[عزل البيئات](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security): ما يتقاسمه التشغيل المحلي.",
          "[الشبكة](https://agenta.ai/docs/self-host/reference/networking): نقاط النماذج الخاصة.",
          "[القياس عن بعد](https://agenta.ai/docs/self-host/reference/telemetry): ما ترسله النسخة.",
          "[التنبيهات الأمنية](https://github.com/Agenta-AI/agenta/security/advisories): الإصدارات المتأثرة والمصلحة.",
          "[الأسعار](https://agenta.ai/pricing): الخطط كما قُرئت في 1 يناير 2027.",
          "[بيانات الناشر](https://agenta.ai/imprint): الشركة وعنوانها."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review): وكيل مستقل تشغّله بنفسك.",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review): إطار لسير عمل الوكلاء.",
          "[مراجعة n8n](/ar/power-local-llm/n8n-review): أتمتة سير العمل بخطوات ذكاء اصطناعي.",
          "[دليل برمجيات LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/agenta-review-hero-ko.webp",
    title: "Agenta 리뷰: 대화로 만들고 팀과 쓰는 AI 에이전트",
    seoTitle: "Agenta 리뷰: 대화로 만들고 팀과 쓰는 AI 에이전트",
    intro: "Agenta는 베를린 소재 회사가 만든 오픈 소스 작업 공간으로, 대화하며 AI 에이전트를 만들고 팀과 공유합니다. 클라우드를 이용하거나 Docker로 직접 운영할 수 있으며 Ollama를 통한 로컬 AI도 지원합니다. 이 리뷰는 [README](https://github.com/Agenta-AI/agenta/blob/main/README.kr.md), [문서](https://agenta.ai/docs), 라이선스, 요금 페이지, 보안 권고를 바탕으로 합니다.",
    metaDescription: "Agenta는 대화로 AI 에이전트를 만들고 팀과 공유합니다. 클라우드나 자체 서버에서 Ollama와 함께 쓸 수 있습니다. 설치 단계, 요구 사항, 보안 설정을 안내합니다.",
    twitterDescription: "Agenta는 대화로 AI 에이전트를 만들고 팀과 공유합니다. 클라우드나 자체 서버에서 Ollama와 함께 쓸 수 있습니다. 설치 단계, 요구 사항, 보안 설정을 안내합니다.",
    audience: "공유 AI 에이전트를 원하는 팀과 직접 호스팅 사용자를 위해, 설치 전에 기본 보안 설정, 로컬 모델, 비용, 데이터 흐름을 정리했습니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Agenta",
    targetKeywords: [
      "agenta",
      "agenta 자체 호스팅",
      "agenta 리뷰",
      "agenta ollama",
      "오픈 소스 에이전트 플랫폼",
      "agenta 요금"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agenta에서는 대화하며 AI 에이전트를 만들고 팀과 공유합니다. 클라우드나 Docker 자체 호스팅으로 쓸 수 있습니다.** 문서에 따르면 자체 설치본은 Ollama를 통해 로컬 모델도 사용할 수 있습니다. **설치본에 사용자를 늘리기 전에 가입을 제한하고, 여러 명이 쓴다면 클라우드 샌드박스를 사용하십시오. [로컬 실행끼리는 격리되지 않습니다](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security).**",
    quickAnswerTop: {
      ko: {
        question: "자체 호스팅한 Agenta를 팀에서 쓸 수 있습니까?",
        answer: "예. 에이전트는 대화로 만들어 팀과 공유하며 직접 호스팅은 무료입니다. 가입을 제한하고 최신 버전을 쓰며, 여러 명이면 Daytona 클라우드 샌드박스를 사용하십시오. 로컬 실행은 하나의 컨테이너를 공유합니다.",
        bullets: [
          "`ee/` 폴더를 제외하면 MIT 라이선스 오픈 소스입니다.",
          "직접 호스팅은 무료이며, 클라우드에는 무료 요금제와 유료 요금제가 있습니다.",
          "Ollama 등 OpenAI 호환 엔드포인트를 지원합니다.",
          "Docker, Docker Compose, Bash, Python 3가 필요합니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Agenta란",
        anchor: "what-is-agenta"
      },
      {
        label: "구하는 방법",
        anchor: "get-it"
      },
      {
        label: "Agenta 설정 방법",
        anchor: "setup"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "할 수 있는 일",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "데이터 흐름과 접근",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "알아 둘 한계",
        anchor: "who-should-not-use"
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Agenta는 대화로 에이전트를 만들고 팀이 함께 쓰는 오픈 소스 웹 작업 공간으로, 클라우드나 자체 서버에서 운영합니다."
          },
          {
            type: "plain-terms",
            text: "채팅으로 일을 설명하고 필요한 앱을 연결하면, 에이전트가 요청 시, 예약 시각, 특정 사건 발생 시에 작업합니다."
          }
        ],
        items: [
          "개발사: Agentatech UG, 독일 베를린.",
          "현재 버전은 2026년 12월 29일에 나온 [v0.133.10](https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10)입니다.",
          "원래 프롬프트 관리와 평가 도구로 알려졌으며, 이 기능은 이제 에이전트 작업 공간의 개발자 모드에 속합니다.",
          "이용 채널: 웹 앱, Slack, Telegram, WhatsApp Business.",
          "클라우드는 무료로 시작하며 Starter는 월 29달러입니다(2027년 1월 1일 확인)."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 README, 문서, 라이선스, 보안 권고를 바탕으로 합니다. PromptQuorum은 Agenta를 설치, 실행, 보안 점검하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        content: "**버전부터 확인하십시오. Agenta의 [보안 권고](https://github.com/Agenta-AI/agenta/security/advisories)는 구버전의 치명적 결함을 나열하며, 수정은 v0.133.6까지 반영되었습니다.**",
        items: [
          "업데이트: v0.133.6보다 오래된 버전을 직접 운영 중이라면 올려야 합니다. 현재 버전은 v0.133.10입니다.",
          "가입: [기본적으로 열려 있어](https://agenta.ai/docs/self-host/quick-start) 인스턴스에 접속할 수 있으면 누구나 계정을 만듭니다.",
          "격리: 로컬 실행과 클라우드 샌드박스 중 선택하십시오. \"데이터 흐름과 접근\"을 참고하십시오.",
          "로컬 모델: Ollama 연결에는 추가 설정이 필요합니다. \"요구 사항\"을 참고하십시오.",
          "원격 측정: [기본으로 켜져 있습니다](https://agenta.ai/docs/self-host/reference/telemetry)."
        ],
        note: "2027년 1월 1일에 README, 문서, 라이선스, GitHub 권고에서 확인했습니다."
      },
      overview: {
        id: "what-is-agenta",
        title: "Agenta란",
        content: [
          "**Agenta는 반복 업무를 처리하는 에이전트를 위한 작업 공간으로 [Agenta-AI/agenta](https://github.com/Agenta-AI/agenta) 저장소에 공개되어 있습니다.** [README](https://github.com/Agenta-AI/agenta/blob/main/README.kr.md)에 따르면 코딩 환경도, 1인용 개인 비서도, 시각적 워크플로 제작 도구도 아닙니다. 단계를 그리지 않고 에이전트가 스스로 정합니다.",
          "각 에이전트는 지시, 도구, 기억, 스킬을 갖고 하네스(모델을 구동하는 프로그램)인 Claude Code, Pi, Codex 중 하나에서 실행됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "구하는 방법",
        content: [
          "**문서화된 자체 호스팅 방법은 Docker Compose이며, 아래 블록은 클론 후 주요 명령입니다.** [빠른 시작](https://agenta.ai/docs/self-host/quick-start)은 첫 실행 전에 비밀 키 아홉 개를 설정하라고 요구합니다."
        ],
        columns: [
          "방식",
          "구하는 곳"
        ],
        rows: [
          {
            "방식": "클라우드",
            "구하는 곳": "[Agenta Cloud](https://cloud.agenta.ai), [요금제](https://agenta.ai/pricing)"
          },
          {
            "방식": "자체 호스팅",
            "구하는 곳": "[Docker Compose 빠른 시작](https://agenta.ai/docs/self-host/quick-start)"
          },
          {
            "방식": "웹사이트",
            "구하는 곳": "[agenta.ai](https://agenta.ai)"
          },
          {
            "방식": "소스 코드",
            "구하는 곳": "[GitHub 저장소](https://github.com/Agenta-AI/agenta)"
          },
          {
            "방식": "개인정보",
            "구하는 곳": "[개인정보 처리방침](https://agenta.ai/docs/administration/security/privacy-policy)"
          }
        ],
        codeBlock: "git clone --depth 1 --filter=blob:none --sparse https://github.com/Agenta-AI/agenta\ncd agenta\ngit sparse-checkout set hosting/docker-compose api/oss/databases/postgres api/ee/databases/postgres\ncp hosting/docker-compose/oss/env.oss.gh.example hosting/docker-compose/oss/.env.oss.gh\n# .env.oss.gh에 비밀 키 아홉 개 설정 (빠른 시작 참고)\nbash hosting/docker-compose/store-keys.sh hosting/docker-compose/oss/.env.oss.gh\nbash hosting/docker-compose/run.sh --oss --gh --env-file .env.oss.gh --no-tunnel --up\n# then open http://localhost",
        codeLanguage: "bash",
        note: "[요금 페이지](https://agenta.ai/pricing)의 클라우드 가격은 Hobby 0달러, Starter 월 29달러, Business 월 299달러, Enterprise 문의입니다. 오픈 소스 버전 직접 운영은 무료입니다. 라이선스 키가 없으면 [조직당 프로젝트 1개](https://agenta.ai/docs/self-host/reference/license-keys)이며, 무료 등록 키로 제한이 풀리고 일부 기업 기능에는 유료 키가 필요합니다."
      },
      setup: {
        id: "setup",
        title: "Agenta 설정 방법",
        content: [
          "**단계는 [자체 호스팅 빠른 시작](https://agenta.ai/docs/self-host/quick-start)을 따릅니다.**"
        ],
        numberedItems: [
          "위 블록처럼 스파스 체크아웃으로 저장소를 클론합니다.",
          "env.oss.gh.example을 .env.oss.gh로 복사합니다.",
          "비밀 키 아홉 개를 설정합니다. 일부는 예시 값이면 API와 시작 스크립트가 거부합니다.",
          "store-keys.sh를 실행한 뒤 --oss --gh 옵션으로 run.sh를 실행합니다.",
          "http://localhost를 열어 가입하고, 다른 사람이 서버에 접속할 수 있으면 가입을 제한합니다.",
          "업데이트할 때는 git pull 후 --pull always로 다시 시작합니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**Agenta에는 Docker, Docker Compose, Bash, Python 3가 필요하며, 빠른 시작에는 최소 RAM이나 디스크 수치가 없습니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "소프트웨어",
            "출처의 설명": "Docker, Docker Compose, Bash, Python 3"
          },
          {
            "항목": "메모리",
            "출처의 설명": "빠른 시작에 수치 없음. 웹 앱이 재시작되면 Docker 메모리를 늘리십시오"
          },
          {
            "항목": "모델",
            "출처의 설명": "API 키, 구독 또는 로컬 모델"
          },
          {
            "항목": "로컬 모델",
            "출처의 설명": "OpenAI 호환 또는 Ollama, Pi 하네스 사용"
          },
          {
            "항목": "클라우드 샌드박스",
            "출처의 설명": "선택: Daytona 계정. API가 공개되어야 함"
          }
        ],
        note: "[네트워크 페이지](https://agenta.ai/docs/self-host/reference/networking)에 따르면 사설 주소나 평문 HTTP의 Ollama는 표준 Compose 파일에서 차단되며 `AGENTA_GATEWAYS_INSECURE_EGRESS_ALLOWED=true`를 설정해야 합니다. 제공자를 저장하고 시험하려면 `AGENTA_INSECURE_EGRESS_ALLOWED=true`도 필요합니다. 이를 열면 제공자를 추가할 수 있는 사용자는 누구나 서버가 내부 네트워크 주소를 호출하게 할 수 있습니다."
      },
      features: {
        id: "key-features",
        title: "할 수 있는 일",
        content: [
          "**README와 문서에 따른 주요 기능은 다음과 같습니다.**"
        ],
        items: [
          "**대화로 제작.** 업무를 설명하고 앱을 연결한 뒤 피드백으로 고칩니다.",
          "**자동화.** 예약 또는 연결된 앱의 사건으로 실행하며 실행 기록이 남습니다.",
          "**도구.** MCP 서버, 자체 비밀 값, 외부 서비스 Composio를 통한 1,000개 이상의 앱.",
          "**전용 컴퓨터.** 에이전트마다 브라우저와 파일 시스템, 기억과 개선 가능한 스킬이 있습니다.",
          "**모델 선택.** [호스팅 제공자, OpenAI 호환 엔드포인트, Ollama](https://agenta.ai/docs/concepts/harnesses-and-models)를 지원하며 선택 범위는 하네스에 따라 다릅니다.",
          "**개발자 모드.** 프롬프트, 추적 기록, 테스트 사례로 점수를 매기는 평가.",
          "**팀.** 공유 에이전트, 역할, 버전 기록, 다른 에이전트 호출."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "조사나 고객 지원 같은 반복 업무를 채팅으로 설명하고 피드백으로 바로잡습니다.",
          "필요한 앱을 MCP나 Composio로 연결합니다.",
          "일정이나 이벤트 트리거를 설정하고 실행 기록을 확인합니다.",
          "Slack, Telegram, WhatsApp Business에서 에이전트와 대화합니다.",
          "개발자 모드에서 트레이스를 읽고 테스트 사례로 에이전트를 평가합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 접근",
        content: [
          "**README는 각 세션이 격리된 전용 샌드박스에서 실행된다고 하지만, 자체 호스팅 문서는 기본값인 로컬 실행에는 해당하지 않는다고 밝힙니다.** 로컬 실행은 [러너 컨테이너를 공유](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security)하며 환경 변수, 러너 토큰, 마운트한 구독 로그인도 포함됩니다. 문서는 세션 폴더 간 보호를 사고 방지 수준이며 보안 경계가 아니라고 설명합니다. 여러 사용자에게는 Daytona 클라우드 샌드박스를 권하며 이 경우 에이전트 코드가 제삼자에게 옮겨 갑니다. [샌드박스 없는 실행을 거부](https://agenta.ai/docs/self-host/reference/configuration)할 수도 있습니다.",
          "프롬프트는 연결한 모델 제공자에게 전송됩니다. 로컬 모델이면 자체 장비에 남을 수 있지만 연결된 앱, Composio, 클라우드 샌드박스는 네트워크 서비스입니다.",
          "자체 호스팅의 [원격 측정](https://agenta.ai/docs/self-host/reference/telemetry)은 사용 정보를 보내지만 문서상 프롬프트, 추적 기록, 출력은 보내지 않습니다. `AGENTA_TELEMETRY_ENABLED=false`로 대부분 끌 수 있으나 새 인스턴스의 설치 신호는 남고, 업데이트 확인은 별도 설정입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "Agenta의 [보안 권고](https://github.com/Agenta-AI/agenta/security/advisories)에는 Agenta Cloud에서 다른 프로젝트의 제공자 키가 노출될 수 있었던 결함도 있습니다. 권고에 따르면 2026년 2월에 수정되었고 자체 호스팅 설치본은 영향을 받지 않았습니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**가입을 열어 둠.** 기본값에서는 인스턴스에 접속할 수 있는 누구나 자신의 조직을 갖게 됩니다.",
          "**Ollama 호출이 차단됨.** 표준 Compose 파일은 [아웃바운드 설정](https://agenta.ai/docs/self-host/reference/networking)을 바꾸기 전까지 사설 주소를 막으며, 바꾸면 사용자 지정 공급자가 닿는 범위도 넓어집니다.",
          "**Docker 메모리 부족.** 웹 앱 컨테이너가 계속 재시작되면 Docker 메모리를 늘리십시오.",
          "**80번 포트를 쓸 수 없음.** rootless Docker는 환경 파일에 8090 같은 다른 포트를 지정해야 합니다.",
          "**Docker 권한 오류.** sudo나 docker 그룹을 사용합니다. 이 그룹은 해당 장비의 root와 같습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**소규모 팀**: 조사, 지원, 운영 같은 반복 업무를 공유 에이전트에 맡기려는 경우.",
          "**Docker에 익숙한 직접 운영자**: 키 설정, 가입 제한, 버전 유지가 가능한 사람.",
          "**개발자**: 에이전트 옆에서 추적 기록과 평가를 쓰려는 사람."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 한계",
        items: [
          "**하드웨어.** 빠른 시작에는 최소 RAM이나 디스크 수치가 없습니다.",
          "**로컬 모델.** 도구 사용은 모델에 달려 있으며 소형 모델은 잘 처리하지 못할 수 있습니다.",
          "**격리.** 로컬 실행은 보안 경계가 아닙니다. 신뢰하지 않는 사용자에게는 클라우드 샌드박스를 쓰십시오.",
          "**유료 기능.** 일부 기업용 기능은 유료 라이선스 키가 필요합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "대안",
        columns: [
          "도구",
          "플랫폼",
          "라이선스",
          "선택 상황"
        ],
        rows: [
          {
            "도구": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "선택 상황": "코딩도 하는 개인용 에이전트를 원할 때"
          },
          {
            "도구": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "선택 상황": "비서형 에이전트 프레임워크를 찾을 때"
          },
          {
            "도구": "[n8n](/ko/power-local-llm/n8n-review)",
            "플랫폼": "Web, Mac, Windows, Linux",
            "라이선스": "Sustainable Use",
            "선택 상황": "단계가 정해져 있고 직접 그리고 싶을 때"
          }
        ],
        note: "팀이 에이전트와 버전, 실행 기록을 공유해야 한다면 Agenta가 맞습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Agenta는 여전히 프롬프트 관리와 평가 도구입니까?",
            a: "해당 기능은 개발자 모드에 남아 있습니다. 지금의 주력 제품은 에이전트 작업 공간입니다."
          },
          {
            q: "Claude나 ChatGPT 구독을 사용할 수 있습니까?",
            a: "README에 따르면 가능합니다. 직접 호스팅에서 마운트한 개인 로그인은 운영자 1명용입니다."
          },
          {
            q: "Agenta 전체가 오픈 소스입니까?",
            a: "주요 코드는 MIT 라이선스이며 `ee/` 폴더와 웹사이트 폴더는 별도 라이선스입니다."
          },
          {
            q: "인터넷 없이 실행됩니까?",
            a: "지원 모드로 문서화되어 있지 않습니다. 로컬 모델을 쓰면 호스팅 모델 호출은 없어지지만 Composio 앱과 클라우드 샌드박스는 여전히 네트워크가 필요합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Agenta는 개발이 매우 활발한 폭넓은 에이전트 작업 공간으로, 무료 자체 호스팅과 로컬 모델을 지원합니다. 기본 설정은 개방된 공용 서버보다 신뢰할 수 있는 운영자 한 명이나 서로 믿는 팀에 맞습니다. 가입을 제한하고 다중 사용자 실행은 클라우드 샌드박스로 옮기며 새 버전을 따라가십시오. 권고에는 구버전의 치명적 결함이 설명되어 있습니다. 설정에 공을 들이는 팀은 버전 관리되는 에이전트와 트레이스를 얻고, 혼자라면 더 단순한 로컬 에이전트가 나을 수 있습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/Agenta-AI/agenta/blob/main/README.kr.md): 기능과 방향, 2027년 1월 1일 확인.",
          "[빠른 시작](https://agenta.ai/docs/self-host/quick-start): 설치 절차와 열린 가입.",
          "[샌드박스 격리](https://agenta.ai/docs/self-host/concepts/sandbox-isolation-and-security): 로컬 실행이 공유하는 항목.",
          "[네트워크](https://agenta.ai/docs/self-host/reference/networking): 사설 모델 엔드포인트.",
          "[원격 측정](https://agenta.ai/docs/self-host/reference/telemetry): 인스턴스가 보내는 내용.",
          "[보안 권고](https://github.com/Agenta-AI/agenta/security/advisories): 영향 버전과 수정 버전.",
          "[요금](https://agenta.ai/pricing): 2027년 1월 1일 요금제.",
          "[법적 고지](https://agenta.ai/imprint): 회사와 주소."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review): 직접 실행하는 자율 에이전트.",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review): 에이전트 워크플로 프레임워크.",
          "[n8n 리뷰](/ko/power-local-llm/n8n-review): AI 단계가 있는 워크플로 자동화.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
