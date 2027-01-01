// Frona Review: self-hosted personal AI assistant platform (BSL 1.1, source on GitHub) that, according to its maker,
// runs autonomous agents in sandboxes on the user's own server; each agent uses the model provider the user connects
// (cloud APIs, or a local Ollama endpoint). Label: hybrid (platform and data on the user's server; model location
// depends on the provider chosen). Slug: frona-review
// Facts verified 2026-12-24 against frona.ai (302 to docs.frona.ai), docs.frona.ai (home, Quickstart, Deployment
// overview, Requirements, Providers & Models, Sandbox, Comparison), github.com/fronalabs/frona (README, LICENSE,
// releases, GitHub API: 205 stars, created 2026-02-28, last push 2026-12-12, v2026.12.0 released 2026-12-15).
// Not hands-on tested. No privacy policy, terms, imprint or about page exists on the maker's site or docs, so
// hqCountry stays unset. Stale warning OFF: last upstream update 2026-12-15, 9 days before this check.
// Freshness-tier classification: reviews one actively developed product with its own version, provider list and
// licence terms that will keep changing, so semi_annual with next_refresh_due 6 months out.
// Identity check: frona.ai and fronalabs/frona are the same app (org website field = www.frona.ai, repo homepage =
// docs.frona.ai, docs home links to the repo and release v2026.12.0).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

