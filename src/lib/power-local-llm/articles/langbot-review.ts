// LangBot Review: self-hostable platform connecting AI models and agents to chat apps; AI angle = model providers incl. local models via Ollama/LM Studio (README), telemetry opt-out
// Slug: langbot-review
// Facts read 2026-12-23 from langbot.app (home, Desktop page, privacy policy), the docs (Docker guide, model setup, data privacy FAQ, data collection policy), the README, LICENSE
// and the GitHub repo and API (langbot-app/LangBot: Apache-2.0, release v4.12.4 published 2026-12-23, last push 2026-12-23). README/llms.txt text addressed to AI agents was ignored.
// Not hands-on tested; no model was connected. Stale-project warning is OFF. HQ CN from the privacy policy (Beijing Langbo Intelligent Technology Co., Ltd. as provider/data controller, PRC PIPL).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/langbot-review-hero-en.webp",
    title: "LangBot Review: Self-Hosted Ollama Bots for 9 Chat Apps",
    seoTitle: "LangBot Review: Self-Hosted Ollama Bots for 9 Chat Apps",
    intro: "LangBot is an open-source platform that connects AI models to chat apps such as Discord, Telegram, Slack, LINE, WeChat and DingTalk, and you can run it on your own server. It bundles no model: you add the providers, and its README names Ollama and LM Studio for local models. This review covers setup, hardware, local models, data and telemetry.",
    metaDescription: "LangBot review: an Apache-2.0 platform that puts AI bots into Discord, Telegram, Slack, WeChat and five more chat apps, with Ollama for local models.",
    twitterDescription: "LangBot review: one self-hosted AI bot across nine officially supported chat apps, with local models through Ollama or LM Studio.",
    audience: "Builders who want an AI bot in their own chat apps and need to know how it connects to local models and what it reports.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "langbot review",
    targetKeywords: [
      "langbot review",
      "langbot self hosted",
      "langbot ollama",
      "ai chatbot for discord telegram",
      "self hosted chat bot platform"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LangBot runs one AI bot or agent across nine officially supported chat apps, including Discord, Telegram, Slack, LINE, WeChat and DingTalk, according to its README.** It is Apache-2.0 licensed, you can host it yourself, and the README names Ollama and LM Studio for local models.",
    quickAnswerTop: {
      en: {
        question: "Can LangBot use a local model?",
        answer: "Yes, according to its README: it names Ollama and LM Studio for local models, and its data-privacy FAQ suggests pairing a self-hosted install with Ollama for strict privacy. LangBot bundles no model.",
        bullets: [
          "One command installs it: a curl script on macOS and Linux, PowerShell on Windows, or Docker Compose instead.",
          "Telemetry is on by default and can be switched off in the configuration, per its data collection policy.",
          "The workflow feature is labeled Beta in the documentation."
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
        label: "Get LangBot",
        anchor: "get-it"
      },
      {
        label: "How to Set Up LangBot",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-langbot"
      },
      {
        label: "Model Options and Local Models",
        anchor: "local-ai-tools"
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
        label: "Privacy and Limits",
        anchor: "privacy"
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
            text: "LangBot is a platform that connects an AI model or agent to messaging apps so that a bot can answer users there."
          },
          {
            type: "plain-terms",
            text: "You run it on your own server, add a model provider and a bot for a chat platform, and the bot replies in your chats."
          }
        ],
        items: [
          "Official adapters cover Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark and DingTalk; community adapters include KOOK, Matrix, Mattermost, Satori, WhatsApp Business Cloud API and Zalo, per the README.",
          "The README names Ollama and LM Studio for local models; LangBot Models is an official hosted service with a free quota.",
          "LangBot acts as an MCP client and has a built-in /mcp server; plugins connect to RAGFlow, Dify, FastGPT and WeKnora, per the README.",
          "Per its data collection policy, telemetry is on by default and can be switched off; message bodies, prompts and replies are not intentionally collected.",
          "The license is Apache 2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested LangBot or connected a model to it. This review rests on the repository, documentation and website, read on 1 January 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get LangBot",
        content: [
          "**Install LangBot with the one-line script from the documentation, which sets up the lbctl command-line tool, or run it with Docker Compose; the dashboard then listens on port 5300.** macOS and Linux use a curl script and Windows uses PowerShell. A Desktop app is offered as a beta that its page describes as unsigned."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[langbot.app](https://langbot.app/)"
          },
          {
            Item: "Docker guide",
            Link: "[Docker](https://langbot.app/docs/en/deploy/langbot/docker/)"
          },
          {
            Item: "Source code",
            Link: "[GitHub](https://github.com/langbot-app/LangBot)"
          },
          {
            Item: "Desktop beta",
            Link: "[Desktop](https://langbot.app/desktop)"
          },
          {
            Item: "Model setup",
            Link: "[langbot.app](https://langbot.app/docs/en/usage/models/readme/)"
          },
          {
            Item: "Data collection policy",
            Link: "[langbot.app](https://langbot.app/docs/en/insight/data-collection-policy/)"
          },
          {
            Item: "Privacy policy",
            Link: "[langbot.app](https://langbot.app/privacy)"
          },
          {
            Item: "License",
            Link: "[LICENSE](https://github.com/langbot-app/LangBot/blob/master/LICENSE)"
          }
        ],
        note: "LangBot also offers a hosted service, LangBot Models, with a free quota; this review focuses on the self-hosted route."
      },
      setup: {
        id: "setup",
        title: "How to Set Up LangBot",
        numberedItems: [
          "Run `curl -fsSL https://langbot.app/install.sh | bash` on macOS or Linux, or `irm https://langbot.app/install.ps1 | iex` in Windows PowerShell. With Docker, clone the repository and run `docker compose --profile default up -d` in its `docker` folder.",
          "Open `http://localhost:5300`.",
          "Choose an AI: add a model provider such as Ollama or LM Studio.",
          "Add a bot for your chat platform.",
          "Send a test message."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        items: [
          "**Cloud models only.** The FAQ says LangBot itself is light and runs on an entry-level server or personal computer.",
          "**Knowledge bases, sandbox, many plugins.** Plan more memory, CPU and disk space.",
          "**Local models.** Ollama or LM Studio on the same machine need the RAM or GPU memory the model needs.",
          "**Desktop beta.** Windows 10 or later (x64) or macOS 11 or later, about 2 GB of free disk space and about 500 MB of memory while running."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "LangBot"
        ],
        rows: [
          {
            Attribute: "Version",
            LangBot: "4.12.4"
          },
          {
            Attribute: "Last updated",
            LangBot: "1 January 2027"
          },
          {
            Attribute: "License",
            LangBot: "Apache-2.0"
          },
          {
            Attribute: "Platform",
            LangBot: "Linux, macOS, Windows; Docker; web dashboard"
          },
          {
            Attribute: "Hardware",
            LangBot: "Light with cloud models; local models need what the model needs"
          },
          {
            Attribute: "GPU",
            LangBot: "Not used by LangBot; a local model needs its own"
          },
          {
            Attribute: "Price",
            LangBot: "Free self-hosted; hosted LangBot Models has a free quota"
          },
          {
            Attribute: "Company",
            LangBot: "Beijing Langbo Intelligent Technology Co., Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-langbot",
        title: "What LangBot Does",
        content: [
          "**LangBot connects AI models and agents to the chat apps your users already use, so one bot can answer on several platforms.** Its README lists official adapters for Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark and DingTalk.",
          "Community adapters listed include KOOK, Matrix, Mattermost, Satori, WhatsApp Business Cloud API and Zalo. LangBot can also act as an MCP client, expose a built-in /mcp server and use plugins that link to RAGFlow, Dify, FastGPT and WeKnora.",
          "The documentation labels the workflow feature Beta, and the Desktop page describes the Desktop app as an unsigned beta, so parts of the product are still early."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Model Setup and Local Models",
        content: [
          "**LangBot sends messages to the model provider you add in its dashboard, and its README names Ollama and LM Studio for local models.** The model-setup page of the documentation covers adding providers and models.",
          "LangBot Models is an official hosted service with a free quota, so using it sends requests to a hosted service rather than to your own machine. Plugins can also hand a conversation to RAGFlow, Dify, FastGPT or WeKnora."
        ],
        columns: [
          "Option",
          "What the docs say"
        ],
        rows: [
          {
            Option: "Model providers",
            "What the docs say": "Added in the dashboard"
          },
          {
            Option: "Local models",
            "What the docs say": "Ollama and LM Studio named in the README; the FAQ also lists Rapid-MLX for Apple Silicon"
          },
          {
            Option: "LangBot Models",
            "What the docs say": "Official hosted service; free quota"
          },
          {
            Option: "External platforms",
            "What the docs say": "Plugins for RAGFlow, Dify, FastGPT, WeKnora"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Community.** Answer new members’ questions in Discord, Telegram or QQ groups from your community docs.",
          "**Team.** Let colleagues search internal docs from Slack, Lark, DingTalk or WeCom.",
          "**Routine tasks.** Run scheduled reminders, event sign-ups or alert forwarding as workflows.",
          "**Customers.** Answer product questions from a knowledge base in WeCom customer service or a WeChat Official Account."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using localhost inside Docker.** There it points to the container itself; use `http://host.docker.internal` or the host’s LAN IP for a service on the same machine ([troubleshooting](https://langbot.app/docs/en/insight/troubleshooting/)).",
          "**Starting Docker without the profile.** Plain `docker compose up` leaves out the sandbox, stdio MCP hosting and Skill editing.",
          "**Small local models timing out.** The built-in Agent gives up after 120 seconds without output, which the docs link to CPU use, short GPU memory or a first load.",
          "**Missing public address.** WeChat Official Account and WeCom internal apps need a public webhook URL or tunnel when you self-host.",
          "**Personal WeChat rules.** The docs ask you to mind WeChat’s restrictions on automated behaviour."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**According to its data-privacy FAQ, a self-hosted LangBot stores configuration, chat history and knowledge bases locally, and the FAQ suggests pairing it with Ollama for strict privacy.**"
        ],
        items: [
          "The data collection policy says telemetry is on by default, can be turned off with space.disable_telemetry: true in the configuration, and that message bodies, prompts and replies are not intentionally collected.",
          "The same policy says its masking is not reliable redaction: exception messages and user-defined names may contain sensitive information.",
          "What a model provider or a chat platform sees depends on the ones you connect, so check their terms.",
          "The privacy policy on langbot.app names Beijing Langbo Intelligent Technology Co., Ltd. as the provider and data controller and says it is formulated under China's Personal Information Protection Law."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LangBot vs. Alternatives",
        content: [
          "These tools overlap on chatbots and workflows but start from different places."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "LangBot",
            "Pick it when": "You want a self-hosted bot platform for messaging apps with local-model options",
            Price: "Free self-hosted; hosted free quota"
          },
          {
            Tool: "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "Pick it when": "You want an LLM app builder with a workflow canvas",
            Price: "Free; paid plans"
          },
          {
            Tool: "[n8n](/power-local-llm/n8n-review)",
            "Pick it when": "You want general workflow automation with AI nodes",
            Price: "Free self-hosted; paid plans"
          },
          {
            Tool: "[Typebot](/power-local-llm/typebot-review)",
            "Pick it when": "You want a visual chatbot and form builder",
            Price: "Free plan; paid plans"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is LangBot open source?",
            a: "Yes. The repository is under the Apache 2.0 license, and the README lists official and community adapters for chat platforms."
          },
          {
            q: "Does LangBot need a GPU?",
            a: "No. LangBot does not run models itself; a local model through Ollama or LM Studio needs its own hardware."
          },
          {
            q: "Is there a desktop app?",
            a: "Yes, as a beta. Per its Desktop page it is unsigned, with an installer of about 10 MB that downloads a runtime of about 300 MB."
          },
          {
            q: "Can I switch telemetry off?",
            a: "Yes, per its data collection policy: set space.disable_telemetry: true in the configuration."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "LangBot suits builders who want one AI bot across several messaging platforms on their own server, and who are fine adding a local or hosted model provider themselves.",
          "The reservations: per its documentation telemetry is on by default, the workflow feature is labeled Beta, and the Desktop page describes the app as a beta that is not code-signed yet."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/langbot-app/LangBot) — README, license file, releases and the GitHub API.",
          "[LangBot Docker guide](https://langbot.app/docs/en/deploy/langbot/docker/) — install and Docker Compose steps.",
          "[LangBot model setup](https://langbot.app/docs/en/usage/models/readme/) — adding model providers and models.",
          "[LangBot data privacy FAQ](https://langbot.app/docs/en/faq/data-privacy/) — what a self-hosted install stores locally.",
          "[LangBot data collection policy](https://langbot.app/docs/en/insight/data-collection-policy/) — telemetry defaults and opt-out.",
          "[LangBot Desktop](https://langbot.app/desktop) — Desktop beta download details.",
          "[LangBot privacy policy](https://langbot.app/privacy) — provider and data controller named in the policy.",
          "[LangBot license](https://github.com/langbot-app/LangBot/blob/master/LICENSE) — license text.",
          "[Release v4.12.4](https://github.com/langbot-app/LangBot/releases/tag/v4.12.4) — version.",
          "[Server requirements FAQ](https://langbot.app/docs/en/faq/system-requirements/) — server resources by scenario.",
          "[Troubleshooting](https://langbot.app/docs/en/insight/troubleshooting/) — common errors and fixes."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Dify Review](/power-local-llm/dify-ai-workflow-builder-review) — an LLM app builder with a workflow canvas.",
          "[Typebot Review](/power-local-llm/typebot-review) — a visual chatbot and form builder you can self-host.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://langbot.app/",
    nugget: {
      angle: "one bot across nine officially supported chat apps",
      fact: "The README lists official adapters for Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark and DingTalk, and names Ollama and LM Studio for local models.",
      sourceUrl: "https://github.com/langbot-app/LangBot",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/langbot-review-hero-de.webp",
    title: "LangBot Review: KI-Bots für 9 Chat-Apps, selbst gehostet",
    seoTitle: "LangBot Review: KI-Bots für 9 Chat-Apps, selbst gehostet",
    intro: "LangBot ist eine Open-Source-Plattform, die KI-Modelle mit Chat-Apps wie Discord, Telegram, Slack, LINE, WeChat und DingTalk verbindet und die Sie auf Ihrem eigenen Server betreiben können. Sie bringt kein Modell mit: Sie fügen die Anbieter selbst hinzu, und die README nennt Ollama und LM Studio für lokale Modelle. Diese Rezension behandelt Einrichtung, Hardware, lokale Modelle, Daten und Telemetrie.",
    metaDescription: "LangBot Review: Apache-2.0-Plattform, die KI-Bots in Discord, Telegram, Slack, WeChat und fünf weitere Chat-Apps bringt, mit Ollama für lokale Modelle.",
    twitterDescription: "LangBot Review: ein selbst gehosteter KI-Bot in neun offiziell unterstützten Chat-Apps, mit lokalen Modellen über Ollama oder LM Studio.",
    audience: "Entwickler, die einen KI-Bot in ihren eigenen Chat-Apps wollen und wissen müssen, wie er lokale Modelle anbindet und was er meldet.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "langbot review",
    targetKeywords: [
      "langbot test",
      "langbot selbst gehostet",
      "langbot ollama",
      "ki chatbot discord telegram",
      "selbst gehostete chatbot plattform"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LangBot betreibt laut README einen KI-Bot oder Agenten in neun offiziell unterstützten Chat-Apps, darunter Discord, Telegram, Slack, LINE, WeChat und DingTalk.** Die Plattform steht unter Apache 2.0, lässt sich selbst hosten, und die README nennt Ollama und LM Studio für lokale Modelle.",
    quickAnswerTop: {
      de: {
        question: "Kann LangBot ein lokales Modell nutzen?",
        answer: "Laut README ja: Sie nennt Ollama und LM Studio für lokale Modelle, und die Datenschutz-FAQ empfiehlt für strengen Datenschutz, eine selbst gehostete Installation mit Ollama zu kombinieren. LangBot bringt kein Modell mit.",
        bullets: [
          "Ein Befehl installiert es: ein curl-Skript unter macOS und Linux, PowerShell unter Windows, alternativ Docker Compose.",
          "Die Telemetrie ist laut Datenerhebungsrichtlinie standardmäßig an und lässt sich in der Konfiguration abschalten.",
          "Die Workflow-Funktion ist in der Dokumentation als Beta gekennzeichnet."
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
        label: "LangBot holen",
        anchor: "get-it"
      },
      {
        label: "LangBot einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-langbot"
      },
      {
        label: "Modelloptionen und lokale Modelle",
        anchor: "local-ai-tools"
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
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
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
            text: "LangBot ist eine Plattform, die ein KI-Modell oder einen Agenten mit Messaging-Apps verbindet, damit ein Bot dort Nutzern antworten kann."
          },
          {
            type: "plain-terms",
            text: "Sie betreiben sie auf Ihrem eigenen Server, fügen einen Modellanbieter und einen Bot für eine Chat-Plattform hinzu, und der Bot antwortet in Ihren Chats."
          }
        ],
        items: [
          "Offizielle Adapter gibt es laut README für Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark und DingTalk; Community-Adapter u. a. für KOOK, Matrix, Mattermost, Satori, die WhatsApp Business Cloud API und Zalo.",
          "Die README nennt Ollama und LM Studio für lokale Modelle; LangBot Models ist ein offizieller gehosteter Dienst mit kostenlosem Kontingent.",
          "LangBot arbeitet laut README als MCP-Client und hat einen eingebauten /mcp-Server; Plugins verbinden sich mit RAGFlow, Dify, FastGPT und WeKnora.",
          "Laut Richtlinie zur Datenerhebung ist die Telemetrie standardmäßig an und abschaltbar; Nachrichteninhalte, Prompts und Antworten werden nicht absichtlich erfasst.",
          "Die Lizenz ist Apache 2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat LangBot nicht selbst getestet und kein Modell damit verbunden. Diese Rezension stützt sich auf Repository, Dokumentation und Website, gelesen am 1. Januar 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "LangBot holen",
        content: [
          "**LangBot mit dem Einzeiler aus der Dokumentation installieren, der das Kommandozeilenwerkzeug lbctl einrichtet, oder per Docker Compose starten; das Dashboard lauscht danach auf Port 5300.** Unter macOS und Linux dient ein curl-Skript, unter Windows PowerShell. Eine Desktop-App gibt es als Beta, die ihre Seite als unsigniert beschreibt."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[langbot.app](https://langbot.app/)"
          },
          {
            Angebot: "Docker-Anleitung",
            Link: "[Docker](https://langbot.app/docs/en/deploy/langbot/docker/)"
          },
          {
            Angebot: "Quellcode",
            Link: "[GitHub](https://github.com/langbot-app/LangBot)"
          },
          {
            Angebot: "Desktop-Beta",
            Link: "[Desktop](https://langbot.app/desktop)"
          },
          {
            Angebot: "Modelleinrichtung",
            Link: "[langbot.app](https://langbot.app/docs/en/usage/models/readme/)"
          },
          {
            Angebot: "Richtlinie zur Datenerhebung",
            Link: "[langbot.app](https://langbot.app/docs/en/insight/data-collection-policy/)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[langbot.app](https://langbot.app/privacy)"
          },
          {
            Angebot: "Lizenz",
            Link: "[LICENSE](https://github.com/langbot-app/LangBot/blob/master/LICENSE)"
          }
        ],
        note: "LangBot bietet auch einen gehosteten Dienst, LangBot Models, mit kostenlosem Kontingent; diese Rezension konzentriert sich auf den selbst gehosteten Weg."
      },
      setup: {
        id: "setup",
        title: "LangBot einrichten",
        numberedItems: [
          "Führen Sie auf macOS oder Linux `curl -fsSL https://langbot.app/install.sh | bash` aus, unter Windows in PowerShell `irm https://langbot.app/install.ps1 | iex`. Mit Docker klonen Sie das Repository und starten im Ordner `docker` `docker compose --profile default up -d`.",
          "Öffnen Sie `http://localhost:5300`.",
          "Wählen Sie eine KI: Fügen Sie einen Modellanbieter wie Ollama oder LM Studio hinzu.",
          "Legen Sie einen Bot für Ihre Chat-Plattform an.",
          "Senden Sie eine Testnachricht."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen",
        items: [
          "**Nur Cloud-Modelle.** Laut FAQ ist LangBot selbst schlank und läuft auf einem Einsteigerserver oder PC.",
          "**Wissensdatenbanken, Sandbox, viele Plugins.** Planen Sie mehr Arbeitsspeicher, CPU und Plattenplatz ein.",
          "**Lokale Modelle.** Ollama oder LM Studio auf demselben Rechner brauchen den RAM- oder GPU-Speicher des jeweiligen Modells.",
          "**Desktop-Beta.** Windows 10 oder neuer (x64) oder macOS 11 oder neuer, etwa 2 GB freier Speicherplatz und etwa 500 MB Arbeitsspeicher im Betrieb."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "LangBot"
        ],
        rows: [
          {
            Merkmal: "Version",
            LangBot: "4.12.4"
          },
          {
            Merkmal: "Letztes Update",
            LangBot: "1. Januar 2027"
          },
          {
            Merkmal: "Lizenz",
            LangBot: "Apache-2.0"
          },
          {
            Merkmal: "Plattform",
            LangBot: "Linux, macOS, Windows; Docker; Web-Dashboard"
          },
          {
            Merkmal: "Hardware",
            LangBot: "Schlank mit Cloud-Modellen; lokale Modelle brauchen, was das Modell braucht"
          },
          {
            Merkmal: "GPU",
            LangBot: "Von LangBot nicht genutzt; ein lokales Modell braucht eigene"
          },
          {
            Merkmal: "Preis",
            LangBot: "Selbst gehostet kostenlos; gehostetes LangBot Models mit Gratiskontingent"
          },
          {
            Merkmal: "Firma",
            LangBot: "Beijing Langbo Intelligent Technology Co., Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-langbot",
        title: "Was LangBot kann",
        content: [
          "**LangBot verbindet KI-Modelle und Agenten mit den Chat-Apps, die Ihre Nutzer ohnehin verwenden, sodass ein Bot auf mehreren Plattformen antworten kann.** Die README nennt offizielle Adapter für Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark und DingTalk.",
          "Als Community-Adapter sind unter anderem KOOK, Matrix, Mattermost, Satori, die WhatsApp Business Cloud API und Zalo aufgeführt. LangBot kann außerdem als MCP-Client arbeiten, einen eingebauten /mcp-Server anbieten und Plugins nutzen, die RAGFlow, Dify, FastGPT und WeKnora anbinden.",
          "Die Dokumentation kennzeichnet die Workflow-Funktion als Beta, und die Desktop-Seite beschreibt die Desktop-App als unsignierte Beta; Teile des Produkts sind also noch früh."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Modelleinrichtung und lokale Modelle",
        content: [
          "**LangBot schickt Nachrichten an den Modellanbieter, den Sie im Dashboard hinzufügen, und die README nennt Ollama und LM Studio für lokale Modelle.** Die Seite zur Modelleinrichtung in der Dokumentation behandelt das Hinzufügen von Anbietern und Modellen.",
          "LangBot Models ist ein offizieller gehosteter Dienst mit kostenlosem Kontingent; seine Nutzung schickt Anfragen also an einen gehosteten Dienst statt an Ihre eigene Maschine. Plugins können eine Unterhaltung außerdem an RAGFlow, Dify, FastGPT oder WeKnora übergeben."
        ],
        columns: [
          "Option",
          "Was die Doku sagt"
        ],
        rows: [
          {
            Option: "Modellanbieter",
            "Was die Doku sagt": "Im Dashboard hinzugefügt"
          },
          {
            Option: "Lokale Modelle",
            "Was die Doku sagt": "Ollama und LM Studio in der README genannt; die FAQ nennt zudem Rapid-MLX für Apple Silicon"
          },
          {
            Option: "LangBot Models",
            "Was die Doku sagt": "Offizieller gehosteter Dienst; Gratiskontingent"
          },
          {
            Option: "Externe Plattformen",
            "Was die Doku sagt": "Plugins für RAGFlow, Dify, FastGPT, WeKnora"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Community.** Fragen neuer Mitglieder in Discord-, Telegram- oder QQ-Gruppen aus Ihrer Dokumentation beantworten.",
          "**Team.** Kolleginnen und Kollegen durchsuchen interne Dokumente aus Slack, Lark, DingTalk oder WeCom.",
          "**Routineaufgaben.** Erinnerungen, Anmeldungen oder Alarm-Weiterleitungen als Workflows planen.",
          "**Kundschaft.** Produktfragen aus einer Wissensdatenbank im WeCom-Kundendienst oder einem offiziellen WeChat-Konto beantworten."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**localhost in Docker verwenden.** Dort zeigt es auf den Container selbst; nutzen Sie für einen Dienst auf demselben Rechner `http://host.docker.internal` oder die LAN-IP ([Troubleshooting](https://langbot.app/docs/en/insight/troubleshooting/)).",
          "**Docker ohne Profil starten.** Ein einfaches `docker compose up` lässt Sandbox, stdio-MCP-Hosting und Skill-Bearbeitung weg.",
          "**Zeitüberschreitung bei kleinen lokalen Modellen.** Der eingebaute Agent bricht nach 120 Sekunden ohne Ausgabe ab; laut Doku etwa bei CPU-Betrieb, knappem GPU-Speicher oder erstem Laden.",
          "**Keine öffentliche Adresse.** Offizielles WeChat-Konto und interne WeCom-App brauchen beim Selbsthosten eine öffentliche Webhook-URL oder einen Tunnel.",
          "**Regeln für privates WeChat.** Die Doku bittet, die Einschränkungen von WeChat für automatisiertes Verhalten zu beachten."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Datenschutz-FAQ speichert eine selbst gehostete LangBot-Installation Konfiguration, Chatverlauf und Wissensdatenbanken lokal, und die FAQ empfiehlt für strengen Datenschutz die Kombination mit Ollama.**"
        ],
        items: [
          "Die Richtlinie zur Datenerhebung sagt, die Telemetrie sei standardmäßig an, lasse sich mit space.disable_telemetry: true in der Konfiguration abschalten, und Nachrichteninhalte, Prompts und Antworten würden nicht absichtlich erfasst.",
          "Dieselbe Richtlinie sagt, die Maskierung sei keine verlässliche Schwärzung: Fehlermeldungen und vom Nutzer vergebene Namen könnten sensible Informationen enthalten.",
          "Was ein Modellanbieter oder eine Chat-Plattform sieht, hängt von den angebundenen ab; prüfen Sie deren Bedingungen.",
          "Die Datenschutzerklärung auf langbot.app nennt Beijing Langbo Intelligent Technology Co., Ltd. als Anbieter und Verantwortlichen und sagt, sie sei nach chinesischem Gesetz zum Schutz personenbezogener Daten (PIPL) verfasst."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LangBot im Vergleich zu Alternativen",
        content: [
          "Diese Werkzeuge überschneiden sich bei Chatbots und Workflows, gehen aber von unterschiedlichen Ausgangspunkten aus."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "LangBot",
            "Sinnvoll, wenn": "Sie wollen eine selbst gehostete Bot-Plattform für Messaging-Apps mit Optionen für lokale Modelle",
            Preis: "Selbst gehostet kostenlos; gehostetes Gratiskontingent"
          },
          {
            Werkzeug: "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Sinnvoll, wenn": "Sie wollen einen LLM-App-Builder mit Workflow-Canvas",
            Preis: "Kostenlos; Bezahltarife"
          },
          {
            Werkzeug: "[n8n](/de/power-local-llm/n8n-review)",
            "Sinnvoll, wenn": "Sie wollen allgemeine Workflow-Automatisierung mit KI-Knoten",
            Preis: "Selbst gehostet kostenlos; Bezahltarife"
          },
          {
            Werkzeug: "[Typebot](/de/power-local-llm/typebot-review)",
            "Sinnvoll, wenn": "Sie wollen einen visuellen Chatbot- und Formular-Builder",
            Preis: "Gratistarif; Bezahltarife"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist LangBot Open Source?",
            a: "Ja. Das Repository steht unter der Apache-2.0-Lizenz, und die README listet offizielle und Community-Adapter für Chat-Plattformen."
          },
          {
            q: "Braucht LangBot eine GPU?",
            a: "Nein. LangBot führt selbst keine Modelle aus; ein lokales Modell über Ollama oder LM Studio braucht eigene Hardware."
          },
          {
            q: "Gibt es eine Desktop-App?",
            a: "Ja, als Beta. Laut ihrer Desktop-Seite ist sie unsigniert, mit einem Installer von etwa 10 MB, der eine Laufzeitumgebung von etwa 300 MB nachlädt."
          },
          {
            q: "Kann ich die Telemetrie abschalten?",
            a: "Ja, laut Richtlinie zur Datenerhebung: space.disable_telemetry: true in der Konfiguration setzen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "LangBot passt zu Entwicklern, die einen KI-Bot über mehrere Messaging-Plattformen auf dem eigenen Server wollen und einen lokalen oder gehosteten Modellanbieter selbst hinzufügen.",
          "Die Vorbehalte: Laut Dokumentation ist die Telemetrie standardmäßig an, die Workflow-Funktion ist als Beta gekennzeichnet, und die Desktop-Seite beschreibt die App als Beta ohne Code-Signatur."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/langbot-app/LangBot) — README, Lizenzdatei, Releases und die GitHub-API.",
          "[LangBot Docker guide](https://langbot.app/docs/en/deploy/langbot/docker/) — Installation und Docker-Compose-Schritte.",
          "[LangBot model setup](https://langbot.app/docs/en/usage/models/readme/) — Anbieter und Modelle hinzufügen.",
          "[LangBot data privacy FAQ](https://langbot.app/docs/en/faq/data-privacy/) — was eine selbst gehostete Installation lokal speichert.",
          "[LangBot data collection policy](https://langbot.app/docs/en/insight/data-collection-policy/) — Telemetrie-Voreinstellung und Abschaltung.",
          "[LangBot Desktop](https://langbot.app/desktop) — Download-Details der Desktop-Beta.",
          "[LangBot privacy policy](https://langbot.app/privacy) — in der Erklärung genannter Anbieter und Verantwortlicher.",
          "[LangBot license](https://github.com/langbot-app/LangBot/blob/master/LICENSE) — Lizenztext.",
          "[Release v4.12.4](https://github.com/langbot-app/LangBot/releases/tag/v4.12.4) — Version.",
          "[FAQ zu Serveranforderungen](https://langbot.app/docs/en/faq/system-requirements/) — Serverbedarf je Szenario.",
          "[Troubleshooting](https://langbot.app/docs/en/insight/troubleshooting/) — häufige Fehler und Lösungen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Dify Review](/de/power-local-llm/dify-ai-workflow-builder-review) — ein LLM-App-Builder mit Workflow-Canvas.",
          "[Typebot Review](/de/power-local-llm/typebot-review) — ein visueller Chatbot- und Formular-Builder zum Selbsthosten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/langbot-review-hero-es.webp",
    title: "LangBot reseña: bots de IA para 9 apps, con Ollama",
    seoTitle: "LangBot reseña: bots de IA para 9 apps, con Ollama",
    intro: "LangBot es una plataforma de código abierto que conecta modelos de IA con apps de chat como Discord, Telegram, Slack, LINE, WeChat y DingTalk, y puedes ejecutarla en tu propio servidor. No incluye ningún modelo: añades tú los proveedores, y su README menciona Ollama y LM Studio para modelos locales. Esta reseña cubre la instalación, el hardware, los modelos locales, los datos y la telemetría.",
    metaDescription: "Reseña de LangBot: plataforma Apache-2.0 que lleva bots de IA a Discord, Telegram, Slack, WeChat y cinco apps de chat más, con Ollama en local.",
    twitterDescription: "Reseña de LangBot: un bot de IA autoalojado en nueve apps de chat con soporte oficial, con modelos locales mediante Ollama o LM Studio.",
    audience: "Desarrolladores que quieren un bot de IA en sus propias apps de chat y necesitan saber cómo se conecta a modelos locales y qué reporta.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "langbot review",
    targetKeywords: [
      "reseña langbot",
      "langbot autoalojado",
      "langbot ollama",
      "chatbot ia discord telegram",
      "plataforma de bots autoalojada"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LangBot lleva un mismo bot o agente de IA a nueve apps de chat con soporte oficial, como Discord, Telegram, Slack, LINE, WeChat y DingTalk, según su README.** Tiene licencia Apache 2.0, puedes alojarlo tú y el README menciona Ollama y LM Studio para modelos locales.",
    quickAnswerTop: {
      es: {
        question: "¿Puede LangBot usar un modelo local?",
        answer: "Sí, según su README: menciona Ollama y LM Studio para modelos locales, y su FAQ de privacidad sugiere combinar una instalación autoalojada con Ollama para una privacidad estricta. LangBot no incluye ningún modelo.",
        bullets: [
          "Se instala con un comando: un script curl en macOS y Linux, PowerShell en Windows, o bien Docker Compose.",
          "La telemetría viene activada por defecto y se puede desactivar en la configuración, según su política de recopilación de datos.",
          "La documentación marca la función de flujos de trabajo como Beta."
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
        label: "Obtener LangBot",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar LangBot",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-langbot"
      },
      {
        label: "Opciones de modelo y modelos locales",
        anchor: "local-ai-tools"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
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
            text: "LangBot es una plataforma que conecta un modelo o agente de IA con apps de mensajería para que un bot responda allí a los usuarios."
          },
          {
            type: "plain-terms",
            text: "La ejecutas en tu propio servidor, añades un proveedor de modelos y un bot para una plataforma de chat, y el bot responde en tus chats."
          }
        ],
        items: [
          "Los adaptadores oficiales cubren Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark y DingTalk; los de la comunidad incluyen KOOK, Matrix, Mattermost, Satori, la WhatsApp Business Cloud API y Zalo, según el README.",
          "El README menciona Ollama y LM Studio para modelos locales; LangBot Models es un servicio alojado oficial con cuota gratuita.",
          "LangBot actúa como cliente MCP y tiene un servidor /mcp integrado; los plugins se conectan con RAGFlow, Dify, FastGPT y WeKnora, según el README.",
          "Según su política de recopilación de datos, la telemetría viene activada por defecto y es desactivable; no se recopilan intencionadamente cuerpos de mensajes, prompts ni respuestas.",
          "La licencia es Apache 2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado LangBot en la práctica ni le ha conectado ningún modelo. Esta reseña se basa en el repositorio, la documentación y la web, leídos el 1 de enero de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener LangBot",
        content: [
          "**Instala LangBot con el script de una línea de la documentación, que prepara la herramienta de línea de comandos lbctl, o ejecútalo con Docker Compose; el panel escucha después en el puerto 5300.** En macOS y Linux se usa un script curl y en Windows PowerShell. Hay una app de escritorio como beta que su página describe como sin firmar."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[langbot.app](https://langbot.app/)"
          },
          {
            Elemento: "Guía de Docker",
            Enlace: "[Docker](https://langbot.app/docs/en/deploy/langbot/docker/)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[GitHub](https://github.com/langbot-app/LangBot)"
          },
          {
            Elemento: "Beta de escritorio",
            Enlace: "[Desktop](https://langbot.app/desktop)"
          },
          {
            Elemento: "Configuración de modelos",
            Enlace: "[langbot.app](https://langbot.app/docs/en/usage/models/readme/)"
          },
          {
            Elemento: "Política de recopilación de datos",
            Enlace: "[langbot.app](https://langbot.app/docs/en/insight/data-collection-policy/)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[langbot.app](https://langbot.app/privacy)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[LICENSE](https://github.com/langbot-app/LangBot/blob/master/LICENSE)"
          }
        ],
        note: "LangBot también ofrece un servicio alojado, LangBot Models, con cuota gratuita; esta reseña se centra en la vía autoalojada."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar LangBot",
        numberedItems: [
          "Ejecuta `curl -fsSL https://langbot.app/install.sh | bash` en macOS o Linux, o `irm https://langbot.app/install.ps1 | iex` en PowerShell de Windows. Con Docker, clona el repositorio y ejecuta `docker compose --profile default up -d` en su carpeta `docker`.",
          "Abre `http://localhost:5300`.",
          "Elige una IA: añade un proveedor de modelos como Ollama o LM Studio.",
          "Añade un bot para tu plataforma de chat.",
          "Envía un mensaje de prueba."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "**Solo modelos en la nube.** Según la FAQ, LangBot es ligero y funciona en un servidor básico o en un PC.",
          "**Bases de conocimiento, sandbox, muchos plugins.** Reserva más memoria, CPU y disco.",
          "**Modelos locales.** Ollama o LM Studio en el mismo equipo necesitan la RAM o la memoria de GPU que pida el modelo.",
          "**Beta de escritorio.** Windows 10 o posterior (x64) o macOS 11 o posterior, unos 2 GB de disco libre y unos 500 MB de memoria en uso."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "LangBot"
        ],
        rows: [
          {
            Atributo: "Versión",
            LangBot: "4.12.4"
          },
          {
            Atributo: "Última actualización",
            LangBot: "1 de enero de 2027"
          },
          {
            Atributo: "Licencia",
            LangBot: "Apache-2.0"
          },
          {
            Atributo: "Plataforma",
            LangBot: "Linux, macOS, Windows; Docker; panel web"
          },
          {
            Atributo: "Hardware",
            LangBot: "Ligero con modelos en la nube; en local, lo que pida el modelo"
          },
          {
            Atributo: "GPU",
            LangBot: "LangBot no la usa; un modelo local necesita la suya"
          },
          {
            Atributo: "Precio",
            LangBot: "Autoalojado gratis; el LangBot Models alojado tiene cuota gratuita"
          },
          {
            Atributo: "Empresa",
            LangBot: "Beijing Langbo Intelligent Technology Co., Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-langbot",
        title: "Qué hace LangBot",
        content: [
          "**LangBot conecta modelos y agentes de IA con las apps de chat que tus usuarios ya utilizan, de modo que un mismo bot puede responder en varias plataformas.** Su README lista adaptadores oficiales para Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark y DingTalk.",
          "Entre los adaptadores de la comunidad figuran KOOK, Matrix, Mattermost, Satori, la WhatsApp Business Cloud API y Zalo. LangBot también puede actuar como cliente MCP, ofrecer un servidor /mcp integrado y usar plugins que enlazan con RAGFlow, Dify, FastGPT y WeKnora.",
          "La documentación marca la función de flujos de trabajo como Beta y su página de escritorio describe la app como una beta sin firmar, así que partes del producto aún están en una fase temprana."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Configuración de modelos y modelos locales",
        content: [
          "**LangBot envía los mensajes al proveedor de modelos que añadas en su panel, y su README menciona Ollama y LM Studio para modelos locales.** La página de configuración de modelos de la documentación explica cómo añadir proveedores y modelos.",
          "LangBot Models es un servicio alojado oficial con cuota gratuita, así que usarlo envía las peticiones a un servicio alojado y no a tu propia máquina. Los plugins también pueden pasar una conversación a RAGFlow, Dify, FastGPT o WeKnora."
        ],
        columns: [
          "Opción",
          "Qué dice la documentación"
        ],
        rows: [
          {
            "Opción": "Proveedores de modelos",
            "Qué dice la documentación": "Se añaden en el panel"
          },
          {
            "Opción": "Modelos locales",
            "Qué dice la documentación": "Ollama y LM Studio, citados en el README; la FAQ cita además Rapid-MLX para Apple Silicon"
          },
          {
            "Opción": "LangBot Models",
            "Qué dice la documentación": "Servicio alojado oficial; cuota gratuita"
          },
          {
            "Opción": "Plataformas externas",
            "Qué dice la documentación": "Plugins para RAGFlow, Dify, FastGPT, WeKnora"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Comunidad.** Responder dudas de nuevos miembros en grupos de Discord, Telegram o QQ con tu documentación.",
          "**Equipo.** Buscar en documentos internos desde Slack, Lark, DingTalk o WeCom.",
          "**Tareas rutinarias.** Programar recordatorios, inscripciones o reenvío de alertas como workflows.",
          "**Clientes.** Contestar preguntas de producto desde una base de conocimiento en la atención al cliente de WeCom o una cuenta oficial de WeChat."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Usar localhost dentro de Docker.** Allí apunta al propio contenedor; para un servicio del mismo equipo usa `http://host.docker.internal` o la IP local ([solución de problemas](https://langbot.app/docs/en/insight/troubleshooting/)).",
          "**Arrancar Docker sin perfil.** Un `docker compose up` sin más deja fuera el sandbox, el alojamiento MCP stdio y la edición de Skills.",
          "**Tiempo agotado con modelos locales pequeños.** El agente integrado desiste tras 120 segundos sin salida, algo que la documentación relaciona con CPU, poca memoria de GPU o la primera carga.",
          "**Sin dirección pública.** La cuenta oficial de WeChat y la app interna de WeCom necesitan, si te autoalojas, una URL de webhook pública o un túnel.",
          "**Normas del WeChat personal.** La documentación pide respetar las restricciones de WeChat sobre automatización."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según su FAQ de privacidad, un LangBot autoalojado guarda configuración, historial de chat y bases de conocimiento en local, y la FAQ sugiere combinarlo con Ollama para una privacidad estricta.**"
        ],
        items: [
          "La política de recopilación de datos dice que la telemetría viene activada por defecto, que se desactiva con space.disable_telemetry: true en la configuración y que no se recopilan intencionadamente cuerpos de mensajes, prompts ni respuestas.",
          "La misma política dice que su enmascaramiento no es una redacción fiable: los mensajes de excepción y los nombres definidos por el usuario pueden contener información sensible.",
          "Lo que ve un proveedor de modelos o una plataforma de chat depende de los que conectes: revisa sus condiciones.",
          "La política de privacidad de langbot.app nombra a Beijing Langbo Intelligent Technology Co., Ltd. como proveedor y responsable del tratamiento, y dice que está redactada conforme a la Ley china de Protección de la Información Personal."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LangBot frente a alternativas",
        content: [
          "Estas herramientas coinciden en chatbots y flujos de trabajo, pero parten de puntos distintos."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "LangBot",
            "Elígela si": "Quieres una plataforma de bots autoalojada para apps de mensajería con opciones de modelos locales",
            Precio: "Autoalojado gratis; cuota gratuita alojada"
          },
          {
            Herramienta: "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Elígela si": "Quieres un creador de apps LLM con lienzo de flujos",
            Precio: "Gratis; planes de pago"
          },
          {
            Herramienta: "[n8n](/es/power-local-llm/n8n-review)",
            "Elígela si": "Quieres automatización de flujos general con nodos de IA",
            Precio: "Autoalojado gratis; planes de pago"
          },
          {
            Herramienta: "[Typebot](/es/power-local-llm/typebot-review)",
            "Elígela si": "Quieres un creador visual de chatbots y formularios",
            Precio: "Plan gratuito; planes de pago"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es LangBot de código abierto?",
            a: "Sí. El repositorio está bajo la licencia Apache 2.0, y el README lista adaptadores oficiales y de la comunidad para plataformas de chat."
          },
          {
            q: "¿Necesita LangBot una GPU?",
            a: "No. LangBot no ejecuta modelos por sí mismo; un modelo local con Ollama o LM Studio necesita su propio hardware."
          },
          {
            q: "¿Hay una app de escritorio?",
            a: "Sí, como beta. Según su página de escritorio no está firmada, con un instalador de unos 10 MB que descarga un entorno de ejecución de unos 300 MB."
          },
          {
            q: "¿Puedo desactivar la telemetría?",
            a: "Sí, según su política de recopilación de datos: define space.disable_telemetry: true en la configuración."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "LangBot encaja con desarrolladores que quieren un bot de IA en varias plataformas de mensajería desde su propio servidor y que no tienen problema en añadir ellos mismos un proveedor de modelos local o alojado.",
          "Las reservas: según su documentación la telemetría viene activada por defecto, los workflows están marcados como Beta y su página de escritorio describe la app como una beta aún sin firmar."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/langbot-app/LangBot) — README, archivo de licencia, versiones y la API de GitHub.",
          "[LangBot Docker guide](https://langbot.app/docs/en/deploy/langbot/docker/) — pasos de instalación y de Docker Compose.",
          "[LangBot model setup](https://langbot.app/docs/en/usage/models/readme/) — cómo añadir proveedores y modelos.",
          "[LangBot data privacy FAQ](https://langbot.app/docs/en/faq/data-privacy/) — qué guarda en local una instalación autoalojada.",
          "[LangBot data collection policy](https://langbot.app/docs/en/insight/data-collection-policy/) — valores por defecto de la telemetría y cómo desactivarla.",
          "[LangBot Desktop](https://langbot.app/desktop) — detalles de descarga de la beta de escritorio.",
          "[LangBot privacy policy](https://langbot.app/privacy) — proveedor y responsable del tratamiento nombrados en la política.",
          "[LangBot license](https://github.com/langbot-app/LangBot/blob/master/LICENSE) — texto de la licencia.",
          "[Release v4.12.4](https://github.com/langbot-app/LangBot/releases/tag/v4.12.4) — versión.",
          "[FAQ de requisitos del servidor](https://langbot.app/docs/en/faq/system-requirements/) — recursos de servidor según el caso.",
          "[Solución de problemas](https://langbot.app/docs/en/insight/troubleshooting/) — errores comunes y soluciones."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Dify](/es/power-local-llm/dify-ai-workflow-builder-review) — un creador de apps LLM con lienzo de flujos.",
          "[Reseña de Typebot](/es/power-local-llm/typebot-review) — un creador visual de chatbots y formularios que puedes autoalojar.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/langbot-review-hero-fr.webp",
    title: "LangBot avis : bots IA pour 9 messageries, avec Ollama",
    seoTitle: "LangBot avis : bots IA pour 9 messageries, avec Ollama",
    intro: "LangBot est une plateforme open source qui relie des modèles d’IA à des applis de chat comme Discord, Telegram, Slack, LINE, WeChat et DingTalk, et que vous pouvez exécuter sur votre propre serveur. Elle n’embarque aucun modèle : vous ajoutez vous-même les fournisseurs, et son README cite Ollama et LM Studio pour les modèles locaux. Cet avis couvre l’installation, le matériel, les modèles locaux, les données et la télémétrie.",
    metaDescription: "Avis LangBot : plateforme Apache-2.0 qui place des bots IA dans Discord, Telegram, Slack, WeChat et cinq autres messageries, avec Ollama en local.",
    twitterDescription: "Avis LangBot : un bot IA auto-hébergé dans neuf messageries officiellement prises en charge, avec des modèles locaux via Ollama ou LM Studio.",
    audience: "Développeurs qui veulent un bot IA dans leurs propres applis de chat et doivent savoir comment il se connecte aux modèles locaux et ce qu’il remonte.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "langbot review",
    targetKeywords: [
      "test langbot",
      "langbot auto-hébergé",
      "langbot ollama",
      "chatbot ia discord telegram",
      "plateforme de bots auto-hébergée"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LangBot fait tourner un bot ou agent IA dans neuf applis de chat officiellement prises en charge, dont Discord, Telegram, Slack, LINE, WeChat et DingTalk, selon son README.** La plateforme est sous licence Apache 2.0, s’auto-héberge, et le README cite Ollama et LM Studio pour les modèles locaux.",
    quickAnswerTop: {
      fr: {
        question: "LangBot peut-il utiliser un modèle local ?",
        answer: "Oui, selon son README : il cite Ollama et LM Studio pour les modèles locaux, et sa FAQ sur la confidentialité suggère d’associer une installation auto-hébergée à Ollama pour une confidentialité stricte. LangBot n’embarque aucun modèle.",
        bullets: [
          "Une seule commande l’installe : un script curl sous macOS et Linux, PowerShell sous Windows, ou Docker Compose à la place.",
          "La télémétrie est activée par défaut et peut être désactivée dans la configuration, selon sa politique de collecte de données.",
          "La documentation signale la fonction de workflows comme Beta."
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
        label: "Obtenir LangBot",
        anchor: "get-it"
      },
      {
        label: "Installer LangBot pas à pas",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Fonctions",
        anchor: "what-is-langbot"
      },
      {
        label: "Options de modèle et modèles locaux",
        anchor: "local-ai-tools"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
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
            text: "LangBot est une plateforme qui relie un modèle ou un agent d’IA à des applis de messagerie pour qu’un bot y réponde aux utilisateurs."
          },
          {
            type: "plain-terms",
            text: "Vous l’exécutez sur votre propre serveur, ajoutez un fournisseur de modèles et un bot pour une plateforme de chat, et le bot répond dans vos conversations."
          }
        ],
        items: [
          "Selon le README, les adaptateurs officiels couvrent Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark et DingTalk ; les adaptateurs communautaires incluent KOOK, Matrix, Mattermost, Satori, la WhatsApp Business Cloud API et Zalo.",
          "Le README cite Ollama et LM Studio pour les modèles locaux ; LangBot Models est un service hébergé officiel avec un quota gratuit.",
          "LangBot agit comme client MCP et dispose d’un serveur /mcp intégré ; des plugins se connectent à RAGFlow, Dify, FastGPT et WeKnora, selon le README.",
          "Selon sa politique de collecte de données, la télémétrie est activée par défaut et désactivable ; le contenu des messages, les prompts et les réponses ne sont pas collectés intentionnellement.",
          "La licence est Apache 2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé LangBot en pratique et n’y a connecté aucun modèle. Cet avis s’appuie sur le dépôt, la documentation et le site web, lus le 1er janvier 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir LangBot",
        content: [
          "**Installez LangBot avec le script d’une ligne de la documentation, qui met en place l’outil en ligne de commande lbctl, ou lancez-le avec Docker Compose ; le tableau de bord écoute ensuite sur le port 5300.** Sous macOS et Linux, on utilise un script curl, sous Windows PowerShell. Une appli de bureau existe en version bêta que sa page décrit comme non signée."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[langbot.app](https://langbot.app/)"
          },
          {
            "Élément": "Guide Docker",
            Lien: "[Docker](https://langbot.app/docs/en/deploy/langbot/docker/)"
          },
          {
            "Élément": "Code source",
            Lien: "[GitHub](https://github.com/langbot-app/LangBot)"
          },
          {
            "Élément": "Bêta de bureau",
            Lien: "[Desktop](https://langbot.app/desktop)"
          },
          {
            "Élément": "Configuration des modèles",
            Lien: "[langbot.app](https://langbot.app/docs/en/usage/models/readme/)"
          },
          {
            "Élément": "Politique de collecte de données",
            Lien: "[langbot.app](https://langbot.app/docs/en/insight/data-collection-policy/)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[langbot.app](https://langbot.app/privacy)"
          },
          {
            "Élément": "Licence",
            Lien: "[LICENSE](https://github.com/langbot-app/LangBot/blob/master/LICENSE)"
          }
        ],
        note: "LangBot propose aussi un service hébergé, LangBot Models, avec un quota gratuit ; cet avis se concentre sur la voie auto-hébergée."
      },
      setup: {
        id: "setup",
        title: "Installer LangBot pas à pas",
        numberedItems: [
          "Lancez `curl -fsSL https://langbot.app/install.sh | bash` sous macOS ou Linux, ou `irm https://langbot.app/install.ps1 | iex` dans PowerShell sous Windows. Avec Docker, clonez le dépôt et lancez `docker compose --profile default up -d` dans son dossier `docker`.",
          "Ouvrez `http://localhost:5300`.",
          "Choisissez une IA : ajoutez un fournisseur de modèles comme Ollama ou LM Studio.",
          "Ajoutez un bot pour votre plateforme de chat.",
          "Envoyez un message d’essai."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        items: [
          "**Modèles cloud seuls.** Selon la FAQ, LangBot est léger et tourne sur un serveur d’entrée de gamme ou un PC.",
          "**Bases de connaissances, bac à sable, nombreux plugins.** Prévoyez plus de mémoire, de CPU et de disque.",
          "**Modèles locaux.** Ollama ou LM Studio sur la même machine demandent la RAM ou la mémoire GPU du modèle.",
          "**Bêta Desktop.** Windows 10 ou plus (x64) ou macOS 11 ou plus, environ 2 Go d’espace libre et environ 500 Mo de mémoire en fonctionnement."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "LangBot"
        ],
        rows: [
          {
            "Critère": "Version",
            LangBot: "4.12.4"
          },
          {
            "Critère": "Dernière mise à jour",
            LangBot: "1er janvier 2027"
          },
          {
            "Critère": "Licence",
            LangBot: "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            LangBot: "Linux, macOS, Windows ; Docker ; tableau de bord web"
          },
          {
            "Critère": "Matériel",
            LangBot: "Léger avec des modèles cloud ; en local, selon les besoins du modèle"
          },
          {
            "Critère": "GPU",
            LangBot: "Non utilisé par LangBot ; un modèle local a besoin du sien"
          },
          {
            "Critère": "Prix",
            LangBot: "Auto-hébergé gratuit ; LangBot Models hébergé avec quota gratuit"
          },
          {
            "Critère": "Société",
            LangBot: "Beijing Langbo Intelligent Technology Co., Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-langbot",
        title: "Ce que fait LangBot",
        content: [
          "**LangBot relie des modèles et des agents d’IA aux applis de chat que vos utilisateurs emploient déjà, de sorte qu’un même bot peut répondre sur plusieurs plateformes.** Son README liste des adaptateurs officiels pour Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark et DingTalk.",
          "Parmi les adaptateurs communautaires figurent KOOK, Matrix, Mattermost, Satori, la WhatsApp Business Cloud API et Zalo. LangBot peut aussi agir comme client MCP, exposer un serveur /mcp intégré et utiliser des plugins qui renvoient vers RAGFlow, Dify, FastGPT et WeKnora.",
          "La documentation signale la fonction de workflows comme Beta et sa page Desktop décrit l’appli de bureau comme une bêta non signée : certaines parties du produit en sont donc encore à un stade précoce."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Configuration des modèles et modèles locaux",
        content: [
          "**LangBot envoie les messages au fournisseur de modèles que vous ajoutez dans son tableau de bord, et son README cite Ollama et LM Studio pour les modèles locaux.** La page de configuration des modèles de la documentation explique comment ajouter fournisseurs et modèles.",
          "LangBot Models est un service hébergé officiel avec un quota gratuit : l’utiliser envoie donc les requêtes à un service hébergé plutôt qu’à votre propre machine. Des plugins peuvent aussi confier une conversation à RAGFlow, Dify, FastGPT ou WeKnora."
        ],
        columns: [
          "Option",
          "Ce que dit la documentation"
        ],
        rows: [
          {
            Option: "Fournisseurs de modèles",
            "Ce que dit la documentation": "Ajoutés dans le tableau de bord"
          },
          {
            Option: "Modèles locaux",
            "Ce que dit la documentation": "Ollama et LM Studio cités dans le README ; la FAQ cite aussi Rapid-MLX pour Apple Silicon"
          },
          {
            Option: "LangBot Models",
            "Ce que dit la documentation": "Service hébergé officiel ; quota gratuit"
          },
          {
            Option: "Plateformes externes",
            "Ce que dit la documentation": "Plugins pour RAGFlow, Dify, FastGPT, WeKnora"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Communauté.** Répondre aux questions des nouveaux membres de groupes Discord, Telegram ou QQ à partir de vos documents.",
          "**Équipe.** Chercher dans la documentation interne depuis Slack, Lark, DingTalk ou WeCom.",
          "**Tâches courantes.** Planifier rappels, inscriptions ou relais d’alertes sous forme de workflows.",
          "**Clients.** Répondre aux questions produit depuis une base de connaissances dans le service client WeCom ou un compte officiel WeChat."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Utiliser localhost dans Docker.** Il y désigne le conteneur lui-même ; pour un service sur la même machine, utilisez `http://host.docker.internal` ou l’IP locale ([dépannage](https://langbot.app/docs/en/insight/troubleshooting/)).",
          "**Démarrer Docker sans profil.** Un simple `docker compose up` omet le bac à sable, l’hébergement MCP stdio et l’édition des Skills.",
          "**Délai dépassé avec de petits modèles locaux.** L’agent intégré abandonne après 120 secondes sans sortie, ce que la doc relie au CPU, à une mémoire GPU juste ou au premier chargement.",
          "**Pas d’adresse publique.** Le compte officiel WeChat et l’appli interne WeCom exigent, en auto-hébergement, une URL de webhook publique ou un tunnel.",
          "**Règles du WeChat personnel.** La doc demande de respecter les restrictions de WeChat sur l’automatisation."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon sa FAQ sur la confidentialité, un LangBot auto-hébergé stocke la configuration, l’historique des conversations et les bases de connaissances en local, et la FAQ suggère de l’associer à Ollama pour une confidentialité stricte.**"
        ],
        items: [
          "La politique de collecte de données indique que la télémétrie est activée par défaut, se désactive avec space.disable_telemetry: true dans la configuration, et que le contenu des messages, les prompts et les réponses ne sont pas collectés intentionnellement.",
          "La même politique précise que son masquage n’est pas une rédaction fiable : les messages d’exception et les noms définis par l’utilisateur peuvent contenir des informations sensibles.",
          "Ce que voit un fournisseur de modèles ou une plateforme de chat dépend de ceux que vous connectez : vérifiez leurs conditions.",
          "La politique de confidentialité de langbot.app désigne Beijing Langbo Intelligent Technology Co., Ltd. comme fournisseur et responsable du traitement, et indique qu’elle est établie selon la loi chinoise sur la protection des informations personnelles."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LangBot face aux alternatives",
        content: [
          "Ces outils se recoupent sur les chatbots et les workflows, mais partent de points différents."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "LangBot",
            "À choisir si": "Vous voulez une plateforme de bots auto-hébergée pour applis de messagerie avec options de modèles locaux",
            Prix: "Auto-hébergé gratuit ; quota gratuit hébergé"
          },
          {
            Outil: "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "À choisir si": "Vous voulez un créateur d’apps LLM avec canevas de workflow",
            Prix: "Gratuit ; offres payantes"
          },
          {
            Outil: "[n8n](/fr/power-local-llm/n8n-review)",
            "À choisir si": "Vous voulez de l’automatisation de workflows générale avec nœuds d’IA",
            Prix: "Auto-hébergé gratuit ; offres payantes"
          },
          {
            Outil: "[Typebot](/fr/power-local-llm/typebot-review)",
            "À choisir si": "Vous voulez un créateur visuel de chatbots et de formulaires",
            Prix: "Offre gratuite ; offres payantes"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "LangBot est-il open source ?",
            a: "Oui. Le dépôt est sous licence Apache 2.0, et le README liste des adaptateurs officiels et communautaires pour des plateformes de chat."
          },
          {
            q: "LangBot a-t-il besoin d’un GPU ?",
            a: "Non. LangBot n’exécute pas de modèles lui-même ; un modèle local via Ollama ou LM Studio a besoin de son propre matériel."
          },
          {
            q: "Existe-t-il une appli de bureau ?",
            a: "Oui, en bêta. Selon sa page Desktop, elle n’est pas signée, avec un installateur d’environ 10 Mo qui télécharge un environnement d’exécution d’environ 300 Mo."
          },
          {
            q: "Puis-je désactiver la télémétrie ?",
            a: "Oui, selon sa politique de collecte de données : définissez space.disable_telemetry: true dans la configuration."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "LangBot convient aux développeurs qui veulent un bot IA sur plusieurs plateformes de messagerie depuis leur propre serveur et qui ajoutent eux-mêmes un fournisseur de modèles local ou hébergé.",
          "Les réserves : selon sa documentation, la télémétrie est activée par défaut, les workflows sont signalés Beta, et la page Desktop décrit l’appli comme une bêta pas encore signée."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/langbot-app/LangBot) — README, fichier de licence, versions et API GitHub.",
          "[LangBot Docker guide](https://langbot.app/docs/en/deploy/langbot/docker/) — installation et étapes Docker Compose.",
          "[LangBot model setup](https://langbot.app/docs/en/usage/models/readme/) — ajout de fournisseurs et de modèles.",
          "[LangBot data privacy FAQ](https://langbot.app/docs/en/faq/data-privacy/) — ce qu’une installation auto-hébergée stocke en local.",
          "[LangBot data collection policy](https://langbot.app/docs/en/insight/data-collection-policy/) — valeurs par défaut de la télémétrie et désactivation.",
          "[LangBot Desktop](https://langbot.app/desktop) — détails de téléchargement de la bêta de bureau.",
          "[LangBot privacy policy](https://langbot.app/privacy) — fournisseur et responsable du traitement cités dans la politique.",
          "[LangBot license](https://github.com/langbot-app/LangBot/blob/master/LICENSE) — texte de la licence.",
          "[Release v4.12.4](https://github.com/langbot-app/LangBot/releases/tag/v4.12.4) — version.",
          "[FAQ sur la configuration serveur](https://langbot.app/docs/en/faq/system-requirements/) — ressources serveur par scénario.",
          "[Dépannage](https://langbot.app/docs/en/insight/troubleshooting/) — erreurs courantes et solutions."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) — un créateur d’apps LLM avec canevas de workflow.",
          "[Avis Typebot](/fr/power-local-llm/typebot-review) — un créateur visuel de chatbots et de formulaires à auto-héberger.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/langbot-review-hero-ja.webp",
    title: "LangBotレビュー：9つのチャットに対応するAIボット",
    seoTitle: "LangBotレビュー：9つのチャットに対応するAIボット",
    intro: "LangBotは、Discord、Telegram、Slack、LINE、WeChat、DingTalkなどのチャットアプリにAIモデルをつなぐオープンソース基盤で、自分のサーバーで動かせます。モデルは同梱せず、提供元は自分で追加します。READMEにはローカルモデル用としてOllamaとLM Studioが挙がっています。このレビューではインストール、必要なハードウェア、ローカルモデル、データとテレメトリを扱います。",
    metaDescription: "LangBotはApache-2.0の基盤で、Discord、Telegram、Slack、WeChatなど9つのチャットアプリにAIボットを置けます。Ollamaでローカルモデルも利用できます。",
    twitterDescription: "LangBotレビュー：公式対応の9つのチャットアプリで動くセルフホストAIボット。OllamaやLM Studioのローカルモデルも利用できます。",
    audience: "自分のチャットアプリにAIボットを置きたく、ローカルモデルとの接続方法と送信内容を知りたい開発者。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "langbot review",
    targetKeywords: [
      "langbot レビュー",
      "langbot セルフホスト",
      "langbot ollama",
      "ai チャットボット discord telegram",
      "セルフホスト ボット 基盤"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LangBotは、READMEによればDiscord、Telegram、Slack、LINE、WeChat、DingTalkなど公式対応の9つのチャットアプリで1つのAIボットやエージェントを動かせます。** Apache 2.0ライセンスでセルフホストでき、ローカルモデル用としてOllamaとLM Studioが挙がっています。",
    quickAnswerTop: {
      ja: {
        question: "LangBotはローカルモデルを使えますか？",
        answer: "READMEによれば使えます。ローカルモデル用にOllamaとLM Studioが挙がっており、データプライバシーのFAQは、厳格なプライバシーが必要ならセルフホスト環境をOllamaと組み合わせるよう勧めています。モデルは同梱されていません。",
        bullets: [
          "インストールは1つのコマンドで、macOSとLinuxはcurlスクリプト、WindowsはPowerShell、代わりにDocker Composeも使えます。",
          "データ収集ポリシーによると、テレメトリは既定でオンで、設定でオフにできます。",
          "ドキュメントでは、ワークフロー機能にBetaと表示されています。"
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
        label: "LangBotの入手方法",
        anchor: "get-it"
      },
      {
        label: "LangBotの導入手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-langbot"
      },
      {
        label: "モデルの選択肢とローカルモデル",
        anchor: "local-ai-tools"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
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
            text: "LangBotは、AIモデルやエージェントをメッセージングアプリにつなぎ、ボットがそこでユーザーに応答できるようにする基盤です。"
          },
          {
            type: "plain-terms",
            text: "自分のサーバーで動かし、モデルの提供元とチャットプラットフォーム用のボットを追加すると、ボットがチャットで返信します。"
          }
        ],
        items: [
          "READMEによると、公式アダプターはDiscord、Telegram、Slack、LINE、QQ、WeChat、WeCom、Lark、DingTalkに対応し、コミュニティ製にはKOOK、Matrix、Mattermost、Satori、WhatsApp Business Cloud API、Zaloなどがあります。",
          "READMEはローカルモデル用にOllamaとLM Studioを挙げており、LangBot Modelsは無料枠付きの公式ホスト型サービスです。",
          "READMEによると、LangBotはMCPクライアントとして動作し、組み込みの/mcpサーバーを備え、プラグインでRAGFlow、Dify、FastGPT、WeKnoraに接続できます。",
          "データ収集ポリシーによると、テレメトリは既定でオンですがオフにでき、メッセージ本文、プロンプト、応答は意図的には収集されません。",
          "ライセンスはApache 2.0です。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはLangBotを実機で試しておらず、モデルも接続していません。本レビューは2027年1月1日に読んだリポジトリ、ドキュメント、公式サイトに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "LangBotの入手方法",
        content: [
          "**ドキュメントのワンライナーでLangBotをインストールすると、コマンドラインツールlbctlがセットアップされます。Docker Composeで動かすこともでき、その後ダッシュボードはポート5300で待ち受けます。** macOSとLinuxはcurlスクリプト、WindowsはPowerShellを使います。デスクトップアプリはベータ版として提供され、そのページでは署名なしと説明されています。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[langbot.app](https://langbot.app/ja/)"
          },
          {
            "項目": "Dockerの手順",
            "リンク": "[Docker](https://langbot.app/docs/ja/deploy/langbot/docker/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHub](https://github.com/langbot-app/LangBot)"
          },
          {
            "項目": "デスクトップ版ベータ",
            "リンク": "[Desktop](https://langbot.app/ja/desktop)"
          },
          {
            "項目": "モデルの設定",
            "リンク": "[langbot.app](https://langbot.app/docs/ja/usage/models/readme/)"
          },
          {
            "項目": "データ収集ポリシー",
            "リンク": "[langbot.app](https://langbot.app/docs/ja/insight/data-collection-policy/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[langbot.app](https://langbot.app/privacy)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[LICENSE](https://github.com/langbot-app/LangBot/blob/master/LICENSE)"
          }
        ],
        note: "LangBotには無料枠付きのホスト型サービスLangBot Modelsもあります。このレビューはセルフホストでの利用を中心に扱います。"
      },
      setup: {
        id: "setup",
        title: "LangBotの導入手順",
        numberedItems: [
          "macOSかLinuxでは`curl -fsSL https://langbot.app/install.sh | bash`、WindowsのPowerShellでは`irm https://langbot.app/install.ps1 | iex`を実行します。Dockerならリポジトリを取得し、`docker`フォルダーで`docker compose --profile default up -d`を実行します。",
          "`http://localhost:5300`を開きます。",
          "使うAIを選び、OllamaやLM Studioなどのモデル提供元を追加します。",
          "利用するチャットプラットフォーム用のボットを追加します。",
          "テストメッセージを送ります。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "必要なハードウェア",
        items: [
          "**クラウドモデルのみ。** FAQによるとLangBot自体は軽量で、入門クラスのサーバーやPCで動きます。",
          "**ナレッジベース、サンドボックス、多数のプラグイン。** メモリ、CPU、ディスクを多めに確保します。",
          "**ローカルモデル。** 同じマシンでOllamaやLM Studioを使う場合は、モデルが必要とするRAMやGPUメモリが要ります。",
          "**デスクトップ版ベータ。** Windows 10以降（x64）かmacOS 11以降、空き容量約2GB、動作中のメモリ約500MBです。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "LangBot"
        ],
        rows: [
          {
            "項目": "バージョン",
            LangBot: "4.12.4"
          },
          {
            "項目": "最終更新",
            LangBot: "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            LangBot: "Apache-2.0"
          },
          {
            "項目": "対応環境",
            LangBot: "Linux・macOS・Windows、Docker、Webダッシュボード"
          },
          {
            "項目": "必要環境",
            LangBot: "クラウドモデルなら軽量。ローカルはモデル次第"
          },
          {
            "項目": "GPU",
            LangBot: "LangBotは使用せず、ローカルモデルには別途必要"
          },
          {
            "項目": "料金",
            LangBot: "セルフホストは無料、ホスト型LangBot Modelsには無料枠あり"
          },
          {
            "項目": "運営会社",
            LangBot: "Beijing Langbo Intelligent Technology Co., Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-langbot",
        title: "LangBotでできること",
        content: [
          "**LangBotは、AIモデルやエージェントをユーザーがすでに使っているチャットアプリにつなぐので、1つのボットが複数のプラットフォームで応答できます。** READMEには、Discord、Telegram、Slack、LINE、QQ、WeChat、WeCom、Lark、DingTalk向けの公式アダプターが挙がっています。",
          "コミュニティ製アダプターには、KOOK、Matrix、Mattermost、Satori、WhatsApp Business Cloud API、Zaloなどがあります。LangBotはMCPクライアントとしても動作し、組み込みの/mcpサーバーを備え、RAGFlow、Dify、FastGPT、WeKnoraにつなぐプラグインも使えます。",
          "ドキュメントではワークフロー機能にBetaと表示され、デスクトップ版のページではアプリが署名なしのベータ版と説明されているため、製品の一部はまだ初期段階です。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "モデルの設定とローカルモデル",
        content: [
          "**LangBotはダッシュボードで追加したモデル提供元にメッセージを送り、READMEにはローカルモデル用としてOllamaとLM Studioが挙がっています。** ドキュメントのモデル設定のページでは、提供元とモデルの追加方法を説明しています。",
          "LangBot Modelsは無料枠付きの公式ホスト型サービスなので、使うとリクエストは自分のマシンではなくホスト型サービスに送られます。プラグインを使って、会話をRAGFlow、Dify、FastGPT、WeKnoraに引き渡すこともできます。"
        ],
        columns: [
          "項目",
          "ドキュメントの記載"
        ],
        rows: [
          {
            "項目": "モデル提供元",
            "ドキュメントの記載": "ダッシュボードで追加"
          },
          {
            "項目": "ローカルモデル",
            "ドキュメントの記載": "READMEにOllamaとLM Studio。FAQはApple Silicon向けにRapid-MLXも挙げています"
          },
          {
            "項目": "LangBot Models",
            "ドキュメントの記載": "公式ホスト型サービス、無料枠あり"
          },
          {
            "項目": "外部プラットフォーム",
            "ドキュメントの記載": "RAGFlow、Dify、FastGPT、WeKnora用プラグイン"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**コミュニティ。** Discord、Telegram、QQのグループで新メンバーの質問に資料から答える。",
          "**チーム。** Slack、Lark、DingTalk、WeComから社内資料を検索する。",
          "**定型作業。** リマインダー、申し込み受付、アラート転送をワークフローで実行する。",
          "**顧客対応。** WeComのカスタマーサービスやWeChat公式アカウントで、ナレッジベースから製品の質問に答える。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**Docker内でlocalhostを使う。** コンテナ自身を指すため、同じマシンのサービスには`http://host.docker.internal`かLANのIPを使います（[トラブルシューティング](https://langbot.app/docs/en/insight/troubleshooting/)）。",
          "**プロファイルなしでDockerを起動する。** `docker compose up`だけではサンドボックス、stdio MCP、Skillの編集が使えません。",
          "**小型ローカルモデルのタイムアウト。** 内蔵エージェントは120秒出力がないと中断します。ドキュメントはCPU実行、GPUメモリ不足、初回読み込みを挙げています。",
          "**公開アドレスがない。** セルフホストでWeChat公式アカウントやWeCom社内アプリを使うには、公開Webhook URLかトンネルが必要です。",
          "**個人版WeChatの規約。** ドキュメントは自動操作に関するWeChatの制限に注意するよう求めています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**データプライバシーのFAQによると、セルフホストのLangBotは設定、チャット履歴、ナレッジベースをローカルに保存し、厳格なプライバシーが必要ならOllamaとの組み合わせが勧められています。**"
        ],
        items: [
          "データ収集ポリシーによると、テレメトリは既定でオンで、設定のspace.disable_telemetry: trueでオフにでき、メッセージ本文、プロンプト、応答は意図的には収集されません。",
          "同じポリシーは、マスキングは確実な伏せ字処理ではなく、例外メッセージやユーザー定義の名前に機微な情報が含まれることがあると述べています。",
          "モデル提供元やチャットプラットフォームに何が見えるかは接続先によるため、各社の規約を確認してください。",
          "langbot.appのプライバシーポリシーは、Beijing Langbo Intelligent Technology Co., Ltd.を提供者およびデータ管理者として挙げ、中国の個人情報保護法に基づいて作成されたと述べています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LangBotと代替候補",
        content: [
          "いずれもチャットボットとワークフローで重なりますが、出発点が異なります。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
          {
            "ツール": "LangBot",
            "向いている場合": "ローカルモデルの選択肢があり、メッセージングアプリ向けのセルフホストのボット基盤がほしい場合",
            "料金": "セルフホストは無料、ホスト型は無料枠あり"
          },
          {
            "ツール": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "向いている場合": "ワークフローキャンバス付きのLLMアプリビルダーがほしい場合",
            "料金": "無料、有料プランあり"
          },
          {
            "ツール": "[n8n](/ja/power-local-llm/n8n-review)",
            "向いている場合": "AIノード付きの汎用ワークフロー自動化がほしい場合",
            "料金": "セルフホストは無料、有料プランあり"
          },
          {
            "ツール": "[Typebot](/ja/power-local-llm/typebot-review)",
            "向いている場合": "ビジュアルなチャットボット・フォームビルダーがほしい場合",
            "料金": "無料プランあり、有料プランあり"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "LangBotはオープンソースですか？",
            a: "はい。リポジトリはApache 2.0ライセンスで、READMEにはチャットプラットフォーム向けの公式およびコミュニティ製アダプターが挙がっています。"
          },
          {
            q: "LangBotにGPUは必要ですか？",
            a: "いいえ。LangBot自体はモデルを実行しません。OllamaやLM Studioで動かすローカルモデルには専用のハードウェアが必要です。"
          },
          {
            q: "デスクトップアプリはありますか？",
            a: "はい、ベータ版です。デスクトップのページによると署名はなく、約10 MBのインストーラーが約300 MBのランタイムをダウンロードします。"
          },
          {
            q: "テレメトリをオフにできますか？",
            a: "はい。データ収集ポリシーによると、設定でspace.disable_telemetry: trueを指定します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "LangBotは、自分のサーバーから複数のメッセージングプラットフォームにAIボットを置きたく、ローカルまたはホスト型のモデル提供元を自分で追加できる開発者に向いています。",
          "留意点は、ドキュメントによるとテレメトリが既定でオンであること、ワークフロー機能がBeta表示であること、デスクトップ版のページでアプリがまだコード署名のないベータ版と説明されていることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/langbot-app/LangBot) — README、ライセンスファイル、リリース、GitHub API。",
          "[LangBot Docker guide](https://langbot.app/docs/ja/deploy/langbot/docker/) — インストールとDocker Composeの手順。",
          "[LangBot model setup](https://langbot.app/docs/ja/usage/models/readme/) — 提供元とモデルの追加。",
          "[LangBot data privacy FAQ](https://langbot.app/docs/ja/faq/data-privacy/) — セルフホスト環境がローカルに保存するもの。",
          "[LangBot data collection policy](https://langbot.app/docs/ja/insight/data-collection-policy/) — テレメトリの既定値とオフにする方法。",
          "[LangBot Desktop](https://langbot.app/ja/desktop) — デスクトップ版ベータのダウンロード詳細。",
          "[LangBot privacy policy](https://langbot.app/privacy) — ポリシーに記載された提供者とデータ管理者。",
          "[LangBot license](https://github.com/langbot-app/LangBot/blob/master/LICENSE) — ライセンス本文。",
          "[Release v4.12.4](https://github.com/langbot-app/LangBot/releases/tag/v4.12.4) — バージョン。",
          "[サーバー要件のFAQ](https://langbot.app/docs/en/faq/system-requirements/) — 用途別のサーバー要件。",
          "[トラブルシューティング](https://langbot.app/docs/en/insight/troubleshooting/) — よくあるエラーと対処法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Difyレビュー](/ja/power-local-llm/dify-ai-workflow-builder-review) — ワークフローキャンバス付きのLLMアプリビルダー。",
          "[Typebotレビュー](/ja/power-local-llm/typebot-review) — セルフホストできるビジュアルなチャットボット・フォームビルダー。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/langbot-review-hero-zh.webp",
    title: "LangBot 评测：接入 9 大聊天应用的自托管机器人",
    seoTitle: "LangBot 评测：接入 9 大聊天应用的自托管机器人",
    intro: "LangBot 是开源平台，把 AI 模型接入 Discord、Telegram、Slack、LINE、微信和钉钉等聊天应用，可以在自己的服务器上运行。它不自带模型，模型提供商需要自己添加，README 中提到用 Ollama 和 LM Studio 运行本地模型。本评测介绍安装、硬件要求、本地模型、数据与遥测。",
    metaDescription: "LangBot 是 Apache-2.0 许可的平台，可把 AI 机器人接入 Discord、Telegram、Slack、微信等 9 个聊天应用，并可通过 Ollama 使用本地模型。本评测介绍安装与配置。",
    twitterDescription: "LangBot 评测：一个自托管 AI 机器人接入 9 个官方支持的聊天应用，可通过 Ollama 或 LM Studio 使用本地模型。",
    audience: "想在自己的聊天应用中部署 AI 机器人，并想了解它如何接入本地模型、会上报什么的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "langbot review",
    targetKeywords: [
      "langbot 评测",
      "langbot 自托管",
      "langbot ollama",
      "ai 聊天机器人 discord telegram",
      "自托管 机器人 平台"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据 README，LangBot 可让一个 AI 机器人或智能体运行在 Discord、Telegram、Slack、LINE、微信、钉钉等 9 个官方支持的聊天应用上。** 它采用 Apache 2.0 许可，可自行托管，README 提到用 Ollama 和 LM Studio 运行本地模型。",
    quickAnswerTop: {
      zh: {
        question: "LangBot 能用本地模型吗？",
        answer: "据其 README 可以：其中提到用 Ollama 和 LM Studio 运行本地模型，数据隐私 FAQ 也建议自托管时搭配 Ollama 以获得严格的隐私。LangBot 不自带模型。",
        bullets: [
          "一条命令即可安装：macOS 和 Linux 用 curl 脚本，Windows 用 PowerShell，也可改用 Docker Compose。",
          "据其数据收集政策，遥测默认开启，可在配置中关闭。",
          "文档把工作流功能标为 Beta。"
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
        label: "获取 LangBot",
        anchor: "get-it"
      },
      {
        label: "如何安装 LangBot",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-langbot"
      },
      {
        label: "模型选项与本地模型",
        anchor: "local-ai-tools"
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
        label: "隐私与限制",
        anchor: "privacy"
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
            text: "LangBot 是一个平台，把 AI 模型或智能体接入即时通讯应用，让机器人在那里回复用户。"
          },
          {
            type: "plain-terms",
            text: "你在自己的服务器上运行它，添加模型提供商和某个聊天平台的机器人，机器人就会在你的聊天中回复。"
          }
        ],
        items: [
          "据 README，官方适配器覆盖 Discord、Telegram、Slack、LINE、QQ、微信、企业微信、飞书和钉钉；社区适配器包括 KOOK、Matrix、Mattermost、Satori、WhatsApp Business Cloud API 和 Zalo。",
          "README 提到用 Ollama 和 LM Studio 运行本地模型；LangBot Models 是带免费额度的官方托管服务。",
          "据 README，LangBot 可作为 MCP 客户端，并内置 /mcp 服务器；插件可连接 RAGFlow、Dify、FastGPT 和 WeKnora。",
          "据其数据收集政策，遥测默认开启，可以关闭；不会有意收集消息正文、提示词和回复。",
          "许可证是 Apache 2.0。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 LangBot 做实际测试，也没有给它接入模型。本评测依据 2027年1月1日读取的代码仓库、文档和官网。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 LangBot",
        content: [
          "**用文档中的一行命令安装 LangBot，会同时配置命令行工具 lbctl，也可以用 Docker Compose 运行；之后控制台监听 5300 端口。** macOS 和 Linux 使用 curl 脚本，Windows 使用 PowerShell。桌面应用以测试版提供，其页面称该版本未签名。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[langbot.app](https://langbot.app/zh/)"
          },
          {
            "项目": "Docker 指南",
            "链接": "[Docker](https://langbot.app/docs/zh/deploy/langbot/docker/)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub](https://github.com/langbot-app/LangBot)"
          },
          {
            "项目": "桌面版测试版",
            "链接": "[Desktop](https://langbot.app/zh/desktop)"
          },
          {
            "项目": "模型配置",
            "链接": "[langbot.app](https://langbot.app/docs/zh/usage/models/readme/)"
          },
          {
            "项目": "数据收集政策",
            "链接": "[langbot.app](https://langbot.app/docs/zh/insight/data-collection-policy/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[langbot.app](https://langbot.app/privacy)"
          },
          {
            "项目": "许可证",
            "链接": "[LICENSE](https://github.com/langbot-app/LangBot/blob/master/LICENSE)"
          }
        ],
        note: "LangBot 也提供带免费额度的托管服务 LangBot Models；本评测侧重自托管方式。"
      },
      setup: {
        id: "setup",
        title: "如何安装 LangBot",
        numberedItems: [
          "macOS 或 Linux 运行 `curl -fsSL https://langbot.app/install.sh | bash`，Windows 在 PowerShell 中运行 `irm https://langbot.app/install.ps1 | iex`。用 Docker 时，克隆仓库后在 `docker` 目录执行 `docker compose --profile default up -d`。",
          "打开 `http://localhost:5300`。",
          "选择 AI：添加 Ollama 或 LM Studio 等模型提供商。",
          "为你的聊天平台添加机器人。",
          "发送一条测试消息。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        items: [
          "**只用云端模型。** 据 FAQ，LangBot 本身很轻量，入门级服务器或个人电脑即可运行。",
          "**知识库、沙箱、大量插件。** 需预留更多内存、CPU 和磁盘。",
          "**本地模型。** 在同一台机器上运行 Ollama 或 LM Studio 时，需要模型所需的内存或显存。",
          "**桌面测试版。** Windows 10 及以上（x64）或 macOS 11 及以上，约 2 GB 可用磁盘空间，运行时约占 500 MB 内存。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "LangBot"
        ],
        rows: [
          {
            "项目": "版本",
            LangBot: "4.12.4"
          },
          {
            "项目": "最后更新",
            LangBot: "2027年1月1日"
          },
          {
            "项目": "许可证",
            LangBot: "Apache-2.0"
          },
          {
            "项目": "平台",
            LangBot: "Linux、macOS、Windows；Docker；网页控制台"
          },
          {
            "项目": "硬件",
            LangBot: "用云端模型时很轻量；本地模型按模型需求"
          },
          {
            "项目": "GPU",
            LangBot: "LangBot 不使用；本地模型需自备"
          },
          {
            "项目": "价格",
            LangBot: "自托管免费；托管的 LangBot Models 有免费额度"
          },
          {
            "项目": "公司",
            LangBot: "Beijing Langbo Intelligent Technology Co., Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-langbot",
        title: "LangBot 能做什么",
        content: [
          "**LangBot 把 AI 模型和智能体接入用户已经在用的聊天应用，因此同一个机器人可以在多个平台上回复。** README 列出面向 Discord、Telegram、Slack、LINE、QQ、微信、企业微信、飞书和钉钉的官方适配器。",
          "列出的社区适配器包括 KOOK、Matrix、Mattermost、Satori、WhatsApp Business Cloud API 和 Zalo。LangBot 还可作为 MCP 客户端、提供内置的 /mcp 服务器，并使用连接 RAGFlow、Dify、FastGPT 和 WeKnora 的插件。",
          "文档把工作流功能标为 Beta，桌面版页面称桌面应用是未签名的测试版，所以产品的部分功能仍处于早期阶段。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "模型配置与本地模型",
        content: [
          "**LangBot 把消息发送给你在控制台中添加的模型提供商，README 提到用 Ollama 和 LM Studio 运行本地模型。** 文档中的模型配置页面介绍了如何添加提供商和模型。",
          "LangBot Models 是带免费额度的官方托管服务，因此使用它会把请求发送到托管服务，而不是你自己的机器。插件还可以把对话交给 RAGFlow、Dify、FastGPT 或 WeKnora。"
        ],
        columns: [
          "选项",
          "文档说明"
        ],
        rows: [
          {
            "选项": "模型提供商",
            "文档说明": "在控制台中添加"
          },
          {
            "选项": "本地模型",
            "文档说明": "README 提到 Ollama 和 LM Studio；FAQ 还列出适用于 Apple Silicon 的 Rapid-MLX"
          },
          {
            "选项": "LangBot Models",
            "文档说明": "官方托管服务；有免费额度"
          },
          {
            "选项": "外部平台",
            "文档说明": "RAGFlow、Dify、FastGPT、WeKnora 插件"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**社区。** 在 Discord、Telegram 或 QQ 群中用社区文档回答新成员的问题。",
          "**团队。** 在 Slack、飞书、钉钉或企业微信中检索内部文档。",
          "**日常事务。** 用工作流执行定时提醒、活动报名或告警转发。",
          "**客户。** 在企业微信客服或微信公众号中用知识库回答产品问题。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**在 Docker 中使用 localhost。** 它指向容器本身；访问同一台机器上的服务请用 `http://host.docker.internal` 或局域网 IP（[故障排查](https://langbot.app/docs/en/insight/troubleshooting/)）。",
          "**启动 Docker 时不带 profile。** 直接 `docker compose up` 会缺少沙箱、stdio MCP 托管和 Skill 编辑功能。",
          "**小型本地模型超时。** 内置 Agent 连续 120 秒收不到输出会放弃，文档称常见于 CPU 运行、显存不足或首次加载。",
          "**没有公网地址。** 自托管接入微信公众号或企业微信自建应用时，需要公网 Webhook 地址或隧道。",
          "**个人微信规则。** 文档提醒注意微信对自动化行为的限制。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据数据隐私 FAQ，自托管的 LangBot 会把配置、聊天记录和知识库保存在本地，FAQ 还建议搭配 Ollama 以获得严格的隐私。**"
        ],
        items: [
          "数据收集政策称，遥测默认开启，可通过配置中的 space.disable_telemetry: true 关闭，并且不会有意收集消息正文、提示词和回复。",
          "同一政策指出，其脱敏处理并非可靠的涂黑：异常消息和用户自定义的名称可能包含敏感信息。",
          "模型提供商或聊天平台能看到什么，取决于你接入的是哪些，请查阅它们的条款。",
          "langbot.app 上的隐私政策把 Beijing Langbo Intelligent Technology Co., Ltd. 列为提供者和数据控制者，并称其依据中国《个人信息保护法》制定。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LangBot 与同类工具",
        content: [
          "这些工具在聊天机器人和工作流方面有交集，但出发点不同。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "LangBot",
            "适合场景": "想要面向即时通讯应用、提供本地模型选项的自托管机器人平台",
            "价格": "自托管免费；托管版有免费额度"
          },
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "适合场景": "想要带工作流画布的 LLM 应用构建器",
            "价格": "免费；付费方案"
          },
          {
            "工具": "[n8n](/zh/power-local-llm/n8n-review)",
            "适合场景": "想要带 AI 节点的通用工作流自动化",
            "价格": "自托管免费；付费方案"
          },
          {
            "工具": "[Typebot](/zh/power-local-llm/typebot-review)",
            "适合场景": "想要可视化的聊天机器人和表单构建器",
            "价格": "免费方案；付费方案"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "LangBot 是开源的吗？",
            a: "是。代码仓库采用 Apache 2.0 许可证，README 列出了面向聊天平台的官方和社区适配器。"
          },
          {
            q: "LangBot 需要 GPU 吗？",
            a: "不需要。LangBot 自身不运行模型；通过 Ollama 或 LM Studio 运行的本地模型需要自己的硬件。"
          },
          {
            q: "有桌面应用吗？",
            a: "有，目前是测试版。据其桌面版页面，它未签名，安装包约 10 MB，会再下载约 300 MB 的运行环境。"
          },
          {
            q: "可以关闭遥测吗？",
            a: "可以。据其数据收集政策，在配置中设置 space.disable_telemetry: true。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "LangBot 适合想在自己的服务器上让一个 AI 机器人覆盖多个即时通讯平台，并愿意自己添加本地或托管模型提供商的开发者。",
          "需要注意：据其文档，遥测默认开启，工作流功能标为 Beta，桌面版页面称桌面应用是尚未做代码签名的测试版。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/langbot-app/LangBot) — README、许可证文件、发布版本和 GitHub API。",
          "[LangBot Docker guide](https://langbot.app/docs/zh/deploy/langbot/docker/) — 安装与 Docker Compose 步骤。",
          "[LangBot model setup](https://langbot.app/docs/zh/usage/models/readme/) — 添加提供商和模型。",
          "[LangBot data privacy FAQ](https://langbot.app/docs/zh/faq/data-privacy/) — 自托管安装在本地保存的内容。",
          "[LangBot data collection policy](https://langbot.app/docs/zh/insight/data-collection-policy/) — 遥测默认设置与关闭方式。",
          "[LangBot Desktop](https://langbot.app/zh/desktop) — 桌面版测试版的下载详情。",
          "[LangBot privacy policy](https://langbot.app/privacy) — 政策中列出的提供者和数据控制者。",
          "[LangBot license](https://github.com/langbot-app/LangBot/blob/master/LICENSE) — 许可证文本。",
          "[Release v4.12.4](https://github.com/langbot-app/LangBot/releases/tag/v4.12.4) — 版本。",
          "[服务器配置 FAQ](https://langbot.app/docs/en/faq/system-requirements/) — 各场景的服务器资源建议。",
          "[故障排查](https://langbot.app/docs/en/insight/troubleshooting/) — 常见错误与解决办法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Dify 评测](/zh/power-local-llm/dify-ai-workflow-builder-review) — 带工作流画布的 LLM 应用构建器。",
          "[Typebot 评测](/zh/power-local-llm/typebot-review) — 可自托管的可视化聊天机器人和表单构建器。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/langbot-review-hero-pt.webp",
    title: "LangBot análise: bots de IA para 9 apps, com Ollama",
    seoTitle: "LangBot análise: bots de IA para 9 apps, com Ollama",
    intro: "O LangBot é uma plataforma de código aberto que conecta modelos de IA a apps de chat como Discord, Telegram, Slack, LINE, WeChat e DingTalk, e que você pode executar no seu próprio servidor. Ele não inclui nenhum modelo: você adiciona os provedores, e o README cita o Ollama e o LM Studio para modelos locais. Esta análise trata da instalação, do hardware, dos modelos locais, dos dados e da telemetria.",
    metaDescription: "Análise do LangBot: plataforma Apache-2.0 que leva bots de IA ao Discord, Telegram, Slack, WeChat e mais cinco apps de chat, com Ollama local.",
    twitterDescription: "Análise do LangBot: um bot de IA auto-hospedado em nove apps de chat com suporte oficial, com modelos locais via Ollama ou LM Studio.",
    audience: "Desenvolvedores que querem um bot de IA nos seus próprios apps de chat e precisam saber como ele se conecta a modelos locais e o que reporta.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "langbot review",
    targetKeywords: [
      "análise langbot",
      "langbot auto-hospedado",
      "langbot ollama",
      "chatbot ia discord telegram",
      "plataforma de bots auto-hospedada"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O LangBot leva um mesmo bot ou agente de IA a nove apps de chat com suporte oficial, como Discord, Telegram, Slack, LINE, WeChat e DingTalk, segundo o README.** Ele tem licença Apache 2.0, pode ser hospedado por você, e o README cita o Ollama e o LM Studio para modelos locais.",
    quickAnswerTop: {
      pt: {
        question: "O LangBot pode usar um modelo local?",
        answer: "Sim, segundo o README: ele cita o Ollama e o LM Studio para modelos locais, e o FAQ de privacidade sugere combinar uma instalação auto-hospedada com o Ollama para privacidade estrita. O LangBot não inclui nenhum modelo.",
        bullets: [
          "Um comando o instala: um script curl no macOS e no Linux, PowerShell no Windows, ou o Docker Compose.",
          "A telemetria vem ativada por padrão e pode ser desativada na configuração, segundo a política de coleta de dados.",
          "A documentação marca o recurso de fluxos de trabalho como Beta."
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
        label: "Obter o LangBot",
        anchor: "get-it"
      },
      {
        label: "Como instalar o LangBot",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-langbot"
      },
      {
        label: "Opções de modelo e modelos locais",
        anchor: "local-ai-tools"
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
        label: "Privacidade e limites",
        anchor: "privacy"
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
            text: "O LangBot é uma plataforma que conecta um modelo ou agente de IA a apps de mensagens para que um bot responda aos usuários ali."
          },
          {
            type: "plain-terms",
            text: "Você o executa no seu próprio servidor, adiciona um provedor de modelos e um bot para uma plataforma de chat, e o bot responde nas suas conversas."
          }
        ],
        items: [
          "Segundo o README, os adaptadores oficiais cobrem Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark e DingTalk; os da comunidade incluem KOOK, Matrix, Mattermost, Satori, a WhatsApp Business Cloud API e Zalo.",
          "O README cita o Ollama e o LM Studio para modelos locais; o LangBot Models é um serviço hospedado oficial com cota gratuita.",
          "O LangBot atua como cliente MCP e tem um servidor /mcp integrado; plugins se conectam ao RAGFlow, Dify, FastGPT e WeKnora, segundo o README.",
          "Segundo a política de coleta de dados, a telemetria vem ativada por padrão e é desativável; corpos de mensagens, prompts e respostas não são coletados intencionalmente.",
          "A licença é Apache 2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o LangBot na prática nem conectou um modelo a ele. Esta análise se baseia no repositório, na documentação e no site, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o LangBot",
        content: [
          "**Instale o LangBot com o script de uma linha da documentação, que configura a ferramenta de linha de comando lbctl, ou execute-o com o Docker Compose; o painel passa a escutar na porta 5300.** No macOS e no Linux usa-se um script curl, e no Windows o PowerShell. Há um app de desktop como beta que sua página descreve como sem assinatura."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[langbot.app](https://langbot.app/)"
          },
          {
            Item: "Guia do Docker",
            Link: "[Docker](https://langbot.app/docs/en/deploy/langbot/docker/)"
          },
          {
            Item: "Código-fonte",
            Link: "[GitHub](https://github.com/langbot-app/LangBot)"
          },
          {
            Item: "Beta para desktop",
            Link: "[Desktop](https://langbot.app/desktop)"
          },
          {
            Item: "Configuração de modelos",
            Link: "[langbot.app](https://langbot.app/docs/en/usage/models/readme/)"
          },
          {
            Item: "Política de coleta de dados",
            Link: "[langbot.app](https://langbot.app/docs/en/insight/data-collection-policy/)"
          },
          {
            Item: "Política de privacidade",
            Link: "[langbot.app](https://langbot.app/privacy)"
          },
          {
            Item: "Licença",
            Link: "[LICENSE](https://github.com/langbot-app/LangBot/blob/master/LICENSE)"
          }
        ],
        note: "O LangBot também oferece um serviço hospedado, o LangBot Models, com cota gratuita; esta análise foca o caminho auto-hospedado."
      },
      setup: {
        id: "setup",
        title: "Como instalar o LangBot",
        numberedItems: [
          "Execute `curl -fsSL https://langbot.app/install.sh | bash` no macOS ou Linux, ou `irm https://langbot.app/install.ps1 | iex` no PowerShell do Windows. Com Docker, clone o repositório e rode `docker compose --profile default up -d` na pasta `docker`.",
          "Abra `http://localhost:5300`.",
          "Escolha uma IA: adicione um provedor de modelos como Ollama ou LM Studio.",
          "Adicione um bot para a sua plataforma de chat.",
          "Envie uma mensagem de teste."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "**Só modelos na nuvem.** Segundo o FAQ, o LangBot é leve e roda em um servidor básico ou em um PC.",
          "**Bases de conhecimento, sandbox, muitos plugins.** Reserve mais memória, CPU e disco.",
          "**Modelos locais.** Ollama ou LM Studio na mesma máquina precisam da RAM ou memória de GPU que o modelo exigir.",
          "**Beta Desktop.** Windows 10 ou superior (x64) ou macOS 11 ou superior, cerca de 2 GB livres em disco e cerca de 500 MB de memória em uso."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "LangBot"
        ],
        rows: [
          {
            Atributo: "Versão",
            LangBot: "4.12.4"
          },
          {
            Atributo: "Última atualização",
            LangBot: "1º de janeiro de 2027"
          },
          {
            Atributo: "Licença",
            LangBot: "Apache-2.0"
          },
          {
            Atributo: "Plataforma",
            LangBot: "Linux, macOS, Windows; Docker; painel web"
          },
          {
            Atributo: "Hardware",
            LangBot: "Leve com modelos na nuvem; localmente, o que o modelo exigir"
          },
          {
            Atributo: "GPU",
            LangBot: "Não usada pelo LangBot; um modelo local precisa da sua"
          },
          {
            Atributo: "Preço",
            LangBot: "Auto-hospedado grátis; o LangBot Models hospedado tem cota gratuita"
          },
          {
            Atributo: "Empresa",
            LangBot: "Beijing Langbo Intelligent Technology Co., Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-langbot",
        title: "O que o LangBot faz",
        content: [
          "**O LangBot conecta modelos e agentes de IA aos apps de chat que seus usuários já utilizam, de modo que um mesmo bot pode responder em várias plataformas.** O README lista adaptadores oficiais para Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark e DingTalk.",
          "Entre os adaptadores da comunidade estão KOOK, Matrix, Mattermost, Satori, a WhatsApp Business Cloud API e Zalo. O LangBot também pode atuar como cliente MCP, oferecer um servidor /mcp integrado e usar plugins que ligam ao RAGFlow, Dify, FastGPT e WeKnora.",
          "A documentação marca o recurso de fluxos de trabalho como Beta e a página do Desktop descreve o app como um beta sem assinatura, então partes do produto ainda estão em fase inicial."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Configuração de modelos e modelos locais",
        content: [
          "**O LangBot envia as mensagens ao provedor de modelos que você adiciona no painel, e o README cita o Ollama e o LM Studio para modelos locais.** A página de configuração de modelos da documentação explica como adicionar provedores e modelos.",
          "O LangBot Models é um serviço hospedado oficial com cota gratuita, então usá-lo envia as requisições a um serviço hospedado, e não à sua própria máquina. Plugins também podem passar uma conversa ao RAGFlow, Dify, FastGPT ou WeKnora."
        ],
        columns: [
          "Opção",
          "O que a documentação diz"
        ],
        rows: [
          {
            "Opção": "Provedores de modelos",
            "O que a documentação diz": "Adicionados no painel"
          },
          {
            "Opção": "Modelos locais",
            "O que a documentação diz": "Ollama e LM Studio citados no README; o FAQ cita também o Rapid-MLX para Apple Silicon"
          },
          {
            "Opção": "LangBot Models",
            "O que a documentação diz": "Serviço hospedado oficial; cota gratuita"
          },
          {
            "Opção": "Plataformas externas",
            "O que a documentação diz": "Plugins para RAGFlow, Dify, FastGPT, WeKnora"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Comunidade.** Responder dúvidas de novos membros em grupos do Discord, Telegram ou QQ com a sua documentação.",
          "**Equipe.** Buscar documentos internos pelo Slack, Lark, DingTalk ou WeCom.",
          "**Tarefas de rotina.** Programar lembretes, inscrições ou repasse de alertas como workflows.",
          "**Clientes.** Responder perguntas sobre produtos com uma base de conhecimento no atendimento do WeCom ou em uma conta oficial do WeChat."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar localhost dentro do Docker.** Lá ele aponta para o próprio contêiner; para um serviço na mesma máquina, use `http://host.docker.internal` ou o IP da rede local ([solução de problemas](https://langbot.app/docs/en/insight/troubleshooting/)).",
          "**Subir o Docker sem perfil.** Um simples `docker compose up` deixa de fora o sandbox, a hospedagem MCP stdio e a edição de Skills.",
          "**Tempo esgotado com modelos locais pequenos.** O agente integrado desiste após 120 segundos sem saída, o que a documentação liga a uso de CPU, pouca memória de GPU ou primeira carga.",
          "**Sem endereço público.** A conta oficial do WeChat e o app interno do WeCom exigem, na auto-hospedagem, uma URL pública de webhook ou um túnel.",
          "**Regras do WeChat pessoal.** A documentação pede atenção às restrições do WeChat a comportamento automatizado."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo o FAQ de privacidade, um LangBot auto-hospedado guarda configuração, histórico de chat e bases de conhecimento localmente, e o FAQ sugere combiná-lo com o Ollama para privacidade estrita.**"
        ],
        items: [
          "A política de coleta de dados diz que a telemetria vem ativada por padrão, é desativada com space.disable_telemetry: true na configuração, e que corpos de mensagens, prompts e respostas não são coletados intencionalmente.",
          "A mesma política diz que a mascaração não é uma tarja confiável: mensagens de exceção e nomes definidos pelo usuário podem conter informações sensíveis.",
          "O que um provedor de modelos ou uma plataforma de chat vê depende dos que você conectar: confira os termos deles.",
          "A política de privacidade em langbot.app cita a Beijing Langbo Intelligent Technology Co., Ltd. como provedora e controladora dos dados e diz que foi elaborada conforme a Lei chinesa de Proteção de Informações Pessoais."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LangBot frente às alternativas",
        content: [
          "Essas ferramentas se sobrepõem em chatbots e fluxos de trabalho, mas partem de pontos diferentes."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "LangBot",
            "Escolha se": "Você quer uma plataforma de bots auto-hospedada para apps de mensagens com opções de modelos locais",
            "Preço": "Auto-hospedado grátis; cota gratuita hospedada"
          },
          {
            Ferramenta: "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Escolha se": "Você quer um criador de apps LLM com canvas de fluxos",
            "Preço": "Grátis; planos pagos"
          },
          {
            Ferramenta: "[n8n](/pt/power-local-llm/n8n-review)",
            "Escolha se": "Você quer automação de fluxos geral com nós de IA",
            "Preço": "Auto-hospedado grátis; planos pagos"
          },
          {
            Ferramenta: "[Typebot](/pt/power-local-llm/typebot-review)",
            "Escolha se": "Você quer um criador visual de chatbots e formulários",
            "Preço": "Plano gratuito; planos pagos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O LangBot é de código aberto?",
            a: "Sim. O repositório está sob a licença Apache 2.0, e o README lista adaptadores oficiais e da comunidade para plataformas de chat."
          },
          {
            q: "O LangBot precisa de GPU?",
            a: "Não. O LangBot não executa modelos por conta própria; um modelo local com o Ollama ou o LM Studio precisa do seu próprio hardware."
          },
          {
            q: "Existe um app de desktop?",
            a: "Sim, como beta. Segundo a página do Desktop, ele não é assinado, com um instalador de cerca de 10 MB que baixa um ambiente de execução de cerca de 300 MB."
          },
          {
            q: "Posso desativar a telemetria?",
            a: "Sim, segundo a política de coleta de dados: defina space.disable_telemetry: true na configuração."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O LangBot serve para desenvolvedores que querem um bot de IA em várias plataformas de mensagens no próprio servidor e não se importam de adicionar por conta própria um provedor de modelos local ou hospedado.",
          "As ressalvas: segundo a documentação, a telemetria vem ativada por padrão, os workflows estão marcados como Beta e a página do Desktop descreve o app como um beta ainda sem assinatura."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/langbot-app/LangBot) — README, arquivo de licença, versões e a API do GitHub.",
          "[LangBot Docker guide](https://langbot.app/docs/en/deploy/langbot/docker/) — instalação e etapas do Docker Compose.",
          "[LangBot model setup](https://langbot.app/docs/en/usage/models/readme/) — como adicionar provedores e modelos.",
          "[LangBot data privacy FAQ](https://langbot.app/docs/en/faq/data-privacy/) — o que uma instalação auto-hospedada guarda localmente.",
          "[LangBot data collection policy](https://langbot.app/docs/en/insight/data-collection-policy/) — padrões de telemetria e como desativá-la.",
          "[LangBot Desktop](https://langbot.app/desktop) — detalhes de download do beta para desktop.",
          "[LangBot privacy policy](https://langbot.app/privacy) — provedora e controladora dos dados citadas na política.",
          "[LangBot license](https://github.com/langbot-app/LangBot/blob/master/LICENSE) — texto da licença.",
          "[Release v4.12.4](https://github.com/langbot-app/LangBot/releases/tag/v4.12.4) — versão.",
          "[FAQ de requisitos do servidor](https://langbot.app/docs/en/faq/system-requirements/) — recursos de servidor por cenário.",
          "[Solução de problemas](https://langbot.app/docs/en/insight/troubleshooting/) — erros comuns e soluções."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) — um criador de apps LLM com canvas de fluxos.",
          "[Análise do Typebot](/pt/power-local-llm/typebot-review) — um criador visual de chatbots e formulários para auto-hospedar.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/langbot-review-hero-ar.webp",
    title: "مراجعة LangBot: روبوت ذكي واحد لتسعة تطبيقات دردشة",
    seoTitle: "مراجعة LangBot: روبوت ذكي واحد لتسعة تطبيقات دردشة",
    intro: "LangBot منصة مفتوحة المصدر تربط نماذج الذكاء الاصطناعي بتطبيقات الدردشة مثل Discord وTelegram وSlack وLINE وWeChat وDingTalk، ويمكنك تشغيلها على خادمك. لا تضم المنصة أي نموذج، فأنت تضيف المزوّدين بنفسك، ويذكر README كلًّا من Ollama وLM Studio للنماذج المحلية. تغطي هذه المراجعة التثبيت والعتاد والنماذج المحلية والبيانات والقياس عن بُعد.",
    metaDescription: "مراجعة LangBot: منصة بترخيص Apache-2.0 تضع روبوتات الذكاء الاصطناعي في Discord وTelegram وSlack وWeChat وخمسة تطبيقات أخرى، مع Ollama للنماذج المحلية.",
    twitterDescription: "مراجعة LangBot: روبوت ذكاء اصطناعي ذاتي الاستضافة في تسعة تطبيقات دردشة مدعومة رسميًا، مع نماذج محلية عبر Ollama أو LM Studio.",
    audience: "المطورون الذين يريدون روبوت ذكاء اصطناعي في تطبيقات الدردشة الخاصة بهم ويحتاجون إلى معرفة كيف يتصل بالنماذج المحلية وماذا يُبلغ.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "langbot review",
    targetKeywords: [
      "مراجعة langbot",
      "langbot استضافة ذاتية",
      "langbot ollama",
      "روبوت دردشة ذكاء اصطناعي discord telegram",
      "منصة روبوتات بالاستضافة الذاتية"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يشغّل LangBot روبوتًا أو وكيلًا ذكيًا واحدًا في تسعة تطبيقات دردشة مدعومة رسميًا، منها Discord وTelegram وSlack وLINE وWeChat وDingTalk، بحسب README.** ترخيصه Apache 2.0 ويمكنك استضافته بنفسك، ويذكر README أداتي Ollama وLM Studio للنماذج المحلية.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع LangBot استخدام نموذج محلي؟",
        answer: "نعم بحسب README: يذكر Ollama وLM Studio للنماذج المحلية، وتقترح الأسئلة الشائعة عن خصوصية البيانات دمج التثبيت المستضاف ذاتيًا مع Ollama لخصوصية صارمة. ولا يضم LangBot أي نموذج.",
        bullets: [
          "يُثبَّت بأمر واحد: نص curl على macOS وLinux وPowerShell على Windows، أو عبر Docker Compose بدلًا من ذلك.",
          "القياس عن بُعد مفعّل افتراضيًا ويمكن إيقافه في الإعدادات، بحسب سياسة جمع البيانات.",
          "يضع التوثيق علامة Beta على ميزة سير العمل."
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
        label: "الحصول على LangBot",
        anchor: "get-it"
      },
      {
        label: "خطوات تثبيت LangBot",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل",
        anchor: "what-is-langbot"
      },
      {
        label: "خيارات النماذج والنماذج المحلية",
        anchor: "local-ai-tools"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والقيود",
        anchor: "privacy"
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
            text: "LangBot منصة تربط نموذج ذكاء اصطناعي أو وكيلًا بتطبيقات المراسلة ليرد روبوت على المستخدمين هناك."
          },
          {
            type: "plain-terms",
            text: "تشغّلها على خادمك وتضيف مزوّد نماذج وروبوتًا لمنصة دردشة، فيرد الروبوت في محادثاتك."
          }
        ],
        items: [
          "بحسب README، تغطي المحوّلات الرسمية Discord وTelegram وSlack وLINE وQQ وWeChat وWeCom وLark وDingTalk؛ وتشمل محوّلات المجتمع KOOK وMatrix وMattermost وSatori وواجهة WhatsApp Business Cloud وZalo.",
          "يذكر README كلًّا من Ollama وLM Studio للنماذج المحلية؛ وLangBot Models خدمة مستضافة رسمية بحصة مجانية.",
          "بحسب README، يعمل LangBot كعميل MCP ويضم خادم /mcp مدمجًا؛ وتتصل الإضافات بـ RAGFlow وDify وFastGPT وWeKnora.",
          "بحسب سياسة جمع البيانات، القياس عن بُعد مفعّل افتراضيًا ويمكن إيقافه؛ ولا تُجمع نصوص الرسائل والمطالبات والردود عمدًا.",
          "الترخيص هو Apache 2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum منصة LangBot عمليًا ولم تربط بها أي نموذج. تستند هذه المراجعة إلى المستودع والتوثيق والموقع كما قُرئت في 1 يناير 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على LangBot",
        content: [
          "**ثبّت LangBot بالأمر ذي السطر الواحد من التوثيق، الذي يُعدّ أداة سطر الأوامر lbctl، أو شغّله عبر Docker Compose؛ ثم تستمع لوحة التحكم على المنفذ 5300.** يُستخدم نص curl على macOS وLinux وPowerShell على Windows. ويتوفر تطبيق سطح مكتب كنسخة تجريبية تصفها صفحته بأنها غير موقّعة."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[langbot.app](https://langbot.app/)"
          },
          {
            "البند": "دليل Docker",
            "الرابط": "[Docker](https://langbot.app/docs/en/deploy/langbot/docker/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[GitHub](https://github.com/langbot-app/LangBot)"
          },
          {
            "البند": "نسخة سطح المكتب التجريبية",
            "الرابط": "[Desktop](https://langbot.app/desktop)"
          },
          {
            "البند": "إعداد النماذج",
            "الرابط": "[langbot.app](https://langbot.app/docs/en/usage/models/readme/)"
          },
          {
            "البند": "سياسة جمع البيانات",
            "الرابط": "[langbot.app](https://langbot.app/docs/en/insight/data-collection-policy/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[langbot.app](https://langbot.app/privacy)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[LICENSE](https://github.com/langbot-app/LangBot/blob/master/LICENSE)"
          }
        ],
        note: "يقدّم LangBot أيضًا خدمة مستضافة هي LangBot Models بحصة مجانية؛ وتركّز هذه المراجعة على المسار المستضاف ذاتيًا."
      },
      setup: {
        id: "setup",
        title: "خطوات تثبيت LangBot",
        numberedItems: [
          "على macOS أو Linux شغّل `curl -fsSL https://langbot.app/install.sh | bash`، وعلى Windows في PowerShell شغّل `irm https://langbot.app/install.ps1 | iex`. مع Docker استنسخ المستودع وشغّل `docker compose --profile default up -d` داخل مجلد `docker`.",
          "افتح `http://localhost:5300`.",
          "اختر الذكاء الاصطناعي: أضف مزوّد نماذج مثل Ollama أو LM Studio.",
          "أضف روبوتًا لمنصة الدردشة لديك.",
          "أرسل رسالة تجريبية."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        items: [
          "**نماذج سحابية فقط.** بحسب الأسئلة الشائعة LangBot خفيف ويعمل على خادم أساسي أو حاسوب شخصي.",
          "**قواعد المعرفة وبيئة العزل وإضافات كثيرة.** خصّص ذاكرة ومعالجًا ومساحة قرص أكبر.",
          "**النماذج المحلية.** تشغيل Ollama أو LM Studio على الجهاز نفسه يحتاج ذاكرة RAM أو ذاكرة GPU التي يتطلبها النموذج.",
          "**نسخة سطح المكتب التجريبية.** Windows 10 أو أحدث (x64) أو macOS 11 أو أحدث، ونحو 2 GB مساحة حرة ونحو 500 MB ذاكرة أثناء التشغيل."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "LangBot"
        ],
        rows: [
          {
            "البند": "الإصدار",
            LangBot: "4.12.4"
          },
          {
            "البند": "آخر تحديث",
            LangBot: "1 يناير 2027"
          },
          {
            "البند": "الرخصة",
            LangBot: "Apache-2.0"
          },
          {
            "البند": "المنصة",
            LangBot: "Linux وmacOS وWindows؛ Docker؛ لوحة ويب"
          },
          {
            "البند": "العتاد",
            LangBot: "خفيف مع النماذج السحابية؛ ومحليًا بحسب حاجة النموذج"
          },
          {
            "البند": "GPU",
            LangBot: "لا يستخدمها LangBot؛ والنموذج المحلي يحتاج وحدة خاصة به"
          },
          {
            "البند": "السعر",
            LangBot: "مجاني عند الاستضافة الذاتية؛ وLangBot Models المستضاف بحصة مجانية"
          },
          {
            "البند": "الشركة",
            LangBot: "Beijing Langbo Intelligent Technology Co., Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-langbot",
        title: "ماذا يفعل LangBot",
        content: [
          "**يربط LangBot نماذج الذكاء الاصطناعي والوكلاء بتطبيقات الدردشة التي يستخدمها مستخدموك أصلًا، فيستطيع روبوت واحد الرد على عدة منصات.** يسرد README محوّلات رسمية لـ Discord وTelegram وSlack وLINE وQQ وWeChat وWeCom وLark وDingTalk.",
          "تشمل محوّلات المجتمع المدرجة KOOK وMatrix وMattermost وSatori وواجهة WhatsApp Business Cloud وZalo. ويمكن لـ LangBot أيضًا العمل كعميل MCP وتوفير خادم /mcp مدمج واستخدام إضافات تربط بـ RAGFlow وDify وFastGPT وWeKnora.",
          "يضع التوثيق علامة Beta على ميزة سير العمل، وتصف صفحة سطح المكتب التطبيق بأنه نسخة تجريبية غير موقّعة، لذا ما زالت أجزاء من المنتج في مرحلة مبكرة."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "إعداد النماذج والنماذج المحلية",
        content: [
          "**يرسل LangBot الرسائل إلى مزوّد النماذج الذي تضيفه في لوحة التحكم، ويذكر README كلًّا من Ollama وLM Studio للنماذج المحلية.** تشرح صفحة إعداد النماذج في التوثيق كيفية إضافة المزوّدين والنماذج.",
          "LangBot Models خدمة مستضافة رسمية بحصة مجانية، لذا يرسل استخدامها الطلبات إلى خدمة مستضافة لا إلى جهازك. ويمكن للإضافات أيضًا تمرير محادثة إلى RAGFlow أو Dify أو FastGPT أو WeKnora."
        ],
        columns: [
          "الخيار",
          "ما يقوله التوثيق"
        ],
        rows: [
          {
            "الخيار": "مزوّدو النماذج",
            "ما يقوله التوثيق": "تُضاف في لوحة التحكم"
          },
          {
            "الخيار": "النماذج المحلية",
            "ما يقوله التوثيق": "يذكر README أداتي Ollama وLM Studio؛ وتذكر الأسئلة الشائعة أيضًا Rapid-MLX لأجهزة Apple Silicon"
          },
          {
            "الخيار": "LangBot Models",
            "ما يقوله التوثيق": "خدمة مستضافة رسمية؛ حصة مجانية"
          },
          {
            "الخيار": "منصات خارجية",
            "ما يقوله التوثيق": "إضافات لـ RAGFlow وDify وFastGPT وWeKnora"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**المجتمع.** الإجابة عن أسئلة الأعضاء الجدد في مجموعات Discord أو Telegram أو QQ من وثائقك.",
          "**الفريق.** البحث في المستندات الداخلية من Slack أو Lark أو DingTalk أو WeCom.",
          "**المهام المتكررة.** تشغيل التذكيرات المجدولة والتسجيل في الفعاليات وتمرير التنبيهات كسير عمل.",
          "**العملاء.** الإجابة عن أسئلة المنتج من قاعدة معرفة في خدمة عملاء WeCom أو حساب WeChat الرسمي."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام localhost داخل Docker.** يشير هناك إلى الحاوية نفسها؛ للوصول إلى خدمة على الجهاز نفسه استخدم `http://host.docker.internal` أو عنوان الشبكة المحلية ([استكشاف الأخطاء](https://langbot.app/docs/en/insight/troubleshooting/)).",
          "**تشغيل Docker بلا profile.** الأمر `docker compose up` وحده يترك بيئة العزل واستضافة MCP عبر stdio وتعديل Skills.",
          "**انتهاء مهلة النماذج المحلية الصغيرة.** يتوقف الوكيل المدمج بعد 120 ثانية بلا مخرجات، ويربط التوثيق ذلك بالتشغيل على المعالج أو ضيق ذاكرة GPU أو التحميل الأول.",
          "**غياب عنوان عام.** حساب WeChat الرسمي وتطبيق WeCom الداخلي يحتاجان عند الاستضافة الذاتية إلى رابط Webhook عام أو نفق.",
          "**قواعد WeChat الشخصي.** يطلب التوثيق مراعاة قيود WeChat على السلوك الآلي."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**بحسب الأسئلة الشائعة عن خصوصية البيانات، يحفظ LangBot المستضاف ذاتيًا الإعدادات وسجل الدردشة وقواعد المعرفة محليًا، وتقترح دمجه مع Ollama لخصوصية صارمة.**"
        ],
        items: [
          "تقول سياسة جمع البيانات إن القياس عن بُعد مفعّل افتراضيًا ويمكن إيقافه عبر space.disable_telemetry: true في الإعدادات، وإن نصوص الرسائل والمطالبات والردود لا تُجمع عمدًا.",
          "وتقول السياسة نفسها إن الإخفاء لديها ليس حجبًا موثوقًا: فقد تحتوي رسائل الاستثناءات والأسماء التي يحددها المستخدم على معلومات حساسة.",
          "ما يراه مزوّد النماذج أو منصة الدردشة يتوقف على ما تربطه، فراجع شروطهم.",
          "تذكر سياسة الخصوصية على langbot.app شركة Beijing Langbo Intelligent Technology Co., Ltd. بوصفها المزوّد والمتحكم في البيانات، وتقول إنها مصاغة وفق قانون حماية المعلومات الشخصية الصيني."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LangBot مقابل البدائل",
        content: [
          "تتقاطع هذه الأدوات في روبوتات الدردشة وسير العمل، لكنها تنطلق من نقاط مختلفة."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "LangBot",
            "اخترها إذا": "تريد منصة روبوتات بالاستضافة الذاتية لتطبيقات المراسلة مع خيارات للنماذج المحلية",
            "السعر": "مجاني عند الاستضافة الذاتية؛ وحصة مجانية مستضافة"
          },
          {
            "الأداة": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "اخترها إذا": "تريد منشئ تطبيقات LLM بلوحة سير عمل",
            "السعر": "مجاني؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[n8n](/ar/power-local-llm/n8n-review)",
            "اخترها إذا": "تريد أتمتة سير عمل عامة مع عقد ذكاء اصطناعي",
            "السعر": "مجاني عند الاستضافة الذاتية؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[Typebot](/ar/power-local-llm/typebot-review)",
            "اخترها إذا": "تريد منشئ روبوتات دردشة ونماذج مرئيًا",
            "السعر": "خطة مجانية؛ وخطط مدفوعة"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل LangBot مفتوح المصدر؟",
            a: "نعم. المستودع بترخيص Apache 2.0، ويسرد README محوّلات رسمية ومجتمعية لمنصات الدردشة."
          },
          {
            q: "هل يحتاج LangBot إلى GPU؟",
            a: "لا. لا يشغّل LangBot النماذج بنفسه؛ والنموذج المحلي عبر Ollama أو LM Studio يحتاج عتادًا خاصًا به."
          },
          {
            q: "هل يوجد تطبيق لسطح المكتب؟",
            a: "نعم، كنسخة تجريبية. بحسب صفحة سطح المكتب فهو غير موقّع، بمثبّت يبلغ نحو 10 MB ينزّل بيئة تشغيل بنحو 300 MB."
          },
          {
            q: "هل يمكنني إيقاف القياس عن بُعد؟",
            a: "نعم، بحسب سياسة جمع البيانات: اضبط space.disable_telemetry: true في الإعدادات."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب LangBot المطورين الذين يريدون روبوت ذكاء اصطناعي عبر عدة منصات مراسلة على خادمهم، ولا يمانعون إضافة مزوّد نماذج محلي أو مستضاف بأنفسهم.",
          "التحفظات: بحسب التوثيق القياس عن بُعد مفعّل افتراضيًا، وميزة سير العمل عليها علامة Beta، وتصف صفحة سطح المكتب التطبيق بأنه نسخة تجريبية غير موقّعة رقميًا بعد."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/langbot-app/LangBot) — README وملف الترخيص والإصدارات وواجهة GitHub.",
          "[LangBot Docker guide](https://langbot.app/docs/en/deploy/langbot/docker/) — خطوات التثبيت وDocker Compose.",
          "[LangBot model setup](https://langbot.app/docs/en/usage/models/readme/) — إضافة المزوّدين والنماذج.",
          "[LangBot data privacy FAQ](https://langbot.app/docs/en/faq/data-privacy/) — ما يحفظه التثبيت المستضاف ذاتيًا محليًا.",
          "[LangBot data collection policy](https://langbot.app/docs/en/insight/data-collection-policy/) — الإعدادات الافتراضية للقياس عن بُعد وإيقافه.",
          "[LangBot Desktop](https://langbot.app/desktop) — تفاصيل تنزيل نسخة سطح المكتب التجريبية.",
          "[LangBot privacy policy](https://langbot.app/privacy) — المزوّد والمتحكم في البيانات المذكوران في السياسة.",
          "[LangBot license](https://github.com/langbot-app/LangBot/blob/master/LICENSE) — نص الترخيص.",
          "[Release v4.12.4](https://github.com/langbot-app/LangBot/releases/tag/v4.12.4) — الإصدار.",
          "[الأسئلة الشائعة عن متطلبات الخادم](https://langbot.app/docs/en/faq/system-requirements/) — موارد الخادم حسب السيناريو.",
          "[استكشاف الأخطاء](https://langbot.app/docs/en/insight/troubleshooting/) — أخطاء شائعة وحلولها."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) — منشئ تطبيقات LLM بلوحة سير عمل.",
          "[مراجعة Typebot](/ar/power-local-llm/typebot-review) — منشئ روبوتات دردشة ونماذج مرئي يمكن استضافته ذاتيًا.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/langbot-review-hero-ko.webp",
    title: "LangBot 리뷰: 채팅 앱 9종용 자체 호스팅 AI 봇",
    seoTitle: "LangBot 리뷰: 채팅 앱 9종용 자체 호스팅 AI 봇",
    intro: "LangBot은 Discord, Telegram, Slack, LINE, WeChat, DingTalk 같은 채팅 앱에 AI 모델을 연결하는 오픈소스 플랫폼으로, 직접 서버에서 실행할 수 있습니다. 모델은 포함하지 않으며 제공업체는 직접 추가하고, README에는 로컬 모델용으로 Ollama와 LM Studio가 나옵니다. 이 리뷰에서는 설치, 하드웨어, 로컬 모델, 데이터와 텔레메트리를 다룹니다.",
    metaDescription: "LangBot은 Discord, Telegram, Slack, WeChat 등 채팅 앱 9종에 AI 봇을 두는 Apache-2.0 플랫폼입니다. Ollama로 로컬 모델도 쓸 수 있습니다.",
    twitterDescription: "LangBot 리뷰: 공식 지원 채팅 앱 9종에서 동작하는 자체 호스팅 AI 봇. Ollama나 LM Studio의 로컬 모델도 쓸 수 있습니다.",
    audience: "자신의 채팅 앱에 AI 봇을 두고 싶고 로컬 모델과 어떻게 연결되는지, 무엇을 보고하는지 알아야 하는 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "langbot review",
    targetKeywords: [
      "langbot 리뷰",
      "langbot 자체 호스팅",
      "langbot ollama",
      "ai 챗봇 discord telegram",
      "자체 호스팅 봇 플랫폼"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**README에 따르면 LangBot은 Discord, Telegram, Slack, LINE, WeChat, DingTalk 등 공식 지원 채팅 앱 9종에서 하나의 AI 봇이나 에이전트를 운영합니다.** Apache 2.0 라이선스로 직접 호스팅할 수 있고, 로컬 모델용으로 Ollama와 LM Studio가 안내됩니다.",
    quickAnswerTop: {
      ko: {
        question: "LangBot은 로컬 모델을 쓸 수 있나요?",
        answer: "README에 따르면 가능합니다. 로컬 모델용으로 Ollama와 LM Studio가 나오고, 데이터 개인정보 FAQ는 엄격한 개인정보 보호를 위해 자체 호스팅 설치를 Ollama와 함께 쓰도록 권합니다. LangBot에는 모델이 포함되지 않습니다.",
        bullets: [
          "명령어 하나로 설치합니다. macOS와 Linux는 curl 스크립트, Windows는 PowerShell을 쓰며 Docker Compose도 가능합니다.",
          "데이터 수집 정책에 따르면 텔레메트리는 기본으로 켜져 있고 설정에서 끌 수 있습니다.",
          "문서는 워크플로 기능에 Beta 표시를 해 두었습니다."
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
        label: "LangBot 받기",
        anchor: "get-it"
      },
      {
        label: "LangBot 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-langbot"
      },
      {
        label: "모델 옵션과 로컬 모델",
        anchor: "local-ai-tools"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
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
            text: "LangBot은 AI 모델이나 에이전트를 메시징 앱에 연결해 봇이 그곳에서 사용자에게 답하게 하는 플랫폼입니다."
          },
          {
            type: "plain-terms",
            text: "직접 서버에서 실행하고, 모델 제공업체와 채팅 플랫폼용 봇을 추가하면 봇이 채팅에서 답합니다."
          }
        ],
        items: [
          "README에 따르면 공식 어댑터는 Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark, DingTalk를 지원하고, 커뮤니티 어댑터에는 KOOK, Matrix, Mattermost, Satori, WhatsApp Business Cloud API, Zalo 등이 있습니다.",
          "README는 로컬 모델용으로 Ollama와 LM Studio를 나열하며, LangBot Models는 무료 할당량이 있는 공식 호스팅 서비스입니다.",
          "README에 따르면 LangBot은 MCP 클라이언트로 동작하고 내장 /mcp 서버가 있으며, 플러그인으로 RAGFlow, Dify, FastGPT, WeKnora에 연결합니다.",
          "데이터 수집 정책에 따르면 텔레메트리는 기본으로 켜져 있지만 끌 수 있으며, 메시지 본문, 프롬프트, 응답은 의도적으로 수집하지 않습니다.",
          "라이선스는 Apache 2.0입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 LangBot을 직접 테스트하지 않았고 모델도 연결하지 않았습니다. 이 리뷰는 2027년 1월 1일에 읽은 저장소, 문서, 웹사이트를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "LangBot 받기",
        content: [
          "**문서의 한 줄 스크립트로 LangBot을 설치하면 명령줄 도구 lbctl이 설정되며, Docker Compose로 실행할 수도 있습니다. 이후 대시보드는 5300번 포트에서 대기합니다.** macOS와 Linux는 curl 스크립트, Windows는 PowerShell을 씁니다. 데스크톱 앱은 베타로 제공되며, 해당 페이지는 서명되지 않았다고 설명합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[langbot.app](https://langbot.app/)"
          },
          {
            "항목": "Docker 안내",
            "링크": "[Docker](https://langbot.app/docs/en/deploy/langbot/docker/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub](https://github.com/langbot-app/LangBot)"
          },
          {
            "항목": "데스크톱 베타",
            "링크": "[Desktop](https://langbot.app/desktop)"
          },
          {
            "항목": "모델 설정",
            "링크": "[langbot.app](https://langbot.app/docs/en/usage/models/readme/)"
          },
          {
            "항목": "데이터 수집 정책",
            "링크": "[langbot.app](https://langbot.app/docs/en/insight/data-collection-policy/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[langbot.app](https://langbot.app/privacy)"
          },
          {
            "항목": "라이선스",
            "링크": "[LICENSE](https://github.com/langbot-app/LangBot/blob/master/LICENSE)"
          }
        ],
        note: "LangBot에는 무료 할당량이 있는 호스팅 서비스 LangBot Models도 있으며, 이 리뷰는 자체 호스팅 방식을 중심으로 다룹니다."
      },
      setup: {
        id: "setup",
        title: "LangBot 설치 방법",
        numberedItems: [
          "macOS나 Linux에서는 `curl -fsSL https://langbot.app/install.sh | bash`, Windows PowerShell에서는 `irm https://langbot.app/install.ps1 | iex`를 실행합니다. Docker는 저장소를 받은 뒤 `docker` 폴더에서 `docker compose --profile default up -d`를 실행합니다.",
          "`http://localhost:5300`을 엽니다.",
          "AI를 선택합니다. Ollama나 LM Studio 같은 모델 제공업체를 추가합니다.",
          "사용할 채팅 플랫폼용 봇을 추가합니다.",
          "테스트 메시지를 보냅니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        items: [
          "**클라우드 모델만 사용.** FAQ에 따르면 LangBot 자체는 가벼워 입문용 서버나 PC에서 동작합니다.",
          "**지식 베이스, 샌드박스, 많은 플러그인.** 메모리, CPU, 디스크를 넉넉히 잡으세요.",
          "**로컬 모델.** 같은 컴퓨터에서 Ollama나 LM Studio를 쓰면 모델에 필요한 RAM이나 GPU 메모리가 필요합니다.",
          "**데스크톱 베타.** Windows 10 이상(x64) 또는 macOS 11 이상, 여유 공간 약 2GB, 실행 중 메모리 약 500MB."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "LangBot"
        ],
        rows: [
          {
            "항목": "버전",
            LangBot: "4.12.4"
          },
          {
            "항목": "최근 업데이트",
            LangBot: "2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            LangBot: "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            LangBot: "Linux·macOS·Windows, Docker, 웹 대시보드"
          },
          {
            "항목": "사양",
            LangBot: "클라우드 모델은 가볍게, 로컬은 모델 요구 사양대로"
          },
          {
            "항목": "GPU",
            LangBot: "LangBot은 사용하지 않음, 로컬 모델은 별도 필요"
          },
          {
            "항목": "가격",
            LangBot: "자체 호스팅 무료, 호스팅 LangBot Models는 무료 할당량"
          },
          {
            "항목": "회사",
            LangBot: "Beijing Langbo Intelligent Technology Co., Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-langbot",
        title: "LangBot이 하는 일",
        content: [
          "**LangBot은 AI 모델과 에이전트를 사용자가 이미 쓰는 채팅 앱에 연결하므로, 봇 하나가 여러 플랫폼에서 답할 수 있습니다.** README에는 Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark, DingTalk용 공식 어댑터가 나옵니다.",
          "커뮤니티 어댑터로는 KOOK, Matrix, Mattermost, Satori, WhatsApp Business Cloud API, Zalo 등이 나옵니다. LangBot은 MCP 클라이언트로도 동작하고, 내장 /mcp 서버를 제공하며, RAGFlow, Dify, FastGPT, WeKnora와 연결하는 플러그인을 쓸 수 있습니다.",
          "문서는 워크플로 기능에 Beta 표시를 하고 있고 데스크톱 페이지는 앱을 서명되지 않은 베타로 설명하므로, 제품의 일부는 아직 초기 단계입니다."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "모델 설정과 로컬 모델",
        content: [
          "**LangBot은 대시보드에서 추가한 모델 제공업체로 메시지를 보내며, README에는 로컬 모델용으로 Ollama와 LM Studio가 나옵니다.** 문서의 모델 설정 페이지는 제공업체와 모델을 추가하는 방법을 설명합니다.",
          "LangBot Models는 무료 할당량이 있는 공식 호스팅 서비스이므로, 사용하면 요청이 내 컴퓨터가 아니라 호스팅 서비스로 전송됩니다. 플러그인으로 대화를 RAGFlow, Dify, FastGPT, WeKnora에 넘길 수도 있습니다."
        ],
        columns: [
          "항목",
          "문서 설명"
        ],
        rows: [
          {
            "항목": "모델 제공업체",
            "문서 설명": "대시보드에서 추가"
          },
          {
            "항목": "로컬 모델",
            "문서 설명": "README에 Ollama와 LM Studio 언급. FAQ는 Apple Silicon용 Rapid-MLX도 안내"
          },
          {
            "항목": "LangBot Models",
            "문서 설명": "공식 호스팅 서비스, 무료 할당량"
          },
          {
            "항목": "외부 플랫폼",
            "문서 설명": "RAGFlow, Dify, FastGPT, WeKnora 플러그인"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**커뮤니티.** Discord, Telegram, QQ 그룹에서 신규 회원 질문에 커뮤니티 문서로 답합니다.",
          "**팀.** Slack, Lark, DingTalk, WeCom에서 내부 문서를 검색합니다.",
          "**반복 업무.** 예약 알림, 행사 신청, 경보 전달을 워크플로로 실행합니다.",
          "**고객.** WeCom 고객 서비스나 WeChat 공식 계정에서 지식 베이스로 제품 질문에 답합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Docker 안에서 localhost 사용.** 컨테이너 자신을 가리키므로 같은 컴퓨터의 서비스는 `http://host.docker.internal`이나 LAN IP를 쓰세요([문제 해결](https://langbot.app/docs/en/insight/troubleshooting/)).",
          "**프로필 없이 Docker 실행.** `docker compose up`만 하면 샌드박스, stdio MCP 호스팅, Skill 편집이 빠집니다.",
          "**소형 로컬 모델의 시간 초과.** 내장 에이전트는 120초 동안 출력이 없으면 중단하며, 문서는 CPU 실행, GPU 메모리 부족, 첫 로딩을 원인으로 듭니다.",
          "**공개 주소 없음.** 자체 호스팅으로 WeChat 공식 계정이나 WeCom 내부 앱을 쓰려면 공개 웹훅 URL이나 터널이 필요합니다.",
          "**개인 WeChat 규정.** 문서는 자동화 행위에 대한 WeChat의 제한을 지키라고 안내합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**데이터 개인정보 FAQ에 따르면 자체 호스팅 LangBot은 설정, 채팅 기록, 지식 베이스를 로컬에 저장하며, 엄격한 개인정보 보호를 위해 Ollama와 함께 쓰도록 권합니다.**"
        ],
        items: [
          "데이터 수집 정책은 텔레메트리가 기본으로 켜져 있고 설정의 space.disable_telemetry: true로 끌 수 있으며, 메시지 본문, 프롬프트, 응답은 의도적으로 수집하지 않는다고 말합니다.",
          "같은 정책은 마스킹이 신뢰할 만한 삭제 처리가 아니며, 예외 메시지와 사용자 정의 이름에 민감한 정보가 들어 있을 수 있다고 밝힙니다.",
          "모델 제공업체나 채팅 플랫폼이 무엇을 보는지는 연결 대상에 따라 다르므로 각 약관을 확인하세요.",
          "langbot.app의 개인정보 처리방침은 Beijing Langbo Intelligent Technology Co., Ltd.를 제공자이자 개인정보 처리자로 명시하고, 중국 개인정보 보호법에 따라 작성되었다고 밝힙니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "LangBot과 대안 비교",
        content: [
          "이 도구들은 챗봇과 워크플로에서 겹치지만 출발점이 다릅니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "LangBot",
            "이럴 때 선택": "로컬 모델 옵션이 있는 메시징 앱용 자체 호스팅 봇 플랫폼을 원할 때",
            "가격": "자체 호스팅 무료, 호스팅은 무료 할당량"
          },
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "이럴 때 선택": "워크플로 캔버스가 있는 LLM 앱 빌더를 원할 때",
            "가격": "무료, 유료 플랜 있음"
          },
          {
            "도구": "[n8n](/ko/power-local-llm/n8n-review)",
            "이럴 때 선택": "AI 노드가 있는 범용 워크플로 자동화를 원할 때",
            "가격": "자체 호스팅 무료, 유료 플랜 있음"
          },
          {
            "도구": "[Typebot](/ko/power-local-llm/typebot-review)",
            "이럴 때 선택": "시각적 챗봇·폼 빌더를 원할 때",
            "가격": "무료 플랜, 유료 플랜 있음"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "LangBot은 오픈소스인가요?",
            a: "네. 저장소는 Apache 2.0 라이선스이며, README에는 채팅 플랫폼용 공식 및 커뮤니티 어댑터가 나열되어 있습니다."
          },
          {
            q: "LangBot에 GPU가 필요한가요?",
            a: "아니요. LangBot은 모델을 직접 실행하지 않습니다. Ollama나 LM Studio로 쓰는 로컬 모델에는 자체 하드웨어가 필요합니다."
          },
          {
            q: "데스크톱 앱이 있나요?",
            a: "네, 베타로 있습니다. 데스크톱 페이지에 따르면 서명되지 않았고, 약 10 MB 설치 파일이 약 300 MB 런타임을 내려받습니다."
          },
          {
            q: "텔레메트리를 끌 수 있나요?",
            a: "네. 데이터 수집 정책에 따르면 설정에서 space.disable_telemetry: true로 지정합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "LangBot은 직접 서버에서 AI 봇 하나를 여러 메시징 플랫폼에 두고 싶고, 로컬이나 호스팅 모델 제공업체를 직접 추가할 수 있는 개발자에게 맞습니다.",
          "유의할 점은 문서에 따르면 텔레메트리가 기본으로 켜져 있고, 워크플로 기능에 Beta 표시가 있으며, 데스크톱 페이지가 앱을 아직 코드 서명이 없는 베타로 설명한다는 것입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/langbot-app/LangBot) — README, 라이선스 파일, 릴리스, GitHub API.",
          "[LangBot Docker guide](https://langbot.app/docs/en/deploy/langbot/docker/) — 설치와 Docker Compose 단계.",
          "[LangBot model setup](https://langbot.app/docs/en/usage/models/readme/) — 제공업체와 모델 추가.",
          "[LangBot data privacy FAQ](https://langbot.app/docs/en/faq/data-privacy/) — 자체 호스팅 설치가 로컬에 저장하는 것.",
          "[LangBot data collection policy](https://langbot.app/docs/en/insight/data-collection-policy/) — 텔레메트리 기본값과 끄는 방법.",
          "[LangBot Desktop](https://langbot.app/desktop) — 데스크톱 베타 다운로드 정보.",
          "[LangBot privacy policy](https://langbot.app/privacy) — 정책에 명시된 제공자와 개인정보 처리자.",
          "[LangBot license](https://github.com/langbot-app/LangBot/blob/master/LICENSE) — 라이선스 본문.",
          "[Release v4.12.4](https://github.com/langbot-app/LangBot/releases/tag/v4.12.4) — 버전.",
          "[서버 사양 FAQ](https://langbot.app/docs/en/faq/system-requirements/) — 시나리오별 서버 자원 안내.",
          "[문제 해결](https://langbot.app/docs/en/insight/troubleshooting/) — 자주 나는 오류와 해결법."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Dify 리뷰](/ko/power-local-llm/dify-ai-workflow-builder-review) — 워크플로 캔버스가 있는 LLM 앱 빌더.",
          "[Typebot 리뷰](/ko/power-local-llm/typebot-review) — 자체 호스팅할 수 있는 시각적 챗봇·폼 빌더.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
