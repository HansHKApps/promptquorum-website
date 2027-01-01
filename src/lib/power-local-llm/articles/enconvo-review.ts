// Enconvo Review: a desktop AI assistant for Mac, Windows and Linux that, according to its maker, can use models served by Ollama, LM Studio or MLX on your own computer next to cloud models and your own API keys (hybrid)
// Slug: enconvo-review
// Companion to: raycast-review, everywhere-review, boltai-review, ollama-review
// Sources: the maker's own pages, all read 2026-12-24: enconvo.com (home incl. pricing section and FAQ, /download, /android, /changelog and /changelog/v-2-5-23, /privacy, /terms, sitemap).
// NOT hands-on tested: PromptQuorum did not install or run the app, did not sign up and did not download any installer.
// Official website: enconvo.com (also in ja, ko, de and other languages per the maker's sitemap). Stale-project warning is OFF (release 2.5.23 dated 2026-12-18).
// Prices: USD as printed on the maker's pricing section, read 2026-12-24; every maker statement is attributed in all 9 locales.
// Scope: the AI assistant and which parts can use models on the user's own computer; the phone companion apps (iPhone TestFlight beta, Android on Google Play) are mentioned only as companions that pair with the computer.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/enconvo-review-hero-en.webp",
    title: "Enconvo Review: A Free Assistant Inside Your Apps",
    seoTitle: "Enconvo Review: A Free Assistant Inside Your Apps",
    intro: "Enconvo is a desktop AI assistant for Mac, Windows and Linux that, according to its maker, can run on models served by Ollama, LM Studio or MLX on your own computer, next to cloud models and your own API keys. This review covers what the maker says runs on the computer and what uses the cloud, based on its own pages.",
    metaDescription: "Enconvo review: an assistant inside your Mac, Windows and Linux apps with Ollama, LM Studio or MLX models. Free plan; setup, prices and privacy.",
    twitterDescription: "Enconvo review: an assistant inside your Mac, Windows and Linux apps with Ollama, LM Studio or MLX models. Free plan; setup, prices and privacy.",
    audience: "Mac, Windows and Linux users who want to know, before installing, which parts of Enconvo the maker says can use models from Ollama, LM Studio or MLX on their own computer, what still goes to the cloud and what the plans cost.",
    readTime: "9 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Enconvo review",
    targetKeywords: [
      "enconvo review",
      "enconvo ollama",
      "enconvo lm studio",
      "enconvo mlx",
      "enconvo price",
      "enconvo privacy"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Enconvo is an AI assistant that works inside your other apps on Mac, Windows and Linux, and its Free plan covers your own API keys or models on your computer.** According to the maker, it can use Ollama, LM Studio or MLX (Apple Silicon Macs); cloud models, web search and remote MCP servers need the internet. The core app is closed source (version 2.5.23, 18 December 2026).",
    quickAnswerTop: {
      en: {
        question: "Can Enconvo use AI models that run on my own computer?",
        answer: "Enconvo works inside your other apps, and per the maker its Free plan covers models on your computer. According to the maker, yes: its FAQ says Enconvo works offline when you choose models run through Ollama, LM Studio or MLX (Apple Silicon Macs) and on-device speech recognition. Cloud models, web search and remote MCP servers still need an internet connection.",
        bullets: [
          "The maker lists Ollama, LM Studio and MLX as the ways to run language models on your computer and says this keeps inference on that computer.",
          "The maker's 2.5.23 release notes say such models can also serve other apps through an OpenAI- and Anthropic-compatible API, and other computers and phones with an API key.",
          "The maker says built-in cloud models draw from Enconvo Cloud points, and requests with your own API key go directly from your device to that provider.",
          "What a provider does with data you send to a cloud model is for you to check; this is not legal advice."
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
        label: "Get Enconvo",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Enconvo Does",
        anchor: "what-is-enconvo"
      },
      {
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Enconvo",
        anchor: "setup"
      },
      {
        label: "Which Parts Use Models on Your Computer",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Where Your Data Goes",
        anchor: "privacy"
      },
      {
        label: "Plans and Prices",
        anchor: "pricing"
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
        label: "Limits",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Enconvo is a desktop AI assistant for Mac, Windows and Linux that, according to its maker, can use models served by Ollama, LM Studio or MLX on your own computer as well as cloud models and your own API keys."
          },
          {
            type: "plain-terms",
            text: "The maker says Enconvo works offline when you choose models on your computer and on-device speech recognition, while cloud models, web search and remote MCP servers need the internet."
          }
        ],
        items: [
          "Hybrid: models run on your computer or at cloud providers, according to the maker; its FAQ names Ollama, LM Studio and MLX (Apple Silicon Macs) for models on your computer.",
          "Maintenance: version 2.5.23, released 18 December 2026 per the maker's release notes.",
          "Licence: the maker says the core desktop app is closed source and its extensions are open source on GitHub.",
          "Cost: the maker's pricing section lists a Free plan at $0 with your own API keys or models on your computer, one-time licences from $59, and Cloud plans from $4 a month billed yearly.",
          "Cloud parts: the maker says Enconvo Cloud models, web search, remote MCP servers and Sync use online services."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not installed, tested or audited Enconvo. Statements about privacy, retention and what stays on your computer are the maker's own. Chats, files and screen content you send to a cloud model reach that provider; what it does with them is yours to check (not legal advice)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Enconvo",
        content: [
          "**Enconvo is a download from the maker's website for Mac, Windows and Linux; the maker says the core desktop app is closed source.** Phone companion apps exist for iPhone (TestFlight beta) and Android (Google Play and APK)."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[enconvo.com](https://www.enconvo.com)"
          },
          {
            Item: "Downloads (Mac, Windows, Linux)",
            Link: "[enconvo.com/download](https://www.enconvo.com/download)"
          },
          {
            Item: "Release notes",
            Link: "[enconvo.com/changelog](https://www.enconvo.com/changelog)"
          },
          {
            Item: "Android companion app",
            Link: "[enconvo.com/android](https://www.enconvo.com/android)"
          },
          {
            Item: "Plans and prices",
            Link: "[enconvo.com pricing section](https://www.enconvo.com)"
          },
          {
            Item: "Privacy policy",
            Link: "[enconvo.com/privacy](https://www.enconvo.com/privacy)"
          },
          {
            Item: "Terms of service",
            Link: "[enconvo.com/terms](https://www.enconvo.com/terms)"
          }
        ],
        note: "23, dated 18 December 2026 in the maker's release notes, the latest entry at the time of checking. The download page labels the Windows and Linux builds \"Newest Beta\"."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Enconvo"
        ],
        rows: [
          {
            Attribute: "Version",
            Enconvo: "2.5.23"
          },
          {
            Attribute: "Last updated",
            Enconvo: "Release notes entry of 18 December 2026"
          },
          {
            Attribute: "Licence",
            Enconvo: "Closed source (core app, per maker)"
          },
          {
            Attribute: "Platforms",
            Enconvo: "Mac, Windows, Linux (maker's pages)"
          },
          {
            Attribute: "Processing",
            Enconvo: "Hybrid, per the maker (see Where Your Data Goes)"
          },
          {
            Attribute: "Models on your computer",
            Enconvo: "Ollama, LM Studio, MLX (maker's FAQ)"
          },
          {
            Attribute: "Price",
            Enconvo: "Free plan; licences from $59 (maker's page)"
          },
          {
            Attribute: "Maker",
            Enconvo: "The Great Lionheart Pte. Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-enconvo",
        title: "What Enconvo Does",
        content: [
          "**According to its maker, Enconvo is a native AI assistant and agent that works inside other apps through surfaces such as App Sidebar, SmartBar, PopBar and Dynamic Island, reading selected text or the active window to write, dictate, summarize meetings, search a knowledge base and automate tasks.** The maker also lists Computer Use and Browser Use agents, plugins and MCP servers over HTTP, SSE or stdio.",
          "The maker says Enconvo connects to 20+ providers, to your existing ChatGPT, Claude or Grok subscriptions, to your own API keys and to models on your computer. This review covers which of these the maker says run on your computer and what uses the cloud."
        ]
      },
      requirements: {
        id: "requirements",
        title: "What You Need",
        content: [
          "**The maker says Enconvo needs a free account and lists macOS 14 or later, 64-bit Windows 10 (version 2004 or later) or Windows 11, or a 64-bit Linux such as Ubuntu 22.04, Debian 12 or RHEL 9.** It names no memory, disk or graphics minimum for running models on your computer."
        ],
        columns: [
          "Item",
          "Per the maker"
        ],
        rows: [
          {
            Item: "Mac",
            "Per the maker": "macOS 14 or later, Apple Silicon and Intel"
          },
          {
            Item: "Windows",
            "Per the maker": "64-bit Windows 10 (2004+) and 11"
          },
          {
            Item: "Linux",
            "Per the maker": "64-bit Ubuntu 22.04, Debian 12, RHEL 9 or newer"
          },
          {
            Item: "MLX models",
            "Per the maker": "Apple Silicon Macs"
          },
          {
            Item: "Ollama / LM Studio",
            "Per the maker": "Their own apps; no minimums stated"
          },
          {
            Item: "Hardware for models",
            "Per the maker": "No minimum stated"
          }
        ],
        note: "The maker's FAQ names Ollama, LM Studio and MLX but does not say whether Enconvo installs them for you or how they must be set up; check the maker's documentation before relying on it."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Enconvo",
        numberedItems: [
          "Check the requirements below and download the installer for your system from [enconvo.com/download](https://www.enconvo.com/download).",
          "On a Mac, drag Enconvo into Applications; on Windows and Linux, run the installer or package.",
          "Sign in with a free account.",
          "For models on your computer, install Ollama or LM Studio, or use MLX on an Apple Silicon Mac, and choose such a model in Enconvo.",
          "Add your own API key only for providers you want to send data to."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Which Parts Use Models on Your Computer",
        content: [
          "**According to the maker's FAQ, Enconvo works offline when you choose models run through Ollama, LM Studio or MLX (Apple Silicon Macs) and on-device speech recognition, keeping inference on your computer.** The same answer says cloud models, web search and remote MCP servers still need an internet connection."
        ],
        columns: [
          "Part",
          "Per the maker"
        ],
        rows: [
          {
            Part: "Chat with language models",
            "Per the maker": "Ollama, LM Studio or MLX models; cloud optional"
          },
          {
            Part: "Speech recognition",
            "Per the maker": "On-device models offered; cloud dictation too"
          },
          {
            Part: "Knowledge base",
            "Per the maker": "Stored on your computer unless Sync is on"
          },
          {
            Part: "Enconvo Cloud models",
            "Per the maker": "Online; use Cloud points"
          },
          {
            Part: "Web search, remote MCP servers",
            "Per the maker": "Need internet"
          },
          {
            Part: "Sync",
            "Per the maker": "Paid plans only; online"
          }
        ],
        items: [
          "**Providers.** The maker's pricing section lists \"Ollama, LM Studio and MLX, fully offline\" as local models included on the Free plan.",
          "**Other apps.** The 2.5.23 release notes say a Local LLM page can show how to use your models from other apps through an OpenAI- and Anthropic-compatible API, and an option lets other computers and phones use them over your network, Tailscale or a Cloudflare tunnel with an API key.",
          "**Dictation.** The pricing section says on-device dictation models are free and never counted against points, while the Cloud Fast dictation allowance applies to cloud dictation.",
          "**MCP.** The maker says MCP servers can connect over HTTP, SSE or stdio; it does not say where stdio servers run, and remote servers need the internet."
        ],
        note: "The maker does not say which models perform well in Enconvo. Whether Ollama itself is local AI is a separate question covered in the [Ollama review](/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Work in the app you are in.** Select text or use the active window and ask Enconvo to write or rewrite.",
          "**Dictate.** On-device dictation models are free, per the maker.",
          "**Meetings.** Summarize meetings, within the limits of your plan.",
          "**Share your models.** Per the 2.5.23 release notes, serve them to other apps through an OpenAI- and Anthropic-compatible API."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Where Your Data Goes",
        content: [
          "**According to the maker's privacy policy, conversation history, chat sessions, plugin settings, the knowledge base and the API keys you enter are stored on your device and not uploaded to its servers; what leaves the device depends on the model and feature you use."
        ],
        items: [
          "With your own API key, the maker says Enconvo sends the request directly from your device to that provider.",
          "For built-in Enconvo Cloud models, the maker says it does not store prompts or responses in its databases, keeps short-lived operational logs that can include parts of a request, and deletes them after at most 7 days.",
          "The maker says it does not sell your data, show ads or use your content to train AI models.",
          "The maker says chats in the iPhone and Android apps themselves sync through its servers, encrypted at rest but not end-to-end encrypted, while the connection between phone and computer is end-to-end encrypted.",
          "The maker says its website uses Google Analytics and that the phone apps use PostHog only if you turn on usage sharing, which is off by default for new installations."
        ],
        callouts: [
          {
            type: "note",
            text: "Your responsibility: Enconvo agents can read selected text, the active window and files you allow and pass them to the model you choose. If that is a cloud model, the content reaches that provider. Check how each provider handles your data, and think about other people's data in what you send. If you use meeting summaries or captions, check whether the other participants must consent to being recorded where you live. This is not legal advice."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Plans and Prices",
        content: [
          "**According to the maker's pricing section, Free costs $0 \"forever\" and includes unlimited AI with your own API keys or models on your computer, within monthly limits for meetings, captions and Live Talk.** Prices were read on 24 December 2026 and are shown in US dollars; the page names no currency code or tax detail."
        ],
        columns: [
          "Plan",
          "Price (USD)",
          "Includes"
        ],
        rows: [
          {
            Plan: "Free",
            "Price (USD)": "$0",
            Includes: "1 device, 5,000 one-time Cloud points"
          },
          {
            Plan: "Standard licence",
            "Price (USD)": "$59 one-time",
            Includes: "2 devices, 1 year of updates"
          },
          {
            Plan: "Premium licence",
            "Price (USD)": "$119 one-time",
            Includes: "3 devices, lifetime updates"
          },
          {
            Plan: "Teams licence",
            "Price (USD)": "$159 one-time, 5 seats",
            Includes: "+$25 a seat"
          },
          {
            Plan: "Cloud Starter",
            "Price (USD)": "$4/month, billed $48/year",
            Includes: "Monthly Cloud points"
          },
          {
            Plan: "Cloud Plus / Pro",
            "Price (USD)": "$8 / $40 per month, billed yearly",
            Includes: "More Cloud points, Sync"
          },
          {
            Plan: "Cloud Max",
            "Price (USD)": "$100/month",
            Includes: "Most Cloud points"
          }
        ],
        note: "The maker says licences include a 30-day money-back guarantee and that licences and Cloud plans can be combined; Cloud plans renew automatically and exclude tax. It also names a student discount and offers for larger teams, which are not covered here. Confirm the current prices on the maker's page before buying."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting everything offline.** Cloud models, web search, remote MCP servers and Sync need the internet.",
          "**Assuming the choice of model does not matter for privacy.** With a cloud model, the text, window content or files you pass go to that provider.",
          "**Expecting a stated hardware minimum.** The maker names none for running models, so size models to your memory.",
          "**Treating Windows and Linux builds as final.** The download page labels them “Newest Beta”."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**People on Mac, Windows or Linux who want one assistant across their apps** and want the option, per the maker, to point it at Ollama, LM Studio or MLX models on their own computer.",
          "**People who mix cloud and own-key models** and want a single chat surface, with the data flow depending on the model chosen.",
          "**People who connect MCP servers or plugins to an AI chat**, according to the maker's feature pages."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits",
        items: [
          "**Setup of model runners.** The FAQ names Ollama, LM Studio and MLX, but the steps and any hardware minimums were not verified.",
          "**Windows and Linux builds.** The download page labels them \"Newest Beta\".",
          "**Code.** The core app is closed source, so its code cannot be inspected."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Enconvo vs. Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "Enconvo",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free plan; licences from $59 / closed",
            "Key difference": "Agent with Ollama, LM Studio, MLX and cloud models"
          },
          {
            App: "[Raycast](/power-local-llm/raycast-review)",
            Platforms: "Mac, Windows, iPhone",
            "Price / license": "Freemium / closed",
            "Key difference": "Launcher; Ollama models on its Pro plan"
          },
          {
            App: "[Everywhere](/power-local-llm/everywhere-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Open-source assistant that reads your active window on demand"
          },
          {
            App: "[BoltAI](/power-local-llm/boltai-review)",
            Platforms: "macOS",
            "Price / license": "Freemium / closed",
            "Key difference": "Native Mac AI client with Ollama support"
          }
        ],
        note: "These are neighbours rather than drop-in replacements. Confirm each app's current price, license and platforms on its own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Enconvo run AI models on my computer?",
            a: "According to the maker, it can: its FAQ says Enconvo works offline when you choose models run through Ollama, LM Studio or MLX (Apple Silicon Macs) and on-device speech recognition. Cloud models, web search and remote MCP servers need the internet."
          },
          {
            q: "Do my chats leave my computer?",
            a: "The maker says chat history, knowledge bases, settings and API keys are stored on your device unless you enable Sync or call an online service, and that own-key requests go directly to your chosen provider. Enconvo Cloud models and phone-app chats use its servers, per the maker."
          },
          {
            q: "Is Enconvo free?",
            a: "The maker's pricing section lists a Free plan at $0 \"forever\" with unlimited AI on your own API keys or models on your computer, within limits for meetings, captions, Live Talk and knowledge bases. Licences start at $59 and Cloud plans at $4 a month billed yearly."
          },
          {
            q: "Do models on my computer use up Cloud points?",
            a: "The maker says own-key and local AI stay unlimited when a licence and a Cloud plan are combined, and that on-device dictation models are never counted against points. Enconvo Cloud models use points."
          },
          {
            q: "Can other apps use the models Enconvo runs?",
            a: "23 release notes say yes: your models can serve other apps through an OpenAI- and Anthropic-compatible API, and other computers and phones with an API key."
          },
          {
            q: "Does Enconvo support MCP?",
            a: "The maker says yes: MCP servers can connect over HTTP, SSE or stdio, and agents can use plugins and skills. Remote servers need the internet."
          },
          {
            q: "Is Enconvo local AI?",
            a: "Enconvo is not an AI model. According to the maker, it can use models on your computer through Ollama, LM Studio or MLX, while Enconvo Cloud models and some features use online services. That is why PromptQuorum labels it hybrid."
          },
          {
            q: "Is Enconvo open source?",
            a: "The maker says the core desktop app is closed source and all Enconvo extensions are open source on GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Enconvo suits Mac, Windows and Linux users who want one desktop assistant across their apps and the option, according to the maker, to use models from Ollama, LM Studio or MLX on their own computer, with chats kept on the device unless they use Sync or an online service.",
          "The reservations: the core app is closed source, Windows and Linux builds are labelled beta, cloud models, web search and Sync need the internet, setup and hardware needs for models are not documented on the pages read."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Enconvo home page](https://www.enconvo.com) — feature list, pricing section and FAQ, including the answer on offline use.",
          "[Download page](https://www.enconvo.com/download) — platforms, requirements and build labels.",
          "[Release notes 2.5.23](https://www.enconvo.com/changelog/v-2-5-23) — version 2.5.23 of 18 December 2026 and the Local LLM API entry.",
          "[Android page](https://www.enconvo.com/android) — companion app and pairing.",
          "[Privacy policy](https://www.enconvo.com/privacy) and [terms](https://www.enconvo.com/terms) — operator, data handling, refund."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime the maker names for models on your computer.",
          "[Raycast Review](/power-local-llm/raycast-review) — a launcher with AI chat and Ollama support.",
          "[Everywhere Review](/power-local-llm/everywhere-review) — an open-source desktop assistant with Ollama support.",
          "[Local AI Agents with MCP](/power-local-llm/local-ai-agents-with-mcp)",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Enconvo Review: A Free Assistant Inside Your Apps",
      description: "Enconvo review: an assistant inside your Mac, Windows and Linux apps with Ollama, LM Studio or MLX models. Free plan; setup, prices and privacy.",
      url: "https://www.promptquorum.com/power-local-llm/enconvo-review",
      inLanguage: "en",
      datePublished: "2026-12-24",
      dateModified: "2026-12-24",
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
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Desktop users evaluating an AI assistant with Ollama, LM Studio and MLX model support"
      },
      about: [
        {
          "@type": "Thing",
          name: "Enconvo"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        },
        {
          "@type": "Thing",
          name: "LM Studio"
        },
        {
          "@type": "Thing",
          name: "Personal AI assistants"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/enconvo-review"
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
          name: "Enconvo Review",
          item: "https://www.promptquorum.com/power-local-llm/enconvo-review"
        }
      ]
    },
    nugget: {
      angle: "assistant that works inside your apps, free with own keys or local models",
      fact: "Per the maker, Enconvo is a native assistant that works inside other apps on Mac, Windows and Linux, and its Free plan covers your own API keys or models on your computer.",
      sourceUrl: "https://www.enconvo.com",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/enconvo-review-hero-de.webp",
    title: "Enconvo Rezension: Gratis-Assistent in Ihren Apps",
    seoTitle: "Enconvo Rezension: Gratis-Assistent in Ihren Apps",
    intro: "Enconvo ist ein KI-Assistent für Mac, Windows und Linux, der laut Hersteller Modelle nutzen kann, die über Ollama, LM Studio oder MLX auf Ihrem eigenen Rechner laufen, neben Cloud-Modellen und Ihren eigenen API-Schlüsseln. Diese Rezension zeigt anhand der Hersteller-Seiten, was laut Hersteller auf dem Rechner läuft und was die Cloud nutzt.",
    metaDescription: "Enconvo Rezension: Assistent in Ihren Apps auf Mac, Windows und Linux mit Ollama-, LM-Studio- oder MLX-Modellen. Free-Tarif, Einrichtung und Preise.",
    twitterDescription: "Enconvo Rezension: Assistent in Ihren Apps auf Mac, Windows und Linux mit Ollama-, LM-Studio- oder MLX-Modellen. Free-Tarif, Einrichtung und Preise.",
    audience: "Nutzerinnen und Nutzer von Mac, Windows und Linux, die vor der Installation wissen möchten, welche Teile von Enconvo laut Hersteller Modelle aus Ollama, LM Studio oder MLX auf dem eigenen Rechner nutzen können, was weiter in die Cloud geht und was die Tarife kosten.",
    readTime: "9 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Enconvo Rezension",
    targetKeywords: [
      "enconvo rezension",
      "enconvo ollama",
      "enconvo lm studio",
      "enconvo mlx",
      "enconvo preis",
      "enconvo datenschutz"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Enconvo ist ein KI-Assistent, der in Ihren anderen Apps auf Mac, Windows und Linux arbeitet, und der Free-Tarif deckt eigene API-Schlüssel oder Modelle auf Ihrem Rechner ab.** Laut Hersteller kann er Ollama, LM Studio oder MLX (Macs mit Apple Silicon) nutzen; Cloud-Modelle, Websuche und entfernte MCP-Server brauchen Internet. Die Kern-App ist geschlossen (Version 2.5.23, 18. Dezember 2026).",
    quickAnswerTop: {
      de: {
        question: "Kann Enconvo KI-Modelle nutzen, die auf meinem eigenen Rechner laufen?",
        answer: "Enconvo arbeitet in Ihren anderen Apps, und laut Hersteller deckt der Free-Tarif Modelle auf Ihrem Rechner ab. Laut Hersteller ja: Die FAQ sagt, Enconvo funktioniere offline, wenn Sie Modelle über Ollama, LM Studio oder MLX (Macs mit Apple Silicon) und die Spracherkennung auf dem Gerät wählen. Cloud-Modelle, Websuche und entfernte MCP-Server brauchen weiterhin Internet.",
        bullets: [
          "Der Hersteller nennt Ollama, LM Studio und MLX als Wege, Sprachmodelle auf Ihrem Rechner laufen zu lassen, und sagt, die Berechnung bleibe dann auf diesem Rechner.",
          "Laut den Release Notes zu 2.5.23 können solche Modelle auch andere Apps über eine OpenAI- und Anthropic-kompatible API bedienen, andere Rechner und Handys mit einem API-Schlüssel.",
          "Der Hersteller sagt, eingebaute Cloud-Modelle verbrauchen Enconvo-Cloud-Punkte, und Anfragen mit Ihrem eigenen API-Schlüssel gehen direkt von Ihrem Gerät zum Anbieter.",
          "Was ein Anbieter mit Daten macht, die Sie an ein Cloud-Modell senden, müssen Sie selbst prüfen; das ist keine Rechtsberatung."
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
        label: "Enconvo beziehen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Enconvo macht",
        anchor: "what-is-enconvo"
      },
      {
        label: "Das brauchen Sie",
        anchor: "requirements"
      },
      {
        label: "Enconvo einrichten",
        anchor: "setup"
      },
      {
        label: "Welche Teile Modelle auf Ihrem Rechner nutzen",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Wohin Ihre Daten gehen",
        anchor: "privacy"
      },
      {
        label: "Tarife und Preise",
        anchor: "pricing"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Enconvo ist ein KI-Assistent für Mac, Windows und Linux, der laut Hersteller Modelle aus Ollama, LM Studio oder MLX auf Ihrem eigenen Rechner nutzen kann, ebenso Cloud-Modelle und Ihre eigenen API-Schlüssel."
          },
          {
            type: "plain-terms",
            text: "Der Hersteller sagt, Enconvo arbeite offline, wenn Sie Modelle auf Ihrem Rechner und die Spracherkennung auf dem Gerät wählen, während Cloud-Modelle, Websuche und entfernte MCP-Server Internet brauchen."
          }
        ],
        items: [
          "Hybrid: Modelle laufen laut Hersteller auf Ihrem Rechner oder bei Cloud-Anbietern; die FAQ nennt Ollama, LM Studio und MLX (Macs mit Apple Silicon) für Modelle auf Ihrem Rechner.",
          "Pflege: Version 2.5.23, laut Release Notes des Herstellers am 18. Dezember 2026 erschienen.",
          "Lizenz: Laut Hersteller ist die Desktop-App im Kern geschlossen, die Erweiterungen sind auf GitHub quelloffen.",
          "Kosten: Die Preisübersicht des Herstellers nennt einen Free-Tarif für 0 $ mit eigenen API-Schlüsseln oder Modellen auf Ihrem Rechner, Einmal-Lizenzen ab 59 $ und Cloud-Tarife ab 4 $ im Monat bei jährlicher Zahlung.",
          "Cloud-Teile: Laut Hersteller nutzen Enconvo-Cloud-Modelle, Websuche, entfernte MCP-Server und Sync Online-Dienste."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Enconvo weder installiert noch getestet oder geprüft. Aussagen zu Datenschutz, Speicherung und dazu, was auf Ihrem Rechner bleibt, stammen vom Hersteller. Chats, Dateien und Bildschirminhalte, die Sie an ein Cloud-Modell senden, erreichen dessen Anbieter; was er damit tut, müssen Sie selbst prüfen (keine Rechtsberatung)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Enconvo beziehen",
        content: [
          "**Enconvo wird von der Website des Herstellers für Mac, Windows und Linux heruntergeladen; laut Hersteller ist die Desktop-App im Kern geschlossen.** Begleit-Apps gibt es für das iPhone (TestFlight-Beta) und für Android (Google Play und APK)."
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Website",
            Link: "[enconvo.com](https://www.enconvo.com)"
          },
          {
            Eintrag: "Downloads (Mac, Windows, Linux)",
            Link: "[enconvo.com/download](https://www.enconvo.com/download)"
          },
          {
            Eintrag: "Release Notes",
            Link: "[enconvo.com/changelog](https://www.enconvo.com/changelog)"
          },
          {
            Eintrag: "Android-Begleit-App",
            Link: "[enconvo.com/android](https://www.enconvo.com/android)"
          },
          {
            Eintrag: "Tarife und Preise",
            Link: "[Preisbereich auf enconvo.com](https://www.enconvo.com)"
          },
          {
            Eintrag: "Datenschutzerklärung",
            Link: "[enconvo.com/privacy](https://www.enconvo.com/privacy)"
          },
          {
            Eintrag: "Nutzungsbedingungen",
            Link: "[enconvo.com/terms](https://www.enconvo.com/terms)"
          }
        ],
        note: "23, in den Release Notes des Herstellers auf den 18. Dezember 2026 datiert und zum Prüfzeitpunkt der neueste Eintrag. Die Download-Seite kennzeichnet die Windows- und Linux-Builds als „Newest Beta“. Laut Hersteller braucht man ein kostenloses Konto."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Enconvo"
        ],
        rows: [
          {
            Merkmal: "Version",
            Enconvo: "2.5.23"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            Enconvo: "Release-Notes-Eintrag vom 18. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Enconvo: "Geschlossen (Kern-App, laut Hersteller)"
          },
          {
            Merkmal: "Plattformen",
            Enconvo: "Mac, Windows, Linux (Herstellerseiten)"
          },
          {
            Merkmal: "Verarbeitung",
            Enconvo: "Hybrid, laut Hersteller (siehe Wohin Ihre Daten gehen)"
          },
          {
            Merkmal: "Modelle auf Ihrem Rechner",
            Enconvo: "Ollama, LM Studio, MLX (FAQ des Herstellers)"
          },
          {
            Merkmal: "Preis",
            Enconvo: "Free-Tarif; Lizenzen ab 59 $ (Herstellerseite)"
          },
          {
            Merkmal: "Hersteller",
            Enconvo: "The Great Lionheart Pte. Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-enconvo",
        title: "Was Enconvo macht",
        content: [
          "**Laut Hersteller ist Enconvo ein nativer KI-Assistent und Agent, der über Oberflächen wie App Sidebar, SmartBar, PopBar und Dynamic Island in anderen Apps arbeitet und markierten Text oder das aktive Fenster liest, um zu schreiben, zu diktieren, Meetings zusammenzufassen, eine Wissensdatenbank zu durchsuchen und Aufgaben zu automatisieren.** Der Hersteller nennt außerdem Agenten für Computer Use und Browser Use, Plugins und MCP-Server über HTTP, SSE oder stdio.",
          "Laut Hersteller verbindet sich Enconvo mit über 20 Anbietern, mit Ihren vorhandenen ChatGPT-, Claude- oder Grok-Abos, mit Ihren eigenen API-Schlüsseln und mit Modellen auf Ihrem Rechner. Diese Rezension behandelt, was laut Hersteller auf Ihrem Rechner läuft und was die Cloud nutzt."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Das brauchen Sie",
        content: [
          "**Laut Hersteller braucht Enconvo ein kostenloses Konto und nennt macOS 14 oder neuer, 64-Bit-Windows 10 (Version 2004 oder neuer) oder Windows 11 beziehungsweise ein 64-Bit-Linux wie Ubuntu 22.04, Debian 12 oder RHEL 9.** Einen Mindestbedarf an Arbeitsspeicher, Speicherplatz oder Grafik für Modelle auf Ihrem Rechner nennt er nicht."
        ],
        columns: [
          "Eintrag",
          "Laut Hersteller"
        ],
        rows: [
          {
            Eintrag: "Mac",
            "Laut Hersteller": "macOS 14 oder neuer, Apple Silicon und Intel"
          },
          {
            Eintrag: "Windows",
            "Laut Hersteller": "64-Bit-Windows 10 (2004+) und 11"
          },
          {
            Eintrag: "Linux",
            "Laut Hersteller": "64-Bit Ubuntu 22.04, Debian 12, RHEL 9 oder neuer"
          },
          {
            Eintrag: "MLX-Modelle",
            "Laut Hersteller": "Macs mit Apple Silicon"
          },
          {
            Eintrag: "Ollama / LM Studio",
            "Laut Hersteller": "Eigene Apps; keine Mindestwerte genannt"
          },
          {
            Eintrag: "Hardware für Modelle",
            "Laut Hersteller": "Kein Mindestbedarf genannt"
          }
        ],
        note: "Die FAQ des Herstellers nennt Ollama, LM Studio und MLX, sagt aber nicht, ob Enconvo sie für Sie installiert oder wie sie einzurichten sind; prüfen Sie die Dokumentation des Herstellers, bevor Sie sich darauf verlassen."
      },
      setup: {
        id: "setup",
        title: "Enconvo einrichten",
        numberedItems: [
          "Die Anforderungen unten prüfen und den Installer für Ihr System von [enconvo.com/download](https://www.enconvo.com/download) laden.",
          "Auf dem Mac Enconvo in den Ordner Programme ziehen; unter Windows und Linux den Installer oder das Paket ausführen.",
          "Mit einem kostenlosen Konto anmelden.",
          "Für Modelle auf dem Rechner Ollama oder LM Studio installieren oder MLX auf einem Mac mit Apple Silicon nutzen und ein solches Modell in Enconvo wählen.",
          "Eigene API-Schlüssel nur für Anbieter eintragen, an die Daten gehen sollen."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Welche Teile Modelle auf Ihrem Rechner nutzen",
        content: [
          "**Laut der FAQ des Herstellers funktioniert Enconvo offline, wenn Sie Modelle über Ollama, LM Studio oder MLX (Macs mit Apple Silicon) und die Spracherkennung auf dem Gerät wählen; die Berechnung bleibt dann auf Ihrem Rechner.** Dieselbe Antwort sagt, Cloud-Modelle, Websuche und entfernte MCP-Server brauchen weiterhin eine Internetverbindung."
        ],
        columns: [
          "Teil",
          "Laut Hersteller"
        ],
        rows: [
          {
            Teil: "Chat mit Sprachmodellen",
            "Laut Hersteller": "Ollama-, LM-Studio- oder MLX-Modelle; Cloud optional"
          },
          {
            Teil: "Spracherkennung",
            "Laut Hersteller": "Modelle auf dem Gerät; auch Cloud-Diktat"
          },
          {
            Teil: "Wissensdatenbank",
            "Laut Hersteller": "Auf Ihrem Rechner, außer bei aktivem Sync"
          },
          {
            Teil: "Enconvo-Cloud-Modelle",
            "Laut Hersteller": "Online; verbrauchen Cloud-Punkte"
          },
          {
            Teil: "Websuche, entfernte MCP-Server",
            "Laut Hersteller": "Brauchen Internet"
          },
          {
            Teil: "Sync",
            "Laut Hersteller": "Nur in bezahlten Tarifen; online"
          }
        ],
        items: [
          "**Anbieter.** Die Preisübersicht des Herstellers nennt „Ollama, LM Studio and MLX, fully offline“ als Modelle auf dem eigenen Rechner, die der Free-Tarif enthält.",
          "**Andere Apps.** Laut den Release Notes zu 2.5.23 zeigt eine Seite „Local LLM“, wie Sie Ihre Modelle aus anderen Apps über eine OpenAI- und Anthropic-kompatible API nutzen; eine Option lässt andere Rechner und Handys sie über Ihr Netzwerk, Tailscale oder einen Cloudflare-Tunnel mit API-Schlüssel nutzen.",
          "**Diktat.** Die Preisübersicht sagt, Diktiermodelle auf dem Gerät seien kostenlos und würden nie auf die Punkte angerechnet, während das Kontingent „Cloud Fast“ für Cloud-Diktat gilt.",
          "**MCP.** Der Hersteller sagt, MCP-Server ließen sich über HTTP, SSE oder stdio verbinden; wo stdio-Server laufen, sagt er nicht, und entfernte Server brauchen Internet."
        ],
        note: "Der Hersteller sagt nicht, welche Modelle in Enconvo gut laufen. Ob Ollama selbst lokale KI ist, ist eine eigene Frage, die die [Ollama-Rezension](/de/power-local-llm/ollama-review) behandelt."
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**In der aktuellen App arbeiten.** Text markieren oder das aktive Fenster nutzen und Enconvo schreiben oder umschreiben lassen.",
          "**Diktieren.** Diktiermodelle auf dem Gerät sind laut Hersteller kostenlos.",
          "**Meetings.** Besprechungen zusammenfassen, im Rahmen Ihres Tarifs.",
          "**Modelle teilen.** Laut Release Notes 2.5.23 anderen Apps über eine OpenAI- und Anthropic-kompatible API bereitstellen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Wohin Ihre Daten gehen",
        content: [
          "**Laut Datenschutzerklärung des Herstellers werden Gesprächsverlauf, Chat-Sitzungen, Plugin-Einstellungen, die Wissensdatenbank und die eingegebenen API-Schlüssel auf Ihrem Gerät gespeichert und nicht auf seine Server hochgeladen; was das Gerät verlässt, hängt vom gewählten Modell und der Funktion ab."
        ],
        items: [
          "Mit Ihrem eigenen API-Schlüssel sendet Enconvo die Anfrage laut Hersteller direkt von Ihrem Gerät an den Anbieter.",
          "Bei den eingebauten Enconvo-Cloud-Modellen speichert der Hersteller nach eigener Aussage keine Prompts oder Antworten in seinen Datenbanken, führt kurzlebige Betriebsprotokolle, die Teile einer Anfrage enthalten können, und löscht sie nach höchstens 7 Tagen.",
          "Der Hersteller sagt, er verkaufe keine Daten, zeige keine Werbung und nutze Ihre Inhalte nicht zum Training von KI-Modellen.",
          "Laut Hersteller werden Chats in den iPhone- und Android-Apps selbst über seine Server synchronisiert, im Ruhezustand verschlüsselt, aber nicht Ende-zu-Ende-verschlüsselt, während die Verbindung zwischen Handy und Rechner Ende-zu-Ende-verschlüsselt ist.",
          "Der Hersteller sagt, seine Website nutze Google Analytics und die Handy-Apps nutzten PostHog nur, wenn Sie die Nutzungsdaten-Freigabe einschalten, die bei neuen Installationen standardmäßig aus ist."
        ],
        callouts: [
          {
            type: "note",
            text: "Ihre Verantwortung: Enconvo-Agenten können markierten Text, das aktive Fenster und freigegebene Dateien lesen und an das gewählte Modell weitergeben. Ist das ein Cloud-Modell, erreichen die Inhalte dessen Anbieter. Prüfen Sie, wie jeder Anbieter Ihre Daten behandelt, und denken Sie an die Daten anderer Personen in dem, was Sie senden. Wenn Sie Meeting-Zusammenfassungen oder Untertitel nutzen, prüfen Sie, ob die anderen Teilnehmenden an Ihrem Ort der Aufzeichnung zustimmen müssen. Das ist keine Rechtsberatung."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Tarife und Preise",
        content: [
          "**Laut Preisübersicht des Herstellers kostet Free 0 $ „forever“ und enthält unbegrenzte KI mit eigenen API-Schlüsseln oder Modellen auf Ihrem Rechner, mit monatlichen Grenzen für Meetings, Untertitel und Live Talk.** Die Preise wurden am 24. Dezember 2026 gelesen und stehen in US-Dollar; die Seite nennt weder Währungscode noch Steuerangaben."
        ],
        columns: [
          "Tarif",
          "Preis (USD)",
          "Enthält"
        ],
        rows: [
          {
            Tarif: "Free",
            "Preis (USD)": "0 $",
            "Enthält": "1 Gerät, 5.000 einmalige Cloud-Punkte"
          },
          {
            Tarif: "Standard-Lizenz",
            "Preis (USD)": "59 $ einmalig",
            "Enthält": "2 Geräte, 1 Jahr Updates"
          },
          {
            Tarif: "Premium-Lizenz",
            "Preis (USD)": "119 $ einmalig",
            "Enthält": "3 Geräte, Updates lebenslang"
          },
          {
            Tarif: "Teams-Lizenz",
            "Preis (USD)": "159 $ einmalig, 5 Plätze",
            "Enthält": "+25 $ je Platz"
          },
          {
            Tarif: "Cloud Starter",
            "Preis (USD)": "4 $/Monat, 48 $/Jahr",
            "Enthält": "Monatliche Cloud-Punkte"
          },
          {
            Tarif: "Cloud Plus / Pro",
            "Preis (USD)": "8 $ / 40 $ im Monat, jährlich",
            "Enthält": "Mehr Cloud-Punkte, Sync"
          },
          {
            Tarif: "Cloud Max",
            "Preis (USD)": "100 $/Monat",
            "Enthält": "Die meisten Cloud-Punkte"
          }
        ],
        note: "Der Hersteller sagt, Lizenzen enthielten eine 30-Tage-Geld-zurück-Garantie, Lizenzen und Cloud-Tarife ließen sich kombinieren, und Cloud-Tarife verlängerten sich automatisch zuzüglich Steuer. Er nennt außerdem einen Studentenrabatt und Angebote für größere Teams, die hier nicht behandelt werden. Prüfen Sie die aktuellen Preise auf der Seite des Herstellers, bevor Sie kaufen."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Alles offline erwarten.** Cloud-Modelle, Websuche, entfernte MCP-Server und Sync brauchen Internet.",
          "**Glauben, die Modellwahl sei für den Datenschutz egal.** Bei einem Cloud-Modell gehen Text, Fensterinhalt oder Dateien an dessen Anbieter.",
          "**Eine Hardware-Mindestangabe erwarten.** Der Hersteller nennt keine; wählen Sie Modelle passend zu Ihrem Arbeitsspeicher.",
          "**Windows- und Linux-Builds für fertig halten.** Die Download-Seite nennt sie „Newest Beta“."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Menschen mit Mac, Windows oder Linux, die einen Assistenten über alle Apps hinweg wollen** und die Möglichkeit, ihn laut Hersteller auf Modelle aus Ollama, LM Studio oder MLX auf dem eigenen Rechner zu richten.",
          "**Menschen, die Cloud- und Eigenschlüssel-Modelle mischen** und eine einzige Chat-Oberfläche wollen, wobei der Datenfluss vom gewählten Modell abhängt.",
          "**Menschen, die MCP-Server oder Plugins an einen KI-Chat anbinden**, laut den Funktionsseiten des Herstellers."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen",
        items: [
          "**Einrichtung der Modell-Runner.** Die FAQ nennt Ollama, LM Studio und MLX, aber Schritte und Mindestanforderungen an die Hardware wurden nicht geprüft.",
          "**Windows- und Linux-Builds.** Die Download-Seite kennzeichnet sie als „Newest Beta“.",
          "**Code.** Die Kern-App ist geschlossen, ihr Code lässt sich nicht einsehen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Enconvo im Vergleich zu Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "Enconvo",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Free-Tarif; Lizenzen ab 59 $ / geschlossen",
            "Wichtigster Unterschied": "Agent mit Ollama, LM Studio, MLX und Cloud-Modellen"
          },
          {
            App: "[Raycast](/de/power-local-llm/raycast-review)",
            Plattformen: "Mac, Windows, iPhone",
            "Preis / Lizenz": "Freemium / geschlossen",
            "Wichtigster Unterschied": "Launcher; Ollama-Modelle im Pro-Tarif"
          },
          {
            App: "[Everywhere](/de/power-local-llm/everywhere-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Quelloffener Assistent, der auf Abruf Ihr aktives Fenster liest"
          },
          {
            App: "[BoltAI](/de/power-local-llm/boltai-review)",
            Plattformen: "macOS",
            "Preis / Lizenz": "Freemium / geschlossen",
            "Wichtigster Unterschied": "Nativer Mac-KI-Client mit Ollama-Unterstützung"
          }
        ],
        note: "Das sind Nachbarn, keine Ersatzlösungen eins zu eins. Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Lässt Enconvo KI-Modelle auf meinem Rechner laufen?",
            a: "Laut Hersteller kann es das: Seine FAQ sagt, Enconvo funktioniere offline, wenn Sie Modelle über Ollama, LM Studio oder MLX (Macs mit Apple Silicon) und die Spracherkennung auf dem Gerät wählen. Cloud-Modelle, Websuche und entfernte MCP-Server brauchen Internet."
          },
          {
            q: "Verlassen meine Chats meinen Rechner?",
            a: "Der Hersteller sagt, Chatverlauf, Wissensdatenbanken, Einstellungen und API-Schlüssel blieben auf Ihrem Gerät, solange Sie weder Sync aktivieren noch einen Online-Dienst aufrufen, und Anfragen mit eigenem Schlüssel gingen direkt an Ihren gewählten Anbieter. Enconvo-Cloud-Modelle und Chats in der Handy-App nutzen laut Hersteller dessen Server."
          },
          {
            q: "Ist Enconvo kostenlos?",
            a: "Die Preisübersicht des Herstellers nennt einen Free-Tarif für 0 $ „forever“ mit unbegrenzter KI über eigene API-Schlüssel oder Modelle auf Ihrem Rechner, mit Grenzen für Meetings, Untertitel, Live Talk und Wissensdatenbanken. Lizenzen beginnen bei 59 $, Cloud-Tarife bei 4 $ im Monat bei jährlicher Zahlung."
          },
          {
            q: "Verbrauchen Modelle auf meinem Rechner Cloud-Punkte?",
            a: "Der Hersteller sagt, eigene Schlüssel und lokale KI blieben unbegrenzt, wenn Lizenz und Cloud-Tarif kombiniert werden, und Diktiermodelle auf dem Gerät würden nie auf die Punkte angerechnet. Enconvo-Cloud-Modelle verbrauchen Punkte."
          },
          {
            q: "Können andere Apps die Modelle nutzen, die Enconvo betreibt?",
            a: "23 sagen ja: Ihre Modelle können andere Apps über eine OpenAI- und Anthropic-kompatible API bedienen, andere Rechner und Handys mit einem API-Schlüssel."
          },
          {
            q: "Unterstützt Enconvo MCP?",
            a: "Der Hersteller sagt ja: MCP-Server lassen sich über HTTP, SSE oder stdio verbinden, und Agenten können Plugins und Skills nutzen. Entfernte Server brauchen Internet."
          },
          {
            q: "Ist Enconvo lokale KI?",
            a: "Enconvo ist kein KI-Modell. Laut Hersteller kann es Modelle auf Ihrem Rechner über Ollama, LM Studio oder MLX nutzen, während Enconvo-Cloud-Modelle und einige Funktionen Online-Dienste nutzen. Deshalb ordnet PromptQuorum es als hybrid ein."
          },
          {
            q: "Ist Enconvo Open Source?",
            a: "Der Hersteller sagt, die Desktop-App sei im Kern geschlossen und alle Enconvo-Erweiterungen seien auf GitHub quelloffen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Enconvo passt zu Nutzerinnen und Nutzern von Mac, Windows und Linux, die einen Desktop-Assistenten über alle Apps hinweg wollen und laut Hersteller die Möglichkeit, Modelle aus Ollama, LM Studio oder MLX auf dem eigenen Rechner zu nutzen, wobei Chats auf dem Gerät bleiben, solange sie weder Sync noch einen Online-Dienst nutzen.",
          "Die Vorbehalte: Die Kern-App ist geschlossen, die Windows- und Linux-Builds sind als Beta gekennzeichnet, Cloud-Modelle, Websuche und Sync brauchen Internet, Einrichtung und Hardwarebedarf für Modelle sind auf den gelesenen Seiten nicht dokumentiert."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Startseite von Enconvo](https://www.enconvo.com) — Funktionsliste, Preisübersicht und FAQ mit der Antwort zur Offline-Nutzung.",
          "[Download-Seite](https://www.enconvo.com/download) — Plattformen, Voraussetzungen und Build-Kennzeichnungen.",
          "[Release Notes 2.5.23](https://www.enconvo.com/changelog/v-2-5-23) — Version 2.5.23 vom 18. Dezember 2026 und der Eintrag zur Local-LLM-API.",
          "[Android-Seite](https://www.enconvo.com/android) — Begleit-App und Kopplung.",
          "[Datenschutzerklärung](https://www.enconvo.com/privacy) und [Nutzungsbedingungen](https://www.enconvo.com/terms) — Betreiber, Datenverarbeitung, Rückerstattung."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — eine Laufzeitumgebung, die der Hersteller für Modelle auf Ihrem Rechner nennt.",
          "[Raycast-Rezension](/de/power-local-llm/raycast-review) — ein Launcher mit KI-Chat und Ollama-Unterstützung.",
          "[Everywhere-Rezension](/de/power-local-llm/everywhere-review) — ein quelloffener Desktop-Assistent mit Ollama-Unterstützung.",
          "[Lokale KI-Agenten mit MCP](/de/power-local-llm/local-ai-agents-with-mcp)",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/enconvo-review-hero-es.webp",
    title: "Reseña de Enconvo: asistente gratis dentro de tus apps",
    seoTitle: "Reseña de Enconvo: asistente gratis dentro de tus apps",
    intro: "Enconvo es un asistente de IA de escritorio para Mac, Windows y Linux que, según su fabricante, puede usar modelos servidos por Ollama, LM Studio o MLX en tu propio equipo, junto a modelos en la nube y tus propias claves de API. Esta reseña recoge, a partir de las páginas del fabricante, qué dice este que se ejecuta en el equipo y qué usa la nube.",
    metaDescription: "Reseña de Enconvo: un asistente en tus apps de Mac, Windows y Linux con modelos de Ollama, LM Studio o MLX. Plan Free, instalación y precios.",
    twitterDescription: "Reseña de Enconvo: un asistente en tus apps de Mac, Windows y Linux con modelos de Ollama, LM Studio o MLX. Plan Free, instalación y precios.",
    audience: "Usuarios de Mac, Windows y Linux que quieren saber antes de instalar qué partes de Enconvo, según el fabricante, pueden usar modelos de Ollama, LM Studio o MLX en su propio equipo, qué sigue yendo a la nube y cuánto cuestan los planes.",
    readTime: "9 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Enconvo",
    targetKeywords: [
      "reseña enconvo",
      "enconvo ollama",
      "enconvo lm studio",
      "enconvo mlx",
      "enconvo precio",
      "enconvo privacidad"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Enconvo es un asistente de IA que trabaja dentro de tus otras apps en Mac, Windows y Linux, y su plan Free cubre tus claves de API o modelos en tu equipo.** Según el fabricante, puede usar Ollama, LM Studio o MLX (Mac con Apple Silicon); los modelos en la nube, la búsqueda web y los servidores MCP remotos necesitan internet. El núcleo es de código cerrado (versión 2.5.23, 18 de diciembre de 2026).",
    quickAnswerTop: {
      es: {
        question: "¿Puede Enconvo usar modelos de IA que se ejecutan en mi propio equipo?",
        answer: "Enconvo trabaja dentro de tus otras apps y, según el fabricante, su plan Free cubre los modelos en tu equipo. Según el fabricante, sí: su FAQ dice que Enconvo funciona sin conexión cuando eliges modelos ejecutados con Ollama, LM Studio o MLX (Mac con Apple Silicon) y el reconocimiento de voz en el dispositivo. Los modelos en la nube, la búsqueda web y los servidores MCP remotos siguen necesitando internet.",
        bullets: [
          "El fabricante cita Ollama, LM Studio y MLX como formas de ejecutar modelos de lenguaje en tu equipo y dice que así la inferencia se queda en ese equipo.",
          "Según las notas de la versión 2.5.23, esos modelos también pueden servir a otras apps mediante una API compatible con OpenAI y Anthropic, y a otros equipos y teléfonos con una clave de API.",
          "El fabricante dice que los modelos en la nube integrados consumen puntos de Enconvo Cloud y que las solicitudes con tu propia clave de API van directamente de tu dispositivo al proveedor.",
          "Qué hace un proveedor con los datos que envías a un modelo en la nube lo debes comprobar tú; esto no es asesoramiento jurídico."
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
        label: "Obtener Enconvo",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Enconvo",
        anchor: "what-is-enconvo"
      },
      {
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar Enconvo",
        anchor: "setup"
      },
      {
        label: "Qué partes usan modelos en tu equipo",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Adónde van tus datos",
        anchor: "privacy"
      },
      {
        label: "Planes y precios",
        anchor: "pricing"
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
        label: "Límites",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Enconvo es un asistente de IA de escritorio para Mac, Windows y Linux que, según su fabricante, puede usar modelos servidos por Ollama, LM Studio o MLX en tu propio equipo, además de modelos en la nube y tus propias claves de API."
          },
          {
            type: "plain-terms",
            text: "El fabricante dice que Enconvo funciona sin conexión cuando eliges modelos en tu equipo y reconocimiento de voz en el dispositivo, mientras que los modelos en la nube, la búsqueda web y los servidores MCP remotos necesitan internet."
          }
        ],
        items: [
          "Híbrido: según el fabricante, los modelos se ejecutan en tu equipo o en proveedores en la nube; su FAQ cita Ollama, LM Studio y MLX (Mac con Apple Silicon) para modelos en tu equipo.",
          "Mantenimiento: versión 2.5.23, publicada el 18 de diciembre de 2026 según las notas de versión del fabricante.",
          "Licencia: según el fabricante, el núcleo de la app de escritorio es de código cerrado y sus extensiones son de código abierto en GitHub.",
          "Coste: la sección de precios del fabricante lista un plan Free a 0 $ con tus propias claves de API o modelos en tu equipo, licencias de pago único desde 59 $ y planes Cloud desde 4 $ al mes con facturación anual.",
          "Partes en la nube: el fabricante dice que los modelos de Enconvo Cloud, la búsqueda web, los servidores MCP remotos y Sync usan servicios en línea."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha instalado, probado ni auditado Enconvo. Las afirmaciones sobre privacidad, conservación y lo que se queda en tu equipo son del fabricante. Los chats, archivos y contenido de pantalla que envíes a un modelo en la nube llegan a ese proveedor; qué hace con ellos lo debes comprobar tú (no es asesoramiento jurídico)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Enconvo",
        content: [
          "**Enconvo se descarga del sitio web del fabricante para Mac, Windows y Linux; el fabricante dice que el núcleo de la app de escritorio es de código cerrado.** Existen apps complementarias para iPhone (beta en TestFlight) y Android (Google Play y APK)."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[enconvo.com](https://www.enconvo.com)"
          },
          {
            Elemento: "Descargas (Mac, Windows, Linux)",
            Enlace: "[enconvo.com/download](https://www.enconvo.com/download)"
          },
          {
            Elemento: "Notas de versión",
            Enlace: "[enconvo.com/changelog](https://www.enconvo.com/changelog)"
          },
          {
            Elemento: "App complementaria Android",
            Enlace: "[enconvo.com/android](https://www.enconvo.com/android)"
          },
          {
            Elemento: "Planes y precios",
            Enlace: "[sección de precios de enconvo.com](https://www.enconvo.com)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[enconvo.com/privacy](https://www.enconvo.com/privacy)"
          },
          {
            Elemento: "Términos del servicio",
            Enlace: "[enconvo.com/terms](https://www.enconvo.com/terms)"
          }
        ],
        note: "23, fechada el 18 de diciembre de 2026 en las notas de versión del fabricante, la entrada más reciente al comprobarlo. La página de descargas etiqueta las compilaciones de Windows y Linux como \"Newest Beta\"."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Enconvo"
        ],
        rows: [
          {
            Atributo: "Versión",
            Enconvo: "2.5.23"
          },
          {
            Atributo: "Última actualización",
            Enconvo: "Entrada de notas de versión del 18 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Enconvo: "Código cerrado (app base, según el fabricante)"
          },
          {
            Atributo: "Plataformas",
            Enconvo: "Mac, Windows, Linux (páginas del fabricante)"
          },
          {
            Atributo: "Procesamiento",
            Enconvo: "Híbrido, según el fabricante (ver Adónde van tus datos)"
          },
          {
            Atributo: "Modelos en tu equipo",
            Enconvo: "Ollama, LM Studio, MLX (FAQ del fabricante)"
          },
          {
            Atributo: "Precio",
            Enconvo: "Plan Free; licencias desde 59 $ (página del fabricante)"
          },
          {
            Atributo: "Fabricante",
            Enconvo: "The Great Lionheart Pte. Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-enconvo",
        title: "Qué hace Enconvo",
        content: [
          "**Según su fabricante, Enconvo es un asistente y agente de IA nativo que trabaja dentro de otras apps mediante superficies como App Sidebar, SmartBar, PopBar y Dynamic Island, y lee el texto seleccionado o la ventana activa para escribir, dictar, resumir reuniones, buscar en una base de conocimiento y automatizar tareas.** El fabricante también cita agentes de Computer Use y Browser Use, plugins y servidores MCP por HTTP, SSE o stdio.",
          "El fabricante dice que Enconvo se conecta a más de 20 proveedores, a tus suscripciones existentes de ChatGPT, Claude o Grok, a tus propias claves de API y a modelos en tu equipo. Esta reseña cubre cuáles de ellos, según el fabricante, se ejecutan en tu equipo y qué usa la nube."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Qué necesitas",
        content: [
          "**El fabricante dice que Enconvo necesita una cuenta gratuita y indica macOS 14 o posterior, Windows 10 de 64 bits (versión 2004 o posterior) o Windows 11, o un Linux de 64 bits como Ubuntu 22.04, Debian 12 o RHEL 9.** No indica un mínimo de memoria, disco o gráficos para ejecutar modelos en tu equipo."
        ],
        columns: [
          "Elemento",
          "Según el fabricante"
        ],
        rows: [
          {
            Elemento: "Mac",
            "Según el fabricante": "macOS 14 o posterior, Apple Silicon e Intel"
          },
          {
            Elemento: "Windows",
            "Según el fabricante": "Windows 10 (2004+) y 11 de 64 bits"
          },
          {
            Elemento: "Linux",
            "Según el fabricante": "Ubuntu 22.04, Debian 12, RHEL 9 o posterior, 64 bits"
          },
          {
            Elemento: "Modelos MLX",
            "Según el fabricante": "Mac con Apple Silicon"
          },
          {
            Elemento: "Ollama / LM Studio",
            "Según el fabricante": "Sus propias apps; sin mínimos indicados"
          },
          {
            Elemento: "Hardware para modelos",
            "Según el fabricante": "Sin mínimo indicado"
          }
        ],
        note: "La FAQ del fabricante cita Ollama, LM Studio y MLX, pero no dice si Enconvo los instala por ti ni cómo configurarlos; consulta la documentación del fabricante antes de depender de ello."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Enconvo",
        numberedItems: [
          "Comprueba los requisitos de abajo y descarga el instalador en [enconvo.com/download](https://www.enconvo.com/download).",
          "En Mac, arrastra Enconvo a Aplicaciones; en Windows y Linux, ejecuta el instalador o el paquete.",
          "Inicia sesión con una cuenta gratuita.",
          "Para modelos en tu equipo, instala Ollama o LM Studio, o usa MLX en un Mac con Apple Silicon, y elige ese modelo en Enconvo.",
          "Añade una clave de API solo para los proveedores a los que quieras enviar datos."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Qué partes usan modelos en tu equipo",
        content: [
          "**Según la FAQ del fabricante, Enconvo funciona sin conexión cuando eliges modelos ejecutados con Ollama, LM Studio o MLX (Mac con Apple Silicon) y el reconocimiento de voz en el dispositivo, de modo que la inferencia se queda en tu equipo.** La misma respuesta dice que los modelos en la nube, la búsqueda web y los servidores MCP remotos siguen necesitando conexión a internet."
        ],
        columns: [
          "Parte",
          "Según el fabricante"
        ],
        rows: [
          {
            Parte: "Chat con modelos de lenguaje",
            "Según el fabricante": "Modelos de Ollama, LM Studio o MLX; nube opcional"
          },
          {
            Parte: "Reconocimiento de voz",
            "Según el fabricante": "Modelos en el dispositivo; también dictado en la nube"
          },
          {
            Parte: "Base de conocimiento",
            "Según el fabricante": "En tu equipo, salvo que Sync esté activo"
          },
          {
            Parte: "Modelos de Enconvo Cloud",
            "Según el fabricante": "En línea; consumen puntos Cloud"
          },
          {
            Parte: "Búsqueda web, MCP remotos",
            "Según el fabricante": "Necesitan internet"
          },
          {
            Parte: "Sync",
            "Según el fabricante": "Solo planes de pago; en línea"
          }
        ],
        items: [
          "**Proveedores.** La sección de precios del fabricante lista \"Ollama, LM Studio and MLX, fully offline\" como modelos en tu equipo incluidos en el plan Free.",
          "**Otras apps.** Según las notas de la 2.5.23, una página Local LLM muestra cómo usar tus modelos desde otras apps mediante una API compatible con OpenAI y Anthropic, y una opción permite que otros equipos y teléfonos los usen por tu red, Tailscale o un túnel de Cloudflare con una clave de API.",
          "**Dictado.** La sección de precios dice que los modelos de dictado en el dispositivo son gratuitos y nunca cuentan contra los puntos, mientras que la cuota Cloud Fast se aplica al dictado en la nube.",
          "**MCP.** El fabricante dice que los servidores MCP pueden conectarse por HTTP, SSE o stdio; no dice dónde se ejecutan los servidores stdio, y los remotos necesitan internet."
        ],
        note: "Si Ollama en sí es IA local es otra cuestión, tratada en la [reseña de Ollama](/es/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Trabajar en la app actual.** Selecciona texto o usa la ventana activa y pide a Enconvo que escriba o reescriba.",
          "**Dictar.** Los modelos de dictado en el dispositivo son gratuitos, según el fabricante.",
          "**Reuniones.** Resume reuniones dentro de los límites de tu plan.",
          "**Compartir tus modelos.** Según las notas 2.5.23, sírvelos a otras apps con una API compatible con OpenAI y Anthropic."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Adónde van tus datos",
        content: [
          "**Según la política de privacidad del fabricante, el historial de conversaciones, las sesiones de chat, los ajustes de plugins, la base de conocimiento y las claves de API que introduces se guardan en tu dispositivo y no se suben a sus servidores; lo que sale del dispositivo depende del modelo y la función que uses."
        ],
        items: [
          "Con tu propia clave de API, el fabricante dice que Enconvo envía la solicitud directamente desde tu dispositivo a ese proveedor.",
          "Para los modelos integrados de Enconvo Cloud, el fabricante dice que no guarda prompts ni respuestas en sus bases de datos, que mantiene registros operativos de corta duración que pueden incluir partes de una solicitud y que los borra tras 7 días como máximo.",
          "El fabricante dice que no vende tus datos, no muestra anuncios y no usa tu contenido para entrenar modelos de IA.",
          "El fabricante dice que los chats en las propias apps de iPhone y Android se sincronizan por sus servidores, cifrados en reposo pero no de extremo a extremo, mientras que la conexión entre el teléfono y el equipo sí lo está.",
          "El fabricante dice que su sitio web usa Google Analytics y que las apps móviles usan PostHog solo si activas compartir datos de uso, desactivado por defecto en instalaciones nuevas."
        ],
        callouts: [
          {
            type: "note",
            text: "Tu responsabilidad: los agentes de Enconvo pueden leer texto seleccionado, la ventana activa y los archivos que permitas, y pasarlos al modelo que elijas. Si es un modelo en la nube, el contenido llega a ese proveedor. Comprueba cómo trata cada proveedor tus datos y ten en cuenta los datos de otras personas en lo que envías. Si usas resúmenes de reuniones o subtítulos, comprueba si los demás participantes deben consentir la grabación donde vives. Esto no es asesoramiento jurídico."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Planes y precios",
        content: [
          "**Según la sección de precios del fabricante, Free cuesta 0 $ \"forever\" e incluye IA ilimitada con tus propias claves de API o modelos en tu equipo, con límites mensuales para reuniones, subtítulos y Live Talk.** Los precios se leyeron el 24 de diciembre de 2026 y se muestran en dólares estadounidenses; la página no indica código de moneda ni impuestos."
        ],
        columns: [
          "Plan",
          "Precio (USD)",
          "Incluye"
        ],
        rows: [
          {
            Plan: "Free",
            "Precio (USD)": "0 $",
            Incluye: "1 dispositivo, 5.000 puntos Cloud únicos"
          },
          {
            Plan: "Licencia Standard",
            "Precio (USD)": "59 $ pago único",
            Incluye: "2 dispositivos, 1 año de actualizaciones"
          },
          {
            Plan: "Licencia Premium",
            "Precio (USD)": "119 $ pago único",
            Incluye: "3 dispositivos, actualizaciones de por vida"
          },
          {
            Plan: "Licencia Teams",
            "Precio (USD)": "159 $ pago único, 5 puestos",
            Incluye: "+25 $ por puesto"
          },
          {
            Plan: "Cloud Starter",
            "Precio (USD)": "4 $/mes, 48 $/año",
            Incluye: "Puntos Cloud mensuales"
          },
          {
            Plan: "Cloud Plus / Pro",
            "Precio (USD)": "8 $ / 40 $ al mes, anual",
            Incluye: "Más puntos Cloud, Sync"
          },
          {
            Plan: "Cloud Max",
            "Precio (USD)": "100 $/mes",
            Incluye: "Más puntos Cloud"
          }
        ],
        note: "El fabricante dice que las licencias incluyen garantía de devolución de 30 días, que licencias y planes Cloud pueden combinarse y que los planes Cloud se renuevan automáticamente más impuestos. También menciona un descuento para estudiantes y ofertas para equipos grandes, que aquí no se tratan. Confirma los precios actuales en la página del fabricante antes de comprar."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Esperar todo sin conexión.** Los modelos en la nube, la búsqueda web, los servidores MCP remotos y Sync necesitan internet.",
          "**Creer que el modelo elegido no afecta a la privacidad.** Con un modelo en la nube, el texto, la ventana o los archivos que envíes van a ese proveedor.",
          "**Esperar un mínimo de hardware.** El fabricante no indica ninguno; ajusta los modelos a tu memoria.",
          "**Dar por definitivas las versiones de Windows y Linux.** La página de descarga las llama «Newest Beta»."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Personas con Mac, Windows o Linux que quieren un asistente en todas sus apps** y la opción, según el fabricante, de apuntarlo a modelos de Ollama, LM Studio o MLX en su propio equipo.",
          "**Personas que mezclan modelos en la nube y con clave propia** y quieren una sola superficie de chat, con un flujo de datos que depende del modelo elegido.",
          "**Personas que conectan servidores MCP o plugins a un chat de IA**, según las páginas de funciones del fabricante."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites",
        items: [
          "**Configuración de los motores de modelos.** La FAQ cita Ollama, LM Studio y MLX, pero no se verificaron los pasos ni los mínimos de hardware.",
          "**Compilaciones de Windows y Linux.** La página de descargas las etiqueta como \"Newest Beta\".",
          "**Código.** El núcleo de la app es de código cerrado, así que su código no se puede inspeccionar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Enconvo frente a alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "Enconvo",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Plan Free; licencias desde 59 $ / cerrada",
            "Diferencia clave": "Agente con Ollama, LM Studio, MLX y modelos en la nube"
          },
          {
            App: "[Raycast](/es/power-local-llm/raycast-review)",
            Plataformas: "Mac, Windows, iPhone",
            "Precio / licencia": "Freemium / cerrada",
            "Diferencia clave": "Lanzador; modelos de Ollama en su plan Pro"
          },
          {
            App: "[Everywhere](/es/power-local-llm/everywhere-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Asistente de código abierto que lee tu ventana activa a petición"
          },
          {
            App: "[BoltAI](/es/power-local-llm/boltai-review)",
            Plataformas: "macOS",
            "Precio / licencia": "Freemium / cerrada",
            "Diferencia clave": "Cliente de IA nativo para Mac con soporte de Ollama"
          }
        ],
        note: "Son vecinos, no sustitutos directos. Confirma el precio, la licencia y las plataformas de cada app en su propia página."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Ejecuta Enconvo modelos de IA en mi equipo?",
            a: "Según el fabricante, puede: su FAQ dice que Enconvo funciona sin conexión cuando eliges modelos ejecutados con Ollama, LM Studio o MLX (Mac con Apple Silicon) y el reconocimiento de voz en el dispositivo. Los modelos en la nube, la búsqueda web y los servidores MCP remotos necesitan internet."
          },
          {
            q: "¿Salen mis chats de mi equipo?",
            a: "El fabricante dice que el historial de chats, las bases de conocimiento, los ajustes y las claves de API se quedan en tu dispositivo salvo que actives Sync o uses un servicio en línea, y que las solicitudes con clave propia van directamente al proveedor elegido. Los modelos de Enconvo Cloud y los chats de la app del teléfono usan sus servidores, según el fabricante."
          },
          {
            q: "¿Es gratis Enconvo?",
            a: "La sección de precios del fabricante lista un plan Free a 0 $ \"forever\" con IA ilimitada con tus propias claves de API o modelos en tu equipo, con límites para reuniones, subtítulos, Live Talk y bases de conocimiento. Las licencias empiezan en 59 $ y los planes Cloud en 4 $ al mes con facturación anual."
          },
          {
            q: "¿Consumen puntos Cloud los modelos de mi equipo?",
            a: "El fabricante dice que la IA con clave propia y la local siguen siendo ilimitadas al combinar una licencia con un plan Cloud, y que los modelos de dictado en el dispositivo nunca cuentan contra los puntos. Los modelos de Enconvo Cloud sí consumen puntos."
          },
          {
            q: "¿Pueden otras apps usar los modelos que ejecuta Enconvo?",
            a: "23 dicen que sí: tus modelos pueden servir a otras apps mediante una API compatible con OpenAI y Anthropic, y a otros equipos y teléfonos con una clave de API."
          },
          {
            q: "¿Admite Enconvo MCP?",
            a: "El fabricante dice que sí: los servidores MCP pueden conectarse por HTTP, SSE o stdio, y los agentes pueden usar plugins y skills. Los servidores remotos necesitan internet."
          },
          {
            q: "¿Es Enconvo IA local?",
            a: "Enconvo no es un modelo de IA. Según el fabricante, puede usar modelos en tu equipo mediante Ollama, LM Studio o MLX, mientras que los modelos de Enconvo Cloud y algunas funciones usan servicios en línea. Por eso PromptQuorum lo clasifica como híbrido."
          },
          {
            q: "¿Es Enconvo de código abierto?",
            a: "El fabricante dice que el núcleo de la app de escritorio es de código cerrado y que todas las extensiones de Enconvo son de código abierto en GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Enconvo encaja con usuarios de Mac, Windows y Linux que quieren un asistente de escritorio en todas sus apps y la opción, según el fabricante, de usar modelos de Ollama, LM Studio o MLX en su propio equipo, con los chats en el dispositivo salvo que usen Sync o un servicio en línea.",
          "Las reservas: el núcleo de la app es de código cerrado, las compilaciones de Windows y Linux están etiquetadas como beta, los modelos en la nube, la búsqueda web y Sync necesitan internet, la configuración y los requisitos de hardware de los modelos no están documentados en las páginas leídas."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página de inicio de Enconvo](https://www.enconvo.com) — lista de funciones, sección de precios y FAQ, incluida la respuesta sobre el uso sin conexión.",
          "[Página de descargas](https://www.enconvo.com/download) — plataformas, requisitos y etiquetas de compilación.",
          "[Notas de la versión 2.5.23](https://www.enconvo.com/changelog/v-2-5-23) — versión 2.5.23 del 18 de diciembre de 2026 y la entrada sobre la API de Local LLM.",
          "[Página de Android](https://www.enconvo.com/android) — app complementaria y emparejamiento.",
          "[Política de privacidad](https://www.enconvo.com/privacy) y [términos](https://www.enconvo.com/terms) — operador, tratamiento de datos, reembolso."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un entorno de ejecución que el fabricante cita para modelos en tu equipo.",
          "[Reseña de Raycast](/es/power-local-llm/raycast-review) — un lanzador con chat de IA y soporte de Ollama.",
          "[Reseña de Everywhere](/es/power-local-llm/everywhere-review) — un asistente de escritorio de código abierto con soporte de Ollama.",
          "[Agentes de IA locales con MCP](/es/power-local-llm/local-ai-agents-with-mcp)",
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/enconvo-review-hero-fr.webp",
    title: "Avis Enconvo : un assistant gratuit dans vos applis",
    seoTitle: "Avis Enconvo : un assistant gratuit dans vos applis",
    intro: "Enconvo est un assistant IA de bureau pour Mac, Windows et Linux qui, selon son éditeur, peut utiliser des modèles servis par Ollama, LM Studio ou MLX sur votre propre ordinateur, à côté de modèles cloud et de vos propres clés d’API. Ce test indique, d’après les pages de l’éditeur, ce qui tourne sur l’ordinateur et ce qui passe par le cloud.",
    metaDescription: "Avis Enconvo : un assistant dans vos applis Mac, Windows et Linux avec des modèles Ollama, LM Studio ou MLX. Offre Free, installation et tarifs.",
    twitterDescription: "Avis Enconvo : un assistant dans vos applis Mac, Windows et Linux avec des modèles Ollama, LM Studio ou MLX. Offre Free, installation et tarifs.",
    audience: "Utilisateurs de Mac, Windows et Linux qui veulent savoir avant l’installation quelles parties d’Enconvo peuvent, selon l’éditeur, utiliser des modèles d’Ollama, LM Studio ou MLX sur leur propre ordinateur, ce qui part encore dans le cloud et ce que coûtent les offres.",
    readTime: "9 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "test Enconvo",
    targetKeywords: [
      "test enconvo",
      "enconvo ollama",
      "enconvo lm studio",
      "enconvo mlx",
      "enconvo prix",
      "enconvo confidentialité"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Enconvo est un assistant IA qui travaille dans vos autres applications sur Mac, Windows et Linux, et son offre Free couvre vos clés d’API ou des modèles sur votre ordinateur.** Selon l’éditeur, il peut utiliser Ollama, LM Studio ou MLX (Mac Apple Silicon) ; les modèles cloud, la recherche web et les serveurs MCP distants exigent internet. Le noyau est à code fermé (version 2.5.23, 18 décembre 2026).",
    quickAnswerTop: {
      fr: {
        question: "Enconvo peut-il utiliser des modèles d’IA qui tournent sur mon propre ordinateur ?",
        answer: "Enconvo travaille dans vos autres applications et, selon l’éditeur, son offre Free couvre les modèles sur votre ordinateur. Selon l’éditeur, oui : sa FAQ indique qu’Enconvo fonctionne hors ligne si vous choisissez des modèles exécutés via Ollama, LM Studio ou MLX (Mac Apple Silicon) et la reconnaissance vocale sur l’appareil. Les modèles cloud, la recherche web et les serveurs MCP distants exigent toujours une connexion internet.",
        bullets: [
          "L’éditeur cite Ollama, LM Studio et MLX comme moyens d’exécuter des modèles de langage sur votre ordinateur et affirme que l’inférence reste alors sur cet ordinateur.",
          "Selon les notes de version 2.5.23, ces modèles peuvent aussi servir d’autres applications via une API compatible OpenAI et Anthropic, et d’autres ordinateurs et téléphones avec une clé d’API.",
          "L’éditeur indique que les modèles cloud intégrés consomment des points Enconvo Cloud et que les requêtes avec votre propre clé d’API vont directement de votre appareil au fournisseur.",
          "Ce qu’un fournisseur fait des données envoyées à un modèle cloud, c’est à vous de le vérifier ; ceci n’est pas un conseil juridique."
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
        label: "Obtenir Enconvo",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Enconvo",
        anchor: "what-is-enconvo"
      },
      {
        label: "Ce qu’il vous faut",
        anchor: "requirements"
      },
      {
        label: "Installer Enconvo",
        anchor: "setup"
      },
      {
        label: "Quelles parties utilisent des modèles sur votre ordinateur",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Où vont vos données",
        anchor: "privacy"
      },
      {
        label: "Offres et prix",
        anchor: "pricing"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Limites",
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
            text: "Enconvo est un assistant IA de bureau pour Mac, Windows et Linux qui, selon son éditeur, peut utiliser des modèles servis par Ollama, LM Studio ou MLX sur votre propre ordinateur, ainsi que des modèles cloud et vos propres clés d’API."
          },
          {
            type: "plain-terms",
            text: "L’éditeur affirme qu’Enconvo fonctionne hors ligne si vous choisissez des modèles sur votre ordinateur et la reconnaissance vocale sur l’appareil, alors que les modèles cloud, la recherche web et les serveurs MCP distants exigent internet."
          }
        ],
        items: [
          "Hybride : selon l’éditeur, les modèles tournent sur votre ordinateur ou chez des fournisseurs cloud ; sa FAQ cite Ollama, LM Studio et MLX (Mac Apple Silicon) pour les modèles sur votre ordinateur.",
          "Maintenance : version 2.5.23, publiée le 18 décembre 2026 d’après les notes de version de l’éditeur.",
          "Licence : selon l’éditeur, le noyau de l’application de bureau est à code fermé et ses extensions sont open source sur GitHub.",
          "Coût : la section tarifs de l’éditeur liste une offre Free à 0 $ avec vos propres clés d’API ou des modèles sur votre ordinateur, des licences à paiement unique dès 59 $ et des offres Cloud dès 4 $ par mois facturés à l’année.",
          "Parties cloud : l’éditeur indique que les modèles Enconvo Cloud, la recherche web, les serveurs MCP distants et Sync utilisent des services en ligne."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a ni installé, ni testé, ni audité Enconvo. Les affirmations sur la confidentialité, la conservation et ce qui reste sur votre ordinateur sont celles de l’éditeur. Les discussions, fichiers et contenus d’écran envoyés à un modèle cloud parviennent à ce fournisseur ; ce qu’il en fait, c’est à vous de le vérifier (pas un conseil juridique)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Enconvo",
        content: [
          "**Enconvo se télécharge sur le site de l’éditeur pour Mac, Windows et Linux ; l’éditeur affirme que le noyau de l’application de bureau est à code fermé.** Des applications compagnons existent pour iPhone (bêta TestFlight) et Android (Google Play et APK)."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[enconvo.com](https://www.enconvo.com)"
          },
          {
            "Élément": "Téléchargements (Mac, Windows, Linux)",
            Lien: "[enconvo.com/download](https://www.enconvo.com/download)"
          },
          {
            "Élément": "Notes de version",
            Lien: "[enconvo.com/changelog](https://www.enconvo.com/changelog)"
          },
          {
            "Élément": "Application compagnon Android",
            Lien: "[enconvo.com/android](https://www.enconvo.com/android)"
          },
          {
            "Élément": "Offres et prix",
            Lien: "[section tarifs d’enconvo.com](https://www.enconvo.com)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[enconvo.com/privacy](https://www.enconvo.com/privacy)"
          },
          {
            "Élément": "Conditions d’utilisation",
            Lien: "[enconvo.com/terms](https://www.enconvo.com/terms)"
          }
        ],
        note: "23, datée du 18 décembre 2026 dans les notes de version de l’éditeur, dernière entrée au moment de la vérification. La page de téléchargement qualifie les versions Windows et Linux de « Newest Beta »."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "Enconvo"
        ],
        rows: [
          {
            Attribut: "Version",
            Enconvo: "2.5.23"
          },
          {
            Attribut: "Dernière mise à jour",
            Enconvo: "Entrée des notes de version du 18 décembre 2026"
          },
          {
            Attribut: "Licence",
            Enconvo: "Code fermé (application de base, selon l’éditeur)"
          },
          {
            Attribut: "Plateformes",
            Enconvo: "Mac, Windows, Linux (pages de l’éditeur)"
          },
          {
            Attribut: "Traitement",
            Enconvo: "Hybride, selon l’éditeur (voir Où vont vos données)"
          },
          {
            Attribut: "Modèles sur votre ordinateur",
            Enconvo: "Ollama, LM Studio, MLX (FAQ de l’éditeur)"
          },
          {
            Attribut: "Prix",
            Enconvo: "Offre Free ; licences dès 59 $ (page de l’éditeur)"
          },
          {
            Attribut: "Éditeur",
            Enconvo: "The Great Lionheart Pte. Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-enconvo",
        title: "Ce que fait Enconvo",
        content: [
          "**Selon son éditeur, Enconvo est un assistant et agent IA natif qui travaille dans les autres applications via des surfaces comme App Sidebar, SmartBar, PopBar et Dynamic Island, en lisant le texte sélectionné ou la fenêtre active pour écrire, dicter, résumer des réunions, interroger une base de connaissances et automatiser des tâches.** L’éditeur cite aussi des agents Computer Use et Browser Use, des plugins et des serveurs MCP via HTTP, SSE ou stdio.",
          "L’éditeur indique qu’Enconvo se connecte à plus de 20 fournisseurs, à vos abonnements ChatGPT, Claude ou Grok existants, à vos propres clés d’API et à des modèles sur votre ordinateur. Ce test porte sur ce qui, selon l’éditeur, tourne sur votre ordinateur et sur ce qui passe par le cloud."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Ce qu’il vous faut",
        content: [
          "**L’éditeur indique qu’Enconvo exige un compte gratuit et cite macOS 14 ou ultérieur, Windows 10 64 bits (version 2004 ou ultérieure) ou Windows 11, ou un Linux 64 bits tel qu’Ubuntu 22.04, Debian 12 ou RHEL 9.** Il ne donne aucun minimum de mémoire, d’espace disque ou de graphique pour exécuter des modèles sur votre ordinateur."
        ],
        columns: [
          "Élément",
          "Selon l’éditeur"
        ],
        rows: [
          {
            "Élément": "Mac",
            "Selon l’éditeur": "macOS 14 ou ultérieur, Apple Silicon et Intel"
          },
          {
            "Élément": "Windows",
            "Selon l’éditeur": "Windows 10 (2004+) et 11, 64 bits"
          },
          {
            "Élément": "Linux",
            "Selon l’éditeur": "Ubuntu 22.04, Debian 12, RHEL 9 ou plus, 64 bits"
          },
          {
            "Élément": "Modèles MLX",
            "Selon l’éditeur": "Mac Apple Silicon"
          },
          {
            "Élément": "Ollama / LM Studio",
            "Selon l’éditeur": "Leurs propres applis ; aucun minimum indiqué"
          },
          {
            "Élément": "Matériel pour les modèles",
            "Selon l’éditeur": "Aucun minimum indiqué"
          }
        ],
        note: "La FAQ de l’éditeur cite Ollama, LM Studio et MLX mais ne dit pas si Enconvo les installe pour vous ni comment les configurer ; consultez la documentation de l’éditeur avant de vous y fier."
      },
      setup: {
        id: "setup",
        title: "Installer Enconvo",
        numberedItems: [
          "Vérifier les prérequis ci-dessous et télécharger l’installateur sur [enconvo.com/download](https://www.enconvo.com/download).",
          "Sur Mac, glisser Enconvo dans Applications ; sur Windows et Linux, lancer l’installateur ou le paquet.",
          "Se connecter avec un compte gratuit.",
          "Pour des modèles sur l’ordinateur, installer Ollama ou LM Studio, ou utiliser MLX sur un Mac Apple Silicon, puis choisir ce modèle dans Enconvo.",
          "N’ajouter une clé d’API que pour les fournisseurs auxquels vous voulez envoyer des données."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Quelles parties utilisent des modèles sur votre ordinateur",
        content: [
          "**Selon la FAQ de l’éditeur, Enconvo fonctionne hors ligne si vous choisissez des modèles exécutés via Ollama, LM Studio ou MLX (Mac Apple Silicon) et la reconnaissance vocale sur l’appareil, l’inférence restant alors sur votre ordinateur.** La même réponse précise que les modèles cloud, la recherche web et les serveurs MCP distants exigent toujours une connexion internet."
        ],
        columns: [
          "Partie",
          "Selon l’éditeur"
        ],
        rows: [
          {
            Partie: "Chat avec modèles de langage",
            "Selon l’éditeur": "Modèles Ollama, LM Studio ou MLX ; cloud en option"
          },
          {
            Partie: "Reconnaissance vocale",
            "Selon l’éditeur": "Modèles sur l’appareil ; dictée cloud aussi"
          },
          {
            Partie: "Base de connaissances",
            "Selon l’éditeur": "Sur votre ordinateur, sauf si Sync est actif"
          },
          {
            Partie: "Modèles Enconvo Cloud",
            "Selon l’éditeur": "En ligne ; consomment des points Cloud"
          },
          {
            Partie: "Recherche web, MCP distants",
            "Selon l’éditeur": "Exigent internet"
          },
          {
            Partie: "Sync",
            "Selon l’éditeur": "Offres payantes uniquement ; en ligne"
          }
        ],
        items: [
          "**Fournisseurs.** La section tarifs de l’éditeur liste « Ollama, LM Studio and MLX, fully offline » comme modèles sur votre ordinateur inclus dans l’offre Free.",
          "**Autres applications.** Selon les notes de la 2.5.23, une page Local LLM montre comment utiliser vos modèles depuis d’autres applications via une API compatible OpenAI et Anthropic, et une option permet à d’autres ordinateurs et téléphones de les utiliser via votre réseau, Tailscale ou un tunnel Cloudflare avec une clé d’API.",
          "**Dictée.** La section tarifs indique que les modèles de dictée sur l’appareil sont gratuits et jamais décomptés des points, tandis que le quota Cloud Fast s’applique à la dictée cloud.",
          "**MCP.** L’éditeur dit que les serveurs MCP peuvent se connecter via HTTP, SSE ou stdio ; il ne dit pas où tournent les serveurs stdio, et les serveurs distants exigent internet."
        ],
        note: "L’éditeur ne dit pas quels modèles fonctionnent bien dans Enconvo. Savoir si Ollama lui-même est de l’IA locale est une autre question, traitée dans le [test d’Ollama](/fr/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Travailler dans l’appli en cours.** Sélectionner du texte ou utiliser la fenêtre active et demander à Enconvo d’écrire ou de reformuler.",
          "**Dicter.** Les modèles de dictée sur l’appareil sont gratuits, selon l’éditeur.",
          "**Réunions.** Résumer des réunions, dans les limites de votre offre.",
          "**Partager vos modèles.** D’après les notes 2.5.23, les servir à d’autres applications via une API compatible OpenAI et Anthropic."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Où vont vos données",
        content: [
          "**Selon la politique de confidentialité de l’éditeur, l’historique des conversations, les sessions de chat, les réglages de plugins, la base de connaissances et les clés d’API saisies sont stockés sur votre appareil et non envoyés à ses serveurs ; ce qui quitte l’appareil dépend du modèle et de la fonction utilisés."
        ],
        items: [
          "Avec votre propre clé d’API, l’éditeur indique qu’Enconvo envoie la requête directement de votre appareil à ce fournisseur.",
          "Pour les modèles Enconvo Cloud intégrés, l’éditeur indique qu’il ne conserve ni prompts ni réponses dans ses bases de données, qu’il garde des journaux opérationnels de courte durée pouvant contenir des parties d’une requête et qu’il les supprime au bout de 7 jours au plus.",
          "L’éditeur affirme ne pas vendre vos données, ne pas afficher de publicité et ne pas utiliser vos contenus pour entraîner des modèles d’IA.",
          "L’éditeur indique que les discussions dans les applications iPhone et Android elles-mêmes sont synchronisées par ses serveurs, chiffrées au repos mais pas de bout en bout, alors que la connexion entre téléphone et ordinateur est chiffrée de bout en bout.",
          "L’éditeur indique que son site utilise Google Analytics et que les applications mobiles utilisent PostHog uniquement si vous activez le partage des données d’usage, désactivé par défaut sur les nouvelles installations."
        ],
        callouts: [
          {
            type: "note",
            text: "Votre responsabilité : les agents Enconvo peuvent lire le texte sélectionné, la fenêtre active et les fichiers que vous autorisez, et les transmettre au modèle choisi. S’il s’agit d’un modèle cloud, le contenu parvient à ce fournisseur. Vérifiez comment chaque fournisseur traite vos données et pensez aux données d’autres personnes dans ce que vous envoyez. Si vous utilisez les résumés de réunions ou les sous-titres, vérifiez si les autres participants doivent consentir à l’enregistrement là où vous vivez. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Offres et prix",
        content: [
          "**Selon la section tarifs de l’éditeur, Free coûte 0 $ « forever » et inclut une IA illimitée avec vos propres clés d’API ou des modèles sur votre ordinateur, avec des limites mensuelles pour les réunions, les sous-titres et Live Talk.** Les prix ont été relevés le 24 décembre 2026 et sont en dollars américains ; la page n’indique ni code de devise ni taxes."
        ],
        columns: [
          "Offre",
          "Prix (USD)",
          "Comprend"
        ],
        rows: [
          {
            Offre: "Free",
            "Prix (USD)": "0 $",
            Comprend: "1 appareil, 5 000 points Cloud uniques"
          },
          {
            Offre: "Licence Standard",
            "Prix (USD)": "59 $ paiement unique",
            Comprend: "2 appareils, 1 an de mises à jour"
          },
          {
            Offre: "Licence Premium",
            "Prix (USD)": "119 $ paiement unique",
            Comprend: "3 appareils, mises à jour à vie"
          },
          {
            Offre: "Licence Teams",
            "Prix (USD)": "159 $ unique, 5 postes",
            Comprend: "+25 $ par poste"
          },
          {
            Offre: "Cloud Starter",
            "Prix (USD)": "4 $/mois, 48 $/an",
            Comprend: "Points Cloud mensuels"
          },
          {
            Offre: "Cloud Plus / Pro",
            "Prix (USD)": "8 $ / 40 $ par mois, annuel",
            Comprend: "Plus de points Cloud, Sync"
          },
          {
            Offre: "Cloud Max",
            "Prix (USD)": "100 $/mois",
            Comprend: "Le plus de points Cloud"
          }
        ],
        note: "L’éditeur indique que les licences incluent une garantie de remboursement de 30 jours, que licences et offres Cloud peuvent se combiner et que les offres Cloud se renouvellent automatiquement hors taxes. Il cite aussi une remise étudiante et des offres pour grandes équipes, non traitées ici. Vérifiez les prix actuels sur la page de l’éditeur avant d’acheter."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Tout attendre hors ligne.** Les modèles cloud, la recherche web, les serveurs MCP distants et Sync exigent internet.",
          "**Croire que le choix du modèle ne change rien à la confidentialité.** Avec un modèle cloud, le texte, la fenêtre ou les fichiers transmis vont chez ce fournisseur.",
          "**Attendre un minimum matériel.** L’éditeur n’en indique aucun ; choisissez des modèles adaptés à votre mémoire.",
          "**Prendre les versions Windows et Linux pour définitives.** La page de téléchargement les qualifie de « Newest Beta »."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les personnes sur Mac, Windows ou Linux qui veulent un assistant pour toutes leurs applications** et la possibilité, selon l’éditeur, de le pointer vers des modèles d’Ollama, LM Studio ou MLX sur leur propre ordinateur.",
          "**Les personnes qui mélangent modèles cloud et modèles avec clé propre** et veulent une seule interface de chat, le flux de données dépendant du modèle choisi.",
          "**Les personnes qui relient des serveurs MCP ou des plugins à un chat IA**, d’après les pages de fonctionnalités de l’éditeur."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites",
        items: [
          "**Configuration des moteurs de modèles.** La FAQ cite Ollama, LM Studio et MLX, mais les étapes et les minimums matériels n’ont pas été vérifiés.",
          "**Versions Windows et Linux.** La page de téléchargement les qualifie de « Newest Beta ».",
          "**Code.** Le noyau de l’application est à code fermé ; son code ne peut pas être inspecté."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Enconvo face aux alternatives",
        columns: [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            App: "Enconvo",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Offre Free ; licences dès 59 $ / fermée",
            "Différence clé": "Agent avec Ollama, LM Studio, MLX et modèles cloud"
          },
          {
            App: "[Raycast](/fr/power-local-llm/raycast-review)",
            Plateformes: "Mac, Windows, iPhone",
            "Prix / licence": "Freemium / fermée",
            "Différence clé": "Lanceur ; modèles Ollama dans son offre Pro"
          },
          {
            App: "[Everywhere](/fr/power-local-llm/everywhere-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Assistant open source qui lit votre fenêtre active à la demande"
          },
          {
            App: "[BoltAI](/fr/power-local-llm/boltai-review)",
            Plateformes: "macOS",
            "Prix / licence": "Freemium / fermée",
            "Différence clé": "Client IA natif pour Mac avec prise en charge d’Ollama"
          }
        ],
        note: "Ce sont des voisins, non des remplaçants à l’identique. Vérifiez le prix, la licence et les plateformes de chaque application sur sa propre page."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Enconvo exécute-t-il des modèles d’IA sur mon ordinateur ?",
            a: "Selon l’éditeur, il le peut : sa FAQ indique qu’Enconvo fonctionne hors ligne si vous choisissez des modèles exécutés via Ollama, LM Studio ou MLX (Mac Apple Silicon) et la reconnaissance vocale sur l’appareil. Les modèles cloud, la recherche web et les serveurs MCP distants exigent internet."
          },
          {
            q: "Mes discussions quittent-elles mon ordinateur ?",
            a: "L’éditeur indique que l’historique des discussions, les bases de connaissances, les réglages et les clés d’API restent sur votre appareil, sauf si vous activez Sync ou appelez un service en ligne, et que les requêtes avec clé propre vont directement au fournisseur choisi. Les modèles Enconvo Cloud et les discussions de l’application mobile passent par ses serveurs, selon l’éditeur."
          },
          {
            q: "Enconvo est-il gratuit ?",
            a: "La section tarifs de l’éditeur liste une offre Free à 0 $ « forever » avec une IA illimitée sur vos propres clés d’API ou des modèles sur votre ordinateur, dans des limites pour les réunions, sous-titres, Live Talk et bases de connaissances. Les licences débutent à 59 $ et les offres Cloud à 4 $ par mois facturés à l’année."
          },
          {
            q: "Les modèles sur mon ordinateur consomment-ils des points Cloud ?",
            a: "L’éditeur indique que l’IA avec clé propre et l’IA locale restent illimitées lorsqu’une licence et une offre Cloud sont combinées, et que les modèles de dictée sur l’appareil ne sont jamais décomptés des points. Les modèles Enconvo Cloud consomment des points."
          },
          {
            q: "D’autres applications peuvent-elles utiliser les modèles qu’Enconvo exécute ?",
            a: "23 disent oui : vos modèles peuvent servir d’autres applications via une API compatible OpenAI et Anthropic, et d’autres ordinateurs et téléphones avec une clé d’API."
          },
          {
            q: "Enconvo prend-il en charge MCP ?",
            a: "L’éditeur dit oui : les serveurs MCP peuvent se connecter via HTTP, SSE ou stdio, et les agents peuvent utiliser des plugins et des skills. Les serveurs distants exigent internet."
          },
          {
            q: "Enconvo est-il de l’IA locale ?",
            a: "Enconvo n’est pas un modèle d’IA. Selon l’éditeur, il peut utiliser des modèles sur votre ordinateur via Ollama, LM Studio ou MLX, tandis que les modèles Enconvo Cloud et certaines fonctions utilisent des services en ligne. C’est pourquoi PromptQuorum le classe comme hybride."
          },
          {
            q: "Enconvo est-il open source ?",
            a: "L’éditeur indique que le noyau de l’application de bureau est à code fermé et que toutes les extensions Enconvo sont open source sur GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Enconvo convient aux utilisateurs de Mac, Windows et Linux qui veulent un assistant de bureau pour toutes leurs applications et la possibilité, selon l’éditeur, d’utiliser des modèles d’Ollama, LM Studio ou MLX sur leur propre ordinateur, les discussions restant sur l’appareil sauf usage de Sync ou d’un service en ligne.",
          "Les réserves : le noyau de l’application est à code fermé, les versions Windows et Linux sont qualifiées de bêta, les modèles cloud, la recherche web et Sync exigent internet, la configuration et les besoins matériels des modèles ne sont pas documentés sur les pages lues."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page d’accueil d’Enconvo](https://www.enconvo.com) — liste des fonctions, section tarifs et FAQ, dont la réponse sur l’usage hors ligne.",
          "[Page de téléchargement](https://www.enconvo.com/download) — plateformes, prérequis et mentions des versions.",
          "[Notes de version 2.5.23](https://www.enconvo.com/changelog/v-2-5-23) — version 2.5.23 du 18 décembre 2026 et l’entrée sur l’API Local LLM.",
          "[Page Android](https://www.enconvo.com/android) — application compagnon et appairage.",
          "[Politique de confidentialité](https://www.enconvo.com/privacy) et [conditions](https://www.enconvo.com/terms) — exploitant, traitement des données, remboursement."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un environnement d’exécution que l’éditeur cite pour les modèles sur votre ordinateur.",
          "[Test de Raycast](/fr/power-local-llm/raycast-review) — un lanceur avec chat IA et prise en charge d’Ollama.",
          "[Test d’Everywhere](/fr/power-local-llm/everywhere-review) — un assistant de bureau open source compatible avec Ollama.",
          "[Agents d’IA locaux avec MCP](/fr/power-local-llm/local-ai-agents-with-mcp)",
          "[Répertoire d’applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/enconvo-review-hero-ja.webp",
    title: "Enconvoレビュー：アプリ内で使える無料AI",
    seoTitle: "Enconvoレビュー：アプリ内で使える無料AI",
    intro: "Enconvoは、Mac、Windows、Linux向けのデスクトップAIアシスタントです。提供元によると、クラウドモデルや自分のAPIキーに加えて、Ollama、LM Studio、MLXが動かすモデルを自分のコンピューター上で使えます。このレビューでは、提供元のページをもとに、コンピューター上で動くとされる部分とクラウドを使う部分を整理します。",
    metaDescription: "Enconvoレビュー：Mac、Windows、Linuxのアプリ内で動くAIアシスタント。Ollama、LM Studio、MLXに対応。Freeプラン、導入手順と料金を解説。",
    twitterDescription: "Enconvoレビュー：Mac、Windows、Linuxのアプリ内で動くAIアシスタント。Ollama、LM Studio、MLXに対応。Freeプラン、導入手順と料金を解説。",
    audience: "インストール前に、Enconvoのどの部分が提供元によるとOllama、LM Studio、MLXのモデルを自分のコンピューター上で使えるのか、何がクラウドに送られるのか、料金はいくらかを知りたいMac、Windows、Linuxのユーザー。",
    readTime: "9分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Enconvo レビュー",
    targetKeywords: [
      "enconvo レビュー",
      "enconvo ollama",
      "enconvo lm studio",
      "enconvo mlx",
      "enconvo 料金",
      "enconvo プライバシー"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Enconvoは、Mac、Windows、Linuxの他のアプリの中で動くAIアシスタントで、Freeプランは自分のAPIキーやPC上のモデルに対応します。** 提供元によると、Ollama、LM Studio、MLX（Apple SiliconのMac）を利用できます。クラウドモデル、ウェブ検索、リモートMCPサーバーにはインターネットが必要です。本体はクローズドソースです（2.5.23、2026年12月18日）。",
    quickAnswerTop: {
      ja: {
        question: "Enconvoは自分のコンピューター上で動くAIモデルを使えますか。",
        answer: "Enconvoは他のアプリの中で動き、提供元によるとFreeプランでPC上のモデルも使えます。提供元によると使えます。FAQには、Ollama、LM Studio、MLX（Apple Silicon搭載Mac）で動かすモデルとデバイス上の音声認識を選べば、Enconvoはオフラインで動作するとあります。クラウドモデル、ウェブ検索、リモートMCPサーバーには引き続きインターネット接続が必要です。",
        bullets: [
          "提供元は、Ollama、LM Studio、MLXを自分のコンピューターで言語モデルを動かす方法として挙げ、推論はそのコンピューター上にとどまると述べています。",
          "2.5.23のリリースノートによると、これらのモデルはOpenAI・Anthropic互換APIを通じて他のアプリに、APIキーを使って他のコンピューターやスマートフォンにも提供できます。",
          "提供元は、内蔵のクラウドモデルはEnconvo Cloudのポイントを消費し、自分のAPIキーでのリクエストは端末からプロバイダーへ直接送られると述べています。",
          "クラウドモデルに送ったデータをプロバイダーがどう扱うかはご自身で確認してください。これは法的助言ではありません。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Enconvoの入手",
        anchor: "get-it"
      },
      {
        label: "一目でわかる要点",
        anchor: "at-a-glance"
      },
      {
        label: "Enconvoでできること",
        anchor: "what-is-enconvo"
      },
      {
        label: "必要なもの",
        anchor: "requirements"
      },
      {
        label: "Enconvoの導入手順",
        anchor: "setup"
      },
      {
        label: "コンピューター上のモデルを使う部分",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "データの行き先",
        anchor: "privacy"
      },
      {
        label: "プランと料金",
        anchor: "pricing"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "限界",
        anchor: "who-should-not-use"
      },
      {
        label: "代替アプリ",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Enconvoは、Mac、Windows、Linux向けのデスクトップAIアシスタントで、提供元によると、Ollama、LM Studio、MLXが動かすモデルを自分のコンピューター上で使えるほか、クラウドモデルや自分のAPIキーも使えます。"
          },
          {
            type: "plain-terms",
            text: "提供元は、コンピューター上のモデルとデバイス上の音声認識を選べばEnconvoはオフラインで動作し、クラウドモデル、ウェブ検索、リモートMCPサーバーにはインターネットが必要だと述べています。"
          }
        ],
        items: [
          "ハイブリッド：提供元によると、モデルは自分のコンピューターまたはクラウドのプロバイダーで動きます。FAQはコンピューター上のモデルとしてOllama、LM Studio、MLX（Apple Silicon搭載Mac）を挙げています。",
          "更新状況：提供元のリリースノートでは2.5.23が2026年12月18日公開。",
          "ライセンス：提供元によると、デスクトップアプリ本体はクローズドソースで、拡張機能はGitHubでオープンソースです。",
          "費用：提供元の料金セクションには、自分のAPIキーまたはコンピューター上のモデルを使うFreeプラン（0ドル）、59ドルからの買い切りライセンス、年払いで月4ドルからのCloudプランが載っています。",
          "クラウドを使う部分：提供元によると、Enconvo Cloudのモデル、ウェブ検索、リモートMCPサーバー、Syncはオンラインサービスを使います。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはEnconvoをインストールも、テストも、監査もしていません。プライバシー、保存期間、コンピューター上に残るものに関する記述は提供元自身の説明です。クラウドモデルに送ったチャット、ファイル、画面の内容はそのプロバイダーに届きます。その扱いはご自身で確認してください（法的助言ではありません）。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Enconvoの入手",
        content: [
          "**Enconvoは提供元のウェブサイトからMac、Windows、Linux向けにダウンロードします。提供元によると、デスクトップアプリ本体はクローズドソースです。** iPhone（TestFlightベータ）とAndroid（Google PlayとAPK）にはコンパニオンアプリがあります。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "ウェブサイト",
            "リンク": "[enconvo.com](https://www.enconvo.com)"
          },
          {
            "項目": "ダウンロード（Mac・Windows・Linux）",
            "リンク": "[enconvo.com/download](https://www.enconvo.com/download)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[enconvo.com/changelog](https://www.enconvo.com/changelog)"
          },
          {
            "項目": "Androidコンパニオンアプリ",
            "リンク": "[enconvo.com/android](https://www.enconvo.com/android)"
          },
          {
            "項目": "プランと料金",
            "リンク": "[enconvo.comの料金セクション](https://www.enconvo.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[enconvo.com/privacy](https://www.enconvo.com/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[enconvo.com/terms](https://www.enconvo.com/terms)"
          }
        ],
        note: "確認したバージョンは2.5.23で、提供元のリリースノートでは2026年12月18日付、確認時点の最新エントリーでした。ダウンロードページはWindows版とLinux版を「Newest Beta」と表示しています。提供元のサイトには日本語版（[enconvo.com/ja](https://www.enconvo.com/ja)）もあります。提供元によると、利用には無料アカウントが必要です。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一目でわかる要点",
        columns: [
          "項目",
          "Enconvo"
        ],
        rows: [
          {
            "項目": "バージョン",
            Enconvo: "2.5.23"
          },
          {
            "項目": "最終更新",
            Enconvo: "2026年12月18日のリリースノート"
          },
          {
            "項目": "ライセンス",
            Enconvo: "クローズド（本体、提供元による）"
          },
          {
            "項目": "対応プラットフォーム",
            Enconvo: "Mac、Windows、Linux（提供元のページ）"
          },
          {
            "項目": "処理場所",
            Enconvo: "ハイブリッド（提供元による、データの行き先参照）"
          },
          {
            "項目": "PC上のモデル",
            Enconvo: "Ollama、LM Studio、MLX（提供元のFAQ）"
          },
          {
            "項目": "価格",
            Enconvo: "Freeプラン、ライセンス59ドルから（提供元のページ）"
          },
          {
            "項目": "提供元",
            Enconvo: "The Great Lionheart Pte. Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-enconvo",
        title: "Enconvoでできること",
        content: [
          "**提供元によると、EnconvoはネイティブのAIアシスタント兼エージェントで、App Sidebar、SmartBar、PopBar、Dynamic Islandといった画面から他のアプリの中で動作し、選択したテキストやアクティブなウィンドウを読み取って、文章作成、音声入力、会議の要約、ナレッジベース検索、作業の自動化を行います。** 提供元はほかに、Computer UseとBrowser Useのエージェント、プラグイン、HTTP・SSE・stdio経由のMCPサーバーも挙げています。",
          "提供元によると、Enconvoは20以上のプロバイダー、既存のChatGPT・Claude・Grokの契約、自分のAPIキー、そしてコンピューター上のモデルに接続します。このレビューでは、提供元の説明でコンピューター上で動く部分とクラウドを使う部分を扱います。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要なもの",
        content: [
          "**提供元によると、Enconvoには無料アカウントが必要で、対応環境はmacOS 14以降、64ビットのWindows 10（バージョン2004以降）またはWindows 11、Ubuntu 22.04・Debian 12・RHEL 9などの64ビットLinuxです。** コンピューター上でモデルを動かすためのメモリ、ストレージ、グラフィックスの最低要件は示されていません。"
        ],
        columns: [
          "項目",
          "提供元の説明"
        ],
        rows: [
          {
            "項目": "Mac",
            "提供元の説明": "macOS 14以降、Apple SiliconとIntel"
          },
          {
            "項目": "Windows",
            "提供元の説明": "64ビットのWindows 10（2004以降）と11"
          },
          {
            "項目": "Linux",
            "提供元の説明": "64ビットのUbuntu 22.04、Debian 12、RHEL 9以降"
          },
          {
            "項目": "MLXモデル",
            "提供元の説明": "Apple Silicon搭載Mac"
          },
          {
            "項目": "Ollama / LM Studio",
            "提供元の説明": "各自のアプリ。最低要件の記載なし"
          },
          {
            "項目": "モデル用ハードウェア",
            "提供元の説明": "最低要件の記載なし"
          }
        ],
        note: "提供元のFAQはOllama、LM Studio、MLXを挙げていますが、Enconvoがそれらをインストールしてくれるのか、どう設定するのかは書かれていません。頼る前に提供元のドキュメントを確認してください。"
      },
      setup: {
        id: "setup",
        title: "Enconvoの導入手順",
        numberedItems: [
          "下の要件を確認し、[enconvo.com/download](https://www.enconvo.com/download)から自分のOS向けのインストーラーを入手します。",
          "MacはEnconvoを「アプリケーション」へドラッグし、WindowsとLinuxはインストーラーかパッケージを実行します。",
          "無料アカウントでサインインします。",
          "PC上のモデルを使うにはOllamaかLM Studioを入れるか、Apple SiliconのMacでMLXを使い、Enconvoでそのモデルを選びます。",
          "APIキーは、データを送ってよい提供元の分だけ登録します。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "コンピューター上のモデルを使う部分",
        content: [
          "**提供元のFAQによると、Ollama、LM Studio、MLX（Apple Silicon搭載Mac）で動かすモデルとデバイス上の音声認識を選べば、Enconvoはオフラインで動作し、推論は自分のコンピューター上にとどまります。** 同じ回答は、クラウドモデル、ウェブ検索、リモートMCPサーバーには引き続きインターネット接続が必要だと述べています。"
        ],
        columns: [
          "部分",
          "提供元の説明"
        ],
        rows: [
          {
            "部分": "言語モデルとのチャット",
            "提供元の説明": "Ollama・LM Studio・MLXのモデル。クラウドも可"
          },
          {
            "部分": "音声認識",
            "提供元の説明": "デバイス上のモデル。クラウド音声入力も"
          },
          {
            "部分": "ナレッジベース",
            "提供元の説明": "Syncを使わない限りPC上に保存"
          },
          {
            "部分": "Enconvo Cloudのモデル",
            "提供元の説明": "オンライン。Cloudポイントを消費"
          },
          {
            "部分": "ウェブ検索、リモートMCP",
            "提供元の説明": "インターネットが必要"
          },
          {
            "部分": "Sync",
            "提供元の説明": "有料プランのみ。オンライン"
          }
        ],
        items: [
          "**プロバイダー。** 提供元の料金セクションは、Freeプランに含まれるコンピューター上のモデルとして「Ollama, LM Studio and MLX, fully offline」を挙げています。",
          "**他のアプリ。** 2.5.23のリリースノートによると、Local LLMのページでOpenAI・Anthropic互換APIを通じて他のアプリからモデルを使う方法が示され、ネットワーク、Tailscale、CloudflareトンネルとAPIキーを使って他のコンピューターやスマートフォンからも使えるオプションがあります。",
          "**音声入力。** 料金セクションによると、デバイス上の音声入力モデルは無料でポイントに数えられず、Cloud Fastの枠はクラウド音声入力に適用されます。",
          "**MCP。** 提供元は、MCPサーバーはHTTP、SSE、stdioで接続できると述べています。stdioサーバーがどこで動くかは書かれておらず、リモートサーバーにはインターネットが必要です。"
        ],
        note: "どのモデルがEnconvoでうまく動くかは提供元に記載がありません。Ollama自体がローカルAIかどうかは別の問題で、[Ollamaレビュー](/ja/power-local-llm/ollama-review)で扱っています。"
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "**使用中のアプリで作業。** テキストを選ぶか現在のウィンドウを使い、執筆や書き直しを頼みます。",
          "**音声入力。** 提供元によると、端末上の音声入力モデルは無料です。",
          "**会議。** プランの範囲内で会議を要約します。",
          "**モデルの共有。** 2.5.23のリリースノートによると、OpenAIとAnthropic互換のAPIで他のアプリに提供できます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの行き先",
        content: [
          "**提供元のプライバシーポリシーによると、会話履歴、チャットセッション、プラグイン設定、ナレッジベース、入力したAPIキーは端末に保存され、同社のサーバーにはアップロードされません。端末の外に出るものは、使うモデルと機能によって異なります。**"
        ],
        items: [
          "自分のAPIキーを使う場合、提供元によるとEnconvoはリクエストを端末からそのプロバイダーへ直接送ります。",
          "内蔵のEnconvo Cloudモデルについて、提供元はプロンプトや応答をデータベースに保存せず、リクエストの一部を含みうる短期の運用ログを残し、最長7日で削除すると述べています。",
          "提供元は、データを販売せず、広告も表示せず、コンテンツをAIモデルの学習に使わないと述べています。",
          "提供元によると、iPhoneとAndroidのアプリ内のチャットは同社サーバー経由で同期され、保存時に暗号化されますがエンドツーエンド暗号化ではありません。スマートフォンとコンピューターの間の接続はエンドツーエンド暗号化されています。",
          "提供元は、ウェブサイトはGoogle Analyticsを使い、スマートフォンアプリは利用状況の共有をオンにした場合のみPostHogを使うと述べています。新規インストールでは初期設定でオフです。"
        ],
        callouts: [
          {
            type: "note",
            text: "ご自身の責任：Enconvoのエージェントは、選択したテキスト、アクティブなウィンドウ、許可したファイルを読み取り、選んだモデルに渡すことができます。それがクラウドモデルなら、内容はそのプロバイダーに届きます。各プロバイダーのデータの扱いを確認し、送る内容に含まれる他人のデータにも注意してください。会議の要約や字幕を使う場合は、お住まいの地域で他の参加者の同意が必要か確認してください。これは法的助言ではありません。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "プランと料金",
        content: [
          "**提供元の料金セクションによると、Freeは「forever」0ドルで、自分のAPIキーまたはコンピューター上のモデルでのAI利用は無制限ですが、会議、字幕、Live Talkには月ごとの上限があります。** 料金は2026年12月24日に確認し、米ドル表記です。ページに通貨コードや税の記載はありません。"
        ],
        columns: [
          "プラン",
          "価格（USD）",
          "内容"
        ],
        rows: [
          {
            "プラン": "Free",
            "価格（USD）": "0ドル",
            "内容": "1台、初回限りの5,000 Cloudポイント"
          },
          {
            "プラン": "Standardライセンス",
            "価格（USD）": "59ドル（買い切り）",
            "内容": "2台、1年間のアップデート"
          },
          {
            "プラン": "Premiumライセンス",
            "価格（USD）": "119ドル（買い切り）",
            "内容": "3台、アップデート無期限"
          },
          {
            "プラン": "Teamsライセンス",
            "価格（USD）": "159ドル（買い切り・5席）",
            "内容": "1席追加ごとに+25ドル"
          },
          {
            "プラン": "Cloud Starter",
            "価格（USD）": "月4ドル（年48ドル）",
            "内容": "毎月のCloudポイント"
          },
          {
            "プラン": "Cloud Plus / Pro",
            "価格（USD）": "月8ドル / 40ドル（年払い）",
            "内容": "より多いポイント、Sync"
          },
          {
            "プラン": "Cloud Max",
            "価格（USD）": "月100ドル",
            "内容": "最も多いCloudポイント"
          }
        ],
        note: "提供元によると、ライセンスには30日間の返金保証があり、ライセンスとCloudプランは組み合わせられ、Cloudプランは税別で自動更新されます。学生割引や大規模チーム向けの案内もありますが、ここでは扱いません。購入前に提供元のページで最新の価格をご確認ください。"
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**すべてオフラインで動くと思う。** クラウドモデル、ウェブ検索、リモートMCPサーバー、Syncにはインターネットが必要です。",
          "**モデル選びはプライバシーに関係ないと思う。** クラウドモデルでは、渡した文章、画面内容、ファイルがその提供元に送られます。",
          "**必要ハードウェアの明記を期待する。** 提供元は示していないため、メモリに合うモデルを選びます。",
          "**WindowsとLinux版を完成版と考える。** ダウンロードページでは「Newest Beta」と表示されています。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**Mac、Windows、Linuxで、すべてのアプリにまたがるアシスタントを使いたい人。** 提供元によれば、自分のコンピューター上のOllama、LM Studio、MLXのモデルにつなぐこともできます。",
          "**クラウドモデルと自分のAPIキーのモデルを併用し、チャットの窓口を一つにしたい人。** データの流れは選んだモデルによって変わります。",
          "**MCPサーバーやプラグインをAIチャットにつなぎたい人。** 提供元の機能ページによります。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "限界",
        items: [
          "**モデル実行ソフトの設定。** FAQはOllama、LM Studio、MLXを挙げていますが、手順とハードウェアの最低要件は確認していません。",
          "**WindowsとLinuxのビルド。** ダウンロードページは「Newest Beta」と表示しています。",
          "**コード。** 本体はクローズドソースのため、コードを確認できません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Enconvoと代替アプリの比較",
        columns: [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "Enconvo",
            "対応OS": "Mac、Windows、Linux",
            "価格 / ライセンス": "Freeプラン、59ドルから / クローズド",
            "主な違い": "Ollama・LM Studio・MLXとクラウドモデルを使うエージェント"
          },
          {
            "アプリ": "[Raycast](/ja/power-local-llm/raycast-review)",
            "対応OS": "Mac、Windows、iPhone",
            "価格 / ライセンス": "フリーミアム / クローズド",
            "主な違い": "ランチャー。ProプランでOllamaモデルを利用"
          },
          {
            "アプリ": "[Everywhere](/ja/power-local-llm/everywhere-review)",
            "対応OS": "Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / AGPL-3.0",
            "主な違い": "必要なときだけアクティブなウィンドウを読むオープンソースのアシスタント"
          },
          {
            "アプリ": "[BoltAI](/ja/power-local-llm/boltai-review)",
            "対応OS": "macOS",
            "価格 / ライセンス": "フリーミアム / クローズド",
            "主な違い": "Ollama対応のネイティブMac用AIクライアント"
          }
        ],
        note: "これらは隣接するアプリであり、そのまま置き換えられるものではありません。各アプリの最新の価格、ライセンス、対応OSは公式ページでご確認ください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "EnconvoはAIモデルを自分のコンピューターで動かしますか。",
            a: "提供元によると動かせます。FAQには、Ollama、LM Studio、MLX（Apple Silicon搭載Mac）で動かすモデルとデバイス上の音声認識を選べばオフラインで動作するとあります。クラウドモデル、ウェブ検索、リモートMCPサーバーにはインターネットが必要です。"
          },
          {
            q: "チャットは自分のコンピューターの外に出ますか。",
            a: "提供元は、Syncを有効にしたりオンラインサービスを呼び出したりしない限り、チャット履歴、ナレッジベース、設定、APIキーは端末に残り、自分のキーでのリクエストは選んだプロバイダーへ直接送られると述べています。Enconvo Cloudのモデルとスマートフォンアプリ内のチャットは、提供元によると同社のサーバーを使います。"
          },
          {
            q: "Enconvoは無料ですか。",
            a: "提供元の料金セクションには、自分のAPIキーまたはコンピューター上のモデルでAIを無制限に使えるFreeプランが「forever」0ドルで載っています。会議、字幕、Live Talk、ナレッジベースには上限があります。ライセンスは59ドルから、Cloudプランは年払いで月4ドルからです。"
          },
          {
            q: "コンピューター上のモデルはCloudポイントを消費しますか。",
            a: "提供元は、ライセンスとCloudプランを組み合わせても自分のキーとローカルAIは無制限のままで、デバイス上の音声入力モデルはポイントに数えられないと述べています。Enconvo Cloudのモデルはポイントを消費します。"
          },
          {
            q: "他のアプリはEnconvoが動かすモデルを使えますか。",
            a: "2.5.23のリリースノートによると使えます。モデルをOpenAI・Anthropic互換APIで他のアプリに、APIキーを使って他のコンピューターやスマートフォンにも提供できます。"
          },
          {
            q: "EnconvoはMCPに対応していますか。",
            a: "提供元は対応していると述べています。MCPサーバーはHTTP、SSE、stdioで接続でき、エージェントはプラグインやスキルを使えます。リモートサーバーにはインターネットが必要です。"
          },
          {
            q: "EnconvoはローカルAIですか。",
            a: "EnconvoはAIモデルそのものではありません。提供元によると、Ollama、LM Studio、MLX経由でコンピューター上のモデルを使えますが、Enconvo Cloudのモデルや一部の機能はオンラインサービスを使います。そのためPromptQuorumはハイブリッドに分類しています。"
          },
          {
            q: "Enconvoはオープンソースですか。",
            a: "提供元は、デスクトップアプリ本体はクローズドソースで、Enconvoの拡張機能はすべてGitHubでオープンソースだと述べています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "Enconvoは、すべてのアプリで使えるデスクトップアシスタントを求め、提供元によればOllama、LM Studio、MLXのモデルを自分のコンピューター上で使える選択肢も欲しい、Mac、Windows、Linuxのユーザーに向いています。Syncやオンラインサービスを使わない限り、チャットは端末に残ります。",
          "留保点：本体がクローズドソースであること、WindowsとLinuxのビルドがベータ表示であること、クラウドモデル、ウェブ検索、Syncにはインターネットが必要なこと、モデルの設定とハードウェア要件が読んだページに記載されていないこと。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Enconvoのホームページ](https://www.enconvo.com) — 機能一覧、料金セクション、オフライン利用に関する回答を含むFAQ。",
          "[ダウンロードページ](https://www.enconvo.com/download) — 対応プラットフォーム、要件、ビルド表示。",
          "[リリースノート2.5.23](https://www.enconvo.com/changelog/v-2-5-23) — 2026年12月18日のバージョン2.5.23とLocal LLM APIのエントリー。",
          "[Androidページ](https://www.enconvo.com/android) — コンパニオンアプリとペアリング。",
          "[プライバシーポリシー](https://www.enconvo.com/privacy)と[利用規約](https://www.enconvo.com/terms) — 運営者、データの扱い、返金。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 提供元がコンピューター上のモデル用に挙げる実行環境。",
          "[Raycastレビュー](/ja/power-local-llm/raycast-review) — AIチャットとOllama対応のランチャー。",
          "[Everywhereレビュー](/ja/power-local-llm/everywhere-review) — Ollama対応のオープンソースのデスクトップアシスタント。",
          "[MCPで使うローカルAIエージェント](/ja/power-local-llm/local-ai-agents-with-mcp)",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/enconvo-review-hero-pt.webp",
    title: "Análise do Enconvo: assistente grátis dentro dos apps",
    seoTitle: "Análise do Enconvo: assistente grátis dentro dos apps",
    intro: "O Enconvo é um assistente de IA para desktop em Mac, Windows e Linux que, segundo o fabricante, pode usar modelos servidos pelo Ollama, LM Studio ou MLX no seu próprio computador, ao lado de modelos na nuvem e das suas próprias chaves de API. Esta análise mostra, com base nas páginas do fabricante, o que ele diz rodar no computador e o que usa a nuvem.",
    metaDescription: "Análise do Enconvo: um assistente nos apps de Mac, Windows e Linux com modelos do Ollama, LM Studio ou MLX. Plano Free, instalação e preços.",
    twitterDescription: "Análise do Enconvo: um assistente nos apps de Mac, Windows e Linux com modelos do Ollama, LM Studio ou MLX. Plano Free, instalação e preços.",
    audience: "Usuários de Mac, Windows e Linux que querem saber, antes de instalar, quais partes do Enconvo, segundo o fabricante, podem usar modelos do Ollama, LM Studio ou MLX no próprio computador, o que ainda vai para a nuvem e quanto custam os planos.",
    readTime: "9 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Enconvo",
    targetKeywords: [
      "análise enconvo",
      "enconvo ollama",
      "enconvo lm studio",
      "enconvo mlx",
      "enconvo preço",
      "enconvo privacidade"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**O Enconvo é um assistente de IA que trabalha dentro dos seus outros apps no Mac, Windows e Linux, e o plano Free cobre suas chaves de API ou modelos no seu computador.** Segundo o fabricante, ele usa Ollama, LM Studio ou MLX (Macs com Apple Silicon); modelos na nuvem, busca na web e servidores MCP remotos precisam de internet. O núcleo é de código fechado (versão 2.5.23, 18 de dezembro de 2026).",
    quickAnswerTop: {
      pt: {
        question: "O Enconvo pode usar modelos de IA que rodam no meu próprio computador?",
        answer: "O Enconvo trabalha dentro dos seus outros apps e, segundo o fabricante, o plano Free cobre modelos no seu computador. Segundo o fabricante, sim: o FAQ diz que o Enconvo funciona offline quando você escolhe modelos executados pelo Ollama, LM Studio ou MLX (Macs com Apple Silicon) e o reconhecimento de voz no dispositivo. Modelos na nuvem, busca na web e servidores MCP remotos continuam precisando de internet.",
        bullets: [
          "O fabricante cita Ollama, LM Studio e MLX como formas de rodar modelos de linguagem no seu computador e diz que a inferência fica nesse computador.",
          "Segundo as notas da versão 2.5.23, esses modelos também podem atender outros apps por uma API compatível com OpenAI e Anthropic, e outros computadores e celulares com uma chave de API.",
          "O fabricante diz que os modelos na nuvem integrados consomem pontos do Enconvo Cloud e que solicitações com a sua própria chave de API vão direto do seu dispositivo ao provedor.",
          "O que um provedor faz com os dados que você envia a um modelo na nuvem é algo que você deve verificar; isto não é aconselhamento jurídico."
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
        label: "Obter o Enconvo",
        anchor: "get-it"
      },
      {
        label: "Resumo rápido",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Enconvo faz",
        anchor: "what-is-enconvo"
      },
      {
        label: "O que você precisa",
        anchor: "requirements"
      },
      {
        label: "Como instalar o Enconvo",
        anchor: "setup"
      },
      {
        label: "Quais partes usam modelos no seu computador",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Para onde vão seus dados",
        anchor: "privacy"
      },
      {
        label: "Planos e preços",
        anchor: "pricing"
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
        label: "Limites",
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
            text: "O Enconvo é um assistente de IA para desktop em Mac, Windows e Linux que, segundo o fabricante, pode usar modelos servidos pelo Ollama, LM Studio ou MLX no seu próprio computador, além de modelos na nuvem e das suas próprias chaves de API."
          },
          {
            type: "plain-terms",
            text: "O fabricante diz que o Enconvo funciona offline quando você escolhe modelos no seu computador e reconhecimento de voz no dispositivo, enquanto modelos na nuvem, busca na web e servidores MCP remotos precisam de internet."
          }
        ],
        items: [
          "Híbrido: segundo o fabricante, os modelos rodam no seu computador ou em provedores na nuvem; o FAQ cita Ollama, LM Studio e MLX (Macs com Apple Silicon) para modelos no seu computador.",
          "Manutenção: versão 2.5.23, lançada em 18 de dezembro de 2026 segundo as notas de versão do fabricante.",
          "Licença: segundo o fabricante, o núcleo do app para desktop é de código fechado e as extensões são de código aberto no GitHub.",
          "Custo: a seção de preços do fabricante lista um plano Free por US$ 0 com suas próprias chaves de API ou modelos no seu computador, licenças únicas a partir de USD 59 e planos Cloud a partir de US$ 4 por mês cobrados anualmente.",
          "Partes na nuvem: o fabricante diz que os modelos do Enconvo Cloud, a busca na web, os servidores MCP remotos e o Sync usam serviços online."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não instalou, testou nem auditou o Enconvo. As afirmações sobre privacidade, retenção e o que fica no seu computador são do fabricante. Chats, arquivos e conteúdo de tela que você envia a um modelo na nuvem chegam a esse provedor; o que ele faz com isso é algo que você deve verificar (não é aconselhamento jurídico)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Enconvo",
        content: [
          "**O Enconvo é baixado do site do fabricante para Mac, Windows e Linux; o fabricante diz que o núcleo do app para desktop é de código fechado.** Existem apps complementares para iPhone (beta no TestFlight) e Android (Google Play e APK)."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[enconvo.com](https://www.enconvo.com)"
          },
          {
            Item: "Downloads (Mac, Windows, Linux)",
            Link: "[enconvo.com/download](https://www.enconvo.com/download)"
          },
          {
            Item: "Notas de versão",
            Link: "[enconvo.com/changelog](https://www.enconvo.com/changelog)"
          },
          {
            Item: "App complementar para Android",
            Link: "[enconvo.com/android](https://www.enconvo.com/android)"
          },
          {
            Item: "Planos e preços",
            Link: "[seção de preços do enconvo.com](https://www.enconvo.com)"
          },
          {
            Item: "Política de privacidade",
            Link: "[enconvo.com/privacy](https://www.enconvo.com/privacy)"
          },
          {
            Item: "Termos de serviço",
            Link: "[enconvo.com/terms](https://www.enconvo.com/terms)"
          }
        ],
        note: "23, datada de 18 de dezembro de 2026 nas notas de versão do fabricante, a entrada mais recente no momento da verificação. A página de download rotula as versões para Windows e Linux como \"Newest Beta\"."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Resumo rápido",
        columns: [
          "Atributo",
          "Enconvo"
        ],
        rows: [
          {
            Atributo: "Versão",
            Enconvo: "2.5.23"
          },
          {
            Atributo: "Última atualização",
            Enconvo: "Entrada das notas de versão de 18 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Enconvo: "Código fechado (app base, segundo o fabricante)"
          },
          {
            Atributo: "Plataformas",
            Enconvo: "Mac, Windows, Linux (páginas do fabricante)"
          },
          {
            Atributo: "Processamento",
            Enconvo: "Híbrido, segundo o fabricante (veja Para onde vão seus dados)"
          },
          {
            Atributo: "Modelos no seu computador",
            Enconvo: "Ollama, LM Studio, MLX (FAQ do fabricante)"
          },
          {
            Atributo: "Preço",
            Enconvo: "Plano Free; licenças a partir de USD 59 (página do fabricante)"
          },
          {
            Atributo: "Fabricante",
            Enconvo: "The Great Lionheart Pte. Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-enconvo",
        title: "O que o Enconvo faz",
        content: [
          "**Segundo o fabricante, o Enconvo é um assistente e agente de IA nativo que trabalha dentro de outros apps por meio de superfícies como App Sidebar, SmartBar, PopBar e Dynamic Island, lendo o texto selecionado ou a janela ativa para escrever, ditar, resumir reuniões, pesquisar uma base de conhecimento e automatizar tarefas.** O fabricante também cita agentes de Computer Use e Browser Use, plugins e servidores MCP por HTTP, SSE ou stdio.",
          "O fabricante diz que o Enconvo se conecta a mais de 20 provedores, às suas assinaturas existentes de ChatGPT, Claude ou Grok, às suas próprias chaves de API e a modelos no seu computador. Esta análise cobre o que, segundo o fabricante, roda no seu computador e o que usa a nuvem."
        ]
      },
      requirements: {
        id: "requirements",
        title: "O que você precisa",
        content: [
          "**O fabricante diz que o Enconvo exige uma conta gratuita e lista macOS 14 ou posterior, Windows 10 de 64 bits (versão 2004 ou posterior) ou Windows 11, ou um Linux de 64 bits como Ubuntu 22.04, Debian 12 ou RHEL 9.** Ele não informa mínimo de memória, disco ou placa de vídeo para rodar modelos no seu computador."
        ],
        columns: [
          "Item",
          "Segundo o fabricante"
        ],
        rows: [
          {
            Item: "Mac",
            "Segundo o fabricante": "macOS 14 ou posterior, Apple Silicon e Intel"
          },
          {
            Item: "Windows",
            "Segundo o fabricante": "Windows 10 (2004+) e 11 de 64 bits"
          },
          {
            Item: "Linux",
            "Segundo o fabricante": "Ubuntu 22.04, Debian 12, RHEL 9 ou mais novo, 64 bits"
          },
          {
            Item: "Modelos MLX",
            "Segundo o fabricante": "Macs com Apple Silicon"
          },
          {
            Item: "Ollama / LM Studio",
            "Segundo o fabricante": "Apps próprios; sem mínimos informados"
          },
          {
            Item: "Hardware para modelos",
            "Segundo o fabricante": "Sem mínimo informado"
          }
        ],
        note: "O FAQ do fabricante cita Ollama, LM Studio e MLX, mas não diz se o Enconvo os instala para você nem como configurá-los; consulte a documentação do fabricante antes de depender disso."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Enconvo",
        numberedItems: [
          "Confira os requisitos abaixo e baixe o instalador em [enconvo.com/download](https://www.enconvo.com/download).",
          "No Mac, arraste o Enconvo para Aplicativos; no Windows e Linux, execute o instalador ou o pacote.",
          "Entre com uma conta gratuita.",
          "Para modelos no computador, instale o Ollama ou o LM Studio, ou use MLX em um Mac com Apple Silicon, e escolha esse modelo no Enconvo.",
          "Adicione uma chave de API apenas para provedores aos quais quer enviar dados."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Quais partes usam modelos no seu computador",
        content: [
          "**Segundo o FAQ do fabricante, o Enconvo funciona offline quando você escolhe modelos executados pelo Ollama, LM Studio ou MLX (Macs com Apple Silicon) e o reconhecimento de voz no dispositivo, e a inferência fica no seu computador.** A mesma resposta diz que modelos na nuvem, busca na web e servidores MCP remotos continuam exigindo conexão com a internet."
        ],
        columns: [
          "Parte",
          "Segundo o fabricante"
        ],
        rows: [
          {
            Parte: "Chat com modelos de linguagem",
            "Segundo o fabricante": "Modelos Ollama, LM Studio ou MLX; nuvem opcional"
          },
          {
            Parte: "Reconhecimento de voz",
            "Segundo o fabricante": "Modelos no dispositivo; ditado na nuvem também"
          },
          {
            Parte: "Base de conhecimento",
            "Segundo o fabricante": "No seu computador, salvo com Sync ativo"
          },
          {
            Parte: "Modelos do Enconvo Cloud",
            "Segundo o fabricante": "Online; consomem pontos Cloud"
          },
          {
            Parte: "Busca na web, MCP remotos",
            "Segundo o fabricante": "Precisam de internet"
          },
          {
            Parte: "Sync",
            "Segundo o fabricante": "Só em planos pagos; online"
          }
        ],
        items: [
          "**Provedores.** A seção de preços do fabricante lista \"Ollama, LM Studio and MLX, fully offline\" como modelos no seu computador incluídos no plano Free.",
          "**Outros apps.** Segundo as notas da 2.5.23, uma página Local LLM mostra como usar seus modelos em outros apps por uma API compatível com OpenAI e Anthropic, e uma opção permite que outros computadores e celulares os usem pela sua rede, Tailscale ou um túnel Cloudflare com chave de API.",
          "**Ditado.** A seção de preços diz que os modelos de ditado no dispositivo são gratuitos e nunca contam nos pontos, enquanto a cota Cloud Fast vale para o ditado na nuvem.",
          "**MCP.** O fabricante diz que servidores MCP podem se conectar por HTTP, SSE ou stdio; ele não diz onde os servidores stdio rodam, e os remotos precisam de internet."
        ],
        note: "O fabricante não diz quais modelos funcionam bem no Enconvo. Se o próprio Ollama é IA local é outra questão, tratada na [análise do Ollama](/pt/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Trabalhar no app atual.** Selecione texto ou use a janela ativa e peça ao Enconvo para escrever ou reescrever.",
          "**Ditar.** Os modelos de ditado no aparelho são gratuitos, segundo o fabricante.",
          "**Reuniões.** Resuma reuniões dentro dos limites do seu plano.",
          "**Compartilhar modelos.** Segundo as notas 2.5.23, sirva-os a outros apps por uma API compatível com OpenAI e Anthropic."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Para onde vão seus dados",
        content: [
          "**Segundo a política de privacidade do fabricante, o histórico de conversas, as sessões de chat, as configurações de plugins, a base de conhecimento e as chaves de API que você informa ficam armazenados no seu dispositivo e não são enviados aos servidores dele; o que sai do dispositivo depende do modelo e do recurso que você usa."
        ],
        items: [
          "Com a sua própria chave de API, o fabricante diz que o Enconvo envia a solicitação direto do seu dispositivo ao provedor.",
          "Nos modelos integrados do Enconvo Cloud, o fabricante diz que não guarda prompts nem respostas em seus bancos de dados, mantém registros operacionais de curta duração que podem incluir partes de uma solicitação e os apaga após no máximo 7 dias.",
          "O fabricante diz que não vende seus dados, não exibe anúncios e não usa seu conteúdo para treinar modelos de IA.",
          "O fabricante diz que os chats nos próprios apps de iPhone e Android são sincronizados pelos servidores dele, criptografados em repouso mas sem criptografia de ponta a ponta, enquanto a conexão entre celular e computador tem criptografia de ponta a ponta.",
          "O fabricante diz que o site usa o Google Analytics e que os apps de celular usam o PostHog só se você ativar o compartilhamento de dados de uso, desativado por padrão em novas instalações."
        ],
        callouts: [
          {
            type: "note",
            text: "Sua responsabilidade: os agentes do Enconvo podem ler o texto selecionado, a janela ativa e os arquivos que você permitir e passá-los ao modelo escolhido. Se for um modelo na nuvem, o conteúdo chega a esse provedor. Verifique como cada provedor trata seus dados e pense nos dados de outras pessoas no que você envia. Se usar resumos de reuniões ou legendas, verifique se os outros participantes precisam consentir com a gravação onde você mora. Isto não é aconselhamento jurídico."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Planos e preços",
        content: [
          "**Segundo a seção de preços do fabricante, o Free custa US$ 0 \"forever\" e inclui IA ilimitada com suas próprias chaves de API ou modelos no seu computador, com limites mensais para reuniões, legendas e Live Talk.** Os preços foram lidos em 24 de dezembro de 2026 e aparecem em dólares americanos; a página não informa código de moeda nem impostos."
        ],
        columns: [
          "Plano",
          "Preço (USD)",
          "Inclui"
        ],
        rows: [
          {
            Plano: "Free",
            "Preço (USD)": "US$ 0",
            Inclui: "1 dispositivo, 5.000 pontos Cloud únicos"
          },
          {
            Plano: "Licença Standard",
            "Preço (USD)": "USD 59 pagamento único",
            Inclui: "2 dispositivos, 1 ano de atualizações"
          },
          {
            Plano: "Licença Premium",
            "Preço (USD)": "US$ 119 pagamento único",
            Inclui: "3 dispositivos, atualizações vitalícias"
          },
          {
            Plano: "Licença Teams",
            "Preço (USD)": "US$ 159 único, 5 vagas",
            Inclui: "+US$ 25 por vaga"
          },
          {
            Plano: "Cloud Starter",
            "Preço (USD)": "US$ 4/mês, US$ 48/ano",
            Inclui: "Pontos Cloud mensais"
          },
          {
            Plano: "Cloud Plus / Pro",
            "Preço (USD)": "US$ 8 / 40 por mês, anual",
            Inclui: "Mais pontos Cloud, Sync"
          },
          {
            Plano: "Cloud Max",
            "Preço (USD)": "US$ 100/mês",
            Inclui: "Mais pontos Cloud"
          }
        ],
        note: "O fabricante diz que as licenças incluem garantia de reembolso de 30 dias, que licenças e planos Cloud podem ser combinados e que os planos Cloud renovam automaticamente, mais impostos. Ele também cita desconto para estudantes e ofertas para equipes maiores, não tratados aqui. Confirme os preços atuais na página do fabricante antes de comprar."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar tudo offline.** Modelos na nuvem, busca na web, servidores MCP remotos e Sync precisam de internet.",
          "**Achar que o modelo escolhido não afeta a privacidade.** Com um modelo na nuvem, texto, janela ou arquivos vão para aquele provedor.",
          "**Esperar um mínimo de hardware.** O fabricante não informa nenhum; ajuste os modelos à sua memória.",
          "**Tratar as versões de Windows e Linux como finais.** A página de download as chama de “Newest Beta”."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Pessoas com Mac, Windows ou Linux que querem um assistente em todos os apps** e a opção, segundo o fabricante, de apontá-lo para modelos do Ollama, LM Studio ou MLX no próprio computador.",
          "**Pessoas que misturam modelos na nuvem e com chave própria** e querem uma única interface de chat, com o fluxo de dados dependendo do modelo escolhido.",
          "**Pessoas que conectam servidores MCP ou plugins a um chat de IA**, segundo as páginas de recursos do fabricante."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites",
        items: [
          "**Configuração dos executores de modelos.** O FAQ cita Ollama, LM Studio e MLX, mas os passos e os mínimos de hardware não foram verificados.",
          "**Versões para Windows e Linux.** A página de download as rotula como \"Newest Beta\".",
          "**Código.** O núcleo do app é de código fechado, então seu código não pode ser inspecionado."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Enconvo e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "Enconvo",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Plano Free; licenças a partir de USD 59 / fechada",
            "Diferença principal": "Agente com Ollama, LM Studio, MLX e modelos na nuvem"
          },
          {
            App: "[Raycast](/pt/power-local-llm/raycast-review)",
            Plataformas: "Mac, Windows, iPhone",
            "Preço / licença": "Freemium / fechada",
            "Diferença principal": "Lançador; modelos do Ollama no plano Pro"
          },
          {
            App: "[Everywhere](/pt/power-local-llm/everywhere-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Assistente de código aberto que lê a janela ativa sob demanda"
          },
          {
            App: "[BoltAI](/pt/power-local-llm/boltai-review)",
            Plataformas: "macOS",
            "Preço / licença": "Freemium / fechada",
            "Diferença principal": "Cliente de IA nativo para Mac com suporte ao Ollama"
          }
        ],
        note: "São vizinhos, não substitutos diretos. Confirme preço, licença e plataformas de cada app na página própria."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Enconvo roda modelos de IA no meu computador?",
            a: "Segundo o fabricante, pode: o FAQ diz que o Enconvo funciona offline quando você escolhe modelos executados pelo Ollama, LM Studio ou MLX (Macs com Apple Silicon) e o reconhecimento de voz no dispositivo. Modelos na nuvem, busca na web e servidores MCP remotos precisam de internet."
          },
          {
            q: "Meus chats saem do meu computador?",
            a: "O fabricante diz que histórico de chats, bases de conhecimento, configurações e chaves de API ficam no seu dispositivo, a menos que você ative o Sync ou chame um serviço online, e que solicitações com chave própria vão direto ao provedor escolhido. Modelos do Enconvo Cloud e chats no app de celular usam os servidores dele, segundo o fabricante."
          },
          {
            q: "O Enconvo é grátis?",
            a: "A seção de preços do fabricante lista um plano Free por US$ 0 \"forever\" com IA ilimitada com suas próprias chaves de API ou modelos no seu computador, com limites para reuniões, legendas, Live Talk e bases de conhecimento. As licenças começam em USD 59 e os planos Cloud em US$ 4 por mês cobrados anualmente."
          },
          {
            q: "Modelos no meu computador consomem pontos Cloud?",
            a: "O fabricante diz que a IA com chave própria e a local continuam ilimitadas quando licença e plano Cloud são combinados, e que modelos de ditado no dispositivo nunca contam nos pontos. Modelos do Enconvo Cloud consomem pontos."
          },
          {
            q: "Outros apps podem usar os modelos que o Enconvo executa?",
            a: "23 dizem que sim: seus modelos podem atender outros apps por uma API compatível com OpenAI e Anthropic, e outros computadores e celulares com uma chave de API."
          },
          {
            q: "O Enconvo suporta MCP?",
            a: "O fabricante diz que sim: servidores MCP podem se conectar por HTTP, SSE ou stdio, e os agentes podem usar plugins e skills. Servidores remotos precisam de internet."
          },
          {
            q: "O Enconvo é IA local?",
            a: "O Enconvo não é um modelo de IA. Segundo o fabricante, ele pode usar modelos no seu computador pelo Ollama, LM Studio ou MLX, enquanto os modelos do Enconvo Cloud e alguns recursos usam serviços online. Por isso a PromptQuorum o classifica como híbrido."
          },
          {
            q: "O Enconvo é de código aberto?",
            a: "O fabricante diz que o núcleo do app para desktop é de código fechado e que todas as extensões do Enconvo são de código aberto no GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Enconvo serve para usuários de Mac, Windows e Linux que querem um assistente de desktop em todos os apps e a opção, segundo o fabricante, de usar modelos do Ollama, LM Studio ou MLX no próprio computador, com os chats no dispositivo, a menos que usem o Sync ou um serviço online.",
          "As ressalvas: o núcleo do app é de código fechado, as versões para Windows e Linux são rotuladas como beta, modelos na nuvem, busca na web e Sync precisam de internet, a configuração e as necessidades de hardware dos modelos não estão documentadas nas páginas lidas."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página inicial do Enconvo](https://www.enconvo.com) — lista de recursos, seção de preços e FAQ, incluindo a resposta sobre uso offline.",
          "[Página de download](https://www.enconvo.com/download) — plataformas, requisitos e rótulos das versões.",
          "[Notas da versão 2.5.23](https://www.enconvo.com/changelog/v-2-5-23) — versão 2.5.23 de 18 de dezembro de 2026 e a entrada sobre a API do Local LLM.",
          "[Página do Android](https://www.enconvo.com/android) — app complementar e pareamento.",
          "[Política de privacidade](https://www.enconvo.com/privacy) e [termos](https://www.enconvo.com/terms) — operador, tratamento de dados, reembolso."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um ambiente de execução que o fabricante cita para modelos no seu computador.",
          "[Análise do Raycast](/pt/power-local-llm/raycast-review) — um lançador com chat de IA e suporte ao Ollama.",
          "[Análise do Everywhere](/pt/power-local-llm/everywhere-review) — um assistente de desktop de código aberto com suporte ao Ollama.",
          "[Agentes de IA locais com MCP](/pt/power-local-llm/local-ai-agents-with-mcp)",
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/enconvo-review-hero-ar.webp",
    title: "مراجعة Enconvo: مساعد مجاني يعمل داخل تطبيقاتك",
    seoTitle: "مراجعة Enconvo: مساعد مجاني يعمل داخل تطبيقاتك",
    intro: "Enconvo مساعد ذكاء اصطناعي لسطح المكتب على أنظمة Mac وWindows وLinux، يمكنه بحسب الشركة المطوّرة استخدام نماذج تقدّمها Ollama أو LM Studio أو MLX على جهازك، إلى جانب النماذج السحابية ومفاتيح API الخاصة بك. تعرض هذه المراجعة، استنادًا إلى صفحات الشركة، ما تقول إنه يعمل على الجهاز وما يستخدم السحابة.",
    metaDescription: "مراجعة Enconvo: مساعد داخل تطبيقات Mac وWindows وLinux مع نماذج Ollama أو LM Studio أو MLX. خطة Free وخطوات الإعداد والأسعار والخصوصية.",
    twitterDescription: "مراجعة Enconvo: مساعد داخل تطبيقات Mac وWindows وLinux مع نماذج Ollama أو LM Studio أو MLX. خطة Free وخطوات الإعداد والأسعار والخصوصية.",
    audience: "مستخدمو Mac وWindows وLinux الذين يريدون معرفة، قبل التثبيت، أي أجزاء من Enconvo يمكنها بحسب الشركة استخدام نماذج Ollama أو LM Studio أو MLX على أجهزتهم، وما الذي لا يزال يذهب إلى السحابة، وكم تكلّف الخطط.",
    readTime: "9 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Enconvo",
    targetKeywords: [
      "مراجعة enconvo",
      "enconvo ollama",
      "enconvo lm studio",
      "enconvo mlx",
      "سعر enconvo",
      "خصوصية enconvo"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Enconvo مساعد ذكاء اصطناعي يعمل داخل تطبيقاتك الأخرى على Mac وWindows وLinux، وتشمل خطته Free مفاتيح API الخاصة بك أو النماذج على جهازك.** بحسب الشركة يستطيع استخدام Ollama أو LM Studio أو MLX (أجهزة Mac بمعالج Apple Silicon)، أما النماذج السحابية والبحث في الويب وخوادم MCP البعيدة فتحتاج إلى الإنترنت. التطبيق الأساسي مغلق المصدر (الإصدار 2.5.23، 18 ديسمبر 2026).",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع Enconvo استخدام نماذج ذكاء اصطناعي تعمل على جهازي؟",
        answer: "يعمل Enconvo داخل تطبيقاتك الأخرى، وبحسب الشركة تشمل خطة Free النماذج على جهازك. بحسب الشركة نعم: تقول الأسئلة الشائعة لديها إن Enconvo يعمل دون اتصال عندما تختار نماذج تعمل عبر Ollama أو LM Studio أو MLX (أجهزة Mac بمعالج Apple Silicon) والتعرّف على الكلام على الجهاز. أما النماذج السحابية والبحث في الويب وخوادم MCP البعيدة فتحتاج إلى اتصال بالإنترنت.",
        bullets: [
          "تذكر الشركة Ollama وLM Studio وMLX وسائل لتشغيل نماذج اللغة على جهازك، وتقول إن الاستدلال يبقى عندئذ على ذلك الجهاز.",
          "بحسب ملاحظات الإصدار 2.5.23 يمكن لهذه النماذج أيضًا خدمة تطبيقات أخرى عبر واجهة API متوافقة مع OpenAI وAnthropic، وخدمة أجهزة وهواتف أخرى بمفتاح API.",
          "تقول الشركة إن النماذج السحابية المدمجة تستهلك نقاط Enconvo Cloud، وإن الطلبات بمفتاح API الخاص بك تذهب مباشرة من جهازك إلى المزوّد.",
          "ما يفعله المزوّد بالبيانات التي ترسلها إلى نموذج سحابي أمر عليك التحقق منه؛ وهذا ليس استشارة قانونية."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "الجواب السريع",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Enconvo",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل Enconvo",
        anchor: "what-is-enconvo"
      },
      {
        label: "ما الذي تحتاجه",
        anchor: "requirements"
      },
      {
        label: "إعداد Enconvo",
        anchor: "setup"
      },
      {
        label: "الأجزاء التي تستخدم نماذج على جهازك",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "إلى أين تذهب بياناتك",
        anchor: "privacy"
      },
      {
        label: "الخطط والأسعار",
        anchor: "pricing"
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
        label: "الحدود",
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
            text: "Enconvo مساعد ذكاء اصطناعي لسطح المكتب على Mac وWindows وLinux، يمكنه بحسب الشركة استخدام نماذج تقدّمها Ollama أو LM Studio أو MLX على جهازك، إضافة إلى النماذج السحابية ومفاتيح API الخاصة بك."
          },
          {
            type: "plain-terms",
            text: "تقول الشركة إن Enconvo يعمل دون اتصال عندما تختار نماذج على جهازك والتعرّف على الكلام على الجهاز، بينما تحتاج النماذج السحابية والبحث في الويب وخوادم MCP البعيدة إلى الإنترنت."
          }
        ],
        items: [
          "هجين: بحسب الشركة تعمل النماذج على جهازك أو لدى مزوّدين سحابيين؛ وتذكر أسئلتها الشائعة Ollama وLM Studio وMLX (أجهزة Mac بمعالج Apple Silicon) للنماذج على جهازك.",
          "الصيانة: الإصدار 2.5.23، صدر في 18 ديسمبر 2026 بحسب ملاحظات إصدار الشركة، لذلك لا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: بحسب الشركة نواة تطبيق سطح المكتب مغلقة المصدر وإضافاته مفتوحة المصدر على GitHub.",
          "التكلفة: يعرض قسم الأسعار لدى الشركة خطة Free بسعر 0 دولار مع مفاتيح API الخاصة بك أو نماذج على جهازك، وتراخيص بدفعة واحدة تبدأ من 59 دولارًا، وخطط Cloud تبدأ من 4 دولارات شهريًا بفوترة سنوية.",
          "الأجزاء السحابية: تقول الشركة إن نماذج Enconvo Cloud والبحث في الويب وخوادم MCP البعيدة والمزامنة تستخدم خدمات عبر الإنترنت."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تثبّت PromptQuorum تطبيق Enconvo ولم تختبره ولم تدققه. ما يُقال عن الخصوصية والاحتفاظ بالبيانات وما يبقى على جهازك هو من كلام الشركة. المحادثات والملفات ومحتوى الشاشة التي ترسلها إلى نموذج سحابي تصل إلى ذلك المزوّد؛ وما يفعله بها عليك التحقق منه (ليست استشارة قانونية)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Enconvo",
        content: [
          "**يُنزَّل Enconvo من موقع الشركة لأنظمة Mac وWindows وLinux؛ وتقول الشركة إن نواة تطبيق سطح المكتب مغلقة المصدر.** وتوجد تطبيقات مرافقة لـ iPhone (نسخة تجريبية عبر TestFlight) ولـ Android (Google Play وملف APK)."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع",
            "الرابط": "[enconvo.com](https://www.enconvo.com)"
          },
          {
            "العنصر": "التنزيلات (Mac وWindows وLinux)",
            "الرابط": "[enconvo.com/download](https://www.enconvo.com/download)"
          },
          {
            "العنصر": "ملاحظات الإصدار",
            "الرابط": "[enconvo.com/changelog](https://www.enconvo.com/changelog)"
          },
          {
            "العنصر": "التطبيق المرافق لـ Android",
            "الرابط": "[enconvo.com/android](https://www.enconvo.com/android)"
          },
          {
            "العنصر": "الخطط والأسعار",
            "الرابط": "[قسم الأسعار في enconvo.com](https://www.enconvo.com)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[enconvo.com/privacy](https://www.enconvo.com/privacy)"
          },
          {
            "العنصر": "شروط الخدمة",
            "الرابط": "[enconvo.com/terms](https://www.enconvo.com/terms)"
          }
        ],
        note: "23، مؤرخ في 18 ديسمبر 2026 في ملاحظات إصدار الشركة، وهو أحدث بند وقت التحقق. تصف صفحة التنزيل نسختي Windows وLinux بأنهما \"Newest Beta\"."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "السمة",
          "Enconvo"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            Enconvo: "2.5.23"
          },
          {
            "السمة": "آخر تحديث",
            Enconvo: "بند ملاحظات الإصدار بتاريخ 18 ديسمبر 2026"
          },
          {
            "السمة": "الترخيص",
            Enconvo: "مغلق المصدر (النواة، بحسب الشركة)"
          },
          {
            "السمة": "المنصات",
            Enconvo: "Mac وWindows وLinux (صفحات الشركة)"
          },
          {
            "السمة": "المعالجة",
            Enconvo: "هجين بحسب الشركة (انظر إلى أين تذهب بياناتك)"
          },
          {
            "السمة": "نماذج على جهازك",
            Enconvo: "Ollama وLM Studio وMLX (أسئلة الشركة الشائعة)"
          },
          {
            "السمة": "السعر",
            Enconvo: "خطة Free؛ تراخيص من 59 دولارًا (صفحة الشركة)"
          },
          {
            "السمة": "الشركة المطوّرة",
            Enconvo: "The Great Lionheart Pte. Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-enconvo",
        title: "ماذا يفعل Enconvo",
        content: [
          "**بحسب الشركة، Enconvo مساعد ووكيل ذكاء اصطناعي أصلي يعمل داخل التطبيقات الأخرى عبر واجهات مثل App Sidebar وSmartBar وPopBar وDynamic Island، فيقرأ النص المحدد أو النافذة النشطة ليكتب ويملي ويلخّص الاجتماعات ويبحث في قاعدة معرفة ويؤتمت المهام.** وتذكر الشركة أيضًا وكلاء Computer Use وBrowser Use والإضافات وخوادم MCP عبر HTTP أو SSE أو stdio.",
          "تقول الشركة إن Enconvo يتصل بأكثر من 20 مزوّدًا، وباشتراكاتك الحالية في ChatGPT أو Claude أو Grok، وبمفاتيح API الخاصة بك، وبنماذج على جهازك. وتتناول هذه المراجعة ما تقول الشركة إنه يعمل على جهازك وما يستخدم السحابة."
        ]
      },
      requirements: {
        id: "requirements",
        title: "ما الذي تحتاجه",
        content: [
          "**تقول الشركة إن Enconvo يتطلب حسابًا مجانيًا، وتذكر macOS 14 أو أحدث، أو Windows 10 بنظام 64 بت (الإصدار 2004 أو أحدث) أو Windows 11، أو Linux بنظام 64 بت مثل Ubuntu 22.04 أو Debian 12 أو RHEL 9.** ولا تذكر حدًّا أدنى للذاكرة أو التخزين أو الرسوميات لتشغيل النماذج على جهازك."
        ],
        columns: [
          "العنصر",
          "بحسب الشركة"
        ],
        rows: [
          {
            "العنصر": "Mac",
            "بحسب الشركة": "macOS 14 أو أحدث، Apple Silicon وIntel"
          },
          {
            "العنصر": "Windows",
            "بحسب الشركة": "Windows 10 (2004+) و11 بنظام 64 بت"
          },
          {
            "العنصر": "Linux",
            "بحسب الشركة": "Ubuntu 22.04 وDebian 12 وRHEL 9 أو أحدث، 64 بت"
          },
          {
            "العنصر": "نماذج MLX",
            "بحسب الشركة": "أجهزة Mac بمعالج Apple Silicon"
          },
          {
            "العنصر": "Ollama / LM Studio",
            "بحسب الشركة": "تطبيقاتها الخاصة؛ دون حد أدنى مذكور"
          },
          {
            "العنصر": "عتاد تشغيل النماذج",
            "بحسب الشركة": "لا حد أدنى مذكورًا"
          }
        ],
        note: "تذكر الأسئلة الشائعة لدى الشركة Ollama وLM Studio وMLX لكنها لا تقول هل يثبّتها Enconvo لك ولا كيفية إعدادها؛ راجع وثائق الشركة قبل الاعتماد على ذلك."
      },
      setup: {
        id: "setup",
        title: "إعداد Enconvo",
        numberedItems: [
          "راجع المتطلبات أدناه ونزّل المثبّت لنظامك من [enconvo.com/download](https://www.enconvo.com/download).",
          "على Mac اسحب Enconvo إلى مجلد التطبيقات، وعلى Windows وLinux شغّل المثبّت أو الحزمة.",
          "سجّل الدخول بحساب مجاني.",
          "للنماذج على جهازك ثبّت Ollama أو LM Studio، أو استخدم MLX على Mac بمعالج Apple Silicon، ثم اختر ذلك النموذج في Enconvo.",
          "أضف مفتاح API فقط للمزوّدين الذين تقبل إرسال بياناتك إليهم."
        ]
      },
      localModels: {
        id: "local-models",
        title: "الأجزاء التي تستخدم نماذج على جهازك",
        content: [
          "**بحسب الأسئلة الشائعة لدى الشركة، يعمل Enconvo دون اتصال عندما تختار نماذج تعمل عبر Ollama أو LM Studio أو MLX (أجهزة Mac بمعالج Apple Silicon) والتعرّف على الكلام على الجهاز، فيبقى الاستدلال على جهازك.** وتقول الإجابة نفسها إن النماذج السحابية والبحث في الويب وخوادم MCP البعيدة تتطلب اتصالًا بالإنترنت."
        ],
        columns: [
          "الجزء",
          "بحسب الشركة"
        ],
        rows: [
          {
            "الجزء": "الدردشة مع نماذج اللغة",
            "بحسب الشركة": "نماذج Ollama أو LM Studio أو MLX؛ السحابة اختيارية"
          },
          {
            "الجزء": "التعرّف على الكلام",
            "بحسب الشركة": "نماذج على الجهاز؛ وإملاء سحابي أيضًا"
          },
          {
            "الجزء": "قاعدة المعرفة",
            "بحسب الشركة": "على جهازك ما لم تُفعَّل المزامنة"
          },
          {
            "الجزء": "نماذج Enconvo Cloud",
            "بحسب الشركة": "عبر الإنترنت؛ تستهلك نقاط Cloud"
          },
          {
            "الجزء": "البحث في الويب وMCP البعيد",
            "بحسب الشركة": "يحتاجان إلى الإنترنت"
          },
          {
            "الجزء": "المزامنة",
            "بحسب الشركة": "في الخطط المدفوعة فقط؛ عبر الإنترنت"
          }
        ],
        items: [
          "**المزوّدون.** يذكر قسم الأسعار لدى الشركة \"Ollama, LM Studio and MLX, fully offline\" نماذجَ على جهازك تشملها خطة Free.",
          "**تطبيقات أخرى.** بحسب ملاحظات 2.5.23 تعرض صفحة Local LLM كيفية استخدام نماذجك من تطبيقات أخرى عبر API متوافقة مع OpenAI وAnthropic، ويتيح خيار لأجهزة وهواتف أخرى استخدامها عبر شبكتك أو Tailscale أو نفق Cloudflare بمفتاح API.",
          "**الإملاء.** يقول قسم الأسعار إن نماذج الإملاء على الجهاز مجانية ولا تُحتسب من النقاط، بينما تنطبق حصة Cloud Fast على الإملاء السحابي.",
          "**MCP.** تقول الشركة إن خوادم MCP تتصل عبر HTTP أو SSE أو stdio؛ ولا تذكر أين تعمل خوادم stdio، والخوادم البعيدة تحتاج إلى الإنترنت."
        ],
        note: "لا تذكر الشركة أي النماذج يعمل جيدًا في Enconvo. أما هل Ollama نفسه ذكاء اصطناعي محلي فسؤال منفصل تتناوله [مراجعة Ollama](/ar/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**العمل داخل التطبيق الحالي.** حدد نصا أو استخدم النافذة النشطة واطلب من Enconvo الكتابة أو إعادة الصياغة.",
          "**الإملاء.** بحسب الشركة نماذج الإملاء على الجهاز مجانية.",
          "**الاجتماعات.** لخّص الاجتماعات ضمن حدود خطتك.",
          "**مشاركة نماذجك.** بحسب ملاحظات الإصدار 2.5.23 قدّمها لتطبيقات أخرى عبر API متوافقة مع OpenAI وAnthropic."
        ]
      },
      privacy: {
        id: "privacy",
        title: "إلى أين تذهب بياناتك",
        content: [
          "**بحسب سياسة الخصوصية لدى الشركة، يُخزَّن سجل المحادثات وجلسات الدردشة وإعدادات الإضافات وقاعدة المعرفة ومفاتيح API التي تدخلها على جهازك ولا تُرفع إلى خوادمها؛ أما ما يغادر الجهاز فيعتمد على النموذج والميزة التي تستخدمها."
        ],
        items: [
          "مع مفتاح API الخاص بك، تقول الشركة إن Enconvo يرسل الطلب مباشرة من جهازك إلى ذلك المزوّد.",
          "بالنسبة إلى نماذج Enconvo Cloud المدمجة، تقول الشركة إنها لا تخزّن الطلبات أو الردود في قواعد بياناتها، وتحتفظ بسجلات تشغيلية قصيرة الأمد قد تتضمن أجزاءً من الطلب، وتحذفها بعد 7 أيام على الأكثر.",
          "تقول الشركة إنها لا تبيع بياناتك ولا تعرض إعلانات ولا تستخدم محتواك لتدريب نماذج الذكاء الاصطناعي.",
          "تقول الشركة إن المحادثات داخل تطبيقي iPhone وAndroid نفسيهما تُزامَن عبر خوادمها، مشفّرة أثناء التخزين لكن دون تشفير تام بين الطرفين، بينما الاتصال بين الهاتف والكمبيوتر مشفّر تشفيرًا تامًا بين الطرفين.",
          "تقول الشركة إن موقعها يستخدم Google Analytics وإن تطبيقي الهاتف يستخدمان PostHog فقط إذا فعّلت مشاركة بيانات الاستخدام، وهي معطّلة افتراضيًا في التثبيتات الجديدة."
        ],
        callouts: [
          {
            type: "note",
            text: "مسؤوليتك: يمكن لوكلاء Enconvo قراءة النص المحدد والنافذة النشطة والملفات التي تسمح بها وتمريرها إلى النموذج الذي تختاره. وإذا كان نموذجًا سحابيًا فسيصل المحتوى إلى ذلك المزوّد. تحقق من طريقة تعامل كل مزوّد مع بياناتك، وانتبه إلى بيانات الآخرين فيما ترسله. وإذا استخدمت ملخصات الاجتماعات أو الترجمة النصية الفورية، فتحقق مما إذا كان على المشاركين الآخرين الموافقة على التسجيل في مكان إقامتك. وهذه ليست استشارة قانونية."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "الخطط والأسعار",
        content: [
          "**بحسب قسم الأسعار لدى الشركة، تكلّف خطة Free مبلغ 0 دولار \"forever\" وتشمل ذكاءً اصطناعيًا غير محدود مع مفاتيح API الخاصة بك أو نماذج على جهازك، مع حدود شهرية للاجتماعات والترجمة النصية الفورية وLive Talk.** قُرئت الأسعار في 24 ديسمبر 2026 وهي بالدولار الأمريكي؛ ولا تذكر الصفحة رمز عملة ولا ضرائب."
        ],
        columns: [
          "الخطة",
          "السعر (USD)",
          "تشمل"
        ],
        rows: [
          {
            "الخطة": "Free",
            "السعر (USD)": "0 دولار",
            "تشمل": "جهاز واحد، 5,000 نقطة Cloud لمرة واحدة"
          },
          {
            "الخطة": "ترخيص Standard",
            "السعر (USD)": "59 دولارًا دفعة واحدة",
            "تشمل": "جهازان، سنة تحديثات"
          },
          {
            "الخطة": "ترخيص Premium",
            "السعر (USD)": "119 دولارًا دفعة واحدة",
            "تشمل": "3 أجهزة، تحديثات مدى الحياة"
          },
          {
            "الخطة": "ترخيص Teams",
            "السعر (USD)": "159 دولارًا دفعة واحدة، 5 مقاعد",
            "تشمل": "+25 دولارًا لكل مقعد"
          },
          {
            "الخطة": "Cloud Starter",
            "السعر (USD)": "4 دولارات/شهر، 48 دولارًا/سنة",
            "تشمل": "نقاط Cloud شهرية"
          },
          {
            "الخطة": "Cloud Plus / Pro",
            "السعر (USD)": "8 / 40 دولارًا شهريًا بفوترة سنوية",
            "تشمل": "نقاط Cloud أكثر، مزامنة"
          },
          {
            "الخطة": "Cloud Max",
            "السعر (USD)": "100 دولار/شهر",
            "تشمل": "أكبر عدد من نقاط Cloud"
          }
        ],
        note: "تقول الشركة إن التراخيص تتضمن ضمان استرداد لمدة 30 يومًا، وإنه يمكن الجمع بين التراخيص وخطط Cloud، وإن خطط Cloud تتجدد تلقائيًا مع إضافة الضريبة. وتذكر أيضًا خصمًا للطلاب وعروضًا للفرق الأكبر لا نتناولها هنا. تأكد من الأسعار الحالية في صفحة الشركة قبل الشراء."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقع عمل كل شيء دون اتصال.** النماذج السحابية والبحث في الويب وخوادم MCP البعيدة وSync تحتاج إلى الإنترنت.",
          "**الظن أن اختيار النموذج لا يؤثر على الخصوصية.** مع النموذج السحابي تذهب النصوص ومحتوى النافذة والملفات إلى ذلك المزوّد.",
          "**انتظار حد أدنى للعتاد.** لم تذكر الشركة أي حد، فاختر نماذج تناسب ذاكرتك.",
          "**اعتبار نسختي Windows وLinux نهائيتين.** تصفهما صفحة التنزيل بأنهما «Newest Beta»."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو Mac أو Windows أو Linux الذين يريدون مساعدًا واحدًا عبر تطبيقاتهم** ويريدون خيار توجيهه، بحسب الشركة، إلى نماذج Ollama أو LM Studio أو MLX على جهازهم.",
          "**من يجمعون بين النماذج السحابية والنماذج بمفتاحهم الخاص** ويريدون واجهة دردشة واحدة، مع اعتماد تدفق البيانات على النموذج المختار.",
          "**من يربطون خوادم MCP أو الإضافات بدردشة ذكاء اصطناعي**، بحسب صفحات الميزات لدى الشركة."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "الحدود",
        items: [
          "**إعداد مشغّلات النماذج.** تذكر الأسئلة الشائعة Ollama وLM Studio وMLX، لكن الخطوات والحد الأدنى للعتاد لم يُتحقق منها.",
          "**نسختا Windows وLinux.** تصفهما صفحة التنزيل بأنهما \"Newest Beta\".",
          "**الكود.** نواة التطبيق مغلقة المصدر، فلا يمكن فحص كودها."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Enconvo مقابل البدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "Enconvo",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "خطة Free؛ تراخيص من 59 دولارًا / مغلق",
            "الفرق الأساسي": "وكيل مع Ollama وLM Studio وMLX ونماذج سحابية"
          },
          {
            "التطبيق": "[Raycast](/ar/power-local-llm/raycast-review)",
            "المنصات": "Mac وWindows وiPhone",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق",
            "الفرق الأساسي": "مشغّل تطبيقات؛ نماذج Ollama في خطة Pro"
          },
          {
            "التطبيق": "[Everywhere](/ar/power-local-llm/everywhere-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "مساعد مفتوح المصدر يقرأ نافذتك النشطة عند الطلب"
          },
          {
            "التطبيق": "[BoltAI](/ar/power-local-llm/boltai-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق",
            "الفرق الأساسي": "عميل ذكاء اصطناعي أصلي لـ Mac يدعم Ollama"
          }
        ],
        note: "هذه تطبيقات متجاورة وليست بدائل مطابقة تمامًا. تأكد من السعر والترخيص والمنصات لكل تطبيق في صفحته الخاصة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يشغّل Enconvo نماذج ذكاء اصطناعي على جهازي؟",
            a: "بحسب الشركة يمكنه ذلك: تقول أسئلتها الشائعة إن Enconvo يعمل دون اتصال عندما تختار نماذج تعمل عبر Ollama أو LM Studio أو MLX (أجهزة Mac بمعالج Apple Silicon) والتعرّف على الكلام على الجهاز. أما النماذج السحابية والبحث في الويب وخوادم MCP البعيدة فتحتاج إلى الإنترنت."
          },
          {
            q: "هل تغادر محادثاتي جهازي؟",
            a: "تقول الشركة إن سجل المحادثات وقواعد المعرفة والإعدادات ومفاتيح API تبقى على جهازك ما لم تفعّل المزامنة أو تستدعِ خدمة عبر الإنترنت، وإن الطلبات بمفتاحك الخاص تذهب مباشرة إلى المزوّد الذي اخترته. وبحسب الشركة تستخدم نماذج Enconvo Cloud والمحادثات داخل تطبيق الهاتف خوادمها."
          },
          {
            q: "هل Enconvo مجاني؟",
            a: "يعرض قسم الأسعار لدى الشركة خطة Free بسعر 0 دولار \"forever\" مع ذكاء اصطناعي غير محدود بمفاتيح API الخاصة بك أو بنماذج على جهازك، ضمن حدود للاجتماعات والترجمة النصية الفورية وLive Talk وقواعد المعرفة. تبدأ التراخيص من 59 دولارًا وخطط Cloud من 4 دولارات شهريًا بفوترة سنوية."
          },
          {
            q: "هل تستهلك النماذج على جهازي نقاط Cloud؟",
            a: "تقول الشركة إن الذكاء الاصطناعي بمفتاحك الخاص والمحلي يبقيان غير محدودين عند الجمع بين ترخيص وخطة Cloud، وإن نماذج الإملاء على الجهاز لا تُحتسب أبدًا من النقاط. أما نماذج Enconvo Cloud فتستهلك نقاطًا."
          },
          {
            q: "هل تستطيع تطبيقات أخرى استخدام النماذج التي يشغّلها Enconvo؟",
            a: "23 نعم: يمكن لنماذجك خدمة تطبيقات أخرى عبر API متوافقة مع OpenAI وAnthropic، وخدمة أجهزة وهواتف أخرى بمفتاح API."
          },
          {
            q: "هل يدعم Enconvo بروتوكول MCP؟",
            a: "تقول الشركة نعم: تتصل خوادم MCP عبر HTTP أو SSE أو stdio، ويمكن للوكلاء استخدام الإضافات والمهارات. الخوادم البعيدة تحتاج إلى الإنترنت."
          },
          {
            q: "هل Enconvo ذكاء اصطناعي محلي؟",
            a: "Enconvo ليس نموذج ذكاء اصطناعي. وبحسب الشركة يمكنه استخدام نماذج على جهازك عبر Ollama أو LM Studio أو MLX، بينما تستخدم نماذج Enconvo Cloud وبعض الميزات خدمات عبر الإنترنت. لذلك تصنّفه PromptQuorum هجينًا."
          },
          {
            q: "هل Enconvo مفتوح المصدر؟",
            a: "تقول الشركة إن نواة تطبيق سطح المكتب مغلقة المصدر وإن جميع إضافات Enconvo مفتوحة المصدر على GitHub."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Enconvo مستخدمي Mac وWindows وLinux الذين يريدون مساعد سطح مكتب واحدًا عبر تطبيقاتهم وخيار استخدام نماذج Ollama أو LM Studio أو MLX على جهازهم بحسب الشركة، مع بقاء المحادثات على الجهاز ما لم يستخدموا المزامنة أو خدمة عبر الإنترنت.",
          "التحفظات: نواة التطبيق مغلقة المصدر، ونسختا Windows وLinux موسومتان بأنهما تجريبيتان، والنماذج السحابية والبحث في الويب والمزامنة تحتاج إلى الإنترنت، وإعداد النماذج واحتياجات العتاد غير موثّقة في الصفحات التي قُرئت."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الصفحة الرئيسية لـ Enconvo](https://www.enconvo.com) — قائمة الميزات وقسم الأسعار والأسئلة الشائعة، ومنها الإجابة عن الاستخدام دون اتصال.",
          "[صفحة التنزيل](https://www.enconvo.com/download) — المنصات والمتطلبات ووسوم النسخ.",
          "[ملاحظات الإصدار 2.5.23](https://www.enconvo.com/changelog/v-2-5-23) — الإصدار 2.5.23 بتاريخ 18 ديسمبر 2026 وبند واجهة Local LLM.",
          "[صفحة Android](https://www.enconvo.com/android) — التطبيق المرافق والاقتران.",
          "[سياسة الخصوصية](https://www.enconvo.com/privacy) و[الشروط](https://www.enconvo.com/terms) — المشغّل ومعالجة البيانات والاسترداد."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل تذكرها الشركة للنماذج على جهازك.",
          "[مراجعة Raycast](/ar/power-local-llm/raycast-review) — مشغّل تطبيقات بدردشة ذكاء اصطناعي ودعم Ollama.",
          "[مراجعة Everywhere](/ar/power-local-llm/everywhere-review) — مساعد سطح مكتب مفتوح المصدر يدعم Ollama.",
          "[وكلاء الذكاء الاصطناعي المحليون مع MCP](/ar/power-local-llm/local-ai-agents-with-mcp)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/enconvo-review-hero-zh.webp",
    title: "Enconvo 评测：在应用内使用的免费 AI 助手",
    seoTitle: "Enconvo 评测：在应用内使用的免费 AI 助手",
    intro: "Enconvo 是适用于 Mac、Windows 和 Linux 的桌面 AI 助手。据其开发者介绍，除云端模型和你自己的 API 密钥外，它还能使用由 Ollama、LM Studio 或 MLX 在你自己电脑上运行的模型。本评测依据开发者自己的页面，说明哪些部分据称在电脑上运行、哪些使用云端。",
    metaDescription: "Enconvo 评测：在 Mac、Windows 和 Linux 应用内工作的 AI 助手，支持 Ollama、LM Studio 或 MLX 模型。本文介绍 Free 方案、安装步骤、价格与隐私。",
    twitterDescription: "Enconvo 评测：在 Mac、Windows 和 Linux 应用内工作的 AI 助手，支持 Ollama、LM Studio 或 MLX 模型。本文介绍 Free 方案、安装步骤、价格与隐私。",
    audience: "想在安装前了解 Enconvo 哪些部分据开发者称可在自己电脑上使用 Ollama、LM Studio 或 MLX 模型、哪些仍走云端、各方案价格如何的 Mac、Windows 和 Linux 用户。",
    readTime: "阅读约9分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Enconvo 评测",
    targetKeywords: [
      "enconvo 评测",
      "enconvo ollama",
      "enconvo lm studio",
      "enconvo mlx",
      "enconvo 价格",
      "enconvo 隐私"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Enconvo 是可在 Mac、Windows 和 Linux 其他应用内工作的 AI 助手，其 Free 方案支持你自己的 API 密钥或电脑上的模型。** 据开发者称，它可使用 Ollama、LM Studio 或 MLX（Apple Silicon Mac）；云端模型、网页搜索和远程 MCP 服务器需要联网。核心应用闭源（2.5.23 版，2026 年 12 月 18 日）。",
    quickAnswerTop: {
      zh: {
        question: "Enconvo 能使用在我自己电脑上运行的 AI 模型吗？",
        answer: "Enconvo 在你的其他应用内工作，据开发者称 Free 方案即可使用电脑上的模型。据开发者称可以：其 FAQ 说，选择通过 Ollama、LM Studio 或 MLX（Apple Silicon Mac）运行的模型以及设备端语音识别时，Enconvo 可离线工作。云端模型、网页搜索和远程 MCP 服务器仍需要联网。",
        bullets: [
          "开发者把 Ollama、LM Studio 和 MLX 列为在你电脑上运行语言模型的方式，并称推理因此留在该电脑上。",
          "据 2.5.23 版本说明，这些模型还可通过兼容 OpenAI 和 Anthropic 的 API 为其他应用服务，并凭 API 密钥供其他电脑和手机使用。",
          "开发者称，内置云端模型消耗 Enconvo Cloud 点数，使用你自己 API 密钥的请求从你的设备直接发往该提供商。",
          "提供商如何处理你发给云端模型的数据，需要你自己核实；这不构成法律建议。"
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
        label: "获取 Enconvo",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "Enconvo 能做什么",
        anchor: "what-is-enconvo"
      },
      {
        label: "你需要什么",
        anchor: "requirements"
      },
      {
        label: "Enconvo 安装步骤",
        anchor: "setup"
      },
      {
        label: "哪些部分使用你电脑上的模型",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "你的数据去向",
        anchor: "privacy"
      },
      {
        label: "方案与价格",
        anchor: "pricing"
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
        label: "局限",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Enconvo 是适用于 Mac、Windows 和 Linux 的桌面 AI 助手，据开发者介绍，它既能使用由 Ollama、LM Studio 或 MLX 在你自己电脑上运行的模型，也能使用云端模型和你自己的 API 密钥。"
          },
          {
            type: "plain-terms",
            text: "开发者称，选择电脑上的模型和设备端语音识别时 Enconvo 可离线工作，而云端模型、网页搜索和远程 MCP 服务器需要联网。"
          }
        ],
        items: [
          "混合：据开发者称，模型在你的电脑上或云端提供商处运行；其 FAQ 列出 Ollama、LM Studio 和 MLX（Apple Silicon Mac）用于你电脑上的模型。",
          "维护：版本 2.5.23，开发者的版本说明显示发布于 2026年12月18日。",
          "许可：据开发者称，桌面应用核心为闭源，其扩展在 GitHub 上开源。",
          "费用：开发者的价格部分列出：使用自己 API 密钥或电脑上模型的 Free 方案 $0，一次性许可 $59 起，Cloud 方案按年付费每月 $4 起。",
          "云端部分：开发者称，Enconvo Cloud 模型、网页搜索、远程 MCP 服务器和同步使用在线服务。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 没有安装、测试或审计 Enconvo。关于隐私、留存以及哪些内容留在你电脑上的说法均来自开发者。你发给云端模型的聊天、文件和屏幕内容会到达该提供商；它如何处理需要你自己核实（不构成法律建议）。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Enconvo",
        content: [
          "**Enconvo 从开发者网站下载，提供 Mac、Windows 和 Linux 版本；开发者称桌面应用核心为闭源。** iPhone（TestFlight 测试版）和 Android（Google Play 与 APK）有配套应用。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官方网站",
            "链接": "[enconvo.com](https://www.enconvo.com)"
          },
          {
            "项目": "下载（Mac、Windows、Linux）",
            "链接": "[enconvo.com/download](https://www.enconvo.com/download)"
          },
          {
            "项目": "版本说明",
            "链接": "[enconvo.com/changelog](https://www.enconvo.com/changelog)"
          },
          {
            "项目": "Android 配套应用",
            "链接": "[enconvo.com/android](https://www.enconvo.com/android)"
          },
          {
            "项目": "方案与价格",
            "链接": "[enconvo.com 价格部分](https://www.enconvo.com)"
          },
          {
            "项目": "隐私政策",
            "链接": "[enconvo.com/privacy](https://www.enconvo.com/privacy)"
          },
          {
            "项目": "服务条款",
            "链接": "[enconvo.com/terms](https://www.enconvo.com/terms)"
          }
        ],
        note: "评测版本：2.5.23，开发者的版本说明标注为 2026年12月18日，是核查时的最新条目。下载页把 Windows 和 Linux 版本标为“Newest Beta”。开发者称使用需要一个免费账号。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "Enconvo"
        ],
        rows: [
          {
            "属性": "版本",
            Enconvo: "2.5.23"
          },
          {
            "属性": "最近更新",
            Enconvo: "2026年12月18日的版本说明"
          },
          {
            "属性": "许可",
            Enconvo: "闭源（核心应用，据开发者）"
          },
          {
            "属性": "平台",
            Enconvo: "Mac、Windows、Linux（开发者页面）"
          },
          {
            "属性": "处理方式",
            Enconvo: "混合，据开发者（见“你的数据去向”）"
          },
          {
            "属性": "电脑上的模型",
            Enconvo: "Ollama、LM Studio、MLX（开发者 FAQ）"
          },
          {
            "属性": "价格",
            Enconvo: "Free 方案；许可 $59 起（开发者页面）"
          },
          {
            "属性": "开发者",
            Enconvo: "The Great Lionheart Pte. Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-enconvo",
        title: "Enconvo 能做什么",
        content: [
          "**据开发者介绍，Enconvo 是原生的 AI 助手和智能体，通过 App Sidebar、SmartBar、PopBar 和 Dynamic Island 等界面在其他应用内工作，读取选中的文字或当前窗口，用于写作、听写、总结会议、搜索知识库和自动化任务。** 开发者还列出 Computer Use 与 Browser Use 智能体、插件，以及通过 HTTP、SSE 或 stdio 连接的 MCP 服务器。",
          "开发者称，Enconvo 可连接 20 多家提供商、你已有的 ChatGPT、Claude 或 Grok 订阅、你自己的 API 密钥，以及你电脑上的模型。本评测说明开发者称哪些部分在你的电脑上运行、哪些使用云端。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "你需要什么",
        content: [
          "**开发者称 Enconvo 需要一个免费账号，并列出 macOS 14 或更高版本、64 位 Windows 10（2004 或更高版本）或 Windows 11，以及 Ubuntu 22.04、Debian 12 或 RHEL 9 等 64 位 Linux。** 它没有给出在你电脑上运行模型所需的内存、磁盘或显卡最低要求。"
        ],
        columns: [
          "项目",
          "据开发者"
        ],
        rows: [
          {
            "项目": "Mac",
            "据开发者": "macOS 14 或更高，Apple Silicon 与 Intel"
          },
          {
            "项目": "Windows",
            "据开发者": "64 位 Windows 10（2004+）和 11"
          },
          {
            "项目": "Linux",
            "据开发者": "64 位 Ubuntu 22.04、Debian 12、RHEL 9 或更新"
          },
          {
            "项目": "MLX 模型",
            "据开发者": "Apple Silicon Mac"
          },
          {
            "项目": "Ollama / LM Studio",
            "据开发者": "各自的应用；未给出最低要求"
          },
          {
            "项目": "运行模型的硬件",
            "据开发者": "未给出最低要求"
          }
        ],
        note: "开发者的 FAQ 列出了 Ollama、LM Studio 和 MLX，但没有说明 Enconvo 是否替你安装它们、如何配置；依赖之前请先查阅开发者文档。"
      },
      setup: {
        id: "setup",
        title: "Enconvo 安装步骤",
        numberedItems: [
          "查看下方要求，从 [enconvo.com/download](https://www.enconvo.com/download) 下载适合系统的安装包。",
          "Mac 上把 Enconvo 拖入“应用程序”；Windows 和 Linux 上运行安装程序或软件包。",
          "用免费账户登录。",
          "要用本机模型，安装 Ollama 或 LM Studio，或在 Apple Silicon Mac 上使用 MLX，然后在 Enconvo 中选择该模型。",
          "只为你愿意发送数据的服务商添加 API 密钥。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "哪些部分使用你电脑上的模型",
        content: [
          "**据开发者 FAQ，选择通过 Ollama、LM Studio 或 MLX（Apple Silicon Mac）运行的模型以及设备端语音识别时，Enconvo 可离线工作，推理留在你的电脑上。** 同一回答称，云端模型、网页搜索和远程 MCP 服务器仍需要联网。"
        ],
        columns: [
          "部分",
          "据开发者"
        ],
        rows: [
          {
            "部分": "与语言模型聊天",
            "据开发者": "Ollama、LM Studio 或 MLX 模型；可选云端"
          },
          {
            "部分": "语音识别",
            "据开发者": "设备端模型；也有云端听写"
          },
          {
            "部分": "知识库",
            "据开发者": "存于你的电脑，除非开启同步"
          },
          {
            "部分": "Enconvo Cloud 模型",
            "据开发者": "在线；消耗 Cloud 点数"
          },
          {
            "部分": "网页搜索、远程 MCP",
            "据开发者": "需要联网"
          },
          {
            "部分": "同步",
            "据开发者": "仅付费方案；在线"
          }
        ],
        items: [
          "**提供方。** 开发者的价格部分把“Ollama, LM Studio and MLX, fully offline”列为 Free 方案包含的你电脑上的模型。",
          "**其他应用。** 据 2.5.23 版本说明，Local LLM 页面会展示如何通过兼容 OpenAI 和 Anthropic 的 API 在其他应用中使用你的模型，另有选项让其他电脑和手机通过你的网络、Tailscale 或 Cloudflare 隧道并凭 API 密钥使用它们。",
          "**听写。** 价格部分称，设备端听写模型免费且从不计入点数，而 Cloud Fast 额度适用于云端听写。",
          "**MCP。** 开发者称 MCP 服务器可通过 HTTP、SSE 或 stdio 连接；它没有说明 stdio 服务器在哪里运行，远程服务器需要联网。"
        ],
        note: "开发者没有说明哪些模型在 Enconvo 中表现良好。Ollama 本身是否属于本地 AI 是另一个问题，见 [Ollama 评测](/zh/power-local-llm/ollama-review)。"
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**在当前应用中处理。** 选中文本或使用当前窗口，让 Enconvo 撰写或改写。",
          "**听写。** 据开发者称，设备端听写模型免费。",
          "**会议。** 在套餐限额内总结会议。",
          "**共享模型。** 据 2.5.23 版本说明，可通过兼容 OpenAI 和 Anthropic 的 API 提供给其他应用。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "你的数据去向",
        content: [
          "**据开发者的隐私政策，对话历史、聊天会话、插件设置、知识库和你输入的 API 密钥保存在你的设备上，不会上传到其服务器；哪些内容会离开设备，取决于你使用的模型和功能。**"
        ],
        items: [
          "使用你自己的 API 密钥时，开发者称 Enconvo 会把请求直接从你的设备发往该提供商。",
          "对于内置的 Enconvo Cloud 模型，开发者称不会在数据库中保存提示词或回复，会保留可能包含部分请求内容的短期运行日志，并在最多 7 天后自动删除。",
          "开发者称不出售你的数据、不展示广告，也不使用你的内容训练 AI 模型。",
          "开发者称，iPhone 和 Android 应用内的聊天通过其服务器同步，静态加密但非端到端加密，而手机与电脑之间的连接是端到端加密的。",
          "开发者称，其网站使用 Google Analytics，手机应用仅在你开启使用数据共享时才使用 PostHog，新安装默认关闭。"
        ],
        callouts: [
          {
            type: "note",
            text: "你的责任：Enconvo 智能体可以读取选中的文字、当前窗口和你允许的文件，并传给你选择的模型。如果那是云端模型，内容会到达该提供商。请核实每个提供商如何处理你的数据，并留意所发送内容中他人的数据。如果你使用会议摘要或字幕，请确认在你所在地录制是否需要其他参会者同意。这不构成法律建议。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "方案与价格",
        content: [
          "**据开发者价格部分，Free 方案为 $0“forever”，使用你自己的 API 密钥或电脑上的模型时 AI 用量不限，会议、字幕和 Live Talk 有每月上限。** 价格于 2026年12月24日读取，以美元显示；页面未标明币种代码或税费。"
        ],
        columns: [
          "方案",
          "价格（USD）",
          "包含"
        ],
        rows: [
          {
            "方案": "Free",
            "价格（USD）": "$0",
            "包含": "1 台设备，一次性 5,000 Cloud 点数"
          },
          {
            "方案": "Standard 许可",
            "价格（USD）": "$59 一次性",
            "包含": "2 台设备，1 年更新"
          },
          {
            "方案": "Premium 许可",
            "价格（USD）": "$119 一次性",
            "包含": "3 台设备，终身更新"
          },
          {
            "方案": "Teams 许可",
            "价格（USD）": "$159 一次性，5 席",
            "包含": "每增加一席 +$25"
          },
          {
            "方案": "Cloud Starter",
            "价格（USD）": "$4/月，年付 $48",
            "包含": "每月 Cloud 点数"
          },
          {
            "方案": "Cloud Plus / Pro",
            "价格（USD）": "$8 / $40 每月，按年付",
            "包含": "更多点数，同步"
          },
          {
            "方案": "Cloud Max",
            "价格（USD）": "$100/月",
            "包含": "最多 Cloud 点数"
          }
        ],
        note: "开发者称，许可附带 30 天退款保证，许可与 Cloud 方案可以叠加，Cloud 方案按税外价格自动续费。它还提到学生折扣和面向大团队的方案，此处不涉及。购买前请在开发者页面确认最新价格。"
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为全部可离线。** 云端模型、网页搜索、远程 MCP 服务器和 Sync 都需要联网。",
          "**以为选哪个模型与隐私无关。** 使用云端模型时，传入的文字、窗口内容或文件会发给该服务商。",
          "**指望有明确的硬件下限。** 开发者未给出，请按内存选择模型。",
          "**把 Windows 和 Linux 版当正式版。** 下载页标注为“Newest Beta”。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**想在所有应用中使用同一个助手的 Mac、Windows 或 Linux 用户**，并希望据开发者称可让它连接自己电脑上的 Ollama、LM Studio 或 MLX 模型。",
          "**混用云端模型和自带密钥模型的用户**，想要单一聊天入口，数据流向取决于所选模型。",
          "**想把 MCP 服务器或插件接入 AI 聊天的用户**，依据开发者的功能页面。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "局限",
        items: [
          "**模型运行工具的设置。** FAQ 列出 Ollama、LM Studio 和 MLX，但具体步骤和硬件最低要求未经核实。",
          "**Windows 和 Linux 版本。** 下载页把它们标为“Newest Beta”。",
          "**代码。** 核心应用为闭源，无法检查其代码。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Enconvo 与替代方案对比",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "Enconvo",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "Free 方案；许可 $59 起 / 闭源",
            "主要区别": "支持 Ollama、LM Studio、MLX 和云端模型的智能体"
          },
          {
            "应用": "[Raycast](/zh/power-local-llm/raycast-review)",
            "平台": "Mac、Windows、iPhone",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "启动器；Pro 方案可用 Ollama 模型"
          },
          {
            "应用": "[Everywhere](/zh/power-local-llm/everywhere-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "开源助手，按需读取当前窗口"
          },
          {
            "应用": "[BoltAI](/zh/power-local-llm/boltai-review)",
            "平台": "macOS",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "支持 Ollama 的原生 Mac AI 客户端"
          }
        ],
        note: "它们是相邻的产品，而不是可直接替换的方案。请在各应用自己的页面确认当前价格、许可和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Enconvo 会在我的电脑上运行 AI 模型吗？",
            a: "据开发者称可以：其 FAQ 说，选择通过 Ollama、LM Studio 或 MLX（Apple Silicon Mac）运行的模型以及设备端语音识别时，Enconvo 可离线工作。云端模型、网页搜索和远程 MCP 服务器需要联网。"
          },
          {
            q: "我的聊天会离开我的电脑吗？",
            a: "开发者称，除非你启用同步或调用在线服务，聊天历史、知识库、设置和 API 密钥都留在你的设备上，使用自带密钥的请求直接发往你选择的提供商。据开发者称，Enconvo Cloud 模型和手机应用内的聊天会使用其服务器。"
          },
          {
            q: "Enconvo 免费吗？",
            a: "开发者的价格部分列出 $0“forever”的 Free 方案，使用你自己的 API 密钥或电脑上的模型时 AI 用量不限，会议、字幕、Live Talk 和知识库有上限。许可 $59 起，Cloud 方案按年付费每月 $4 起。"
          },
          {
            q: "电脑上的模型会消耗 Cloud 点数吗？",
            a: "开发者称，许可与 Cloud 方案叠加时，自带密钥和本地 AI 仍不受限，设备端听写模型也从不计入点数。Enconvo Cloud 模型会消耗点数。"
          },
          {
            q: "其他应用能使用 Enconvo 运行的模型吗？",
            a: "2.5.23 版本说明称可以：你的模型可通过兼容 OpenAI 和 Anthropic 的 API 为其他应用服务，并凭 API 密钥供其他电脑和手机使用。"
          },
          {
            q: "Enconvo 支持 MCP 吗？",
            a: "开发者称支持：MCP 服务器可通过 HTTP、SSE 或 stdio 连接，智能体可使用插件和技能。远程服务器需要联网。"
          },
          {
            q: "Enconvo 是本地 AI 吗？",
            a: "Enconvo 本身不是 AI 模型。据开发者称，它可通过 Ollama、LM Studio 或 MLX 使用你电脑上的模型，而 Enconvo Cloud 模型和部分功能使用在线服务。因此 PromptQuorum 把它归为混合型。"
          },
          {
            q: "Enconvo 是开源的吗？",
            a: "开发者称桌面应用核心为闭源，所有 Enconvo 扩展在 GitHub 上开源。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Enconvo 适合想在所有应用中使用同一个桌面助手的 Mac、Windows 和 Linux 用户；据开发者称，他们还可以在自己的电脑上使用 Ollama、LM Studio 或 MLX 的模型，除非使用同步或在线服务，聊天会留在设备上。",
          "保留意见：核心应用为闭源，Windows 和 Linux 版本标为测试版，云端模型、网页搜索和同步需要联网，所读页面没有记录模型的设置方法和硬件需求。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Enconvo 首页](https://www.enconvo.com) — 功能列表、价格部分和 FAQ，包括关于离线使用的回答。",
          "[下载页](https://www.enconvo.com/download) — 平台、要求和版本标注。",
          "[2.5.23 版本说明](https://www.enconvo.com/changelog/v-2-5-23) — 2026年12月18日的 2.5.23 版本及 Local LLM API 条目。",
          "[Android 页面](https://www.enconvo.com/android) — 配套应用与配对。",
          "[隐私政策](https://www.enconvo.com/privacy)和[服务条款](https://www.enconvo.com/terms) — 运营方、数据处理、退款。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 开发者为电脑上的模型列出的一种运行环境。",
          "[Raycast 评测](/zh/power-local-llm/raycast-review) — 带 AI 聊天并支持 Ollama 的启动器。",
          "[Everywhere 评测](/zh/power-local-llm/everywhere-review) — 支持 Ollama 的开源桌面助手。",
          "[结合 MCP 的本地 AI 智能体](/zh/power-local-llm/local-ai-agents-with-mcp)",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/enconvo-review-hero-ko.webp",
    title: "Enconvo 리뷰: 앱 안에서 쓰는 무료 AI 도우미",
    seoTitle: "Enconvo 리뷰: 앱 안에서 쓰는 무료 AI 도우미",
    intro: "Enconvo는 Mac, Windows, Linux용 데스크톱 AI 어시스턴트로, 개발사에 따르면 클라우드 모델과 사용자의 API 키에 더해 Ollama, LM Studio, MLX가 사용자 컴퓨터에서 구동하는 모델도 쓸 수 있습니다. 이 리뷰는 개발사의 페이지를 바탕으로 컴퓨터에서 실행된다고 하는 부분과 클라우드를 쓰는 부분을 정리합니다.",
    metaDescription: "Enconvo 리뷰: Mac, Windows, Linux 앱 안에서 작동하며 Ollama, LM Studio, MLX 모델을 지원합니다. Free 요금제, 설치 방법, 가격을 정리했습니다.",
    twitterDescription: "Enconvo 리뷰: Mac, Windows, Linux 앱 안에서 작동하며 Ollama, LM Studio, MLX 모델을 지원합니다. Free 요금제, 설치 방법, 가격을 정리했습니다.",
    audience: "설치 전에 Enconvo의 어느 부분이 개발사에 따르면 자신의 컴퓨터에서 Ollama, LM Studio, MLX 모델을 쓸 수 있는지, 무엇이 여전히 클라우드로 가는지, 요금제 가격이 얼마인지 알고 싶은 Mac, Windows, Linux 사용자.",
    readTime: "9분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Enconvo 리뷰",
    targetKeywords: [
      "enconvo 리뷰",
      "enconvo ollama",
      "enconvo lm studio",
      "enconvo mlx",
      "enconvo 가격",
      "enconvo 개인정보"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Enconvo는 Mac, Windows, Linux의 다른 앱 안에서 작동하는 AI 어시스턴트이며, Free 요금제로 내 API 키나 컴퓨터의 모델을 쓸 수 있습니다.** 개발사에 따르면 Ollama, LM Studio, MLX(Apple Silicon Mac)를 사용할 수 있고, 클라우드 모델, 웹 검색, 원격 MCP 서버에는 인터넷이 필요합니다. 핵심 앱은 비공개 소스입니다(2.5.23, 2026년 12월 18일).",
    quickAnswerTop: {
      ko: {
        question: "Enconvo는 내 컴퓨터에서 실행되는 AI 모델을 쓸 수 있나요?",
        answer: "Enconvo는 다른 앱 안에서 작동하며, 개발사에 따르면 Free 요금제로 컴퓨터의 모델을 쓸 수 있습니다. 개발사에 따르면 쓸 수 있습니다. FAQ는 Ollama, LM Studio, MLX(Apple Silicon Mac)로 구동하는 모델과 기기 내 음성 인식을 고르면 Enconvo가 오프라인으로 동작한다고 설명합니다. 클라우드 모델, 웹 검색, 원격 MCP 서버에는 여전히 인터넷 연결이 필요합니다.",
        bullets: [
          "개발사는 Ollama, LM Studio, MLX를 컴퓨터에서 언어 모델을 구동하는 방법으로 꼽으며, 이 경우 추론이 그 컴퓨터에 머문다고 설명합니다.",
          "2.5.23 릴리스 노트에 따르면 이런 모델은 OpenAI·Anthropic 호환 API를 통해 다른 앱에, API 키를 이용해 다른 컴퓨터와 휴대전화에도 제공될 수 있습니다.",
          "개발사는 내장 클라우드 모델이 Enconvo Cloud 포인트를 소비하고, 사용자의 API 키로 보내는 요청은 기기에서 제공업체로 직접 전송된다고 설명합니다.",
          "클라우드 모델에 보낸 데이터를 제공업체가 어떻게 처리하는지는 직접 확인해야 합니다. 이는 법률 자문이 아닙니다."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Enconvo 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Enconvo가 하는 일",
        anchor: "what-is-enconvo"
      },
      {
        label: "필요한 것",
        anchor: "requirements"
      },
      {
        label: "Enconvo 설치 방법",
        anchor: "setup"
      },
      {
        label: "내 컴퓨터의 모델을 쓰는 부분",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "데이터가 가는 곳",
        anchor: "privacy"
      },
      {
        label: "요금제와 가격",
        anchor: "pricing"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
      },
      {
        label: "한계",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Enconvo는 Mac, Windows, Linux용 데스크톱 AI 어시스턴트로, 개발사에 따르면 Ollama, LM Studio, MLX가 구동하는 모델을 자신의 컴퓨터에서 쓸 수 있고 클라우드 모델과 사용자의 API 키도 쓸 수 있습니다."
          },
          {
            type: "plain-terms",
            text: "개발사는 컴퓨터의 모델과 기기 내 음성 인식을 고르면 Enconvo가 오프라인으로 동작하고, 클라우드 모델, 웹 검색, 원격 MCP 서버에는 인터넷이 필요하다고 설명합니다."
          }
        ],
        items: [
          "하이브리드: 개발사에 따르면 모델은 사용자의 컴퓨터 또는 클라우드 제공업체에서 실행됩니다. FAQ는 컴퓨터의 모델용으로 Ollama, LM Studio, MLX(Apple Silicon Mac)를 꼽습니다.",
          "유지 관리: 개발사 릴리스 노트에 따르면 2.5.23이 2026년 12월 18일에 출시되었습니다.",
          "라이선스: 개발사에 따르면 데스크톱 앱 본체는 비공개 소스이고 확장 기능은 GitHub에서 오픈 소스입니다.",
          "비용: 개발사의 가격 섹션에는 자신의 API 키나 컴퓨터의 모델을 쓰는 Free 요금제(0달러), 59달러부터의 일회성 라이선스, 연 결제 시 월 4달러부터의 Cloud 요금제가 나와 있습니다.",
          "클라우드 부분: 개발사에 따르면 Enconvo Cloud 모델, 웹 검색, 원격 MCP 서버, 동기화는 온라인 서비스를 사용합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Enconvo를 설치, 테스트, 감사하지 않았습니다. 개인정보, 보관, 컴퓨터에 남는 데이터에 관한 서술은 개발사의 설명입니다. 클라우드 모델에 보내는 채팅, 파일, 화면 내용은 해당 제공업체에 전달되며, 그 처리 방식은 직접 확인해야 합니다(법률 자문이 아닙니다)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Enconvo 받기",
        content: [
          "**Enconvo는 개발사 웹사이트에서 Mac, Windows, Linux용으로 내려받습니다. 개발사는 데스크톱 앱 본체가 비공개 소스라고 밝힙니다.** iPhone(TestFlight 베타)과 Android(Google Play 및 APK)용 보조 앱이 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[enconvo.com](https://www.enconvo.com)"
          },
          {
            "항목": "다운로드(Mac, Windows, Linux)",
            "링크": "[enconvo.com/download](https://www.enconvo.com/download)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[enconvo.com/changelog](https://www.enconvo.com/changelog)"
          },
          {
            "항목": "Android 보조 앱",
            "링크": "[enconvo.com/android](https://www.enconvo.com/android)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[enconvo.com 가격 섹션](https://www.enconvo.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[enconvo.com/privacy](https://www.enconvo.com/privacy)"
          },
          {
            "항목": "이용 약관",
            "링크": "[enconvo.com/terms](https://www.enconvo.com/terms)"
          }
        ],
        note: "검토한 버전은 2.5.23으로, 개발사 릴리스 노트에 2026년 12월 18일로 표기되어 확인 시점의 최신 항목이었습니다. 다운로드 페이지는 Windows와 Linux 빌드를 \"Newest Beta\"로 표시합니다. 개발사 사이트는 한국어 버전([enconvo.com/ko](https://www.enconvo.com/ko))도 제공합니다. 개발사는 사용에 무료 계정이 필요하다고 설명합니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Enconvo"
        ],
        rows: [
          {
            "항목": "버전",
            Enconvo: "2.5.23"
          },
          {
            "항목": "최근 업데이트",
            Enconvo: "2026년 12월 18일 릴리스 노트 항목"
          },
          {
            "항목": "라이선스",
            Enconvo: "비공개 소스(본체, 개발사 설명)"
          },
          {
            "항목": "플랫폼",
            Enconvo: "Mac, Windows, Linux(개발사 페이지)"
          },
          {
            "항목": "처리 방식",
            Enconvo: "하이브리드, 개발사 설명(데이터가 가는 곳 참조)"
          },
          {
            "항목": "컴퓨터의 모델",
            Enconvo: "Ollama, LM Studio, MLX(개발사 FAQ)"
          },
          {
            "항목": "가격",
            Enconvo: "Free 요금제, 라이선스 59달러부터(개발사 페이지)"
          },
          {
            "항목": "개발사",
            Enconvo: "The Great Lionheart Pte. Ltd."
          }
        ]
      },
      whatIs: {
        id: "what-is-enconvo",
        title: "Enconvo가 하는 일",
        content: [
          "**개발사에 따르면 Enconvo는 네이티브 AI 어시스턴트 겸 에이전트로, App Sidebar, SmartBar, PopBar, Dynamic Island 같은 화면을 통해 다른 앱 안에서 동작하며 선택한 텍스트나 활성 창을 읽어 글쓰기, 받아쓰기, 회의 요약, 지식 베이스 검색, 작업 자동화를 수행합니다.** 개발사는 Computer Use와 Browser Use 에이전트, 플러그인, HTTP·SSE·stdio로 연결하는 MCP 서버도 꼽습니다.",
          "개발사는 Enconvo가 20개 이상의 제공업체, 기존 ChatGPT·Claude·Grok 구독, 사용자의 API 키, 그리고 컴퓨터의 모델에 연결된다고 설명합니다. 이 리뷰는 개발사가 말하는 컴퓨터에서 실행되는 부분과 클라우드를 쓰는 부분을 다룹니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "필요한 것",
        content: [
          "**개발사에 따르면 Enconvo에는 무료 계정이 필요하며, macOS 14 이상, 64비트 Windows 10(버전 2004 이상) 또는 Windows 11, Ubuntu 22.04·Debian 12·RHEL 9 같은 64비트 Linux를 지원한다고 합니다.** 컴퓨터에서 모델을 실행하기 위한 메모리, 저장 공간, 그래픽 최소 사양은 밝히지 않습니다."
        ],
        columns: [
          "항목",
          "개발사 설명"
        ],
        rows: [
          {
            "항목": "Mac",
            "개발사 설명": "macOS 14 이상, Apple Silicon 및 Intel"
          },
          {
            "항목": "Windows",
            "개발사 설명": "64비트 Windows 10(2004+) 및 11"
          },
          {
            "항목": "Linux",
            "개발사 설명": "64비트 Ubuntu 22.04, Debian 12, RHEL 9 이상"
          },
          {
            "항목": "MLX 모델",
            "개발사 설명": "Apple Silicon Mac"
          },
          {
            "항목": "Ollama / LM Studio",
            "개발사 설명": "각각의 앱, 최소 사양 언급 없음"
          },
          {
            "항목": "모델용 하드웨어",
            "개발사 설명": "최소 사양 언급 없음"
          }
        ],
        note: "개발사 FAQ는 Ollama, LM Studio, MLX를 언급하지만 Enconvo가 이를 대신 설치해 주는지, 어떻게 설정하는지는 밝히지 않습니다. 의존하기 전에 개발사 문서를 확인하십시오."
      },
      setup: {
        id: "setup",
        title: "Enconvo 설치 방법",
        numberedItems: [
          "아래 요구 사항을 확인하고 [enconvo.com/download](https://www.enconvo.com/download)에서 운영체제용 설치 파일을 받습니다.",
          "Mac은 Enconvo를 응용 프로그램으로 끌어다 놓고, Windows와 Linux는 설치 파일이나 패키지를 실행합니다.",
          "무료 계정으로 로그인합니다.",
          "컴퓨터의 모델을 쓰려면 Ollama나 LM Studio를 설치하거나 Apple Silicon Mac에서 MLX를 사용하고, Enconvo에서 그 모델을 고릅니다.",
          "데이터를 보내도 되는 제공업체의 API 키만 등록합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "내 컴퓨터의 모델을 쓰는 부분",
        content: [
          "**개발사 FAQ에 따르면 Ollama, LM Studio, MLX(Apple Silicon Mac)로 구동하는 모델과 기기 내 음성 인식을 고르면 Enconvo는 오프라인으로 동작하며, 추론은 사용자의 컴퓨터에 머뭅니다.** 같은 답변은 클라우드 모델, 웹 검색, 원격 MCP 서버에는 여전히 인터넷 연결이 필요하다고 밝힙니다."
        ],
        columns: [
          "부분",
          "개발사 설명"
        ],
        rows: [
          {
            "부분": "언어 모델과 채팅",
            "개발사 설명": "Ollama·LM Studio·MLX 모델, 클라우드는 선택"
          },
          {
            "부분": "음성 인식",
            "개발사 설명": "기기 내 모델, 클라우드 받아쓰기도 제공"
          },
          {
            "부분": "지식 베이스",
            "개발사 설명": "동기화를 켜지 않으면 컴퓨터에 저장"
          },
          {
            "부분": "Enconvo Cloud 모델",
            "개발사 설명": "온라인, Cloud 포인트 소비"
          },
          {
            "부분": "웹 검색, 원격 MCP",
            "개발사 설명": "인터넷 필요"
          },
          {
            "부분": "동기화",
            "개발사 설명": "유료 요금제 전용, 온라인"
          }
        ],
        items: [
          "**제공업체.** 개발사의 가격 섹션은 Free 요금제에 포함된 컴퓨터의 모델로 \"Ollama, LM Studio and MLX, fully offline\"을 꼽습니다.",
          "**다른 앱.** 2.5.23 릴리스 노트에 따르면 Local LLM 페이지가 OpenAI·Anthropic 호환 API로 다른 앱에서 모델을 쓰는 방법을 보여 주고, 네트워크, Tailscale 또는 Cloudflare 터널과 API 키로 다른 컴퓨터와 휴대전화가 쓸 수 있게 하는 옵션이 있습니다.",
          "**받아쓰기.** 가격 섹션에 따르면 기기 내 받아쓰기 모델은 무료이며 포인트에 집계되지 않고, Cloud Fast 한도는 클라우드 받아쓰기에 적용됩니다.",
          "**MCP.** 개발사는 MCP 서버를 HTTP, SSE, stdio로 연결할 수 있다고 설명합니다. stdio 서버가 어디서 실행되는지는 밝히지 않으며 원격 서버에는 인터넷이 필요합니다."
        ],
        note: "개발사는 어떤 모델이 Enconvo에서 잘 동작하는지 밝히지 않습니다. Ollama 자체가 로컬 AI인지는 별개의 문제로 [Ollama 리뷰](/ko/power-local-llm/ollama-review)에서 다룹니다."
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**사용 중인 앱에서 작업.** 텍스트를 선택하거나 현재 창을 사용해 작성이나 수정을 요청합니다.",
          "**받아쓰기.** 개발사에 따르면 기기 내 받아쓰기 모델은 무료입니다.",
          "**회의.** 요금제 한도 안에서 회의를 요약합니다.",
          "**모델 공유.** 2.5.23 릴리스 노트에 따르면 OpenAI 및 Anthropic 호환 API로 다른 앱에 제공할 수 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터가 가는 곳",
        content: [
          "**개발사의 개인정보 처리방침에 따르면 대화 기록, 채팅 세션, 플러그인 설정, 지식 베이스, 입력한 API 키는 기기에 저장되고 개발사 서버로 업로드되지 않습니다. 기기를 떠나는 데이터는 사용하는 모델과 기능에 따라 달라집니다.**"
        ],
        items: [
          "사용자의 API 키를 쓰는 경우 개발사에 따르면 Enconvo는 요청을 기기에서 해당 제공업체로 직접 보냅니다.",
          "내장 Enconvo Cloud 모델에 대해 개발사는 프롬프트와 응답을 데이터베이스에 저장하지 않고, 요청 일부를 포함할 수 있는 단기 운영 로그를 보관하며 최대 7일 후 삭제한다고 설명합니다.",
          "개발사는 데이터를 판매하지 않고, 광고를 표시하지 않으며, 콘텐츠를 AI 모델 학습에 쓰지 않는다고 밝힙니다.",
          "개발사에 따르면 iPhone과 Android 앱 안의 채팅은 개발사 서버를 통해 동기화되며 저장 시 암호화되지만 종단 간 암호화는 아닙니다. 휴대전화와 컴퓨터 사이의 연결은 종단 간 암호화됩니다.",
          "개발사는 웹사이트가 Google Analytics를 쓰고, 휴대전화 앱은 사용 데이터 공유를 켠 경우에만 PostHog를 쓰며 새 설치에서는 기본적으로 꺼져 있다고 설명합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "사용자의 책임: Enconvo 에이전트는 선택한 텍스트, 활성 창, 허용한 파일을 읽어 선택한 모델에 전달할 수 있습니다. 클라우드 모델이라면 그 내용은 해당 제공업체에 전달됩니다. 각 제공업체의 데이터 처리 방식을 확인하고, 보내는 내용에 포함된 타인의 데이터도 고려하십시오. 회의 요약이나 자막을 쓴다면 거주 지역에서 녹음에 다른 참석자의 동의가 필요한지 확인하십시오. 이는 법률 자문이 아닙니다."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "요금제와 가격",
        content: [
          "**개발사의 가격 섹션에 따르면 Free는 0달러 \"forever\"이며, 사용자의 API 키나 컴퓨터의 모델로 AI를 무제한 쓸 수 있고 회의, 자막, Live Talk에는 월별 한도가 있습니다.** 가격은 2026년 12월 24일에 확인했으며 미국 달러로 표시됩니다. 페이지에는 통화 코드나 세금 정보가 없습니다."
        ],
        columns: [
          "요금제",
          "가격(USD)",
          "포함 내용"
        ],
        rows: [
          {
            "요금제": "Free",
            "가격(USD)": "0달러",
            "포함 내용": "기기 1대, 일회성 Cloud 포인트 5,000"
          },
          {
            "요금제": "Standard 라이선스",
            "가격(USD)": "59달러 일회성",
            "포함 내용": "기기 2대, 업데이트 1년"
          },
          {
            "요금제": "Premium 라이선스",
            "가격(USD)": "119달러 일회성",
            "포함 내용": "기기 3대, 평생 업데이트"
          },
          {
            "요금제": "Teams 라이선스",
            "가격(USD)": "159달러 일회성, 5석",
            "포함 내용": "석당 +25달러"
          },
          {
            "요금제": "Cloud Starter",
            "가격(USD)": "월 4달러, 연 48달러",
            "포함 내용": "월별 Cloud 포인트"
          },
          {
            "요금제": "Cloud Plus / Pro",
            "가격(USD)": "월 8 / 40달러, 연 결제",
            "포함 내용": "더 많은 포인트, 동기화"
          },
          {
            "요금제": "Cloud Max",
            "가격(USD)": "월 100달러",
            "포함 내용": "가장 많은 Cloud 포인트"
          }
        ],
        note: "개발사에 따르면 라이선스에는 30일 환불 보증이 포함되고, 라이선스와 Cloud 요금제를 함께 쓸 수 있으며, Cloud 요금제는 세금 별도로 자동 갱신됩니다. 학생 할인과 대규모 팀용 제안도 언급하지만 여기서는 다루지 않습니다. 구매 전에 개발사 페이지에서 최신 가격을 확인하십시오."
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**전부 오프라인이라고 생각하기.** 클라우드 모델, 웹 검색, 원격 MCP 서버, Sync에는 인터넷이 필요합니다.",
          "**모델 선택이 개인정보와 무관하다고 생각하기.** 클라우드 모델을 쓰면 전달한 글, 창 내용, 파일이 해당 업체로 갑니다.",
          "**하드웨어 최소 사양을 기대하기.** 개발사는 밝히지 않았으니 메모리에 맞는 모델을 고르십시오.",
          "**Windows와 Linux 버전을 정식판으로 여기기.** 다운로드 페이지에는 “Newest Beta”라고 되어 있습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**모든 앱에서 쓸 수 있는 어시스턴트 하나를 원하는 Mac, Windows, Linux 사용자.** 개발사에 따르면 자신의 컴퓨터에서 Ollama, LM Studio, MLX 모델에 연결하는 선택지도 있습니다.",
          "**클라우드 모델과 자기 키 모델을 섞어 쓰며 채팅 창구를 하나로 하고 싶은 사용자.** 데이터 흐름은 선택한 모델에 따라 달라집니다.",
          "**MCP 서버나 플러그인을 AI 채팅에 연결하려는 사용자.** 개발사의 기능 페이지에 따른 것입니다."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "한계",
        items: [
          "**모델 실행 도구 설정.** FAQ는 Ollama, LM Studio, MLX를 언급하지만 절차와 하드웨어 최소 사양은 확인하지 않았습니다.",
          "**Windows와 Linux 빌드.** 다운로드 페이지는 이를 \"Newest Beta\"로 표시합니다.",
          "**코드.** 본체가 비공개 소스여서 코드를 확인할 수 없습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Enconvo와 대안 비교",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "Enconvo",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "Free 요금제, 59달러부터 / 비공개",
            "핵심 차이": "Ollama·LM Studio·MLX와 클라우드 모델을 쓰는 에이전트"
          },
          {
            "앱": "[Raycast](/ko/power-local-llm/raycast-review)",
            "플랫폼": "Mac, Windows, iPhone",
            "가격 / 라이선스": "프리미엄 / 비공개",
            "핵심 차이": "런처, Pro 요금제에서 Ollama 모델 사용"
          },
          {
            "앱": "[Everywhere](/ko/power-local-llm/everywhere-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "필요할 때 활성 창을 읽는 오픈 소스 어시스턴트"
          },
          {
            "앱": "[BoltAI](/ko/power-local-llm/boltai-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "프리미엄 / 비공개",
            "핵심 차이": "Ollama를 지원하는 네이티브 Mac AI 클라이언트"
          }
        ],
        note: "이들은 이웃한 앱이지 그대로 바꿔 쓸 수 있는 대체품이 아닙니다. 각 앱의 최신 가격, 라이선스, 플랫폼은 해당 앱 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Enconvo는 내 컴퓨터에서 AI 모델을 실행하나요?",
            a: "개발사에 따르면 가능합니다. FAQ는 Ollama, LM Studio, MLX(Apple Silicon Mac)로 구동하는 모델과 기기 내 음성 인식을 고르면 Enconvo가 오프라인으로 동작한다고 설명합니다. 클라우드 모델, 웹 검색, 원격 MCP 서버에는 인터넷이 필요합니다."
          },
          {
            q: "내 채팅이 컴퓨터 밖으로 나가나요?",
            a: "개발사는 동기화를 켜거나 온라인 서비스를 호출하지 않는 한 채팅 기록, 지식 베이스, 설정, API 키가 기기에 남고, 자기 키로 보내는 요청은 선택한 제공업체로 직접 간다고 설명합니다. 개발사에 따르면 Enconvo Cloud 모델과 휴대전화 앱 안의 채팅은 개발사 서버를 사용합니다."
          },
          {
            q: "Enconvo는 무료인가요?",
            a: "개발사의 가격 섹션에는 사용자의 API 키나 컴퓨터의 모델로 AI를 무제한 쓸 수 있는 Free 요금제가 0달러 \"forever\"로 나와 있으며, 회의, 자막, Live Talk, 지식 베이스에는 한도가 있습니다. 라이선스는 59달러부터, Cloud 요금제는 연 결제 시 월 4달러부터입니다."
          },
          {
            q: "컴퓨터의 모델도 Cloud 포인트를 소비하나요?",
            a: "개발사는 라이선스와 Cloud 요금제를 함께 써도 자기 키와 로컬 AI는 무제한으로 유지되고, 기기 내 받아쓰기 모델은 포인트에 집계되지 않는다고 설명합니다. Enconvo Cloud 모델은 포인트를 소비합니다."
          },
          {
            q: "다른 앱이 Enconvo가 실행하는 모델을 쓸 수 있나요?",
            a: "2.5.23 릴리스 노트에 따르면 가능합니다. 모델을 OpenAI·Anthropic 호환 API로 다른 앱에, API 키를 이용해 다른 컴퓨터와 휴대전화에 제공할 수 있습니다."
          },
          {
            q: "Enconvo는 MCP를 지원하나요?",
            a: "개발사는 지원한다고 밝힙니다. MCP 서버를 HTTP, SSE, stdio로 연결할 수 있고 에이전트는 플러그인과 스킬을 쓸 수 있습니다. 원격 서버에는 인터넷이 필요합니다."
          },
          {
            q: "Enconvo는 로컬 AI인가요?",
            a: "Enconvo는 AI 모델 자체가 아닙니다. 개발사에 따르면 Ollama, LM Studio, MLX를 통해 컴퓨터의 모델을 쓸 수 있지만 Enconvo Cloud 모델과 일부 기능은 온라인 서비스를 씁니다. 그래서 PromptQuorum은 하이브리드로 분류합니다."
          },
          {
            q: "Enconvo는 오픈 소스인가요?",
            a: "개발사는 데스크톱 앱 본체는 비공개 소스이고 모든 Enconvo 확장 기능은 GitHub에서 오픈 소스라고 밝힙니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "Enconvo는 모든 앱에서 쓸 데스크톱 어시스턴트 하나를 원하고, 개발사에 따르면 자신의 컴퓨터에서 Ollama, LM Studio, MLX 모델을 쓸 선택지도 원하는 Mac, Windows, Linux 사용자에게 어울립니다. 동기화나 온라인 서비스를 쓰지 않으면 채팅은 기기에 남습니다.",
          "유보 사항: 본체가 비공개 소스이고, Windows와 Linux 빌드는 베타로 표시되며, 클라우드 모델, 웹 검색, 동기화에는 인터넷이 필요하고, 모델 설정과 하드웨어 요구 사항은 읽은 페이지에 문서화되어 있지 않습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Enconvo 홈페이지](https://www.enconvo.com) — 기능 목록, 가격 섹션, 오프라인 사용에 관한 답변이 있는 FAQ.",
          "[다운로드 페이지](https://www.enconvo.com/download) — 플랫폼, 요구 사항, 빌드 표기.",
          "[릴리스 노트 2.5.23](https://www.enconvo.com/changelog/v-2-5-23) — 2026년 12월 18일의 2.5.23 버전과 Local LLM API 항목.",
          "[Android 페이지](https://www.enconvo.com/android) — 보조 앱과 페어링.",
          "[개인정보 처리방침](https://www.enconvo.com/privacy)과 [이용 약관](https://www.enconvo.com/terms) — 운영자, 데이터 처리, 환불."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 개발사가 컴퓨터의 모델용으로 꼽는 실행 환경.",
          "[Raycast 리뷰](/ko/power-local-llm/raycast-review) — AI 채팅과 Ollama를 지원하는 런처.",
          "[Everywhere 리뷰](/ko/power-local-llm/everywhere-review) — Ollama를 지원하는 오픈 소스 데스크톱 어시스턴트.",
          "[MCP를 활용한 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp)",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