const ST = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'),
  es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/frona-review-hero-en.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Advanced",
    audience: "People comfortable with Docker who want a self-hosted assistant platform whose agents browse, run code and message them from chat apps inside sandboxes, optionally on a local Ollama model, plus anyone comparing self-hosted agent platforms",
    primaryTerm: "Frona",
    title: "Frona Review: Self-Hosted AI Agents, Each Sandboxed",
    seoTitle: "Frona Review: Self-Hosted AI Agents, Each Sandboxed",
    intro: "Frona ([frona.ai](https://frona.ai), source code at [github.com/fronalabs/frona](https://github.com/fronalabs/frona)) is a self-hosted personal AI assistant platform that, according to its maker, lets you \"create autonomous agents that browse the web, run code, build apps, make phone calls, delegate work to each other, and remember context across conversations.\" You deploy it with Docker Compose on your own server and open a web chat; the agents run their commands inside sandboxes, and the model behind them comes from the provider you connect, including a local Ollama endpoint. This review covers what Frona does, how its agents, sandbox and memory work, what the maker says about privacy and security, its BSL 1.1 licence and price, and how it compares with other agent platforms in the PromptQuorum directory.",
    metaDescription: "Frona review: sandboxed AI agents on your own server with memory, chat channels and Ollama support. BSL 1.1 licence, setup steps and requirements.",
    readTime: "9 min read",
    targetKeywords: [
      "Frona review",
      "Frona AI agents",
      "Frona self-hosted AI assistant",
      "self-hosted AI agent platform",
      "Frona Ollama"
    ],
    leadAnswerBlock: "**According to its maker, Frona runs each agent tool command, MCP server and deployed app in its own sandboxed Linux process, on a server you control.** You deploy one container with Docker Compose, open a web chat and create agents that browse the web, run code, build apps, use memory and answer through chat apps such as Telegram or Slack. Frona ships no models: you connect a provider, either cloud APIs such as OpenAI, Anthropic or Google Gemini, or a local Ollama endpoint, and the maker states that traffic goes directly from your instance to that provider. The current release is v2026.12.0 under the Business Source License 1.1.",
    quickAnswerTop: {
      en: {
        question: "What is Frona and how much does it cost?",
        answer: "Frona is a self-hosted platform for running AI agents that you talk to in a web chat or through messaging apps. According to the maker, there is no hosted version, so you run it yourself with Docker or Podman; PromptQuorum found no price, plan or paid tier on the maker's documentation or repository. The source code is public on GitHub under the Business Source License 1.1, which the licence file itself says is not an open-source licence: it allows use except as an \"Agent Platform Service\" offered to third parties, and the code converts to Apache-2.0 on 28 February 2029. Its distinctive point, per the maker, is that every agent, MCP server, app and channel has its own sandbox policies.",
        bullets: [
          "Licence: BSL 1.1 per the LICENSE file, licensor Frona Labs, Apache-2.0 from 28 February 2029",
          "GitHub repository has roughly 205 stars; current release v2026.12.0 (15 December 2026), last upstream update 15 December 2026",
          "Ships no models: agents use the provider you connect, from cloud APIs to a local Ollama endpoint",
          "Per the maker, a self-hosted deployment keeps your data on your servers, and credentials come from a vault and are never sent to LLM providers",
          "Maker's documented minimum for the platform itself: 2 CPU cores, 4 GB RAM and 20 GB disk, without a local model"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "What Is Frona?",
        anchor: "what-is-frona"
      },
      {
        label: "How Frona Works: Agents, Sandbox and Memory",
        anchor: "how-it-works"
      },
      {
        label: "Get Frona",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Frona",
        anchor: "setup"
      },
      {
        label: "Frona Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Using Frona With Local Models",
        anchor: "local-models"
      },
      {
        label: "What You Can Do With Frona",
        anchor: "usage"
      },
      {
        label: "Common Frona Setup Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Security",
        anchor: "frona-privacy"
      },
      {
        label: "Frona Licence and Price",
        anchor: "frona-pricing-license"
      },
      {
        label: "Who Should Use Frona?",
        anchor: "who-should-use-frona"
      },
      {
        label: "Frona vs. Other Agent Platforms",
        anchor: "frona-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "TL;DR: Frona",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Frona is a self-hosted personal AI assistant platform (BSL 1.1, source on GitHub) that, according to its maker, runs autonomous agents in sandboxes on your own server, using the model provider you connect: a cloud API or a local Ollama endpoint."
          },
          {
            type: "plain-terms",
            text: "Think of a private chat assistant that you install on your own server and that can do things for you: browse websites, run code and answer you in Telegram or Slack, with each action checked against rules you set. The maker says your data stays on your servers, but the model behind each agent may be a cloud service or a local one depending on the provider you connect, so check that choice before using sensitive material."
          }
        ],
        items: [
          "Self-hosted only (the maker states there is no hosted version): Docker or Podman, Linux recommended, currently release v2026.12.0, last upstream update 15 December 2026",
          "Licence BSL 1.1: source-available, not open source per the licence file itself; use is allowed except as an Agent Platform Service offered to third parties, and the code turns into Apache-2.0 on 28 February 2029",
          "Providers per the README: Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral and others, plus Ollama (local); an agent's model group decides which one it uses",
          "Security per the maker: each tool call, MCP server and deployed app runs in its own sandboxed process under one policy engine, with a credential vault; agent network access defaults to full access unless you restrict it",
          "No price or paid plan is listed by the maker; the platform needs at least 4 GB RAM on its own, and a local model needs more"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Frona. This review rests on the maker's documentation and GitHub repository."
          }
        ]
      },
      overview: {
        id: "what-is-frona",
        title: "What Is Frona?",
        content: "Frona describes itself as \"a personal AI assistant\": \"You create autonomous agents, give them tools, and talk to them through a chat interface,\" per the description on its [GitHub repository](https://github.com/fronalabs/frona) and the README. It is an agent platform, not a model runner: each agent is configured with a system prompt, a model group and a list of tools.",
        items: [
          "Core idea per the README: you deploy Frona on your own infrastructure and keep control of your data; the engine is written in Rust and runs in a single process inside one container, with a Next.js web interface",
          "Platforms: a Linux container host is recommended for production because the Landlock sandbox only works on Linux; the docs say macOS works for development with limited CLI sandboxing, and they state no Windows support",
          "Maturity: the repository was created in February 2026, has roughly 205 GitHub stars and publishes release tags about monthly (v2026.10.0, v2026.11.0, v2026.12.0), with the latest on 15 December 2026",
          "Maker: the LICENSE file names Frona Labs as licensor and the GitHub organisation is \"Frona AI\"; PromptQuorum found no privacy policy, terms, imprint or company address on frona.ai or in the documentation on 24 December 2026"
        ],
        note: "See [Privacy and Security](#frona-privacy) below before giving any agent access to sensitive files or accounts."
      },
      features: {
        id: "how-it-works",
        title: "How Frona Works: Agents, Sandbox and Memory",
        content: "Per the [README](https://github.com/fronalabs/frona) and [docs.frona.ai](https://docs.frona.ai), Frona's features fall into these groups.",
        items: [
          "**Agents and delegation:** Frona ships built-in agents (Assistant, Researcher, Developer, Receptionist) and lets you create your own; agents can hand tasks to other agents and get results back",
          "**Providers and model groups:** connections cover Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral, Cohere, xAI, Groq, OpenRouter and others, plus Ollama (local); a model group picks a model from a connection and can list fallback models",
          "**Sandbox and policies:** per the docs, every shell, Python or Node.js command runs in a sandbox with its own workspace folder, and one policy engine authorises tool calls, file access, network destinations and port binds; resource limits for CPU and memory apply per agent",
          "**Credential vault:** agents request credentials when needed and you approve or deny; the README lists 1Password, Bitwarden, HashiCorp Vault and KeePass and says secrets are never stored in agent memory or sent to LLM providers",
          "**Memory:** a basic memory backend keeps compact facts, and an optional PKM backend builds a knowledge graph with evidence, entities and Markdown pages that you can inspect in the Memory UI",
          "**Tools:** browser automation through headless Chrome (Browserless), web search through SearXNG, Tavily, Brave Search and others, sandboxed code execution, scheduled tasks and optional outbound phone calls through Twilio",
          "**Channels and MCP:** agents can be reached through Telegram, Slack, Discord, WhatsApp, Signal and Twilio SMS; MCP servers can be installed from the public registry, each running in its own sandbox",
          "**Apps and users:** agents can build and deploy web apps after your approval, and the platform supports multiple users with local accounts and OpenID Connect single sign-on"
        ],
        note: "The maker's docs state that network access for an agent defaults to full access, and that restricting it to named destinations or turning it off is a setting you choose per agent."
      },
      getIt: {
        id: "get-it",
        title: "Get Frona",
        content: "**Frona installs as a Docker Compose stack**: you create a compose file with the Frona image, Browserless and SearXNG, run `docker compose up -d`, open `http://localhost:3001` and finish the setup wizard, per the quickstart read on 24 December 2026.",
        columns: [
          "Item",
          "How to get it"
        ],
        rows: [
          {
            Item: "Container image",
            "How to get it": "`ghcr.io/fronalabs/frona` via Docker 24+ with Compose v2 or Podman"
          },
          {
            Item: "Quickstart",
            "How to get it": "[docs.frona.ai quickstart](https://docs.frona.ai/platform/quickstart.html)"
          },
          {
            Item: "Kubernetes",
            "How to get it": "[Kubernetes guide](https://docs.frona.ai/platform/deployment/kubernetes.html)"
          },
          {
            Item: "Source code",
            "How to get it": "[github.com/fronalabs/frona](https://github.com/fronalabs/frona)"
          },
          {
            Item: "Hosted version",
            "How to get it": "None, per the maker"
          }
        ],
        note: "The current release is **v2026.12.0** (15 December 2026), per [github.com/fronalabs/frona/releases](https://github.com/fronalabs/frona/releases); the release lists no desktop installer. The docs give a minimum of 2 CPU cores, 4 GB RAM and 20 GB disk and recommend 4+ cores, 8+ GB RAM and a 50+ GB SSD for the platform, and each concurrent browser session uses roughly 200-500 MB more."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Frona",
        content: "**The order follows the maker's quickstart.**",
        numberedItems: [
          "Install Docker with Compose v2, or Podman with a Compose provider.",
          "Create a docker-compose.yml with three services, Frona (ghcr.io/fronalabs/frona), Browserless and SearXNG, by copying it from the quickstart.",
          "Replace the SearXNG secret placeholder with your own random value.",
          "Run `docker compose up -d`, or `podman compose up -d`.",
          "Open `http://localhost:3001` and create your account in the setup wizard.",
          "Add a named model connection, choose a sign-in method and select a model."
        ],
        note: "Full compose file: [Frona quickstart](https://docs.frona.ai/platform/quickstart.html)."
      },
      hardware: {
        id: "hardware",
        title: "Frona Hardware Requirements",
        content: "**The maker's minimum for the platform is 2 CPU cores, 4 GB RAM and 20 GB of disk.**",
        items: [
          "Recommended: 4 or more cores, 8 GB of RAM or more and an SSD of 50 GB or more",
          "Headless Chrome is the heaviest part: each concurrent browser session uses roughly 200-500 MB of RAM, and the default allows 10 sessions",
          "A local model run through Ollama needs memory and compute on top of these figures",
          "Linux is recommended for production"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Using Frona With Local Models",
        content: "**Ollama is the local provider the maker lists, and the docs say it needs no API key.**",
        items: [
          "Add Ollama as a model connection, then choose it in the model group of each agent that should run locally",
          "A model group can list fallback models: keep cloud models out of that list for an agent that must stay local",
          "Web search and browsing tools still reach the internet, even with a local model"
        ]
      },
      usage: {
        id: "usage",
        title: "What You Can Do With Frona",
        content: "**Typical jobs combine a chat request with tools the maker documents.**",
        items: [
          "Research a topic with the browser and a search service such as SearXNG",
          "Schedule a recurring check with cron-style tasks or a heartbeat checklist",
          "Message an agent from Telegram, Slack, Discord or Signal when you are away from the web interface",
          "Let an agent pause until a reply or a 2FA code arrives, then continue",
          "Have an agent build a small web app and approve it before it goes live"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Frona Setup Mistakes",
        content: "**Most pitfalls come from defaults the maker documents.**",
        items: [
          "Leaving network access on its default, full access: restrict it or turn it off per agent",
          "Removing the `seccomp:unconfined` line and then restricting destinations: the compose file includes it for that feature, and it also relaxes the container's default system-call filter",
          "Running a production setup on macOS, where the maker says CLI sandboxing is limited",
          "Disabling the sandbox to get past a failed startup check instead of fixing the cause",
          "Enabling WhatsApp Personal or Signal before reading the linked-device notices"
        ]
      },
      privacy: {
        id: "frona-privacy",
        title: "Privacy and Security",
        content: "Frona describes itself as self-hosted by design: according to the [README](https://github.com/fronalabs/frona), your data lives on your servers, you choose which LLM provider to use, and traffic goes directly from your instance to that provider.",
        items: [
          "The maker states that secrets are never stored in agent memory or sent to LLM providers, and that credentials are approved by you in real time",
          "Messages and tool results still go to the model provider you configure, under that provider's own terms; with a local Ollama endpoint they stay on your network, with a cloud API they do not",
          "Per the [sandbox documentation](https://docs.frona.ai/platform/security/sandbox.html), commands run in a sandbox that restricts files, network and resources, and the server refuses to start if the sandbox check fails unless the sandbox is disabled; the docs warn that prompt injection is a real threat",
          "The same documentation states that an agent's network access defaults to full access, and the README says no platform can make LLMs perfectly safe; PromptQuorum could not verify the security claims independently",
          "The README notes that the WhatsApp Personal and Signal channels use linked-device integrations and tells you to read the provider notices before enabling them",
          "Because Frona handles what you type, the files your agents read and messages from connected chat apps, check consent and the applicable data protection rules before routing other people's messages or personal data through it; this is not legal advice"
        ],
        note: "PromptQuorum found no privacy policy, terms or imprint on frona.ai or in the documentation on 24 December 2026, so no company address, governing law or country is stated; the licence names Frona Labs as licensor."
      },
      pricingLicense: {
        id: "frona-pricing-license",
        title: "Frona Licence and Price",
        content: "According to the maker's licence, you may use, modify and self-host Frona except as an Agent Platform Service for third parties. PromptQuorum found no price list, plan or paid tier on [docs.frona.ai](https://docs.frona.ai) or in the repository.",
        items: [
          "Licence: Business Source License 1.1 (BSL 1.1), licensor Frona Labs, per the [LICENSE](https://github.com/fronalabs/frona/blob/main/LICENSE) file; the GitHub API shows it as \"Other\" because it is not an SPDX-detected licence",
          "The Additional Use Grant allows use \"provided that you may not use the Licensed Work as an Agent Platform Service,\" meaning a product or service that gives third parties the ability to create, manage or control AI agents; your own employees and contractors are excluded from that restriction",
          "The licence file states that the BSL is not an open-source licence; the Change Date is 28 February 2029, after which the work is available under Apache-2.0",
          "PromptQuorum therefore lists the licence by name and does not call Frona open source; the README badge reads BSL 1.1 and matches the file",
          "Running agents still costs whatever your chosen model provider, search service, Twilio account or server costs, outside Frona"
        ],
        note: "If the maker introduces plans or a commercial licence later, they would appear on its own pages; none was found on the date above."
      },
      whoShouldUse: {
        id: "who-should-use-frona",
        title: "Who Should Use Frona?",
        content: "Frona fits best if you are comfortable running Docker services and want one self-hosted platform for several agents with sandboxing and a credential vault, rather than a desktop installer or a single local chat model.",
        subsections: [
          {
            title: "Use Frona if",
            list: [
              "You run your own server or home lab and want a private, multi-user agent platform behind your own login or single sign-on",
              "You want agents that browse, run code and answer through Telegram, Slack, Discord or Signal, with actions checked against policies",
              "You want to connect a local Ollama model for some agents and a cloud provider for others, with fallbacks",
              "You like a credential vault with approval prompts rather than keys placed in agent prompts",
              "You accept source-available terms and are not planning to offer Frona to third parties as a hosted agent service"
            ]
          },
          {
            title: "Wait, or look elsewhere, if",
            list: [
              "You want a one-click desktop installer: Frona is a Docker Compose deployment and the release lists no installer",
              "You need every prompt to stay on your hardware by default: most listed providers are cloud services, so only the Ollama route keeps inference local, and agent network access defaults to full access",
              "You need a named company, address and jurisdiction behind the product; none is stated on the pages PromptQuorum read",
              "You need an OSI open-source licence: BSL 1.1 is not one, per the licence file, until it changes to Apache-2.0 in 2029",
              "You need Windows support from the maker: the docs state Linux as recommended and macOS for development only"
            ]
          }
        ]
      },
      competitors: {
        id: "frona-competitors",
        title: "Frona vs. Other Agent Platforms",
        content: "Frona is one of several self-hosted agent platforms. The maker publishes its own [comparison with OpenClaw and Hermes Agent](https://docs.frona.ai/platform/comparison.html); the entries below come from the PromptQuorum directory instead. See the [Local AI Directory](/directory) for the full catalog.",
        items: [
          "**[OpenClaw](https://openclaw.ai)**: a personal-agent project under the MIT licence with macOS and Linux installers on its releases page, while Frona is deployed as a container and uses BSL 1.1. See the [OpenClaw review](/power-local-llm/openclaw-review).",
          "**[Hermes Agent](https://hermesagent.com)**: an MIT-licensed personal agent that the PromptQuorum directory lists as working with Ollama, LM Studio, vLLM and llama.cpp; Frona's README emphasises a per-principal sandbox and a policy engine, under BSL 1.1 instead of MIT. See the [Hermes Agent review](/power-local-llm/hermes-agent-review).",
          "**[Agent Zero](https://github.com/agent0ai/agent-zero)**: an MIT-licensed, Docker-based autonomous agent with coding ability; Frona's README lists multi-user accounts, a credential vault and chat channels, under BSL 1.1 instead of MIT. See the [Agent Zero review](/power-local-llm/agent-zero-review)."
        ],
        note: "This is not an exhaustive list; the [Local AI Directory](/directory) holds the full, regularly updated catalog, including Frona's own directory entry."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Frona run AI models locally?",
            a: "Frona itself ships no models. According to its documentation, you connect providers: Ollama (self-hosted, no API key needed) can run models on your own machine, while Anthropic, OpenAI, Google Gemini, OpenRouter and the other listed providers are cloud services. Whether a given agent is local therefore depends on the provider you connect."
          },
          {
            q: "Is Frona free?",
            a: "PromptQuorum found no price, plan or paid tier on the maker's documentation or repository, and the licence allows use except as an Agent Platform Service for third parties. Running it still costs your server and any model provider or search service you connect."
          },
          {
            q: "Is Frona open source?",
            a: "The source is public on GitHub, but the licence is the Business Source License 1.1, and the licence file states it is not an open-source licence. It bars use as an Agent Platform Service and converts to Apache-2.0 on 28 February 2029."
          },
          {
            q: "Is there a hosted version of Frona?",
            a: "No. The maker's deployment documentation states that Frona is designed to run on your own infrastructure and that there is no hosted version."
          },
          {
            q: "What do I need to run Frona?",
            a: "Per the maker's requirements page: Docker 24 or later with Compose v2, or Podman, with at least 2 CPU cores, 4 GB RAM and 20 GB disk for the platform and at least one model connection; Linux is recommended for production. A local model through Ollama needs additional resources of its own."
          },
          {
            q: "Who makes Frona?",
            a: "The LICENSE file names Frona Labs as licensor and the GitHub organisation is \"Frona AI\". PromptQuorum found no privacy policy, terms, imprint or company address naming a country."
          },
          {
            q: "Does Frona work with MCP servers?",
            a: "Yes, per the README: MCP servers can be installed from the public registry, each runs in its own sandbox with its own policies, and a bridge mode exposes a single command to the model to save tokens."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://frona.ai",
            title: "Frona",
            description: "Official website, which redirects to the documentation home with the product description and latest release."
          },
          {
            url: "https://docs.frona.ai/platform/quickstart.html",
            title: "Frona Quickstart",
            description: "Docker Compose setup, ports and first-run wizard, read on 24 December 2026."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/requirements.html",
            title: "Frona Requirements",
            description: "Hardware, container runtime, network and supported provider list including Ollama."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/overview.html",
            title: "Frona Deployment Overview",
            description: "States that Frona runs on your own infrastructure and that there is no hosted version."
          },
          {
            url: "https://docs.frona.ai/platform/security/sandbox.html",
            title: "Frona Sandbox",
            description: "Filesystem, network and resource isolation, defaults and prompt-injection warning."
          },
          {
            url: "https://github.com/fronalabs/frona",
            title: "Frona on GitHub",
            description: "Canonical repository: README with security, features, quickstart and providers, star count and release history."
          },
          {
            url: "https://github.com/fronalabs/frona/blob/main/LICENSE",
            title: "Frona Licence",
            description: "Business Source License 1.1 with the Agent Platform Service restriction and the Apache-2.0 change date."
          },
          {
            url: "https://github.com/fronalabs/frona/releases",
            title: "Frona GitHub Releases",
            description: "Confirms release v2026.12.0 and earlier monthly releases, read on 24 December 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local AI Directory](/directory): the full catalog of local AI tools this article belongs to, including Frona's directory entry.",
          "[OpenClaw Review](/power-local-llm/openclaw-review): a personal-agent project with desktop installers and a plugin model for models and agent harnesses.",
          "[Hermes Agent Review](/power-local-llm/hermes-agent-review): an MIT-licensed personal agent that works with Ollama, LM Studio, vLLM and llama.cpp.",
          "[Agent Zero Review](/power-local-llm/agent-zero-review): a Docker-based autonomous agent with coding ability."
        ]
      }
    },
    originalSource: "https://docs.frona.ai",
    nugget: {
      angle: "AI agents in their own sandboxes",
      fact: "Per the README, every actor (agent, MCP server, app, channel) has its own policies, and each CLI tool call, MCP server and deployed app runs in its own sandboxed Linux process on your own server.",
      sourceUrl: "https://github.com/fronalabs/frona",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/frona-review-hero-de.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Advanced",
    audience: "Menschen, die mit Docker vertraut sind und eine selbst gehostete Assistenten-Plattform suchen, deren Agenten in Sandboxes im Web surfen, Code ausführen und ihnen über Chat-Apps antworten, optional mit einem lokalen Ollama-Modell, sowie alle, die selbst gehostete Agenten-Plattformen vergleichen",
    primaryTerm: "Frona",
    title: "Frona Review: KI-Agenten in Sandboxes, selbst gehostet",
    seoTitle: "Frona Review: KI-Agenten in Sandboxes, selbst gehostet",
    intro: "Frona ([frona.ai](https://frona.ai), Quellcode unter [github.com/fronalabs/frona](https://github.com/fronalabs/frona)) ist eine selbst gehostete Plattform für persönliche KI-Assistenten, mit der Sie laut Hersteller „autonome Agenten erstellen, die im Web surfen, Code ausführen, Apps bauen, Telefonanrufe führen, Arbeit untereinander delegieren und sich über Unterhaltungen hinweg Kontext merken\". Sie setzen sie mit Docker Compose auf Ihrem eigenen Server auf und öffnen einen Web-Chat; die Agenten führen ihre Befehle in Sandboxes aus, und das Modell dahinter stammt vom Anbieter, den Sie verbinden, einschließlich eines lokalen Ollama-Endpunkts. Dieser Test behandelt, was Frona leistet, wie Agenten, Sandbox und Gedächtnis funktionieren, was der Hersteller zu Datenschutz und Sicherheit sagt, die Lizenz BSL 1.1 und den Preis sowie den Vergleich mit anderen Agenten-Plattformen im PromptQuorum-Verzeichnis.",
    metaDescription: "Frona Review: KI-Agenten in Sandboxes auf eigenem Server, mit Gedächtnis, Chat-Kanälen und Ollama. Lizenz BSL 1.1, Einrichtung und Anforderungen.",
    readTime: "9 Min. Lesezeit",
    targetKeywords: [
      "Frona Test",
      "Frona KI-Agenten",
      "Frona selbst gehosteter KI-Assistent",
      "selbst gehostete KI-Agenten-Plattform",
      "Frona Ollama"
    ],
    leadAnswerBlock: "**Laut Hersteller führt Frona jeden Werkzeugbefehl eines Agenten, jeden MCP-Server und jede bereitgestellte App in einem eigenen Linux-Prozess in der Sandbox aus, auf einem Server unter Ihrer Kontrolle.** Sie setzen einen Container mit Docker Compose auf, öffnen einen Web-Chat und erstellen Agenten, die im Web surfen, Code ausführen, Apps bauen, ein Gedächtnis nutzen und über Chat-Apps wie Telegram oder Slack antworten. Frona bringt keine Modelle mit: Sie verbinden einen Anbieter, entweder Cloud-APIs wie OpenAI, Anthropic oder Google Gemini oder einen lokalen Ollama-Endpunkt, und laut Hersteller läuft der Datenverkehr direkt von Ihrer Instanz zu diesem Anbieter. Aktuell ist das Release v2026.12.0 unter der Business Source License 1.1.",
    quickAnswerTop: {
      de: {
        question: "Was ist Frona und was kostet es?",
        answer: "Frona ist eine selbst gehostete Plattform, auf der KI-Agenten laufen, mit denen Sie in einem Web-Chat oder über Messaging-Apps sprechen. Laut Hersteller gibt es keine gehostete Version, Sie betreiben es also selbst mit Docker oder Podman; PromptQuorum fand in der Dokumentation und im Repository des Herstellers weder Preis noch Tarif noch Bezahlstufe. Der Quellcode ist auf GitHub unter der Business Source License 1.1 öffentlich, die laut Lizenzdatei selbst keine Open-Source-Lizenz ist: Sie erlaubt die Nutzung außer als „Agent Platform Service\" für Dritte, und der Code wird am 28. Februar 2029 zu Apache-2.0. Die Besonderheit laut Hersteller: Jeder Agent, MCP-Server, jede App und jeder Kanal hat eigene Sandbox-Regeln.",
        bullets: [
          "Lizenz: BSL 1.1 laut LICENSE-Datei, Lizenzgeber Frona Labs, Apache-2.0 ab dem 28. Februar 2029",
          "Das GitHub-Repository hat rund 205 Sterne; aktuelles Release v2026.12.0 (15. Dezember 2026), letzte Aktualisierung des Projekts am 15. Dezember 2026",
          "Bringt keine Modelle mit: Agenten nutzen den verbundenen Anbieter, von Cloud-APIs bis zu einem lokalen Ollama-Endpunkt",
          "Laut Hersteller bleiben Ihre Daten bei einer Selbst-Installation auf Ihren Servern, und Zugangsdaten stammen aus einem Tresor und werden nie an LLM-Anbieter gesendet",
          "Vom Hersteller dokumentiertes Minimum für die Plattform selbst: 2 CPU-Kerne, 4 GB RAM und 20 GB Speicher, ohne lokales Modell"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Was ist Frona?",
        anchor: "what-is-frona"
      },
      {
        label: "So funktioniert Frona: Agenten, Sandbox und Gedächtnis",
        anchor: "how-it-works"
      },
      {
        label: "Frona einrichten",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Frona ein",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen von Frona",
        anchor: "hardware"
      },
      {
        label: "Frona mit lokalen Modellen",
        anchor: "local-models"
      },
      {
        label: "Was Sie mit Frona machen können",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler bei der Einrichtung",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Sicherheit",
        anchor: "frona-privacy"
      },
      {
        label: "Frona Lizenz und Preis",
        anchor: "frona-pricing-license"
      },
      {
        label: "Für wen eignet sich Frona?",
        anchor: "who-should-use-frona"
      },
      {
        label: "Frona im Vergleich zu anderen Agenten-Plattformen",
        anchor: "frona-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Inhalte",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung: Frona",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Frona ist eine selbst gehostete Plattform für persönliche KI-Assistenten (BSL 1.1, Quellcode auf GitHub), die laut Hersteller autonome Agenten in Sandboxes auf Ihrem eigenen Server betreibt und den von Ihnen verbundenen Modellanbieter nutzt: eine Cloud-API oder einen lokalen Ollama-Endpunkt."
          },
          {
            type: "plain-terms",
            text: "Stellen Sie sich einen privaten Chat-Assistenten vor, den Sie auf Ihrem eigenen Server installieren und der Dinge für Sie erledigen kann: Webseiten besuchen, Code ausführen und Ihnen in Telegram oder Slack antworten, wobei jede Aktion gegen Regeln geprüft wird, die Sie festlegen. Der Hersteller sagt, dass Ihre Daten auf Ihren Servern bleiben; das Modell hinter jedem Agenten kann aber je nach verbundenem Anbieter ein Cloud-Dienst oder ein lokales sein, prüfen Sie diese Wahl daher vor sensiblem Material."
          }
        ],
        items: [
          "Nur selbst gehostet (laut Hersteller gibt es keine gehostete Version): Docker oder Podman, Linux empfohlen, aktuell Release v2026.12.0, letzte Aktualisierung des Projekts am 15. Dezember 2026",
          "Lizenz BSL 1.1: Source-available, laut Lizenzdatei selbst nicht Open Source; Nutzung ist erlaubt außer als Agent Platform Service für Dritte, und der Code wird am 28. Februar 2029 zu Apache-2.0",
          "Anbieter laut README: Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral und weitere sowie Ollama (lokal); die Modellgruppe eines Agenten bestimmt, welchen er nutzt",
          "Sicherheit laut Hersteller: Jeder Tool-Aufruf, MCP-Server und jede bereitgestellte App läuft in einem eigenen Sandbox-Prozess unter einer gemeinsamen Richtlinien-Engine, mit einem Zugangsdaten-Tresor; der Netzwerkzugriff von Agenten ist standardmäßig uneingeschränkt, solange Sie ihn nicht beschränken",
          "Der Hersteller nennt weder Preis noch Bezahlplan; die Plattform braucht allein mindestens 4 GB RAM, ein lokales Modell braucht mehr"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Frona nicht praktisch getestet. Diese Rezension stützt sich auf die Dokumentation des Herstellers und sein GitHub-Repository."
          }
        ]
      },
      overview: {
        id: "what-is-frona",
        title: "Was ist Frona?",
        content: "Frona beschreibt sich als „persönlicher KI-Assistent\": „Sie erstellen autonome Agenten, geben ihnen Werkzeuge und sprechen über eine Chat-Oberfläche mit ihnen\", laut der Beschreibung des [GitHub-Repositorys](https://github.com/fronalabs/frona) und dem README. Es ist eine Agenten-Plattform, kein Modell-Runner: Jeder Agent wird mit einem System-Prompt, einer Modellgruppe und einer Liste von Werkzeugen konfiguriert.",
        items: [
          "Grundidee laut README: Sie setzen Frona auf Ihrer eigenen Infrastruktur auf und behalten die Kontrolle über Ihre Daten; die Engine ist in Rust geschrieben und läuft in einem einzigen Prozess in einem Container, mit einer Next.js-Weboberfläche",
          "Plattformen: Für den Produktivbetrieb wird ein Linux-Container-Host empfohlen, weil die Landlock-Sandbox nur unter Linux funktioniert; laut Dokumentation läuft Frona unter macOS für die Entwicklung mit eingeschränkter CLI-Sandbox, und Windows-Unterstützung wird nicht genannt",
          "Reife: Das Repository wurde im Februar 2026 angelegt, hat rund 205 GitHub-Sterne und veröffentlicht etwa monatlich Release-Tags (v2026.10.0, v2026.11.0, v2026.12.0), das neueste am 15. Dezember 2026",
          "Hersteller: Die LICENSE-Datei nennt Frona Labs als Lizenzgeber, die GitHub-Organisation heißt „Frona AI\"; PromptQuorum fand am 24. Dezember 2026 weder Datenschutzerklärung noch Nutzungsbedingungen, Impressum oder Firmenadresse auf frona.ai oder in der Dokumentation"
        ],
        note: "Lesen Sie unten [Datenschutz und Sicherheit](#frona-privacy), bevor Sie einem Agenten Zugriff auf sensible Dateien oder Konten geben."
      },
      features: {
        id: "how-it-works",
        title: "So funktioniert Frona: Agenten, Sandbox und Gedächtnis",
        content: "Laut [README](https://github.com/fronalabs/frona) und [docs.frona.ai](https://docs.frona.ai) lassen sich die Funktionen von Frona in diese Gruppen einteilen.",
        items: [
          "**Agenten und Delegation:** Frona bringt eingebaute Agenten mit (Assistant, Researcher, Developer, Receptionist) und erlaubt eigene; Agenten können Aufgaben an andere Agenten übergeben und Ergebnisse zurückerhalten",
          "**Anbieter und Modellgruppen:** Verbindungen decken Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral, Cohere, xAI, Groq, OpenRouter und weitere ab, dazu Ollama (lokal); eine Modellgruppe wählt ein Modell aus einer Verbindung und kann Ersatzmodelle auflisten",
          "**Sandbox und Richtlinien:** Laut Dokumentation läuft jeder Shell-, Python- oder Node.js-Befehl in einer Sandbox mit eigenem Arbeitsordner, und eine Richtlinien-Engine autorisiert Tool-Aufrufe, Dateizugriffe, Netzwerkziele und Port-Bindungen; Ressourcenlimits für CPU und Arbeitsspeicher gelten pro Agent",
          "**Zugangsdaten-Tresor:** Agenten fordern Zugangsdaten bei Bedarf an, und Sie genehmigen oder lehnen ab; das README nennt 1Password, Bitwarden, HashiCorp Vault und KeePass und erklärt, dass Geheimnisse weder im Agenten-Gedächtnis gespeichert noch an LLM-Anbieter gesendet werden",
          "**Gedächtnis:** Ein einfaches Gedächtnis-Backend speichert kompakte Fakten, und ein optionales PKM-Backend baut einen Wissensgraphen mit Belegen, Entitäten und Markdown-Seiten auf, den Sie in der Memory-Oberfläche einsehen können",
          "**Werkzeuge:** Browser-Automatisierung über Headless Chrome (Browserless), Websuche über SearXNG, Tavily, Brave Search und weitere, Code-Ausführung in der Sandbox, geplante Aufgaben und optionale ausgehende Telefonanrufe über Twilio",
          "**Kanäle und MCP:** Agenten sind über Telegram, Slack, Discord, WhatsApp, Signal und Twilio-SMS erreichbar; MCP-Server lassen sich aus der öffentlichen Registry installieren und laufen jeweils in einer eigenen Sandbox",
          "**Apps und Benutzer:** Agenten können nach Ihrer Freigabe Web-Apps bauen und bereitstellen, und die Plattform unterstützt mehrere Benutzer mit lokalen Konten und Single Sign-on über OpenID Connect"
        ],
        note: "Die Dokumentation des Herstellers nennt für den Netzwerkzugriff eines Agenten als Standard vollen Zugriff; die Beschränkung auf bestimmte Ziele oder das Abschalten ist eine Einstellung, die Sie pro Agent wählen."
      },
      getIt: {
        id: "get-it",
        title: "Frona einrichten",
        content: "**Frona wird als Docker-Compose-Stack installiert**: Sie legen eine Compose-Datei mit dem Frona-Image, Browserless und SearXNG an, führen `docker compose up -d` aus, öffnen `http://localhost:3001` und schließen den Einrichtungsassistenten ab, laut der am 24. Dezember 2026 gelesenen Schnellstart-Anleitung.",
        columns: [
          "Eintrag",
          "Bezugsquelle"
        ],
        rows: [
          {
            Eintrag: "Container-Image",
            Bezugsquelle: "`ghcr.io/fronalabs/frona` mit Docker 24+ und Compose v2 oder Podman"
          },
          {
            Eintrag: "Schnellstart",
            Bezugsquelle: "[Schnellstart auf docs.frona.ai](https://docs.frona.ai/platform/quickstart.html)"
          },
          {
            Eintrag: "Kubernetes",
            Bezugsquelle: "[Kubernetes-Anleitung](https://docs.frona.ai/platform/deployment/kubernetes.html)"
          },
          {
            Eintrag: "Quellcode",
            Bezugsquelle: "[github.com/fronalabs/frona](https://github.com/fronalabs/frona)"
          },
          {
            Eintrag: "Gehostete Version",
            Bezugsquelle: "Keine, laut Hersteller"
          }
        ],
        note: "Das aktuelle Release ist **v2026.12.0** (15. Dezember 2026), laut [github.com/fronalabs/frona/releases](https://github.com/fronalabs/frona/releases); das Release führt keinen Desktop-Installer auf. Die Dokumentation nennt als Minimum 2 CPU-Kerne, 4 GB RAM und 20 GB Speicher und empfiehlt für die Plattform 4+ Kerne, 8+ GB RAM und eine SSD mit 50+ GB; jede gleichzeitige Browser-Sitzung braucht zusätzlich etwa 200-500 MB."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Frona ein",
        content: "**Die Reihenfolge folgt dem Quickstart des Herstellers.**",
        numberedItems: [
          "Installieren Sie Docker mit Compose v2 oder Podman mit einem Compose-Anbieter.",
          "Legen Sie eine docker-compose.yml mit drei Diensten an, Frona (ghcr.io/fronalabs/frona), Browserless und SearXNG, indem Sie sie aus dem Quickstart übernehmen.",
          "Ersetzen Sie den Platzhalter für das SearXNG-Secret durch einen eigenen Zufallswert.",
          "Führen Sie `docker compose up -d` oder `podman compose up -d` aus.",
          "Öffnen Sie `http://localhost:3001` und legen Sie im Einrichtungsassistenten Ihr Konto an.",
          "Fügen Sie eine benannte Modellverbindung hinzu, wählen Sie eine Anmeldemethode und ein Modell."
        ],
        note: "Vollständige Compose-Datei: [Frona Quickstart](https://docs.frona.ai/platform/quickstart.html)."
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen von Frona",
        content: "**Das Minimum des Herstellers für die Plattform sind 2 CPU-Kerne, 4 GB RAM und 20 GB Speicherplatz.**",
        items: [
          "Empfohlen: 4 oder mehr Kerne, mindestens 8 GB RAM und eine SSD ab 50 GB",
          "Headless Chrome ist der größte Verbraucher: Jede gleichzeitige Browser-Sitzung belegt etwa 200-500 MB RAM, standardmäßig sind 10 Sitzungen erlaubt",
          "Ein lokales Modell über Ollama braucht Speicher und Rechenleistung zusätzlich zu diesen Werten",
          "Für den Produktivbetrieb wird Linux empfohlen"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Frona mit lokalen Modellen",
        content: "**Ollama ist der lokale Anbieter, den der Hersteller nennt; laut Dokumentation ist kein API-Schlüssel nötig.**",
        items: [
          "Fügen Sie Ollama als Modellverbindung hinzu und wählen Sie es in der Modellgruppe jedes Agenten, der lokal laufen soll",
          "Eine Modellgruppe kann Ersatzmodelle enthalten: Halten Sie für einen rein lokalen Agenten Cloud-Modelle aus dieser Liste heraus",
          "Websuche und Browser-Werkzeuge greifen auch mit lokalem Modell auf das Internet zu"
        ]
      },
      usage: {
        id: "usage",
        title: "Was Sie mit Frona machen können",
        content: "**Typische Aufgaben verbinden eine Chat-Anfrage mit Werkzeugen aus der Dokumentation.**",
        items: [
          "Ein Thema mit dem Browser und einem Suchdienst wie SearXNG recherchieren",
          "Eine wiederkehrende Prüfung per Cron-Aufgabe oder Heartbeat-Checkliste planen",
          "Einen Agenten unterwegs über Telegram, Slack, Discord oder Signal anschreiben",
          "Einen Agenten warten lassen, bis eine Antwort oder ein 2FA-Code eintrifft, und dann fortfahren",
          "Einen Agenten eine kleine Web-App bauen lassen und sie vor dem Start freigeben"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler bei der Einrichtung",
        content: "**Die meisten Fallstricke entstehen durch dokumentierte Voreinstellungen.**",
        items: [
          "Den Netzwerkzugriff auf der Voreinstellung „Vollzugriff\" lassen: Schränken Sie ihn je Agent ein oder schalten Sie ihn ab",
          "Die Zeile `seccomp:unconfined` entfernen und dann Ziele einschränken: Die Compose-Datei enthält sie für diese Funktion, sie lockert zugleich den Standard-Systemaufruffilter des Containers",
          "Produktiv auf macOS arbeiten, wo das CLI-Sandboxing laut Hersteller eingeschränkt ist",
          "Die Sandbox abschalten, um eine fehlgeschlagene Startprüfung zu umgehen, statt die Ursache zu beheben",
          "WhatsApp Personal oder Signal aktivieren, ohne die Hinweise zu verknüpften Geräten zu lesen"
        ]
      },
      privacy: {
        id: "frona-privacy",
        title: "Datenschutz und Sicherheit",
        content: "Frona beschreibt sich als von Grund auf selbst gehostet: Laut [README](https://github.com/fronalabs/frona) liegen Ihre Daten auf Ihren Servern, Sie wählen den LLM-Anbieter, und der Datenverkehr läuft direkt von Ihrer Instanz zu diesem Anbieter.",
        items: [
          "Der Hersteller erklärt, dass Geheimnisse weder im Agenten-Gedächtnis gespeichert noch an LLM-Anbieter gesendet werden und dass Sie Zugangsdaten in Echtzeit freigeben",
          "Nachrichten und Tool-Ergebnisse gehen weiterhin an den von Ihnen konfigurierten Modellanbieter, nach dessen eigenen Bedingungen; mit einem lokalen Ollama-Endpunkt bleiben sie in Ihrem Netzwerk, mit einer Cloud-API nicht",
          "Laut [Sandbox-Dokumentation](https://docs.frona.ai/platform/security/sandbox.html) laufen Befehle in einer Sandbox, die Dateien, Netzwerk und Ressourcen beschränkt, und der Server startet nicht, wenn die Sandbox-Prüfung fehlschlägt, es sei denn, die Sandbox ist abgeschaltet; die Dokumentation warnt, dass Prompt Injection eine reale Bedrohung ist",
          "Dieselbe Dokumentation nennt als Standard für den Netzwerkzugriff eines Agenten vollen Zugriff, und das README erklärt, keine Plattform könne LLMs perfekt sicher machen; PromptQuorum konnte die Sicherheitsangaben nicht unabhängig überprüfen",
          "Das README weist darauf hin, dass die Kanäle WhatsApp Personal und Signal verknüpfte Geräte nutzen, und empfiehlt, die Hinweise der Anbieter vor dem Aktivieren zu lesen",
          "Da Frona verarbeitet, was Sie eingeben, die Dateien, die Ihre Agenten lesen, und Nachrichten aus verbundenen Chat-Apps, prüfen Sie Einwilligung und geltende Datenschutzvorschriften, bevor Sie Nachrichten oder personenbezogene Daten anderer Personen hindurchleiten; das ist keine Rechtsberatung"
        ],
        note: "PromptQuorum fand am 24. Dezember 2026 weder Datenschutzerklärung noch Nutzungsbedingungen oder Impressum auf frona.ai oder in der Dokumentation, daher sind weder Firmenadresse noch anwendbares Recht oder Land genannt; die Lizenz nennt Frona Labs als Lizenzgeber."
      },
      pricingLicense: {
        id: "frona-pricing-license",
        title: "Frona Lizenz und Preis",
        content: "Laut Lizenz des Herstellers dürfen Sie Frona nutzen, ändern und selbst hosten, außer als Agent Platform Service für Dritte. PromptQuorum fand auf [docs.frona.ai](https://docs.frona.ai) und im Repository weder Preisliste noch Tarif noch Bezahlstufe.",
        items: [
          "Lizenz: Business Source License 1.1 (BSL 1.1), Lizenzgeber Frona Labs, laut Datei [LICENSE](https://github.com/fronalabs/frona/blob/main/LICENSE); die GitHub-API zeigt „Other\", weil es keine von SPDX erkannte Lizenz ist",
          "Der Additional Use Grant erlaubt die Nutzung, „solange Sie das lizenzierte Werk nicht als Agent Platform Service nutzen\", also als Produkt oder Dienst, der Dritten ermöglicht, KI-Agenten zu erstellen, zu verwalten oder zu steuern; Ihre eigenen Mitarbeitenden und Auftragnehmer sind von dieser Einschränkung ausgenommen",
          "Die Lizenzdatei erklärt, dass die BSL keine Open-Source-Lizenz ist; das Change Date ist der 28. Februar 2029, danach steht das Werk unter Apache-2.0",
          "PromptQuorum führt die Lizenz daher beim Namen und nennt Frona nicht Open Source; das README-Badge zeigt BSL 1.1 und stimmt mit der Datei überein",
          "Der Betrieb der Agenten kostet weiterhin, was Ihr gewählter Modellanbieter, Suchdienst, Twilio-Konto oder Server außerhalb von Frona kostet"
        ],
        note: "Sollte der Hersteller später Tarife oder eine kommerzielle Lizenz einführen, stünden sie auf seinen eigenen Seiten; am genannten Datum wurde keine gefunden."
      },
      whoShouldUse: {
        id: "who-should-use-frona",
        title: "Für wen eignet sich Frona?",
        content: "Frona passt am besten, wenn Sie Docker-Dienste betreiben können und eine selbst gehostete Plattform für mehrere Agenten mit Sandboxing und Zugangsdaten-Tresor suchen, statt eines Desktop-Installers oder eines einzelnen lokalen Chat-Modells.",
        subsections: [
          {
            title: "Frona nutzen, wenn",
            list: [
              "Sie einen eigenen Server oder ein Home-Lab betreiben und eine private Mehrbenutzer-Agentenplattform hinter eigenem Login oder Single Sign-on möchten",
              "Sie Agenten wünschen, die im Web surfen, Code ausführen und über Telegram, Slack, Discord oder Signal antworten, wobei Aktionen gegen Richtlinien geprüft werden",
              "Sie für einige Agenten ein lokales Ollama-Modell und für andere einen Cloud-Anbieter verbinden möchten, mit Ersatzmodellen",
              "Ihnen ein Zugangsdaten-Tresor mit Freigabeabfragen lieber ist als Schlüssel in Agenten-Prompts",
              "Sie Source-available-Bedingungen akzeptieren und Frona nicht als gehosteten Agentendienst für Dritte anbieten wollen"
            ]
          },
          {
            title: "Warten oder anderswo suchen, wenn",
            list: [
              "Sie einen Desktop-Installer per Klick wünschen: Frona ist eine Docker-Compose-Installation, und das Release führt keinen Installer auf",
              "Sie brauchen, dass jeder Prompt standardmäßig auf Ihrer Hardware bleibt: Die meisten aufgeführten Anbieter sind Cloud-Dienste, nur der Weg über Ollama hält die Inferenz lokal, und der Netzwerkzugriff von Agenten ist standardmäßig uneingeschränkt",
              "Sie ein benanntes Unternehmen, eine Adresse und eine Rechtsordnung hinter dem Produkt benötigen; auf den von PromptQuorum gelesenen Seiten steht keine",
              "Sie eine OSI-Open-Source-Lizenz brauchen: BSL 1.1 ist laut Lizenzdatei keine, bis sie 2029 zu Apache-2.0 wird",
              "Sie Windows-Unterstützung vom Hersteller brauchen: Die Dokumentation nennt Linux als empfohlen und macOS nur für die Entwicklung"
            ]
          }
        ]
      },
      competitors: {
        id: "frona-competitors",
        title: "Frona im Vergleich zu anderen Agenten-Plattformen",
        content: "Frona ist eine von mehreren selbst gehosteten Agenten-Plattformen. Der Hersteller veröffentlicht einen eigenen [Vergleich mit OpenClaw und Hermes Agent](https://docs.frona.ai/platform/comparison.html); die folgenden Einträge stammen stattdessen aus dem PromptQuorum-Verzeichnis. Den vollständigen Katalog finden Sie im [Local AI Directory](/de/directory).",
        items: [
          "**[OpenClaw](https://openclaw.ai)**: ein Personal-Agent-Projekt unter der MIT-Lizenz mit macOS- und Linux-Installern auf seiner Release-Seite, während Frona als Container bereitgestellt wird und BSL 1.1 nutzt. Siehe die [OpenClaw-Rezension](/de/power-local-llm/openclaw-review).",
          "**[Hermes Agent](https://hermesagent.com)**: ein persönlicher Agent unter MIT-Lizenz, den das PromptQuorum-Verzeichnis als kompatibel mit Ollama, LM Studio, vLLM und llama.cpp führt; Fronas README betont eine Sandbox pro Akteur und eine Richtlinien-Engine, unter BSL 1.1 statt MIT. Siehe die [Hermes-Agent-Rezension](/de/power-local-llm/hermes-agent-review).",
          "**[Agent Zero](https://github.com/agent0ai/agent-zero)**: ein MIT-lizenzierter, Docker-basierter autonomer Agent mit Coding-Fähigkeiten; Fronas README nennt Mehrbenutzer-Konten, einen Zugangsdaten-Tresor und Chat-Kanäle, unter BSL 1.1 statt MIT. Siehe die [Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review)."
        ],
        note: "Dies ist keine vollständige Liste; das [Local AI Directory](/de/directory) enthält den vollständigen, regelmäßig aktualisierten Katalog, einschließlich des eigenen Verzeichniseintrags von Frona."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Führt Frona KI-Modelle lokal aus?",
            a: "Frona selbst bringt keine Modelle mit. Laut Dokumentation verbinden Sie Anbieter: Ollama (selbst gehostet, kein API-Schlüssel nötig) kann Modelle auf Ihrem eigenen Rechner ausführen, während Anthropic, OpenAI, Google Gemini, OpenRouter und die übrigen aufgeführten Anbieter Cloud-Dienste sind. Ob ein Agent lokal arbeitet, hängt also vom verbundenen Anbieter ab."
          },
          {
            q: "Ist Frona kostenlos?",
            a: "PromptQuorum fand in der Dokumentation und im Repository des Herstellers weder Preis noch Tarif noch Bezahlstufe, und die Lizenz erlaubt die Nutzung außer als Agent Platform Service für Dritte. Der Betrieb kostet weiterhin Ihren Server und jeden verbundenen Modellanbieter oder Suchdienst."
          },
          {
            q: "Ist Frona Open Source?",
            a: "Der Quellcode ist auf GitHub öffentlich, die Lizenz ist aber die Business Source License 1.1, und die Lizenzdatei erklärt, dass sie keine Open-Source-Lizenz ist. Sie untersagt die Nutzung als Agent Platform Service und wird am 28. Februar 2029 zu Apache-2.0."
          },
          {
            q: "Gibt es eine gehostete Version von Frona?",
            a: "Nein. Die Deployment-Dokumentation des Herstellers erklärt, dass Frona für den Betrieb auf Ihrer eigenen Infrastruktur gedacht ist und es keine gehostete Version gibt."
          },
          {
            q: "Was brauche ich, um Frona zu betreiben?",
            a: "Laut Anforderungsseite des Herstellers: Docker 24 oder neuer mit Compose v2 oder Podman, mit mindestens 2 CPU-Kernen, 4 GB RAM und 20 GB Speicher für die Plattform und mindestens einer Modellverbindung; für den Produktivbetrieb wird Linux empfohlen. Ein lokales Modell über Ollama braucht zusätzlich eigene Ressourcen."
          },
          {
            q: "Wer steht hinter Frona?",
            a: "Die LICENSE-Datei nennt Frona Labs als Lizenzgeber, die GitHub-Organisation heißt „Frona AI\". PromptQuorum fand weder Datenschutzerklärung noch Nutzungsbedingungen, Impressum oder Firmenadresse mit Länderangabe."
          },
          {
            q: "Funktioniert Frona mit MCP-Servern?",
            a: "Ja, laut README: MCP-Server lassen sich aus der öffentlichen Registry installieren, jeder läuft in einer eigenen Sandbox mit eigenen Richtlinien, und ein Bridge-Modus stellt dem Modell einen einzelnen Befehl bereit, um Tokens zu sparen."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        links: [
          {
            url: "https://frona.ai",
            title: "Frona",
            description: "Offizielle Website, die auf die Dokumentations-Startseite mit Produktbeschreibung und aktuellem Release weiterleitet."
          },
          {
            url: "https://docs.frona.ai/platform/quickstart.html",
            title: "Frona Schnellstart",
            description: "Docker-Compose-Einrichtung, Ports und Einrichtungsassistent, gelesen am 24. Dezember 2026."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/requirements.html",
            title: "Frona Anforderungen",
            description: "Hardware, Container-Laufzeit, Netzwerk und Liste unterstützter Anbieter einschließlich Ollama."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/overview.html",
            title: "Frona Deployment-Überblick",
            description: "Erklärt, dass Frona auf Ihrer eigenen Infrastruktur läuft und es keine gehostete Version gibt."
          },
          {
            url: "https://docs.frona.ai/platform/security/sandbox.html",
            title: "Frona Sandbox",
            description: "Isolation von Dateien, Netzwerk und Ressourcen, Standardwerte und Warnung vor Prompt Injection."
          },
          {
            url: "https://github.com/fronalabs/frona",
            title: "Frona auf GitHub",
            description: "Kanonisches Repository: README mit Sicherheit, Funktionen, Schnellstart und Anbietern, Sternezahl und Release-Historie."
          },
          {
            url: "https://github.com/fronalabs/frona/blob/main/LICENSE",
            title: "Frona Lizenz",
            description: "Business Source License 1.1 mit der Agent-Platform-Service-Einschränkung und dem Apache-2.0-Änderungsdatum."
          },
          {
            url: "https://github.com/fronalabs/frona/releases",
            title: "Frona GitHub Releases",
            description: "Bestätigt Release v2026.12.0 und frühere Monats-Releases, gelesen am 24. Dezember 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Inhalte",
        items: [
          "[Local AI Directory](/de/directory): der vollständige Katalog lokaler KI-Tools, zu dem dieser Artikel gehört, einschließlich des Verzeichniseintrags von Frona.",
          "[OpenClaw-Rezension](/de/power-local-llm/openclaw-review): ein Personal-Agent-Projekt mit Desktop-Installern und einem Plugin-Modell für Modelle und Agenten-Harnesses.",
          "[Hermes-Agent-Rezension](/de/power-local-llm/hermes-agent-review): ein persönlicher Agent unter MIT-Lizenz, der mit Ollama, LM Studio, vLLM und llama.cpp arbeitet.",
          "[Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review): ein Docker-basierter autonomer Agent mit Coding-Fähigkeiten."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/frona-review-hero-fr.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Advanced",
    audience: "Les personnes à l'aise avec Docker qui veulent une plateforme d'assistant auto-hébergée dont les agents naviguent sur le web, exécutent du code et leur répondent depuis des applications de messagerie dans des sandboxes, éventuellement avec un modèle Ollama local, ainsi que celles qui comparent des plateformes d'agents auto-hébergées",
    primaryTerm: "Frona",
    title: "Avis Frona : des agents IA en sandbox chez vous",
    seoTitle: "Avis Frona : des agents IA en sandbox chez vous",
    intro: "Frona ([frona.ai](https://frona.ai), code source sur [github.com/fronalabs/frona](https://github.com/fronalabs/frona)) est une plateforme d'assistant IA personnel auto-hébergée qui, selon son éditeur, vous permet de « créer des agents autonomes qui naviguent sur le web, exécutent du code, construisent des applications, passent des appels téléphoniques, se délèguent du travail et se souviennent du contexte d'une conversation à l'autre ». Vous la déployez avec Docker Compose sur votre propre serveur et ouvrez un chat web ; les agents exécutent leurs commandes dans des sandboxes, et le modèle derrière eux vient du fournisseur que vous connectez, y compris un point d'accès Ollama local. Ce test présente ce que fait Frona, le fonctionnement de ses agents, de sa sandbox et de sa mémoire, ce que l'éditeur dit de la confidentialité et de la sécurité, sa licence BSL 1.1 et son prix, ainsi que la comparaison avec d'autres plateformes d'agents du répertoire PromptQuorum.",
    metaDescription: "Avis Frona : agents IA en sandbox sur votre serveur, avec mémoire, canaux de chat et Ollama. Licence BSL 1.1, étapes d'installation et configuration.",
    readTime: "9 min de lecture",
    targetKeywords: [
      "Test de Frona",
      "Frona agents IA",
      "Frona assistant IA auto-hébergé",
      "plateforme d'agents IA auto-hébergée",
      "Frona Ollama"
    ],
    leadAnswerBlock: "**Selon son éditeur, Frona exécute chaque commande d'outil d'un agent, chaque serveur MCP et chaque application déployée dans un processus Linux isolé distinct, sur un serveur que vous contrôlez.** Vous déployez un conteneur avec Docker Compose, ouvrez un chat web et créez des agents qui naviguent sur le web, exécutent du code, construisent des applications, utilisent une mémoire et répondent via des applications de messagerie comme Telegram ou Slack. Frona ne fournit aucun modèle : vous connectez un fournisseur, soit des API cloud comme OpenAI, Anthropic ou Google Gemini, soit un point d'accès Ollama local, et l'éditeur indique que le trafic va directement de votre instance à ce fournisseur. La version actuelle est v2026.12.0, sous la Business Source License 1.1.",
    quickAnswerTop: {
      fr: {
        question: "Qu'est-ce que Frona et combien ça coûte ?",
        answer: "Frona est une plateforme auto-hébergée pour exécuter des agents IA avec lesquels vous discutez dans un chat web ou via des applications de messagerie. Selon l'éditeur, il n'existe pas de version hébergée : vous l'exécutez vous-même avec Docker ou Podman ; PromptQuorum n'a trouvé ni prix, ni formule, ni offre payante dans la documentation ou le dépôt de l'éditeur. Le code source est public sur GitHub sous la Business Source License 1.1, qui, selon le fichier de licence lui-même, n'est pas une licence open source : elle autorise l'usage sauf en tant que « Agent Platform Service » proposé à des tiers, et le code passe sous Apache-2.0 le 28 février 2029. Sa particularité, selon l'éditeur : chaque agent, serveur MCP, application et canal a ses propres règles de sandbox.",
        bullets: [
          "Licence : BSL 1.1 selon le fichier LICENSE, concédant Frona Labs, Apache-2.0 à partir du 28 février 2029",
          "Le dépôt GitHub compte environ 205 étoiles ; version actuelle v2026.12.0 (15 décembre 2026), dernière mise à jour du projet le 15 décembre 2026",
          "Ne fournit aucun modèle : les agents utilisent le fournisseur connecté, des API cloud à un point d'accès Ollama local",
          "Selon l'éditeur, un déploiement auto-hébergé garde vos données sur vos serveurs, et les identifiants proviennent d'un coffre-fort et ne sont jamais envoyés aux fournisseurs de LLM",
          "Minimum documenté par l'éditeur pour la plateforme seule : 2 cœurs de processeur, 4 Go de RAM et 20 Go de disque, sans modèle local"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Qu'est-ce que Frona ?",
        anchor: "what-is-frona"
      },
      {
        label: "Fonctionnement de Frona : agents, sandbox et mémoire",
        anchor: "how-it-works"
      },
      {
        label: "Obtenir Frona",
        anchor: "get-it"
      },
      {
        label: "Installer Frona",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle de Frona",
        anchor: "hardware"
      },
      {
        label: "Frona avec des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Ce que vous pouvez faire avec Frona",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes à l'installation",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et sécurité",
        anchor: "frona-privacy"
      },
      {
        label: "Licence et prix de Frona",
        anchor: "frona-pricing-license"
      },
      {
        label: "À qui s'adresse Frona ?",
        anchor: "who-should-use-frona"
      },
      {
        label: "Frona face aux autres plateformes d'agents",
        anchor: "frona-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "Points clés : Frona",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Frona est une plateforme d'assistant IA personnel auto-hébergée (BSL 1.1, code source sur GitHub) qui, selon son éditeur, exécute des agents autonomes dans des sandboxes sur votre propre serveur, avec le fournisseur de modèles que vous connectez : une API cloud ou un point d'accès Ollama local."
          },
          {
            type: "plain-terms",
            text: "Imaginez un assistant de chat privé que vous installez sur votre propre serveur et qui peut agir pour vous : consulter des sites web, exécuter du code et vous répondre dans Telegram ou Slack, chaque action étant vérifiée par rapport à des règles que vous définissez. L'éditeur indique que vos données restent sur vos serveurs, mais le modèle derrière chaque agent peut être un service cloud ou un modèle local selon le fournisseur connecté ; vérifiez ce choix avant d'utiliser des données sensibles."
          }
        ],
        items: [
          "Uniquement auto-hébergé (l'éditeur indique qu'il n'y a pas de version hébergée) : Docker ou Podman, Linux recommandé, version actuelle v2026.12.0, dernière mise à jour du projet le 15 décembre 2026",
          "Licence BSL 1.1 : code disponible mais, selon le fichier de licence lui-même, pas open source ; l'usage est autorisé sauf en tant qu'Agent Platform Service proposé à des tiers, et le code passe sous Apache-2.0 le 28 février 2029",
          "Fournisseurs selon le README : Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral et d'autres, ainsi qu'Ollama (local) ; le groupe de modèles d'un agent détermine celui qu'il utilise",
          "Sécurité selon l'éditeur : chaque appel d'outil, serveur MCP et application déployée s'exécute dans son propre processus en sandbox sous un moteur de politiques unique, avec un coffre-fort d'identifiants ; l'accès réseau des agents est complet par défaut tant que vous ne le restreignez pas",
          "L'éditeur n'indique ni prix ni formule payante ; la plateforme seule demande au moins 4 Go de RAM, et un modèle local en demande davantage"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas testé Frona en pratique. Cet avis repose sur la documentation de l'éditeur et son dépôt GitHub."
          }
        ]
      },
      overview: {
        id: "what-is-frona",
        title: "Qu'est-ce que Frona ?",
        content: "Frona se décrit comme « un assistant IA personnel » : « Vous créez des agents autonomes, vous leur donnez des outils et vous leur parlez via une interface de chat », selon la description de son [dépôt GitHub](https://github.com/fronalabs/frona) et son README. C'est une plateforme d'agents, pas un exécuteur de modèles : chaque agent est configuré avec un prompt système, un groupe de modèles et une liste d'outils.",
        items: [
          "Idée centrale selon le README : vous déployez Frona sur votre propre infrastructure et gardez le contrôle de vos données ; le moteur est écrit en Rust et s'exécute dans un seul processus à l'intérieur d'un conteneur, avec une interface web Next.js",
          "Plateformes : un hôte de conteneurs Linux est recommandé en production car la sandbox Landlock ne fonctionne que sous Linux ; selon la documentation, macOS convient au développement avec une sandbox CLI limitée, et aucune prise en charge de Windows n'est indiquée",
          "Maturité : le dépôt a été créé en février 2026, compte environ 205 étoiles GitHub et publie des versions à peu près chaque mois (v2026.10.0, v2026.11.0, v2026.12.0), la dernière le 15 décembre 2026",
          "Éditeur : le fichier LICENSE nomme Frona Labs comme concédant et l'organisation GitHub s'appelle « Frona AI » ; PromptQuorum n'a trouvé le 24 décembre 2026 ni politique de confidentialité, ni conditions, ni mentions légales, ni adresse d'entreprise sur frona.ai ou dans la documentation"
        ],
        note: "Lisez [Confidentialité et sécurité](#frona-privacy) ci-dessous avant de donner à un agent l'accès à des fichiers ou comptes sensibles."
      },
      features: {
        id: "how-it-works",
        title: "Fonctionnement de Frona : agents, sandbox et mémoire",
        content: "Selon le [README](https://github.com/fronalabs/frona) et [docs.frona.ai](https://docs.frona.ai), les fonctions de Frona se répartissent en ces groupes.",
        items: [
          "**Agents et délégation :** Frona fournit des agents intégrés (Assistant, Researcher, Developer, Receptionist) et permet d'en créer ; les agents peuvent confier des tâches à d'autres agents et recevoir les résultats",
          "**Fournisseurs et groupes de modèles :** les connexions couvrent Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral, Cohere, xAI, Groq, OpenRouter et d'autres, ainsi qu'Ollama (local) ; un groupe de modèles choisit un modèle dans une connexion et peut lister des modèles de secours",
          "**Sandbox et politiques :** selon la documentation, chaque commande shell, Python ou Node.js s'exécute dans une sandbox avec son propre dossier de travail, et un moteur de politiques autorise les appels d'outils, l'accès aux fichiers, les destinations réseau et les liaisons de ports ; des limites de CPU et de mémoire s'appliquent par agent",
          "**Coffre-fort d'identifiants :** les agents demandent des identifiants au besoin et vous approuvez ou refusez ; le README cite 1Password, Bitwarden, HashiCorp Vault et KeePass et indique que les secrets ne sont jamais conservés dans la mémoire de l'agent ni envoyés aux fournisseurs de LLM",
          "**Mémoire :** un moteur de mémoire de base conserve des faits compacts, et un moteur PKM optionnel construit un graphe de connaissances avec preuves, entités et pages Markdown que vous pouvez consulter dans l'interface Memory",
          "**Outils :** automatisation du navigateur via Chrome sans interface (Browserless), recherche web via SearXNG, Tavily, Brave Search et d'autres, exécution de code en sandbox, tâches planifiées et appels téléphoniques sortants optionnels via Twilio",
          "**Canaux et MCP :** les agents sont joignables via Telegram, Slack, Discord, WhatsApp, Signal et SMS Twilio ; les serveurs MCP s'installent depuis le registre public et s'exécutent chacun dans sa propre sandbox",
          "**Applications et utilisateurs :** les agents peuvent construire et déployer des applications web après votre approbation, et la plateforme gère plusieurs utilisateurs avec des comptes locaux et l'authentification unique OpenID Connect"
        ],
        note: "La documentation de l'éditeur indique que l'accès réseau d'un agent est complet par défaut ; le restreindre à des destinations précises ou le couper est un réglage que vous choisissez agent par agent."
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Frona",
        content: "**Frona s'installe sous forme de pile Docker Compose** : vous créez un fichier compose avec l'image Frona, Browserless et SearXNG, lancez `docker compose up -d`, ouvrez `http://localhost:3001` et terminez l'assistant de configuration, selon le guide de démarrage rapide lu le 24 décembre 2026.",
        columns: [
          "Élément",
          "Où l'obtenir"
        ],
        rows: [
          {
            "Élément": "Image de conteneur",
            "Où l'obtenir": "`ghcr.io/fronalabs/frona` avec Docker 24+ et Compose v2 ou Podman"
          },
          {
            "Élément": "Démarrage rapide",
            "Où l'obtenir": "[Démarrage rapide sur docs.frona.ai](https://docs.frona.ai/platform/quickstart.html)"
          },
          {
            "Élément": "Kubernetes",
            "Où l'obtenir": "[Guide Kubernetes](https://docs.frona.ai/platform/deployment/kubernetes.html)"
          },
          {
            "Élément": "Code source",
            "Où l'obtenir": "[github.com/fronalabs/frona](https://github.com/fronalabs/frona)"
          },
          {
            "Élément": "Version hébergée",
            "Où l'obtenir": "Aucune, selon l'éditeur"
          }
        ],
        note: "La version actuelle est **v2026.12.0** (15 décembre 2026), selon [github.com/fronalabs/frona/releases](https://github.com/fronalabs/frona/releases) ; la version ne propose aucun installateur de bureau. La documentation indique un minimum de 2 cœurs de processeur, 4 Go de RAM et 20 Go de disque, et recommande 4 cœurs ou plus, 8 Go de RAM ou plus et un SSD de 50 Go ou plus pour la plateforme ; chaque session de navigateur simultanée utilise environ 200 à 500 Mo supplémentaires."
      },
      setup: {
        id: "setup",
        title: "Installer Frona",
        content: "**L'ordre suit le guide de démarrage de l'éditeur.**",
        numberedItems: [
          "Installez Docker avec Compose v2, ou Podman avec un fournisseur Compose.",
          "Créez un docker-compose.yml avec trois services, Frona (ghcr.io/fronalabs/frona), Browserless et SearXNG, en le copiant depuis le guide de démarrage.",
          "Remplacez la valeur d'exemple du secret SearXNG par une valeur aléatoire personnelle.",
          "Lancez `docker compose up -d` ou `podman compose up -d`.",
          "Ouvrez `http://localhost:3001` et créez votre compte dans l'assistant de configuration.",
          "Ajoutez une connexion de modèle nommée, choisissez une méthode de connexion et un modèle."
        ],
        note: "Fichier Compose complet : [guide de démarrage Frona](https://docs.frona.ai/platform/quickstart.html)."
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle de Frona",
        content: "**Le minimum indiqué par l'éditeur pour la plateforme est de 2 cœurs, 4 Go de RAM et 20 Go de disque.**",
        items: [
          "Recommandé : 4 cœurs ou plus, au moins 8 Go de RAM et un SSD d'au moins 50 Go",
          "Chrome sans interface est l'élément le plus lourd : chaque session de navigateur simultanée utilise environ 200 à 500 Mo de RAM, et 10 sessions sont autorisées par défaut",
          "Un modèle local exécuté par Ollama demande de la mémoire et du calcul en plus",
          "Linux est recommandé en production"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Frona avec des modèles locaux",
        content: "**Ollama est le fournisseur local cité par l'éditeur, sans clé API selon la documentation.**",
        items: [
          "Ajoutez Ollama comme connexion de modèle, puis choisissez-le dans le groupe de modèles de chaque agent qui doit rester local",
          "Un groupe de modèles peut contenir des modèles de repli : écartez les modèles cloud de cette liste pour un agent strictement local",
          "La recherche web et le navigateur accèdent à Internet même avec un modèle local"
        ]
      },
      usage: {
        id: "usage",
        title: "Ce que vous pouvez faire avec Frona",
        content: "**Les tâches courantes associent une demande en chat aux outils documentés.**",
        items: [
          "Étudier un sujet avec le navigateur et un service de recherche comme SearXNG",
          "Planifier une vérification récurrente avec une tâche cron ou une liste heartbeat",
          "Écrire à un agent depuis Telegram, Slack, Discord ou Signal loin de l'interface web",
          "Faire patienter un agent jusqu'à une réponse ou un code 2FA, puis le laisser continuer",
          "Demander à un agent de créer une petite application web et l'approuver avant sa mise en ligne"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes à l'installation",
        content: "**La plupart des pièges viennent de réglages par défaut documentés.**",
        items: [
          "Laisser l'accès réseau sur « accès complet », la valeur par défaut : limitez-le ou coupez-le par agent",
          "Supprimer la ligne `seccomp:unconfined` puis restreindre les destinations : le fichier Compose l'inclut pour cette fonction, et elle assouplit aussi le filtrage d'appels système par défaut du conteneur",
          "Exploiter Frona en production sur macOS, où l'éditeur indique un sandboxing CLI limité",
          "Désactiver la sandbox pour contourner un contrôle de démarrage en échec au lieu d'en corriger la cause",
          "Activer WhatsApp Personal ou Signal sans lire les avis sur les appareils liés"
        ]
      },
      privacy: {
        id: "frona-privacy",
        title: "Confidentialité et sécurité",
        content: "Frona se décrit comme auto-hébergé dès la conception : selon le [README](https://github.com/fronalabs/frona), vos données résident sur vos serveurs, vous choisissez le fournisseur de LLM, et le trafic va directement de votre instance à ce fournisseur.",
        items: [
          "L'éditeur indique que les secrets ne sont jamais conservés dans la mémoire de l'agent ni envoyés aux fournisseurs de LLM, et que vous approuvez les identifiants en temps réel",
          "Les messages et résultats d'outils vont toujours au fournisseur de modèles que vous configurez, selon ses propres conditions ; avec un point d'accès Ollama local, ils restent sur votre réseau, avec une API cloud ce n'est pas le cas",
          "Selon la [documentation de la sandbox](https://docs.frona.ai/platform/security/sandbox.html), les commandes s'exécutent dans une sandbox qui restreint fichiers, réseau et ressources, et le serveur refuse de démarrer si la vérification de la sandbox échoue, sauf si la sandbox est désactivée ; la documentation avertit que l'injection de prompt est une menace réelle",
          "La même documentation indique que l'accès réseau d'un agent est complet par défaut, et le README précise qu'aucune plateforme ne peut rendre les LLM parfaitement sûrs ; PromptQuorum n'a pas pu vérifier ces affirmations de sécurité de façon indépendante",
          "Le README note que les canaux WhatsApp Personal et Signal utilisent des intégrations d'appareils liés et invite à lire les avis des fournisseurs avant de les activer",
          "Comme Frona traite ce que vous saisissez, les fichiers que lisent vos agents et les messages d'applications de chat connectées, vérifiez le consentement et les règles de protection des données applicables avant d'y faire passer les messages ou données personnelles d'autres personnes ; ceci n'est pas un conseil juridique"
        ],
        note: "PromptQuorum n'a trouvé le 24 décembre 2026 ni politique de confidentialité, ni conditions, ni mentions légales sur frona.ai ou dans la documentation ; aucune adresse d'entreprise, loi applicable ni pays n'est donc indiqué ; la licence nomme Frona Labs comme concédant."
      },
      pricingLicense: {
        id: "frona-pricing-license",
        title: "Licence et prix de Frona",
        content: "Selon la licence de l'éditeur, vous pouvez utiliser, modifier et auto-héberger Frona, sauf en tant qu'Agent Platform Service pour des tiers. PromptQuorum n'a trouvé ni liste de prix, ni formule, ni offre payante sur [docs.frona.ai](https://docs.frona.ai) ou dans le dépôt.",
        items: [
          "Licence : Business Source License 1.1 (BSL 1.1), concédant Frona Labs, selon le fichier [LICENSE](https://github.com/fronalabs/frona/blob/main/LICENSE) ; l'API GitHub l'affiche comme « Other » car ce n'est pas une licence détectée par SPDX",
          "L'Additional Use Grant autorise l'usage « à condition que vous n'utilisiez pas l'œuvre sous licence en tant qu'Agent Platform Service », c'est-à-dire un produit ou service permettant à des tiers de créer, gérer ou contrôler des agents IA ; vos propres employés et prestataires sont exclus de cette restriction",
          "Le fichier de licence indique que la BSL n'est pas une licence open source ; la Change Date est le 28 février 2029, après quoi l'œuvre est disponible sous Apache-2.0",
          "PromptQuorum cite donc la licence par son nom et ne qualifie pas Frona d'open source ; le badge du README indique BSL 1.1 et correspond au fichier",
          "L'exécution des agents coûte toujours ce que coûtent votre fournisseur de modèles, votre service de recherche, votre compte Twilio ou votre serveur, en dehors de Frona"
        ],
        note: "Si l'éditeur introduit plus tard des formules ou une licence commerciale, elles figureraient sur ses propres pages ; aucune n'a été trouvée à la date indiquée."
      },
      whoShouldUse: {
        id: "who-should-use-frona",
        title: "À qui s'adresse Frona ?",
        content: "Frona convient surtout si vous savez exploiter des services Docker et voulez une plateforme auto-hébergée pour plusieurs agents avec sandbox et coffre-fort d'identifiants, plutôt qu'un installateur de bureau ou un modèle de chat local unique.",
        subsections: [
          {
            title: "Utilisez Frona si",
            list: [
              "Vous exploitez votre propre serveur ou home lab et voulez une plateforme d'agents privée et multi-utilisateurs derrière votre propre connexion ou authentification unique",
              "Vous voulez des agents qui naviguent sur le web, exécutent du code et répondent via Telegram, Slack, Discord ou Signal, avec des actions vérifiées par des politiques",
              "Vous voulez connecter un modèle Ollama local pour certains agents et un fournisseur cloud pour d'autres, avec des modèles de secours",
              "Vous préférez un coffre-fort d'identifiants avec demandes d'approbation à des clés placées dans les prompts des agents",
              "Vous acceptez des conditions de type source disponible et ne comptez pas proposer Frona à des tiers comme service d'agents hébergé"
            ]
          },
          {
            title: "Attendez, ou cherchez ailleurs, si",
            list: [
              "Vous voulez un installateur de bureau en un clic : Frona est un déploiement Docker Compose et la version ne propose aucun installateur",
              "Vous avez besoin que chaque prompt reste par défaut sur votre matériel : la plupart des fournisseurs listés sont des services cloud, seule la voie Ollama garde l'inférence locale, et l'accès réseau des agents est complet par défaut",
              "Vous avez besoin d'une entreprise nommée, d'une adresse et d'une juridiction derrière le produit ; aucune n'est indiquée sur les pages lues par PromptQuorum",
              "Vous avez besoin d'une licence open source reconnue par l'OSI : la BSL 1.1 n'en est pas une, selon le fichier de licence, jusqu'au passage à Apache-2.0 en 2029",
              "Vous avez besoin d'une prise en charge de Windows par l'éditeur : la documentation recommande Linux et ne cite macOS que pour le développement"
            ]
          }
        ]
      },
      competitors: {
        id: "frona-competitors",
        title: "Frona face aux autres plateformes d'agents",
        content: "Frona est l'une des plateformes d'agents auto-hébergées. L'éditeur publie sa propre [comparaison avec OpenClaw et Hermes Agent](https://docs.frona.ai/platform/comparison.html) ; les entrées ci-dessous proviennent plutôt du répertoire PromptQuorum. Consultez le [Local AI Directory](/fr/directory) pour le catalogue complet.",
        items: [
          "**[OpenClaw](https://openclaw.ai)** : un projet d'agent personnel sous licence MIT avec des installateurs macOS et Linux sur sa page de versions, alors que Frona se déploie en conteneur et utilise la BSL 1.1. Voir le [test d'OpenClaw](/fr/power-local-llm/openclaw-review).",
          "**[Hermes Agent](https://hermesagent.com)** : un agent personnel sous licence MIT que le répertoire PromptQuorum indique compatible avec Ollama, LM Studio, vLLM et llama.cpp ; le README de Frona met en avant une sandbox par acteur et un moteur de politiques, sous BSL 1.1 au lieu de MIT. Voir le [test de Hermes Agent](/fr/power-local-llm/hermes-agent-review).",
          "**[Agent Zero](https://github.com/agent0ai/agent-zero)** : un agent autonome sous licence MIT, basé sur Docker, avec des capacités de codage ; le README de Frona cite des comptes multi-utilisateurs, un coffre-fort d'identifiants et des canaux de chat, sous BSL 1.1 au lieu de MIT. Voir le [test d'Agent Zero](/fr/power-local-llm/agent-zero-review)."
        ],
        note: "Cette liste n'est pas exhaustive ; le [Local AI Directory](/fr/directory) contient le catalogue complet et régulièrement mis à jour, y compris l'entrée de Frona."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Frona exécute-t-il des modèles d'IA en local ?",
            a: "Frona ne fournit lui-même aucun modèle. Selon sa documentation, vous connectez des fournisseurs : Ollama (auto-hébergé, sans clé API) peut exécuter des modèles sur votre propre machine, tandis qu'Anthropic, OpenAI, Google Gemini, OpenRouter et les autres fournisseurs listés sont des services cloud. Qu'un agent soit local dépend donc du fournisseur connecté."
          },
          {
            q: "Frona est-il gratuit ?",
            a: "PromptQuorum n'a trouvé ni prix, ni formule, ni offre payante dans la documentation ou le dépôt de l'éditeur, et la licence autorise l'usage sauf en tant qu'Agent Platform Service pour des tiers. L'exécution coûte toujours votre serveur et tout fournisseur de modèles ou service de recherche connecté."
          },
          {
            q: "Frona est-il open source ?",
            a: "Le code source est public sur GitHub, mais la licence est la Business Source License 1.1, et le fichier de licence indique qu'elle n'est pas une licence open source. Elle interdit l'usage en tant qu'Agent Platform Service et passe sous Apache-2.0 le 28 février 2029."
          },
          {
            q: "Existe-t-il une version hébergée de Frona ?",
            a: "Non. La documentation de déploiement de l'éditeur indique que Frona est conçu pour fonctionner sur votre propre infrastructure et qu'il n'existe pas de version hébergée."
          },
          {
            q: "De quoi ai-je besoin pour exécuter Frona ?",
            a: "Selon la page des prérequis de l'éditeur : Docker 24 ou plus récent avec Compose v2, ou Podman, avec au moins 2 cœurs de processeur, 4 Go de RAM et 20 Go de disque pour la plateforme et au moins une connexion de modèle ; Linux est recommandé en production. Un modèle local via Ollama demande en plus ses propres ressources."
          },
          {
            q: "Qui développe Frona ?",
            a: "Le fichier LICENSE nomme Frona Labs comme concédant et l'organisation GitHub s'appelle « Frona AI ». PromptQuorum n'a trouvé ni politique de confidentialité, ni conditions, ni mentions légales, ni adresse d'entreprise indiquant un pays."
          },
          {
            q: "Frona fonctionne-t-il avec des serveurs MCP ?",
            a: "Oui, selon le README : les serveurs MCP s'installent depuis le registre public, chacun s'exécute dans sa propre sandbox avec ses propres politiques, et un mode passerelle expose une seule commande au modèle pour économiser des tokens."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://frona.ai",
            title: "Frona",
            description: "Site officiel, qui redirige vers l'accueil de la documentation avec la description du produit et la dernière version."
          },
          {
            url: "https://docs.frona.ai/platform/quickstart.html",
            title: "Démarrage rapide de Frona",
            description: "Installation Docker Compose, ports et assistant de première exécution, lus le 24 décembre 2026."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/requirements.html",
            title: "Prérequis de Frona",
            description: "Matériel, environnement de conteneurs, réseau et liste des fournisseurs pris en charge dont Ollama."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/overview.html",
            title: "Présentation du déploiement de Frona",
            description: "Indique que Frona fonctionne sur votre propre infrastructure et qu'il n'existe pas de version hébergée."
          },
          {
            url: "https://docs.frona.ai/platform/security/sandbox.html",
            title: "Sandbox de Frona",
            description: "Isolation des fichiers, du réseau et des ressources, valeurs par défaut et avertissement sur l'injection de prompt."
          },
          {
            url: "https://github.com/fronalabs/frona",
            title: "Frona sur GitHub",
            description: "Dépôt de référence : README avec sécurité, fonctions, démarrage rapide et fournisseurs, nombre d'étoiles et historique des versions."
          },
          {
            url: "https://github.com/fronalabs/frona/blob/main/LICENSE",
            title: "Licence de Frona",
            description: "Business Source License 1.1 avec la restriction Agent Platform Service et la date de passage à Apache-2.0."
          },
          {
            url: "https://github.com/fronalabs/frona/releases",
            title: "Versions GitHub de Frona",
            description: "Confirme la version v2026.12.0 et les versions mensuelles précédentes, lues le 24 décembre 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Local AI Directory](/fr/directory) : le catalogue complet des outils d'IA locale auquel appartient cet article, y compris l'entrée de Frona.",
          "[Test d'OpenClaw](/fr/power-local-llm/openclaw-review) : un projet d'agent personnel avec installateurs de bureau et un modèle de plugins pour les modèles et les harnais d'agents.",
          "[Test de Hermes Agent](/fr/power-local-llm/hermes-agent-review) : un agent personnel sous licence MIT qui fonctionne avec Ollama, LM Studio, vLLM et llama.cpp.",
          "[Test d'Agent Zero](/fr/power-local-llm/agent-zero-review) : un agent autonome basé sur Docker avec des capacités de codage."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/frona-review-hero-es.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Advanced",
    audience: "Personas que se manejan con Docker y quieren una plataforma de asistente autoalojada cuyos agentes naveguen por la web, ejecuten código y les respondan desde apps de mensajería dentro de sandboxes, opcionalmente con un modelo local de Ollama, y quienes comparan plataformas de agentes autoalojadas",
    primaryTerm: "Frona",
    title: "Reseña de Frona: agentes de IA en sandbox en tu servidor",
    seoTitle: "Reseña de Frona: agentes de IA en sandbox en tu servidor",
    intro: "Frona ([frona.ai](https://frona.ai), código fuente en [github.com/fronalabs/frona](https://github.com/fronalabs/frona)) es una plataforma de asistente de IA personal autoalojada que, según su creador, te permite «crear agentes autónomos que navegan por la web, ejecutan código, crean aplicaciones, hacen llamadas telefónicas, se delegan trabajo entre sí y recuerdan el contexto entre conversaciones». La despliegas con Docker Compose en tu propio servidor y abres un chat web; los agentes ejecutan sus comandos dentro de sandboxes, y el modelo que hay detrás procede del proveedor que conectes, incluido un endpoint local de Ollama. Esta reseña explica qué hace Frona, cómo funcionan sus agentes, su sandbox y su memoria, qué dice el creador sobre privacidad y seguridad, su licencia BSL 1.1 y su precio, y cómo se compara con otras plataformas de agentes del directorio de PromptQuorum.",
    metaDescription: "Reseña de Frona: agentes de IA en sandbox en tu servidor, con memoria, canales de chat y Ollama. Licencia BSL 1.1, pasos de instalación y requisitos.",
    readTime: "9 min de lectura",
    targetKeywords: [
      "Reseña de Frona",
      "Frona agentes de IA",
      "Frona asistente de IA autoalojado",
      "plataforma de agentes de IA autoalojada",
      "Frona Ollama"
    ],
    leadAnswerBlock: "**Según su creador, Frona ejecuta cada comando de herramienta de un agente, cada servidor MCP y cada app desplegada en su propio proceso Linux aislado, en un servidor que tú controlas.** Despliegas un contenedor con Docker Compose, abres un chat web y creas agentes que navegan por la web, ejecutan código, crean aplicaciones, usan memoria y responden a través de apps de mensajería como Telegram o Slack. Frona no incluye modelos: conectas un proveedor, ya sean APIs en la nube como OpenAI, Anthropic o Google Gemini, o un endpoint local de Ollama, y el creador afirma que el tráfico va directamente de tu instancia a ese proveedor. La versión actual es v2026.12.0, con la Business Source License 1.1.",
    quickAnswerTop: {
      es: {
        question: "¿Qué es Frona y cuánto cuesta?",
        answer: "Frona es una plataforma autoalojada para ejecutar agentes de IA con los que hablas en un chat web o a través de apps de mensajería. Según el creador, no existe una versión alojada, así que la ejecutas tú con Docker o Podman; PromptQuorum no encontró precio, plan ni nivel de pago en la documentación ni en el repositorio del creador. El código fuente es público en GitHub con la Business Source License 1.1, que según el propio archivo de licencia no es una licencia de código abierto: permite el uso salvo como «Agent Platform Service» ofrecido a terceros, y el código pasa a Apache-2.0 el 28 de febrero de 2029. Su rasgo distintivo, según el creador: cada agente, servidor MCP, app y canal tiene sus propias reglas de sandbox.",
        bullets: [
          "Licencia: BSL 1.1 según el archivo LICENSE, licenciante Frona Labs, Apache-2.0 a partir del 28 de febrero de 2029",
          "El repositorio de GitHub tiene unas 205 estrellas; versión actual v2026.12.0 (15 de diciembre de 2026), última actualización del proyecto el 15 de diciembre de 2026",
          "No incluye modelos: los agentes usan el proveedor que conectes, desde APIs en la nube hasta un endpoint local de Ollama",
          "Según el creador, una instalación autoalojada mantiene tus datos en tus servidores, y las credenciales salen de una bóveda y nunca se envían a los proveedores de LLM",
          "Mínimo documentado por el creador para la plataforma en sí: 2 núcleos de CPU, 4 GB de RAM y 20 GB de disco, sin modelo local"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "¿Qué es Frona?",
        anchor: "what-is-frona"
      },
      {
        label: "Cómo funciona Frona: agentes, sandbox y memoria",
        anchor: "how-it-works"
      },
      {
        label: "Obtener Frona",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Frona",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware de Frona",
        anchor: "hardware"
      },
      {
        label: "Frona con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Qué puedes hacer con Frona",
        anchor: "usage"
      },
      {
        label: "Errores habituales al instalar Frona",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y seguridad",
        anchor: "frona-privacy"
      },
      {
        label: "Licencia y precio de Frona",
        anchor: "frona-pricing-license"
      },
      {
        label: "¿Para quién es Frona?",
        anchor: "who-should-use-frona"
      },
      {
        label: "Frona frente a otras plataformas de agentes",
        anchor: "frona-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "Puntos clave: Frona",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Frona es una plataforma de asistente de IA personal autoalojada (BSL 1.1, código fuente en GitHub) que, según su creador, ejecuta agentes autónomos en sandboxes en tu propio servidor, con el proveedor de modelos que conectes: una API en la nube o un endpoint local de Ollama."
          },
          {
            type: "plain-terms",
            text: "Piensa en un asistente de chat privado que instalas en tu propio servidor y que puede hacer cosas por ti: visitar sitios web, ejecutar código y responderte en Telegram o Slack, con cada acción comprobada según reglas que tú defines. El creador dice que tus datos se quedan en tus servidores, pero el modelo detrás de cada agente puede ser un servicio en la nube o uno local según el proveedor que conectes, así que revisa esa elección antes de usar material sensible."
          }
        ],
        items: [
          "Solo autoalojada (el creador afirma que no hay versión alojada): Docker o Podman, se recomienda Linux, versión actual v2026.12.0, última actualización del proyecto el 15 de diciembre de 2026",
          "Licencia BSL 1.1: código disponible pero, según el propio archivo de licencia, no de código abierto; se permite el uso salvo como Agent Platform Service ofrecido a terceros, y el código pasa a Apache-2.0 el 28 de febrero de 2029",
          "Proveedores según el README: Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral y otros, además de Ollama (local); el grupo de modelos de un agente decide cuál usa",
          "Seguridad según el creador: cada llamada a herramientas, servidor MCP y app desplegada se ejecuta en su propio proceso en sandbox bajo un único motor de políticas, con una bóveda de credenciales; el acceso a la red de los agentes es total por defecto salvo que lo restrinjas",
          "El creador no indica precio ni plan de pago; la plataforma sola necesita al menos 4 GB de RAM, y un modelo local necesita más"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Frona en la práctica. Esta reseña se basa en la documentación del creador y en su repositorio de GitHub."
          }
        ]
      },
      overview: {
        id: "what-is-frona",
        title: "¿Qué es Frona?",
        content: "Frona se describe como «un asistente de IA personal»: «Creas agentes autónomos, les das herramientas y hablas con ellos a través de una interfaz de chat», según la descripción de su [repositorio de GitHub](https://github.com/fronalabs/frona) y el README. Es una plataforma de agentes, no un ejecutor de modelos: cada agente se configura con un prompt de sistema, un grupo de modelos y una lista de herramientas.",
        items: [
          "Idea central según el README: despliegas Frona en tu propia infraestructura y conservas el control de tus datos; el motor está escrito en Rust y se ejecuta en un solo proceso dentro de un contenedor, con una interfaz web de Next.js",
          "Plataformas: se recomienda un host de contenedores Linux para producción porque la sandbox Landlock solo funciona en Linux; según la documentación, macOS sirve para desarrollo con una sandbox de CLI limitada, y no se indica compatibilidad con Windows",
          "Madurez: el repositorio se creó en febrero de 2026, tiene unas 205 estrellas de GitHub y publica versiones aproximadamente cada mes (v2026.10.0, v2026.11.0, v2026.12.0), la última el 15 de diciembre de 2026",
          "Creador: el archivo LICENSE nombra a Frona Labs como licenciante y la organización de GitHub se llama «Frona AI»; PromptQuorum no encontró el 24 de diciembre de 2026 política de privacidad, condiciones, aviso legal ni dirección de empresa en frona.ai ni en la documentación"
        ],
        note: "Lee [Privacidad y seguridad](#frona-privacy) más abajo antes de dar a un agente acceso a archivos o cuentas sensibles."
      },
      features: {
        id: "how-it-works",
        title: "Cómo funciona Frona: agentes, sandbox y memoria",
        content: "Según el [README](https://github.com/fronalabs/frona) y [docs.frona.ai](https://docs.frona.ai), las funciones de Frona se agrupan así.",
        items: [
          "**Agentes y delegación:** Frona incluye agentes integrados (Assistant, Researcher, Developer, Receptionist) y permite crear los tuyos; los agentes pueden pasar tareas a otros agentes y recibir los resultados",
          "**Proveedores y grupos de modelos:** las conexiones cubren Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral, Cohere, xAI, Groq, OpenRouter y otros, además de Ollama (local); un grupo de modelos elige un modelo de una conexión y puede listar modelos de respaldo",
          "**Sandbox y políticas:** según la documentación, cada comando de shell, Python o Node.js se ejecuta en una sandbox con su propia carpeta de trabajo, y un motor de políticas autoriza las llamadas a herramientas, el acceso a archivos, los destinos de red y los puertos; hay límites de CPU y memoria por agente",
          "**Bóveda de credenciales:** los agentes piden credenciales cuando las necesitan y tú apruebas o rechazas; el README menciona 1Password, Bitwarden, HashiCorp Vault y KeePass y dice que los secretos nunca se guardan en la memoria del agente ni se envían a los proveedores de LLM",
          "**Memoria:** un backend de memoria básico guarda datos compactos, y un backend PKM opcional construye un grafo de conocimiento con evidencias, entidades y páginas Markdown que puedes inspeccionar en la interfaz Memory",
          "**Herramientas:** automatización del navegador con Chrome sin interfaz (Browserless), búsqueda web con SearXNG, Tavily, Brave Search y otros, ejecución de código en sandbox, tareas programadas y llamadas telefónicas salientes opcionales con Twilio",
          "**Canales y MCP:** se puede hablar con los agentes por Telegram, Slack, Discord, WhatsApp, Signal y SMS de Twilio; los servidores MCP se instalan desde el registro público y cada uno se ejecuta en su propia sandbox",
          "**Apps y usuarios:** los agentes pueden crear y desplegar apps web tras tu aprobación, y la plataforma admite varios usuarios con cuentas locales e inicio de sesión único con OpenID Connect"
        ],
        note: "La documentación del creador indica que el acceso a la red de un agente es total por defecto; restringirlo a destinos concretos o desactivarlo es un ajuste que eliges por agente."
      },
      getIt: {
        id: "get-it",
        title: "Obtener Frona",
        content: "**Frona se instala como una pila de Docker Compose**: creas un archivo compose con la imagen de Frona, Browserless y SearXNG, ejecutas `docker compose up -d`, abres `http://localhost:3001` y terminas el asistente de configuración, según la guía de inicio rápido leída el 24 de diciembre de 2026.",
        columns: [
          "Elemento",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            Elemento: "Imagen de contenedor",
            "Cómo obtenerlo": "`ghcr.io/fronalabs/frona` con Docker 24+ y Compose v2 o Podman"
          },
          {
            Elemento: "Inicio rápido",
            "Cómo obtenerlo": "[Inicio rápido en docs.frona.ai](https://docs.frona.ai/platform/quickstart.html)"
          },
          {
            Elemento: "Kubernetes",
            "Cómo obtenerlo": "[Guía de Kubernetes](https://docs.frona.ai/platform/deployment/kubernetes.html)"
          },
          {
            Elemento: "Código fuente",
            "Cómo obtenerlo": "[github.com/fronalabs/frona](https://github.com/fronalabs/frona)"
          },
          {
            Elemento: "Versión alojada",
            "Cómo obtenerlo": "Ninguna, según el creador"
          }
        ],
        note: "La versión actual es **v2026.12.0** (15 de diciembre de 2026), según [github.com/fronalabs/frona/releases](https://github.com/fronalabs/frona/releases); la versión no incluye instalador de escritorio. La documentación indica un mínimo de 2 núcleos de CPU, 4 GB de RAM y 20 GB de disco, y recomienda 4 o más núcleos, 8 GB o más de RAM y un SSD de 50 GB o más para la plataforma; cada sesión de navegador simultánea usa unos 200-500 MB adicionales."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Frona",
        content: "**El orden sigue la guía de inicio rápido del creador.**",
        numberedItems: [
          "Instala Docker con Compose v2, o Podman con un proveedor de Compose.",
          "Crea un docker-compose.yml con tres servicios, Frona (ghcr.io/fronalabs/frona), Browserless y SearXNG, copiándolo de la guía de inicio rápido.",
          "Sustituye el valor de ejemplo del secreto de SearXNG por un valor aleatorio propio.",
          "Ejecuta `docker compose up -d` o `podman compose up -d`.",
          "Abre `http://localhost:3001` y crea tu cuenta en el asistente de configuración.",
          "Añade una conexión de modelo con nombre, elige un método de acceso y un modelo."
        ],
        note: "Archivo Compose completo: [guía de inicio de Frona](https://docs.frona.ai/platform/quickstart.html)."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware de Frona",
        content: "**El mínimo del creador para la plataforma es de 2 núcleos, 4 GB de RAM y 20 GB de disco.**",
        items: [
          "Recomendado: 4 núcleos o más, 8 GB de RAM o más y un SSD de al menos 50 GB",
          "Chrome sin interfaz es lo más pesado: cada sesión de navegador simultánea usa unos 200-500 MB de RAM y por defecto se permiten 10",
          "Un modelo local con Ollama necesita memoria y cómputo además de estas cifras",
          "Para producción se recomienda Linux"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Frona con modelos locales",
        content: "**Ollama es el proveedor local que cita el creador y, según la documentación, no necesita clave API.**",
        items: [
          "Añade Ollama como conexión de modelo y elígelo en el grupo de modelos de cada agente que deba funcionar en local",
          "Un grupo de modelos puede incluir modelos de reserva: deja fuera los modelos en la nube en un agente que deba quedarse en local",
          "La búsqueda web y el navegador acceden a Internet incluso con un modelo local"
        ]
      },
      usage: {
        id: "usage",
        title: "Qué puedes hacer con Frona",
        content: "**Las tareas habituales combinan una petición en el chat con herramientas documentadas.**",
        items: [
          "Investigar un tema con el navegador y un buscador como SearXNG",
          "Programar una comprobación periódica con tareas cron o una lista heartbeat",
          "Escribir a un agente desde Telegram, Slack, Discord o Signal cuando no estés en la web",
          "Dejar que un agente espere una respuesta o un código 2FA y continúe",
          "Pedir a un agente una pequeña app web y aprobarla antes de publicarla"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales al instalar Frona",
        content: "**La mayoría de los tropiezos vienen de valores por defecto documentados.**",
        items: [
          "Dejar el acceso a la red en su valor por defecto, acceso total: restríngelo o desactívalo por agente",
          "Quitar la línea `seccomp:unconfined` y después restringir destinos: el archivo Compose la incluye para esa función, y además relaja el filtro de llamadas al sistema del contenedor",
          "Usar macOS en producción, donde el creador dice que el sandboxing de CLI es limitado",
          "Desactivar el sandbox para saltarse una comprobación de arranque fallida en vez de corregir la causa",
          "Activar WhatsApp Personal o Signal sin leer los avisos sobre dispositivos vinculados"
        ]
      },
      privacy: {
        id: "frona-privacy",
        title: "Privacidad y seguridad",
        content: "Frona se describe como autoalojada por diseño: según el [README](https://github.com/fronalabs/frona), tus datos residen en tus servidores, tú eliges el proveedor de LLM y el tráfico va directamente de tu instancia a ese proveedor.",
        items: [
          "El creador afirma que los secretos nunca se guardan en la memoria del agente ni se envían a los proveedores de LLM, y que tú apruebas las credenciales en tiempo real",
          "Los mensajes y resultados de herramientas siguen yendo al proveedor de modelos que configures, bajo sus propias condiciones; con un endpoint local de Ollama se quedan en tu red, con una API en la nube no",
          "Según la [documentación de la sandbox](https://docs.frona.ai/platform/security/sandbox.html), los comandos se ejecutan en una sandbox que restringe archivos, red y recursos, y el servidor no arranca si falla la comprobación de la sandbox salvo que esté desactivada; la documentación advierte de que la inyección de prompts es una amenaza real",
          "La misma documentación indica que el acceso a la red de un agente es total por defecto, y el README afirma que ninguna plataforma puede hacer que los LLM sean perfectamente seguros; PromptQuorum no pudo verificar de forma independiente las afirmaciones de seguridad",
          "El README señala que los canales WhatsApp Personal y Signal usan integraciones de dispositivos vinculados y recomienda leer los avisos de cada proveedor antes de activarlos",
          "Como Frona gestiona lo que escribes, los archivos que leen tus agentes y los mensajes de apps de chat conectadas, comprueba el consentimiento y las normas de protección de datos aplicables antes de pasar por ella mensajes o datos personales de otras personas; esto no es asesoramiento legal"
        ],
        note: "PromptQuorum no encontró el 24 de diciembre de 2026 política de privacidad, condiciones ni aviso legal en frona.ai ni en la documentación, así que no se indica dirección de empresa, ley aplicable ni país; la licencia nombra a Frona Labs como licenciante."
      },
      pricingLicense: {
        id: "frona-pricing-license",
        title: "Licencia y precio de Frona",
        content: "Según la licencia del creador, puedes usar, modificar y autoalojar Frona salvo como Agent Platform Service para terceros. PromptQuorum no encontró lista de precios, plan ni nivel de pago en [docs.frona.ai](https://docs.frona.ai) ni en el repositorio.",
        items: [
          "Licencia: Business Source License 1.1 (BSL 1.1), licenciante Frona Labs, según el archivo [LICENSE](https://github.com/fronalabs/frona/blob/main/LICENSE); la API de GitHub la muestra como «Other» porque no es una licencia detectada por SPDX",
          "El Additional Use Grant permite el uso «siempre que no uses la obra licenciada como Agent Platform Service», es decir, un producto o servicio que permita a terceros crear, gestionar o controlar agentes de IA; tus propios empleados y contratistas quedan fuera de esa restricción",
          "El archivo de licencia indica que la BSL no es una licencia de código abierto; la Change Date es el 28 de febrero de 2029, tras la cual la obra está disponible con Apache-2.0",
          "Por eso PromptQuorum cita la licencia por su nombre y no llama a Frona de código abierto; la insignia del README dice BSL 1.1 y coincide con el archivo",
          "Ejecutar agentes sigue costando lo que cuesten tu proveedor de modelos, tu servicio de búsqueda, tu cuenta de Twilio o tu servidor, fuera de Frona"
        ],
        note: "Si el creador introdujera más adelante planes o una licencia comercial, aparecerían en sus propias páginas; no se encontró ninguno en la fecha indicada."
      },
      whoShouldUse: {
        id: "who-should-use-frona",
        title: "¿Para quién es Frona?",
        content: "Frona encaja mejor si te manejas con servicios Docker y quieres una plataforma autoalojada para varios agentes con sandbox y bóveda de credenciales, en lugar de un instalador de escritorio o un único modelo de chat local.",
        subsections: [
          {
            title: "Usa Frona si",
            list: [
              "Gestionas tu propio servidor o home lab y quieres una plataforma de agentes privada y multiusuario tras tu propio inicio de sesión o acceso único",
              "Quieres agentes que naveguen por la web, ejecuten código y respondan por Telegram, Slack, Discord o Signal, con acciones comprobadas por políticas",
              "Quieres conectar un modelo local de Ollama para algunos agentes y un proveedor en la nube para otros, con modelos de respaldo",
              "Prefieres una bóveda de credenciales con solicitudes de aprobación a claves puestas en los prompts de los agentes",
              "Aceptas condiciones de código disponible y no piensas ofrecer Frona a terceros como servicio de agentes alojado"
            ]
          },
          {
            title: "Espera, o busca otra opción, si",
            list: [
              "Quieres un instalador de escritorio con un clic: Frona es un despliegue con Docker Compose y la versión no incluye instalador",
              "Necesitas que cada prompt se quede por defecto en tu hardware: la mayoría de los proveedores listados son servicios en la nube, solo la vía de Ollama mantiene la inferencia local, y el acceso a la red de los agentes es total por defecto",
              "Necesitas una empresa con nombre, una dirección y una jurisdicción detrás del producto; ninguna aparece en las páginas que leyó PromptQuorum",
              "Necesitas una licencia de código abierto reconocida por la OSI: la BSL 1.1 no lo es, según el archivo de licencia, hasta que pase a Apache-2.0 en 2029",
              "Necesitas compatibilidad con Windows por parte del creador: la documentación recomienda Linux y cita macOS solo para desarrollo"
            ]
          }
        ]
      },
      competitors: {
        id: "frona-competitors",
        title: "Frona frente a otras plataformas de agentes",
        content: "Frona es una de varias plataformas de agentes autoalojadas. El creador publica su propia [comparación con OpenClaw y Hermes Agent](https://docs.frona.ai/platform/comparison.html); las entradas siguientes proceden del directorio de PromptQuorum. Consulta el [Local AI Directory](/es/directory) para ver el catálogo completo.",
        items: [
          "**[OpenClaw](https://openclaw.ai)**: un proyecto de agente personal con licencia MIT e instaladores para macOS y Linux en su página de versiones, mientras que Frona se despliega como contenedor y usa BSL 1.1. Consulta la [reseña de OpenClaw](/es/power-local-llm/openclaw-review).",
          "**[Hermes Agent](https://hermesagent.com)**: un agente personal con licencia MIT que el directorio de PromptQuorum lista como compatible con Ollama, LM Studio, vLLM y llama.cpp; el README de Frona destaca una sandbox por actor y un motor de políticas, con BSL 1.1 en lugar de MIT. Consulta la [reseña de Hermes Agent](/es/power-local-llm/hermes-agent-review).",
          "**[Agent Zero](https://github.com/agent0ai/agent-zero)**: un agente autónomo con licencia MIT, basado en Docker y con capacidad de programación; el README de Frona menciona cuentas multiusuario, una bóveda de credenciales y canales de chat, con BSL 1.1 en lugar de MIT. Consulta la [reseña de Agent Zero](/es/power-local-llm/agent-zero-review)."
        ],
        note: "Esta no es una lista exhaustiva; el [Local AI Directory](/es/directory) contiene el catálogo completo y actualizado con regularidad, incluida la entrada propia de Frona."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Frona ejecuta modelos de IA en local?",
            a: "Frona en sí no incluye modelos. Según su documentación, conectas proveedores: Ollama (autoalojado, sin clave de API) puede ejecutar modelos en tu propio equipo, mientras que Anthropic, OpenAI, Google Gemini, OpenRouter y el resto de proveedores listados son servicios en la nube. Que un agente sea local depende, por tanto, del proveedor que conectes."
          },
          {
            q: "¿Frona es gratis?",
            a: "PromptQuorum no encontró precio, plan ni nivel de pago en la documentación ni en el repositorio del creador, y la licencia permite el uso salvo como Agent Platform Service para terceros. Ejecutarlo sigue costando tu servidor y cualquier proveedor de modelos o servicio de búsqueda que conectes."
          },
          {
            q: "¿Frona es de código abierto?",
            a: "El código fuente es público en GitHub, pero la licencia es la Business Source License 1.1, y el archivo de licencia indica que no es una licencia de código abierto. Prohíbe el uso como Agent Platform Service y pasa a Apache-2.0 el 28 de febrero de 2029."
          },
          {
            q: "¿Hay una versión alojada de Frona?",
            a: "No. La documentación de despliegue del creador indica que Frona está diseñado para ejecutarse en tu propia infraestructura y que no hay versión alojada."
          },
          {
            q: "¿Qué necesito para ejecutar Frona?",
            a: "Según la página de requisitos del creador: Docker 24 o posterior con Compose v2, o Podman, con al menos 2 núcleos de CPU, 4 GB de RAM y 20 GB de disco para la plataforma y al menos una conexión de modelo; se recomienda Linux para producción. Un modelo local con Ollama necesita además sus propios recursos."
          },
          {
            q: "¿Quién hace Frona?",
            a: "El archivo LICENSE nombra a Frona Labs como licenciante y la organización de GitHub se llama «Frona AI». PromptQuorum no encontró política de privacidad, condiciones, aviso legal ni dirección de empresa que indique un país."
          },
          {
            q: "¿Frona funciona con servidores MCP?",
            a: "Sí, según el README: los servidores MCP se instalan desde el registro público, cada uno se ejecuta en su propia sandbox con sus propias políticas, y un modo puente expone un único comando al modelo para ahorrar tokens."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        links: [
          {
            url: "https://frona.ai",
            title: "Frona",
            description: "Sitio oficial, que redirige a la página de inicio de la documentación con la descripción del producto y la última versión."
          },
          {
            url: "https://docs.frona.ai/platform/quickstart.html",
            title: "Inicio rápido de Frona",
            description: "Instalación con Docker Compose, puertos y asistente de primera ejecución, leídos el 24 de diciembre de 2026."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/requirements.html",
            title: "Requisitos de Frona",
            description: "Hardware, entorno de contenedores, red y lista de proveedores admitidos, incluido Ollama."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/overview.html",
            title: "Resumen del despliegue de Frona",
            description: "Indica que Frona se ejecuta en tu propia infraestructura y que no hay versión alojada."
          },
          {
            url: "https://docs.frona.ai/platform/security/sandbox.html",
            title: "Sandbox de Frona",
            description: "Aislamiento de archivos, red y recursos, valores por defecto y advertencia sobre la inyección de prompts."
          },
          {
            url: "https://github.com/fronalabs/frona",
            title: "Frona en GitHub",
            description: "Repositorio canónico: README con seguridad, funciones, inicio rápido y proveedores, número de estrellas e historial de versiones."
          },
          {
            url: "https://github.com/fronalabs/frona/blob/main/LICENSE",
            title: "Licencia de Frona",
            description: "Business Source License 1.1 con la restricción de Agent Platform Service y la fecha de cambio a Apache-2.0."
          },
          {
            url: "https://github.com/fronalabs/frona/releases",
            title: "Versiones de Frona en GitHub",
            description: "Confirma la versión v2026.12.0 y las versiones mensuales anteriores, leídas el 24 de diciembre de 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Local AI Directory](/es/directory): el catálogo completo de herramientas de IA local al que pertenece este artículo, incluida la entrada de Frona.",
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review): un proyecto de agente personal con instaladores de escritorio y un modelo de plugins para modelos y arneses de agentes.",
          "[Reseña de Hermes Agent](/es/power-local-llm/hermes-agent-review): un agente personal con licencia MIT que funciona con Ollama, LM Studio, vLLM y llama.cpp.",
          "[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review): un agente autónomo basado en Docker con capacidad de programación."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/frona-review-hero-ja.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Advanced",
    audience: "Dockerに慣れていて、Webの閲覧やコード実行を行いチャットアプリから応答するエージェントをサンドボックス内で動かすセルフホスト型アシスタント基盤（必要に応じてローカルのOllamaモデルも利用）を探している人、およびセルフホスト型のエージェント基盤を比較している人",
    primaryTerm: "Frona",
    title: "Fronaレビュー：サンドボックスで動くAIエージェント基盤",
    seoTitle: "Fronaレビュー：サンドボックスで動くAIエージェント基盤",
    intro: "Frona（[frona.ai](https://frona.ai)、ソースコードは[github.com/fronalabs/frona](https://github.com/fronalabs/frona)）は、開発元によると「Webを閲覧し、コードを実行し、アプリを作り、電話をかけ、エージェント同士で作業を任せ合い、会話をまたいで文脈を覚える自律エージェントを作成できる」セルフホスト型のパーソナルAIアシスタント基盤です。Docker Composeで自分のサーバーに展開し、Webチャットを開いて使います。エージェントはコマンドをサンドボックス内で実行し、背後のモデルは、ローカルのOllamaエンドポイントを含め、接続したプロバイダーのものです。このレビューでは、Fronaの機能、エージェント・サンドボックス・メモリの仕組み、プライバシーとセキュリティに関する開発元の説明、BSL 1.1ライセンスと価格、PromptQuorumディレクトリ内の他のエージェント基盤との比較を扱います。",
    metaDescription: "Fronaレビュー：自分のサーバーでAIエージェントをサンドボックス実行。メモリ、チャット連携、Ollama対応。BSL 1.1ライセンス、導入手順と要件を紹介します。",
    readTime: "9分で読める",
    targetKeywords: [
      "Fronaレビュー",
      "Frona AIエージェント",
      "Frona セルフホスト AIアシスタント",
      "セルフホスト型AIエージェント基盤",
      "Frona Ollama"
    ],
    leadAnswerBlock: "**開発元によると、Fronaはエージェントのツールコマンド、MCPサーバー、デプロイしたアプリを、それぞれ専用のサンドボックス化されたLinuxプロセスで、自分が管理するサーバー上で実行します。** Docker Composeでコンテナを1つ展開し、Webチャットを開いて、Webの閲覧、コード実行、アプリ作成、メモリの利用を行い、TelegramやSlackなどのチャットアプリ経由で応答するエージェントを作成します。Fronaにモデルは同梱されていません。OpenAI、Anthropic、Google GeminiなどのクラウドAPIか、ローカルのOllamaエンドポイントのいずれかのプロバイダーを接続し、開発元によると通信はお使いのインスタンスからそのプロバイダーへ直接行われます。現在のリリースはv2026.12.0で、ライセンスはBusiness Source License 1.1です。",
    quickAnswerTop: {
      ja: {
        question: "Fronaとは何で、いくらかかりますか？",
        answer: "Fronaは、Webチャットやメッセージアプリを通じて話しかけるAIエージェントを動かすセルフホスト型の基盤です。開発元によるとホスト版はないため、DockerまたはPodmanで自分で動かします。PromptQuorumは、開発元のドキュメントとリポジトリに価格、プラン、有料版を見つけられませんでした。ソースコードはBusiness Source License 1.1でGitHubに公開されていますが、ライセンスファイル自体がオープンソースライセンスではないと記しています。第三者に提供する「Agent Platform Service」としての利用を除き使用でき、コードは2029年2月28日にApache-2.0へ切り替わります。開発元によると、エージェント、MCPサーバー、アプリ、チャネルのそれぞれに専用のサンドボックス規則がある点が特徴です。",
        bullets: [
          "ライセンス：LICENSEファイルによるとBSL 1.1、ライセンサーはFrona Labs、2029年2月28日からApache-2.0",
          "GitHubリポジトリのスター数は約205、現在のリリースはv2026.12.0（2026年12月15日）、プロジェクトの最終更新は2026年12月15日",
          "モデルは同梱されません：エージェントは、クラウドAPIからローカルのOllamaエンドポイントまで、接続したプロバイダーを使います",
          "開発元によると、セルフホストの導入ではデータは自分のサーバーに残り、認証情報はボールトから取得され、LLMプロバイダーには送られません",
          "開発元が示すプラットフォーム自体の最小要件：CPU 2コア、RAM 4 GB、ディスク20 GB（ローカルモデルを除く）"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Fronaとは",
        anchor: "what-is-frona"
      },
      {
        label: "Fronaの仕組み：エージェント、サンドボックス、メモリ",
        anchor: "how-it-works"
      },
      {
        label: "Fronaを入手する",
        anchor: "get-it"
      },
      {
        label: "Fronaの導入手順",
        anchor: "setup"
      },
      {
        label: "Fronaのハードウェア要件",
        anchor: "hardware"
      },
      {
        label: "Fronaをローカルモデルで使う",
        anchor: "local-models"
      },
      {
        label: "Fronaでできること",
        anchor: "usage"
      },
      {
        label: "導入でよくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーとセキュリティ",
        anchor: "frona-privacy"
      },
      {
        label: "Fronaのライセンスと価格",
        anchor: "frona-pricing-license"
      },
      {
        label: "Fronaはどんな人に向いているか",
        anchor: "who-should-use-frona"
      },
      {
        label: "Fronaと他のエージェント基盤の比較",
        anchor: "frona-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "重要ポイント：Frona",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Fronaは、開発元によると自前のサーバー上のサンドボックスで自律エージェントを動かす、セルフホスト型のパーソナルAIアシスタント基盤（BSL 1.1、ソースはGitHubで公開）で、接続したモデルプロバイダー（クラウドAPIまたはローカルのOllamaエンドポイント）を使います。"
          },
          {
            type: "plain-terms",
            text: "自分のサーバーに入れる専用のチャットアシスタントを思い浮かべてください。Webサイトの閲覧、コードの実行、TelegramやSlackでの応答などを代行し、各操作は自分で決めたルールに照らして確認されます。開発元はデータが自分のサーバーに残ると説明していますが、各エージェントの背後のモデルは、接続するプロバイダーによってクラウドサービスの場合もローカルの場合もあるため、機密性の高い内容を扱う前にその選択を確認してください。"
          }
        ],
        items: [
          "セルフホストのみ（開発元によるとホスト版はありません）：DockerまたはPodman、Linux推奨、現在のリリースはv2026.12.0、プロジェクトの最終更新は2026年12月15日",
          "ライセンスはBSL 1.1：ソース公開型で、ライセンスファイル自体によるとオープンソースではありません。第三者に提供するAgent Platform Serviceとしての利用を除き使用でき、コードは2029年2月28日にApache-2.0へ切り替わります",
          "READMEによる対応プロバイダー：Anthropic、OpenAI、Google Gemini、DeepSeek、Mistralなど、およびOllama（ローカル）。エージェントのモデルグループがどれを使うかを決めます",
          "開発元によるセキュリティ：ツール呼び出し、MCPサーバー、デプロイしたアプリはそれぞれ専用のサンドボックスプロセスで動き、単一のポリシーエンジンの下で管理され、認証情報ボールトがあります。エージェントのネットワークアクセスは、制限しない限り標準で全許可です",
          "開発元は価格や有料プランを掲げていません。プラットフォーム単体で4 GB以上のRAMが必要で、ローカルモデルにはさらに必要です"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはFronaを実際には試していません。このレビューは開発元のドキュメントとGitHubリポジトリに基づいています。"
          }
        ]
      },
      overview: {
        id: "what-is-frona",
        title: "Fronaとは",
        content: "Fronaは自らを「パーソナルAIアシスタント」と説明し、「自律エージェントを作成し、ツールを与え、チャット画面から話しかけます」としています（[GitHubリポジトリ](https://github.com/fronalabs/frona)の説明とREADMEによる）。モデルの実行ツールではなくエージェント基盤であり、各エージェントはシステムプロンプト、モデルグループ、ツールの一覧で構成されます。",
        items: [
          "READMEによる基本の考え方：Fronaを自分のインフラに展開してデータの管理を保ちます。エンジンはRustで書かれ、1つのコンテナ内の単一プロセスで動作し、Next.js製のWeb画面を備えます",
          "対応環境：LandlockサンドボックスがLinuxでのみ動作するため、本番ではLinuxのコンテナホストが推奨されます。ドキュメントによるとmacOSは開発用途で、CLIのサンドボックスは限定的です。Windows対応は記載されていません",
          "成熟度：リポジトリは2026年2月に作成され、GitHubのスター数は約205で、ほぼ月ごとにリリースタグ（v2026.10.0、v2026.11.0、v2026.12.0）が公開され、最新は2026年12月15日です",
          "開発元：LICENSEファイルはFrona Labsをライセンサーとし、GitHub組織名は「Frona AI」です。PromptQuorumは2026年12月24日時点で、frona.aiおよびドキュメントにプライバシーポリシー、利用規約、運営者情報、会社の住所を見つけられませんでした"
        ],
        note: "エージェントに機密ファイルやアカウントへのアクセスを与える前に、下の[プライバシーとセキュリティ](#frona-privacy)をお読みください。"
      },
      features: {
        id: "how-it-works",
        title: "Fronaの仕組み：エージェント、サンドボックス、メモリ",
        content: "[README](https://github.com/fronalabs/frona)と[docs.frona.ai](https://docs.frona.ai)によると、Fronaの機能は次のグループに分けられます。",
        items: [
          "**エージェントと委任：** 組み込みエージェント（Assistant、Researcher、Developer、Receptionist）が付属し、独自のエージェントも作れます。エージェントは他のエージェントに作業を任せ、結果を受け取れます",
          "**プロバイダーとモデルグループ：** 接続先はAnthropic、OpenAI、Google Gemini、DeepSeek、Mistral、Cohere、xAI、Groq、OpenRouterなどとOllama（ローカル）です。モデルグループは接続からモデルを選び、フォールバックモデルを列挙できます",
          "**サンドボックスとポリシー：** ドキュメントによると、シェル、Python、Node.jsの各コマンドは専用の作業フォルダを持つサンドボックス内で実行され、ポリシーエンジンがツール呼び出し、ファイルアクセス、ネットワーク宛先、ポート割り当てを許可します。CPUとメモリの上限はエージェントごとに設定できます",
          "**認証情報ボールト：** エージェントは必要なときに認証情報を要求し、承認または拒否します。READMEは1Password、Bitwarden、HashiCorp Vault、KeePassを挙げ、秘密情報はエージェントのメモリに保存されず、LLMプロバイダーにも送られないとしています",
          "**メモリ：** 基本のメモリバックエンドは要点を簡潔に保存し、任意のPKMバックエンドは根拠、エンティティ、Markdownページを含むナレッジグラフを構築し、Memory画面で確認できます",
          "**ツール：** ヘッドレスChrome（Browserless）によるブラウザ自動化、SearXNG・Tavily・Brave Searchなどによる検索、サンドボックス内のコード実行、定期タスク、Twilioによる発信電話（任意）",
          "**チャネルとMCP：** エージェントにはTelegram、Slack、Discord、WhatsApp、Signal、Twilio SMSから連絡できます。MCPサーバーは公開レジストリからインストールでき、それぞれ専用のサンドボックスで動きます",
          "**アプリとユーザー：** エージェントは承認後にWebアプリを構築・デプロイでき、基盤はローカルアカウントとOpenID Connectのシングルサインオンによる複数ユーザーに対応します"
        ],
        note: "開発元のドキュメントによると、エージェントのネットワークアクセスは標準で全許可です。特定の宛先だけに制限したり無効にしたりする設定は、エージェントごとに選びます。"
      },
      getIt: {
        id: "get-it",
        title: "Fronaを入手する",
        content: "**FronaはDocker Composeのスタックとして導入します。** Fronaイメージ、Browserless、SearXNGを含むcomposeファイルを作り、`docker compose up -d`を実行して`http://localhost:3001`を開き、セットアップウィザードを完了します（2026年12月24日に確認したクイックスタートによる）。",
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "コンテナイメージ",
            "入手方法": "`ghcr.io/fronalabs/frona`（Docker 24以上＋Compose v2、またはPodman）"
          },
          {
            "項目": "クイックスタート",
            "入手方法": "[docs.fronaのクイックスタート](https://docs.frona.ai/platform/quickstart.html)"
          },
          {
            "項目": "Kubernetes",
            "入手方法": "[Kubernetesガイド](https://docs.frona.ai/platform/deployment/kubernetes.html)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/fronalabs/frona](https://github.com/fronalabs/frona)"
          },
          {
            "項目": "ホスト版",
            "入手方法": "なし（開発元による）"
          }
        ],
        note: "現在のバージョンは**v2026.12.0**（2026年12月15日）です（[github.com/fronalabs/frona/releases](https://github.com/fronalabs/frona/releases)による）。このリリースにデスクトップ用インストーラーはありません。ドキュメントは最小でCPU 2コア、RAM 4 GB、ディスク20 GBとし、推奨はCPU 4コア以上、RAM 8 GB以上、SSD 50 GB以上です。同時ブラウザセッション1つにつき約200〜500 MBが追加で必要です。"
      },
      setup: {
        id: "setup",
        title: "Fronaの導入手順",
        content: "**順序は開発元のクイックスタートに沿っています。**",
        numberedItems: [
          "Compose v2対応のDocker、またはComposeプロバイダーを備えたPodmanをインストールします。",
          "クイックスタートからコピーして、Frona（ghcr.io/fronalabs/frona）、Browserless、SearXNGの3サービスを含むdocker-compose.ymlを作成します。",
          "SearXNGのシークレットの仮の値を、自分で生成したランダムな値に置き換えます。",
          "`docker compose up -d`（または`podman compose up -d`）を実行します。",
          "`http://localhost:3001`を開き、セットアップウィザードでアカウントを作成します。",
          "名前を付けたモデル接続を追加し、サインイン方法とモデルを選びます。"
        ],
        note: "Composeファイル全体：[Fronaクイックスタート](https://docs.frona.ai/platform/quickstart.html)。"
      },
      hardware: {
        id: "hardware",
        title: "Fronaのハードウェア要件",
        content: "**基盤本体の最小要件は、開発元によるとCPU 2コア、RAM 4GB、ディスク20GBです。**",
        items: [
          "推奨は4コア以上、RAM 8GB以上、50GB以上のSSD",
          "負荷が大きいのはヘッドレスChromeで、同時ブラウザーセッション1つあたり約200～500MBのRAMを使い、初期設定では10セッションまで",
          "Ollamaでローカルモデルを動かす場合は、上記に加えてメモリと計算資源が必要",
          "本番環境にはLinuxが推奨"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Fronaをローカルモデルで使う",
        content: "**開発元が挙げるローカルのプロバイダーはOllamaで、ドキュメントによるとAPIキーは不要です。**",
        items: [
          "Ollamaをモデル接続として追加し、ローカルで動かしたいエージェントのモデルグループで選びます",
          "モデルグループには予備モデルを登録できるため、ローカル限定のエージェントではクラウドモデルを入れないようにします",
          "ローカルモデルを使っても、Web検索とブラウザーのツールはインターネットに接続します"
        ]
      },
      usage: {
        id: "usage",
        title: "Fronaでできること",
        content: "**よくある使い方は、チャットでの依頼とドキュメントに記載されたツールの組み合わせです。**",
        items: [
          "ブラウザーとSearXNGなどの検索サービスでテーマを調べる",
          "cron形式のタスクやハートビートのチェックリストで定期確認を予約する",
          "Web画面を離れているときにTelegram、Slack、Discord、Signalからエージェントに依頼する",
          "返信や2FAコードが届くまでエージェントを待機させ、届いたら処理を再開させる",
          "小さなWebアプリを作らせ、公開前に承認する"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "導入でよくある失敗",
        content: "**つまずきの多くは、ドキュメントに書かれた初期設定が原因です。**",
        items: [
          "ネットワークアクセスを初期値の「フルアクセス」のままにする：エージェントごとに制限または遮断してください",
          "`seccomp:unconfined`の行を削除してから接続先を制限する：Composeファイルはこの機能のためにこの行を含めています。同時にコンテナ標準のシステムコール制限を緩める設定でもあります",
          "CLIのサンドボックスが限定的とされるmacOSで本番運用する",
          "起動時の確認に失敗した原因を直さず、サンドボックスを無効にする",
          "連携デバイスに関する注意を読まずにWhatsApp PersonalやSignalを有効にする"
        ]
      },
      privacy: {
        id: "frona-privacy",
        title: "プライバシーとセキュリティ",
        content: "Fronaは設計段階からセルフホストを前提としていると説明しています。[README](https://github.com/fronalabs/frona)によると、データは自分のサーバーにあり、LLMプロバイダーは自分で選び、通信はインスタンスからそのプロバイダーへ直接行われます。",
        items: [
          "開発元は、秘密情報はエージェントのメモリに保存されずLLMプロバイダーにも送られないこと、認証情報はリアルタイムで自分が承認することを説明しています",
          "メッセージとツールの結果は、設定したモデルプロバイダーに、そのプロバイダー自身の規約の下で送られます。ローカルのOllamaエンドポイントなら自分のネットワーク内にとどまりますが、クラウドAPIでは外部に出ます",
          "[サンドボックスのドキュメント](https://docs.frona.ai/platform/security/sandbox.html)によると、コマンドはファイル・ネットワーク・リソースを制限するサンドボックス内で実行され、サンドボックスの確認に失敗するとサーバーは起動しません（サンドボックスを無効にした場合を除く）。プロンプトインジェクションは現実の脅威だと警告しています",
          "同じドキュメントはエージェントのネットワークアクセスが標準で全許可だと述べ、READMEはどのプラットフォームもLLMを完全に安全にはできないとしています。PromptQuorumはセキュリティに関する記述を独自に検証できませんでした",
          "READMEは、WhatsApp PersonalとSignalのチャネルがリンク済みデバイス連携を使うことに触れ、有効にする前に各プロバイダーの注意書きを読むよう案内しています",
          "Fronaは入力内容、エージェントが読むファイル、連携したチャットアプリのメッセージを扱うため、他の人のメッセージや個人データを通す前に、同意と適用されるデータ保護ルールを確認してください。これは法的助言ではありません"
        ],
        note: "PromptQuorumは2026年12月24日時点で、frona.aiおよびドキュメントにプライバシーポリシー、利用規約、運営者情報を見つけられなかったため、会社の住所、準拠法、国は示されていません。ライセンスはFrona Labsをライセンサーとしています。"
      },
      pricingLicense: {
        id: "frona-pricing-license",
        title: "Fronaのライセンスと価格",
        content: "開発元のライセンスによると、第三者向けのAgent Platform Serviceとしての利用を除き、Fronaを使用・改変・セルフホストできます。PromptQuorumは[docs.frona.ai](https://docs.frona.ai)とリポジトリに、価格表、プラン、有料版を見つけられませんでした。",
        items: [
          "ライセンス：Business Source License 1.1（BSL 1.1）、ライセンサーはFrona Labs（[LICENSE](https://github.com/fronalabs/frona/blob/main/LICENSE)ファイルによる）。SPDXで検出されるライセンスではないため、GitHub APIでは「Other」と表示されます",
          "Additional Use Grantは「ライセンス対象の著作物をAgent Platform Serviceとして使用しないこと」を条件に使用を認めています。これは、第三者がAIエージェントを作成・管理・制御できる製品やサービスを指し、自社の従業員と委託先はこの制限の対象外です",
          "ライセンスファイルはBSLがオープンソースライセンスではないと述べています。Change Dateは2029年2月28日で、その後はApache-2.0で利用できます",
          "このためPromptQuorumはライセンス名を明記し、Fronaをオープンソースとは呼びません。READMEのバッジはBSL 1.1で、ファイルと一致しています",
          "エージェントの実行には、Frona外で、選んだモデルプロバイダー、検索サービス、Twilioアカウント、サーバーの費用がかかります"
        ],
        note: "開発元が後日プランや商用ライセンスを導入する場合は、開発元自身のページに掲載されるはずです。上記の日付時点では見つかりませんでした。"
      },
      whoShouldUse: {
        id: "who-should-use-frona",
        title: "Fronaはどんな人に向いているか",
        content: "Dockerのサービスを運用でき、デスクトップ用インストーラーや単一のローカルチャットモデルではなく、サンドボックスと認証情報ボールトを備えた複数エージェント向けのセルフホスト基盤を求める人に最も合います。",
        subsections: [
          {
            title: "Fronaが向いている人",
            list: [
              "自前のサーバーやホームラボを運用していて、独自のログインやシングルサインオンの下で動くプライベートな複数ユーザー向けエージェント基盤がほしい",
              "Webを閲覧し、コードを実行し、Telegram、Slack、Discord、Signalで応答するエージェントを、ポリシーで操作を確認しながら使いたい",
              "一部のエージェントにはローカルのOllamaモデル、他にはクラウドプロバイダーを、フォールバック付きで接続したい",
              "エージェントのプロンプトにキーを置くより、承認プロンプト付きの認証情報ボールトのほうがよい",
              "ソース公開型の条件を受け入れ、Fronaを第三者向けのホスト型エージェントサービスとして提供する予定がない"
            ]
          },
          {
            title: "待つか、他を探したほうがよい人",
            list: [
              "ワンクリックのデスクトップ用インストーラーがほしい：FronaはDocker Composeでの導入で、リリースにインストーラーはありません",
              "標準ですべてのプロンプトを自分のハードウェアにとどめたい：掲載プロバイダーの大半はクラウドサービスで、推論がローカルになるのはOllama経由だけです。エージェントのネットワークアクセスも標準で全許可です",
              "製品の背後にある会社名、住所、管轄が必要：PromptQuorumが読んだページには記載がありません",
              "OSI承認のオープンソースライセンスが必要：ライセンスファイルによると、BSL 1.1は2029年にApache-2.0へ切り替わるまで該当しません",
              "開発元によるWindows対応が必要：ドキュメントはLinuxを推奨とし、macOSは開発用としています"
            ]
          }
        ]
      },
      competitors: {
        id: "frona-competitors",
        title: "Fronaと他のエージェント基盤の比較",
        content: "Fronaはセルフホスト型エージェント基盤の1つです。開発元は独自の[OpenClawおよびHermes Agentとの比較](https://docs.frona.ai/platform/comparison.html)を公開していますが、以下の項目はPromptQuorumディレクトリに基づいています。全カタログは[Local AI Directory](/ja/directory)をご覧ください。",
        items: [
          "**[OpenClaw](https://openclaw.ai)**：MITライセンスのパーソナルエージェントプロジェクトで、リリースページにmacOSとLinux用のインストーラーがあります。FronaはコンテナとしてデプロイされBSL 1.1です。[OpenClawレビュー](/ja/power-local-llm/openclaw-review)を参照してください。",
          "**[Hermes Agent](https://hermesagent.com)**：MITライセンスのパーソナルエージェントで、PromptQuorumディレクトリではOllama、LM Studio、vLLM、llama.cppと連携すると掲載されています。FronaのREADMEはアクターごとのサンドボックスとポリシーエンジンを強調しており、ライセンスはMITではなくBSL 1.1です。[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review)を参照してください。",
          "**[Agent Zero](https://github.com/agent0ai/agent-zero)**：MITライセンスでDockerベースの、コーディング能力を持つ自律エージェントです。FronaのREADMEは複数ユーザーアカウント、認証情報ボールト、チャットチャネルを挙げており、ライセンスはMITではなくBSL 1.1です。[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review)を参照してください。"
        ],
        note: "これがすべてではありません。[Local AI Directory](/ja/directory)には、Frona自身のディレクトリ項目を含む、定期的に更新される全カタログがあります。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "FronaはAIモデルをローカルで実行しますか？",
            a: "Frona自体にモデルは同梱されていません。ドキュメントによると、プロバイダーを接続します。Ollama（セルフホスト、APIキー不要）は自分のマシンでモデルを実行できますが、Anthropic、OpenAI、Google Gemini、OpenRouterなど他の掲載プロバイダーはクラウドサービスです。エージェントがローカルかどうかは、接続するプロバイダー次第です。"
          },
          {
            q: "Fronaは無料ですか？",
            a: "PromptQuorumは、開発元のドキュメントとリポジトリに価格、プラン、有料版を見つけられませんでした。ライセンスは第三者向けのAgent Platform Serviceとしての利用を除き使用を認めています。運用にはサーバーと、接続するモデルプロバイダーや検索サービスの費用がかかります。"
          },
          {
            q: "Fronaはオープンソースですか？",
            a: "ソースはGitHubで公開されていますが、ライセンスはBusiness Source License 1.1で、ライセンスファイルはオープンソースライセンスではないと述べています。Agent Platform Serviceとしての利用を禁じ、2029年2月28日にApache-2.0へ切り替わります。"
          },
          {
            q: "Fronaにホスト版はありますか？",
            a: "いいえ。開発元のデプロイメントのドキュメントは、Fronaは自分のインフラで動かすよう設計されており、ホスト版はないと述べています。"
          },
          {
            q: "Fronaを動かすのに何が必要ですか？",
            a: "開発元の要件ページによると、Docker 24以上とCompose v2、またはPodmanが必要で、プラットフォームにはCPU 2コア以上、RAM 4 GB以上、ディスク20 GB以上、そして少なくとも1つのモデル接続が必要です。本番ではLinuxが推奨されます。Ollamaによるローカルモデルには、さらに独自のリソースが必要です。"
          },
          {
            q: "Fronaを作っているのは誰ですか？",
            a: "LICENSEファイルはFrona Labsをライセンサーとし、GitHub組織名は「Frona AI」です。PromptQuorumは、国を示すプライバシーポリシー、利用規約、運営者情報、会社の住所を見つけられませんでした。"
          },
          {
            q: "FronaはMCPサーバーに対応していますか？",
            a: "はい。READMEによると、MCPサーバーは公開レジストリからインストールでき、それぞれ専用のサンドボックスと独自のポリシーで動きます。ブリッジモードではトークン節約のため、モデルに単一のコマンドだけを見せます。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        links: [
          {
            url: "https://frona.ai",
            title: "Frona",
            description: "公式サイト。製品説明と最新リリースを掲載したドキュメントのトップへリダイレクトされます。"
          },
          {
            url: "https://docs.frona.ai/platform/quickstart.html",
            title: "Fronaクイックスタート",
            description: "Docker Composeでの導入、ポート、初回ウィザード。2026年12月24日に確認。"
          },
          {
            url: "https://docs.frona.ai/platform/deployment/requirements.html",
            title: "Fronaの要件",
            description: "ハードウェア、コンテナ実行環境、ネットワーク、Ollamaを含む対応プロバイダー一覧。"
          },
          {
            url: "https://docs.frona.ai/platform/deployment/overview.html",
            title: "Fronaのデプロイ概要",
            description: "Fronaは自分のインフラで動作し、ホスト版はないと記載。"
          },
          {
            url: "https://docs.frona.ai/platform/security/sandbox.html",
            title: "Fronaのサンドボックス",
            description: "ファイル・ネットワーク・リソースの分離、標準設定、プロンプトインジェクションへの警告。"
          },
          {
            url: "https://github.com/fronalabs/frona",
            title: "GitHubのFrona",
            description: "公式リポジトリ：セキュリティ、機能、クイックスタート、プロバイダーを含むREADME、スター数、リリース履歴。"
          },
          {
            url: "https://github.com/fronalabs/frona/blob/main/LICENSE",
            title: "Fronaのライセンス",
            description: "Agent Platform Service制限とApache-2.0への切り替え日を含むBusiness Source License 1.1。"
          },
          {
            url: "https://github.com/fronalabs/frona/releases",
            title: "FronaのGitHubリリース",
            description: "リリースv2026.12.0と過去の月次リリースを確認。2026年12月24日に確認。"
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Local AI Directory](/ja/directory)：この記事が属するローカルAIツールの全カタログ（Fronaのディレクトリ項目を含む）。",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review)：デスクトップ用インストーラーと、モデルやエージェントハーネス向けのプラグイン方式を持つパーソナルエージェントプロジェクト。",
          "[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review)：Ollama、LM Studio、vLLM、llama.cppと連携するMITライセンスのパーソナルエージェント。",
          "[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review)：コーディング能力を持つDockerベースの自律エージェント。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/frona-review-hero-zh.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Advanced",
    audience: "熟悉 Docker、想要一个自托管助手平台的用户：其智能体在沙箱中浏览网页、运行代码并通过聊天应用回复你，还可选用本地 Ollama 模型；以及正在比较自托管智能体平台的人",
    primaryTerm: "Frona",
    title: "Frona 评测：沙箱隔离的自托管 AI 智能体",
    seoTitle: "Frona 评测：沙箱隔离的自托管 AI 智能体",
    intro: "Frona（[frona.ai](https://frona.ai)，源码见 [github.com/fronalabs/frona](https://github.com/fronalabs/frona)）是一个自托管的个人 AI 助手平台，据开发者介绍，你可以用它“创建能浏览网页、运行代码、构建应用、拨打电话、相互委派工作并在多次对话间记住上下文的自主智能体”。你用 Docker Compose 把它部署在自己的服务器上，再打开网页聊天；智能体在沙箱中执行命令，背后的模型来自你连接的提供方，包括本地 Ollama 端点。本评测介绍 Frona 的功能、智能体、沙箱和记忆的工作方式、开发者对隐私与安全的说明、BSL 1.1 许可证与价格，以及它与 PromptQuorum 目录中其他智能体平台的比较。",
    metaDescription: "Frona 评测：在自己的服务器上沙箱运行 AI 智能体，支持记忆、聊天渠道和 Ollama。介绍 BSL 1.1 许可证、安装步骤与硬件要求。",
    readTime: "阅读约9分钟",
    targetKeywords: [
      "Frona 评测",
      "Frona AI 智能体",
      "Frona 自托管 AI 助手",
      "自托管 AI 智能体平台",
      "Frona Ollama"
    ],
    leadAnswerBlock: "**据开发者介绍，Frona 将智能体的每条工具命令、每个 MCP 服务器和每个部署的应用都放在独立的沙箱 Linux 进程中运行，且运行在由你掌控的服务器上。** 你用 Docker Compose 部署一个容器，打开网页聊天，然后创建能浏览网页、运行代码、构建应用、使用记忆，并通过 Telegram 或 Slack 等聊天应用回复的智能体。Frona 不自带模型：你需要连接一个提供方，可以是 OpenAI、Anthropic 或 Google Gemini 等云端 API，也可以是本地 Ollama 端点，开发者表示流量直接从你的实例发往该提供方。当前版本为 v2026.12.0，采用 Business Source License 1.1。",
    quickAnswerTop: {
      zh: {
        question: "Frona 是什么，价格如何？",
        answer: "Frona 是一个自托管平台，用来运行你通过网页聊天或消息应用与之对话的 AI 智能体。据开发者介绍，它没有托管版本，需要你用 Docker 或 Podman 自行运行；PromptQuorum 在开发者的文档和仓库中没有找到价格、套餐或付费层级。源码以 Business Source License 1.1 公开在 GitHub 上，许可证文件本身说明它不是开源许可证：除作为向第三方提供的“Agent Platform Service”外均可使用，代码将于 2029 年 2 月 28 日转为 Apache-2.0。据开发者介绍，其特色是每个智能体、MCP 服务器、应用和渠道都有各自的沙箱策略。",
        bullets: [
          "许可证：据 LICENSE 文件为 BSL 1.1，许可方为 Frona Labs，自 2029 年 2 月 28 日起为 Apache-2.0",
          "GitHub 仓库约有 205 个星标；当前版本 v2026.12.0（2026 年 12 月 15 日），项目最近一次更新为 2026 年 12 月 15 日",
          "不自带模型：智能体使用你连接的提供方，从云端 API 到本地 Ollama 端点均可",
          "据开发者介绍，自托管部署会把数据保留在你的服务器上，凭据来自保险库，且不会发送给 LLM 提供方",
          "开发者给出的平台自身最低要求：2 个 CPU 核心、4 GB 内存和 20 GB 磁盘（不含本地模型）"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Frona 是什么？",
        anchor: "what-is-frona"
      },
      {
        label: "Frona 如何工作：智能体、沙箱与记忆",
        anchor: "how-it-works"
      },
      {
        label: "获取 Frona",
        anchor: "get-it"
      },
      {
        label: "如何安装 Frona",
        anchor: "setup"
      },
      {
        label: "Frona 硬件要求",
        anchor: "hardware"
      },
      {
        label: "Frona 搭配本地模型",
        anchor: "local-models"
      },
      {
        label: "用 Frona 可以做什么",
        anchor: "usage"
      },
      {
        label: "安装时的常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与安全",
        anchor: "frona-privacy"
      },
      {
        label: "Frona 许可证与价格",
        anchor: "frona-pricing-license"
      },
      {
        label: "谁适合使用 Frona？",
        anchor: "who-should-use-frona"
      },
      {
        label: "Frona 与其他智能体平台的比较",
        anchor: "frona-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "核心要点：Frona",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Frona 是一个自托管的个人 AI 助手平台（BSL 1.1，源码在 GitHub），据开发者介绍，它在你自己的服务器上通过沙箱运行自主智能体，并使用你连接的模型提供方：云端 API 或本地 Ollama 端点。"
          },
          {
            type: "plain-terms",
            text: "可以把它想象成安装在你自己服务器上的私人聊天助手，能替你做事：浏览网站、运行代码，并在 Telegram 或 Slack 中回复你，每个操作都会按你设定的规则检查。开发者表示你的数据留在你的服务器上，但每个智能体背后的模型可能是云服务，也可能是本地模型，取决于你连接的提供方，因此处理敏感内容前请先确认这一选择。"
          }
        ],
        items: [
          "仅支持自托管（开发者表示没有托管版本）：Docker 或 Podman，推荐 Linux，当前版本 v2026.12.0，项目最近一次更新为 2026 年 12 月 15 日",
          "许可证 BSL 1.1：源码可见，但据许可证文件本身并非开源；除作为向第三方提供的 Agent Platform Service 外均可使用，代码于 2029 年 2 月 28 日转为 Apache-2.0",
          "据 README 支持的提供方：Anthropic、OpenAI、Google Gemini、DeepSeek、Mistral 等，以及 Ollama（本地）；智能体的模型组决定使用哪一个",
          "据开发者介绍的安全机制：每次工具调用、MCP 服务器和已部署应用都在各自的沙箱进程中运行，由同一个策略引擎管理，并配有凭据保险库；除非你加以限制，智能体的网络访问默认为完全开放",
          "开发者没有列出价格或付费套餐；平台本身至少需要 4 GB 内存，本地模型需要更多"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 没有实际测试过 Frona。本评测依据开发者的文档和 GitHub 仓库。"
          }
        ]
      },
      overview: {
        id: "what-is-frona",
        title: "Frona 是什么？",
        content: "Frona 自称是“个人 AI 助手”：“你创建自主智能体，给它们工具，并通过聊天界面与它们对话”（据其 [GitHub 仓库](https://github.com/fronalabs/frona)的描述和 README）。它是智能体平台，而不是模型运行器：每个智能体由系统提示词、模型组和工具列表配置而成。",
        items: [
          "据 README 的核心思路：你把 Frona 部署在自己的基础设施上并保有对数据的控制；引擎用 Rust 编写，在一个容器内以单进程运行，带有 Next.js 网页界面",
          "平台：生产环境推荐 Linux 容器主机，因为 Landlock 沙箱只能在 Linux 上工作；据文档，macOS 可用于开发，但 CLI 沙箱受限，文档未提及对 Windows 的支持",
          "成熟度：仓库创建于 2026 年 2 月，约有 205 个 GitHub 星标，大约每月发布一次版本标签（v2026.10.0、v2026.11.0、v2026.12.0），最新的发布于 2026 年 12 月 15 日",
          "开发者：LICENSE 文件将 Frona Labs 列为许可方，GitHub 组织名为“Frona AI”；2026 年 12 月 24 日，PromptQuorum 在 frona.ai 和文档中没有找到隐私政策、条款、公司信息或公司地址"
        ],
        note: "在让任何智能体访问敏感文件或账户之前，请先阅读下方的[隐私与安全](#frona-privacy)。"
      },
      features: {
        id: "how-it-works",
        title: "Frona 如何工作：智能体、沙箱与记忆",
        content: "据 [README](https://github.com/fronalabs/frona) 和 [docs.frona.ai](https://docs.frona.ai)，Frona 的功能可分为以下几组。",
        items: [
          "**智能体与委派：** Frona 自带内置智能体（Assistant、Researcher、Developer、Receptionist），也允许你创建自己的；智能体可以把任务交给其他智能体并取回结果",
          "**提供方与模型组：** 连接覆盖 Anthropic、OpenAI、Google Gemini、DeepSeek、Mistral、Cohere、xAI、Groq、OpenRouter 等，以及 Ollama（本地）；模型组从某个连接中选择模型，并可列出备用模型",
          "**沙箱与策略：** 据文档，每条 shell、Python 或 Node.js 命令都在带有独立工作目录的沙箱中运行，由策略引擎授权工具调用、文件访问、网络目标和端口绑定；CPU 和内存上限按智能体设置",
          "**凭据保险库：** 智能体在需要时请求凭据，由你批准或拒绝；README 列出 1Password、Bitwarden、HashiCorp Vault 和 KeePass，并称秘密信息不会存入智能体记忆，也不会发送给 LLM 提供方",
          "**记忆：** 基础记忆后端保存精简事实，可选的 PKM 后端会构建带证据、实体和 Markdown 页面的知识图谱，可在 Memory 界面查看",
          "**工具：** 通过无头 Chrome（Browserless）自动化浏览器，通过 SearXNG、Tavily、Brave Search 等搜索网页，沙箱内运行代码，定时任务，以及通过 Twilio 拨出电话（可选）",
          "**渠道与 MCP：** 可通过 Telegram、Slack、Discord、WhatsApp、Signal 和 Twilio 短信联系智能体；MCP 服务器可从公共注册表安装，各自运行在独立沙箱中",
          "**应用与用户：** 智能体可在你批准后构建并部署网页应用，平台支持多用户，含本地账户和 OpenID Connect 单点登录"
        ],
        note: "开发者的文档表示，智能体的网络访问默认完全开放；将其限制为指定目标或完全关闭，是你按智能体选择的设置。"
      },
      getIt: {
        id: "get-it",
        title: "获取 Frona",
        content: "**Frona 以 Docker Compose 堆栈的方式安装**：创建包含 Frona 镜像、Browserless 和 SearXNG 的 compose 文件，运行 `docker compose up -d`，打开 `http://localhost:3001` 并完成设置向导（据 2026 年 12 月 24 日查阅的快速入门）。",
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "容器镜像",
            "获取方式": "`ghcr.io/fronalabs/frona`（Docker 24+ 与 Compose v2，或 Podman）"
          },
          {
            "项目": "快速入门",
            "获取方式": "[docs.frona.ai 快速入门](https://docs.frona.ai/platform/quickstart.html)"
          },
          {
            "项目": "Kubernetes",
            "获取方式": "[Kubernetes 指南](https://docs.frona.ai/platform/deployment/kubernetes.html)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/fronalabs/frona](https://github.com/fronalabs/frona)"
          },
          {
            "项目": "托管版本",
            "获取方式": "没有（据开发者）"
          }
        ],
        note: "当前版本为 **v2026.12.0**（2026 年 12 月 15 日），据 [github.com/fronalabs/frona/releases](https://github.com/fronalabs/frona/releases)；该版本没有提供桌面安装程序。文档给出的最低配置为 2 个 CPU 核心、4 GB 内存和 20 GB 磁盘，推荐 4 个以上核心、8 GB 以上内存和 50 GB 以上 SSD；每个并发浏览器会话约额外占用 200-500 MB。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Frona",
        content: "**步骤顺序依照开发者的快速入门。**",
        numberedItems: [
          "安装支持 Compose v2 的 Docker，或带 Compose 提供程序的 Podman。",
          "从快速入门复制内容，创建包含三个服务的 docker-compose.yml：Frona（ghcr.io/fronalabs/frona）、Browserless 和 SearXNG。",
          "把 SearXNG 密钥的占位值换成你自己生成的随机值。",
          "运行 `docker compose up -d` 或 `podman compose up -d`。",
          "打开 `http://localhost:3001`，在设置向导中创建账户。",
          "添加一个命名的模型连接，选择登录方式并选定模型。"
        ],
        note: "完整的 Compose 文件见 [Frona 快速入门](https://docs.frona.ai/platform/quickstart.html)。"
      },
      hardware: {
        id: "hardware",
        title: "Frona 硬件要求",
        content: "**开发者给出的平台最低配置为 2 个 CPU 核心、4 GB 内存和 20 GB 磁盘。**",
        items: [
          "推荐 4 核以上、8 GB 以上内存和 50 GB 以上 SSD",
          "无头 Chrome 开销最大：每个并发浏览器会话约占 200-500 MB 内存，默认允许 10 个会话",
          "通过 Ollama 运行本地模型还需要额外的内存和算力",
          "生产环境推荐使用 Linux"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Frona 搭配本地模型",
        content: "**开发者列出的本地提供方是 Ollama，文档称无需 API 密钥。**",
        items: [
          "把 Ollama 添加为模型连接，并在需要本地运行的智能体的模型组中选用",
          "模型组可以设置备用模型：必须保持本地的智能体，不要在备用列表中放云端模型",
          "即使使用本地模型，网页搜索和浏览器工具仍会访问互联网"
        ]
      },
      usage: {
        id: "usage",
        title: "用 Frona 可以做什么",
        content: "**常见任务是在聊天中提出请求，再配合文档中列出的工具。**",
        items: [
          "用浏览器和 SearXNG 等搜索服务调研某个主题",
          "用 cron 定时任务或心跳清单安排周期性检查",
          "离开网页界面时，通过 Telegram、Slack、Discord 或 Signal 给智能体发消息",
          "让智能体等到回复或 2FA 验证码到达后再继续",
          "让智能体开发小型 Web 应用，上线前由你批准"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "安装时的常见错误",
        content: "**多数问题来自文档中写明的默认设置。**",
        items: [
          "网络访问保持默认的“完全访问”：应按智能体限制或关闭",
          "删掉 `seccomp:unconfined` 这一行后又去限制目标地址：Compose 文件为该功能保留了它，同时它也放宽了容器默认的系统调用过滤",
          "在开发者称 CLI 沙箱受限的 macOS 上做生产部署",
          "启动检查失败时不排查原因，直接关闭沙箱",
          "不阅读关联设备说明就启用 WhatsApp Personal 或 Signal"
        ]
      },
      privacy: {
        id: "frona-privacy",
        title: "隐私与安全",
        content: "Frona 称自己从设计上就是自托管的：据 [README](https://github.com/fronalabs/frona)，你的数据位于你的服务器上，LLM 提供方由你选择，流量直接从你的实例发往该提供方。",
        items: [
          "开发者表示，秘密信息不会存入智能体记忆，也不会发送给 LLM 提供方，凭据由你实时批准",
          "消息和工具结果仍会发往你配置的模型提供方，适用该提供方自己的条款；使用本地 Ollama 端点时它们留在你的网络内，使用云端 API 则不然",
          "据[沙箱文档](https://docs.frona.ai/platform/security/sandbox.html)，命令在限制文件、网络和资源的沙箱中运行，沙箱检查失败时服务器拒绝启动（除非已禁用沙箱）；文档警告提示词注入是真实存在的威胁",
          "同一文档表示，智能体的网络访问默认完全开放，README 则称没有任何平台能让 LLM 完全安全；PromptQuorum 无法独立验证这些安全说明",
          "README 指出 WhatsApp Personal 和 Signal 渠道使用关联设备的集成方式，并提示在启用前阅读相应提供方的说明",
          "由于 Frona 会处理你输入的内容、智能体读取的文件以及已连接聊天应用的消息，在让他人的消息或个人数据经过它之前，请确认同意情况和适用的数据保护规定；这不是法律意见"
        ],
        note: "2026 年 12 月 24 日，PromptQuorum 在 frona.ai 和文档中没有找到隐私政策、条款或公司信息，因此没有公司地址、适用法律或国家的说明；许可证将 Frona Labs 列为许可方。"
      },
      pricingLicense: {
        id: "frona-pricing-license",
        title: "Frona 许可证与价格",
        content: "据开发者的许可证，除作为面向第三方的 Agent Platform Service 外，你可以使用、修改并自托管 Frona。PromptQuorum 在 [docs.frona.ai](https://docs.frona.ai) 和仓库中没有找到价目表、套餐或付费层级。",
        items: [
          "许可证：Business Source License 1.1（BSL 1.1），许可方为 Frona Labs，据 [LICENSE](https://github.com/fronalabs/frona/blob/main/LICENSE) 文件；GitHub API 将其显示为“Other”，因为它不是 SPDX 识别的许可证",
          "Additional Use Grant 允许使用，“前提是你不得将该许可作品用作 Agent Platform Service”，即让第三方能够创建、管理或控制 AI 智能体的产品或服务；你自己的员工和承包商不受此限制",
          "许可证文件说明 BSL 不是开源许可证；Change Date 为 2029 年 2 月 28 日，此后该作品以 Apache-2.0 提供",
          "因此 PromptQuorum 写明许可证名称，而不称 Frona 为开源；README 徽章显示 BSL 1.1，与文件一致",
          "运行智能体仍需承担你所选模型提供方、搜索服务、Twilio 账户或服务器在 Frona 之外的费用"
        ],
        note: "如果开发者日后推出套餐或商业许可证，应会出现在其自己的页面上；截至上述日期未找到。"
      },
      whoShouldUse: {
        id: "who-should-use-frona",
        title: "谁适合使用 Frona？",
        content: "Frona 最适合会运维 Docker 服务、想要一个带沙箱和凭据保险库的多智能体自托管平台的人，而不是想要桌面安装程序或单一本地聊天模型的人。",
        subsections: [
          {
            title: "适合使用 Frona 的情况",
            list: [
              "你运行自己的服务器或家庭实验室，想要一个置于自有登录或单点登录之后的私有多用户智能体平台",
              "你想要能浏览网页、运行代码并通过 Telegram、Slack、Discord 或 Signal 回复的智能体，且操作由策略检查",
              "你想给部分智能体连接本地 Ollama 模型，给其他智能体连接云端提供方，并设置备用模型",
              "你更喜欢带审批提示的凭据保险库，而不是把密钥放进智能体提示词",
              "你接受源码可见的条款，且不打算把 Frona 作为托管智能体服务提供给第三方"
            ]
          },
          {
            title: "建议再等等或另寻他处的情况",
            list: [
              "你想要一键桌面安装程序：Frona 通过 Docker Compose 部署，发布版本中没有安装程序",
              "你需要每条提示词默认都留在自己的硬件上：列出的提供方大多是云服务，只有 Ollama 路线能让推理保持本地，而且智能体的网络访问默认完全开放",
              "你需要产品背后有明确的公司名称、地址和司法辖区；PromptQuorum 读到的页面均未说明",
              "你需要 OSI 认可的开源许可证：据许可证文件，BSL 1.1 在 2029 年转为 Apache-2.0 之前并不是",
              "你需要开发者对 Windows 的支持：文档推荐 Linux，macOS 仅用于开发"
            ]
          }
        ]
      },
      competitors: {
        id: "frona-competitors",
        title: "Frona 与其他智能体平台的比较",
        content: "Frona 是几种自托管智能体平台之一。开发者发布了自己的[与 OpenClaw 和 Hermes Agent 的比较](https://docs.frona.ai/platform/comparison.html)；以下条目则来自 PromptQuorum 目录。完整目录请见 [Local AI Directory](/zh/directory)。",
        items: [
          "**[OpenClaw](https://openclaw.ai)**：采用 MIT 许可证的个人智能体项目，其发布页提供 macOS 和 Linux 安装程序，而 Frona 以容器方式部署并采用 BSL 1.1。参见 [OpenClaw 评测](/zh/power-local-llm/openclaw-review)。",
          "**[Hermes Agent](https://hermesagent.com)**：采用 MIT 许可证的个人智能体，PromptQuorum 目录列出其可与 Ollama、LM Studio、vLLM 和 llama.cpp 配合使用；Frona 的 README 强调按主体划分的沙箱和策略引擎，许可证为 BSL 1.1 而非 MIT。参见 [Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review)。",
          "**[Agent Zero](https://github.com/agent0ai/agent-zero)**：采用 MIT 许可证、基于 Docker、具备编程能力的自主智能体；Frona 的 README 列出多用户账户、凭据保险库和聊天渠道，许可证为 BSL 1.1 而非 MIT。参见 [Agent Zero 评测](/zh/power-local-llm/agent-zero-review)。"
        ],
        note: "这并非详尽列表；[Local AI Directory](/zh/directory) 提供完整且定期更新的目录，包括 Frona 自己的目录条目。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Frona 会在本地运行 AI 模型吗？",
            a: "Frona 本身不自带模型。据其文档，你需要连接提供方：Ollama（自托管，无需 API 密钥）可在你自己的机器上运行模型，而 Anthropic、OpenAI、Google Gemini、OpenRouter 及其他列出的提供方都是云服务。因此某个智能体是否在本地运行，取决于你连接的提供方。"
          },
          {
            q: "Frona 免费吗？",
            a: "PromptQuorum 在开发者的文档和仓库中没有找到价格、套餐或付费层级，许可证允许除作为面向第三方的 Agent Platform Service 之外的使用。运行它仍需承担你的服务器以及所连接的模型提供方或搜索服务的费用。"
          },
          {
            q: "Frona 是开源的吗？",
            a: "源码在 GitHub 上公开，但许可证是 Business Source License 1.1，许可证文件说明它不是开源许可证。它禁止作为 Agent Platform Service 使用，并将于 2029 年 2 月 28 日转为 Apache-2.0。"
          },
          {
            q: "Frona 有托管版本吗？",
            a: "没有。开发者的部署文档表示，Frona 设计为在你自己的基础设施上运行，没有托管版本。"
          },
          {
            q: "运行 Frona 需要什么？",
            a: "据开发者的要求页面：Docker 24 或更高版本及 Compose v2，或 Podman；平台至少需要 2 个 CPU 核心、4 GB 内存和 20 GB 磁盘，并至少配置一个模型连接；生产环境推荐 Linux。通过 Ollama 使用本地模型还需要另外的资源。"
          },
          {
            q: "谁开发了 Frona？",
            a: "LICENSE 文件将 Frona Labs 列为许可方，GitHub 组织名为“Frona AI”。PromptQuorum 没有找到指明国家的隐私政策、条款、公司信息或公司地址。"
          },
          {
            q: "Frona 支持 MCP 服务器吗？",
            a: "支持，据 README：MCP 服务器可从公共注册表安装，各自在独立沙箱中按自己的策略运行，桥接模式只向模型暴露一个命令以节省 token。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        links: [
          {
            url: "https://frona.ai",
            title: "Frona",
            description: "官方网站，会重定向到文档首页，含产品介绍和最新版本。"
          },
          {
            url: "https://docs.frona.ai/platform/quickstart.html",
            title: "Frona 快速入门",
            description: "Docker Compose 部署、端口和首次运行向导，查阅于 2026 年 12 月 24 日。"
          },
          {
            url: "https://docs.frona.ai/platform/deployment/requirements.html",
            title: "Frona 要求",
            description: "硬件、容器运行环境、网络以及包括 Ollama 在内的受支持提供方列表。"
          },
          {
            url: "https://docs.frona.ai/platform/deployment/overview.html",
            title: "Frona 部署概览",
            description: "说明 Frona 运行在你自己的基础设施上，没有托管版本。"
          },
          {
            url: "https://docs.frona.ai/platform/security/sandbox.html",
            title: "Frona 沙箱",
            description: "文件、网络和资源隔离、默认值以及提示词注入警告。"
          },
          {
            url: "https://github.com/fronalabs/frona",
            title: "GitHub 上的 Frona",
            description: "官方仓库：包含安全、功能、快速入门和提供方的 README、星标数和发布历史。"
          },
          {
            url: "https://github.com/fronalabs/frona/blob/main/LICENSE",
            title: "Frona 许可证",
            description: "含 Agent Platform Service 限制和 Apache-2.0 转换日期的 Business Source License 1.1。"
          },
          {
            url: "https://github.com/fronalabs/frona/releases",
            title: "Frona GitHub 发布页",
            description: "确认版本 v2026.12.0 和此前的月度版本，查阅于 2026 年 12 月 24 日。"
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Local AI Directory](/zh/directory)：本文所属的本地 AI 工具完整目录，包括 Frona 的目录条目。",
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review)：提供桌面安装程序，以及面向模型和智能体框架的插件模式的个人智能体项目。",
          "[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review)：可与 Ollama、LM Studio、vLLM 和 llama.cpp 配合使用的 MIT 许可证个人智能体。",
          "[Agent Zero 评测](/zh/power-local-llm/agent-zero-review)：基于 Docker、具备编程能力的自主智能体。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/frona-review-hero-pt.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Advanced",
    audience: "Pessoas que se sentem à vontade com Docker e querem uma plataforma de assistente auto-hospedada cujos agentes naveguem na web, executem código e respondam por aplicativos de mensagem dentro de sandboxes, opcionalmente com um modelo local do Ollama, e quem compara plataformas de agentes auto-hospedadas",
    primaryTerm: "Frona",
    title: "Análise do Frona: agentes de IA em sandbox no seu servidor",
    seoTitle: "Análise do Frona: agentes de IA em sandbox no seu servidor",
    intro: "O Frona ([frona.ai](https://frona.ai), código-fonte em [github.com/fronalabs/frona](https://github.com/fronalabs/frona)) é uma plataforma de assistente de IA pessoal auto-hospedada que, segundo o criador, permite «criar agentes autônomos que navegam na web, executam código, criam aplicativos, fazem ligações telefônicas, delegam trabalho entre si e lembram o contexto entre conversas». Você o implanta com Docker Compose no seu próprio servidor e abre um chat web; os agentes executam seus comandos dentro de sandboxes, e o modelo por trás vem do provedor que você conectar, incluindo um endpoint local do Ollama. Esta análise cobre o que o Frona faz, como funcionam seus agentes, a sandbox e a memória, o que o criador diz sobre privacidade e segurança, a licença BSL 1.1 e o preço, e como ele se compara a outras plataformas de agentes do diretório do PromptQuorum.",
    metaDescription: "Análise do Frona: agentes de IA em sandbox no seu próprio servidor, com memória, canais de chat e Ollama. Licença BSL 1.1, instalação e requisitos.",
    readTime: "9 min de leitura",
    targetKeywords: [
      "Análise do Frona",
      "Frona agentes de IA",
      "Frona assistente de IA auto-hospedado",
      "plataforma de agentes de IA auto-hospedada",
      "Frona Ollama"
    ],
    leadAnswerBlock: "**Segundo o criador, o Frona executa cada comando de ferramenta de um agente, cada servidor MCP e cada aplicativo implantado em um processo Linux isolado próprio, num servidor que você controla.** Você implanta um contêiner com Docker Compose, abre um chat web e cria agentes que navegam na web, executam código, criam aplicativos, usam memória e respondem por aplicativos de mensagem como Telegram ou Slack. O Frona não inclui modelos: você conecta um provedor, seja APIs na nuvem como OpenAI, Anthropic ou Google Gemini, seja um endpoint local do Ollama, e o criador afirma que o tráfego vai diretamente da sua instância para esse provedor. A versão atual é a v2026.12.0, sob a Business Source License 1.1.",
    quickAnswerTop: {
      pt: {
        question: "O que é o Frona e quanto custa?",
        answer: "O Frona é uma plataforma auto-hospedada para executar agentes de IA com os quais você conversa em um chat web ou por aplicativos de mensagem. Segundo o criador, não existe versão hospedada, então você mesmo o executa com Docker ou Podman; o PromptQuorum não encontrou preço, plano nem nível pago na documentação ou no repositório do criador. O código-fonte é público no GitHub sob a Business Source License 1.1, que, segundo o próprio arquivo de licença, não é uma licença de código aberto: ela permite o uso, exceto como «Agent Platform Service» oferecido a terceiros, e o código passa para Apache-2.0 em 28 de fevereiro de 2029. O diferencial, segundo o criador: cada agente, servidor MCP, aplicativo e canal tem suas próprias regras de sandbox.",
        bullets: [
          "Licença: BSL 1.1 segundo o arquivo LICENSE, licenciante Frona Labs, Apache-2.0 a partir de 28 de fevereiro de 2029",
          "O repositório do GitHub tem cerca de 205 estrelas; versão atual v2026.12.0 (15 de dezembro de 2026), última atualização do projeto em 15 de dezembro de 2026",
          "Não inclui modelos: os agentes usam o provedor conectado, de APIs na nuvem a um endpoint local do Ollama",
          "Segundo o criador, uma instalação auto-hospedada mantém seus dados nos seus servidores, e as credenciais vêm de um cofre e nunca são enviadas a provedores de LLM",
          "Mínimo documentado pelo criador para a plataforma em si: 2 núcleos de CPU, 4 GB de RAM e 20 GB de disco, sem modelo local"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "O que é o Frona?",
        anchor: "what-is-frona"
      },
      {
        label: "Como o Frona funciona: agentes, sandbox e memória",
        anchor: "how-it-works"
      },
      {
        label: "Obter o Frona",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Frona",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware do Frona",
        anchor: "hardware"
      },
      {
        label: "Frona com modelos locais",
        anchor: "local-models"
      },
      {
        label: "O que dá para fazer com o Frona",
        anchor: "usage"
      },
      {
        label: "Erros comuns na instalação",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e segurança",
        anchor: "frona-privacy"
      },
      {
        label: "Licença e preço do Frona",
        anchor: "frona-pricing-license"
      },
      {
        label: "Para quem é o Frona?",
        anchor: "who-should-use-frona"
      },
      {
        label: "Frona versus outras plataformas de agentes",
        anchor: "frona-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "Pontos principais: Frona",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Frona é uma plataforma de assistente de IA pessoal auto-hospedada (BSL 1.1, código-fonte no GitHub) que, segundo o criador, executa agentes autônomos em sandboxes no seu próprio servidor, usando o provedor de modelos que você conectar: uma API na nuvem ou um endpoint local do Ollama."
          },
          {
            type: "plain-terms",
            text: "Pense em um assistente de chat privado que você instala no seu próprio servidor e que pode fazer coisas por você: visitar sites, executar código e responder a você no Telegram ou no Slack, com cada ação verificada por regras que você define. O criador diz que seus dados ficam nos seus servidores, mas o modelo por trás de cada agente pode ser um serviço na nuvem ou um modelo local, conforme o provedor conectado, então confira essa escolha antes de usar material sensível."
          }
        ],
        items: [
          "Somente auto-hospedado (o criador afirma que não há versão hospedada): Docker ou Podman, Linux recomendado, versão atual v2026.12.0, última atualização do projeto em 15 de dezembro de 2026",
          "Licença BSL 1.1: código disponível, mas, segundo o próprio arquivo de licença, não é código aberto; o uso é permitido, exceto como Agent Platform Service oferecido a terceiros, e o código passa para Apache-2.0 em 28 de fevereiro de 2029",
          "Provedores segundo o README: Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral e outros, além do Ollama (local); o grupo de modelos de um agente decide qual ele usa",
          "Segurança segundo o criador: cada chamada de ferramenta, servidor MCP e aplicativo implantado roda em seu próprio processo em sandbox sob um único mecanismo de políticas, com um cofre de credenciais; o acesso de rede dos agentes é total por padrão, a menos que você o restrinja",
          "O criador não informa preço nem plano pago; a plataforma sozinha precisa de pelo menos 4 GB de RAM, e um modelo local precisa de mais"
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o Frona na prática. Esta análise se baseia na documentação do criador e no repositório no GitHub."
          }
        ]
      },
      overview: {
        id: "what-is-frona",
        title: "O que é o Frona?",
        content: "O Frona se descreve como «um assistente de IA pessoal»: «Você cria agentes autônomos, dá ferramentas a eles e conversa com eles por uma interface de chat», segundo a descrição do seu [repositório no GitHub](https://github.com/fronalabs/frona) e o README. É uma plataforma de agentes, não um executor de modelos: cada agente é configurado com um prompt de sistema, um grupo de modelos e uma lista de ferramentas.",
        items: [
          "Ideia central segundo o README: você implanta o Frona na sua própria infraestrutura e mantém o controle dos seus dados; o motor é escrito em Rust e roda em um único processo dentro de um contêiner, com uma interface web em Next.js",
          "Plataformas: recomenda-se um host de contêineres Linux para produção porque a sandbox Landlock só funciona no Linux; segundo a documentação, o macOS serve para desenvolvimento com uma sandbox de CLI limitada, e não há menção a suporte ao Windows",
          "Maturidade: o repositório foi criado em fevereiro de 2026, tem cerca de 205 estrelas no GitHub e publica tags de versão aproximadamente todo mês (v2026.10.0, v2026.11.0, v2026.12.0), a mais recente em 15 de dezembro de 2026",
          "Criador: o arquivo LICENSE nomeia a Frona Labs como licenciante e a organização no GitHub se chama «Frona AI»; em 24 de dezembro de 2026, o PromptQuorum não encontrou política de privacidade, termos, aviso legal nem endereço de empresa em frona.ai ou na documentação"
        ],
        note: "Leia [Privacidade e segurança](#frona-privacy) abaixo antes de dar a um agente acesso a arquivos ou contas sensíveis."
      },
      features: {
        id: "how-it-works",
        title: "Como o Frona funciona: agentes, sandbox e memória",
        content: "Segundo o [README](https://github.com/fronalabs/frona) e o [docs.frona.ai](https://docs.frona.ai), os recursos do Frona se dividem nestes grupos.",
        items: [
          "**Agentes e delegação:** o Frona traz agentes integrados (Assistant, Researcher, Developer, Receptionist) e permite criar os seus; os agentes podem passar tarefas a outros agentes e receber os resultados",
          "**Provedores e grupos de modelos:** as conexões cobrem Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral, Cohere, xAI, Groq, OpenRouter e outros, além do Ollama (local); um grupo de modelos escolhe um modelo de uma conexão e pode listar modelos de reserva",
          "**Sandbox e políticas:** segundo a documentação, cada comando de shell, Python ou Node.js roda em uma sandbox com sua própria pasta de trabalho, e um mecanismo de políticas autoriza chamadas de ferramentas, acesso a arquivos, destinos de rede e vinculação de portas; há limites de CPU e memória por agente",
          "**Cofre de credenciais:** os agentes pedem credenciais quando precisam e você aprova ou recusa; o README cita 1Password, Bitwarden, HashiCorp Vault e KeePass e diz que segredos nunca ficam na memória do agente nem são enviados a provedores de LLM",
          "**Memória:** um backend de memória básico guarda fatos compactos, e um backend PKM opcional constrói um grafo de conhecimento com evidências, entidades e páginas em Markdown que você pode inspecionar na interface Memory",
          "**Ferramentas:** automação de navegador com Chrome headless (Browserless), busca na web com SearXNG, Tavily, Brave Search e outros, execução de código em sandbox, tarefas agendadas e ligações telefônicas de saída opcionais pelo Twilio",
          "**Canais e MCP:** é possível falar com os agentes por Telegram, Slack, Discord, WhatsApp, Signal e SMS do Twilio; servidores MCP podem ser instalados a partir do registro público e cada um roda em sua própria sandbox",
          "**Apps e usuários:** os agentes podem criar e implantar aplicativos web após a sua aprovação, e a plataforma oferece suporte a vários usuários, com contas locais e login único via OpenID Connect"
        ],
        note: "A documentação do criador afirma que o acesso de rede de um agente é total por padrão; restringi-lo a destinos específicos ou desativá-lo é uma configuração que você escolhe por agente."
      },
      getIt: {
        id: "get-it",
        title: "Obter o Frona",
        content: "**O Frona é instalado como uma pilha de Docker Compose**: você cria um arquivo compose com a imagem do Frona, o Browserless e o SearXNG, executa `docker compose up -d`, abre `http://localhost:3001` e conclui o assistente de configuração, segundo o guia de início rápido lido em 24 de dezembro de 2026.",
        columns: [
          "Item",
          "Como obter"
        ],
        rows: [
          {
            Item: "Imagem de contêiner",
            "Como obter": "`ghcr.io/fronalabs/frona` com Docker 24+ e Compose v2 ou Podman"
          },
          {
            Item: "Início rápido",
            "Como obter": "[Início rápido no docs.frona.ai](https://docs.frona.ai/platform/quickstart.html)"
          },
          {
            Item: "Kubernetes",
            "Como obter": "[Guia de Kubernetes](https://docs.frona.ai/platform/deployment/kubernetes.html)"
          },
          {
            Item: "Código-fonte",
            "Como obter": "[github.com/fronalabs/frona](https://github.com/fronalabs/frona)"
          },
          {
            Item: "Versão hospedada",
            "Como obter": "Nenhuma, segundo o criador"
          }
        ],
        note: "A versão atual é a **v2026.12.0** (15 de dezembro de 2026), segundo [github.com/fronalabs/frona/releases](https://github.com/fronalabs/frona/releases); a versão não traz instalador para desktop. A documentação indica o mínimo de 2 núcleos de CPU, 4 GB de RAM e 20 GB de disco e recomenda 4 ou mais núcleos, 8 GB ou mais de RAM e um SSD de 50 GB ou mais para a plataforma; cada sessão de navegador simultânea usa cerca de 200-500 MB a mais."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Frona",
        content: "**A ordem segue o guia de início rápido do criador.**",
        numberedItems: [
          "Instale o Docker com Compose v2, ou o Podman com um provedor Compose.",
          "Crie um docker-compose.yml com três serviços, Frona (ghcr.io/fronalabs/frona), Browserless e SearXNG, copiando-o do guia de início rápido.",
          "Troque o valor de exemplo do segredo do SearXNG por um valor aleatório seu.",
          "Execute `docker compose up -d` ou `podman compose up -d`.",
          "Abra `http://localhost:3001` e crie sua conta no assistente de configuração.",
          "Adicione uma conexão de modelo com nome, escolha um método de login e um modelo."
        ],
        note: "Arquivo Compose completo: [guia de início do Frona](https://docs.frona.ai/platform/quickstart.html)."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware do Frona",
        content: "**O mínimo do criador para a plataforma é de 2 núcleos, 4 GB de RAM e 20 GB de disco.**",
        items: [
          "Recomendado: 4 núcleos ou mais, 8 GB de RAM ou mais e um SSD de pelo menos 50 GB",
          "O Chrome sem interface é o que mais consome: cada sessão simultânea do navegador usa cerca de 200-500 MB de RAM, e o padrão permite 10 sessões",
          "Um modelo local pelo Ollama exige memória e processamento além desses números",
          "Para produção, recomenda-se Linux"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Frona com modelos locais",
        content: "**O Ollama é o provedor local citado pelo criador e, segundo a documentação, não precisa de chave de API.**",
        items: [
          "Adicione o Ollama como conexão de modelo e escolha-o no grupo de modelos de cada agente que deva rodar localmente",
          "Um grupo de modelos pode listar modelos reserva: deixe modelos em nuvem fora dessa lista num agente que precise ficar local",
          "A busca na web e o navegador acessam a internet mesmo com um modelo local"
        ]
      },
      usage: {
        id: "usage",
        title: "O que dá para fazer com o Frona",
        content: "**Tarefas comuns combinam um pedido no chat com ferramentas documentadas.**",
        items: [
          "Pesquisar um assunto com o navegador e um serviço de busca como o SearXNG",
          "Agendar uma verificação recorrente com tarefas cron ou uma lista heartbeat",
          "Falar com um agente pelo Telegram, Slack, Discord ou Signal longe da interface web",
          "Deixar um agente esperar uma resposta ou um código 2FA e depois continuar",
          "Pedir a um agente um pequeno aplicativo web e aprová-lo antes de publicar"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns na instalação",
        content: "**A maioria dos tropeços vem de padrões documentados.**",
        items: [
          "Deixar o acesso à rede no padrão, acesso total: restrinja ou desligue por agente",
          "Remover a linha `seccomp:unconfined` e depois restringir destinos: o arquivo Compose a inclui para esse recurso, e ela também afrouxa o filtro de chamadas de sistema do contêiner",
          "Usar macOS em produção, onde o criador diz que o sandboxing de CLI é limitado",
          "Desativar a sandbox para passar por uma verificação de inicialização que falhou, em vez de corrigir a causa",
          "Ativar WhatsApp Personal ou Signal sem ler os avisos sobre dispositivos vinculados"
        ]
      },
      privacy: {
        id: "frona-privacy",
        title: "Privacidade e segurança",
        content: "O Frona se descreve como auto-hospedado por design: segundo o [README](https://github.com/fronalabs/frona), seus dados ficam nos seus servidores, você escolhe o provedor de LLM e o tráfego vai diretamente da sua instância para esse provedor.",
        items: [
          "O criador afirma que segredos nunca ficam na memória do agente nem são enviados a provedores de LLM, e que você aprova as credenciais em tempo real",
          "Mensagens e resultados de ferramentas continuam indo ao provedor de modelos que você configurar, sob os termos dele; com um endpoint local do Ollama permanecem na sua rede, com uma API na nuvem não",
          "Segundo a [documentação da sandbox](https://docs.frona.ai/platform/security/sandbox.html), os comandos rodam em uma sandbox que restringe arquivos, rede e recursos, e o servidor não inicia se a verificação da sandbox falhar, a menos que a sandbox esteja desativada; a documentação alerta que a injeção de prompt é uma ameaça real",
          "A mesma documentação afirma que o acesso de rede de um agente é total por padrão, e o README diz que nenhuma plataforma consegue tornar os LLMs perfeitamente seguros; o PromptQuorum não conseguiu verificar de forma independente as afirmações de segurança",
          "O README observa que os canais WhatsApp Personal e Signal usam integrações de dispositivos vinculados e orienta a ler os avisos de cada provedor antes de ativá-los",
          "Como o Frona processa o que você digita, os arquivos que seus agentes leem e as mensagens de aplicativos de chat conectados, verifique o consentimento e as regras de proteção de dados aplicáveis antes de passar por ele mensagens ou dados pessoais de outras pessoas; isto não é aconselhamento jurídico"
        ],
        note: "Em 24 de dezembro de 2026, o PromptQuorum não encontrou política de privacidade, termos nem aviso legal em frona.ai ou na documentação, portanto não há endereço de empresa, lei aplicável ou país indicados; a licença nomeia a Frona Labs como licenciante."
      },
      pricingLicense: {
        id: "frona-pricing-license",
        title: "Licença e preço do Frona",
        content: "Segundo a licença do criador, você pode usar, modificar e auto-hospedar o Frona, exceto como Agent Platform Service para terceiros. O PromptQuorum não encontrou lista de preços, plano nem nível pago em [docs.frona.ai](https://docs.frona.ai) ou no repositório.",
        items: [
          "Licença: Business Source License 1.1 (BSL 1.1), licenciante Frona Labs, segundo o arquivo [LICENSE](https://github.com/fronalabs/frona/blob/main/LICENSE); a API do GitHub a mostra como «Other» porque não é uma licença detectada pelo SPDX",
          "O Additional Use Grant permite o uso «desde que você não use a obra licenciada como Agent Platform Service», ou seja, um produto ou serviço que permita a terceiros criar, gerenciar ou controlar agentes de IA; seus próprios funcionários e prestadores ficam fora dessa restrição",
          "O arquivo de licença afirma que a BSL não é uma licença de código aberto; a Change Date é 28 de fevereiro de 2029, depois da qual a obra fica disponível sob Apache-2.0",
          "Por isso o PromptQuorum cita a licença pelo nome e não chama o Frona de código aberto; o selo do README indica BSL 1.1 e coincide com o arquivo",
          "Executar agentes continua custando o que custarem seu provedor de modelos, serviço de busca, conta Twilio ou servidor, fora do Frona"
        ],
        note: "Se o criador introduzir planos ou uma licença comercial no futuro, eles apareceriam nas páginas dele; nenhum foi encontrado na data indicada."
      },
      whoShouldUse: {
        id: "who-should-use-frona",
        title: "Para quem é o Frona?",
        content: "O Frona serve melhor para quem sabe operar serviços Docker e quer uma plataforma auto-hospedada para vários agentes com sandbox e cofre de credenciais, em vez de um instalador para desktop ou de um único modelo de chat local.",
        subsections: [
          {
            title: "Use o Frona se",
            list: [
              "Você mantém seu próprio servidor ou home lab e quer uma plataforma de agentes privada e multiusuário atrás do seu próprio login ou de login único",
              "Você quer agentes que naveguem na web, executem código e respondam por Telegram, Slack, Discord ou Signal, com ações verificadas por políticas",
              "Você quer conectar um modelo local do Ollama para alguns agentes e um provedor na nuvem para outros, com modelos de reserva",
              "Você prefere um cofre de credenciais com pedidos de aprovação a chaves colocadas nos prompts dos agentes",
              "Você aceita termos de código disponível e não pretende oferecer o Frona a terceiros como serviço de agentes hospedado"
            ]
          },
          {
            title: "Espere, ou procure outra opção, se",
            list: [
              "Você quer um instalador para desktop com um clique: o Frona é uma implantação com Docker Compose e a versão não traz instalador",
              "Você precisa que cada prompt fique no seu hardware por padrão: a maioria dos provedores listados são serviços na nuvem, só o caminho do Ollama mantém a inferência local, e o acesso de rede dos agentes é total por padrão",
              "Você precisa de uma empresa nomeada, um endereço e uma jurisdição por trás do produto; nenhum consta nas páginas que o PromptQuorum leu",
              "Você precisa de uma licença de código aberto reconhecida pela OSI: a BSL 1.1 não é uma, segundo o arquivo de licença, até passar para Apache-2.0 em 2029",
              "Você precisa de suporte ao Windows por parte do criador: a documentação recomenda Linux e cita o macOS apenas para desenvolvimento"
            ]
          }
        ]
      },
      competitors: {
        id: "frona-competitors",
        title: "Frona versus outras plataformas de agentes",
        content: "O Frona é uma de várias plataformas de agentes auto-hospedadas. O criador publica sua própria [comparação com OpenClaw e Hermes Agent](https://docs.frona.ai/platform/comparison.html); as entradas abaixo vêm do diretório do PromptQuorum. Veja o [Local AI Directory](/pt/directory) para o catálogo completo.",
        items: [
          "**[OpenClaw](https://openclaw.ai)**: um projeto de agente pessoal sob licença MIT com instaladores para macOS e Linux na página de versões, enquanto o Frona é implantado como contêiner e usa BSL 1.1. Veja a [análise do OpenClaw](/pt/power-local-llm/openclaw-review).",
          "**[Hermes Agent](https://hermesagent.com)**: um agente pessoal sob licença MIT que o diretório do PromptQuorum lista como compatível com Ollama, LM Studio, vLLM e llama.cpp; o README do Frona destaca uma sandbox por ator e um mecanismo de políticas, sob BSL 1.1 em vez de MIT. Veja a [análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review).",
          "**[Agent Zero](https://github.com/agent0ai/agent-zero)**: um agente autônomo sob licença MIT, baseado em Docker e com capacidade de programação; o README do Frona cita contas multiusuário, um cofre de credenciais e canais de chat, sob BSL 1.1 em vez de MIT. Veja a [análise do Agent Zero](/pt/power-local-llm/agent-zero-review)."
        ],
        note: "Esta não é uma lista exaustiva; o [Local AI Directory](/pt/directory) contém o catálogo completo e atualizado regularmente, incluindo a entrada própria do Frona."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Frona executa modelos de IA localmente?",
            a: "O Frona em si não inclui modelos. Segundo a documentação, você conecta provedores: o Ollama (auto-hospedado, sem chave de API) pode executar modelos na sua própria máquina, enquanto Anthropic, OpenAI, Google Gemini, OpenRouter e os demais provedores listados são serviços na nuvem. Se um agente é local depende, portanto, do provedor que você conectar."
          },
          {
            q: "O Frona é gratuito?",
            a: "O PromptQuorum não encontrou preço, plano nem nível pago na documentação ou no repositório do criador, e a licença permite o uso, exceto como Agent Platform Service para terceiros. Executá-lo continua custando o seu servidor e qualquer provedor de modelos ou serviço de busca que você conectar."
          },
          {
            q: "O Frona é código aberto?",
            a: "O código-fonte é público no GitHub, mas a licença é a Business Source License 1.1, e o arquivo de licença afirma que ela não é uma licença de código aberto. Ela proíbe o uso como Agent Platform Service e passa para Apache-2.0 em 28 de fevereiro de 2029."
          },
          {
            q: "Existe uma versão hospedada do Frona?",
            a: "Não. A documentação de implantação do criador afirma que o Frona foi projetado para rodar na sua própria infraestrutura e que não há versão hospedada."
          },
          {
            q: "O que preciso para executar o Frona?",
            a: "Segundo a página de requisitos do criador: Docker 24 ou posterior com Compose v2, ou Podman, com pelo menos 2 núcleos de CPU, 4 GB de RAM e 20 GB de disco para a plataforma e pelo menos uma conexão de modelo; recomenda-se Linux para produção. Um modelo local pelo Ollama precisa de recursos próprios adicionais."
          },
          {
            q: "Quem faz o Frona?",
            a: "O arquivo LICENSE nomeia a Frona Labs como licenciante e a organização no GitHub se chama «Frona AI». O PromptQuorum não encontrou política de privacidade, termos, aviso legal nem endereço de empresa que indique um país."
          },
          {
            q: "O Frona funciona com servidores MCP?",
            a: "Sim, segundo o README: servidores MCP podem ser instalados a partir do registro público, cada um roda em sua própria sandbox com suas próprias políticas, e um modo ponte expõe um único comando ao modelo para economizar tokens."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        links: [
          {
            url: "https://frona.ai",
            title: "Frona",
            description: "Site oficial, que redireciona para a página inicial da documentação com a descrição do produto e a versão mais recente."
          },
          {
            url: "https://docs.frona.ai/platform/quickstart.html",
            title: "Início rápido do Frona",
            description: "Instalação com Docker Compose, portas e assistente de primeira execução, lidos em 24 de dezembro de 2026."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/requirements.html",
            title: "Requisitos do Frona",
            description: "Hardware, ambiente de contêineres, rede e lista de provedores compatíveis, incluindo o Ollama."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/overview.html",
            title: "Visão geral da implantação do Frona",
            description: "Afirma que o Frona roda na sua própria infraestrutura e que não há versão hospedada."
          },
          {
            url: "https://docs.frona.ai/platform/security/sandbox.html",
            title: "Sandbox do Frona",
            description: "Isolamento de arquivos, rede e recursos, valores padrão e alerta sobre injeção de prompt."
          },
          {
            url: "https://github.com/fronalabs/frona",
            title: "Frona no GitHub",
            description: "Repositório canônico: README com segurança, recursos, início rápido e provedores, número de estrelas e histórico de versões."
          },
          {
            url: "https://github.com/fronalabs/frona/blob/main/LICENSE",
            title: "Licença do Frona",
            description: "Business Source License 1.1 com a restrição de Agent Platform Service e a data de mudança para Apache-2.0."
          },
          {
            url: "https://github.com/fronalabs/frona/releases",
            title: "Versões do Frona no GitHub",
            description: "Confirma a versão v2026.12.0 e as versões mensais anteriores, lidas em 24 de dezembro de 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Local AI Directory](/pt/directory): o catálogo completo de ferramentas de IA local ao qual este artigo pertence, incluindo a entrada do Frona.",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review): um projeto de agente pessoal com instaladores para desktop e um modelo de plugins para modelos e arneses de agentes.",
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review): um agente pessoal sob licença MIT que funciona com Ollama, LM Studio, vLLM e llama.cpp.",
          "[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review): um agente autônomo baseado em Docker com capacidade de programação."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/frona-review-hero-ar.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Advanced",
    audience: "من يتقنون Docker ويريدون منصة مساعد مستضافة ذاتياً تتصفح فيها الوكلاء الويب وتنفّذ الشيفرة وترد عليهم عبر تطبيقات الدردشة داخل بيئات معزولة، مع إمكانية استخدام نموذج Ollama محلي، إضافة إلى من يقارنون منصات الوكلاء المستضافة ذاتياً",
    primaryTerm: "Frona",
    title: "مراجعة Frona: وكلاء ذكاء اصطناعي في بيئات معزولة",
    seoTitle: "مراجعة Frona: وكلاء ذكاء اصطناعي في بيئات معزولة",
    intro: "Frona ([frona.ai](https://frona.ai)، والشيفرة المصدرية على [github.com/fronalabs/frona](https://github.com/fronalabs/frona)) منصة مساعد ذكاء اصطناعي شخصي مستضافة ذاتياً تتيح لك، بحسب الجهة المطوِّرة، «إنشاء وكلاء مستقلين يتصفحون الويب وينفّذون الشيفرة ويبنون التطبيقات ويجرون المكالمات الهاتفية ويفوّضون العمل لبعضهم ويتذكرون السياق عبر المحادثات». تنشرها على خادمك الخاص بواسطة Docker Compose وتفتح دردشة على الويب؛ وينفّذ الوكلاء أوامرهم داخل بيئات معزولة (sandbox)، ويأتي النموذج الذي يعمل خلفهم من المزوّد الذي تربطه، بما في ذلك نقطة Ollama محلية. تتناول هذه المراجعة ما تفعله Frona، وكيف تعمل وكلاؤها وبيئتها المعزولة وذاكرتها، وما تقوله الجهة المطوِّرة عن الخصوصية والأمان، وترخيص BSL 1.1 والسعر، ومقارنتها بمنصات وكلاء أخرى في دليل PromptQuorum.",
    metaDescription: "مراجعة Frona: وكلاء ذكاء اصطناعي معزولون على خادمك، مع ذاكرة وقنوات دردشة ودعم Ollama. ترخيص BSL 1.1 وخطوات التثبيت ومتطلبات التشغيل.",
    readTime: "9 دقائق للقراءة",
    targetKeywords: [
      "مراجعة Frona",
      "Frona وكلاء الذكاء الاصطناعي",
      "Frona مساعد ذكاء اصطناعي مستضاف ذاتياً",
      "منصة وكلاء ذكاء اصطناعي مستضافة ذاتياً",
      "Frona Ollama"
    ],
    leadAnswerBlock: "**بحسب الجهة المطوِّرة، تشغّل Frona كل أمر أداة يصدره الوكيل وكل خادم MCP وكل تطبيق منشور في عملية Linux معزولة خاصة به، على خادم تتحكم فيه.** تنشر حاوية واحدة بواسطة Docker Compose وتفتح دردشة على الويب وتنشئ وكلاء يتصفحون الويب وينفّذون الشيفرة ويبنون التطبيقات ويستخدمون الذاكرة ويردّون عبر تطبيقات دردشة مثل Telegram أو Slack. لا تأتي Frona بنماذج: تربط مزوّداً، إما واجهات برمجة سحابية مثل OpenAI أو Anthropic أو Google Gemini، أو نقطة Ollama محلية، وتذكر الجهة المطوِّرة أن حركة البيانات تنتقل مباشرة من نسختك إلى ذلك المزوّد. الإصدار الحالي v2026.12.0 بترخيص Business Source License 1.1.",
    quickAnswerTop: {
      ar: {
        question: "ما هي Frona وكم تبلغ تكلفتها؟",
        answer: "Frona منصة مستضافة ذاتياً لتشغيل وكلاء ذكاء اصطناعي تتحدث إليهم في دردشة على الويب أو عبر تطبيقات المراسلة. بحسب الجهة المطوِّرة لا توجد نسخة مستضافة، لذا تشغّلها بنفسك بواسطة Docker أو Podman؛ ولم يجد PromptQuorum سعراً أو خطة أو مستوى مدفوعاً في وثائق الجهة المطوِّرة أو مستودعها. الشيفرة المصدرية متاحة علناً على GitHub بترخيص Business Source License 1.1، وهو بحسب ملف الترخيص نفسه ليس ترخيصاً مفتوح المصدر: فهو يسمح بالاستخدام إلا بوصفه «Agent Platform Service» يُقدَّم لأطراف ثالثة، وتتحول الشيفرة إلى Apache-2.0 في 28 فبراير 2029. ما يميّزها بحسب الجهة المطوِّرة أن لكل وكيل وخادم MCP وتطبيق وقناة قواعد عزل خاصة.",
        bullets: [
          "الترخيص: BSL 1.1 بحسب ملف LICENSE، والجهة المرخِّصة Frona Labs، ويصبح الترخيص Apache-2.0 في 28 فبراير 2029 بحسب الملف نفسه",
          "يضم مستودع GitHub نحو 205 نجمة؛ الإصدار الحالي v2026.12.0 (15 ديسمبر 2026)، وآخر تحديث للمشروع في 15 ديسمبر 2026",
          "لا تأتي بنماذج: يستخدم الوكلاء المزوّد الذي تربطه، من واجهات برمجة سحابية إلى نقطة Ollama محلية",
          "بحسب الجهة المطوِّرة، تبقى بياناتك على خوادمك في النشر المستضاف ذاتياً، وتأتي بيانات الاعتماد من خزنة ولا تُرسل إلى مزوّدي LLM",
          "الحد الأدنى الذي توثّقه الجهة المطوِّرة للمنصة نفسها: نواتان من المعالج و4 GB من الذاكرة و20 GB من القرص، دون نموذج محلي"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "ما هي Frona؟",
        anchor: "what-is-frona"
      },
      {
        label: "كيف تعمل Frona: الوكلاء والبيئة المعزولة والذاكرة",
        anchor: "how-it-works"
      },
      {
        label: "الحصول على Frona",
        anchor: "get-it"
      },
      {
        label: "كيفية تثبيت Frona",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد لـ Frona",
        anchor: "hardware"
      },
      {
        label: "استخدام Frona مع النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "ما الذي يمكنك فعله بـ Frona",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة عند التثبيت",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والأمان",
        anchor: "frona-privacy"
      },
      {
        label: "ترخيص Frona وسعرها",
        anchor: "frona-pricing-license"
      },
      {
        label: "لمن تناسب Frona؟",
        anchor: "who-should-use-frona"
      },
      {
        label: "Frona مقابل منصات الوكلاء الأخرى",
        anchor: "frona-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "النقاط الرئيسية: Frona",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Frona منصة مساعد ذكاء اصطناعي شخصي مستضافة ذاتياً (BSL 1.1، والشيفرة المصدرية على GitHub) تشغّل بحسب الجهة المطوِّرة وكلاء مستقلين داخل بيئات معزولة على خادمك الخاص، باستخدام مزوّد النماذج الذي تربطه: واجهة برمجة سحابية أو نقطة Ollama محلية."
          },
          {
            type: "plain-terms",
            text: "تخيّل مساعد دردشة خاصاً تثبّته على خادمك ويستطيع أن ينجز أشياء نيابة عنك: يتصفح المواقع وينفّذ الشيفرة ويرد عليك في Telegram أو Slack، مع فحص كل إجراء وفق قواعد تضعها أنت. تقول الجهة المطوِّرة إن بياناتك تبقى على خوادمك، لكن النموذج خلف كل وكيل قد يكون خدمة سحابية أو نموذجاً محلياً بحسب المزوّد الذي تربطه، لذا تحقق من هذا الاختيار قبل استخدام مواد حساسة."
          }
        ],
        items: [
          "مستضافة ذاتياً فقط (تذكر الجهة المطوِّرة أنه لا توجد نسخة مستضافة): Docker أو Podman، ويُنصح بـ Linux، والإصدار الحالي v2026.12.0، وآخر تحديث للمشروع في 15 ديسمبر 2026",
          "ترخيص BSL 1.1: الشيفرة متاحة للاطلاع لكنها بحسب ملف الترخيص نفسه ليست مفتوحة المصدر؛ الاستخدام مسموح إلا بوصفه Agent Platform Service لأطراف ثالثة، وتتحول الشيفرة إلى Apache-2.0 في 28 فبراير 2029",
          "المزوّدون بحسب README: Anthropic وOpenAI وGoogle Gemini وDeepSeek وMistral وغيرهم، إضافة إلى Ollama (محلي)؛ ومجموعة النماذج الخاصة بالوكيل تحدد ما يستخدمه",
          "الأمان بحسب الجهة المطوِّرة: كل استدعاء أداة وخادم MCP وتطبيق منشور يعمل في عملية معزولة خاصة به تحت محرك سياسات واحد، مع خزنة لبيانات الاعتماد؛ ووصول الوكلاء إلى الشبكة مفتوح بالكامل افتراضياً ما لم تقيّده",
          "لا تذكر الجهة المطوِّرة سعراً أو خطة مدفوعة؛ والمنصة وحدها تحتاج إلى 4 GB من الذاكرة على الأقل، والنموذج المحلي يحتاج إلى أكثر"
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum منصة Frona عملياً. تعتمد هذه المراجعة على وثائق الجهة المطوِّرة ومستودعها على GitHub."
          }
        ]
      },
      overview: {
        id: "what-is-frona",
        title: "ما هي Frona؟",
        content: "تصف Frona نفسها بأنها «مساعد ذكاء اصطناعي شخصي»: «تنشئ وكلاء مستقلين وتمنحهم أدوات وتتحدث إليهم عبر واجهة دردشة»، بحسب وصف [مستودعها على GitHub](https://github.com/fronalabs/frona) وملف README. وهي منصة وكلاء وليست مشغّل نماذج: يُضبط كل وكيل بموجّه نظام ومجموعة نماذج وقائمة أدوات.",
        items: [
          "الفكرة الأساسية بحسب README: تنشر Frona على بنيتك التحتية وتحتفظ بالتحكم في بياناتك؛ المحرك مكتوب بلغة Rust ويعمل في عملية واحدة داخل حاوية، مع واجهة ويب بـ Next.js",
          "المنصات: يُنصح بمضيف حاويات Linux للإنتاج لأن بيئة Landlock المعزولة تعمل على Linux فقط؛ وبحسب الوثائق يصلح macOS للتطوير مع عزل محدود لأوامر CLI، ولا تذكر الوثائق دعماً لنظام Windows",
          "النضج: أُنشئ المستودع في فبراير 2026 وفيه نحو 205 نجمة على GitHub، وتُنشر وسوم الإصدارات تقريباً كل شهر (v2026.10.0 وv2026.11.0 وv2026.12.0) وأحدثها في 15 ديسمبر 2026",
          "الجهة المطوِّرة: يذكر ملف LICENSE شركة Frona Labs بوصفها الجهة المرخِّصة، واسم المنظمة على GitHub هو «Frona AI»؛ ولم يجد PromptQuorum في 24 ديسمبر 2026 سياسة خصوصية أو شروطاً أو بيانات الشركة أو عنواناً لها على frona.ai أو في الوثائق"
        ],
        note: "اقرأ [الخصوصية والأمان](#frona-privacy) أدناه قبل منح أي وكيل صلاحية الوصول إلى ملفات أو حسابات حساسة."
      },
      features: {
        id: "how-it-works",
        title: "كيف تعمل Frona: الوكلاء والبيئة المعزولة والذاكرة",
        content: "بحسب [README](https://github.com/fronalabs/frona) و[docs.frona.ai](https://docs.frona.ai)، تنقسم ميزات Frona إلى المجموعات التالية.",
        items: [
          "**الوكلاء والتفويض:** تأتي Frona بوكلاء مدمجين (Assistant وResearcher وDeveloper وReceptionist) وتتيح إنشاء وكلائك؛ ويمكن للوكلاء إسناد المهام إلى وكلاء آخرين وتلقي النتائج",
          "**المزوّدون ومجموعات النماذج:** تغطي الاتصالات Anthropic وOpenAI وGoogle Gemini وDeepSeek وMistral وCohere وxAI وGroq وOpenRouter وغيرها، إضافة إلى Ollama (محلي)؛ وتختار مجموعة النماذج نموذجاً من اتصال ويمكنها إدراج نماذج احتياطية",
          "**البيئة المعزولة والسياسات:** بحسب الوثائق، يعمل كل أمر shell أو Python أو Node.js داخل بيئة معزولة بمجلد عمل خاص بها، ويصرّح محرك سياسات باستدعاءات الأدوات والوصول إلى الملفات ووجهات الشبكة وربط المنافذ؛ وتُطبَّق حدود للمعالج والذاكرة لكل وكيل",
          "**خزنة بيانات الاعتماد:** يطلب الوكلاء بيانات الاعتماد عند الحاجة وأنت توافق أو ترفض؛ ويذكر README منتجات 1Password وBitwarden وHashiCorp Vault وKeePass ويقول إن الأسرار لا تُحفظ في ذاكرة الوكيل ولا تُرسل إلى مزوّدي LLM",
          "**الذاكرة:** تحفظ واجهة الذاكرة الأساسية حقائق موجزة، وتبني واجهة PKM الاختيارية رسماً معرفياً بأدلة وكيانات وصفحات Markdown يمكنك فحصه في واجهة Memory",
          "**الأدوات:** أتمتة المتصفح عبر Chrome دون واجهة (Browserless)، والبحث في الويب عبر SearXNG وTavily وBrave Search وغيرها، وتنفيذ الشيفرة في بيئة معزولة، ومهام مجدولة، ومكالمات هاتفية صادرة اختيارية عبر Twilio",
          "**القنوات وMCP:** يمكن الوصول إلى الوكلاء عبر Telegram وSlack وDiscord وWhatsApp وSignal ورسائل Twilio النصية؛ ويمكن تثبيت خوادم MCP من السجل العام ويعمل كل منها في بيئة معزولة خاصة به",
          "**التطبيقات والمستخدمون:** يمكن للوكلاء بناء تطبيقات ويب ونشرها بعد موافقتك، وتدعم المنصة عدة مستخدمين بحسابات محلية وتسجيل دخول موحد عبر OpenID Connect"
        ],
        note: "تذكر وثائق الجهة المطوِّرة أن وصول الوكيل إلى الشبكة مفتوح بالكامل افتراضياً؛ أما تقييده بوجهات محددة أو إيقافه فهو إعداد تختاره لكل وكيل."
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Frona",
        content: "**تُثبَّت Frona كحزمة Docker Compose**: تنشئ ملف compose يضم صورة Frona وBrowserless وSearXNG، وتشغّل `docker compose up -d`، وتفتح `http://localhost:3001` وتُكمل معالج الإعداد، بحسب دليل البدء السريع الذي قُرئ في 24 ديسمبر 2026.",
        columns: [
          "العنصر",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "العنصر": "صورة الحاوية",
            "طريقة الحصول عليه": "`ghcr.io/fronalabs/frona` مع Docker 24+ وCompose v2 أو Podman"
          },
          {
            "العنصر": "البدء السريع",
            "طريقة الحصول عليه": "[البدء السريع على docs.frona.ai](https://docs.frona.ai/platform/quickstart.html)"
          },
          {
            "العنصر": "Kubernetes",
            "طريقة الحصول عليه": "[دليل Kubernetes](https://docs.frona.ai/platform/deployment/kubernetes.html)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/fronalabs/frona](https://github.com/fronalabs/frona)"
          },
          {
            "العنصر": "نسخة مستضافة",
            "طريقة الحصول عليه": "لا توجد، بحسب الجهة المطوِّرة"
          }
        ],
        note: "الإصدار الحالي هو **v2026.12.0** (15 ديسمبر 2026)، بحسب [github.com/fronalabs/frona/releases](https://github.com/fronalabs/frona/releases)؛ ولا يتضمن الإصدار مثبّتاً لسطح المكتب. تذكر الوثائق حداً أدنى من نواتي معالج و4 GB ذاكرة و20 GB قرص، وتوصي بـ 4 أنوية أو أكثر و8 GB ذاكرة أو أكثر وSSD بسعة 50 GB أو أكثر للمنصة؛ وتستهلك كل جلسة متصفح متزامنة نحو 200-500 MB إضافية."
      },
      setup: {
        id: "setup",
        title: "كيفية تثبيت Frona",
        content: "**الترتيب يتبع دليل البدء السريع للجهة المطوِّرة.**",
        numberedItems: [
          "ثبّت Docker مع Compose v2، أو Podman مع مزوّد Compose.",
          "أنشئ ملف docker-compose.yml بثلاث خدمات هي Frona (ghcr.io/fronalabs/frona) وBrowserless وSearXNG بنسخه من دليل البدء السريع.",
          "استبدل القيمة المؤقتة لسرّ SearXNG بقيمة عشوائية خاصة بك.",
          "شغّل `docker compose up -d` أو `podman compose up -d`.",
          "افتح `http://localhost:3001` وأنشئ حسابك في معالج الإعداد.",
          "أضف اتصال نموذج باسم، واختر طريقة تسجيل الدخول ثم النموذج."
        ],
        note: "ملف Compose الكامل: [دليل البدء السريع لـ Frona](https://docs.frona.ai/platform/quickstart.html)."
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد لـ Frona",
        content: "**الحد الأدنى الذي تذكره الجهة المطوِّرة للمنصة هو نواتان و4 GB من الذاكرة و20 GB من القرص.**",
        items: [
          "الموصى به: 4 أنوية أو أكثر، و8 GB من الذاكرة أو أكثر، وقرص SSD بسعة 50 GB أو أكثر",
          "المتصفح Chrome دون واجهة هو الأثقل: تستهلك كل جلسة متزامنة نحو 200-500 MB من الذاكرة، ويسمح الإعداد الافتراضي بعشر جلسات",
          "تشغيل نموذج محلي عبر Ollama يحتاج إلى ذاكرة وقدرة حوسبة إضافية",
          "يُوصى بنظام Linux لبيئة الإنتاج"
        ]
      },
      localModels: {
        id: "local-models",
        title: "استخدام Frona مع النماذج المحلية",
        content: "**المزوّد المحلي الذي تذكره الجهة المطوِّرة هو Ollama، ولا يحتاج بحسب الوثائق إلى مفتاح API.**",
        items: [
          "أضف Ollama اتصالاً للنماذج، ثم اختره في مجموعة النماذج لكل وكيل تريد تشغيله محلياً",
          "يمكن أن تضم مجموعة النماذج نماذج احتياطية: لا تضع نماذج سحابية في القائمة لوكيل يجب أن يبقى محلياً",
          "أدوات البحث على الويب والمتصفح تتصل بالإنترنت حتى مع نموذج محلي"
        ]
      },
      usage: {
        id: "usage",
        title: "ما الذي يمكنك فعله بـ Frona",
        content: "**المهام المعتادة تجمع بين طلب في الدردشة وأدوات موثّقة.**",
        items: [
          "البحث في موضوع باستخدام المتصفح وخدمة بحث مثل SearXNG",
          "جدولة فحص دوري بمهام cron أو بقائمة تحقق دورية",
          "مراسلة وكيل من Telegram أو Slack أو Discord أو Signal بعيداً عن واجهة الويب",
          "ترك الوكيل ينتظر رداً أو رمز 2FA ثم يتابع",
          "تكليف وكيل ببناء تطبيق ويب صغير والموافقة عليه قبل إطلاقه"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة عند التثبيت",
        content: "**معظم العثرات تأتي من إعدادات افتراضية موثّقة.**",
        items: [
          "ترك الوصول إلى الشبكة على الإعداد الافتراضي «وصول كامل»: قيّده أو أوقفه لكل وكيل",
          "حذف سطر `seccomp:unconfined` ثم تقييد الوجهات: يتضمنه ملف Compose من أجل هذه الميزة، وهو يرخي أيضاً مرشّح نداءات النظام الافتراضي للحاوية",
          "التشغيل الإنتاجي على macOS حيث تقول الجهة المطوِّرة إن عزل أوامر CLI محدود",
          "تعطيل بيئة العزل لتجاوز فحص بدء فاشل بدلاً من معالجة السبب",
          "تفعيل WhatsApp Personal أو Signal دون قراءة إشعارات الأجهزة المرتبطة"
        ]
      },
      privacy: {
        id: "frona-privacy",
        title: "الخصوصية والأمان",
        content: "تصف Frona نفسها بأنها مستضافة ذاتياً بحكم التصميم: بحسب [README](https://github.com/fronalabs/frona)، تعيش بياناتك على خوادمك وتختار أنت مزوّد LLM، وتنتقل حركة البيانات مباشرة من نسختك إلى ذلك المزوّد.",
        items: [
          "تذكر الجهة المطوِّرة أن الأسرار لا تُحفظ في ذاكرة الوكيل ولا تُرسل إلى مزوّدي LLM، وأنك توافق على بيانات الاعتماد في الوقت الفعلي",
          "تظل الرسائل ونتائج الأدوات تذهب إلى مزوّد النماذج الذي تضبطه، وفق شروطه هو؛ ومع نقطة Ollama محلية تبقى داخل شبكتك، أما مع واجهة برمجة سحابية فلا",
          "بحسب [وثائق البيئة المعزولة](https://docs.frona.ai/platform/security/sandbox.html)، تعمل الأوامر في بيئة معزولة تقيّد الملفات والشبكة والموارد، ويرفض الخادم البدء إذا فشل فحص البيئة المعزولة ما لم تكن معطّلة؛ وتحذّر الوثائق من أن حقن الأوامر (prompt injection) تهديد حقيقي",
          "تذكر الوثائق نفسها أن وصول الوكيل إلى الشبكة مفتوح بالكامل افتراضياً، ويقول README إنه لا توجد منصة قادرة على جعل نماذج LLM آمنة تماماً؛ ولم يتمكن PromptQuorum من التحقق من ادعاءات الأمان بصورة مستقلة",
          "يشير README إلى أن قناتي WhatsApp Personal وSignal تستخدمان تكاملات الأجهزة المرتبطة، وينصح بقراءة إشعارات كل مزوّد قبل تفعيلهما",
          "لأن Frona تعالج ما تكتبه والملفات التي يقرؤها وكلاؤك والرسائل الواردة من تطبيقات الدردشة المتصلة، تحقق من الموافقة وقواعد حماية البيانات المعمول بها قبل تمرير رسائل أو بيانات شخصية لأشخاص آخرين عبرها؛ وهذا ليس استشارة قانونية"
        ],
        note: "لم يجد PromptQuorum في 24 ديسمبر 2026 سياسة خصوصية أو شروطاً أو بيانات الشركة على frona.ai أو في الوثائق، لذا لا يُذكر عنوان شركة أو قانون واجب التطبيق أو دولة؛ ويذكر الترخيص شركة Frona Labs بوصفها الجهة المرخِّصة."
      },
      pricingLicense: {
        id: "frona-pricing-license",
        title: "ترخيص Frona وسعرها",
        content: "بحسب ترخيص الجهة المطوِّرة، يمكنك استخدام Frona وتعديلها واستضافتها ذاتياً إلا بوصفها Agent Platform Service لأطراف ثالثة. ولم يجد PromptQuorum قائمة أسعار أو خطة أو مستوى مدفوعاً على [docs.frona.ai](https://docs.frona.ai) أو في المستودع.",
        items: [
          "الترخيص: Business Source License 1.1 (BSL 1.1)، والجهة المرخِّصة Frona Labs، بحسب ملف [LICENSE](https://github.com/fronalabs/frona/blob/main/LICENSE)؛ وتعرضه واجهة GitHub البرمجية بوصفه «Other» لأنه ليس ترخيصاً تتعرف عليه SPDX",
          "يسمح Additional Use Grant بالاستخدام «شريطة ألا تستخدم العمل المرخَّص بوصفه Agent Platform Service»، أي منتج أو خدمة تتيح لأطراف ثالثة إنشاء وكلاء ذكاء اصطناعي أو إدارتهم أو التحكم بهم؛ ويُستثنى من هذا القيد موظفوك ومتعاقدوك",
          "يذكر ملف الترخيص أن BSL ليس ترخيصاً مفتوح المصدر؛ وتاريخ التغيير (Change Date) هو 28 فبراير 2029، وبعده يصبح العمل متاحاً بترخيص Apache-2.0",
          "لذلك يذكر PromptQuorum اسم الترخيص ولا يصف Frona بأنها مفتوحة المصدر؛ وشارة README تشير إلى BSL 1.1 وتتفق مع الملف",
          "يظل تشغيل الوكلاء يكلّف ما يكلّفه مزوّد النماذج أو خدمة البحث أو حساب Twilio أو الخادم الذي تختاره، خارج Frona"
        ],
        note: "إذا أدخلت الجهة المطوِّرة لاحقاً خططاً أو ترخيصاً تجارياً فسيظهر ذلك في صفحاتها الخاصة؛ ولم يُعثر على شيء منها في التاريخ المذكور."
      },
      whoShouldUse: {
        id: "who-should-use-frona",
        title: "لمن تناسب Frona؟",
        content: "تناسب Frona أكثر من يجيد تشغيل خدمات Docker ويريد منصة مستضافة ذاتياً لعدة وكلاء مع عزل وخزنة بيانات اعتماد، بدلاً من مثبّت لسطح المكتب أو نموذج دردشة محلي واحد.",
        subsections: [
          {
            title: "استخدم Frona إذا",
            list: [
              "كنت تشغّل خادمك الخاص أو مختبراً منزلياً وتريد منصة وكلاء خاصة متعددة المستخدمين خلف تسجيل دخول خاص بك أو تسجيل دخول موحد",
              "أردت وكلاء يتصفحون الويب وينفّذون الشيفرة ويردّون عبر Telegram أو Slack أو Discord أو Signal، مع فحص الإجراءات وفق سياسات",
              "أردت ربط نموذج Ollama محلي لبعض الوكلاء ومزوّد سحابي لآخرين، مع نماذج احتياطية",
              "فضّلت خزنة بيانات اعتماد مع طلبات موافقة على وضع المفاتيح في موجّهات الوكلاء",
              "قبلت شروط الشيفرة المتاحة للاطلاع ولا تنوي تقديم Frona لأطراف ثالثة كخدمة وكلاء مستضافة"
            ]
          },
          {
            title: "انتظر، أو ابحث في مكان آخر، إذا",
            list: [
              "أردت مثبّتاً لسطح المكتب بنقرة واحدة: Frona تُنشر بواسطة Docker Compose ولا يتضمن الإصدار مثبّتاً",
              "احتجت إلى أن يبقى كل موجّه على جهازك افتراضياً: معظم المزوّدين المدرجين خدمات سحابية، ولا يُبقي الاستدلال محلياً إلا مسار Ollama، ووصول الوكلاء إلى الشبكة مفتوح بالكامل افتراضياً",
              "احتجت إلى شركة مسمّاة وعنوان وولاية قضائية خلف المنتج؛ فلا شيء من ذلك مذكور في الصفحات التي قرأها PromptQuorum",
              "احتجت إلى ترخيص مفتوح المصدر معتمد من OSI: BSL 1.1 ليس كذلك بحسب ملف الترخيص إلى أن يتحول إلى Apache-2.0 في 2029",
              "احتجت إلى دعم Windows من الجهة المطوِّرة: توصي الوثائق بـ Linux وتذكر macOS للتطوير فقط"
            ]
          }
        ]
      },
      competitors: {
        id: "frona-competitors",
        title: "Frona مقابل منصات الوكلاء الأخرى",
        content: "Frona واحدة من عدة منصات وكلاء مستضافة ذاتياً. تنشر الجهة المطوِّرة [مقارنتها الخاصة مع OpenClaw وHermes Agent](https://docs.frona.ai/platform/comparison.html)؛ أما الإدخالات أدناه فمصدرها دليل PromptQuorum. راجع [Local AI Directory](/ar/directory) للاطلاع على الفهرس الكامل.",
        items: [
          "**[OpenClaw](https://openclaw.ai)**: مشروع وكيل شخصي بترخيص MIT مع مثبّتات macOS وLinux في صفحة إصداراته، بينما تُنشر Frona كحاوية وبترخيص BSL 1.1. راجع [مراجعة OpenClaw](/ar/power-local-llm/openclaw-review).",
          "**[Hermes Agent](https://hermesagent.com)**: وكيل شخصي بترخيص MIT يدرجه دليل PromptQuorum بوصفه يعمل مع Ollama وLM Studio وvLLM وllama.cpp؛ ويركّز README الخاص بـ Frona على بيئة معزولة لكل فاعل ومحرك سياسات، بترخيص BSL 1.1 بدلاً من MIT. راجع [مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review).",
          "**[Agent Zero](https://github.com/agent0ai/agent-zero)**: وكيل مستقل بترخيص MIT قائم على Docker ويملك قدرة برمجية؛ ويذكر README الخاص بـ Frona حسابات متعددة المستخدمين وخزنة بيانات اعتماد وقنوات دردشة، بترخيص BSL 1.1 بدلاً من MIT. راجع [مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review)."
        ],
        note: "هذه ليست قائمة شاملة؛ يضم [Local AI Directory](/ar/directory) الفهرس الكامل المحدَّث بانتظام، بما في ذلك إدخال Frona نفسه."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل تشغّل Frona نماذج الذكاء الاصطناعي محلياً؟",
            a: "لا تأتي Frona نفسها بنماذج. بحسب وثائقها، تربط مزوّدين: يمكن لـ Ollama (مستضاف ذاتياً ولا يحتاج مفتاح API) تشغيل النماذج على جهازك، بينما Anthropic وOpenAI وGoogle Gemini وOpenRouter وبقية المزوّدين المدرجين خدمات سحابية. وبذلك يعتمد كون الوكيل محلياً على المزوّد الذي تربطه."
          },
          {
            q: "هل Frona مجانية؟",
            a: "لم يجد PromptQuorum سعراً أو خطة أو مستوى مدفوعاً في وثائق الجهة المطوِّرة أو مستودعها، ويسمح الترخيص بالاستخدام إلا بوصفه Agent Platform Service لأطراف ثالثة. ويظل تشغيلها يكلّف خادمك وأي مزوّد نماذج أو خدمة بحث تربطها."
          },
          {
            q: "هل Frona مفتوحة المصدر؟",
            a: "الشيفرة المصدرية متاحة علناً على GitHub، لكن الترخيص هو Business Source License 1.1، ويذكر ملف الترخيص أنه ليس ترخيصاً مفتوح المصدر. وهو يمنع الاستخدام بوصفه Agent Platform Service ويتحول إلى Apache-2.0 في 28 فبراير 2029."
          },
          {
            q: "هل توجد نسخة مستضافة من Frona؟",
            a: "لا. تذكر وثائق النشر لدى الجهة المطوِّرة أن Frona مصمَّمة للعمل على بنيتك التحتية الخاصة وأنه لا توجد نسخة مستضافة."
          },
          {
            q: "ماذا أحتاج لتشغيل Frona؟",
            a: "بحسب صفحة المتطلبات لدى الجهة المطوِّرة: Docker 24 أو أحدث مع Compose v2، أو Podman، مع نواتي معالج و4 GB ذاكرة و20 GB قرص على الأقل للمنصة واتصال نموذج واحد على الأقل؛ ويُنصح بـ Linux للإنتاج. ويحتاج النموذج المحلي عبر Ollama إلى موارد إضافية خاصة به."
          },
          {
            q: "من يصنع Frona؟",
            a: "يذكر ملف LICENSE شركة Frona Labs بوصفها الجهة المرخِّصة، واسم المنظمة على GitHub هو «Frona AI». ولم يجد PromptQuorum سياسة خصوصية أو شروطاً أو بيانات الشركة أو عنواناً لها يذكر دولة."
          },
          {
            q: "هل تعمل Frona مع خوادم MCP؟",
            a: "نعم، بحسب README: يمكن تثبيت خوادم MCP من السجل العام، ويعمل كل منها في بيئة معزولة خاصة به بسياساته الخاصة، ويعرض وضع الجسر أمراً واحداً للنموذج لتوفير الرموز (tokens)."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        links: [
          {
            url: "https://frona.ai",
            title: "Frona",
            description: "الموقع الرسمي، ويعيد التوجيه إلى الصفحة الرئيسية للوثائق مع وصف المنتج وأحدث إصدار."
          },
          {
            url: "https://docs.frona.ai/platform/quickstart.html",
            title: "البدء السريع مع Frona",
            description: "إعداد Docker Compose والمنافذ ومعالج التشغيل الأول، قُرئت في 24 ديسمبر 2026."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/requirements.html",
            title: "متطلبات Frona",
            description: "العتاد وبيئة الحاويات والشبكة وقائمة المزوّدين المدعومين بما فيها Ollama."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/overview.html",
            title: "نظرة عامة على نشر Frona",
            description: "تذكر أن Frona تعمل على بنيتك التحتية الخاصة وأنه لا توجد نسخة مستضافة."
          },
          {
            url: "https://docs.frona.ai/platform/security/sandbox.html",
            title: "البيئة المعزولة في Frona",
            description: "عزل الملفات والشبكة والموارد والقيم الافتراضية والتحذير من حقن الأوامر."
          },
          {
            url: "https://github.com/fronalabs/frona",
            title: "Frona على GitHub",
            description: "المستودع الأساسي: README بأقسام الأمان والميزات والبدء السريع والمزوّدين، وعدد النجوم وسجل الإصدارات."
          },
          {
            url: "https://github.com/fronalabs/frona/blob/main/LICENSE",
            title: "ترخيص Frona",
            description: "Business Source License 1.1 مع قيد Agent Platform Service وتاريخ التحول إلى Apache-2.0."
          },
          {
            url: "https://github.com/fronalabs/frona/releases",
            title: "إصدارات Frona على GitHub",
            description: "تؤكد الإصدار v2026.12.0 والإصدارات الشهرية السابقة، قُرئت في 24 ديسمبر 2026."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Local AI Directory](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي الذي ينتمي إليه هذا المقال، بما في ذلك إدخال Frona.",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review): مشروع وكيل شخصي بمثبّتات لسطح المكتب ونموذج إضافات للنماذج وأطر الوكلاء.",
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review): وكيل شخصي بترخيص MIT يعمل مع Ollama وLM Studio وvLLM وllama.cpp.",
          "[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review): وكيل مستقل قائم على Docker ويملك قدرة برمجية."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    theme: "Overview & Reference",
    heroImage: "/images/frona-review-hero-ko.webp",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-24",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    educationalLevel: "Advanced",
    audience: "Docker에 익숙하며, 에이전트가 샌드박스 안에서 웹을 탐색하고 코드를 실행하며 채팅 앱으로 답하는 셀프호스팅 어시스턴트 플랫폼(필요하면 로컬 Ollama 모델 사용)을 찾는 사용자, 그리고 셀프호스팅 에이전트 플랫폼을 비교하는 사용자",
    primaryTerm: "Frona",
    title: "Frona 리뷰: 샌드박스에서 도는 셀프호스팅 AI 에이전트",
    seoTitle: "Frona 리뷰: 샌드박스에서 도는 셀프호스팅 AI 에이전트",
    intro: "Frona([frona.ai](https://frona.ai), 소스 코드는 [github.com/fronalabs/frona](https://github.com/fronalabs/frona))는 개발자에 따르면 \"웹을 탐색하고, 코드를 실행하고, 앱을 만들고, 전화를 걸고, 서로 작업을 위임하고, 대화 사이의 맥락을 기억하는 자율 에이전트를 만들 수 있게 해 주는\" 셀프호스팅 개인 AI 어시스턴트 플랫폼입니다. Docker Compose로 자신의 서버에 배포하고 웹 채팅을 열어 사용하며, 에이전트는 명령을 샌드박스 안에서 실행하고, 뒤에서 동작하는 모델은 로컬 Ollama 엔드포인트를 포함해 연결한 제공자의 것입니다. 이 리뷰는 Frona가 하는 일, 에이전트·샌드박스·메모리의 동작 방식, 개인정보 보호와 보안에 대한 개발자의 설명, BSL 1.1 라이선스와 가격, 그리고 PromptQuorum 디렉터리의 다른 에이전트 플랫폼과의 비교를 다룹니다.",
    metaDescription: "Frona 리뷰: 내 서버에서 샌드박스로 AI 에이전트를 실행합니다. 메모리, 채팅 채널, Ollama를 지원합니다. BSL 1.1 라이선스, 설치 순서와 요구 사양을 정리했습니다.",
    readTime: "9분 읽기",
    targetKeywords: [
      "Frona 리뷰",
      "Frona AI 에이전트",
      "Frona 셀프호스팅 AI 어시스턴트",
      "셀프호스팅 AI 에이전트 플랫폼",
      "Frona Ollama"
    ],
    leadAnswerBlock: "**개발자에 따르면 Frona는 에이전트의 모든 도구 명령, MCP 서버, 배포한 앱을 각각 별도의 샌드박스 Linux 프로세스에서, 사용자가 관리하는 서버 위에서 실행합니다.** Docker Compose로 컨테이너 하나를 배포하고 웹 채팅을 열어, 웹을 탐색하고 코드를 실행하고 앱을 만들고 메모리를 사용하며 Telegram이나 Slack 같은 채팅 앱으로 답하는 에이전트를 만듭니다. Frona는 모델을 포함하지 않으므로, OpenAI·Anthropic·Google Gemini 같은 클라우드 API 또는 로컬 Ollama 엔드포인트 중 제공자를 연결해야 하며, 개발자는 트래픽이 내 인스턴스에서 해당 제공자로 직접 전달된다고 밝힙니다. 현재 릴리스는 v2026.12.0이며 Business Source License 1.1을 따릅니다.",
    quickAnswerTop: {
      ko: {
        question: "Frona란 무엇이며 비용은 얼마입니까?",
        answer: "Frona는 웹 채팅이나 메시징 앱으로 대화하는 AI 에이전트를 실행하는 셀프호스팅 플랫폼입니다. 개발자에 따르면 호스팅 버전은 없으므로 Docker 또는 Podman으로 직접 실행해야 하며, PromptQuorum은 개발자의 문서와 저장소에서 가격, 요금제, 유료 등급을 찾지 못했습니다. 소스 코드는 GitHub에 Business Source License 1.1로 공개되어 있으며, 라이선스 파일 자체가 이를 오픈소스 라이선스가 아니라고 밝힙니다. 제3자에게 제공하는 \"Agent Platform Service\"로 쓰는 경우를 제외하고 사용할 수 있으며, 코드는 2029년 2월 28일에 Apache-2.0으로 전환됩니다. 개발자에 따르면 에이전트, MCP 서버, 앱, 채널마다 고유한 샌드박스 정책이 있다는 점이 특징입니다.",
        bullets: [
          "라이선스: LICENSE 파일 기준 BSL 1.1, 라이선서는 Frona Labs, 2029년 2월 28일부터 Apache-2.0",
          "GitHub 저장소의 별은 약 205개, 현재 릴리스는 v2026.12.0(2026년 12월 15일), 프로젝트의 마지막 업데이트는 2026년 12월 15일",
          "모델을 포함하지 않음: 에이전트는 클라우드 API부터 로컬 Ollama 엔드포인트까지 연결한 제공자를 사용합니다",
          "개발자에 따르면 셀프호스팅 배포에서는 데이터가 내 서버에 머물고, 자격 증명은 금고에서 가져오며 LLM 제공자에게 전송되지 않습니다",
          "개발자가 문서화한 플랫폼 자체의 최소 사양: CPU 2코어, RAM 4 GB, 디스크 20 GB(로컬 모델 제외)"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Frona란 무엇입니까?",
        anchor: "what-is-frona"
      },
      {
        label: "Frona의 작동 방식: 에이전트, 샌드박스, 메모리",
        anchor: "how-it-works"
      },
      {
        label: "Frona 받기",
        anchor: "get-it"
      },
      {
        label: "Frona 설치 방법",
        anchor: "setup"
      },
      {
        label: "Frona 하드웨어 요구 사양",
        anchor: "hardware"
      },
      {
        label: "로컬 모델로 Frona 사용하기",
        anchor: "local-models"
      },
      {
        label: "Frona로 할 수 있는 일",
        anchor: "usage"
      },
      {
        label: "설치할 때 자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보 보호와 보안",
        anchor: "frona-privacy"
      },
      {
        label: "Frona 라이선스와 가격",
        anchor: "frona-pricing-license"
      },
      {
        label: "Frona는 누구에게 적합합니까?",
        anchor: "who-should-use-frona"
      },
      {
        label: "Frona와 다른 에이전트 플랫폼 비교",
        anchor: "frona-competitors"
      },
      {
        label: "FAQ",
        anchor: "faq"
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
        title: "핵심 내용: Frona",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Frona는 개발자에 따르면 자신의 서버에서 샌드박스 안에 자율 에이전트를 실행하는 셀프호스팅 개인 AI 어시스턴트 플랫폼(BSL 1.1, 소스는 GitHub 공개)이며, 연결한 모델 제공자(클라우드 API 또는 로컬 Ollama 엔드포인트)를 사용합니다."
          },
          {
            type: "plain-terms",
            text: "자신의 서버에 설치하는 개인 채팅 어시스턴트를 떠올려 보십시오. 웹사이트를 탐색하고, 코드를 실행하고, Telegram이나 Slack에서 답해 주며, 모든 동작은 직접 정한 규칙에 따라 확인됩니다. 개발자는 데이터가 내 서버에 머문다고 설명하지만, 각 에이전트 뒤의 모델은 연결한 제공자에 따라 클라우드 서비스일 수도, 로컬 모델일 수도 있으므로 민감한 자료를 쓰기 전에 그 선택을 확인하십시오."
          }
        ],
        items: [
          "셀프호스팅 전용(개발자에 따르면 호스팅 버전 없음): Docker 또는 Podman, Linux 권장, 현재 릴리스 v2026.12.0, 프로젝트의 마지막 업데이트는 2026년 12월 15일",
          "BSL 1.1 라이선스: 소스는 공개되어 있으나 라이선스 파일 자체에 따르면 오픈소스가 아닙니다. 제3자에게 제공하는 Agent Platform Service로 쓰는 경우를 제외하고 사용할 수 있으며, 코드는 2029년 2월 28일에 Apache-2.0으로 전환됩니다",
          "README에 따른 제공자: Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral 등과 Ollama(로컬). 에이전트의 모델 그룹이 어떤 것을 쓸지 결정합니다",
          "개발자에 따른 보안: 각 도구 호출, MCP 서버, 배포된 앱이 각자의 샌드박스 프로세스에서 하나의 정책 엔진 아래 실행되며 자격 증명 금고가 있습니다. 에이전트의 네트워크 접근은 제한하지 않는 한 기본적으로 전체 허용입니다",
          "개발자는 가격이나 유료 요금제를 제시하지 않습니다. 플랫폼만으로도 RAM 4 GB 이상이 필요하며, 로컬 모델에는 더 필요합니다"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Frona를 직접 테스트하지 않았습니다. 이 리뷰는 개발자의 문서와 GitHub 저장소를 바탕으로 합니다."
          }
        ]
      },
      overview: {
        id: "what-is-frona",
        title: "Frona란 무엇입니까?",
        content: "Frona는 스스로를 \"개인 AI 어시스턴트\"라고 설명하며, \"자율 에이전트를 만들고, 도구를 주고, 채팅 인터페이스로 대화합니다\"라고 소개합니다([GitHub 저장소](https://github.com/fronalabs/frona) 설명과 README 기준). 모델 실행기가 아니라 에이전트 플랫폼이며, 각 에이전트는 시스템 프롬프트, 모델 그룹, 도구 목록으로 구성됩니다.",
        items: [
          "README에 따른 핵심 개념: Frona를 자신의 인프라에 배포하여 데이터 통제권을 유지합니다. 엔진은 Rust로 작성되어 컨테이너 하나 안에서 단일 프로세스로 실행되며, Next.js 웹 인터페이스를 갖춥니다",
          "플랫폼: Landlock 샌드박스가 Linux에서만 동작하므로 운영 환경에는 Linux 컨테이너 호스트가 권장됩니다. 문서에 따르면 macOS는 개발용이며 CLI 샌드박스가 제한적이고, Windows 지원은 언급되어 있지 않습니다",
          "성숙도: 저장소는 2026년 2월에 만들어졌고 GitHub 별은 약 205개이며, 대략 매달 릴리스 태그(v2026.10.0, v2026.11.0, v2026.12.0)가 게시되고 가장 최근 것은 2026년 12월 15일입니다",
          "개발자: LICENSE 파일은 Frona Labs를 라이선서로 명시하고 GitHub 조직 이름은 \"Frona AI\"입니다. PromptQuorum은 2026년 12월 24일 기준 frona.ai와 문서에서 개인정보 처리방침, 이용약관, 회사 정보, 회사 주소를 찾지 못했습니다"
        ],
        note: "에이전트에게 민감한 파일이나 계정 접근 권한을 주기 전에 아래 [개인정보 보호와 보안](#frona-privacy)을 읽어 보십시오."
      },
      features: {
        id: "how-it-works",
        title: "Frona의 작동 방식: 에이전트, 샌드박스, 메모리",
        content: "[README](https://github.com/fronalabs/frona)와 [docs.frona.ai](https://docs.frona.ai)에 따르면 Frona의 기능은 다음 그룹으로 나뉩니다.",
        items: [
          "**에이전트와 위임:** Frona는 기본 제공 에이전트(Assistant, Researcher, Developer, Receptionist)를 포함하고 직접 만들 수도 있으며, 에이전트는 다른 에이전트에게 작업을 넘기고 결과를 돌려받을 수 있습니다",
          "**제공자와 모델 그룹:** 연결은 Anthropic, OpenAI, Google Gemini, DeepSeek, Mistral, Cohere, xAI, Groq, OpenRouter 등과 Ollama(로컬)를 포함하며, 모델 그룹은 연결에서 모델을 고르고 대체 모델을 나열할 수 있습니다",
          "**샌드박스와 정책:** 문서에 따르면 셸, Python, Node.js 명령은 각자의 작업 폴더가 있는 샌드박스에서 실행되고, 정책 엔진이 도구 호출, 파일 접근, 네트워크 대상, 포트 바인딩을 승인합니다. CPU와 메모리 한도는 에이전트별로 적용됩니다",
          "**자격 증명 금고:** 에이전트는 필요할 때 자격 증명을 요청하고 사용자가 승인하거나 거부합니다. README는 1Password, Bitwarden, HashiCorp Vault, KeePass를 언급하며 비밀 정보가 에이전트 메모리에 저장되거나 LLM 제공자에게 전송되지 않는다고 밝힙니다",
          "**메모리:** 기본 메모리 백엔드는 간결한 사실을 저장하고, 선택 사항인 PKM 백엔드는 근거, 엔티티, Markdown 페이지가 있는 지식 그래프를 만들어 Memory 화면에서 확인할 수 있습니다",
          "**도구:** 헤드리스 Chrome(Browserless)을 통한 브라우저 자동화, SearXNG·Tavily·Brave Search 등을 통한 웹 검색, 샌드박스 내 코드 실행, 예약 작업, Twilio를 통한 발신 전화(선택 사항)",
          "**채널과 MCP:** 에이전트는 Telegram, Slack, Discord, WhatsApp, Signal, Twilio SMS로 접근할 수 있고, MCP 서버는 공개 레지스트리에서 설치하며 각각 자체 샌드박스에서 실행됩니다",
          "**앱과 사용자:** 에이전트는 승인 후 웹 앱을 만들어 배포할 수 있으며, 플랫폼은 로컬 계정과 OpenID Connect 싱글 사인온으로 여러 사용자를 지원합니다"
        ],
        note: "개발자의 문서에 따르면 에이전트의 네트워크 접근은 기본적으로 전체 허용이며, 특정 대상으로 제한하거나 끄는 것은 에이전트별로 선택하는 설정입니다."
      },
      getIt: {
        id: "get-it",
        title: "Frona 받기",
        content: "**Frona는 Docker Compose 스택으로 설치합니다.** Frona 이미지, Browserless, SearXNG를 담은 compose 파일을 만들고 `docker compose up -d`를 실행한 뒤 `http://localhost:3001`을 열어 설정 마법사를 마칩니다(2026년 12월 24일에 확인한 빠른 시작 기준).",
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "컨테이너 이미지",
            "받는 방법": "`ghcr.io/fronalabs/frona` (Docker 24+와 Compose v2 또는 Podman)"
          },
          {
            "항목": "빠른 시작",
            "받는 방법": "[docs.frona.ai 빠른 시작](https://docs.frona.ai/platform/quickstart.html)"
          },
          {
            "항목": "Kubernetes",
            "받는 방법": "[Kubernetes 가이드](https://docs.frona.ai/platform/deployment/kubernetes.html)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/fronalabs/frona](https://github.com/fronalabs/frona)"
          },
          {
            "항목": "호스팅 버전",
            "받는 방법": "없음(개발자 기준)"
          }
        ],
        note: "현재 버전은 **v2026.12.0**(2026년 12월 15일)입니다([github.com/fronalabs/frona/releases](https://github.com/fronalabs/frona/releases) 기준). 이 릴리스에는 데스크톱 설치 프로그램이 없습니다. 문서는 최소 CPU 2코어, RAM 4 GB, 디스크 20 GB를 제시하고 플랫폼에는 4코어 이상, RAM 8 GB 이상, SSD 50 GB 이상을 권장하며, 동시 브라우저 세션 하나당 약 200-500 MB가 추가로 필요합니다."
      },
      setup: {
        id: "setup",
        title: "Frona 설치 방법",
        content: "**순서는 개발자의 빠른 시작 안내를 따릅니다.**",
        numberedItems: [
          "Compose v2를 지원하는 Docker 또는 Compose 제공 도구를 갖춘 Podman을 설치합니다.",
          "빠른 시작 안내에서 복사해 Frona(ghcr.io/fronalabs/frona), Browserless, SearXNG 세 서비스가 담긴 docker-compose.yml을 만듭니다.",
          "SearXNG 시크릿의 예시 값을 직접 만든 임의 값으로 바꿉니다.",
          "`docker compose up -d` 또는 `podman compose up -d`를 실행합니다.",
          "`http://localhost:3001`을 열고 설정 마법사에서 계정을 만듭니다.",
          "이름을 붙인 모델 연결을 추가하고 로그인 방식과 모델을 선택합니다."
        ],
        note: "전체 Compose 파일: [Frona 빠른 시작](https://docs.frona.ai/platform/quickstart.html)."
      },
      hardware: {
        id: "hardware",
        title: "Frona 하드웨어 요구 사양",
        content: "**개발자가 밝힌 플랫폼 최소 사양은 CPU 2코어, RAM 4GB, 디스크 20GB입니다.**",
        items: [
          "권장: 4코어 이상, RAM 8GB 이상, 50GB 이상 SSD",
          "가장 무거운 부분은 헤드리스 Chrome으로, 동시 브라우저 세션당 약 200-500MB의 RAM을 쓰며 기본값은 10개 세션입니다",
          "Ollama로 로컬 모델을 실행하려면 위 수치에 더해 메모리와 연산 성능이 필요합니다",
          "운영 환경에는 Linux를 권장합니다"
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델로 Frona 사용하기",
        content: "**개발자가 명시한 로컬 제공자는 Ollama이며, 문서에 따르면 API 키가 필요 없습니다.**",
        items: [
          "Ollama를 모델 연결로 추가한 뒤, 로컬에서 실행할 에이전트의 모델 그룹에서 선택합니다",
          "모델 그룹에는 대체 모델을 넣을 수 있으므로, 로컬 전용 에이전트의 목록에는 클라우드 모델을 넣지 마십시오",
          "로컬 모델을 써도 웹 검색과 브라우저 도구는 인터넷에 접속합니다"
        ]
      },
      usage: {
        id: "usage",
        title: "Frona로 할 수 있는 일",
        content: "**대표적인 작업은 채팅 요청과 문서에 안내된 도구를 결합한 것입니다.**",
        items: [
          "브라우저와 SearXNG 같은 검색 서비스로 주제 조사",
          "cron 예약 작업이나 하트비트 체크리스트로 정기 점검 예약",
          "웹 화면 밖에서 Telegram, Slack, Discord, Signal로 에이전트에게 요청",
          "답장이나 2FA 코드가 올 때까지 에이전트를 대기시킨 뒤 이어서 처리",
          "에이전트가 만든 소규모 웹 앱을 공개 전에 승인"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "설치할 때 자주 하는 실수",
        content: "**문제의 상당수는 문서에 명시된 기본 설정에서 비롯됩니다.**",
        items: [
          "네트워크 접근을 기본값인 전체 접근으로 두기: 에이전트별로 제한하거나 차단하십시오",
          "`seccomp:unconfined` 줄을 지운 뒤 접속 대상을 제한하기: Compose 파일은 이 기능을 위해 해당 줄을 포함하며, 이 설정은 컨테이너의 기본 시스템 호출 필터도 완화합니다",
          "개발자가 CLI 샌드박스가 제한적이라고 밝힌 macOS에서 운영하기",
          "시작 점검 실패의 원인을 고치지 않고 샌드박스를 끄기",
          "연결 기기 안내를 읽지 않고 WhatsApp Personal이나 Signal을 활성화하기"
        ]
      },
      privacy: {
        id: "frona-privacy",
        title: "개인정보 보호와 보안",
        content: "Frona는 설계 단계부터 셀프호스팅을 전제한다고 설명합니다. [README](https://github.com/fronalabs/frona)에 따르면 데이터는 내 서버에 있고, LLM 제공자는 직접 선택하며, 트래픽은 내 인스턴스에서 해당 제공자로 직접 전달됩니다.",
        items: [
          "개발자는 비밀 정보가 에이전트 메모리에 저장되거나 LLM 제공자에게 전송되지 않으며 자격 증명은 사용자가 실시간으로 승인한다고 밝힙니다",
          "메시지와 도구 결과는 여전히 설정한 모델 제공자에게 그 제공자의 약관에 따라 전달됩니다. 로컬 Ollama 엔드포인트를 쓰면 내 네트워크 안에 머물지만, 클라우드 API를 쓰면 그렇지 않습니다",
          "[샌드박스 문서](https://docs.frona.ai/platform/security/sandbox.html)에 따르면 명령은 파일, 네트워크, 리소스를 제한하는 샌드박스에서 실행되며, 샌드박스 검증에 실패하면 샌드박스를 끄지 않은 한 서버가 시작되지 않습니다. 문서는 프롬프트 인젝션이 현실적인 위협이라고 경고합니다",
          "같은 문서는 에이전트의 네트워크 접근이 기본적으로 전체 허용이라고 밝히며, README는 어떤 플랫폼도 LLM을 완벽하게 안전하게 만들 수 없다고 말합니다. PromptQuorum은 보안 관련 설명을 독립적으로 검증하지 못했습니다",
          "README는 WhatsApp Personal과 Signal 채널이 연결된 기기 방식의 통합을 사용한다고 언급하며, 활성화하기 전에 각 제공자의 안내를 읽도록 권합니다",
          "Frona는 입력한 내용, 에이전트가 읽는 파일, 연결된 채팅 앱의 메시지를 처리하므로, 다른 사람의 메시지나 개인 정보를 거치게 하기 전에 동의 여부와 적용되는 데이터 보호 규정을 확인하십시오. 이는 법률 자문이 아닙니다"
        ],
        note: "PromptQuorum은 2026년 12월 24일 기준 frona.ai와 문서에서 개인정보 처리방침, 이용약관, 회사 정보를 찾지 못했으므로 회사 주소, 준거법, 국가가 명시되어 있지 않습니다. 라이선스는 Frona Labs를 라이선서로 명시합니다."
      },
      pricingLicense: {
        id: "frona-pricing-license",
        title: "Frona 라이선스와 가격",
        content: "개발자의 라이선스에 따르면 제3자를 위한 Agent Platform Service로 쓰는 경우를 제외하고 Frona를 사용, 수정, 셀프호스팅할 수 있습니다. PromptQuorum은 [docs.frona.ai](https://docs.frona.ai)와 저장소에서 가격표, 요금제, 유료 등급을 찾지 못했습니다.",
        items: [
          "라이선스: Business Source License 1.1(BSL 1.1), 라이선서는 Frona Labs([LICENSE](https://github.com/fronalabs/frona/blob/main/LICENSE) 파일 기준). SPDX가 인식하는 라이선스가 아니므로 GitHub API에는 \"Other\"로 표시됩니다",
          "Additional Use Grant는 \"라이선스 대상 저작물을 Agent Platform Service로 사용하지 않는 한\" 사용을 허용하며, 이는 제3자가 AI 에이전트를 만들고 관리하고 제어할 수 있게 하는 제품 또는 서비스를 뜻합니다. 자사 직원과 계약자는 이 제한에서 제외됩니다",
          "라이선스 파일은 BSL이 오픈소스 라이선스가 아니라고 밝히며, Change Date는 2029년 2월 28일로 이후 저작물은 Apache-2.0으로 제공됩니다",
          "따라서 PromptQuorum은 라이선스를 이름으로 표기하고 Frona를 오픈소스라고 부르지 않습니다. README 배지는 BSL 1.1로 표시되어 파일과 일치합니다",
          "에이전트를 실행하는 데는 Frona와 별개로 선택한 모델 제공자, 검색 서비스, Twilio 계정, 서버의 비용이 계속 듭니다"
        ],
        note: "개발자가 나중에 요금제나 상업용 라이선스를 도입한다면 개발자 자체 페이지에 게시될 것이며, 위 날짜 기준으로는 찾지 못했습니다."
      },
      whoShouldUse: {
        id: "who-should-use-frona",
        title: "Frona는 누구에게 적합합니까?",
        content: "Docker 서비스를 운영할 수 있고, 데스크톱 설치 프로그램이나 단일 로컬 채팅 모델이 아니라 샌드박스와 자격 증명 금고를 갖춘 여러 에이전트용 셀프호스팅 플랫폼을 원하는 경우에 가장 잘 맞습니다.",
        subsections: [
          {
            title: "Frona를 쓰면 좋은 경우",
            list: [
              "자신의 서버나 홈 랩을 운영하며, 직접 관리하는 로그인이나 싱글 사인온 뒤에 두는 비공개 다중 사용자 에이전트 플랫폼을 원하는 경우",
              "웹을 탐색하고 코드를 실행하며 Telegram, Slack, Discord, Signal로 답하는 에이전트를 정책으로 동작을 확인하며 쓰고 싶은 경우",
              "일부 에이전트에는 로컬 Ollama 모델을, 다른 에이전트에는 클라우드 제공자를 대체 모델과 함께 연결하고 싶은 경우",
              "에이전트 프롬프트에 키를 넣는 것보다 승인 요청이 있는 자격 증명 금고를 선호하는 경우",
              "소스 공개형 조건을 받아들이며 Frona를 제3자에게 호스팅 에이전트 서비스로 제공할 계획이 없는 경우"
            ]
          },
          {
            title: "기다리거나 다른 곳을 찾아보아야 하는 경우",
            list: [
              "클릭 한 번으로 설치하는 데스크톱 프로그램을 원하는 경우: Frona는 Docker Compose 배포이며 릴리스에 설치 프로그램이 없습니다",
              "모든 프롬프트가 기본적으로 내 하드웨어에 머물러야 하는 경우: 나열된 제공자 대부분은 클라우드 서비스이며 추론이 로컬로 유지되는 것은 Ollama 경로뿐이고, 에이전트의 네트워크 접근도 기본적으로 전체 허용입니다",
              "제품 뒤에 있는 회사 이름, 주소, 관할이 필요한 경우: PromptQuorum이 읽은 페이지에는 명시되어 있지 않습니다",
              "OSI가 인정한 오픈소스 라이선스가 필요한 경우: 라이선스 파일에 따르면 BSL 1.1은 2029년에 Apache-2.0으로 전환되기 전까지 해당하지 않습니다",
              "개발자의 Windows 지원이 필요한 경우: 문서는 Linux를 권장하고 macOS는 개발용으로만 언급합니다"
            ]
          }
        ]
      },
      competitors: {
        id: "frona-competitors",
        title: "Frona와 다른 에이전트 플랫폼 비교",
        content: "Frona는 여러 셀프호스팅 에이전트 플랫폼 중 하나입니다. 개발자는 자체 [OpenClaw 및 Hermes Agent와의 비교](https://docs.frona.ai/platform/comparison.html)를 공개하고 있으며, 아래 항목은 대신 PromptQuorum 디렉터리에서 가져왔습니다. 전체 목록은 [Local AI Directory](/ko/directory)를 참고하십시오.",
        items: [
          "**[OpenClaw](https://openclaw.ai)**: MIT 라이선스의 개인 에이전트 프로젝트로 릴리스 페이지에 macOS와 Linux 설치 프로그램이 있으며, Frona는 컨테이너로 배포되고 BSL 1.1을 사용합니다. [OpenClaw 리뷰](/ko/power-local-llm/openclaw-review)를 참고하십시오.",
          "**[Hermes Agent](https://hermesagent.com)**: MIT 라이선스의 개인 에이전트로, PromptQuorum 디렉터리는 Ollama, LM Studio, vLLM, llama.cpp와 함께 동작한다고 기재합니다. Frona의 README는 주체별 샌드박스와 정책 엔진을 강조하며 라이선스는 MIT가 아니라 BSL 1.1입니다. [Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review)를 참고하십시오.",
          "**[Agent Zero](https://github.com/agent0ai/agent-zero)**: MIT 라이선스의 Docker 기반 자율 에이전트로 코딩 기능이 있습니다. Frona의 README는 다중 사용자 계정, 자격 증명 금고, 채팅 채널을 언급하며 라이선스는 MIT가 아니라 BSL 1.1입니다. [Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review)를 참고하십시오."
        ],
        note: "이것이 전체 목록은 아닙니다. [Local AI Directory](/ko/directory)에는 Frona 자체의 디렉터리 항목을 포함한, 정기적으로 갱신되는 전체 목록이 있습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Frona는 AI 모델을 로컬에서 실행합니까?",
            a: "Frona 자체는 모델을 포함하지 않습니다. 문서에 따르면 제공자를 연결하며, Ollama(셀프호스팅, API 키 불필요)는 내 기기에서 모델을 실행할 수 있고 Anthropic, OpenAI, Google Gemini, OpenRouter 등 나머지 제공자는 클라우드 서비스입니다. 따라서 에이전트가 로컬인지는 연결한 제공자에 달려 있습니다."
          },
          {
            q: "Frona는 무료입니까?",
            a: "PromptQuorum은 개발자의 문서와 저장소에서 가격, 요금제, 유료 등급을 찾지 못했으며, 라이선스는 제3자에게 제공하는 Agent Platform Service로 쓰는 경우를 제외하고 사용을 허용합니다. 실행에는 여전히 서버와 연결하는 모델 제공자나 검색 서비스의 비용이 듭니다."
          },
          {
            q: "Frona는 오픈소스입니까?",
            a: "소스는 GitHub에 공개되어 있지만 라이선스는 Business Source License 1.1이며, 라이선스 파일은 이것이 오픈소스 라이선스가 아니라고 밝힙니다. Agent Platform Service로의 사용을 금지하고 2029년 2월 28일에 Apache-2.0으로 전환됩니다."
          },
          {
            q: "Frona의 호스팅 버전이 있습니까?",
            a: "아니요. 개발자의 배포 문서는 Frona가 자신의 인프라에서 실행되도록 설계되었으며 호스팅 버전은 없다고 밝힙니다."
          },
          {
            q: "Frona를 실행하려면 무엇이 필요합니까?",
            a: "개발자의 요구 사항 페이지에 따르면 Docker 24 이상과 Compose v2 또는 Podman이 필요하고, 플랫폼에는 CPU 2코어, RAM 4 GB, 디스크 20 GB 이상과 최소 하나의 모델 연결이 필요하며 운영 환경에는 Linux가 권장됩니다. Ollama로 로컬 모델을 쓰려면 별도의 자원이 더 필요합니다."
          },
          {
            q: "Frona는 누가 만듭니까?",
            a: "LICENSE 파일은 Frona Labs를 라이선서로 명시하고 GitHub 조직 이름은 \"Frona AI\"입니다. PromptQuorum은 국가를 밝히는 개인정보 처리방침, 이용약관, 회사 정보, 회사 주소를 찾지 못했습니다."
          },
          {
            q: "Frona는 MCP 서버와 함께 동작합니까?",
            a: "예, README에 따르면 MCP 서버를 공개 레지스트리에서 설치할 수 있고 각각 자체 정책이 적용되는 자체 샌드박스에서 실행되며, 브리지 모드는 토큰 절약을 위해 모델에 단일 명령만 노출합니다."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        links: [
          {
            url: "https://frona.ai",
            title: "Frona",
            description: "공식 웹사이트이며, 제품 설명과 최신 릴리스가 있는 문서 홈으로 리디렉션됩니다."
          },
          {
            url: "https://docs.frona.ai/platform/quickstart.html",
            title: "Frona 빠른 시작",
            description: "Docker Compose 설정, 포트, 첫 실행 마법사, 2026년 12월 24일에 확인."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/requirements.html",
            title: "Frona 요구 사항",
            description: "하드웨어, 컨테이너 런타임, 네트워크, Ollama를 포함한 지원 제공자 목록."
          },
          {
            url: "https://docs.frona.ai/platform/deployment/overview.html",
            title: "Frona 배포 개요",
            description: "Frona가 자신의 인프라에서 실행되며 호스팅 버전이 없다고 밝힘."
          },
          {
            url: "https://docs.frona.ai/platform/security/sandbox.html",
            title: "Frona 샌드박스",
            description: "파일, 네트워크, 리소스 격리와 기본값, 프롬프트 인젝션 경고."
          },
          {
            url: "https://github.com/fronalabs/frona",
            title: "GitHub의 Frona",
            description: "공식 저장소: 보안, 기능, 빠른 시작, 제공자가 담긴 README, 별 수, 릴리스 이력."
          },
          {
            url: "https://github.com/fronalabs/frona/blob/main/LICENSE",
            title: "Frona 라이선스",
            description: "Agent Platform Service 제한과 Apache-2.0 전환일이 담긴 Business Source License 1.1."
          },
          {
            url: "https://github.com/fronalabs/frona/releases",
            title: "Frona GitHub 릴리스",
            description: "릴리스 v2026.12.0과 이전 월별 릴리스를 확인, 2026년 12월 24일에 확인."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Local AI Directory](/ko/directory): 이 글이 속한 로컬 AI 도구 전체 목록(Frona의 디렉터리 항목 포함).",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review): 데스크톱 설치 프로그램과 모델 및 에이전트 하네스용 플러그인 구조를 갖춘 개인 에이전트 프로젝트.",
          "[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review): Ollama, LM Studio, vLLM, llama.cpp와 함께 동작하는 MIT 라이선스 개인 에이전트.",
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review): 코딩 기능이 있는 Docker 기반 자율 에이전트."
        ]
      }
    }
  }
}
