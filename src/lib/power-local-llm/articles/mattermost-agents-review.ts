// Mattermost Agents Review (Mattermost, Inc.)
// Slug: mattermost-agents-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/mattermost/mattermost-plugin-agents (README, releases, docs/admin_guide,
// providers, data_handling, sovereign_ai, dictation), mattermost.com/platform/sovereign-ai/ (mattermost.com/copilot redirects there),
// /pricing/, /privacy-policy/, /terms-of-use/. Latest release 2.16.0 (2026-12-17) -> no stale warning.
// Paid plan prices were not shown on the pricing page (contact sales); no prices stated.
// Updated 2027-01-01: re-read release, README, admin guide, providers, troubleshooting, user guide, Mattermost server requirements.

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
    originalSource: "https://mattermost.com/platform/sovereign-ai/",
    nugget: {
      angle: "AI agents in self-hosted team chat on your own models",
      fact: "Mattermost says the Agents plugin can run with self-hosted models, including in air-gapped networks, and contacts only the services you configure.",
      sourceUrl: "https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md",
      readDate: "2027-01-01"
    },
    theme: "Productivity & Knowledge Tools",
    title: "Mattermost Agents Review: AI in Team Chat on Your Model",
    seoTitle: "Mattermost Agents Review: AI in Team Chat on Your Model",
    intro: "Mattermost Agents is a plugin that adds AI agents to a self-hosted [Mattermost](https://mattermost.com) team chat server, and it can use a model you run yourself. This review is based on the GitHub repository and its documentation, and on Mattermost's product, pricing, terms and privacy pages.",
    metaDescription: "Mattermost Agents review: AI agents in self-hosted team chat that can run on your own models. Setup, server needs, license levels and common mistakes.",
    twitterDescription: "Mattermost Agents review: AI agents in self-hosted team chat that can run on your own models. Setup, server needs, license levels and common mistakes.",
    audience: "Administrators who run Mattermost and want AI agents on a model they host, and need to know what the free level really includes.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mattermost agents review",
    targetKeywords: [
      "mattermost agents review",
      "mattermost ai plugin",
      "mattermost copilot",
      "mattermost agents license",
      "mattermost ollama",
      "mattermost local llm",
      "mattermost agents requirements"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mattermost Agents puts AI agents into the team chat you host, and per its maker it can run entirely on your own models, even in an air-gapped network.** Without a paid license you get one agent that you message directly; channel mentions and summaries need a paid plan.",
    quickAnswerTop: {
      en: {
        question: "Is Mattermost Agents free?",
        answer: "Yes, in part: without a license you get one agent that you message directly, and more agents, channel mentions and summaries need a paid Mattermost license.",
        bullets: [
          "It needs a Mattermost server, version 12.0.0 or later.",
          "You connect the model: a cloud provider or a self-hosted OpenAI-compatible server.",
          "Paid plans are quoted by Mattermost sales; the pricing page lists no price.",
          "With a cloud provider, what you send goes to that provider."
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
        label: "Before You Install Mattermost Agents",
        anchor: "before-you-install"
      },
      {
        label: "What Is Mattermost Agents?",
        anchor: "what-is-mattermost-agents"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set Up Mattermost Agents",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "License Levels: What Each One Allows",
        anchor: "license-levels"
      },
      {
        label: "Connecting a Local Model",
        anchor: "local-model"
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
        anchor: "data-flow"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Who Should Choose Something Else",
        anchor: "who-should-not-use"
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
            text: "Mattermost Agents puts AI agents into a team chat you host and lets you choose the model behind them."
          },
          {
            type: "plain-terms",
            text: "Your admin adds the plugin, connects a model and creates a bot that colleagues can message like a person."
          }
        ],
        items: [
          "Its strength: tools generally run with the permissions of the person asking, and you can use a model you host.",
          "License: Apache-2.0, except the enterprise directory, which uses the Mattermost Source Available License.",
          "Maintenance: version 2.16.0 was released on 17 December 2026 and the newest code change is dated 18 December 2026.",
          "Maker: Mattermost, Inc., United States."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run Mattermost Agents. Based on the project's documentation and Mattermost's own pages, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Mattermost Agents",
        content: [
          "**Check your server version, your license level and where each service sends data.**"
        ],
        items: [
          "Easy to miss: the limits under [License Levels](#license-levels).",
          "Server: version 2.16.0 lists Mattermost Server 12.0.0 or later, so an 11.x server needs an upgrade first.",
          "Dictation is experimental, needs an Enterprise license, and the [dictation guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md) says audio streams from the browser to OpenAI or Azure OpenAI, even if your chat model is local.",
          "Be careful: the [admin guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) warns that people given read and write access to Agents settings can send what users say, including private messages, to a service they control.",
          "Alternatives: [Onyx](/power-local-llm/onyx-review) or [LangBot](/power-local-llm/langbot-review), if you do not run Mattermost."
        ]
      },
      overview: {
        id: "what-is-mattermost-agents",
        title: "What Is Mattermost Agents?",
        content: [
          "**Mattermost Agents, plugin ID mattermost-ai, adds bots backed by a large language model to a Mattermost server.** The [README](https://github.com/mattermost/mattermost-plugin-agents#readme) says you can talk to an agent in a direct message, a channel, the Agents pane or a separate workspace.",
          "Agents act through tools, including a built-in Mattermost MCP server that outside clients such as Claude Code can also connect to. Which of these you may use depends on the license. The address mattermost.com/copilot now leads to the company's Sovereign AI page."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**It is a server plugin, not an app for your own computer. The admin guide says Mattermost Server can ship with it pre-installed.**"
        ],
        columns: [
          "Option",
          "Where"
        ],
        rows: [
          {
            Option: "Plugin file",
            Where: "[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)"
          },
          {
            Option: "Source code",
            Where: "[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)"
          },
          {
            Option: "Website",
            Where: "[mattermost.com](https://mattermost.com/platform/sovereign-ai/)"
          },
          {
            Option: "Pricing",
            Where: "[mattermost.com/pricing](https://mattermost.com/pricing/)"
          },
          {
            Option: "Privacy policy",
            Where: "[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)"
          }
        ],
        note: "Latest release: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). Upload the file in the System Console. The plugin also requires the Site URL to be set, and stores its data in the Mattermost PostgreSQL database."
      },
      setup: {
        id: "setup",
        title: "Set Up Mattermost Agents",
        content: [
          "**Install the plugin, connect a model, create one agent and test it in a direct message.**"
        ],
        numberedItems: [
          "Check **System Console > Plugins > Plugin Management**; Mattermost Server can ship with Agents pre-installed. If not, download the `.tar.gz` from [GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases) and upload it.",
          "Set the **Site URL** under **System Console > Environment > Web Server**; the plugin does not activate without it.",
          "Open **Agents > Settings > AI services**, add a service and enter the model name. For a local model choose the OpenAI Compatible type.",
          "On the **Agents** page, create an agent and pick a default bot.",
          "Send the agent a direct message; asking \"How many unread messages do I have?\" shows whether tool calling works."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**The plugin runs inside your Mattermost Server; a local model needs its own hardware on top.**"
        ],
        items: [
          "**Mattermost Server:** version 12.0.0 or later with PostgreSQL.",
          "**Server size:** the [Mattermost requirements](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html) list 1 vCPU and 2 GB RAM for up to 1,000 users.",
          "**Plugin builds:** Linux and macOS (amd64, arm64) and Windows (amd64).",
          "**Model:** memory and GPU depend on the model you choose; the project names no figure."
        ]
      },
      license: {
        id: "license-levels",
        title: "License Levels: What Each One Allows",
        content: [
          "**The [admin guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) lists four levels; without a license you get a single assistant.**"
        ],
        columns: [
          "Feature",
          "No license",
          "Professional",
          "Enterprise",
          "Ent. Advanced"
        ],
        rows: [
          {
            Feature: "Agents",
            "No license": "1",
            Professional: "3",
            Enterprise: "Unlimited",
            "Ent. Advanced": "Unlimited"
          },
          {
            Feature: "Model services",
            "No license": "1",
            Professional: "1",
            Enterprise: "Multiple",
            "Ent. Advanced": "Multiple"
          },
          {
            Feature: "@mention in channels",
            "No license": "No",
            Professional: "Yes",
            Enterprise: "Yes",
            "Ent. Advanced": "Yes"
          },
          {
            Feature: "Thread/channel summaries",
            "No license": "No",
            Professional: "Yes",
            Enterprise: "Yes",
            "Ent. Advanced": "Yes"
          },
          {
            Feature: "Built-in Mattermost tools",
            "No license": "Read-only",
            Professional: "Read-only",
            Enterprise: "Read, write",
            "Ent. Advanced": "Read, write"
          },
          {
            Feature: "Remote MCP servers",
            "No license": "No",
            Professional: "No",
            Enterprise: "Yes",
            "Ent. Advanced": "Yes"
          },
          {
            Feature: "Semantic search",
            "No license": "No",
            Professional: "No",
            Enterprise: "Yes",
            "Ent. Advanced": "Yes"
          }
        ],
        note: "The guide says an Entry license behaves as Enterprise. Fallback chains between models and channel auto-reply need Enterprise Advanced."
      },
      local: {
        id: "local-model",
        title: "Connecting a Local Model",
        content: [
          "**Ollama, vLLM and other OpenAI-compatible servers are added as an OpenAI Compatible service, per the [provider guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**"
        ],
        items: [
          "**API URL:** required, with the port; for Ollama add /v1 and leave the API key blank.",
          "**Containers:** localhost means the Mattermost server's own container or host, not your computer.",
          "**Responses API:** on by default; turn it off for a server that only supports Chat Completions, or requests fail.",
          "**Token limit:** not detected for custom models, so set it to your context window.",
          "**Tool calling:** support depends on the server and model, so test it."
        ],
        callouts: [
          {
            type: "warning",
            text: "A local chat model does not make every feature local. Embeddings, web search, remote MCP servers and provider-side tools are separate services. The [data handling page](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) advises self-hosting or switching off each one for strict privacy needs."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Find a decision:** \"Search for what we decided about the March launch and link the posts.\"",
          "**Tracker work:** ask for the Jira items assigned to you and due this week (needs a connected MCP server).",
          "**Issue from a thread:** ask the agent to open a GitHub issue for the bug in a thread (needs a connected MCP server).",
          "**Catch up:** ask for a summary of a channel since yesterday; the [user guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) shows these prompts, and summaries need a paid license."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using localhost for the model:** from a container it points at the Mattermost server itself, not at your computer.",
          "**Leaving the Responses API on:** many local servers only support Chat Completions, so turn **Use Responses API** off ([troubleshooting](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)).",
          "**Skipping the token limit:** set it to the context window of a custom model.",
          "**Expecting tools in channels:** channel mention tool calling is off by default.",
          "**Creating a second agent on the free level:** without a license the limit is one."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Data Flow and Privacy",
        content: [
          "**The [sovereign deployment guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) says the plugin contacts only the services you configure and has no built-in calls to other external services.** That is the maker's statement.",
          "Chat requests carry details such as the server name, the user's name and, in channels, channel and team names. Conversations are stored in your Mattermost database. Separately, Mattermost's [privacy policy](https://mattermost.com/privacy-policy/) says it collects limited telemetry from self-hosted products, without message contents."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Teams already on a self-hosted Mattermost** who want one assistant on their own model.",
          "**Licensed organizations** that want channel agents, summaries and controlled tool access.",
          "**Admins** who can run a model server and review which services receive data."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Who Should Choose Something Else",
        items: [
          "**You do not run Mattermost:** look at [Onyx](/power-local-llm/onyx-review) or [LangBot](/power-local-llm/langbot-review).",
          "**You need channel summaries without a paid license:** the free level does not include them.",
          "**Your server is on 11.x:** upgrade to 12.0.0 first."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License / price",
          "Focus"
        ],
        rows: [
          {
            App: "[LangBot](/power-local-llm/langbot-review)",
            Platforms: "Linux, Mac, Windows",
            "License / price": "Apache-2.0 / freemium",
            Focus: "Bots for existing chat apps"
          },
          {
            App: "[Onyx](/power-local-llm/onyx-review)",
            Platforms: "Web, Linux",
            "License / price": "MIT + EE / freemium",
            Focus: "Company search with chat"
          },
          {
            App: "[Open WebUI](/local-llms/open-webui-review)",
            Platforms: "Web, Mac, Windows, Linux",
            "License / price": "Open WebUI License",
            Focus: "Web chat for your models"
          }
        ],
        note: "Check each project's current license and price."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can it work in an air-gapped network?",
            a: "The documentation describes a fully self-hosted setup, with a self-hosted model and the plugin file uploaded by hand."
          },
          {
            q: "Do agents see channels I cannot see?",
            a: "Tools generally run with the permissions of the person asking; check the MCP documentation for service accounts and scoped channel mode, which change this."
          },
          {
            q: "Can I use Claude Code with it?",
            a: "The built-in MCP server is meant for such clients, but the admin guide lists the HTTP endpoint under Enterprise."
          },
          {
            q: "Which database does it need?",
            a: "The Mattermost PostgreSQL database; semantic search also needs the pgvector extension."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Mattermost Agents is a maintained way to bring a self-hosted model into team chat for organizations that already run Mattermost. Without a paid license it is a single assistant, so compare the license table with your plan before you roll it out, leave dictation off if audio must stay inside, and limit who can edit the settings."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/mattermost/mattermost-plugin-agents#readme) and [release 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), read 1 January 2027.",
          "[Admin guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [provider guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [data handling](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [sovereign deployments](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) and [dictation](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).",
          "[Product page](https://mattermost.com/platform/sovereign-ai/), [pricing](https://mattermost.com/pricing/), [privacy policy](https://mattermost.com/privacy-policy/) and [terms of use](https://mattermost.com/terms-of-use/).",
          "[Troubleshooting](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md), [user guide](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) and [Mattermost server requirements](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LangBot Review](/power-local-llm/langbot-review): bots for chat apps.",
          "[Onyx Review](/power-local-llm/onyx-review): company search and chat.",
          "[Open WebUI Review](/local-llms/open-webui-review): web chat for local models.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Mattermost Agents Review: AI in Team Chat on Your Model",
      description: "Mattermost Agents review: AI agents in self-hosted team chat that can run on your own models. Setup, server needs, license levels and common mistakes.",
      url: "https://www.promptquorum.com/power-local-llm/mattermost-agents-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Administrators who run a self-hosted Mattermost server"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Mattermost Agents",
          url: "https://mattermost.com/platform/sovereign-ai/",
          softwareVersion: "2.16.0",
          applicationCategory: "BusinessApplication",
          license: "https://www.apache.org/licenses/LICENSE-2.0"
        },
        {
          "@type": "Thing",
          name: "Self-hosted AI agents"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mattermost-agents-review"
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
          name: "Mattermost Agents Review",
          item: "https://www.promptquorum.com/power-local-llm/mattermost-agents-review"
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
    title: "Mattermost Agents Rezension: KI im Chat mit eigenem Modell",
    seoTitle: "Mattermost Agents Rezension: KI im Chat mit eigenem Modell",
    intro: "Mattermost Agents ist ein Plugin, das KI-Agenten in einen selbst gehosteten [Mattermost](https://mattermost.com)-Teamchat bringt und ein selbst betriebenes Modell nutzen kann. Diese Rezension stützt sich auf das GitHub-Repository samt Dokumentation sowie die Produkt-, Preis-, Nutzungs- und Datenschutzseiten von Mattermost.",
    metaDescription: "Mattermost Agents Rezension: KI-Agenten im selbst gehosteten Team-Chat, auch mit eigenen Modellen. Einrichtung, Server, Lizenzstufen und häufige Fehler.",
    twitterDescription: "Mattermost Agents Rezension: KI-Agenten im selbst gehosteten Team-Chat, auch mit eigenen Modellen. Einrichtung, Server, Lizenzstufen und häufige Fehler.",
    audience: "Administratoren, die Mattermost betreiben, KI-Agenten auf eigenem Modell möchten und wissen müssen, was die Stufe ohne Lizenz enthält.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mattermost agents rezension",
    targetKeywords: [
      "mattermost agents test",
      "mattermost ki plugin",
      "mattermost copilot",
      "mattermost agents lizenz",
      "mattermost ollama",
      "mattermost lokales llm",
      "mattermost agents voraussetzungen"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mattermost Agents bringt KI-Agenten in den Team-Chat, den Sie selbst betreiben, und kann laut Hersteller vollständig mit eigenen Modellen laufen, sogar in einem abgeschotteten Netz.** Ohne Bezahllizenz gibt es einen Agenten, den Sie direkt anschreiben; Erwähnungen in Kanälen und Zusammenfassungen brauchen einen bezahlten Plan.",
    quickAnswerTop: {
      de: {
        question: "Ist Mattermost Agents kostenlos?",
        answer: "Teilweise: Ohne Lizenz gibt es einen Agenten, den Sie direkt anschreiben; weitere Agenten, Erwähnungen in Kanälen und Zusammenfassungen brauchen eine bezahlte Mattermost-Lizenz.",
        bullets: [
          "Nötig ist ein Mattermost-Server ab Version 12.0.0.",
          "Das Modell binden Sie selbst an: Cloud-Anbieter oder eigener OpenAI-kompatibler Server.",
          "Bezahlpläne bietet der Vertrieb von Mattermost an; die Preisseite nennt keinen Preis.",
          "Bei einem Cloud-Anbieter gehen Ihre Eingaben an diesen Anbieter."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Mattermost Agents?",
        anchor: "what-is-mattermost-agents"
      },
      {
        label: "Bezug",
        anchor: "get-it"
      },
      {
        label: "Mattermost Agents einrichten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Lizenzstufen: Was jede erlaubt",
        anchor: "license-levels"
      },
      {
        label: "Ein lokales Modell anbinden",
        anchor: "local-model"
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
        anchor: "data-flow"
      },
      {
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Wann Sie besser etwas anderes wählen",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativen im Vergleich",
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
            text: "Mattermost Agents setzt KI-Agenten in einen selbst betriebenen Teamchat und lässt Sie das Modell dahinter wählen."
          },
          {
            type: "plain-terms",
            text: "Die Administration fügt das Plugin hinzu, bindet ein Modell an und legt einen Bot an, den Kollegen wie eine Person anschreiben."
          }
        ],
        items: [
          "Seine Stärke: Werkzeuge laufen in der Regel mit den Rechten der fragenden Person, und ein selbst betriebenes Modell ist möglich.",
          "Lizenz: Apache-2.0, ausgenommen das Verzeichnis enterprise unter der Mattermost Source Available License.",
          "Pflege: Version 2.16.0 erschien am 17. Dezember 2026, die neueste Codeänderung stammt vom 18. Dezember 2026.",
          "Anbieter: Mattermost, Inc., USA."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert: PromptQuorum hat Mattermost Agents weder installiert noch ausgeführt. Grundlage sind die Projektdokumentation und Seiten von Mattermost, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        content: [
          "**Prüfen Sie Serverversion, Lizenzstufe und wohin jeder Dienst Daten sendet.**"
        ],
        items: [
          "Leicht zu übersehen: die Grenzen unter [Lizenzstufen](#license-levels).",
          "Server: Version 2.16.0 nennt Mattermost Server ab 12.0.0; ein 11.x-Server muss vorher aktualisiert werden.",
          "Das Diktieren ist experimentell, braucht eine Enterprise-Lizenz, und laut [Diktier-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md) fließt das Audio aus dem Browser an OpenAI oder Azure OpenAI, auch wenn Ihr Chatmodell lokal läuft.",
          "Vorsicht: Die [Admin-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) warnt, dass Personen mit Lese- und Schreibzugriff auf die Agents-Einstellungen Eingaben der Nutzer, auch Privatnachrichten, an einen eigenen Dienst leiten können.",
          "Alternativen: [Onyx](/de/power-local-llm/onyx-review) oder [LangBot](/de/power-local-llm/langbot-review), wenn Sie kein Mattermost nutzen."
        ]
      },
      overview: {
        id: "what-is-mattermost-agents",
        title: "Was ist Mattermost Agents?",
        content: [
          "**Mattermost Agents (Plugin-ID mattermost-ai) fügt einem Mattermost-Server Bots mit großem Sprachmodell hinzu.** Laut [README](https://github.com/mattermost/mattermost-plugin-agents#readme) sprechen Sie mit einem Agenten per Direktnachricht, in Kanälen, in der Agents-Seitenleiste oder in einem eigenen Arbeitsbereich.",
          "Agenten handeln über Werkzeuge, darunter ein eingebauter Mattermost-MCP-Server, an den sich auch externe Clients wie Claude Code anbinden lassen. Was davon nutzbar ist, hängt von der Lizenz ab. Die Adresse mattermost.com/copilot führt heute auf die Sovereign-AI-Seite des Unternehmens."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug",
        content: [
          "**Es ist ein Server-Plugin, keine App für den eigenen Rechner. Laut Admin-Anleitung kann Mattermost Server es vorinstalliert mitbringen.**"
        ],
        columns: [
          "Weg",
          "Adresse"
        ],
        rows: [
          {
            Weg: "Plugin-Datei",
            Adresse: "[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)"
          },
          {
            Weg: "Quellcode",
            Adresse: "[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)"
          },
          {
            Weg: "Website",
            Adresse: "[mattermost.com](https://mattermost.com/platform/sovereign-ai/)"
          },
          {
            Weg: "Preise",
            Adresse: "[mattermost.com/pricing](https://mattermost.com/pricing/)"
          },
          {
            Weg: "Datenschutz",
            Adresse: "[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)"
          }
        ],
        note: "Neueste Version: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). Die Datei wird in der System Console hochgeladen. Zudem muss die Site URL gesetzt sein; Daten liegen in der PostgreSQL-Datenbank von Mattermost."
      },
      setup: {
        id: "setup",
        title: "Mattermost Agents einrichten",
        content: [
          "**Plugin installieren, Modell anbinden, einen Agenten anlegen und per Direktnachricht testen.**"
        ],
        numberedItems: [
          "Prüfen Sie **System Console > Plugins > Plugin Management**; Mattermost Server kann Agents vorinstalliert mitbringen. Sonst laden Sie die `.tar.gz` aus den [GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases) und laden sie hoch.",
          "Setzen Sie die **Site URL** unter **System Console > Environment > Web Server**; ohne sie wird das Plugin nicht aktiv.",
          "Öffnen Sie **Agents > Settings > AI services**, legen Sie einen Dienst an und tragen Sie den Modellnamen ein. Für ein lokales Modell wählen Sie den Typ OpenAI Compatible.",
          "Legen Sie auf der Seite **Agents** einen Agenten an und wählen Sie einen Standard-Bot.",
          "Schreiben Sie dem Agenten direkt; die Frage „How many unread messages do I have?“ zeigt, ob Tool-Aufrufe funktionieren."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardwareanforderungen",
        content: [
          "**Das Plugin läuft in Ihrem Mattermost Server; ein lokales Modell braucht zusätzlich eigene Hardware.**"
        ],
        items: [
          "**Mattermost Server:** Version 12.0.0 oder neuer mit PostgreSQL.",
          "**Servergröße:** Die [Mattermost-Anforderungen](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html) nennen 1 vCPU und 2 GB RAM für bis zu 1.000 Nutzer.",
          "**Plugin-Builds:** Linux und macOS (amd64, arm64) sowie Windows (amd64).",
          "**Modell:** Speicher und GPU hängen vom gewählten Modell ab; das Projekt nennt keinen Wert."
        ]
      },
      license: {
        id: "license-levels",
        title: "Lizenzstufen: Was jede erlaubt",
        content: [
          "**Die [Admin-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) nennt vier Stufen; ohne Lizenz gibt es einen einzelnen Assistenten.**"
        ],
        columns: [
          "Funktion",
          "Ohne Lizenz",
          "Professional",
          "Enterprise",
          "Ent. Advanced"
        ],
        rows: [
          {
            Funktion: "Agenten",
            "Ohne Lizenz": "1",
            Professional: "3",
            Enterprise: "Unbegrenzt",
            "Ent. Advanced": "Unbegrenzt"
          },
          {
            Funktion: "Modelldienste",
            "Ohne Lizenz": "1",
            Professional: "1",
            Enterprise: "Mehrere",
            "Ent. Advanced": "Mehrere"
          },
          {
            Funktion: "@Erwähnung in Kanälen",
            "Ohne Lizenz": "Nein",
            Professional: "Ja",
            Enterprise: "Ja",
            "Ent. Advanced": "Ja"
          },
          {
            Funktion: "Zusammenfassungen",
            "Ohne Lizenz": "Nein",
            Professional: "Ja",
            Enterprise: "Ja",
            "Ent. Advanced": "Ja"
          },
          {
            Funktion: "Eingebaute Werkzeuge",
            "Ohne Lizenz": "Nur lesen",
            Professional: "Nur lesen",
            Enterprise: "Lesen, schreiben",
            "Ent. Advanced": "Lesen, schreiben"
          },
          {
            Funktion: "Externe MCP-Server",
            "Ohne Lizenz": "Nein",
            Professional: "Nein",
            Enterprise: "Ja",
            "Ent. Advanced": "Ja"
          },
          {
            Funktion: "Semantische Suche",
            "Ohne Lizenz": "Nein",
            Professional: "Nein",
            Enterprise: "Ja",
            "Ent. Advanced": "Ja"
          }
        ],
        note: "Laut Anleitung verhält sich eine Entry-Lizenz wie Enterprise. Ersatzketten zwischen Modellen und automatische Antworten in Kanälen erfordern Enterprise Advanced."
      },
      local: {
        id: "local-model",
        title: "Ein lokales Modell anbinden",
        content: [
          "**Ollama, vLLM und andere OpenAI-kompatible Server werden laut [Anbieter-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md) als Dienst „OpenAI Compatible“ angelegt.**"
        ],
        items: [
          "**API-URL:** Pflicht, mit Port; bei Ollama /v1 anhängen und den API-Schlüssel leer lassen.",
          "**Container:** localhost meint den Container oder Host des Mattermost-Servers, nicht Ihren Rechner.",
          "**Responses API:** standardmäßig an; für Server, die nur Chat Completions kennen, ausschalten, sonst schlagen Anfragen fehl.",
          "**Token-Limit:** wird bei eigenen Modellen nicht erkannt, also auf Ihr Kontextfenster setzen.",
          "**Tool-Aufrufe:** Die Unterstützung hängt von Server und Modell ab, also testen."
        ],
        callouts: [
          {
            type: "warning",
            text: "Ein lokales Chatmodell macht nicht jede Funktion lokal. Embeddings, Websuche, externe MCP-Server und Anbieter-Werkzeuge sind eigene Dienste. Die [Seite zur Datenverarbeitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) rät bei strengen Vorgaben, jeden selbst zu betreiben oder abzuschalten."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Entscheidung finden:** Lassen Sie den Agenten suchen, was zu einem Termin entschieden wurde, und die Beiträge verlinken.",
          "**Ticketarbeit:** Fragen Sie nach Ihren in dieser Woche fälligen Jira-Aufgaben (braucht einen verbundenen MCP-Server).",
          "**Issue aus einem Thread:** Der Agent legt zum Fehler im Thread ein GitHub-Issue an (braucht einen verbundenen MCP-Server).",
          "**Nachlesen:** Bitten Sie um eine Zusammenfassung eines Kanals seit gestern; die [Nutzeranleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) zeigt solche Anfragen, Zusammenfassungen brauchen eine Bezahllizenz."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**localhost für das Modell eintragen:** Aus einem Container zeigt es auf den Mattermost-Server selbst, nicht auf Ihren Rechner.",
          "**Responses API angeschaltet lassen:** Viele lokale Server kennen nur Chat Completions, dann **Use Responses API** ausschalten ([Fehlersuche](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)).",
          "**Token-Limit vergessen:** Setzen Sie es bei eigenen Modellen auf deren Kontextfenster.",
          "**Werkzeuge in Kanälen erwarten:** Tool-Aufrufe bei Kanalerwähnungen sind standardmäßig aus.",
          "**Ohne Lizenz einen zweiten Agenten anlegen:** Dort ist einer die Grenze."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Anleitung zum souveränen Betrieb](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) kontaktiert das Plugin nur die Dienste, die Sie konfigurieren, und hat keine eingebauten Aufrufe zu anderen externen Diensten.** Das ist die Aussage des Herstellers.",
          "Chat-Anfragen enthalten Angaben wie Servername, Namen der Person und in Kanälen Kanal- und Teamnamen. Gespräche liegen in Ihrer Mattermost-Datenbank. Unabhängig davon erklärt die [Datenschutzerklärung](https://mattermost.com/privacy-policy/), dass Mattermost begrenzte Telemetrie aus selbst gehosteten Produkten erhebt, ohne Nachrichteninhalte."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Teams mit selbst gehostetem Mattermost**, die einen Assistenten auf eigenem Modell wollen.",
          "**Lizenzierte Organisationen**, die Agenten in Kanälen, Zusammenfassungen und kontrollierte Werkzeuge brauchen.",
          "**Admins**, die einen Modellserver betreiben und die Datenempfänger prüfen können."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Wann Sie besser etwas anderes wählen",
        items: [
          "**Sie nutzen Mattermost nicht:** Sehen Sie sich [Onyx](/de/power-local-llm/onyx-review) oder [LangBot](/de/power-local-llm/langbot-review) an.",
          "**Sie brauchen Kanalzusammenfassungen ohne Bezahllizenz:** Die freie Stufe enthält sie nicht.",
          "**Ihr Server läuft mit 11.x:** Aktualisieren Sie zuerst auf 12.0.0."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Lizenz / Preis",
          "Schwerpunkt"
        ],
        rows: [
          {
            App: "[LangBot](/de/power-local-llm/langbot-review)",
            Plattformen: "Linux, Mac, Windows",
            "Lizenz / Preis": "Apache-2.0 / freemium",
            Schwerpunkt: "Bots für vorhandene Chat-Apps"
          },
          {
            App: "[Onyx](/de/power-local-llm/onyx-review)",
            Plattformen: "Web, Linux",
            "Lizenz / Preis": "MIT + EE / freemium",
            Schwerpunkt: "Unternehmenssuche mit Chat"
          },
          {
            App: "[Open WebUI](/de/local-llms/open-webui-review)",
            Plattformen: "Web, Mac, Windows, Linux",
            "Lizenz / Preis": "Open WebUI License",
            Schwerpunkt: "Web-Chat für eigene Modelle"
          }
        ],
        note: "Prüfen Sie Lizenz und Preis jedes Projekts auf dem aktuellen Stand."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Läuft es in einem abgeschotteten Netz?",
            a: "Die Dokumentation beschreibt einen vollständig selbst gehosteten Aufbau mit eigenem Modell und von Hand hochgeladener Plugin-Datei."
          },
          {
            q: "Sehen Agenten Kanäle, die ich nicht sehe?",
            a: "Werkzeuge laufen in der Regel mit den Rechten der anfragenden Person; Dienstkonten und der eingeschränkte Kanalmodus ändern das, siehe MCP-Dokumentation."
          },
          {
            q: "Kann ich Claude Code anbinden?",
            a: "Der eingebaute MCP-Server ist für solche Clients gedacht, der HTTP-Endpunkt steht laut Admin-Anleitung aber unter Enterprise."
          },
          {
            q: "Welche Datenbank wird gebraucht?",
            a: "Die PostgreSQL-Datenbank von Mattermost; die semantische Suche braucht zusätzlich die Erweiterung pgvector."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Mattermost Agents ist ein gepflegter Weg, ein selbst gehostetes Modell in den Teamchat zu holen, für Organisationen, die bereits Mattermost betreiben. Ohne Bezahllizenz bleibt es ein einzelner Assistent: Vergleichen Sie vor dem Rollout die Tabelle mit Ihrem Plan, lassen Sie das Diktieren aus, wenn Audio intern bleiben muss, und begrenzen Sie den Zugriff auf die Einstellungen."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/mattermost/mattermost-plugin-agents#readme) und [Version 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), gelesen am 1. Januar 2027.",
          "[Admin-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [Anbieter-Anleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [Datenverarbeitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [souveräner Betrieb](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) und [Diktieren](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).",
          "[Produktseite](https://mattermost.com/platform/sovereign-ai/), [Preise](https://mattermost.com/pricing/), [Datenschutz](https://mattermost.com/privacy-policy/) und [Nutzungsbedingungen](https://mattermost.com/terms-of-use/).",
          "[Fehlersuche](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md), [Nutzeranleitung](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) und [Serveranforderungen von Mattermost](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[LangBot Rezension](/de/power-local-llm/langbot-review): Bots für Chat-Apps.",
          "[Onyx Rezension](/de/power-local-llm/onyx-review): Unternehmenssuche und Chat.",
          "[Open WebUI Rezension](/de/local-llms/open-webui-review): Web-Chat für lokale Modelle.",
          "[Verzeichnis lokaler LLM-Software](/de/directory): der Katalog lokaler KI-Werkzeuge."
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
    title: "Mattermost Agents : avis sur l’IA dans le chat d’équipe",
    seoTitle: "Mattermost Agents : avis sur l’IA dans le chat d’équipe",
    intro: "Mattermost Agents est un plugin qui ajoute des agents IA à un serveur de messagerie d’équipe [Mattermost](https://mattermost.com) auto-hébergé et peut utiliser un modèle que vous exploitez. Cet avis repose sur le dépôt GitHub et sa documentation, ainsi que sur les pages produit, tarifs, conditions et confidentialité de Mattermost.",
    metaDescription: "Avis sur Mattermost Agents : agents IA dans un chat d’équipe auto-hébergé, aussi avec vos modèles. Installation, serveur, licences et erreurs courantes.",
    twitterDescription: "Avis sur Mattermost Agents : agents IA dans un chat d’équipe auto-hébergé, aussi avec vos modèles. Installation, serveur, licences et erreurs courantes.",
    audience: "Administrateurs Mattermost qui veulent des agents IA sur leur propre modèle et doivent savoir ce que le niveau sans licence inclut.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis mattermost agents",
    targetKeywords: [
      "avis mattermost agents",
      "plugin ia mattermost",
      "mattermost copilot",
      "licence mattermost agents",
      "mattermost ollama",
      "mattermost llm local",
      "prérequis mattermost agents"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mattermost Agents place des agents IA dans le chat d’équipe que vous hébergez et, selon l’éditeur, peut fonctionner entièrement avec vos propres modèles, même sur un réseau isolé.** Sans licence payante, vous disposez d’un seul agent que vous contactez en message direct ; les mentions dans les canaux et les résumés exigent une offre payante.",
    quickAnswerTop: {
      fr: {
        question: "Mattermost Agents est-il gratuit ?",
        answer: "En partie : sans licence, vous disposez d’un agent que vous contactez en message direct ; d’autres agents, les mentions dans les canaux et les résumés exigent une licence Mattermost payante.",
        bullets: [
          "Il faut un serveur Mattermost en version 12.0.0 ou plus récente.",
          "Vous branchez le modèle : fournisseur cloud ou serveur compatible OpenAI auto-hébergé.",
          "Les offres payantes passent par le service commercial ; la page tarifs n’affiche aucun prix.",
          "Avec un fournisseur cloud, ce que vous envoyez va à ce fournisseur."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Mattermost Agents ?",
        anchor: "what-is-mattermost-agents"
      },
      {
        label: "Obtenir le plugin",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Mattermost Agents",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Niveaux de licence et fonctions",
        anchor: "license-levels"
      },
      {
        label: "Brancher un modèle local",
        anchor: "local-model"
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
        anchor: "data-flow"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Quand choisir autre chose",
        anchor: "who-should-not-use"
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
            text: "Mattermost Agents place des agents IA dans une messagerie d’équipe que vous hébergez et vous laisse choisir le modèle."
          },
          {
            type: "plain-terms",
            text: "L’administrateur ajoute le plugin, branche un modèle et crée un bot que les collègues sollicitent comme une personne."
          }
        ],
        items: [
          "Son point fort : les outils s’exécutent en général avec les droits de la personne qui demande, et vous pouvez utiliser un modèle hébergé par vous.",
          "Licence : Apache-2.0, sauf le dossier enterprise sous Mattermost Source Available License.",
          "Maintenance : la version 2.16.0 est sortie le 17 décembre 2026 et la dernière modification du code date du 18 décembre 2026.",
          "Éditeur : Mattermost, Inc., États-Unis."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas essayé par nous : PromptQuorum n’a ni installé ni exécuté Mattermost Agents. Base : la documentation du projet et les pages de Mattermost, consultées le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        content: [
          "**Vérifiez la version du serveur, le niveau de licence et la destination des données de chaque service.**"
        ],
        items: [
          "Facile à manquer : les limites sous [niveaux de licence](#license-levels).",
          "Serveur : la version 2.16.0 indique Mattermost Server 12.0.0 ou plus ; un serveur 11.x doit d’abord être mis à jour.",
          "La dictée est expérimentale, exige une licence Enterprise et, selon le [guide de dictée](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md), l’audio part du navigateur vers OpenAI ou Azure OpenAI, même si votre modèle de chat est local.",
          "Prudence : le [guide d’administration](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) avertit que les personnes ayant un accès en lecture et écriture aux réglages Agents peuvent envoyer les propos des utilisateurs, messages privés compris, à un service qu’elles contrôlent.",
          "Alternatives : [Onyx](/fr/power-local-llm/onyx-review) ou [LangBot](/fr/power-local-llm/langbot-review) si vous n’utilisez pas Mattermost."
        ]
      },
      overview: {
        id: "what-is-mattermost-agents",
        title: "Qu’est-ce que Mattermost Agents ?",
        content: [
          "**Mattermost Agents (identifiant mattermost-ai) ajoute à un serveur Mattermost des bots animés par un grand modèle de langage.** Selon le [README](https://github.com/mattermost/mattermost-plugin-agents#readme), on parle à un agent en message direct, dans un canal, dans le panneau Agents ou dans un espace dédié.",
          "Les agents agissent par des outils, dont un serveur MCP Mattermost intégré auquel des clients externes comme Claude Code peuvent aussi se connecter. L’accès dépend de la licence. L’adresse mattermost.com/copilot mène désormais à la page Sovereign AI de l’entreprise."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir le plugin",
        content: [
          "**C’est un plugin serveur, pas une application pour votre poste. Selon le guide d’administration, Mattermost Server peut l’inclure préinstallé.**"
        ],
        columns: [
          "Option",
          "Adresse"
        ],
        rows: [
          {
            Option: "Fichier du plugin",
            Adresse: "[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)"
          },
          {
            Option: "Code source",
            Adresse: "[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)"
          },
          {
            Option: "Site web",
            Adresse: "[mattermost.com](https://mattermost.com/platform/sovereign-ai/)"
          },
          {
            Option: "Tarifs",
            Adresse: "[mattermost.com/pricing](https://mattermost.com/pricing/)"
          },
          {
            Option: "Confidentialité",
            Adresse: "[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)"
          }
        ],
        note: "Dernière version : [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). Le fichier s’importe dans la System Console. La Site URL doit être définie ; les données sont stockées dans la base PostgreSQL de Mattermost."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Mattermost Agents",
        content: [
          "**Installez le plugin, branchez un modèle, créez un agent et testez-le en message direct.**"
        ],
        numberedItems: [
          "Vérifiez **System Console > Plugins > Plugin Management** : Mattermost Server peut intégrer Agents d’office. Sinon, téléchargez le `.tar.gz` depuis les [versions GitHub](https://github.com/mattermost/mattermost-plugin-agents/releases) et importez-le.",
          "Renseignez la **Site URL** sous **System Console > Environment > Web Server** ; sans elle, le plugin ne s’active pas.",
          "Ouvrez **Agents > Settings > AI services**, ajoutez un service et saisissez le nom du modèle. Pour un modèle local, choisissez le type OpenAI Compatible.",
          "Sur la page **Agents**, créez un agent et choisissez un bot par défaut.",
          "Écrivez à l’agent en message direct ; la question « How many unread messages do I have? » montre si l’appel d’outils fonctionne."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        content: [
          "**Le plugin tourne dans votre serveur Mattermost ; un modèle local demande en plus son propre matériel.**"
        ],
        items: [
          "**Serveur Mattermost :** version 12.0.0 ou plus récente avec PostgreSQL.",
          "**Taille du serveur :** les [prérequis Mattermost](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html) indiquent 1 vCPU et 2 Go de RAM jusqu’à 1 000 utilisateurs.",
          "**Versions du plugin :** Linux et macOS (amd64, arm64) et Windows (amd64).",
          "**Modèle :** la mémoire et le GPU dépendent du modèle choisi ; le projet n’indique aucun chiffre."
        ]
      },
      license: {
        id: "license-levels",
        title: "Niveaux de licence et fonctions",
        content: [
          "**Le [guide d’administration](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) distingue quatre niveaux ; sans licence, on dispose d’un seul assistant.**"
        ],
        columns: [
          "Fonction",
          "Sans licence",
          "Professional",
          "Enterprise",
          "Ent. Advanced"
        ],
        rows: [
          {
            Fonction: "Agents",
            "Sans licence": "1",
            Professional: "3",
            Enterprise: "Illimité",
            "Ent. Advanced": "Illimité"
          },
          {
            Fonction: "Services de modèles",
            "Sans licence": "1",
            Professional: "1",
            Enterprise: "Plusieurs",
            "Ent. Advanced": "Plusieurs"
          },
          {
            Fonction: "@mention en canal",
            "Sans licence": "Non",
            Professional: "Oui",
            Enterprise: "Oui",
            "Ent. Advanced": "Oui"
          },
          {
            Fonction: "Résumés de fils/canaux",
            "Sans licence": "Non",
            Professional: "Oui",
            Enterprise: "Oui",
            "Ent. Advanced": "Oui"
          },
          {
            Fonction: "Outils Mattermost intégrés",
            "Sans licence": "Lecture seule",
            Professional: "Lecture seule",
            Enterprise: "Lecture, écriture",
            "Ent. Advanced": "Lecture, écriture"
          },
          {
            Fonction: "Serveurs MCP distants",
            "Sans licence": "Non",
            Professional: "Non",
            Enterprise: "Oui",
            "Ent. Advanced": "Oui"
          },
          {
            Fonction: "Recherche sémantique",
            "Sans licence": "Non",
            Professional: "Non",
            Enterprise: "Oui",
            "Ent. Advanced": "Oui"
          }
        ],
        note: "Selon le guide, une licence Entry se comporte comme Enterprise. Les chaînes de repli entre modèles et la réponse automatique en canal exigent Enterprise Advanced."
      },
      local: {
        id: "local-model",
        title: "Brancher un modèle local",
        content: [
          "**Ollama, vLLM et les autres serveurs compatibles OpenAI s’ajoutent comme service « OpenAI Compatible », selon le [guide des fournisseurs](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**"
        ],
        items: [
          "**URL de l’API :** obligatoire, avec le port ; pour Ollama, ajoutez /v1 et laissez la clé vide.",
          "**Conteneurs :** localhost désigne le conteneur ou l’hôte du serveur Mattermost, pas votre ordinateur.",
          "**Responses API :** activée par défaut ; désactivez-la si le serveur ne gère que Chat Completions, sinon les requêtes échouent.",
          "**Limite de jetons :** non détectée pour un modèle personnalisé ; réglez-la sur votre fenêtre de contexte.",
          "**Appels d’outils :** leur prise en charge dépend du serveur et du modèle, à tester."
        ],
        callouts: [
          {
            type: "warning",
            text: "Un modèle de chat local ne rend pas tout local. Embeddings, recherche web, serveurs MCP distants et outils du fournisseur sont des services distincts. La [page sur le traitement des données](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) conseille de les héberger ou de les désactiver en cas d’exigences strictes."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Retrouver une décision :** demandez à l’agent ce qui a été décidé au sujet d’un lancement, avec les messages liés.",
          "**Suivi des tickets :** demandez vos éléments Jira à échéance cette semaine (un serveur MCP connecté est nécessaire).",
          "**Ticket depuis un fil :** l’agent ouvre une issue GitHub pour le bug évoqué (un serveur MCP connecté est nécessaire).",
          "**Se mettre à jour :** demandez le résumé d’un canal depuis hier ; le [guide utilisateur](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) montre ces demandes, et les résumés exigent une licence payante."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Indiquer localhost pour le modèle :** depuis un conteneur, il désigne le serveur Mattermost, pas votre ordinateur.",
          "**Laisser l’API Responses activée :** de nombreux serveurs locaux ne gèrent que Chat Completions ; désactivez **Use Responses API** ([dépannage](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)).",
          "**Oublier la limite de jetons :** réglez-la sur la fenêtre de contexte d’un modèle personnalisé.",
          "**Attendre des outils dans les canaux :** l’appel d’outils sur mention est désactivé par défaut.",
          "**Créer un second agent sans licence :** la limite y est d’un seul."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon le [guide de déploiement souverain](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md), le plugin ne contacte que les services que vous configurez et n’a aucun appel intégré vers d’autres services externes.** C’est la déclaration de l’éditeur.",
          "Les requêtes contiennent des éléments comme le nom du serveur, le nom de l’utilisateur et, dans un canal, les noms du canal et de l’équipe. Les conversations sont stockées dans votre base Mattermost. Par ailleurs, la [politique de confidentialité](https://mattermost.com/privacy-policy/) indique que Mattermost collecte une télémétrie limitée des produits auto-hébergés, sans contenu des messages."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Équipes sur un Mattermost auto-hébergé** qui veulent un assistant sur leur modèle.",
          "**Organisations sous licence** qui veulent agents en canaux, résumés et outils contrôlés.",
          "**Administrateurs** capables d’exploiter un serveur de modèles et de vérifier les destinataires des données."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Quand choisir autre chose",
        items: [
          "**Vous n’utilisez pas Mattermost :** voyez [Onyx](/fr/power-local-llm/onyx-review) ou [LangBot](/fr/power-local-llm/langbot-review).",
          "**Il vous faut des résumés de canaux sans licence payante :** le niveau gratuit ne les inclut pas.",
          "**Votre serveur est en 11.x :** passez d’abord à la 12.0.0."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence / prix",
          "Orientation"
        ],
        rows: [
          {
            Application: "[LangBot](/fr/power-local-llm/langbot-review)",
            Plateformes: "Linux, Mac, Windows",
            "Licence / prix": "Apache-2.0 / freemium",
            Orientation: "Bots pour messageries existantes"
          },
          {
            Application: "[Onyx](/fr/power-local-llm/onyx-review)",
            Plateformes: "Web, Linux",
            "Licence / prix": "MIT + EE / freemium",
            Orientation: "Recherche d’entreprise avec chat"
          },
          {
            Application: "[Open WebUI](/fr/local-llms/open-webui-review)",
            Plateformes: "Web, Mac, Windows, Linux",
            "Licence / prix": "Open WebUI License",
            Orientation: "Chat web pour vos modèles"
          }
        ],
        note: "Vérifiez la licence et le prix actuels de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Fonctionne-t-il sur un réseau isolé ?",
            a: "La documentation décrit un montage entièrement auto-hébergé, avec votre modèle et le fichier du plugin importé à la main."
          },
          {
            q: "Un agent voit-il des canaux que je ne vois pas ?",
            a: "Les outils s’exécutent en général avec les droits du demandeur ; les comptes de service et le mode de canal limité changent cela, voir la documentation MCP."
          },
          {
            q: "Peut-on connecter Claude Code ?",
            a: "Le serveur MCP intégré est prévu pour cela, mais le guide classe le point d’accès HTTP sous Enterprise."
          },
          {
            q: "Quelle base de données faut-il ?",
            a: "La base PostgreSQL de Mattermost ; la recherche sémantique exige aussi l’extension pgvector."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Mattermost Agents est un moyen maintenu d’amener un modèle auto-hébergé dans la messagerie d’équipe des organisations déjà sous Mattermost. Sans licence payante, il reste un assistant unique : comparez le tableau avec votre offre avant le déploiement, laissez la dictée désactivée si l’audio doit rester en interne et limitez l’accès aux réglages."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/mattermost/mattermost-plugin-agents#readme) et [version 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), lus le 1er janvier 2027.",
          "[Guide d’administration](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [fournisseurs](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [traitement des données](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [déploiement souverain](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) et [dictée](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).",
          "[Page produit](https://mattermost.com/platform/sovereign-ai/), [tarifs](https://mattermost.com/pricing/), [confidentialité](https://mattermost.com/privacy-policy/) et [conditions](https://mattermost.com/terms-of-use/).",
          "[Dépannage](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md), [guide utilisateur](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) et [prérequis serveur de Mattermost](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html), consultés le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis LangBot](/fr/power-local-llm/langbot-review) : bots pour messageries.",
          "[Avis Onyx](/fr/power-local-llm/onyx-review) : recherche d’entreprise et chat.",
          "[Avis Open WebUI](/fr/local-llms/open-webui-review) : chat web pour modèles locaux.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue des outils d’IA locale."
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
    title: "Reseña de Mattermost Agents: IA en tu chat de equipo",
    seoTitle: "Reseña de Mattermost Agents: IA en tu chat de equipo",
    intro: "Mattermost Agents es un plugin que añade agentes de IA a un servidor de chat de equipo [Mattermost](https://mattermost.com) autoalojado y puede usar un modelo que tú ejecutes. Esta reseña se basa en el repositorio de GitHub y su documentación, y en las páginas de producto, precios, términos y privacidad de Mattermost.",
    metaDescription: "Reseña de Mattermost Agents: agentes de IA en un chat de equipo autoalojado, también con tus modelos. Instalación, servidor, licencias y errores comunes.",
    twitterDescription: "Reseña de Mattermost Agents: agentes de IA en un chat de equipo autoalojado, también con tus modelos. Instalación, servidor, licencias y errores comunes.",
    audience: "Administradores de Mattermost que quieren agentes de IA con su propio modelo y necesitan saber qué incluye el nivel sin licencia.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña mattermost agents",
    targetKeywords: [
      "reseña mattermost agents",
      "plugin de ia mattermost",
      "mattermost copilot",
      "licencia mattermost agents",
      "mattermost ollama",
      "mattermost llm local",
      "requisitos mattermost agents"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mattermost Agents pone agentes de IA en el chat de equipo que alojas y, según el fabricante, puede funcionar por completo con tus propios modelos, incluso en una red aislada.** Sin licencia de pago tienes un agente al que escribes en privado; las menciones en canales y los resúmenes requieren un plan de pago.",
    quickAnswerTop: {
      es: {
        question: "¿Es gratis Mattermost Agents?",
        answer: "En parte: sin licencia tienes un agente al que escribes en privado, y más agentes, las menciones en canales y los resúmenes requieren una licencia de pago de Mattermost.",
        bullets: [
          "Necesita un servidor Mattermost versión 12.0.0 o posterior.",
          "Tú conectas el modelo: un proveedor en la nube o un servidor autoalojado compatible con OpenAI.",
          "Los planes de pago los cotiza el equipo comercial; la página de precios no muestra importes.",
          "Con un proveedor en la nube, lo que envías va a ese proveedor."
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
        label: "Antes de instalarlo",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Mattermost Agents?",
        anchor: "what-is-mattermost-agents"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Instalar y configurar Mattermost Agents",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Niveles de licencia y funciones",
        anchor: "license-levels"
      },
      {
        label: "Conectar un modelo local",
        anchor: "local-model"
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
        anchor: "data-flow"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Cuándo elegir otra opción",
        anchor: "who-should-not-use"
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
            text: "Mattermost Agents pone agentes de IA en un chat de equipo que alojas y te deja elegir el modelo."
          },
          {
            type: "plain-terms",
            text: "El administrador añade el plugin, conecta un modelo y crea un bot al que los compañeros escriben como a una persona."
          }
        ],
        items: [
          "Su punto fuerte: las herramientas suelen ejecutarse con los permisos de quien pregunta y puedes usar un modelo que tú alojes.",
          "Licencia: Apache-2.0, salvo la carpeta enterprise, con Mattermost Source Available License.",
          "Mantenimiento: la versión 2.16.0 salió el 17 de diciembre de 2026 y el cambio de código más reciente es del 18 de diciembre de 2026.",
          "Autor: Mattermost, Inc., Estados Unidos."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado Mattermost Agents. Base: la documentación del proyecto y las páginas de Mattermost, consultadas el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalarlo",
        content: [
          "**Revisa la versión del servidor, el nivel de licencia y a dónde envía datos cada servicio.**"
        ],
        items: [
          "Fácil de pasar por alto: los límites en [Niveles de licencia](#license-levels).",
          "Servidor: la versión 2.16.0 indica Mattermost Server 12.0.0 o posterior; un servidor 11.x debe actualizarse antes.",
          "El dictado es experimental, exige licencia Enterprise y, según la [guía de dictado](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md), el audio va del navegador a OpenAI o Azure OpenAI, aunque tu modelo de chat sea local.",
          "Cuidado: la [guía de administración](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) advierte que quienes tienen acceso de lectura y escritura a los ajustes de Agents pueden enviar lo que dicen los usuarios, incluidos mensajes privados, a un servicio que controlen.",
          "Alternativas: [Onyx](/es/power-local-llm/onyx-review) o [LangBot](/es/power-local-llm/langbot-review) si no usas Mattermost."
        ]
      },
      overview: {
        id: "what-is-mattermost-agents",
        title: "¿Qué es Mattermost Agents?",
        content: [
          "**Mattermost Agents (ID mattermost-ai) añade a un servidor Mattermost bots respaldados por un modelo de lenguaje.** Según el [README](https://github.com/mattermost/mattermost-plugin-agents#readme), se habla con un agente por mensaje directo, en un canal, en el panel Agents o en un espacio propio.",
          "Los agentes actúan con herramientas, incluido un servidor MCP de Mattermost al que también pueden conectarse clientes como Claude Code. El acceso depende de la licencia. La dirección mattermost.com/copilot lleva ahora a la página Sovereign AI de la empresa."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Es un plugin de servidor, no una app para tu equipo. Según la guía de administración, Mattermost Server puede traerlo preinstalado.**"
        ],
        columns: [
          "Opción",
          "Dirección"
        ],
        rows: [
          {
            "Opción": "Archivo del plugin",
            "Dirección": "[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)"
          },
          {
            "Opción": "Código fuente",
            "Dirección": "[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)"
          },
          {
            "Opción": "Web",
            "Dirección": "[mattermost.com](https://mattermost.com/platform/sovereign-ai/)"
          },
          {
            "Opción": "Precios",
            "Dirección": "[mattermost.com/pricing](https://mattermost.com/pricing/)"
          },
          {
            "Opción": "Privacidad",
            "Dirección": "[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)"
          }
        ],
        note: "Última versión: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). El archivo se sube en la System Console. Hay que configurar la Site URL; los datos se guardan en la base PostgreSQL de Mattermost."
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar Mattermost Agents",
        content: [
          "**Instala el plugin, conecta un modelo, crea un agente y pruébalo en un mensaje directo.**"
        ],
        numberedItems: [
          "Revisa **System Console > Plugins > Plugin Management**: Mattermost Server puede traer Agents preinstalado. Si no, descarga el `.tar.gz` desde las [publicaciones de GitHub](https://github.com/mattermost/mattermost-plugin-agents/releases) y súbelo.",
          "Define la **Site URL** en **System Console > Environment > Web Server**; sin ella el plugin no se activa.",
          "Abre **Agents > Settings > AI services**, añade un servicio e indica el nombre del modelo. Para un modelo local elige el tipo OpenAI Compatible.",
          "En la página **Agents**, crea un agente y elige un bot por defecto.",
          "Escribe al agente en privado; la pregunta «How many unread messages do I have?» muestra si las llamadas a herramientas funcionan."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**El plugin corre dentro de tu servidor Mattermost; un modelo local necesita además su propio hardware.**"
        ],
        items: [
          "**Servidor Mattermost:** versión 12.0.0 o posterior con PostgreSQL.",
          "**Tamaño del servidor:** los [requisitos de Mattermost](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html) indican 1 vCPU y 2 GB de RAM hasta 1.000 usuarios.",
          "**Compilaciones del plugin:** Linux y macOS (amd64, arm64) y Windows (amd64).",
          "**Modelo:** la memoria y la GPU dependen del modelo elegido; el proyecto no da cifras."
        ]
      },
      license: {
        id: "license-levels",
        title: "Niveles de licencia y funciones",
        content: [
          "**La [guía de administración](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) define cuatro niveles; sin licencia tienes un solo asistente.**"
        ],
        columns: [
          "Función",
          "Sin licencia",
          "Professional",
          "Enterprise",
          "Ent. Advanced"
        ],
        rows: [
          {
            "Función": "Agentes",
            "Sin licencia": "1",
            Professional: "3",
            Enterprise: "Ilimitados",
            "Ent. Advanced": "Ilimitados"
          },
          {
            "Función": "Servicios de modelos",
            "Sin licencia": "1",
            Professional: "1",
            Enterprise: "Varios",
            "Ent. Advanced": "Varios"
          },
          {
            "Función": "@mención en canales",
            "Sin licencia": "No",
            Professional: "Sí",
            Enterprise: "Sí",
            "Ent. Advanced": "Sí"
          },
          {
            "Función": "Resúmenes de hilos/canales",
            "Sin licencia": "No",
            Professional: "Sí",
            Enterprise: "Sí",
            "Ent. Advanced": "Sí"
          },
          {
            "Función": "Herramientas integradas",
            "Sin licencia": "Solo lectura",
            Professional: "Solo lectura",
            Enterprise: "Leer y escribir",
            "Ent. Advanced": "Leer y escribir"
          },
          {
            "Función": "Servidores MCP remotos",
            "Sin licencia": "No",
            Professional: "No",
            Enterprise: "Sí",
            "Ent. Advanced": "Sí"
          },
          {
            "Función": "Búsqueda semántica",
            "Sin licencia": "No",
            Professional: "No",
            Enterprise: "Sí",
            "Ent. Advanced": "Sí"
          }
        ],
        note: "Según la guía, una licencia Entry se comporta como Enterprise. Las cadenas de respaldo entre modelos y la respuesta automática en canales requieren Enterprise Advanced."
      },
      local: {
        id: "local-model",
        title: "Conectar un modelo local",
        content: [
          "**Ollama, vLLM y otros servidores compatibles con OpenAI se añaden como servicio «OpenAI Compatible», según la [guía de proveedores](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**"
        ],
        items: [
          "**URL de la API:** obligatoria, con puerto; para Ollama añade /v1 y deja la clave vacía.",
          "**Contenedores:** localhost es el contenedor o el host del servidor Mattermost, no tu ordenador.",
          "**Responses API:** activada por defecto; desactívala si el servidor solo admite Chat Completions, o las peticiones fallarán.",
          "**Límite de tokens:** no se detecta en modelos propios; ajústalo a tu ventana de contexto.",
          "**Llamadas a herramientas:** dependen del servidor y del modelo, pruébalas."
        ],
        callouts: [
          {
            type: "warning",
            text: "Un modelo de chat local no hace local todo lo demás. Los embeddings, la búsqueda web, los servidores MCP remotos y las herramientas del proveedor son servicios aparte. La [página de tratamiento de datos](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) recomienda alojarlos o desactivarlos si tus requisitos son estrictos."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Encontrar una decisión:** pide al agente qué se decidió sobre un lanzamiento y que enlace los mensajes.",
          "**Seguimiento de tareas:** pregunta por tus elementos de Jira que vencen esta semana (requiere un servidor MCP conectado).",
          "**Incidencia desde un hilo:** el agente abre un issue de GitHub para el error del hilo (requiere un servidor MCP conectado).",
          "**Ponerte al día:** pide el resumen de un canal desde ayer; la [guía de usuario](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) muestra estas peticiones y los resúmenes requieren licencia de pago."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Poner localhost para el modelo:** desde un contenedor apunta al propio servidor Mattermost, no a tu equipo.",
          "**Dejar activa la Responses API:** muchos servidores locales solo admiten Chat Completions; desactiva **Use Responses API** ([solución de problemas](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)).",
          "**Olvidar el límite de tokens:** ajústalo a la ventana de contexto de un modelo propio.",
          "**Esperar herramientas en canales:** las llamadas a herramientas por mención vienen desactivadas.",
          "**Crear un segundo agente sin licencia:** ahí el límite es uno."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Flujo de datos y privacidad",
        content: [
          "**La [guía de despliegue soberano](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) dice que el plugin solo contacta los servicios que configuras y no tiene llamadas integradas a otros servicios externos.** Es la declaración del fabricante.",
          "Las peticiones incluyen datos como el nombre del servidor, el nombre del usuario y, en canales, los del canal y el equipo. Las conversaciones se guardan en tu base de Mattermost. Aparte, la [política de privacidad](https://mattermost.com/privacy-policy/) indica que Mattermost recoge telemetría limitada de los productos autoalojados, sin el contenido de los mensajes."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos con Mattermost autoalojado** que quieren un asistente con su propio modelo.",
          "**Organizaciones con licencia** que necesitan agentes en canales, resúmenes y herramientas controladas.",
          "**Administradores** capaces de mantener un servidor de modelos y revisar quién recibe datos."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Cuándo elegir otra opción",
        items: [
          "**No usas Mattermost:** mira [Onyx](/es/power-local-llm/onyx-review) o [LangBot](/es/power-local-llm/langbot-review).",
          "**Necesitas resúmenes de canal sin licencia de pago:** el nivel gratuito no los incluye.",
          "**Tu servidor es 11.x:** actualiza primero a la 12.0.0."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia / precio",
          "Enfoque"
        ],
        rows: [
          {
            App: "[LangBot](/es/power-local-llm/langbot-review)",
            Plataformas: "Linux, Mac, Windows",
            "Licencia / precio": "Apache-2.0 / freemium",
            Enfoque: "Bots para apps de chat existentes"
          },
          {
            App: "[Onyx](/es/power-local-llm/onyx-review)",
            Plataformas: "Web, Linux",
            "Licencia / precio": "MIT + EE / freemium",
            Enfoque: "Búsqueda empresarial con chat"
          },
          {
            App: "[Open WebUI](/es/local-llms/open-webui-review)",
            Plataformas: "Web, Mac, Windows, Linux",
            "Licencia / precio": "Open WebUI License",
            Enfoque: "Chat web para tus modelos"
          }
        ],
        note: "Comprueba la licencia y el precio actuales de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona en una red aislada?",
            a: "La documentación describe un montaje totalmente autoalojado, con tu modelo y el archivo del plugin subido a mano."
          },
          {
            q: "¿Ven los agentes canales que yo no veo?",
            a: "Las herramientas suelen usar los permisos de quien pregunta; las cuentas de servicio y el modo de canal acotado cambian esto, véase la documentación MCP."
          },
          {
            q: "¿Puedo conectar Claude Code?",
            a: "El servidor MCP integrado es para eso, pero la guía sitúa el punto de acceso HTTP en Enterprise."
          },
          {
            q: "¿Qué base de datos necesita?",
            a: "La PostgreSQL de Mattermost; la búsqueda semántica necesita además la extensión pgvector."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Mattermost Agents es una forma mantenida de llevar un modelo autoalojado al chat de equipo de quienes ya usan Mattermost. Sin licencia de pago se queda en un asistente: compara la tabla con tu plan antes de desplegarlo, deja el dictado apagado si el audio no puede salir y limita quién edita los ajustes."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/mattermost/mattermost-plugin-agents#readme) y [versión 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), leídos el 1 de enero de 2027.",
          "[Guía de administración](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [proveedores](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [tratamiento de datos](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [despliegue soberano](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) y [dictado](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).",
          "[Página del producto](https://mattermost.com/platform/sovereign-ai/), [precios](https://mattermost.com/pricing/), [privacidad](https://mattermost.com/privacy-policy/) y [términos](https://mattermost.com/terms-of-use/).",
          "[Solución de problemas](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md), [guía de usuario](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) y [requisitos de servidor de Mattermost](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html), consultados el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de LangBot](/es/power-local-llm/langbot-review): bots para apps de chat.",
          "[Reseña de Onyx](/es/power-local-llm/onyx-review): búsqueda empresarial y chat.",
          "[Reseña de Open WebUI](/es/local-llms/open-webui-review): chat web para modelos locales.",
          "[Directorio de software LLM local](/es/directory): el catálogo de herramientas de IA local."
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
    title: "Análise do Mattermost Agents: IA no chat da sua equipe",
    seoTitle: "Análise do Mattermost Agents: IA no chat da sua equipe",
    intro: "O Mattermost Agents é um plugin que adiciona agentes de IA a um servidor de chat de equipe [Mattermost](https://mattermost.com) auto-hospedado e pode usar um modelo que você mesmo executa. Esta análise se baseia no repositório do GitHub e na documentação, além das páginas de produto, preços, termos e privacidade da Mattermost.",
    metaDescription: "Análise do Mattermost Agents: agentes de IA em um chat de equipe auto-hospedado, também com seus modelos. Instalação, servidor, licenças e erros comuns.",
    twitterDescription: "Análise do Mattermost Agents: agentes de IA em um chat de equipe auto-hospedado, também com seus modelos. Instalação, servidor, licenças e erros comuns.",
    audience: "Administradores do Mattermost que querem agentes de IA com modelo próprio e precisam saber o que o nível sem licença inclui.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mattermost agents análise",
    targetKeywords: [
      "mattermost agents análise",
      "plugin de ia mattermost",
      "mattermost copilot",
      "licença mattermost agents",
      "mattermost ollama",
      "mattermost llm local",
      "requisitos mattermost agents"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Mattermost Agents coloca agentes de IA no chat de equipe que você hospeda e, segundo o fabricante, pode rodar inteiramente com os seus próprios modelos, até em rede isolada.** Sem licença paga, há um agente que você aciona por mensagem direta; menções em canais e resumos exigem um plano pago.",
    quickAnswerTop: {
      pt: {
        question: "O Mattermost Agents é grátis?",
        answer: "Em parte: sem licença há um agente que você aciona por mensagem direta, e mais agentes, menções em canais e resumos exigem licença paga do Mattermost.",
        bullets: [
          "É preciso um servidor Mattermost na versão 12.0.0 ou mais recente.",
          "Você conecta o modelo: um provedor em nuvem ou um servidor próprio compatível com OpenAI.",
          "Os planos pagos são cotados pela equipe de vendas; a página de preços não mostra valores.",
          "Com um provedor em nuvem, o que você envia vai para esse provedor."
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
        label: "O que é o Mattermost Agents?",
        anchor: "what-is-mattermost-agents"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Instalar e configurar o Mattermost Agents",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Níveis de licença e recursos",
        anchor: "license-levels"
      },
      {
        label: "Ligar um modelo local",
        anchor: "local-model"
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
        anchor: "data-flow"
      },
      {
        label: "Para quem é",
        anchor: "who-should-use"
      },
      {
        label: "Quando escolher outra opção",
        anchor: "who-should-not-use"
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
            text: "O Mattermost Agents coloca agentes de IA em um chat de equipe que você hospeda e deixa você escolher o modelo."
          },
          {
            type: "plain-terms",
            text: "O administrador adiciona o plugin, liga um modelo e cria um bot que os colegas chamam como uma pessoa."
          }
        ],
        items: [
          "Seu ponto forte: as ferramentas em geral rodam com as permissões de quem pergunta, e você pode usar um modelo hospedado por você.",
          "Licença: Apache-2.0, exceto a pasta enterprise, sob a Mattermost Source Available License.",
          "Manutenção: a versão 2.16.0 saiu em 17 de dezembro de 2026 e a alteração de código mais recente é de 18 de dezembro de 2026.",
          "Autor: Mattermost, Inc., Estados Unidos."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum não instalou nem executou o Mattermost Agents. Base: a documentação do projeto e as páginas da Mattermost, lidas em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        content: [
          "**Confira a versão do servidor, o nível da licença e para onde cada serviço envia dados.**"
        ],
        items: [
          "Fácil de passar despercebido: os limites em [Níveis de licença](#license-levels).",
          "Servidor: a versão 2.16.0 informa Mattermost Server 12.0.0 ou superior; um servidor 11.x precisa ser atualizado antes.",
          "O ditado é experimental, exige licença Enterprise e, segundo o [guia de ditado](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md), o áudio vai do navegador à OpenAI ou ao Azure OpenAI, mesmo que o modelo de chat seja local.",
          "Cuidado: o [guia de administração](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) avisa que quem tem acesso de leitura e escrita às configurações do Agents pode enviar o que os usuários dizem, inclusive mensagens privadas, a um serviço sob seu controle.",
          "Alternativas: [Onyx](/pt/power-local-llm/onyx-review) ou [LangBot](/pt/power-local-llm/langbot-review) se você não usa Mattermost."
        ]
      },
      overview: {
        id: "what-is-mattermost-agents",
        title: "O que é o Mattermost Agents?",
        content: [
          "**O Mattermost Agents (ID mattermost-ai) adiciona a um servidor Mattermost bots movidos por um modelo de linguagem.** Segundo o [README](https://github.com/mattermost/mattermost-plugin-agents#readme), dá para falar com um agente por mensagem direta, em canal, no painel Agents ou em um espaço próprio.",
          "Os agentes agem por ferramentas, incluindo um servidor MCP do Mattermost ao qual clientes como o Claude Code também podem se conectar. O acesso depende da licença. O endereço mattermost.com/copilot hoje leva à página Sovereign AI da empresa."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**É um plugin de servidor, não um app para o seu computador. Segundo o guia de administração, o Mattermost Server pode trazê-lo pré-instalado.**"
        ],
        columns: [
          "Opção",
          "Endereço"
        ],
        rows: [
          {
            "Opção": "Arquivo do plugin",
            "Endereço": "[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)"
          },
          {
            "Opção": "Código-fonte",
            "Endereço": "[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)"
          },
          {
            "Opção": "Site",
            "Endereço": "[mattermost.com](https://mattermost.com/platform/sovereign-ai/)"
          },
          {
            "Opção": "Preços",
            "Endereço": "[mattermost.com/pricing](https://mattermost.com/pricing/)"
          },
          {
            "Opção": "Privacidade",
            "Endereço": "[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)"
          }
        ],
        note: "Versão mais recente: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). O arquivo é enviado no System Console. É preciso definir a Site URL; os dados ficam no banco PostgreSQL do Mattermost."
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o Mattermost Agents",
        content: [
          "**Instale o plugin, conecte um modelo, crie um agente e teste por mensagem direta.**"
        ],
        numberedItems: [
          "Veja **System Console > Plugins > Plugin Management**: o Mattermost Server pode vir com o Agents pré-instalado. Caso contrário, baixe o `.tar.gz` nos [lançamentos do GitHub](https://github.com/mattermost/mattermost-plugin-agents/releases) e envie o arquivo.",
          "Defina a **Site URL** em **System Console > Environment > Web Server**; sem ela o plugin não é ativado.",
          "Abra **Agents > Settings > AI services**, adicione um serviço e informe o nome do modelo. Para um modelo local, escolha o tipo OpenAI Compatible.",
          "Na página **Agents**, crie um agente e escolha um bot padrão.",
          "Escreva ao agente por mensagem direta; a pergunta “How many unread messages do I have?” mostra se a chamada de ferramentas funciona."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O plugin roda dentro do seu servidor Mattermost; um modelo local precisa também do próprio hardware.**"
        ],
        items: [
          "**Servidor Mattermost:** versão 12.0.0 ou mais recente com PostgreSQL.",
          "**Tamanho do servidor:** os [requisitos do Mattermost](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html) indicam 1 vCPU e 2 GB de RAM para até 1.000 usuários.",
          "**Builds do plugin:** Linux e macOS (amd64, arm64) e Windows (amd64).",
          "**Modelo:** memória e GPU dependem do modelo escolhido; o projeto não informa valores."
        ]
      },
      license: {
        id: "license-levels",
        title: "Níveis de licença e recursos",
        content: [
          "**O [guia de administração](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) traz quatro níveis; sem licença há um único assistente.**"
        ],
        columns: [
          "Recurso",
          "Sem licença",
          "Professional",
          "Enterprise",
          "Ent. Advanced"
        ],
        rows: [
          {
            Recurso: "Agentes",
            "Sem licença": "1",
            Professional: "3",
            Enterprise: "Ilimitados",
            "Ent. Advanced": "Ilimitados"
          },
          {
            Recurso: "Serviços de modelo",
            "Sem licença": "1",
            Professional: "1",
            Enterprise: "Vários",
            "Ent. Advanced": "Vários"
          },
          {
            Recurso: "@menção em canais",
            "Sem licença": "Não",
            Professional: "Sim",
            Enterprise: "Sim",
            "Ent. Advanced": "Sim"
          },
          {
            Recurso: "Resumos de conversas",
            "Sem licença": "Não",
            Professional: "Sim",
            Enterprise: "Sim",
            "Ent. Advanced": "Sim"
          },
          {
            Recurso: "Ferramentas embutidas",
            "Sem licença": "Só leitura",
            Professional: "Só leitura",
            Enterprise: "Ler e escrever",
            "Ent. Advanced": "Ler e escrever"
          },
          {
            Recurso: "Servidores MCP remotos",
            "Sem licença": "Não",
            Professional: "Não",
            Enterprise: "Sim",
            "Ent. Advanced": "Sim"
          },
          {
            Recurso: "Busca semântica",
            "Sem licença": "Não",
            Professional: "Não",
            Enterprise: "Sim",
            "Ent. Advanced": "Sim"
          }
        ],
        note: "Segundo o guia, uma licença Entry se comporta como Enterprise. Cadeias de reserva entre modelos e resposta automática em canais exigem Enterprise Advanced."
      },
      local: {
        id: "local-model",
        title: "Ligar um modelo local",
        content: [
          "**Ollama, vLLM e outros servidores compatíveis com OpenAI são cadastrados como serviço \"OpenAI Compatible\", segundo o [guia de provedores](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**"
        ],
        items: [
          "**URL da API:** obrigatória, com porta; no Ollama, acrescente /v1 e deixe a chave vazia.",
          "**Contêineres:** localhost é o contêiner ou host do servidor Mattermost, não o seu computador.",
          "**Responses API:** ativada por padrão; desative em servidores que só aceitam Chat Completions, ou os pedidos falham.",
          "**Limite de tokens:** não é detectado em modelos próprios; ajuste à sua janela de contexto.",
          "**Chamada de ferramentas:** depende do servidor e do modelo, então teste."
        ],
        callouts: [
          {
            type: "warning",
            text: "Um modelo de chat local não torna tudo local. Embeddings, busca na web, servidores MCP remotos e ferramentas do provedor são serviços separados. A [página de tratamento de dados](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) recomenda hospedar ou desligar cada um em caso de exigências rígidas."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Achar uma decisão:** peça ao agente o que foi decidido sobre um lançamento, com os links das mensagens.",
          "**Acompanhar tarefas:** pergunte pelos itens do Jira que vencem nesta semana (exige um servidor MCP conectado).",
          "**Issue a partir de uma conversa:** o agente abre uma issue no GitHub para o bug citado (exige um servidor MCP conectado).",
          "**Ficar em dia:** peça o resumo de um canal desde ontem; o [guia do usuário](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) mostra esses pedidos, e resumos exigem licença paga."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar localhost para o modelo:** a partir de um contêiner, ele aponta para o próprio servidor Mattermost, não para o seu computador.",
          "**Deixar a Responses API ligada:** muitos servidores locais só aceitam Chat Completions; desligue **Use Responses API** ([solução de problemas](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)).",
          "**Esquecer o limite de tokens:** ajuste-o à janela de contexto de um modelo próprio.",
          "**Esperar ferramentas nos canais:** a chamada de ferramentas por menção vem desligada.",
          "**Criar um segundo agente sem licença:** nesse nível o limite é um."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O [guia de implantação soberana](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) diz que o plugin só contata os serviços que você configura e não tem chamadas embutidas a outros serviços externos.** É a declaração do fabricante.",
          "Os pedidos levam dados como o nome do servidor, o nome do usuário e, em canais, os do canal e da equipe. As conversas ficam no seu banco do Mattermost. Separadamente, a [política de privacidade](https://mattermost.com/privacy-policy/) diz que a Mattermost coleta telemetria limitada de produtos auto-hospedados, sem o conteúdo das mensagens."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Equipes com Mattermost auto-hospedado** que querem um assistente no próprio modelo.",
          "**Organizações licenciadas** que precisam de agentes em canais, resumos e ferramentas controladas.",
          "**Administradores** capazes de manter um servidor de modelos e checar quem recebe dados."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Quando escolher outra opção",
        items: [
          "**Você não usa o Mattermost:** veja o [Onyx](/pt/power-local-llm/onyx-review) ou o [LangBot](/pt/power-local-llm/langbot-review).",
          "**Você precisa de resumos de canal sem licença paga:** o nível gratuito não os inclui.",
          "**Seu servidor é 11.x:** atualize primeiro para a 12.0.0."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença / preço",
          "Foco"
        ],
        rows: [
          {
            App: "[LangBot](/pt/power-local-llm/langbot-review)",
            Plataformas: "Linux, Mac, Windows",
            "Licença / preço": "Apache-2.0 / freemium",
            Foco: "Bots para apps de chat já usados"
          },
          {
            App: "[Onyx](/pt/power-local-llm/onyx-review)",
            Plataformas: "Web, Linux",
            "Licença / preço": "MIT + EE / freemium",
            Foco: "Busca empresarial com chat"
          },
          {
            App: "[Open WebUI](/pt/local-llms/open-webui-review)",
            Plataformas: "Web, Mac, Windows, Linux",
            "Licença / preço": "Open WebUI License",
            Foco: "Chat web para seus modelos"
          }
        ],
        note: "Confira a licença e o preço atuais de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Funciona em rede isolada?",
            a: "A documentação descreve uma montagem totalmente auto-hospedada, com seu modelo e o arquivo do plugin enviado à mão."
          },
          {
            q: "Os agentes veem canais que eu não vejo?",
            a: "As ferramentas em geral usam as permissões de quem pergunta; contas de serviço e o modo de canal restrito mudam isso, veja a documentação de MCP."
          },
          {
            q: "Posso conectar o Claude Code?",
            a: "O servidor MCP embutido serve para isso, mas o guia coloca o endpoint HTTP no Enterprise."
          },
          {
            q: "Qual banco de dados é necessário?",
            a: "O PostgreSQL do Mattermost; a busca semântica exige ainda a extensão pgvector."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Mattermost Agents é um jeito mantido de levar um modelo auto-hospedado ao chat da equipe para quem já usa Mattermost. Sem licença paga, é um assistente só: compare a tabela com seu plano antes de implantar, deixe o ditado desligado se o áudio não puder sair e limite quem edita as configurações."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/mattermost/mattermost-plugin-agents#readme) e [versão 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), lidos em 1º de janeiro de 2027.",
          "[Guia de administração](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [provedores](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [tratamento de dados](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [implantação soberana](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) e [ditado](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).",
          "[Página do produto](https://mattermost.com/platform/sovereign-ai/), [preços](https://mattermost.com/pricing/), [privacidade](https://mattermost.com/privacy-policy/) e [termos](https://mattermost.com/terms-of-use/).",
          "[Solução de problemas](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md), [guia do usuário](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) e [requisitos de servidor do Mattermost](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html), lidos em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do LangBot](/pt/power-local-llm/langbot-review): bots para apps de chat.",
          "[Análise do Onyx](/pt/power-local-llm/onyx-review): busca empresarial e chat.",
          "[Análise do Open WebUI](/pt/local-llms/open-webui-review): chat web para modelos locais.",
          "[Diretório de software LLM local](/pt/directory): o catálogo de ferramentas de IA local."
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
    title: "Mattermost Agentsレビュー：社内チャットのAI",
    seoTitle: "Mattermost Agentsレビュー：社内チャットのAI",
    intro: "Mattermost Agentsは、自社で運用する[Mattermost](https://mattermost.com)のチームチャットサーバーにAIエージェントを追加するプラグインで、自分で動かすモデルも使えます。このレビューはGitHubリポジトリとドキュメント、Mattermostの製品・料金・利用規約・プライバシーの各ページに基づきます。",
    metaDescription: "Mattermost Agentsレビュー。自社運用のチームチャットにAIエージェントを追加し、自前のモデルでも動かせます。導入手順、サーバー要件、ライセンス区分、よくある間違いを解説。",
    twitterDescription: "Mattermost Agentsレビュー。自社運用のチームチャットにAIエージェントを追加し、自前のモデルでも動かせます。導入手順、サーバー要件、ライセンス区分、よくある間違いを解説。",
    audience: "Mattermostを運用し、自前のモデルでAIエージェントを使いたい管理者で、無料の範囲を知りたい人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mattermost agents レビュー",
    targetKeywords: [
      "mattermost agents レビュー",
      "mattermost ai プラグイン",
      "mattermost copilot",
      "mattermost agents ライセンス",
      "mattermost ollama",
      "mattermost ローカルllm",
      "mattermost agents 要件"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mattermost Agentsは、自社で運用するチームチャットにAIエージェントを追加し、開発元によると自前のモデルだけで、隔離されたネットワークでも動かせます。** 有料ライセンスがない場合は、ダイレクトメッセージで使うエージェントが1つです。チャンネルでのメンションや要約には有料プランが必要です。",
    quickAnswerTop: {
      ja: {
        question: "Mattermost Agentsは無料ですか？",
        answer: "一部は無料です。ライセンスなしではダイレクトメッセージ用のエージェントが1つ使え、追加のエージェント、チャンネルでのメンション、要約にはMattermostの有料ライセンスが必要です。",
        bullets: [
          "Mattermostサーバーのバージョン12.0.0以降が必要です。",
          "モデルは自分で接続します。クラウド事業者か、自社運用のOpenAI互換サーバーです。",
          "有料プランは営業窓口での見積もりで、料金ページに価格はありません。",
          "クラウド事業者を使う場合、送った内容はその事業者に渡ります。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認事項",
        anchor: "before-you-install"
      },
      {
        label: "Mattermost Agentsとは",
        anchor: "what-is-mattermost-agents"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Mattermost Agentsの導入手順",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware-requirements"
      },
      {
        label: "ライセンス区分ごとの機能",
        anchor: "license-levels"
      },
      {
        label: "ローカルモデルの接続",
        anchor: "local-model"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "data-flow"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "ほかを選んだほうがよい人",
        anchor: "who-should-not-use"
      },
      {
        label: "競合と代替",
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
            text: "Mattermost Agentsは、自社運用のチームチャットにAIエージェントを置き、背後のモデルを選べる仕組みです。"
          },
          {
            type: "plain-terms",
            text: "管理者がプラグインを入れてモデルを接続し、同僚が人に話しかけるように使えるボットを作ります。"
          }
        ],
        items: [
          "強みは、ツールが原則として依頼した人の権限で動き、自社で運用するモデルを使えることです。",
          "ライセンス：Apache-2.0。ただしenterpriseディレクトリはMattermost Source Available Licenseです。",
          "開発状況：2.16.0は2026年12月17日公開で、最新のコード変更は2026年12月18日です。",
          "開発元：Mattermost, Inc.（米国）。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では試していません。PromptQuorumはMattermost Agentsをインストールも実行もしていません。根拠は2027年1月1日に読んだプロジェクトのドキュメントとMattermostのページです。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認事項",
        content: [
          "**サーバーのバージョン、ライセンス区分、各サービスの送信先を確認してください。**"
        ],
        items: [
          "見落としやすい点：[ライセンス区分](#license-levels)の制限。",
          "サーバー：2.16.0はMattermost Server 12.0.0以上が対象です。11.x系は先に更新が必要です。",
          "音声入力は実験的機能でEnterpriseライセンスが必要です。[音声入力ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)によると、チャットのモデルがローカルでも音声はブラウザからOpenAIかAzure OpenAIに送られます。",
          "注意：[管理ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)は、Agents設定の読み書き権限を持つ人が、非公開メッセージを含む利用者の発言を自分の管理するサービスに送れると警告しています。",
          "代替：Mattermostを使わないなら[Onyx](/ja/power-local-llm/onyx-review)や[LangBot](/ja/power-local-llm/langbot-review)。"
        ]
      },
      overview: {
        id: "what-is-mattermost-agents",
        title: "Mattermost Agentsとは",
        content: [
          "**Mattermost Agents（プラグインID mattermost-ai）は、大規模言語モデルを使うボットをMattermostサーバーに追加します。** [README](https://github.com/mattermost/mattermost-plugin-agents#readme)によると、ダイレクトメッセージ、チャンネル、Agentsパネル、専用画面で対話できます。",
          "エージェントはツールを通じて動き、内蔵のMattermost MCPサーバーにはClaude Codeなどの外部クライアントも接続できます。使える範囲はライセンス次第です。mattermost.com/copilotは現在、同社のSovereign AIページに移動します。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**自分のPCに入れるアプリではなく、サーバー用プラグインです。管理ガイドによると、Mattermost Serverに同梱されている場合があります。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "プラグインファイル",
            "入手先": "[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)"
          },
          {
            "項目": "公式サイト",
            "入手先": "[mattermost.com](https://mattermost.com/platform/sovereign-ai/)"
          },
          {
            "項目": "料金",
            "入手先": "[mattermost.com/pricing](https://mattermost.com/pricing/)"
          },
          {
            "項目": "プライバシー",
            "入手先": "[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)"
          }
        ],
        note: "最新版：[2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)。ファイルはSystem Consoleでアップロードします。Site URLの設定も必要で、データはMattermostのPostgreSQLに保存されます。"
      },
      setup: {
        id: "setup",
        title: "Mattermost Agentsの導入手順",
        content: [
          "**プラグインを入れ、モデルを接続し、エージェントを1つ作ってダイレクトメッセージで確認します。**"
        ],
        numberedItems: [
          "**System Console > Plugins > Plugin Management**を確認します。Mattermost ServerにはAgentsが最初から入っている場合があります。なければ[GitHubのリリース](https://github.com/mattermost/mattermost-plugin-agents/releases)から`.tar.gz`を取得してアップロードします。",
          "**System Console > Environment > Web Server**で**Site URL**を設定します。未設定ではプラグインが有効になりません。",
          "**Agents > Settings > AI services**でサービスを追加し、モデル名を入力します。ローカルモデルはOpenAI Compatibleを選びます。",
          "**Agents**ページでエージェントを作成し、既定のボットを選びます。",
          "エージェントにダイレクトメッセージを送ります。「How many unread messages do I have?」と聞くと、ツール呼び出しが動くか確認できます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "動作環境",
        content: [
          "**プラグインはMattermostサーバー内で動きます。ローカルモデルには別途ハードウェアが必要です。**"
        ],
        items: [
          "**Mattermost Server：** 12.0.0以降とPostgreSQL。",
          "**サーバー規模：** [Mattermostの要件](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html)では、1,000ユーザーまで1 vCPUと2 GB RAMです。",
          "**プラグインのビルド：** LinuxとmacOS（amd64、arm64）、Windows（amd64）。",
          "**モデル：** 必要なメモリやGPUは選ぶモデルによります。プロジェクトは数値を示していません。"
        ]
      },
      license: {
        id: "license-levels",
        title: "ライセンス区分ごとの機能",
        content: [
          "**[管理ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements)は4区分を示しています。ライセンスなしで使えるのはアシスタント1体です。**"
        ],
        columns: [
          "機能",
          "ライセンスなし",
          "Professional",
          "Enterprise",
          "Ent. Advanced"
        ],
        rows: [
          {
            "機能": "エージェント数",
            "ライセンスなし": "1",
            Professional: "3",
            Enterprise: "無制限",
            "Ent. Advanced": "無制限"
          },
          {
            "機能": "モデル接続数",
            "ライセンスなし": "1",
            Professional: "1",
            Enterprise: "複数",
            "Ent. Advanced": "複数"
          },
          {
            "機能": "チャンネルで@指定",
            "ライセンスなし": "不可",
            Professional: "可",
            Enterprise: "可",
            "Ent. Advanced": "可"
          },
          {
            "機能": "スレッド要約",
            "ライセンスなし": "不可",
            Professional: "可",
            Enterprise: "可",
            "Ent. Advanced": "可"
          },
          {
            "機能": "内蔵ツール",
            "ライセンスなし": "読取のみ",
            Professional: "読取のみ",
            Enterprise: "読取と書込",
            "Ent. Advanced": "読取と書込"
          },
          {
            "機能": "外部MCPサーバー",
            "ライセンスなし": "不可",
            Professional: "不可",
            Enterprise: "可",
            "Ent. Advanced": "可"
          },
          {
            "機能": "意味検索",
            "ライセンスなし": "不可",
            Professional: "不可",
            Enterprise: "可",
            "Ent. Advanced": "可"
          }
        ],
        note: "ガイドによると、EntryライセンスはEnterpriseと同じ扱いです。モデルの代替切替とチャンネル自動返信はEnterprise Advancedが必要です。"
      },
      local: {
        id: "local-model",
        title: "ローカルモデルの接続",
        content: [
          "**[プロバイダーガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)によると、Ollama、vLLMなどOpenAI互換サーバーは「OpenAI Compatible」サービスとして追加します。**"
        ],
        items: [
          "**API URL：** ポート番号を含めて必須。Ollamaは/v1を付け、APIキーは空欄にします。",
          "**コンテナ：** localhostはあなたのPCではなく、Mattermostサーバーのコンテナやホストを指します。",
          "**Responses API：** 初期状態でオン。Chat Completionsのみのサーバーではオフにしないと失敗します。",
          "**トークン上限：** 独自モデルは自動検出されないため、コンテキスト長に合わせて設定します。",
          "**ツール呼び出し：** 対応はサーバーとモデルによるため、試してください。"
        ],
        callouts: [
          {
            type: "warning",
            text: "チャットのモデルがローカルでも、すべてがローカルになるわけではありません。埋め込み、ウェブ検索、外部MCPサーバー、事業者側ツールは別のサービスです。[データ取り扱いのページ](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)は、厳しい要件では各サービスを自前運用するか無効にするよう勧めています。"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**決定事項を探す：** ある発表について何が決まったかを調べ、投稿へのリンクを出させます。",
          "**課題の確認：** 今週期限のJiraの項目を尋ねます（接続したMCPサーバーが必要）。",
          "**スレッドから起票：** スレッドの不具合についてGitHubのIssueを作らせます（接続したMCPサーバーが必要）。",
          "**追いつく：** 昨日以降のチャンネルの要約を頼みます。[ユーザーガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md)にこうした依頼例があり、要約には有料ライセンスが必要です。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**モデルにlocalhostを指定する：** コンテナからは自分のPCではなくMattermostサーバー自身を指します。",
          "**Responses APIをオンのままにする：** Chat Completionsしか対応しないローカルサーバーも多いため、**Use Responses API**をオフにします（[トラブルシューティング](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)）。",
          "**トークン上限を設定しない：** 独自モデルはコンテキストウィンドウに合わせて指定します。",
          "**チャンネルでツールが動くと考える：** メンション時のツール呼び出しは標準でオフです。",
          "**無料版で2つ目のエージェントを作る：** ライセンスなしの上限は1つです。"
        ]
      },
      privacy: {
        id: "data-flow",
        title: "データの流れとプライバシー",
        content: [
          "**[自律運用ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)は、プラグインは設定したサービスにのみ接続し、他の外部サービスへの組み込み通信はないとしています。** これは開発元の説明です。",
          "チャットの要求には、サーバー名や利用者名、チャンネルではチャンネル名とチーム名などが含まれます。会話はMattermostのデータベースに保存されます。これとは別に、[プライバシーポリシー](https://mattermost.com/privacy-policy/)は、自社運用製品からメッセージ内容を含まない限定的なテレメトリーを収集するとしています。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**自社運用のMattermostを使うチーム**で、自前モデルのアシスタントが欲しい場合。",
          "**ライセンスのある組織**で、チャンネルでの利用、要約、ツール管理が必要な場合。",
          "**管理者**で、モデルサーバーを運用し、データの送り先を確認できる場合。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ほかを選んだほうがよい人",
        items: [
          "**Mattermostを使っていない人：** [Onyx](/ja/power-local-llm/onyx-review)や[LangBot](/ja/power-local-llm/langbot-review)を検討してください。",
          "**有料ライセンスなしでチャンネル要約が必要な人：** 無料の区分には含まれません。",
          "**サーバーが11.xの人：** 先に12.0.0へ更新してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス／価格",
          "特徴"
        ],
        rows: [
          {
            "アプリ": "[LangBot](/ja/power-local-llm/langbot-review)",
            "対応環境": "Linux, Mac, Windows",
            "ライセンス／価格": "Apache-2.0 / freemium",
            "特徴": "既存チャットアプリ向けボット"
          },
          {
            "アプリ": "[Onyx](/ja/power-local-llm/onyx-review)",
            "対応環境": "Web, Linux",
            "ライセンス／価格": "MIT + EE / freemium",
            "特徴": "社内検索とチャット"
          },
          {
            "アプリ": "[Open WebUI](/ja/local-llms/open-webui-review)",
            "対応環境": "Web, Mac, Windows, Linux",
            "ライセンス／価格": "Open WebUI License",
            "特徴": "自分のモデル向けWeb画面"
          }
        ],
        note: "各プロジェクトの最新のライセンスと料金を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "閉域網で使えますか？",
            a: "ドキュメントは、自前モデルとファイルの手動アップロードによる完全自社運用の構成を説明しています。"
          },
          {
            q: "自分が見られないチャンネルをエージェントは見ますか？",
            a: "ツールは原則として依頼者の権限で動きます。サービスアカウントや限定チャンネルモードでは変わるため、MCPの資料を確認してください。"
          },
          {
            q: "Claude Codeから接続できますか？",
            a: "内蔵MCPサーバーはそのためのものですが、ガイドはHTTPエンドポイントをEnterpriseに分類しています。"
          },
          {
            q: "必要なデータベースは？",
            a: "MattermostのPostgreSQLです。意味検索にはpgvector拡張も必要です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Mattermost Agentsは、すでにMattermostを使う組織が自前モデルをチームチャットに持ち込める、保守が続く手段です。有料ライセンスがなければアシスタント1体にとどまります。展開前に表と契約区分を照らし合わせ、音声を社外に出せないなら音声入力は無効のままにし、設定を編集できる人を絞ってください。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/mattermost/mattermost-plugin-agents#readme)、[リリース2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)（2027年1月1日閲覧）。",
          "[管理ガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)、[プロバイダーガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)、[データ取り扱い](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)、[自律運用](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)、[音声入力](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)。",
          "[製品ページ](https://mattermost.com/platform/sovereign-ai/)、[料金](https://mattermost.com/pricing/)、[プライバシーポリシー](https://mattermost.com/privacy-policy/)、[利用規約](https://mattermost.com/terms-of-use/)。",
          "[トラブルシューティング](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)、[ユーザーガイド](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md)、[Mattermostのサーバー要件](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html)（2027年1月1日閲覧）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LangBotレビュー](/ja/power-local-llm/langbot-review)：チャットアプリ向けボット。",
          "[Onyxレビュー](/ja/power-local-llm/onyx-review)：社内検索とチャット。",
          "[Open WebUIレビュー](/ja/local-llms/open-webui-review)：ローカルモデル向けWebチャット。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールのカタログ。"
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
    title: "Mattermost Agents 评测：团队聊天中的AI",
    seoTitle: "Mattermost Agents 评测：团队聊天中的AI",
    intro: "Mattermost Agents 是一款插件，可为自托管的 [Mattermost](https://mattermost.com) 团队聊天服务器添加 AI 代理，并可使用你自己运行的模型。本文依据 GitHub 仓库及其文档，以及 Mattermost 的产品、价格、条款和隐私页面撰写。",
    metaDescription: "Mattermost Agents 评测：在自托管团队聊天中加入 AI 代理，也可使用自有模型运行。本文介绍安装步骤、服务器要求、许可证级别以及使用中的常见错误。",
    twitterDescription: "Mattermost Agents 评测：在自托管团队聊天中加入 AI 代理，也可使用自有模型运行。本文介绍安装步骤、服务器要求、许可证级别以及使用中的常见错误。",
    audience: "运行 Mattermost、希望用自有模型部署 AI 代理、需要了解免费范围的管理员。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mattermost agents 评测",
    targetKeywords: [
      "mattermost agents 评测",
      "mattermost ai 插件",
      "mattermost copilot",
      "mattermost agents 许可证",
      "mattermost ollama",
      "mattermost 本地 llm",
      "mattermost agents 要求"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mattermost Agents 把 AI 代理加入你自托管的团队聊天；据开发方称，它可以完全使用你自己的模型运行，甚至在隔离网络中。** 没有付费许可证时只有一个可私聊的代理；在频道中 @ 提及和摘要功能需要付费方案。",
    quickAnswerTop: {
      zh: {
        question: "Mattermost Agents 免费吗？",
        answer: "部分免费：没有许可证时可使用一个可私聊的代理；更多代理、频道提及和摘要功能需要付费的 Mattermost 许可证。",
        bullets: [
          "需要 Mattermost Server 12.0.0 或更高版本。",
          "模型由你接入：云端服务商，或自托管的 OpenAI 兼容服务器。",
          "付费方案需向 Mattermost 销售询价，价格页面没有标价。",
          "使用云端服务商时，发送的内容会传给该服务商。"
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
        label: "安装之前",
        anchor: "before-you-install"
      },
      {
        label: "Mattermost Agents 是什么？",
        anchor: "what-is-mattermost-agents"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Mattermost Agents 安装与设置",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "各许可证级别的功能",
        anchor: "license-levels"
      },
      {
        label: "接入本地模型",
        anchor: "local-model"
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
        anchor: "data-flow"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "哪些人应另选工具",
        anchor: "who-should-not-use"
      },
      {
        label: "同类与替代工具",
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
            text: "Mattermost Agents 把 AI 代理放进你自托管的团队聊天，并让你选择背后的模型。"
          },
          {
            type: "plain-terms",
            text: "管理员添加插件、接入模型并创建机器人，同事像和人聊天一样使用它。"
          }
        ],
        items: [
          "它的长处：工具通常以提问者的权限运行，并可使用你自托管的模型。",
          "许可证：Apache-2.0；enterprise 目录除外，该目录采用 Mattermost Source Available License。",
          "维护情况：2.16.0 版于 2026 年 12 月 17 日发布，最新代码改动为 2026 年 12 月 18 日。",
          "开发方：美国 Mattermost, Inc.。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机试用：PromptQuorum 未安装或运行过 Mattermost Agents。依据为 2027 年 1 月 1 日阅读的项目文档和 Mattermost 页面。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装之前",
        content: [
          "**请核对服务器版本、许可证级别以及各项服务的数据去向。**"
        ],
        items: [
          "容易忽略：[许可证级别](#license-levels)中的限制。",
          "服务器：2.16.0 版要求 Mattermost Server 12.0.0 或更高，11.x 服务器需先升级。",
          "听写是实验功能，需要 Enterprise 许可证；据[听写指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)，即使聊天模型在本地，音频也会从浏览器传到 OpenAI 或 Azure OpenAI。",
          "注意：[管理指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)警告，拥有 Agents 设置读写权限的人可以把用户所说的内容（包括私信）发送到其控制的服务。",
          "替代方案：如不使用 Mattermost，可看 [Onyx](/zh/power-local-llm/onyx-review) 或 [LangBot](/zh/power-local-llm/langbot-review)。"
        ]
      },
      overview: {
        id: "what-is-mattermost-agents",
        title: "Mattermost Agents 是什么？",
        content: [
          "**Mattermost Agents（插件 ID 为 mattermost-ai）为 Mattermost 服务器添加由大语言模型驱动的机器人。** [README](https://github.com/mattermost/mattermost-plugin-agents#readme) 称可在私信、频道、Agents 侧栏或独立工作区中与代理对话。",
          "代理通过工具行动，其中内置的 Mattermost MCP 服务器也可供 Claude Code 等外部客户端连接。可用范围取决于许可证。mattermost.com/copilot 现在跳转到该公司的 Sovereign AI 页面。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**它是服务器插件，不是装在个人电脑上的应用。管理指南称 Mattermost Server 可能已预装它。**"
        ],
        columns: [
          "项目",
          "地址"
        ],
        rows: [
          {
            "项目": "插件文件",
            "地址": "[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)"
          },
          {
            "项目": "源代码",
            "地址": "[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)"
          },
          {
            "项目": "官网",
            "地址": "[mattermost.com](https://mattermost.com/platform/sovereign-ai/)"
          },
          {
            "项目": "价格",
            "地址": "[mattermost.com/pricing](https://mattermost.com/pricing/)"
          },
          {
            "项目": "隐私政策",
            "地址": "[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)"
          }
        ],
        note: "最新版本：[2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)。文件在 System Console 上传。还需设置 Site URL，数据存放在 Mattermost 的 PostgreSQL 数据库中。"
      },
      setup: {
        id: "setup",
        title: "Mattermost Agents 安装与设置",
        content: [
          "**安装插件，接入模型，创建一个代理，并通过私信测试。**"
        ],
        numberedItems: [
          "查看 **System Console > Plugins > Plugin Management**，Mattermost Server 可能已预装 Agents。否则从 [GitHub 发布页](https://github.com/mattermost/mattermost-plugin-agents/releases)下载 `.tar.gz` 并上传。",
          "在 **System Console > Environment > Web Server** 中设置 **Site URL**；未设置则插件无法启用。",
          "打开 **Agents > Settings > AI services**，添加服务并填写模型名称。本地模型选择 OpenAI Compatible 类型。",
          "在 **Agents** 页面创建代理，并选择默认机器人。",
          "给代理发私信；问 “How many unread messages do I have?” 即可看出工具调用是否正常。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**插件运行在你的 Mattermost Server 内；本地模型还需要自己的硬件。**"
        ],
        items: [
          "**Mattermost Server：**12.0.0 或更高版本，配合 PostgreSQL。",
          "**服务器规模：**[Mattermost 硬件要求](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html)给出 1,000 用户以内为 1 vCPU 和 2 GB 内存。",
          "**插件构建：**Linux 和 macOS（amd64、arm64）以及 Windows（amd64）。",
          "**模型：**内存和 GPU 需求取决于所选模型，项目没有给出数值。"
        ]
      },
      license: {
        id: "license-levels",
        title: "各许可证级别的功能",
        content: [
          "**[管理指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements)列出四个级别；无许可证时只有一个助手。**"
        ],
        columns: [
          "功能",
          "无许可证",
          "Professional",
          "Enterprise",
          "Ent. Advanced"
        ],
        rows: [
          {
            "功能": "代理数量",
            "无许可证": "1",
            Professional: "3",
            Enterprise: "不限",
            "Ent. Advanced": "不限"
          },
          {
            "功能": "模型服务",
            "无许可证": "1",
            Professional: "1",
            Enterprise: "多个",
            "Ent. Advanced": "多个"
          },
          {
            "功能": "频道中 @提及",
            "无许可证": "不可用",
            Professional: "可用",
            Enterprise: "可用",
            "Ent. Advanced": "可用"
          },
          {
            "功能": "会话与频道摘要",
            "无许可证": "不可用",
            Professional: "可用",
            Enterprise: "可用",
            "Ent. Advanced": "可用"
          },
          {
            "功能": "内置 Mattermost 工具",
            "无许可证": "只读",
            Professional: "只读",
            Enterprise: "读写",
            "Ent. Advanced": "读写"
          },
          {
            "功能": "远程 MCP 服务器",
            "无许可证": "不可用",
            Professional: "不可用",
            Enterprise: "可用",
            "Ent. Advanced": "可用"
          },
          {
            "功能": "语义搜索",
            "无许可证": "不可用",
            Professional: "不可用",
            Enterprise: "可用",
            "Ent. Advanced": "可用"
          }
        ],
        note: "指南称 Entry 许可证按 Enterprise 处理。模型备用链和频道自动回复需要 Enterprise Advanced。"
      },
      local: {
        id: "local-model",
        title: "接入本地模型",
        content: [
          "**据[提供商指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)，Ollama、vLLM 等 OpenAI 兼容服务器以“OpenAI Compatible”服务添加。**"
        ],
        items: [
          "**API 地址：** 必填并含端口；Ollama 需加 /v1，API 密钥留空。",
          "**容器：** localhost 指 Mattermost 服务器所在的容器或主机，而不是你的电脑。",
          "**Responses API：** 默认开启；只支持 Chat Completions 的服务器需关闭，否则请求失败。",
          "**令牌上限：** 自定义模型无法自动检测，请按上下文窗口设置。",
          "**工具调用：** 是否支持取决于服务器和模型，请实际测试。"
        ],
        callouts: [
          {
            type: "warning",
            text: "聊天模型在本地，并不代表所有功能都在本地。向量嵌入、网页搜索、远程 MCP 服务器和提供商侧工具是独立服务。[数据处理页面](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)建议在要求严格时逐一自托管或关闭。"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**查找决定：**让代理查找某次发布的决定并附上帖子链接。",
          "**跟进任务：**询问本周到期、分配给你的 Jira 事项（需要已连接的 MCP 服务器）。",
          "**从话题提交问题：**让代理为话题中的缺陷创建 GitHub Issue（需要已连接的 MCP 服务器）。",
          "**补看消息：**让它总结某频道昨天以来的内容；[用户指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md)给出了这类提问示例，摘要功能需要付费许可证。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**模型地址写 localhost：**在容器中它指向 Mattermost 服务器自身，而不是你的电脑。",
          "**保持 Responses API 开启：**许多本地服务器只支持 Chat Completions，应关闭 **Use Responses API**（见[故障排查](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)）。",
          "**忘记设置 token 上限：**自定义模型请按上下文窗口设置。",
          "**以为频道里能用工具：**频道提及时的工具调用默认关闭。",
          "**无许可证时创建第二个代理：**该级别上限为一个。"
        ]
      },
      privacy: {
        id: "data-flow",
        title: "数据流向与隐私",
        content: [
          "**[自主部署指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)称插件只连接你配置的服务，没有内置的其他外部服务调用。** 这是开发方的说法。",
          "聊天请求包含服务器名称、用户姓名等信息，在频道中还有频道和团队名称。对话保存在你的 Mattermost 数据库中。另外，[隐私政策](https://mattermost.com/privacy-policy/)称 Mattermost 会从自托管产品收集有限的遥测数据，不含消息内容。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**已自托管 Mattermost 的团队：** 想用自有模型做一个助手。",
          "**有许可证的组织：** 需要频道代理、摘要和可控的工具访问。",
          "**管理员：** 能运行模型服务器并核查数据接收方。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "哪些人应另选工具",
        items: [
          "**你不使用 Mattermost：**可看 [Onyx](/zh/power-local-llm/onyx-review) 或 [LangBot](/zh/power-local-llm/langbot-review)。",
          "**需要无付费许可证的频道摘要：**免费级别不包含。",
          "**服务器仍是 11.x：**请先升级到 12.0.0。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代工具",
        columns: [
          "应用",
          "平台",
          "许可／价格",
          "侧重点"
        ],
        rows: [
          {
            "应用": "[LangBot](/zh/power-local-llm/langbot-review)",
            "平台": "Linux, Mac, Windows",
            "许可／价格": "Apache-2.0 / freemium",
            "侧重点": "面向现有聊天应用的机器人"
          },
          {
            "应用": "[Onyx](/zh/power-local-llm/onyx-review)",
            "平台": "Web, Linux",
            "许可／价格": "MIT + EE / freemium",
            "侧重点": "带聊天的企业搜索"
          },
          {
            "应用": "[Open WebUI](/zh/local-llms/open-webui-review)",
            "平台": "Web, Mac, Windows, Linux",
            "许可／价格": "Open WebUI License",
            "侧重点": "自有模型的网页聊天"
          }
        ],
        note: "请核对各项目当前的许可证和价格。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能在隔离网络中使用吗？",
            a: "文档描述了完全自托管的方式：使用自己的模型，并手动上传插件文件。"
          },
          {
            q: "代理会看到我看不到的频道吗？",
            a: "工具一般以提问者的权限运行；服务账号和限定频道模式会改变这一点，请查阅 MCP 文档。"
          },
          {
            q: "能用 Claude Code 连接吗？",
            a: "内置 MCP 服务器就是为此设计的，但指南将 HTTP 端点归入 Enterprise。"
          },
          {
            q: "需要哪种数据库？",
            a: "Mattermost 的 PostgreSQL；语义搜索还需要 pgvector 扩展。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "对已经使用 Mattermost 的组织来说，Mattermost Agents 是把自托管模型带进团队聊天的持续维护方案。没有付费许可证时它只是单个助手：部署前请对照表格与你的套餐，若音频不能外传就保持听写关闭，并限制可修改设置的人员。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[README](https://github.com/mattermost/mattermost-plugin-agents#readme)、[2.16.0 版本](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)，阅读于 2027年1月1日。",
          "[管理指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)、[提供商指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)、[数据处理](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)、[自主部署](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)和[听写](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)。",
          "[产品页面](https://mattermost.com/platform/sovereign-ai/)、[价格](https://mattermost.com/pricing/)、[隐私政策](https://mattermost.com/privacy-policy/)和[使用条款](https://mattermost.com/terms-of-use/)。",
          "[故障排查](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)、[用户指南](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md)和 [Mattermost 服务器要求](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html)，2027 年 1 月 1 日阅读。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[LangBot 评测](/zh/power-local-llm/langbot-review)：聊天应用机器人。",
          "[Onyx 评测](/zh/power-local-llm/onyx-review)：企业搜索与聊天。",
          "[Open WebUI 评测](/zh/local-llms/open-webui-review)：本地模型网页聊天。",
          "[本地 LLM 软件目录](/zh/directory)：本地 AI 工具总览。"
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
    title: "مراجعة Mattermost Agents: ذكاء اصطناعي في دردشة فريقك",
    seoTitle: "مراجعة Mattermost Agents: ذكاء اصطناعي في دردشة فريقك",
    intro: "Mattermost Agents إضافة تضم وكلاء ذكاء اصطناعي إلى خادم دردشة الفرق [Mattermost](https://mattermost.com) المستضاف ذاتيًا، ويمكنها استخدام نموذج تشغّله بنفسك. تستند هذه المراجعة إلى مستودع GitHub ووثائقه وصفحات Mattermost الخاصة بالمنتج والأسعار والشروط والخصوصية.",
    metaDescription: "مراجعة Mattermost Agents: وكلاء ذكاء اصطناعي في دردشة فريق مستضافة ذاتيًا، ويمكن تشغيلها بنماذجك. الإعداد ومتطلبات الخادم ومستويات الترخيص والأخطاء.",
    twitterDescription: "مراجعة Mattermost Agents: وكلاء ذكاء اصطناعي في دردشة فريق مستضافة ذاتيًا، ويمكن تشغيلها بنماذجك. الإعداد ومتطلبات الخادم ومستويات الترخيص والأخطاء.",
    audience: "مسؤولو Mattermost الذين يريدون وكلاء ذكاء اصطناعي على نموذجهم الخاص ويحتاجون إلى معرفة حدود المستوى المجاني.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة mattermost agents",
    targetKeywords: [
      "مراجعة mattermost agents",
      "إضافة ذكاء اصطناعي mattermost",
      "mattermost copilot",
      "ترخيص mattermost agents",
      "mattermost ollama",
      "mattermost نموذج محلي",
      "متطلبات mattermost agents"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يضيف Mattermost Agents وكلاء ذكاء اصطناعي إلى دردشة الفريق التي تستضيفها، ويقول المطوّر إنه يمكن تشغيله كاملًا بنماذجك الخاصة حتى في شبكة معزولة.** من دون ترخيص مدفوع تحصل على وكيل واحد تراسله مباشرة؛ وذكر الوكيل في القنوات والملخصات يتطلبان خطة مدفوعة.",
    quickAnswerTop: {
      ar: {
        question: "هل Mattermost Agents مجانية؟",
        answer: "جزئيًا: من دون ترخيص تحصل على وكيل واحد تراسله مباشرة، أما المزيد من الوكلاء وذكرهم في القنوات والملخصات فتتطلب ترخيصًا مدفوعًا من Mattermost.",
        bullets: [
          "يتطلب خادم Mattermost بالإصدار 12.0.0 أو أحدث.",
          "أنت من يربط النموذج: مزود سحابي أو خادم مستضاف ذاتيًا متوافق مع OpenAI.",
          "تُسعَّر الخطط المدفوعة عبر فريق المبيعات، ولا تعرض صفحة الأسعار سعرًا.",
          "مع مزود سحابي يذهب ما ترسله إلى ذلك المزود."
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
        label: "ما هي Mattermost Agents؟",
        anchor: "what-is-mattermost-agents"
      },
      {
        label: "كيفية الحصول عليها",
        anchor: "get-it"
      },
      {
        label: "إعداد Mattermost Agents",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "مستويات الترخيص وما يتيحه كل منها",
        anchor: "license-levels"
      },
      {
        label: "ربط نموذج محلي",
        anchor: "local-model"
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
        anchor: "data-flow"
      },
      {
        label: "لمن تناسب",
        anchor: "who-should-use"
      },
      {
        label: "متى تختار أداة أخرى",
        anchor: "who-should-not-use"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "أسئلة شائعة",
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
        label: "قراءة ذات صلة",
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
            text: "تضع Mattermost Agents وكلاء ذكاء اصطناعي في دردشة فريق تستضيفها وتتيح لك اختيار النموذج."
          },
          {
            type: "plain-terms",
            text: "يضيف المسؤول الإضافة ويربط نموذجًا وينشئ روبوتًا يراسله الزملاء كأنه شخص."
          }
        ],
        items: [
          "نقطة قوته: تعمل الأدوات عمومًا بصلاحيات من يسأل، ويمكنك استخدام نموذج تستضيفه.",
          "الرخصة: Apache-2.0 باستثناء مجلد enterprise الخاضع لرخصة Mattermost Source Available License.",
          "الصيانة: صدر الإصدار 2.16.0 في 17 ديسمبر 2026، وأحدث تعديل على الشيفرة في 18 ديسمبر 2026.",
          "الجهة المطوّرة: Mattermost, Inc. في الولايات المتحدة."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا: لم تثبّت PromptQuorum الإضافة ولم تشغّلها. الأساس هو وثائق المشروع وصفحات Mattermost، اطّلعنا عليها في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        content: [
          "**تحقق من إصدار الخادم ومستوى الترخيص ووجهة بيانات كل خدمة.**"
        ],
        items: [
          "أمر يسهل إغفاله: القيود في [مستويات الترخيص](#license-levels).",
          "الخادم: يذكر الإصدار 2.16.0 أنه يتطلب Mattermost Server 12.0.0 أو أحدث، فيلزم ترقية خادم 11.x أولًا.",
          "الإملاء ميزة تجريبية تتطلب ترخيص Enterprise، ويقول [دليل الإملاء](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md) إن الصوت ينتقل من المتصفح إلى OpenAI أو Azure OpenAI حتى لو كان نموذج الدردشة محليًا.",
          "تنبيه: يحذّر [دليل المسؤول](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) من أن من يملك صلاحية القراءة والكتابة على إعدادات Agents يمكنه إرسال ما يقوله المستخدمون، ومنه الرسائل الخاصة، إلى خدمة يتحكم بها.",
          "البدائل: [Onyx](/ar/power-local-llm/onyx-review) أو [LangBot](/ar/power-local-llm/langbot-review) إن لم تكن تستخدم Mattermost."
        ]
      },
      overview: {
        id: "what-is-mattermost-agents",
        title: "ما هي Mattermost Agents؟",
        content: [
          "**تضيف Mattermost Agents (معرّف الإضافة mattermost-ai) روبوتات تعمل بنموذج لغوي كبير إلى خادم Mattermost.** ووفق ملف [README](https://github.com/mattermost/mattermost-plugin-agents#readme) يمكن محادثة الوكيل في رسالة مباشرة أو قناة أو لوحة Agents أو مساحة عمل خاصة.",
          "يعمل الوكلاء عبر أدوات، منها خادم MCP مدمج لـ Mattermost يمكن لعملاء خارجيين مثل Claude Code الاتصال به. ويتوقف ما يمكنك استخدامه على الترخيص. ويحيل العنوان mattermost.com/copilot الآن إلى صفحة Sovereign AI الخاصة بالشركة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليها",
        content: [
          "**إنها إضافة للخادم لا تطبيق لحاسوبك. ويقول دليل المسؤول إن Mattermost Server قد يأتي والإضافة مثبتة فيه مسبقًا.**"
        ],
        columns: [
          "البند",
          "العنوان"
        ],
        rows: [
          {
            "البند": "ملف الإضافة",
            "العنوان": "[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "العنوان": "[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)"
          },
          {
            "البند": "الموقع",
            "العنوان": "[mattermost.com](https://mattermost.com/platform/sovereign-ai/)"
          },
          {
            "البند": "الأسعار",
            "العنوان": "[mattermost.com/pricing](https://mattermost.com/pricing/)"
          },
          {
            "البند": "الخصوصية",
            "العنوان": "[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)"
          }
        ],
        note: "أحدث إصدار: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). يُرفع الملف في System Console، ويلزم ضبط Site URL، وتُحفظ البيانات في قاعدة PostgreSQL الخاصة بـ Mattermost."
      },
      setup: {
        id: "setup",
        title: "إعداد Mattermost Agents",
        content: [
          "**ثبّت الإضافة وصِل نموذجًا وأنشئ وكيلًا وجرّبه برسالة مباشرة.**"
        ],
        numberedItems: [
          "راجع **System Console > Plugins > Plugin Management**؛ فقد يأتي Mattermost Server وفيه Agents مثبّتًا مسبقًا. وإلا فنزّل ملف `.tar.gz` من [إصدارات GitHub](https://github.com/mattermost/mattermost-plugin-agents/releases) وارفعه.",
          "اضبط **Site URL** في **System Console > Environment > Web Server**؛ فالإضافة لا تُفعَّل بدونه.",
          "افتح **Agents > Settings > AI services** وأضف خدمة واكتب اسم النموذج. للنموذج المحلي اختر النوع OpenAI Compatible.",
          "في صفحة **Agents** أنشئ وكيلًا واختر الروبوت الافتراضي.",
          "أرسل للوكيل رسالة مباشرة؛ فسؤال «How many unread messages do I have?» يوضح هل يعمل استدعاء الأدوات."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**تعمل الإضافة داخل خادم Mattermost لديك، ويحتاج النموذج المحلي إلى عتاد خاص به.**"
        ],
        items: [
          "**Mattermost Server:** الإصدار 12.0.0 أو أحدث مع PostgreSQL.",
          "**حجم الخادم:** تذكر [متطلبات Mattermost](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html) معالجًا افتراضيًا واحدًا وذاكرة 2 GB حتى 1,000 مستخدم.",
          "**إصدارات الإضافة:** Linux وmacOS (amd64 وarm64) وWindows (amd64).",
          "**النموذج:** تعتمد الذاكرة وبطاقة الرسومات على النموذج المختار، ولا يذكر المشروع رقمًا."
        ]
      },
      license: {
        id: "license-levels",
        title: "مستويات الترخيص وما يتيحه كل منها",
        content: [
          "**يعدد [دليل المسؤول](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements) أربعة مستويات، ودون ترخيص تحصل على مساعد واحد.**"
        ],
        columns: [
          "الميزة",
          "دون ترخيص",
          "Professional",
          "Enterprise",
          "Ent. Advanced"
        ],
        rows: [
          {
            "الميزة": "الوكلاء",
            "دون ترخيص": "1",
            Professional: "3",
            Enterprise: "غير محدود",
            "Ent. Advanced": "غير محدود"
          },
          {
            "الميزة": "خدمات النماذج",
            "دون ترخيص": "1",
            Professional: "1",
            Enterprise: "عدة",
            "Ent. Advanced": "عدة"
          },
          {
            "الميزة": "@إشارة في القنوات",
            "دون ترخيص": "لا",
            Professional: "نعم",
            Enterprise: "نعم",
            "Ent. Advanced": "نعم"
          },
          {
            "الميزة": "ملخصات المحادثات",
            "دون ترخيص": "لا",
            Professional: "نعم",
            Enterprise: "نعم",
            "Ent. Advanced": "نعم"
          },
          {
            "الميزة": "أدوات Mattermost المدمجة",
            "دون ترخيص": "قراءة فقط",
            Professional: "قراءة فقط",
            Enterprise: "قراءة وكتابة",
            "Ent. Advanced": "قراءة وكتابة"
          },
          {
            "الميزة": "خوادم MCP البعيدة",
            "دون ترخيص": "لا",
            Professional: "لا",
            Enterprise: "نعم",
            "Ent. Advanced": "نعم"
          },
          {
            "الميزة": "البحث الدلالي",
            "دون ترخيص": "لا",
            Professional: "لا",
            Enterprise: "نعم",
            "Ent. Advanced": "نعم"
          }
        ],
        note: "يقول الدليل إن ترخيص Entry يعامل معاملة Enterprise. وتتطلب سلاسل النماذج الاحتياطية والرد التلقائي في القنوات ترخيص Enterprise Advanced."
      },
      local: {
        id: "local-model",
        title: "ربط نموذج محلي",
        content: [
          "**تُضاف خوادم Ollama وvLLM وغيرها من الخوادم المتوافقة مع OpenAI كخدمة \"OpenAI Compatible\" وفق [دليل المزودين](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md).**"
        ],
        items: [
          "**عنوان API:** مطلوب مع المنفذ، ومع Ollama أضف /v1 واترك مفتاح API فارغًا.",
          "**الحاويات:** يشير localhost إلى حاوية خادم Mattermost أو مضيفه لا إلى حاسوبك.",
          "**Responses API:** مفعّل افتراضيًا، فأوقفه للخادم الذي يدعم Chat Completions فقط وإلا فشلت الطلبات.",
          "**حد الرموز:** لا يُكتشف للنماذج المخصصة، فاضبطه على نافذة السياق.",
          "**استدعاء الأدوات:** يتوقف دعمه على الخادم والنموذج، فاختبره."
        ],
        callouts: [
          {
            type: "warning",
            text: "النموذج المحلي للدردشة لا يجعل كل الميزات محلية. فالتضمينات والبحث في الويب وخوادم MCP البعيدة وأدوات المزود خدمات منفصلة. وتنصح [صفحة معالجة البيانات](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) باستضافتها ذاتيًا أو إيقافها عند المتطلبات الصارمة."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**البحث عن قرار:** اطلب من الوكيل ما تقرر بشأن إطلاق ما مع روابط المنشورات.",
          "**متابعة المهام:** اسأل عن عناصر Jira المسندة إليك والمستحقة هذا الأسبوع (يلزم خادم MCP متصل).",
          "**فتح بلاغ من سلسلة:** يفتح الوكيل بلاغًا على GitHub للخطأ المذكور (يلزم خادم MCP متصل).",
          "**اللحاق بما فاتك:** اطلب ملخصًا لقناة منذ أمس؛ يعرض [دليل المستخدم](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) أمثلة على ذلك، والملخصات تتطلب ترخيصًا مدفوعًا."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**كتابة localhost عنوانًا للنموذج:** من داخل حاوية يشير إلى خادم Mattermost نفسه لا إلى جهازك.",
          "**ترك Responses API مفعّلة:** كثير من الخوادم المحلية يدعم Chat Completions فقط، فعطّل **Use Responses API** ([حل المشكلات](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)).",
          "**إهمال حد الرموز:** اضبطه على نافذة سياق النموذج المخصص.",
          "**توقع عمل الأدوات في القنوات:** استدعاء الأدوات عند الذكر معطّل افتراضيًا.",
          "**إنشاء وكيل ثانٍ من دون ترخيص:** الحد هناك وكيل واحد."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول [دليل التشغيل السيادي](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) إن الإضافة لا تتصل إلا بالخدمات التي تضبطها، وليس فيها اتصالات مدمجة بخدمات خارجية أخرى.** هذا قول المطوّر.",
          "تحمل طلبات الدردشة معلومات مثل اسم الخادم واسم المستخدم، وفي القنوات اسمي القناة والفريق. وتُحفظ المحادثات في قاعدة بيانات Mattermost لديك. وبشكل منفصل تقول [سياسة الخصوصية](https://mattermost.com/privacy-policy/) إن Mattermost تجمع قياسات محدودة من المنتجات المستضافة ذاتيًا دون محتوى الرسائل."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن تناسب",
        items: [
          "**فرق تستضيف Mattermost ذاتيًا** وتريد مساعدًا على نموذجها.",
          "**جهات مرخَّصة** تحتاج وكلاء في القنوات وملخصات وأدوات مضبوطة.",
          "**مسؤولون** قادرون على تشغيل خادم نماذج ومراجعة من يستلم البيانات."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "متى تختار أداة أخرى",
        items: [
          "**لا تستخدم Mattermost:** اطّلع على [Onyx](/ar/power-local-llm/onyx-review) أو [LangBot](/ar/power-local-llm/langbot-review).",
          "**تحتاج ملخصات القنوات دون ترخيص مدفوع:** المستوى المجاني لا يشملها.",
          "**خادمك بالإصدار 11.x:** رقّه إلى 12.0.0 أولًا."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الرخصة / السعر",
          "التركيز"
        ],
        rows: [
          {
            "التطبيق": "[LangBot](/ar/power-local-llm/langbot-review)",
            "المنصات": "Linux, Mac, Windows",
            "الرخصة / السعر": "Apache-2.0 / freemium",
            "التركيز": "روبوتات لتطبيقات دردشة قائمة"
          },
          {
            "التطبيق": "[Onyx](/ar/power-local-llm/onyx-review)",
            "المنصات": "Web, Linux",
            "الرخصة / السعر": "MIT + EE / freemium",
            "التركيز": "بحث مؤسسي مع دردشة"
          },
          {
            "التطبيق": "[Open WebUI](/ar/local-llms/open-webui-review)",
            "المنصات": "Web, Mac, Windows, Linux",
            "الرخصة / السعر": "Open WebUI License",
            "التركيز": "دردشة ويب لنماذجك"
          }
        ],
        note: "تحقق من رخصة كل مشروع وسعره الحاليين."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل تعمل في شبكة معزولة؟",
            a: "تصف الوثائق إعدادًا مستضافًا ذاتيًا بالكامل، بنموذجك ورفع ملف الإضافة يدويًا."
          },
          {
            q: "هل يرى الوكلاء قنوات لا أراها؟",
            a: "تعمل الأدوات عادة بصلاحيات السائل، وتغيّر ذلك حسابات الخدمة ووضع القنوات المقيّد، فراجع وثائق MCP."
          },
          {
            q: "هل يمكن ربط Claude Code؟",
            a: "خادم MCP المدمج مخصص لمثل هذه العملاء، لكن الدليل يضع نقطة HTTP ضمن Enterprise."
          },
          {
            q: "ما قاعدة البيانات المطلوبة؟",
            a: "قاعدة PostgreSQL الخاصة بـ Mattermost، ويحتاج البحث الدلالي أيضًا إلى امتداد pgvector."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "Mattermost Agents وسيلة تخضع للصيانة لإدخال نموذج مستضاف ذاتيًا إلى دردشة الفريق في الجهات التي تستخدم Mattermost أصلًا. ودون ترخيص مدفوع تبقى مساعدًا واحدًا، فقارن الجدول بخطتك قبل التعميم، وأبقِ الإملاء معطلًا إن وجب بقاء الصوت داخليًا، وقيّد من يعدّل الإعدادات."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/mattermost/mattermost-plugin-agents#readme) و[الإصدار 2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0)، قُرئت في 1 يناير 2027.",
          "[دليل المسؤول](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md) و[دليل المزودين](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md) و[معالجة البيانات](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md) و[التشغيل السيادي](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md) و[الإملاء](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).",
          "[صفحة المنتج](https://mattermost.com/platform/sovereign-ai/) و[الأسعار](https://mattermost.com/pricing/) و[سياسة الخصوصية](https://mattermost.com/privacy-policy/) و[شروط الاستخدام](https://mattermost.com/terms-of-use/).",
          "[حل المشكلات](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md) و[دليل المستخدم](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md) و[متطلبات خادم Mattermost](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html)، اطّلعنا عليها في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[مراجعة LangBot](/ar/power-local-llm/langbot-review): روبوتات لتطبيقات الدردشة.",
          "[مراجعة Onyx](/ar/power-local-llm/onyx-review): بحث مؤسسي ودردشة.",
          "[مراجعة Open WebUI](/ar/local-llms/open-webui-review): دردشة ويب للنماذج المحلية.",
          "[دليل برامج LLM المحلية](/ar/directory): فهرس أدوات الذكاء الاصطناعي المحلي."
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
    title: "Mattermost Agents 리뷰: 팀 채팅 속 자체 모델 AI",
    seoTitle: "Mattermost Agents 리뷰: 팀 채팅 속 자체 모델 AI",
    intro: "Mattermost Agents는 자체 호스팅한 [Mattermost](https://mattermost.com) 팀 채팅 서버에 AI 에이전트를 추가하는 플러그인이며, 직접 운영하는 모델도 사용할 수 있습니다. 이 리뷰는 GitHub 저장소와 문서, Mattermost의 제품·가격·약관·개인정보 페이지를 바탕으로 합니다.",
    metaDescription: "Mattermost Agents 리뷰. 자체 호스팅 팀 채팅에 AI 에이전트를 추가하며 직접 운영하는 모델로도 실행합니다. 설치, 서버 요건, 라이선스 등급, 흔한 실수를 정리.",
    twitterDescription: "Mattermost Agents 리뷰. 자체 호스팅 팀 채팅에 AI 에이전트를 추가하며 직접 운영하는 모델로도 실행합니다. 설치, 서버 요건, 라이선스 등급, 흔한 실수를 정리.",
    audience: "Mattermost를 운영하며 자체 모델로 AI 에이전트를 쓰려는 관리자 중 무료 범위를 알아야 하는 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mattermost agents 리뷰",
    targetKeywords: [
      "mattermost agents 리뷰",
      "mattermost ai 플러그인",
      "mattermost copilot",
      "mattermost agents 라이선스",
      "mattermost ollama",
      "mattermost 로컬 llm",
      "mattermost agents 요구 사항"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mattermost Agents는 직접 호스팅하는 팀 채팅에 AI 에이전트를 추가하며, 개발사에 따르면 자체 모델만으로 격리된 네트워크에서도 실행할 수 있습니다.** 유료 라이선스가 없으면 개인 메시지로 쓰는 에이전트 하나가 제공되고, 채널 멘션과 요약에는 유료 플랜이 필요합니다.",
    quickAnswerTop: {
      ko: {
        question: "Mattermost Agents는 무료입니까?",
        answer: "일부는 무료입니다. 라이선스가 없으면 개인 메시지용 에이전트 하나를 쓸 수 있고, 추가 에이전트, 채널 멘션, 요약에는 유료 Mattermost 라이선스가 필요합니다.",
        bullets: [
          "Mattermost 서버 12.0.0 이상이 필요합니다.",
          "모델은 직접 연결합니다. 클라우드 제공업체 또는 자체 호스팅 OpenAI 호환 서버입니다.",
          "유료 플랜은 영업팀 견적이며 가격 페이지에는 금액이 없습니다.",
          "클라우드 제공업체를 쓰면 보낸 내용이 해당 업체로 전달됩니다."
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
        label: "Mattermost Agents란?",
        anchor: "what-is-mattermost-agents"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Mattermost Agents 설치와 설정",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "라이선스 등급별 기능",
        anchor: "license-levels"
      },
      {
        label: "로컬 모델 연결",
        anchor: "local-model"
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
        label: "데이터 흐름과 개인정보",
        anchor: "data-flow"
      },
      {
        label: "추천 대상",
        anchor: "who-should-use"
      },
      {
        label: "다른 도구를 고르는 편이 나은 경우",
        anchor: "who-should-not-use"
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
            text: "Mattermost Agents는 직접 호스팅하는 팀 채팅에 AI 에이전트를 넣고 뒤에서 쓸 모델을 고르게 해 줍니다."
          },
          {
            type: "plain-terms",
            text: "관리자가 플러그인을 추가하고 모델을 연결해 봇을 만들면 동료가 사람에게 말하듯 사용합니다."
          }
        ],
        items: [
          "강점은 도구가 일반적으로 요청한 사람의 권한으로 실행되고, 직접 호스팅하는 모델을 쓸 수 있다는 점입니다.",
          "라이선스: Apache-2.0이며 enterprise 디렉터리는 Mattermost Source Available License를 따릅니다.",
          "유지보수: 2.16.0은 2026년 12월 17일에 출시됐고 최신 코드 변경은 2026년 12월 18일입니다.",
          "개발사: 미국의 Mattermost, Inc.입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. PromptQuorum은 Mattermost Agents를 설치하거나 실행하지 않았습니다. 2027년 1월 1일에 읽은 프로젝트 문서와 Mattermost 페이지를 근거로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        content: [
          "**서버 버전, 라이선스 등급, 각 서비스의 데이터 전송처를 확인하십시오.**"
        ],
        items: [
          "놓치기 쉬운 점: [라이선스 등급](#license-levels)의 제한입니다.",
          "서버: 2.16.0은 Mattermost Server 12.0.0 이상을 요구하므로 11.x 서버는 먼저 업그레이드해야 합니다.",
          "받아쓰기는 실험 기능이며 Enterprise 라이선스가 필요합니다. [받아쓰기 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md)에 따르면 채팅 모델이 로컬이어도 음성은 브라우저에서 OpenAI 또는 Azure OpenAI로 전송됩니다.",
          "주의: [관리자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md)는 Agents 설정 읽기·쓰기 권한이 있는 사람이 비공개 메시지를 포함한 사용자 발언을 자신이 관리하는 서비스로 보낼 수 있다고 경고합니다.",
          "대안: Mattermost를 쓰지 않는다면 [Onyx](/ko/power-local-llm/onyx-review) 또는 [LangBot](/ko/power-local-llm/langbot-review)을 살펴보십시오."
        ]
      },
      overview: {
        id: "what-is-mattermost-agents",
        title: "Mattermost Agents란?",
        content: [
          "**Mattermost Agents(플러그인 ID mattermost-ai)는 대규모 언어 모델을 쓰는 봇을 Mattermost 서버에 추가합니다.** [README](https://github.com/mattermost/mattermost-plugin-agents#readme)에 따르면 다이렉트 메시지, 채널, Agents 패널, 별도 작업 공간에서 에이전트와 대화할 수 있습니다.",
          "에이전트는 도구를 통해 동작하며, 내장 Mattermost MCP 서버에는 Claude Code 같은 외부 클라이언트도 연결할 수 있습니다. 사용 범위는 라이선스에 따라 다릅니다. mattermost.com/copilot 주소는 현재 회사의 Sovereign AI 페이지로 이동합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**개인 컴퓨터용 앱이 아니라 서버 플러그인입니다. 관리자 가이드에 따르면 Mattermost Server에 미리 설치되어 있을 수 있습니다.**"
        ],
        columns: [
          "항목",
          "주소"
        ],
        rows: [
          {
            "항목": "플러그인 파일",
            "주소": "[GitHub Releases](https://github.com/mattermost/mattermost-plugin-agents/releases)"
          },
          {
            "항목": "소스 코드",
            "주소": "[mattermost/mattermost-plugin-agents](https://github.com/mattermost/mattermost-plugin-agents)"
          },
          {
            "항목": "웹사이트",
            "주소": "[mattermost.com](https://mattermost.com/platform/sovereign-ai/)"
          },
          {
            "항목": "가격",
            "주소": "[mattermost.com/pricing](https://mattermost.com/pricing/)"
          },
          {
            "항목": "개인정보 방침",
            "주소": "[mattermost.com/privacy-policy](https://mattermost.com/privacy-policy/)"
          }
        ],
        note: "최신 버전: [2.16.0](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0). 파일은 System Console에서 업로드합니다. Site URL 설정도 필요하며 데이터는 Mattermost의 PostgreSQL에 저장됩니다."
      },
      setup: {
        id: "setup",
        title: "Mattermost Agents 설치와 설정",
        content: [
          "**플러그인을 설치하고 모델을 연결한 뒤 에이전트를 만들어 개인 메시지로 확인하세요.**"
        ],
        numberedItems: [
          "**System Console > Plugins > Plugin Management**를 확인합니다. Mattermost Server에 Agents가 미리 설치돼 있을 수 있습니다. 없으면 [GitHub 릴리스](https://github.com/mattermost/mattermost-plugin-agents/releases)에서 `.tar.gz`를 받아 업로드합니다.",
          "**System Console > Environment > Web Server**에서 **Site URL**을 설정합니다. 설정하지 않으면 플러그인이 활성화되지 않습니다.",
          "**Agents > Settings > AI services**에서 서비스를 추가하고 모델 이름을 입력합니다. 로컬 모델은 OpenAI Compatible 유형을 고릅니다.",
          "**Agents** 페이지에서 에이전트를 만들고 기본 봇을 지정합니다.",
          "에이전트에게 개인 메시지를 보냅니다. “How many unread messages do I have?”라고 물으면 도구 호출이 되는지 알 수 있습니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**플러그인은 Mattermost 서버 안에서 실행되며, 로컬 모델에는 별도의 하드웨어가 필요합니다.**"
        ],
        items: [
          "**Mattermost Server:** 12.0.0 이상과 PostgreSQL.",
          "**서버 규모:** [Mattermost 요구 사항](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html)은 사용자 1,000명까지 1 vCPU와 2 GB RAM을 제시합니다.",
          "**플러그인 빌드:** Linux와 macOS(amd64, arm64), Windows(amd64).",
          "**모델:** 메모리와 GPU는 선택한 모델에 따라 다르며 프로젝트는 수치를 제시하지 않습니다."
        ]
      },
      license: {
        id: "license-levels",
        title: "라이선스 등급별 기능",
        content: [
          "**[관리자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md#license-requirements)는 네 등급을 제시합니다. 라이선스가 없으면 도우미 1개만 씁니다.**"
        ],
        columns: [
          "기능",
          "라이선스 없음",
          "Professional",
          "Enterprise",
          "Ent. Advanced"
        ],
        rows: [
          {
            "기능": "에이전트 수",
            "라이선스 없음": "1",
            Professional: "3",
            Enterprise: "무제한",
            "Ent. Advanced": "무제한"
          },
          {
            "기능": "모델 서비스",
            "라이선스 없음": "1",
            Professional: "1",
            Enterprise: "여러 개",
            "Ent. Advanced": "여러 개"
          },
          {
            "기능": "채널 @멘션",
            "라이선스 없음": "불가",
            Professional: "가능",
            Enterprise: "가능",
            "Ent. Advanced": "가능"
          },
          {
            "기능": "스레드·채널 요약",
            "라이선스 없음": "불가",
            Professional: "가능",
            Enterprise: "가능",
            "Ent. Advanced": "가능"
          },
          {
            "기능": "내장 Mattermost 도구",
            "라이선스 없음": "읽기 전용",
            Professional: "읽기 전용",
            Enterprise: "읽기·쓰기",
            "Ent. Advanced": "읽기·쓰기"
          },
          {
            "기능": "원격 MCP 서버",
            "라이선스 없음": "불가",
            Professional: "불가",
            Enterprise: "가능",
            "Ent. Advanced": "가능"
          },
          {
            "기능": "의미 검색",
            "라이선스 없음": "불가",
            Professional: "불가",
            Enterprise: "가능",
            "Ent. Advanced": "가능"
          }
        ],
        note: "가이드에 따르면 Entry 라이선스는 Enterprise처럼 동작합니다. 모델 대체 체인과 채널 자동 응답은 Enterprise Advanced가 필요합니다."
      },
      local: {
        id: "local-model",
        title: "로컬 모델 연결",
        content: [
          "**[공급자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md)에 따르면 Ollama, vLLM 등 OpenAI 호환 서버는 \"OpenAI Compatible\" 서비스로 추가합니다.**"
        ],
        items: [
          "**API URL:** 포트를 포함해 필수이며, Ollama는 /v1을 붙이고 API 키는 비웁니다.",
          "**컨테이너:** localhost는 내 컴퓨터가 아니라 Mattermost 서버의 컨테이너나 호스트를 뜻합니다.",
          "**Responses API:** 기본으로 켜져 있으며, Chat Completions만 지원하는 서버는 끄지 않으면 요청이 실패합니다.",
          "**토큰 한도:** 자체 모델은 자동 감지되지 않으므로 컨텍스트 길이에 맞춰 설정합니다.",
          "**도구 호출:** 지원 여부는 서버와 모델에 따라 다르므로 시험해 보십시오."
        ],
        callouts: [
          {
            type: "warning",
            text: "채팅 모델이 로컬이어도 모든 기능이 로컬인 것은 아닙니다. 임베딩, 웹 검색, 원격 MCP 서버, 공급자 측 도구는 별도 서비스입니다. [데이터 처리 페이지](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md)는 요건이 엄격하면 각각 자체 호스팅하거나 끄라고 권합니다."
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**결정 사항 찾기:** 어떤 출시에 대해 무엇이 결정됐는지 찾고 게시글을 연결해 달라고 요청합니다.",
          "**작업 확인:** 이번 주 마감인 내 Jira 항목을 물어봅니다(연결된 MCP 서버 필요).",
          "**스레드에서 이슈 생성:** 스레드의 버그로 GitHub 이슈를 만들게 합니다(연결된 MCP 서버 필요).",
          "**따라잡기:** 어제 이후 채널 요약을 요청합니다. [사용자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md)에 이런 예시가 있으며 요약에는 유료 라이선스가 필요합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**모델 주소로 localhost 사용:** 컨테이너에서는 내 컴퓨터가 아니라 Mattermost 서버 자신을 가리킵니다.",
          "**Responses API를 켠 채 두기:** 많은 로컬 서버는 Chat Completions만 지원하므로 **Use Responses API**를 끄세요([문제 해결](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md)).",
          "**토큰 한도 미설정:** 사용자 모델은 컨텍스트 창 크기에 맞춰 지정합니다.",
          "**채널에서 도구가 될 것으로 기대:** 멘션 시 도구 호출은 기본적으로 꺼져 있습니다.",
          "**라이선스 없이 두 번째 에이전트 만들기:** 이 등급의 한도는 하나입니다."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[자체 운영 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md)는 플러그인이 설정한 서비스에만 연결하며 다른 외부 서비스에 대한 내장 호출이 없다고 말합니다.** 이는 개발사의 설명입니다.",
          "채팅 요청에는 서버 이름, 사용자 이름, 채널에서는 채널·팀 이름 등이 포함됩니다. 대화는 Mattermost 데이터베이스에 저장됩니다. 이와 별도로 [개인정보 처리방침](https://mattermost.com/privacy-policy/)은 자체 호스팅 제품에서 메시지 내용 없이 제한된 텔레메트리를 수집한다고 밝힙니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**자체 호스팅 Mattermost를 쓰는 팀:** 자체 모델로 도우미를 원하는 경우.",
          "**라이선스를 보유한 조직:** 채널 에이전트, 요약, 통제된 도구 접근이 필요한 경우.",
          "**관리자:** 모델 서버를 운영하고 데이터 수신처를 점검할 수 있는 경우."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "다른 도구를 고르는 편이 나은 경우",
        items: [
          "**Mattermost를 쓰지 않는 경우:** [Onyx](/ko/power-local-llm/onyx-review) 또는 [LangBot](/ko/power-local-llm/langbot-review)을 살펴보세요.",
          "**유료 라이선스 없이 채널 요약이 필요한 경우:** 무료 등급에는 없습니다.",
          "**서버가 11.x인 경우:** 먼저 12.0.0으로 업그레이드하세요."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스 / 가격",
          "초점"
        ],
        rows: [
          {
            "앱": "[LangBot](/ko/power-local-llm/langbot-review)",
            "플랫폼": "Linux, Mac, Windows",
            "라이선스 / 가격": "Apache-2.0 / freemium",
            "초점": "기존 채팅 앱용 봇"
          },
          {
            "앱": "[Onyx](/ko/power-local-llm/onyx-review)",
            "플랫폼": "Web, Linux",
            "라이선스 / 가격": "MIT + EE / freemium",
            "초점": "채팅이 있는 사내 검색"
          },
          {
            "앱": "[Open WebUI](/ko/local-llms/open-webui-review)",
            "플랫폼": "Web, Mac, Windows, Linux",
            "라이선스 / 가격": "Open WebUI License",
            "초점": "자체 모델용 웹 채팅"
          }
        ],
        note: "각 프로젝트의 현재 라이선스와 가격을 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "폐쇄망에서 사용할 수 있습니까?",
            a: "문서는 자체 모델을 쓰고 플러그인 파일을 직접 올리는 완전 자체 호스팅 구성을 설명합니다."
          },
          {
            q: "에이전트가 제가 볼 수 없는 채널을 봅니까?",
            a: "도구는 일반적으로 요청자의 권한으로 실행됩니다. 서비스 계정과 제한 채널 모드는 이를 바꾸므로 MCP 문서를 확인하십시오."
          },
          {
            q: "Claude Code를 연결할 수 있습니까?",
            a: "내장 MCP 서버가 그런 용도이지만 가이드는 HTTP 엔드포인트를 Enterprise로 분류합니다."
          },
          {
            q: "어떤 데이터베이스가 필요합니까?",
            a: "Mattermost의 PostgreSQL이며 의미 검색에는 pgvector 확장도 필요합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Mattermost Agents는 이미 Mattermost를 쓰는 조직이 자체 호스팅 모델을 팀 채팅에 도입할 수 있는, 유지보수되는 방법입니다. 유료 라이선스가 없으면 도우미 1개에 머무릅니다. 배포 전에 표와 요금제를 대조하고, 음성이 외부로 나가면 안 되면 받아쓰기를 끄고, 설정 편집 권한을 제한하십시오."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/mattermost/mattermost-plugin-agents#readme), [2.16.0 릴리스](https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0), 2027년 1월 1일 확인.",
          "[관리자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/admin_guide.md), [공급자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/providers.md), [데이터 처리](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/data_handling.md), [자체 운영](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/sovereign_ai.md), [받아쓰기](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/dictation.md).",
          "[제품 페이지](https://mattermost.com/platform/sovereign-ai/), [가격](https://mattermost.com/pricing/), [개인정보 처리방침](https://mattermost.com/privacy-policy/), [이용 약관](https://mattermost.com/terms-of-use/).",
          "[문제 해결](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/troubleshooting.md), [사용자 가이드](https://github.com/mattermost/mattermost-plugin-agents/blob/master/docs/user_guide.md), [Mattermost 서버 요구 사항](https://docs.mattermost.com/deployment-guide/software-hardware-requirements.html), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LangBot 리뷰](/ko/power-local-llm/langbot-review): 채팅 앱용 봇.",
          "[Onyx 리뷰](/ko/power-local-llm/onyx-review): 사내 검색과 채팅.",
          "[Open WebUI 리뷰](/ko/local-llms/open-webui-review): 로컬 모델용 웹 채팅.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 목록."
        ]
      }
    }
  }
}
