// Kerlig Review: a Mac writing and chat app that, per its maker, works with the user's own API keys for cloud providers and with Apple Foundation Models, Ollama and LM Studio as local models (hybrid)
// Slug: kerlig-review
// Companion to: raycast-review, everywhere-review, boltai-review, ollama-review
// Sources: the maker's own pages, all read 2026-12-24: kerlig.com (home incl. pricing and FAQ, /download, /releases, /privacy, /eula, /llms.txt),
// kerlig.com/help (integrations/ollama/running-local-models, agentic-mode/overview, guides/dictation). NOT hands-on tested: PromptQuorum did not install or run the app.
// Official website: kerlig.com (English only; no localized versions probed). Stale-project warning is OFF (version 2.13.0 dated 2026-12-08).
// Prices: USD as printed on the maker's home page, read 2026-12-24 (Basic $49, Pro $79, Team $297, one-time); every maker statement is attributed in all 9 locales.
// Scope: which models can run on the Mac (Apple Foundation Models, Ollama, LM Studio per the maker), what goes to cloud providers, price, licence; no offline-use claim (not stated by the maker).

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
    heroImage: "/images/kerlig-review-hero-en.webp",
    title: "Kerlig Review: AI Writing in Any Mac App, with Local Models",
    seoTitle: "Kerlig Review: Mac AI Writing App with Ollama, LM Studio",
    intro: "Kerlig is a Mac app for writing and chatting with AI in any app via a hotkey; according to its maker, you can use your own API keys for cloud providers or models from Apple Foundation Models, Ollama and LM Studio on your Mac. This review covers what runs on the Mac, what goes to the cloud, setup and price.",
    metaDescription: "Kerlig review: press a hotkey to write and chat with AI in any Mac app, using Ollama, LM Studio, Apple Foundation Models or your own API keys.",
    twitterDescription: "Kerlig review: a Mac hotkey writing and chat app that can use Ollama, LM Studio and Apple Foundation Models. Setup, data flow and price.",
    audience: "Mac users who write in many apps and want to know, before paying, which Kerlig features can use models from Ollama, LM Studio or Apple Foundation Models, what still goes to cloud providers and what the one-time licence costs, according to the maker.",
    readTime: "9 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Kerlig review",
    targetKeywords: [
      "kerlig review",
      "kerlig ollama",
      "kerlig lm studio",
      "kerlig mac ai writing app",
      "kerlig price",
      "kerlig privacy"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Kerlig 2.13.0 (8 December 2026) lets you write and chat with AI in any Mac app through a hotkey, using your own API keys or, as its maker says, local models from Apple Foundation Models, Ollama and LM Studio.** The maker says messages go directly from your device to the provider you choose, and its help page says that with Ollama \"Everything stays on your Mac\".",
    quickAnswerTop: {
      en: {
        question: "Can Kerlig use AI models that run on my own Mac?",
        answer: "According to the maker, yes: its home page lists Apple Foundation Models, Ollama and LM Studio as local models, and says access to them is free. Cloud providers such as OpenAI, Anthropic and Google receive your messages when you pick them, per the maker.",
        bullets: [
          "The maker says Ollama models can use Kerlig's tools and your MCP servers when Ollama reports tool support, and models added by hand, for example from LM Studio, need the Tools option turned on.",
          "The maker says Apple Foundation Models need macOS 26; its release notes describe a 3-billion-parameter on-device model with a 4,096-token context window.",
          "The maker's dictation guide says Kerlig uses native macOS Dictation, so where speech is processed depends on your macOS settings.",
          "What a cloud provider or an MCP server does with data you send is for you to check; this is not legal advice."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Kerlig",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Kerlig",
        anchor: "setup"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Kerlig Does",
        anchor: "what-is-kerlig"
      },
      {
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "Which Models Run on Your Mac",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Where Your Data Goes",
        anchor: "privacy"
      },
      {
        label: "Licences and Prices",
        anchor: "pricing"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "Kerlig is a Mac app for writing and chatting with AI that, according to its maker, works with your own API keys for cloud providers and with Apple Foundation Models, Ollama and LM Studio as local model options."
          },
          {
            type: "plain-terms",
            text: "You pick the model: the maker says messages go straight from your device to a cloud provider you choose, or to a model from Ollama, LM Studio or Apple Foundation Models on your Mac; the maker says it does not collect chat data on its own server."
          }
        ],
        items: [
          "Hybrid: local models run on your Mac and cloud models run at providers, according to the maker; you choose per chat.",
          "Latest release: 2.13.0, dated 8 December 2026 in the maker’s release notes; it lets you ask Kerlig to set up actions and hotkeys.",
          "Licence: the app is closed source; the maker's licence terms name its licensor and Polish law.",
          "Cost: the maker lists a one-time price of $49 for one Mac, with no subscription; cloud providers bill your own API usage separately.",
          "Cloud parts: the maker says cloud providers receive your messages when you use them, and dictation uses native macOS Dictation."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not installed, tested or audited Kerlig. Statements about privacy, storage and what stays on your Mac are the maker's own. Text, files and screen content you send to a cloud provider or an MCP server reach that service; what it does with them is yours to check (not legal advice)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Kerlig",
        content: [
          "**Kerlig is a download from the maker's website for Mac, with separate installers for Apple silicon and Intel; the app is closed source.** For local models you also install Ollama or LM Studio, according to the maker's help pages."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website and prices",
            Link: "[kerlig.com](https://www.kerlig.com)"
          },
          {
            Item: "Download",
            Link: "[kerlig.com/download](https://www.kerlig.com/download)"
          },
          {
            Item: "Release notes",
            Link: "[kerlig.com/releases](https://www.kerlig.com/releases)"
          },
          {
            Item: "Ollama help page",
            Link: "[kerlig.com help](https://www.kerlig.com/help/integrations/ollama/running-local-models)"
          },
          {
            Item: "Agentic Mode help page",
            Link: "[kerlig.com help](https://www.kerlig.com/help/agentic-mode/overview)"
          },
          {
            Item: "Privacy policy",
            Link: "[kerlig.com/privacy](https://www.kerlig.com/privacy)"
          },
          {
            Item: "Licence terms (EULA)",
            Link: "[kerlig.com/eula](https://www.kerlig.com/eula)"
          }
        ],
        note: "Version reviewed: 2.13.0, dated 8 December 2026 in the maker's release notes, the latest entry at the time of checking."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Kerlig",
        content: [
          "**Download the build for your Mac, set a hotkey and connect a model.** The steps follow the maker’s [download page](https://www.kerlig.com/download) and [Ollama help page](https://www.kerlig.com/help/integrations/ollama/running-local-models)."
        ],
        numberedItems: [
          "Download the Apple silicon or Intel installer. The download page says a 7-day trial is included.",
          "Define a hotkey, then add an API key from a provider, or a local model.",
          "For Ollama: install and launch it, then switch models on under Settings, Integrations, Ollama; Kerlig downloads them.",
          "To check a model for tool support, run `ollama show <model>` and look for `tools` under Capabilities.",
          "Select text in any app, press the hotkey and pick an action."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Kerlig"
        ],
        rows: [
          {
            Attribute: "Version",
            Kerlig: "2.13.0"
          },
          {
            Attribute: "Last updated",
            Kerlig: "Release notes entry of 8 December 2026"
          },
          {
            Attribute: "Licence",
            Kerlig: "Closed source"
          },
          {
            Attribute: "Platform",
            Kerlig: "Mac, macOS 12 or later (maker's home page)"
          },
          {
            Attribute: "Processing",
            Kerlig: "Hybrid, per the maker (see Where Your Data Goes)"
          },
          {
            Attribute: "Models on your Mac",
            Kerlig: "Apple Foundation Models, Ollama, LM Studio (maker)"
          },
          {
            Attribute: "Price",
            Kerlig: "One-time $49 for 1 Mac (maker's page)"
          },
          {
            Attribute: "Maker",
            Kerlig: "Licensor Jarek Ceborski (Poland, per EULA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kerlig",
        title: "What Kerlig Does",
        content: [
          "**According to its maker, Kerlig is an AI writing app for Mac that works in any app: you select text, press a hotkey and run an action such as fixing spelling, translating or summarising, or ask a question in a chat.** The maker's pages also list chatting with documents, web pages and images, presets, a prompt library and Agentic Mode.",
          "Agentic Mode lets the AI use tools while it answers. The maker says the built-in tools are read-only and cover reading the window you work in, searching the web, fetching links, checking the clipboard and searching past chats, and that MCP servers you connect add further tools, each under an Allow, Ask or Deny policy you control.",
          "Besides local models, the maker lists cloud providers you reach with your own API key: OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, Perplexity, xAI, Mistral and Amazon Bedrock."
        ]
      },
      requirements: {
        id: "requirements",
        title: "What You Need",
        content: [
          "**According to the maker's home page, Kerlig runs on macOS 12 or later, on Apple silicon and Intel Macs.** The maker's release notes add that Apple Foundation Models need macOS 26."
        ],
        columns: [
          "Item",
          "Per the maker"
        ],
        rows: [
          {
            Item: "Mac",
            "Per the maker": "macOS 12 or later; Apple silicon and Intel"
          },
          {
            Item: "Apple Foundation Models",
            "Per the maker": "Needs macOS 26 (release notes)"
          },
          {
            Item: "Ollama models",
            "Per the maker": "Ollama app installed and running"
          },
          {
            Item: "LM Studio models",
            "Per the maker": "LM Studio listed; no help page found"
          },
          {
            Item: "Cloud models",
            "Per the maker": "Your own API key from a provider"
          },
          {
            Item: "Hardware for models",
            "Per the maker": "Depends on model size; see Ollama's guidance"
          }
        ],
        note: "The maker's Ollama help page points to Ollama's own memory guidance: at least 8 GB of RAM for 7B models, 16 GB for 13B models and 32 GB for 33B models."
      },
      localModels: {
        id: "local-models",
        title: "Which Models Run on Your Mac",
        content: [
          "**According to the maker, Kerlig lists three local options, Apple Foundation Models, Ollama and LM Studio, and says access to them is free; the cloud providers are separate.**"
        ],
        columns: [
          "Option",
          "What the maker says"
        ],
        rows: [
          {
            Option: "Apple Foundation Models",
            "What the maker says": "On-device model, needs macOS 26 (2.5.0)"
          },
          {
            Option: "Ollama",
            "What the maker says": "Models from the Ollama app; tools since 2.10.1"
          },
          {
            Option: "LM Studio",
            "What the maker says": "Listed as local; tools on hand-added models"
          },
          {
            Option: "Cloud providers",
            "What the maker says": "Your API key; messages go to the provider"
          }
        ],
        items: [
          "**Ollama setup.** The maker says you install and launch Ollama, then switch on models under Settings, Integrations, Ollama; Kerlig starts downloading them, and you can add other models by name.",
          "**Tools with local models.** The maker says Ollama models can use Kerlig's tools and your MCP servers when Ollama reports tool support, and that models marked \"no tools\" answer without them; models added by hand, for example from LM Studio, need the Tools option switched on.",
          "**Stays on the Mac.** The maker's Ollama page says that with Ollama \"Everything stays on your Mac\", and its text file for AI systems describes a calendar question answered by an Ollama model with the model, server and calendar all on the Mac.",
          "**Apple Foundation Models.** The maker's release notes of 21 September 2025 describe a 3-billion-parameter on-device model with a 4,096-token context window and 15 languages.",
          "**Offline.** The maker’s help pages say nothing explicit about using the whole app without internet; an Ollama model keeps its processing on the Mac, per the maker."
        ],
        note: "Whether Ollama itself is local AI is a separate question covered in the [Ollama review](/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**Most use is select, hotkey, action.**"
        ],
        items: [
          "Proofread a Slack reply with “Fix spelling and grammar” before you send it.",
          "Ask a question about the window you are working in; in Agentic Mode the AI can read it after you approve the tool.",
          "Type a request such as a new action for meeting notes, and version 2.13.0 sets it up after asking you.",
          "Use Show Text Difference to see which words changed."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**These come from the maker’s [help pages](https://www.kerlig.com/help/agentic-mode/overview).**"
        ],
        items: [
          "Picking a model without tool support: it shows “no tools” next to its name and answers without tools.",
          "Not restarting Kerlig after updating Ollama, so it does not re-check what models can do.",
          "Leaving Tools switched off for a hand-added model, for example from LM Studio.",
          "Connecting many MCP tools you do not use: their descriptions add tokens to each request.",
          "Choosing an Ollama model too large for your RAM; the maker quotes Ollama’s guidance of 8, 16 and 32 GB for 7B, 13B and 33B models."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Where Your Data Goes",
        content: [
          "**According to the maker's privacy policy, your API keys, chat history and chat messages are stored only on your device, messages go directly from your device to the provider you choose with your own key, and Kerlig does not collect or store chat data on its backend server.**"
        ],
        items: [
          "With a cloud provider, the maker says the provider receives your messages; with Ollama, the maker says everything stays on your Mac.",
          "The maker says Agentic Mode tools can add window text, clipboard contents, fetched web pages or chat snippets to requests, and that each tool needs your approval before its first use.",
          "The maker says MCP servers you connect receive the arguments of the model's tool calls and follow their own policies; MCP credentials are stored encrypted on your device.",
          "The maker says purchases store your email address and licence key in its database, and the app sends the licence key to a licence server to validate it.",
          "The maker says the app sends anonymous interaction events with a device identifier to its own database on servers in Amsterdam, and crash reports to Sentry with a device identifier, device type and OS version.",
          "For copies bought through Setapp, the maker says AI requests made with a Setapp subscription pass through its server and Setapp's AI Gateway and that it does not store their content."
        ],
        callouts: [
          {
            type: "note",
            text: "Your responsibility: if you dictate, write or paste text about other people, or record or transcribe meetings, check the consent and data protection rules that apply to you and how each provider handles the data. Everything you type, say or select in Kerlig can reach the model you chose. This is not legal advice."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Licences and Prices",
        content: [
          "**According to the maker's home page, Kerlig is a one-time purchase with no subscription: $49 for one Mac, $79 for two Macs and $297 for ten Macs.** Prices were read on 24 December 2026 and are shown in US dollars; the maker says VAT may apply."
        ],
        columns: [
          "Licence",
          "Price (USD)",
          "Includes"
        ],
        rows: [
          {
            Licence: "Basic",
            "Price (USD)": "$49 one-time",
            Includes: "1 Mac; 48-hour email support"
          },
          {
            Licence: "Pro",
            "Price (USD)": "$79 one-time",
            Includes: "2 Macs; 24-hour email support"
          },
          {
            Licence: "Team",
            "Price (USD)": "$297 one-time",
            Includes: "10 Macs; priority support"
          },
          {
            Licence: "Cloud AI usage",
            "Price (USD)": "Billed by provider",
            Includes: "Your own API key"
          }
        ],
        note: "The maker says all licences include lifetime app updates and offers a 14-day money-back guarantee; its download page also says a 7-day trial is included, while the home page names no trial. The maker says you pay AI providers separately for the tokens you use. Confirm the current prices and terms on the maker's page before buying."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Mac users who write in many apps** and want one hotkey tool for proofreading, rewriting and chat, per the maker's description.",
          "**People who mix cloud and Ollama or LM Studio models** and want one model picker, with the data flow depending on the model chosen.",
          "**People who prefer a one-time licence** over a subscription, according to the maker's pricing."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kerlig vs. Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "Kerlig",
            Platforms: "Mac",
            "Price / license": "One-time $49, per maker / closed",
            "Key difference": "Hotkey writing and chat; Ollama, LM Studio, Apple models"
          },
          {
            App: "[Raycast](/power-local-llm/raycast-review)",
            Platforms: "Mac, Windows, iPhone",
            "Price / license": "See its review",
            "Key difference": "Launcher; Ollama models on Pro"
          },
          {
            App: "[Everywhere](/power-local-llm/everywhere-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "See its review",
            "Key difference": "Open-source assistant that reads your active window on demand"
          },
          {
            App: "[BoltAI](/power-local-llm/boltai-review)",
            Platforms: "macOS",
            "Price / license": "See its review",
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
            q: "Does Kerlig run AI models on my Mac?",
            a: "According to the maker, it can: it lists Apple Foundation Models, Ollama and LM Studio as local models, and says access to them is free. Cloud providers you reach with your own API key run elsewhere."
          },
          {
            q: "Do my messages leave my Mac?",
            a: "The maker says messages go directly from your device to the provider you choose, and that with Ollama everything stays on your Mac. It also says it does not collect or store chat data on its backend server, but sends anonymous usage events, crash reports and licence checks."
          },
          {
            q: "Does Kerlig need a subscription?",
            a: "No, according to the maker: it sells one-time licences at $49, $79 and $297 and says there is no subscription. You pay cloud AI providers separately for the tokens you use; the maker says access to local models is free."
          },
          {
            q: "Can local models use Kerlig's tools and MCP servers?",
            a: "The maker says yes for Ollama models that report tool support, and for hand-added models, such as those from LM Studio, once the Tools option is switched on; models marked \"no tools\" answer without them."
          },
          {
            q: "Does Kerlig work offline?",
            a: "The maker’s help pages do not say that the whole app works without internet. They say a model from Ollama on your Mac keeps its processing on the Mac."
          },
          {
            q: "Is dictation processed on my Mac?",
            a: "The maker's dictation guide says Kerlig uses native macOS Dictation, so where speech is processed depends on your macOS Dictation settings, which the guide does not cover."
          },
          {
            q: "Is Kerlig local AI?",
            a: "Kerlig is not an AI model. According to the maker, it can use models from Apple Foundation Models, Ollama and LM Studio on your Mac, and also cloud providers with your own key. That makes it a hybrid app."
          },
          {
            q: "Is Kerlig open source?",
            a: "No, the app is closed source and licensed under the maker's end user licence agreement, which names Jarek Ceborski as licensor and Polish law."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kerlig suits Mac users who want one hotkey tool for writing and chat that, according to the maker, can use their own API keys or models from Apple Foundation Models, Ollama and LM Studio, for a one-time price.",
          "The limits to weigh: the app is closed source and Mac only, everything that is not a local model goes to a cloud provider, the maker’s pages say nothing explicit about offline use, and dictation relies on macOS Dictation."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Kerlig home page](https://www.kerlig.com) — features, providers, local models, prices, requirements.",
          "[Release notes](https://www.kerlig.com/releases) — version 2.13.0 of 8 December 2026; Ollama, LM Studio and Apple Foundation Models entries.",
          "[Download page](https://www.kerlig.com/download) — installers for Apple silicon and Intel, trial wording.",
          "[Ollama help page](https://www.kerlig.com/help/integrations/ollama/running-local-models) — setup and what stays on your Mac.",
          "[Agentic Mode help page](https://www.kerlig.com/help/agentic-mode/overview) and [dictation guide](https://www.kerlig.com/help/guides/dictation) — tools, MCP, approvals, dictation.",
          "[Privacy policy](https://www.kerlig.com/privacy) — storage, telemetry, licence checks, Setapp.",
          "[Licence terms (EULA)](https://www.kerlig.com/eula) — licensor, governing law."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Ollama Review](/power-local-llm/ollama-review) — the runtime Kerlig uses for local models.",
          "[Raycast Review](/power-local-llm/raycast-review) — a Mac launcher with Ollama support on its Pro plan.",
          "[Everywhere Review](/power-local-llm/everywhere-review) — an open-source desktop assistant with Ollama support.",
          "[BoltAI Review](/power-local-llm/boltai-review) — a native Mac AI client.",
          "[Local AI Agents with MCP](/power-local-llm/local-ai-agents-with-mcp)",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Kerlig Review: AI Writing in Any Mac App, with Local Models",
      description: "Kerlig review: press a hotkey to write and chat with AI in any Mac app, using Ollama, LM Studio, Apple Foundation Models or your own API keys.",
      url: "https://www.promptquorum.com/power-local-llm/kerlig-review",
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
        audienceType: "Mac users evaluating a writing and chat app with Ollama, LM Studio and Apple Foundation Models support"
      },
      about: [
        {
          "@type": "Thing",
          name: "Kerlig"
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
          name: "macOS"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/kerlig-review"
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
          name: "Kerlig Review",
          item: "https://www.promptquorum.com/power-local-llm/kerlig-review"
        }
      ]
    },
    originalSource: "https://www.kerlig.com",
    nugget: {
      angle: "hotkey AI writing and chat in any Mac app, local models included",
      fact: "The maker describes a Mac app that runs writing actions and chat in any app through a hotkey and lists Apple Foundation Models, Ollama and LM Studio as local models.",
      sourceUrl: "https://www.kerlig.com",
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
    heroImage: "/images/kerlig-review-hero-de.webp",
    title: "Kerlig Review: KI-Schreiben in jeder Mac-App, auch lokal",
    seoTitle: "Kerlig Review: KI-Schreib-App für den Mac mit Ollama",
    intro: "Kerlig ist eine Mac-App, mit der Sie per Tastenkürzel in jeder App mit KI schreiben und chatten; laut Hersteller nutzen Sie dafür eigene API-Schlüssel für Cloud-Anbieter oder Modelle von Apple Foundation Models, Ollama und LM Studio auf Ihrem Mac. Diese Rezension behandelt, was auf dem Mac läuft, was in die Cloud geht, Einrichtung und Preis.",
    metaDescription: "Kerlig Review: Per Tastenkürzel in jeder Mac-App mit KI schreiben, mit Ollama, LM Studio, Apple Foundation Models oder eigenen API-Schlüsseln.",
    twitterDescription: "Kerlig Review: Schreib- und Chat-App für den Mac mit Tastenkürzel, Ollama, LM Studio und Apple Foundation Models. Einrichtung, Datenfluss, Preis.",
    audience: "Mac-Nutzerinnen und -Nutzer, die in vielen Apps schreiben und vor dem Kauf wissen möchten, welche Kerlig-Funktionen laut Hersteller Modelle aus Ollama, LM Studio oder Apple Foundation Models nutzen können, was weiter an Cloud-Anbieter geht und was die einmalige Lizenz kostet.",
    readTime: "9 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Kerlig Rezension",
    targetKeywords: [
      "kerlig rezension",
      "kerlig ollama",
      "kerlig lm studio",
      "kerlig mac ki schreib app",
      "kerlig preis",
      "kerlig datenschutz"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Mit Kerlig 2.13.0 (8. Dezember 2026) schreiben und chatten Sie per Tastenkürzel in jeder Mac-App mit KI, mit eigenen API-Schlüsseln oder laut Hersteller mit lokalen Modellen aus Apple Foundation Models, Ollama und LM Studio.** Der Hersteller sagt, Nachrichten gingen direkt von Ihrem Gerät an den gewählten Anbieter, und seine Hilfeseite schreibt zu Ollama: „Everything stays on your Mac“.",
    quickAnswerTop: {
      de: {
        question: "Kann Kerlig KI-Modelle nutzen, die auf meinem eigenen Mac laufen?",
        answer: "Laut Hersteller ja: Seine Startseite nennt Apple Foundation Models, Ollama und LM Studio als lokale Modelle und sagt, der Zugriff darauf sei kostenlos. Cloud-Anbieter wie OpenAI, Anthropic und Google erhalten laut Hersteller Ihre Nachrichten, wenn Sie sie wählen.",
        bullets: [
          "Der Hersteller sagt, Ollama-Modelle könnten Kerligs Tools und Ihre MCP-Server nutzen, wenn Ollama Tool-Unterstützung meldet; von Hand hinzugefügte Modelle, etwa aus LM Studio, brauchen die eingeschaltete Option „Tools“.",
          "Der Hersteller sagt, Apple Foundation Models brauchen macOS 26; seine Release-Notes beschreiben ein Modell mit 3 Milliarden Parametern auf dem Gerät und einem Kontextfenster von 4.096 Token.",
          "Die Diktat-Anleitung des Herstellers sagt, Kerlig nutze das native macOS-Diktat; wo die Sprache verarbeitet wird, hängt also von Ihren macOS-Einstellungen ab.",
          "Was ein Cloud-Anbieter oder ein MCP-Server mit gesendeten Daten macht, müssen Sie selbst prüfen; das ist keine Rechtsberatung."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Kerlig beziehen",
        anchor: "get-it"
      },
      {
        label: "Kerlig einrichten",
        anchor: "setup"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Kerlig macht",
        anchor: "what-is-kerlig"
      },
      {
        label: "Das brauchen Sie",
        anchor: "requirements"
      },
      {
        label: "Welche Modelle auf Ihrem Mac laufen",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Wohin Ihre Daten gehen",
        anchor: "privacy"
      },
      {
        label: "Lizenzen und Preise",
        anchor: "pricing"
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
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
            text: "Kerlig ist eine Mac-App zum Schreiben und Chatten mit KI, die laut Hersteller mit eigenen API-Schlüsseln für Cloud-Anbieter arbeitet und Apple Foundation Models, Ollama und LM Studio als lokale Modelloptionen nennt."
          },
          {
            type: "plain-terms",
            text: "Sie wählen das Modell: Laut Hersteller gehen Nachrichten direkt von Ihrem Gerät an einen Cloud-Anbieter Ihrer Wahl oder an ein Modell aus Ollama, LM Studio oder Apple Foundation Models auf Ihrem Mac; Chatdaten sammle der Hersteller auf seinem eigenen Server nicht."
          }
        ],
        items: [
          "Hybrid: Lokale Modelle laufen laut Hersteller auf Ihrem Mac, Cloud-Modelle bei den Anbietern; Sie wählen pro Chat.",
          "Neueste Version: 2.13.0, in den Release-Notes des Herstellers auf den 8. Dezember 2026 datiert; Sie können Kerlig nun Aktionen und Tastenkürzel einrichten lassen.",
          "Lizenz: Die App hat geschlossenen Quellcode; die Lizenzbedingungen des Herstellers nennen den Lizenzgeber und polnisches Recht.",
          "Kosten: Der Hersteller nennt einen Einmalpreis von 49 $ für einen Mac, ohne Abonnement; Cloud-Anbieter rechnen Ihre eigene API-Nutzung gesondert ab.",
          "Cloud-Anteile: Laut Hersteller erhalten Cloud-Anbieter Ihre Nachrichten, wenn Sie sie nutzen, und das Diktat nutzt das native macOS-Diktat."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Kerlig weder installiert noch getestet oder geprüft. Aussagen zu Datenschutz, Speicherung und dem, was auf Ihrem Mac bleibt, stammen vom Hersteller. Texte, Dateien und Bildschirminhalte, die Sie an einen Cloud-Anbieter oder MCP-Server senden, erreichen diesen Dienst; was er damit macht, müssen Sie selbst prüfen (keine Rechtsberatung)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kerlig beziehen",
        content: [
          "**Kerlig ist ein Download von der Website des Herstellers für den Mac, mit getrennten Installern für Apple Silicon und Intel; die App hat geschlossenen Quellcode.** Für lokale Modelle installieren Sie zusätzlich Ollama oder LM Studio, laut den Hilfeseiten des Herstellers."
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Website und Preise",
            Link: "[kerlig.com](https://www.kerlig.com)"
          },
          {
            Eintrag: "Download",
            Link: "[kerlig.com/download](https://www.kerlig.com/download)"
          },
          {
            Eintrag: "Release-Notes",
            Link: "[kerlig.com/releases](https://www.kerlig.com/releases)"
          },
          {
            Eintrag: "Hilfeseite zu Ollama",
            Link: "[kerlig.com Hilfe](https://www.kerlig.com/help/integrations/ollama/running-local-models)"
          },
          {
            Eintrag: "Hilfeseite zum Agentic Mode",
            Link: "[kerlig.com Hilfe](https://www.kerlig.com/help/agentic-mode/overview)"
          },
          {
            Eintrag: "Datenschutzerklärung",
            Link: "[kerlig.com/privacy](https://www.kerlig.com/privacy)"
          },
          {
            Eintrag: "Lizenzbedingungen (EULA)",
            Link: "[kerlig.com/eula](https://www.kerlig.com/eula)"
          }
        ],
        note: "Geprüfte Version: 2.13.0, in den Release-Notes des Herstellers auf den 8. Dezember 2026 datiert und zum Zeitpunkt der Prüfung der neueste Eintrag."
      },
      setup: {
        id: "setup",
        title: "Kerlig einrichten",
        content: [
          "**Laden Sie die Version für Ihren Mac, legen Sie ein Tastenkürzel fest und verbinden Sie ein Modell.** Die Schritte folgen der [Download-Seite](https://www.kerlig.com/download) und der [Ollama-Hilfe](https://www.kerlig.com/help/integrations/ollama/running-local-models) des Herstellers."
        ],
        numberedItems: [
          "Laden Sie das Installationspaket für Apple Silicon oder Intel. Laut Download-Seite ist eine 7-Tage-Testphase enthalten.",
          "Legen Sie ein Tastenkürzel fest und hinterlegen Sie einen API-Schlüssel eines Anbieters oder ein lokales Modell.",
          "Für Ollama: installieren und starten, dann Modelle unter Einstellungen, Integrations, Ollama aktivieren; Kerlig lädt sie herunter.",
          "Prüfen Sie die Tool-Unterstützung mit `ollama show <model>`: unter Capabilities sollte `tools` stehen.",
          "Markieren Sie Text in einer beliebigen App, drücken Sie das Tastenkürzel und wählen Sie eine Aktion."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Kerlig"
        ],
        rows: [
          {
            Merkmal: "Version",
            Kerlig: "2.13.0"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            Kerlig: "Release-Notes-Eintrag vom 8. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Kerlig: "Geschlossener Quellcode"
          },
          {
            Merkmal: "Plattform",
            Kerlig: "Mac, macOS 12 oder neuer (Startseite des Herstellers)"
          },
          {
            Merkmal: "Verarbeitung",
            Kerlig: "Hybrid, laut Hersteller (siehe Wohin Ihre Daten gehen)"
          },
          {
            Merkmal: "Modelle auf Ihrem Mac",
            Kerlig: "Apple Foundation Models, Ollama, LM Studio (Hersteller)"
          },
          {
            Merkmal: "Preis",
            Kerlig: "Einmalig 49 $ für 1 Mac (Seite des Herstellers)"
          },
          {
            Merkmal: "Hersteller",
            Kerlig: "Lizenzgeber Jarek Ceborski (Polen, laut EULA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kerlig",
        title: "Was Kerlig macht",
        content: [
          "**Laut Hersteller ist Kerlig eine KI-Schreib-App für den Mac, die in jeder App funktioniert: Sie markieren Text, drücken ein Tastenkürzel und führen eine Aktion wie Rechtschreibung korrigieren, Übersetzen oder Zusammenfassen aus oder stellen im Chat eine Frage.** Die Seiten des Herstellers nennen außerdem Chats mit Dokumenten, Webseiten und Bildern, Presets, eine Prompt-Bibliothek und den Agentic Mode.",
          "Im Agentic Mode kann die KI beim Antworten Tools nutzen. Der Hersteller sagt, die eingebauten Tools seien schreibgeschützt und deckten das Lesen des Fensters, in dem Sie arbeiten, die Websuche, das Abrufen von Links, die Zwischenablage und die Suche in früheren Chats ab; verbundene MCP-Server fügten weitere Tools hinzu, jeweils mit einer Richtlinie Allow, Ask oder Deny, die Sie steuern.",
          "Neben lokalen Modellen nennt der Hersteller Cloud-Anbieter, die Sie mit Ihrem eigenen API-Schlüssel nutzen: OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, Perplexity, xAI, Mistral und Amazon Bedrock."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Das brauchen Sie",
        content: [
          "**Laut Startseite des Herstellers läuft Kerlig ab macOS 12 auf Macs mit Apple Silicon und mit Intel.** Die Release-Notes des Herstellers ergänzen, dass Apple Foundation Models macOS 26 brauchen."
        ],
        columns: [
          "Eintrag",
          "Laut Hersteller"
        ],
        rows: [
          {
            Eintrag: "Mac",
            "Laut Hersteller": "macOS 12 oder neuer; Apple Silicon und Intel"
          },
          {
            Eintrag: "Apple Foundation Models",
            "Laut Hersteller": "Braucht macOS 26 (Release-Notes)"
          },
          {
            Eintrag: "Ollama-Modelle",
            "Laut Hersteller": "Ollama-App installiert und gestartet"
          },
          {
            Eintrag: "LM-Studio-Modelle",
            "Laut Hersteller": "LM Studio genannt; keine Hilfeseite gefunden"
          },
          {
            Eintrag: "Cloud-Modelle",
            "Laut Hersteller": "Eigener API-Schlüssel eines Anbieters"
          },
          {
            Eintrag: "Hardware für Modelle",
            "Laut Hersteller": "Hängt von der Modellgröße ab; siehe Ollama"
          }
        ],
        note: "Die Ollama-Hilfeseite des Herstellers verweist auf die Speicherempfehlung von Ollama: mindestens 8 GB RAM für 7B-Modelle, 16 GB für 13B-Modelle und 32 GB für 33B-Modelle."
      },
      localModels: {
        id: "local-models",
        title: "Welche Modelle auf Ihrem Mac laufen",
        content: [
          "**Laut Hersteller nennt Kerlig drei lokale Optionen, Apple Foundation Models, Ollama und LM Studio, und sagt, der Zugriff darauf sei kostenlos; die Cloud-Anbieter sind davon getrennt.**"
        ],
        columns: [
          "Option",
          "Aussage des Herstellers"
        ],
        rows: [
          {
            Option: "Apple Foundation Models",
            "Aussage des Herstellers": "Modell auf dem Gerät, braucht macOS 26 (2.5.0)"
          },
          {
            Option: "Ollama",
            "Aussage des Herstellers": "Modelle aus der Ollama-App; Tools seit 2.10.1"
          },
          {
            Option: "LM Studio",
            "Aussage des Herstellers": "Als lokal genannt; Tools bei manuell hinzugefügten Modellen"
          },
          {
            Option: "Cloud-Anbieter",
            "Aussage des Herstellers": "Ihr API-Schlüssel; Nachrichten gehen an den Anbieter"
          }
        ],
        items: [
          "**Einrichtung mit Ollama.** Der Hersteller sagt, Sie installieren und starten Ollama und schalten die Modelle unter Einstellungen, Integrationen, Ollama ein; Kerlig lädt sie herunter, und weitere Modelle fügen Sie über ihren Namen hinzu.",
          "**Tools mit lokalen Modellen.** Der Hersteller sagt, Ollama-Modelle könnten Kerligs Tools und Ihre MCP-Server nutzen, wenn Ollama Tool-Unterstützung meldet, und mit „no tools“ markierte Modelle antworteten ohne sie; von Hand hinzugefügte Modelle, etwa aus LM Studio, brauchen die eingeschaltete Option „Tools“.",
          "**Bleibt auf dem Mac.** Die Ollama-Seite des Herstellers sagt, mit Ollama gelte „Everything stays on your Mac“, und seine Textdatei für KI-Systeme beschreibt eine Kalenderfrage, die ein Ollama-Modell beantwortet, wobei Modell, Server und Kalender alle auf dem Mac liegen.",
          "**Apple Foundation Models.** Die Release-Notes des Herstellers vom 21. September 2025 beschreiben ein Modell mit 3 Milliarden Parametern auf dem Gerät, einem Kontextfenster von 4.096 Token und 15 Sprachen.",
          "**Offline.** Die Hilfeseiten des Herstellers sagen nichts ausdrücklich dazu, die ganze App ohne Internet zu nutzen; ein Ollama-Modell verarbeitet laut Hersteller auf dem Mac."
        ],
        note: "Ob Ollama selbst lokale KI ist, ist eine eigene Frage, die die [Ollama-Rezension](/de/power-local-llm/ollama-review) behandelt."
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Meist gilt: markieren, Tastenkürzel, Aktion.**"
        ],
        items: [
          "Prüfen Sie eine Slack-Antwort vor dem Senden mit „Fix spelling and grammar“.",
          "Fragen Sie etwas zum aktuellen Fenster; im Agentic Mode kann die KI es lesen, nachdem Sie das Werkzeug erlaubt haben.",
          "Tippen Sie einen Wunsch wie eine neue Aktion für Notizen ein; Version 2.13.0 richtet sie nach Rückfrage ein.",
          "Mit Show Text Difference sehen Sie, welche Wörter sich geändert haben."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Diese stammen aus den [Hilfeseiten](https://www.kerlig.com/help/agentic-mode/overview) des Herstellers.**"
        ],
        items: [
          "Ein Modell ohne Tool-Unterstützung wählen: Es zeigt „no tools“ und antwortet ohne Werkzeuge.",
          "Kerlig nach einem Ollama-Update nicht neu starten, sodass es die Modelle nicht neu prüft.",
          "Tools bei einem manuell hinzugefügten Modell, etwa aus LM Studio, ausgeschaltet lassen.",
          "Viele ungenutzte MCP-Werkzeuge verbinden: Ihre Beschreibungen verbrauchen bei jeder Anfrage Tokens.",
          "Ein zu großes Ollama-Modell für den RAM wählen; der Hersteller zitiert Ollamas Richtwerte von 8, 16 und 32 GB für 7B-, 13B- und 33B-Modelle."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Wohin Ihre Daten gehen",
        content: [
          "**Laut Datenschutzerklärung des Herstellers liegen Ihre API-Schlüssel, der Chatverlauf und die Chatnachrichten nur auf Ihrem Gerät, Nachrichten gehen mit Ihrem eigenen Schlüssel direkt von Ihrem Gerät an den gewählten Anbieter, und Kerlig sammelt oder speichert keine Chatdaten auf seinem Backend-Server.**"
        ],
        items: [
          "Bei einem Cloud-Anbieter erhält dieser laut Hersteller Ihre Nachrichten; bei Ollama bleibe laut Hersteller alles auf Ihrem Mac.",
          "Der Hersteller sagt, Tools des Agentic Mode könnten Fenstertext, Inhalte der Zwischenablage, abgerufene Webseiten oder Chatauszüge zu Anfragen hinzufügen, und jedes Tool brauche vor der ersten Nutzung Ihre Zustimmung.",
          "Der Hersteller sagt, verbundene MCP-Server erhielten die Argumente der Tool-Aufrufe des Modells und folgten ihren eigenen Richtlinien; MCP-Zugangsdaten würden verschlüsselt auf Ihrem Gerät gespeichert.",
          "Der Hersteller sagt, bei einem Kauf würden Ihre E-Mail-Adresse und Ihr Lizenzschlüssel in seiner Datenbank gespeichert, und die App sende den Lizenzschlüssel zur Prüfung an einen Lizenzserver.",
          "Der Hersteller sagt, die App sende anonyme Interaktionsereignisse mit einer Geräte-ID an seine eigene Datenbank auf Servern in Amsterdam sowie Absturzberichte mit Geräte-ID, Gerätetyp und Betriebssystemversion an Sentry.",
          "Bei über Setapp bezogenen Kopien laufen laut Hersteller KI-Anfragen mit einem Setapp-Abonnement über seinen Server und das AI Gateway von Setapp, und er speichere deren Inhalt nicht."
        ],
        callouts: [
          {
            type: "note",
            text: "Ihre Verantwortung: Wenn Sie Text über andere Personen diktieren, schreiben oder einfügen oder Besprechungen aufnehmen oder transkribieren, prüfen Sie die für Sie geltenden Einwilligungs- und Datenschutzregeln und den Umgang der Anbieter mit den Daten. Alles, was Sie in Kerlig tippen, sagen oder markieren, kann das gewählte Modell erreichen. Das ist keine Rechtsberatung."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Lizenzen und Preise",
        content: [
          "**Laut Startseite des Herstellers ist Kerlig ein Einmalkauf ohne Abonnement: 49 $ für einen Mac, 79 $ für zwei Macs und 297 $ für zehn Macs.** Die Preise wurden am 24. Dezember 2026 abgelesen und in US-Dollar angegeben; der Hersteller sagt, es könne Mehrwertsteuer anfallen."
        ],
        columns: [
          "Lizenz",
          "Preis (USD)",
          "Enthalten"
        ],
        rows: [
          {
            Lizenz: "Basic",
            "Preis (USD)": "49 $ einmalig",
            Enthalten: "1 Mac; E-Mail-Support in 48 Std."
          },
          {
            Lizenz: "Pro",
            "Preis (USD)": "79 $ einmalig",
            Enthalten: "2 Macs; E-Mail-Support in 24 Std."
          },
          {
            Lizenz: "Team",
            "Preis (USD)": "297 $ einmalig",
            Enthalten: "10 Macs; bevorzugter Support"
          },
          {
            Lizenz: "Cloud-KI-Nutzung",
            "Preis (USD)": "Vom Anbieter berechnet",
            Enthalten: "Ihr eigener API-Schlüssel"
          }
        ],
        note: "Der Hersteller sagt, alle Lizenzen enthielten lebenslange App-Updates, und bietet eine 14-tägige Geld-zurück-Garantie; seine Download-Seite nennt zusätzlich eine 7-tägige Testphase, während die Startseite keine Testphase erwähnt. Der Hersteller sagt, KI-Anbieter berechneten die genutzten Token gesondert. Prüfen Sie aktuelle Preise und Bedingungen vor dem Kauf auf der Seite des Herstellers."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Mac-Nutzerinnen und -Nutzer, die in vielen Apps schreiben** und ein Tastenkürzel-Werkzeug für Korrektur, Umformulierung und Chat wollen, laut Beschreibung des Herstellers.",
          "**Menschen, die Cloud- und Ollama- oder LM-Studio-Modelle mischen** und eine gemeinsame Modellauswahl möchten, wobei der Datenfluss vom gewählten Modell abhängt.",
          "**Menschen, die eine Einmallizenz einem Abonnement vorziehen**, laut den Preisen des Herstellers."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kerlig im Vergleich mit Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "Kerlig",
            Plattformen: "Mac",
            "Preis / Lizenz": "Einmalig 49 $, laut Hersteller / geschlossen",
            "Wesentlicher Unterschied": "Schreiben und Chat per Tastenkürzel; Ollama, LM Studio, Apple-Modelle"
          },
          {
            App: "[Raycast](/de/power-local-llm/raycast-review)",
            Plattformen: "Mac, Windows, iPhone",
            "Preis / Lizenz": "Siehe Rezension",
            "Wesentlicher Unterschied": "Launcher; Ollama-Modelle in Pro"
          },
          {
            App: "[Everywhere](/de/power-local-llm/everywhere-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Siehe Rezension",
            "Wesentlicher Unterschied": "Quelloffener Assistent, der bei Bedarf Ihr aktives Fenster liest"
          },
          {
            App: "[BoltAI](/de/power-local-llm/boltai-review)",
            Plattformen: "macOS",
            "Preis / Lizenz": "Siehe Rezension",
            "Wesentlicher Unterschied": "Nativer Mac-KI-Client mit Ollama-Unterstützung"
          }
        ],
        note: "Das sind Nachbarn, keine Ersatzlösungen eins zu eins. Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Führt Kerlig KI-Modelle auf meinem Mac aus?",
            a: "Laut Hersteller kann es das: Er nennt Apple Foundation Models, Ollama und LM Studio als lokale Modelle und sagt, der Zugriff darauf sei kostenlos. Cloud-Anbieter, die Sie mit eigenem API-Schlüssel nutzen, laufen anderswo."
          },
          {
            q: "Verlassen meine Nachrichten meinen Mac?",
            a: "Der Hersteller sagt, Nachrichten gingen direkt von Ihrem Gerät an den gewählten Anbieter, und mit Ollama bleibe alles auf Ihrem Mac. Er sagt außerdem, er sammle und speichere keine Chatdaten auf seinem Backend-Server, sende aber anonyme Nutzungsereignisse, Absturzberichte und Lizenzprüfungen."
          },
          {
            q: "Braucht Kerlig ein Abonnement?",
            a: "Laut Hersteller nein: Er verkauft Einmallizenzen für 49 $, 79 $ und 297 $ und sagt, es gebe kein Abonnement. Cloud-KI-Anbieter bezahlen Sie gesondert für die genutzten Token; der Zugriff auf lokale Modelle sei laut Hersteller kostenlos."
          },
          {
            q: "Können lokale Modelle Kerligs Tools und MCP-Server nutzen?",
            a: "Der Hersteller sagt ja für Ollama-Modelle, die Tool-Unterstützung melden, und für von Hand hinzugefügte Modelle, etwa aus LM Studio, sobald die Option „Tools“ eingeschaltet ist; mit „no tools“ markierte Modelle antworten ohne sie."
          },
          {
            q: "Funktioniert Kerlig offline?",
            a: "Die Hilfeseiten des Herstellers sagen nicht, dass die ganze App ohne Internet funktioniert. Sie sagen, dass ein Modell aus Ollama auf Ihrem Mac seine Verarbeitung auf dem Mac behält."
          },
          {
            q: "Wird das Diktat auf meinem Mac verarbeitet?",
            a: "Die Diktat-Anleitung des Herstellers sagt, Kerlig nutze das native macOS-Diktat; wo die Sprache verarbeitet wird, hängt also von Ihren macOS-Diktateinstellungen ab, die die Anleitung nicht behandelt."
          },
          {
            q: "Ist Kerlig lokale KI?",
            a: "Kerlig ist kein KI-Modell. Laut Hersteller kann es Modelle aus Apple Foundation Models, Ollama und LM Studio auf Ihrem Mac nutzen und außerdem Cloud-Anbieter mit Ihrem eigenen Schlüssel. Damit ist es eine Hybrid-App."
          },
          {
            q: "Ist Kerlig Open Source?",
            a: "Nein, die App hat geschlossenen Quellcode und wird unter der Endbenutzer-Lizenzvereinbarung des Herstellers lizenziert, die Jarek Ceborski als Lizenzgeber und polnisches Recht nennt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Kerlig eignet sich für Mac-Nutzerinnen und -Nutzer, die ein Tastenkürzel-Werkzeug für Schreiben und Chat wollen, das laut Hersteller eigene API-Schlüssel oder Modelle aus Apple Foundation Models, Ollama und LM Studio nutzen kann, zu einem Einmalpreis.",
          "Abzuwägen sind: Die App hat geschlossenen Quellcode und läuft nur auf dem Mac, alles, was kein lokales Modell ist, geht an einen Cloud-Anbieter, die Seiten des Herstellers sagen nichts ausdrücklich zur Offline-Nutzung, und das Diktat stützt sich auf das macOS-Diktat."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Startseite von Kerlig](https://www.kerlig.com) — Funktionen, Anbieter, lokale Modelle, Preise, Voraussetzungen.",
          "[Release-Notes](https://www.kerlig.com/releases) — Version 2.13.0 vom 8. Dezember 2026; Einträge zu Ollama, LM Studio und Apple Foundation Models.",
          "[Download-Seite](https://www.kerlig.com/download) — Installer für Apple Silicon und Intel, Formulierung zur Testphase.",
          "[Hilfeseite zu Ollama](https://www.kerlig.com/help/integrations/ollama/running-local-models) — Einrichtung und was auf Ihrem Mac bleibt.",
          "[Hilfeseite zum Agentic Mode](https://www.kerlig.com/help/agentic-mode/overview) und [Diktat-Anleitung](https://www.kerlig.com/help/guides/dictation) — Tools, MCP, Freigaben, Diktat.",
          "[Datenschutzerklärung](https://www.kerlig.com/privacy) — Speicherung, Telemetrie, Lizenzprüfung, Setapp.",
          "[Lizenzbedingungen (EULA)](https://www.kerlig.com/eula) — Lizenzgeber, anwendbares Recht."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — die Laufzeitumgebung, die Kerlig für lokale Modelle nutzt.",
          "[Raycast-Rezension](/de/power-local-llm/raycast-review) — ein Mac-Launcher mit Ollama-Unterstützung im Pro-Tarif.",
          "[Everywhere-Rezension](/de/power-local-llm/everywhere-review) — ein quelloffener Desktop-Assistent mit Ollama-Unterstützung.",
          "[BoltAI-Rezension](/de/power-local-llm/boltai-review) — ein nativer Mac-KI-Client.",
          "[Lokale KI-Agenten mit MCP](/de/power-local-llm/local-ai-agents-with-mcp)",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    },
    originalSource: "https://www.kerlig.com"
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/kerlig-review-hero-es.webp",
    title: "Reseña de Kerlig: escribir con IA en cualquier app de Mac, también local",
    seoTitle: "Reseña de Kerlig: escritura con IA en Mac",
    intro: "Kerlig es una app para Mac con la que escribes y chateas con IA en cualquier aplicación mediante un atajo de teclado; según su fabricante, puedes usar tus propias claves API de proveedores en la nube o modelos de Apple Foundation Models, Ollama y LM Studio en tu Mac. Esta reseña cubre lo que se ejecuta en el Mac, lo que va a la nube, la configuración y el precio.",
    metaDescription: "Reseña de Kerlig: un atajo para escribir y chatear con IA en cualquier app de Mac, con Ollama, LM Studio, Apple Foundation Models o tus claves API.",
    twitterDescription: "Reseña de Kerlig: app de escritura y chat para Mac con atajo, Ollama, LM Studio y Apple Foundation Models. Configuración, datos y precio.",
    audience: "Usuarios de Mac que escriben en muchas apps y quieren saber, antes de pagar, qué funciones de Kerlig pueden usar modelos de Ollama, LM Studio o Apple Foundation Models según el fabricante, qué sigue yendo a proveedores en la nube y cuánto cuesta la licencia única.",
    readTime: "9 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Reseña de Kerlig",
    targetKeywords: [
      "reseña kerlig",
      "kerlig ollama",
      "kerlig lm studio",
      "kerlig app de escritura ia mac",
      "kerlig precio",
      "kerlig privacidad"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Kerlig 2.13.0 (8 de diciembre de 2026) permite escribir y chatear con IA en cualquier app de Mac con un atajo, usando tus claves API o, según su fabricante, modelos locales de Apple Foundation Models, Ollama y LM Studio.** El fabricante dice que los mensajes van directamente de tu dispositivo al proveedor que elijas, y su página de ayuda afirma que con Ollama «Everything stays on your Mac».",
    quickAnswerTop: {
      es: {
        question: "¿Puede Kerlig usar modelos de IA que se ejecutan en mi propio Mac?",
        answer: "Según el fabricante, sí: su página de inicio enumera Apple Foundation Models, Ollama y LM Studio como modelos locales y dice que el acceso a ellos es gratuito. Los proveedores en la nube, como OpenAI, Anthropic y Google, reciben tus mensajes cuando los eliges, según el fabricante.",
        bullets: [
          "El fabricante dice que los modelos de Ollama pueden usar las herramientas de Kerlig y tus servidores MCP cuando Ollama indica compatibilidad con herramientas, y que los modelos añadidos a mano, por ejemplo desde LM Studio, necesitan la opción Tools activada.",
          "El fabricante dice que Apple Foundation Models requiere macOS 26; sus notas de versión describen un modelo de 3000 millones de parámetros en el dispositivo con una ventana de contexto de 4096 tokens.",
          "La guía de dictado del fabricante dice que Kerlig usa el dictado nativo de macOS, así que dónde se procesa la voz depende de tus ajustes de macOS.",
          "Qué hace un proveedor en la nube o un servidor MCP con los datos que envías es algo que debes comprobar tú; esto no es asesoramiento legal."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Conseguir Kerlig",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Kerlig",
        anchor: "setup"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Kerlig",
        anchor: "what-is-kerlig"
      },
      {
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Qué modelos se ejecutan en tu Mac",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Adónde van tus datos",
        anchor: "privacy"
      },
      {
        label: "Licencias y precios",
        anchor: "pricing"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "Kerlig es una app para Mac de escritura y chat con IA que, según su fabricante, funciona con tus propias claves API de proveedores en la nube y enumera Apple Foundation Models, Ollama y LM Studio como opciones de modelos locales."
          },
          {
            type: "plain-terms",
            text: "Tú eliges el modelo: según el fabricante, los mensajes van directamente de tu dispositivo a un proveedor en la nube que elijas o a un modelo de Ollama, LM Studio o Apple Foundation Models en tu Mac; el fabricante dice que no recopila datos de chat en su propio servidor."
          }
        ],
        items: [
          "Híbrida: según el fabricante, los modelos locales se ejecutan en tu Mac y los modelos en la nube en los proveedores; eliges en cada chat.",
          "Última versión: 2.13.0, fechada el 8 de diciembre de 2026 en las notas del fabricante; ahora puedes pedir a Kerlig que configure acciones y atajos.",
          "Licencia: la app es de código cerrado; los términos de licencia del fabricante nombran al licenciante y la ley polaca.",
          "Coste: el fabricante indica un precio único de 49 $ para un Mac, sin suscripción; los proveedores en la nube facturan aparte tu propio uso de API.",
          "Partes en la nube: según el fabricante, los proveedores en la nube reciben tus mensajes cuando los usas, y el dictado usa el dictado nativo de macOS."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha instalado, probado ni auditado Kerlig. Las afirmaciones sobre privacidad, almacenamiento y lo que se queda en tu Mac son del fabricante. El texto, los archivos y el contenido de pantalla que envías a un proveedor en la nube o a un servidor MCP llegan a ese servicio; qué hace con ellos es algo que debes comprobar tú (no es asesoramiento legal)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Kerlig",
        content: [
          "**Kerlig se descarga desde la web del fabricante para Mac, con instaladores distintos para Apple silicon e Intel; la app es de código cerrado.** Para los modelos locales instalas además Ollama o LM Studio, según las páginas de ayuda del fabricante."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Web y precios",
            Enlace: "[kerlig.com](https://www.kerlig.com)"
          },
          {
            Elemento: "Descarga",
            Enlace: "[kerlig.com/download](https://www.kerlig.com/download)"
          },
          {
            Elemento: "Notas de versión",
            Enlace: "[kerlig.com/releases](https://www.kerlig.com/releases)"
          },
          {
            Elemento: "Ayuda sobre Ollama",
            Enlace: "[ayuda de kerlig.com](https://www.kerlig.com/help/integrations/ollama/running-local-models)"
          },
          {
            Elemento: "Ayuda sobre Agentic Mode",
            Enlace: "[ayuda de kerlig.com](https://www.kerlig.com/help/agentic-mode/overview)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[kerlig.com/privacy](https://www.kerlig.com/privacy)"
          },
          {
            Elemento: "Términos de licencia (EULA)",
            Enlace: "[kerlig.com/eula](https://www.kerlig.com/eula)"
          }
        ],
        note: "Versión revisada: 2.13.0, fechada el 8 de diciembre de 2026 en las notas de versión del fabricante, la entrada más reciente en el momento de la comprobación."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Kerlig",
        content: [
          "**Descarga la versión para tu Mac, elige un atajo y conecta un modelo.** Los pasos siguen la [página de descarga](https://www.kerlig.com/download) y la [ayuda de Ollama](https://www.kerlig.com/help/integrations/ollama/running-local-models) del fabricante."
        ],
        numberedItems: [
          "Descarga el instalador para Apple silicon o Intel. La página de descarga indica una prueba de 7 días incluida.",
          "Define un atajo y añade una clave API de un proveedor o un modelo local.",
          "Para Ollama: instálalo y ejecútalo, y activa modelos en Ajustes, Integrations, Ollama; Kerlig los descarga.",
          "Comprueba la compatibilidad con herramientas con `ollama show <model>`: debe aparecer `tools` en Capabilities.",
          "Selecciona texto en cualquier app, pulsa el atajo y elige una acción."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Kerlig"
        ],
        rows: [
          {
            Atributo: "Versión",
            Kerlig: "2.13.0"
          },
          {
            Atributo: "Última actualización",
            Kerlig: "Entrada de notas de versión del 8 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Kerlig: "Código cerrado"
          },
          {
            Atributo: "Plataforma",
            Kerlig: "Mac, macOS 12 o posterior (web del fabricante)"
          },
          {
            Atributo: "Procesamiento",
            Kerlig: "Híbrido, según el fabricante (ver Adónde van tus datos)"
          },
          {
            Atributo: "Modelos en tu Mac",
            Kerlig: "Apple Foundation Models, Ollama, LM Studio (fabricante)"
          },
          {
            Atributo: "Precio",
            Kerlig: "49 $ únicos por 1 Mac (página del fabricante)"
          },
          {
            Atributo: "Fabricante",
            Kerlig: "Licenciante Jarek Ceborski (Polonia, según la EULA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kerlig",
        title: "Qué hace Kerlig",
        content: [
          "**Según su fabricante, Kerlig es una app de escritura con IA para Mac que funciona en cualquier aplicación: seleccionas texto, pulsas un atajo y ejecutas una acción como corregir la ortografía, traducir o resumir, o haces una pregunta en un chat.** Las páginas del fabricante enumeran además el chat con documentos, páginas web e imágenes, presets, una biblioteca de prompts y Agentic Mode.",
          "Agentic Mode permite que la IA use herramientas mientras responde. El fabricante dice que las herramientas integradas son de solo lectura y abarcan leer la ventana en la que trabajas, buscar en la web, abrir enlaces, consultar el portapapeles y buscar en chats anteriores, y que los servidores MCP que conectes añaden más herramientas, cada una con una política Allow, Ask o Deny que tú controlas.",
          "Además de los modelos locales, el fabricante enumera proveedores en la nube a los que accedes con tu propia clave API: OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, Perplexity, xAI, Mistral y Amazon Bedrock."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Qué necesitas",
        content: [
          "**Según la página de inicio del fabricante, Kerlig funciona en macOS 12 o posterior, en Mac con Apple silicon e Intel.** Las notas de versión del fabricante añaden que Apple Foundation Models requiere macOS 26."
        ],
        columns: [
          "Elemento",
          "Según el fabricante"
        ],
        rows: [
          {
            Elemento: "Mac",
            "Según el fabricante": "macOS 12 o posterior; Apple silicon e Intel"
          },
          {
            Elemento: "Apple Foundation Models",
            "Según el fabricante": "Requiere macOS 26 (notas de versión)"
          },
          {
            Elemento: "Modelos de Ollama",
            "Según el fabricante": "App de Ollama instalada y en marcha"
          },
          {
            Elemento: "Modelos de LM Studio",
            "Según el fabricante": "LM Studio indicado; sin página de ayuda"
          },
          {
            Elemento: "Modelos en la nube",
            "Según el fabricante": "Tu propia clave API de un proveedor"
          },
          {
            Elemento: "Hardware para modelos",
            "Según el fabricante": "Depende del tamaño del modelo; ver Ollama"
          }
        ],
        note: "La página de ayuda de Ollama del fabricante remite a la guía de memoria de Ollama: al menos 8 GB de RAM para modelos de 7B, 16 GB para 13B y 32 GB para 33B."
      },
      localModels: {
        id: "local-models",
        title: "Qué modelos se ejecutan en tu Mac",
        content: [
          "**Según el fabricante, Kerlig enumera tres opciones locales, Apple Foundation Models, Ollama y LM Studio, y dice que el acceso a ellas es gratuito; los proveedores en la nube son aparte.**"
        ],
        columns: [
          "Opción",
          "Lo que dice el fabricante"
        ],
        rows: [
          {
            "Opción": "Apple Foundation Models",
            "Lo que dice el fabricante": "Modelo en el dispositivo, requiere macOS 26 (2.5.0)"
          },
          {
            "Opción": "Ollama",
            "Lo que dice el fabricante": "Modelos de la app Ollama; herramientas desde 2.10.1"
          },
          {
            "Opción": "LM Studio",
            "Lo que dice el fabricante": "Indicado como local; herramientas en modelos añadidos a mano"
          },
          {
            "Opción": "Proveedores en la nube",
            "Lo que dice el fabricante": "Tu clave API; los mensajes van al proveedor"
          }
        ],
        items: [
          "**Configuración con Ollama.** El fabricante dice que instalas e inicias Ollama y activas los modelos en Ajustes, Integraciones, Ollama; Kerlig empieza a descargarlos, y puedes añadir otros modelos por su nombre.",
          "**Herramientas con modelos locales.** El fabricante dice que los modelos de Ollama pueden usar las herramientas de Kerlig y tus servidores MCP cuando Ollama indica compatibilidad con herramientas, y que los modelos marcados «no tools» responden sin ellas; los modelos añadidos a mano, por ejemplo desde LM Studio, necesitan la opción Tools activada.",
          "**Se queda en el Mac.** La página de Ollama del fabricante dice que con Ollama «Everything stays on your Mac», y su archivo de texto para sistemas de IA describe una pregunta sobre el calendario respondida por un modelo de Ollama, con el modelo, el servidor y el calendario en el Mac.",
          "**Apple Foundation Models.** Las notas de versión del fabricante del 21 de septiembre de 2025 describen un modelo de 3000 millones de parámetros en el dispositivo, con una ventana de contexto de 4096 tokens y 15 idiomas.",
          "**Sin conexión.** Las páginas de ayuda del fabricante no dicen nada explícito sobre usar toda la app sin internet; según él, un modelo de Ollama procesa en el Mac."
        ],
        note: "Si Ollama es en sí IA local es otra cuestión, tratada en la [reseña de Ollama](/es/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Lo habitual: seleccionar, atajo, acción.**"
        ],
        items: [
          "Corrige una respuesta de Slack con «Fix spelling and grammar» antes de enviarla.",
          "Pregunta sobre la ventana actual; en Agentic Mode la IA puede leerla tras aprobar la herramienta.",
          "Pide una nueva acción para tus notas y la versión 2.13.0 la crea tras preguntarte.",
          "Show Text Difference muestra las palabras que cambiaron."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**Aparecen en las [páginas de ayuda](https://www.kerlig.com/help/agentic-mode/overview) del fabricante.**"
        ],
        items: [
          "Elegir un modelo sin soporte de herramientas: muestra «no tools» y responde sin ellas.",
          "No reiniciar Kerlig tras actualizar Ollama, así que no vuelve a comprobar los modelos.",
          "Dejar Tools desactivado en un modelo añadido a mano, por ejemplo de LM Studio.",
          "Conectar muchas herramientas MCP que no usas: sus descripciones suman tokens en cada petición.",
          "Elegir un modelo de Ollama demasiado grande para la RAM; el fabricante cita la guía de Ollama de 8, 16 y 32 GB para 7B, 13B y 33B."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Adónde van tus datos",
        content: [
          "**Según la política de privacidad del fabricante, tus claves API, el historial de chat y los mensajes se guardan solo en tu dispositivo, los mensajes van directamente de tu dispositivo al proveedor que elijas con tu propia clave, y Kerlig no recopila ni almacena datos de chat en su servidor.**"
        ],
        items: [
          "Con un proveedor en la nube, según el fabricante, este recibe tus mensajes; con Ollama, según el fabricante, todo se queda en tu Mac.",
          "El fabricante dice que las herramientas de Agentic Mode pueden añadir a las solicitudes texto de ventanas, contenido del portapapeles, páginas web obtenidas o fragmentos de chat, y que cada herramienta necesita tu aprobación antes del primer uso.",
          "El fabricante dice que los servidores MCP que conectas reciben los argumentos de las llamadas a herramientas del modelo y siguen sus propias políticas; las credenciales de MCP se guardan cifradas en tu dispositivo.",
          "El fabricante dice que las compras guardan tu correo y tu clave de licencia en su base de datos, y que la app envía la clave de licencia a un servidor de licencias para validarla.",
          "El fabricante dice que la app envía eventos de interacción anónimos con un identificador de dispositivo a su propia base de datos en servidores de Ámsterdam, e informes de fallos a Sentry con identificador de dispositivo, tipo de dispositivo y versión del sistema.",
          "En las copias compradas a través de Setapp, el fabricante dice que las solicitudes de IA con una suscripción de Setapp pasan por su servidor y por el AI Gateway de Setapp, y que no almacena su contenido."
        ],
        callouts: [
          {
            type: "note",
            text: "Tu responsabilidad: si dictas, escribes o pegas texto sobre otras personas, o grabas o transcribes reuniones, comprueba las normas de consentimiento y protección de datos que te afectan y cómo trata cada proveedor los datos. Todo lo que escribes, dices o seleccionas en Kerlig puede llegar al modelo que elijas. Esto no es asesoramiento legal."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Licencias y precios",
        content: [
          "**Según la página de inicio del fabricante, Kerlig es una compra única sin suscripción: 49 $ por un Mac, 79 $ por dos Mac y 297 $ por diez Mac.** Los precios se leyeron el 24 de diciembre de 2026 y se muestran en dólares estadounidenses; el fabricante dice que puede aplicarse IVA."
        ],
        columns: [
          "Licencia",
          "Precio (USD)",
          "Incluye"
        ],
        rows: [
          {
            Licencia: "Basic",
            "Precio (USD)": "49 $ únicos",
            Incluye: "1 Mac; soporte por correo en 48 h"
          },
          {
            Licencia: "Pro",
            "Precio (USD)": "79 $ únicos",
            Incluye: "2 Mac; soporte por correo en 24 h"
          },
          {
            Licencia: "Team",
            "Precio (USD)": "297 $ únicos",
            Incluye: "10 Mac; soporte prioritario"
          },
          {
            Licencia: "Uso de IA en la nube",
            "Precio (USD)": "Lo factura el proveedor",
            Incluye: "Tu propia clave API"
          }
        ],
        note: "El fabricante dice que todas las licencias incluyen actualizaciones de por vida y ofrece una garantía de devolución de 14 días; su página de descarga indica además una prueba de 7 días, mientras que la página de inicio no menciona ninguna prueba. El fabricante dice que pagas aparte a los proveedores de IA los tokens que uses. Confirma los precios y condiciones actuales en la página del fabricante antes de comprar. Los precios en tu país pueden variar según impuestos locales."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de Mac que escriben en muchas apps** y quieren una herramienta con atajo para corregir, reescribir y chatear, según la descripción del fabricante.",
          "**Personas que combinan modelos en la nube con modelos de Ollama o LM Studio** y quieren un único selector de modelos, con un flujo de datos que depende del modelo elegido.",
          "**Personas que prefieren una licencia única a una suscripción**, según los precios del fabricante."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kerlig frente a las alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "Kerlig",
            Plataformas: "Mac",
            "Precio / licencia": "49 $ únicos, según el fabricante / cerrada",
            "Diferencia clave": "Escritura y chat con atajo; Ollama, LM Studio, modelos de Apple"
          },
          {
            App: "[Raycast](/es/power-local-llm/raycast-review)",
            Plataformas: "Mac, Windows, iPhone",
            "Precio / licencia": "Ver su reseña",
            "Diferencia clave": "Lanzador; modelos de Ollama en Pro"
          },
          {
            App: "[Everywhere](/es/power-local-llm/everywhere-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Ver su reseña",
            "Diferencia clave": "Asistente de código abierto que lee tu ventana activa bajo demanda"
          },
          {
            App: "[BoltAI](/es/power-local-llm/boltai-review)",
            Plataformas: "macOS",
            "Precio / licencia": "Ver su reseña",
            "Diferencia clave": "Cliente de IA nativo para Mac con soporte de Ollama"
          }
        ],
        note: "Son vecinas, no sustitutas directas. Confirma el precio, la licencia y las plataformas de cada app en su propia página."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Kerlig ejecuta modelos de IA en mi Mac?",
            a: "Según el fabricante, puede: enumera Apple Foundation Models, Ollama y LM Studio como modelos locales y dice que el acceso a ellos es gratuito. Los proveedores en la nube a los que accedes con tu propia clave API se ejecutan en otro lugar."
          },
          {
            q: "¿Mis mensajes salen de mi Mac?",
            a: "El fabricante dice que los mensajes van directamente de tu dispositivo al proveedor que elijas, y que con Ollama todo se queda en tu Mac. También dice que no recopila ni almacena datos de chat en su servidor, pero envía eventos de uso anónimos, informes de fallos y comprobaciones de licencia."
          },
          {
            q: "¿Kerlig necesita una suscripción?",
            a: "Según el fabricante, no: vende licencias únicas de 49 $, 79 $ y 297 $ y dice que no hay suscripción. Pagas aparte a los proveedores de IA en la nube los tokens que uses; según el fabricante, el acceso a los modelos locales es gratuito."
          },
          {
            q: "¿Pueden los modelos locales usar las herramientas y los servidores MCP de Kerlig?",
            a: "El fabricante dice que sí para los modelos de Ollama que indican compatibilidad con herramientas, y para los modelos añadidos a mano, como los de LM Studio, una vez activada la opción Tools; los modelos marcados «no tools» responden sin ellas."
          },
          {
            q: "¿Funciona Kerlig sin conexión?",
            a: "Las páginas de ayuda del fabricante no dicen que toda la app funcione sin internet. Sí dicen que un modelo de Ollama en tu Mac mantiene su procesamiento en el Mac."
          },
          {
            q: "¿El dictado se procesa en mi Mac?",
            a: "La guía de dictado del fabricante dice que Kerlig usa el dictado nativo de macOS, así que dónde se procesa la voz depende de tus ajustes de dictado de macOS, que la guía no trata."
          },
          {
            q: "¿Es Kerlig IA local?",
            a: "Kerlig no es un modelo de IA. Según el fabricante, puede usar modelos de Apple Foundation Models, Ollama y LM Studio en tu Mac, y también proveedores en la nube con tu propia clave. Por eso es una app híbrida."
          },
          {
            q: "¿Es Kerlig de código abierto?",
            a: "No, la app es de código cerrado y se licencia bajo el contrato de licencia de usuario final del fabricante, que nombra a Jarek Ceborski como licenciante y la ley polaca."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Kerlig encaja con usuarios de Mac que quieren una herramienta con atajo para escribir y chatear que, según el fabricante, puede usar sus propias claves API o modelos de Apple Foundation Models, Ollama y LM Studio, por un precio único.",
          "Límites a considerar: la app es de código cerrado y solo para Mac, todo lo que no es un modelo local va a un proveedor en la nube, las páginas del fabricante no dicen nada explícito sobre el uso sin conexión y el dictado depende del dictado de macOS."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página de inicio de Kerlig](https://www.kerlig.com) — funciones, proveedores, modelos locales, precios, requisitos.",
          "[Notas de versión](https://www.kerlig.com/releases) — versión 2.13.0 del 8 de diciembre de 2026; entradas sobre Ollama, LM Studio y Apple Foundation Models.",
          "[Página de descarga](https://www.kerlig.com/download) — instaladores para Apple silicon e Intel, texto sobre la prueba.",
          "[Ayuda sobre Ollama](https://www.kerlig.com/help/integrations/ollama/running-local-models) — configuración y qué se queda en tu Mac.",
          "[Ayuda sobre Agentic Mode](https://www.kerlig.com/help/agentic-mode/overview) y [guía de dictado](https://www.kerlig.com/help/guides/dictation) — herramientas, MCP, aprobaciones, dictado.",
          "[Política de privacidad](https://www.kerlig.com/privacy) — almacenamiento, telemetría, comprobación de licencia, Setapp.",
          "[Términos de licencia (EULA)](https://www.kerlig.com/eula) — licenciante, ley aplicable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el entorno que Kerlig usa para los modelos locales.",
          "[Reseña de Raycast](/es/power-local-llm/raycast-review) — un lanzador para Mac con soporte de Ollama en su plan Pro.",
          "[Reseña de Everywhere](/es/power-local-llm/everywhere-review) — un asistente de escritorio de código abierto con soporte de Ollama.",
          "[Reseña de BoltAI](/es/power-local-llm/boltai-review) — un cliente de IA nativo para Mac.",
          "[Agentes de IA locales con MCP](/es/power-local-llm/local-ai-agents-with-mcp)",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    },
    originalSource: "https://www.kerlig.com"
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/kerlig-review-hero-fr.webp",
    title: "Avis Kerlig : écrire avec l’IA dans toute appli Mac, en local aussi",
    seoTitle: "Avis Kerlig : écriture IA sur Mac avec Ollama",
    intro: "Kerlig est une appli pour Mac qui permet d’écrire et de discuter avec une IA dans n’importe quelle application grâce à un raccourci clavier ; selon son éditeur, vous pouvez utiliser vos propres clés API pour des fournisseurs cloud ou des modèles d’Apple Foundation Models, d’Ollama et de LM Studio sur votre Mac. Cet avis couvre ce qui s’exécute sur le Mac, ce qui part dans le cloud, l’installation et le prix.",
    metaDescription: "Avis Kerlig : un raccourci pour écrire et discuter avec l’IA dans toute appli Mac, avec Ollama, LM Studio, Apple Foundation Models ou vos clés API.",
    twitterDescription: "Avis Kerlig : appli Mac d’écriture et de chat à raccourci, avec Ollama, LM Studio et Apple Foundation Models. Installation, données, prix.",
    audience: "Utilisateurs de Mac qui écrivent dans de nombreuses applis et veulent savoir, avant de payer, quelles fonctions de Kerlig peuvent utiliser des modèles d’Ollama, de LM Studio ou d’Apple Foundation Models selon l’éditeur, ce qui part encore chez des fournisseurs cloud et ce que coûte la licence unique.",
    readTime: "9 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Avis Kerlig",
    targetKeywords: [
      "test kerlig",
      "kerlig ollama",
      "kerlig lm studio",
      "kerlig appli écriture ia mac",
      "kerlig prix",
      "kerlig confidentialité"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Kerlig 2.13.0 (8 décembre 2026) permet d’écrire et de discuter avec l’IA dans toute appli Mac via un raccourci, avec vos clés API ou, selon son éditeur, des modèles locaux d’Apple Foundation Models, Ollama et LM Studio.** L’éditeur affirme que les messages vont directement de votre appareil au fournisseur choisi, et sa page d’aide indique qu’avec Ollama « Everything stays on your Mac ».",
    quickAnswerTop: {
      fr: {
        question: "Kerlig peut-elle utiliser des modèles d’IA qui tournent sur mon propre Mac ?",
        answer: "Selon l’éditeur, oui : sa page d’accueil cite Apple Foundation Models, Ollama et LM Studio comme modèles locaux et indique que leur accès est gratuit. Les fournisseurs cloud comme OpenAI, Anthropic et Google reçoivent vos messages lorsque vous les choisissez, selon l’éditeur.",
        bullets: [
          "L’éditeur affirme que les modèles Ollama peuvent utiliser les outils de Kerlig et vos serveurs MCP lorsqu’Ollama signale la prise en charge des outils, et que les modèles ajoutés à la main, par exemple depuis LM Studio, nécessitent l’option Tools activée.",
          "L’éditeur affirme qu’Apple Foundation Models exige macOS 26 ; ses notes de version décrivent un modèle de 3 milliards de paramètres sur l’appareil avec une fenêtre de contexte de 4096 jetons.",
          "Le guide de dictée de l’éditeur indique que Kerlig utilise la dictée native de macOS ; l’endroit où la voix est traitée dépend donc de vos réglages macOS.",
          "Ce qu’un fournisseur cloud ou un serveur MCP fait des données que vous envoyez, c’est à vous de le vérifier ; ceci n’est pas un avis juridique."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Kerlig",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Kerlig",
        anchor: "setup"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Kerlig",
        anchor: "what-is-kerlig"
      },
      {
        label: "Ce dont vous avez besoin",
        anchor: "requirements"
      },
      {
        label: "Quels modèles tournent sur votre Mac",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Où vont vos données",
        anchor: "privacy"
      },
      {
        label: "Licences et prix",
        anchor: "pricing"
      },
      {
        label: "À qui elle s’adresse",
        anchor: "who-should-use"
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
            text: "Kerlig est une appli Mac d’écriture et de chat avec une IA qui, selon son éditeur, fonctionne avec vos propres clés API pour des fournisseurs cloud et cite Apple Foundation Models, Ollama et LM Studio comme options de modèles locaux."
          },
          {
            type: "plain-terms",
            text: "Vous choisissez le modèle : selon l’éditeur, les messages vont directement de votre appareil à un fournisseur cloud de votre choix ou à un modèle d’Ollama, de LM Studio ou d’Apple Foundation Models sur votre Mac ; l’éditeur dit ne pas collecter de données de chat sur son propre serveur."
          }
        ],
        items: [
          "Hybride : selon l’éditeur, les modèles locaux tournent sur votre Mac et les modèles cloud chez les fournisseurs ; vous choisissez à chaque chat.",
          "Dernière version : 2.13.0, datée du 8 décembre 2026 dans les notes de version de l’éditeur ; vous pouvez désormais demander à Kerlig de configurer actions et raccourcis.",
          "Licence : l’appli est à code source fermé ; les conditions de licence de l’éditeur nomment le concédant et le droit polonais.",
          "Coût : l’éditeur indique un prix unique de 49 $ pour un Mac, sans abonnement ; les fournisseurs cloud facturent séparément votre propre usage de l’API.",
          "Parties cloud : selon l’éditeur, les fournisseurs cloud reçoivent vos messages lorsque vous les utilisez, et la dictée utilise la dictée native de macOS."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a ni installé, ni testé, ni audité Kerlig. Les affirmations sur la confidentialité, le stockage et ce qui reste sur votre Mac sont celles de l’éditeur. Les textes, fichiers et contenus d’écran que vous envoyez à un fournisseur cloud ou à un serveur MCP parviennent à ce service ; ce qu’il en fait, c’est à vous de le vérifier (pas un avis juridique)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Kerlig",
        content: [
          "**Kerlig se télécharge depuis le site de l’éditeur pour Mac, avec des installeurs distincts pour Apple silicon et Intel ; l’appli est à code source fermé.** Pour les modèles locaux, vous installez en plus Ollama ou LM Studio, selon les pages d’aide de l’éditeur."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site et prix",
            Lien: "[kerlig.com](https://www.kerlig.com)"
          },
          {
            "Élément": "Téléchargement",
            Lien: "[kerlig.com/download](https://www.kerlig.com/download)"
          },
          {
            "Élément": "Notes de version",
            Lien: "[kerlig.com/releases](https://www.kerlig.com/releases)"
          },
          {
            "Élément": "Aide sur Ollama",
            Lien: "[aide kerlig.com](https://www.kerlig.com/help/integrations/ollama/running-local-models)"
          },
          {
            "Élément": "Aide sur l’Agentic Mode",
            Lien: "[aide kerlig.com](https://www.kerlig.com/help/agentic-mode/overview)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[kerlig.com/privacy](https://www.kerlig.com/privacy)"
          },
          {
            "Élément": "Conditions de licence (EULA)",
            Lien: "[kerlig.com/eula](https://www.kerlig.com/eula)"
          }
        ],
        note: "Version examinée : 2.13.0, datée du 8 décembre 2026 dans les notes de version de l’éditeur, dernière entrée au moment de la vérification."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Kerlig",
        content: [
          "**Téléchargez la version adaptée à votre Mac, choisissez un raccourci et reliez un modèle.** Les étapes suivent la [page de téléchargement](https://www.kerlig.com/download) et l’[aide Ollama](https://www.kerlig.com/help/integrations/ollama/running-local-models) de l’éditeur."
        ],
        numberedItems: [
          "Téléchargez l’installateur Apple silicon ou Intel. La page de téléchargement indique un essai de 7 jours inclus.",
          "Définissez un raccourci, puis ajoutez une clé d’API d’un fournisseur ou un modèle local.",
          "Pour Ollama : installez et lancez-le, puis activez les modèles dans Réglages, Integrations, Ollama ; Kerlig les télécharge.",
          "Vérifiez la prise en charge des outils avec `ollama show <model>` : `tools` doit figurer dans Capabilities.",
          "Sélectionnez du texte dans une appli, appuyez sur le raccourci et choisissez une action."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "Kerlig"
        ],
        rows: [
          {
            Attribut: "Version",
            Kerlig: "2.13.0"
          },
          {
            Attribut: "Dernière mise à jour",
            Kerlig: "Entrée des notes de version du 8 décembre 2026"
          },
          {
            Attribut: "Licence",
            Kerlig: "Code source fermé"
          },
          {
            Attribut: "Plateforme",
            Kerlig: "Mac, macOS 12 ou ultérieur (page d’accueil de l’éditeur)"
          },
          {
            Attribut: "Traitement",
            Kerlig: "Hybride, selon l’éditeur (voir Où vont vos données)"
          },
          {
            Attribut: "Modèles sur votre Mac",
            Kerlig: "Apple Foundation Models, Ollama, LM Studio (éditeur)"
          },
          {
            Attribut: "Prix",
            Kerlig: "49 $ unique pour 1 Mac (page de l’éditeur)"
          },
          {
            Attribut: "Éditeur",
            Kerlig: "Concédant Jarek Ceborski (Pologne, selon l’EULA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kerlig",
        title: "Ce que fait Kerlig",
        content: [
          "**Selon son éditeur, Kerlig est une appli d’écriture IA pour Mac qui fonctionne dans n’importe quelle application : vous sélectionnez du texte, appuyez sur un raccourci et lancez une action comme corriger l’orthographe, traduire ou résumer, ou vous posez une question dans un chat.** Les pages de l’éditeur citent aussi le chat avec des documents, des pages web et des images, des préréglages, une bibliothèque de prompts et l’Agentic Mode.",
          "L’Agentic Mode permet à l’IA d’utiliser des outils pendant sa réponse. L’éditeur dit que les outils intégrés sont en lecture seule et couvrent la lecture de la fenêtre dans laquelle vous travaillez, la recherche web, la récupération de liens, la consultation du presse-papiers et la recherche dans les chats passés, et que les serveurs MCP que vous connectez ajoutent d’autres outils, chacun avec une règle Allow, Ask ou Deny que vous contrôlez.",
          "Outre les modèles locaux, l’éditeur cite des fournisseurs cloud auxquels vous accédez avec votre propre clé API : OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, Perplexity, xAI, Mistral et Amazon Bedrock."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Ce dont vous avez besoin",
        content: [
          "**Selon la page d’accueil de l’éditeur, Kerlig fonctionne sous macOS 12 ou ultérieur, sur les Mac Apple silicon et Intel.** Les notes de version de l’éditeur ajoutent qu’Apple Foundation Models exige macOS 26."
        ],
        columns: [
          "Élément",
          "Selon l’éditeur"
        ],
        rows: [
          {
            "Élément": "Mac",
            "Selon l’éditeur": "macOS 12 ou ultérieur ; Apple silicon et Intel"
          },
          {
            "Élément": "Apple Foundation Models",
            "Selon l’éditeur": "Exige macOS 26 (notes de version)"
          },
          {
            "Élément": "Modèles Ollama",
            "Selon l’éditeur": "Appli Ollama installée et lancée"
          },
          {
            "Élément": "Modèles LM Studio",
            "Selon l’éditeur": "LM Studio cité ; pas de page d’aide"
          },
          {
            "Élément": "Modèles cloud",
            "Selon l’éditeur": "Votre propre clé API d’un fournisseur"
          },
          {
            "Élément": "Matériel pour les modèles",
            "Selon l’éditeur": "Dépend de la taille du modèle ; voir Ollama"
          }
        ],
        note: "La page d’aide Ollama de l’éditeur renvoie aux recommandations de mémoire d’Ollama : au moins 8 Go de RAM pour les modèles 7B, 16 Go pour les 13B et 32 Go pour les 33B."
      },
      localModels: {
        id: "local-models",
        title: "Quels modèles tournent sur votre Mac",
        content: [
          "**Selon l’éditeur, Kerlig cite trois options locales, Apple Foundation Models, Ollama et LM Studio, et indique que leur accès est gratuit ; les fournisseurs cloud sont à part.**"
        ],
        columns: [
          "Option",
          "Ce que dit l’éditeur"
        ],
        rows: [
          {
            Option: "Apple Foundation Models",
            "Ce que dit l’éditeur": "Modèle sur l’appareil, exige macOS 26 (2.5.0)"
          },
          {
            Option: "Ollama",
            "Ce que dit l’éditeur": "Modèles de l’appli Ollama ; outils depuis 2.10.1"
          },
          {
            Option: "LM Studio",
            "Ce que dit l’éditeur": "Cité comme local ; outils sur modèles ajoutés à la main"
          },
          {
            Option: "Fournisseurs cloud",
            "Ce que dit l’éditeur": "Votre clé API ; les messages vont au fournisseur"
          }
        ],
        items: [
          "**Configuration avec Ollama.** L’éditeur dit que vous installez et lancez Ollama, puis activez les modèles dans Réglages, Intégrations, Ollama ; Kerlig commence à les télécharger, et vous pouvez ajouter d’autres modèles par leur nom.",
          "**Outils avec des modèles locaux.** L’éditeur dit que les modèles Ollama peuvent utiliser les outils de Kerlig et vos serveurs MCP lorsqu’Ollama signale la prise en charge des outils, et que les modèles marqués « no tools » répondent sans eux ; les modèles ajoutés à la main, par exemple depuis LM Studio, nécessitent l’option Tools activée.",
          "**Reste sur le Mac.** La page Ollama de l’éditeur dit qu’avec Ollama « Everything stays on your Mac », et son fichier texte destiné aux systèmes d’IA décrit une question sur le calendrier traitée par un modèle Ollama, le modèle, le serveur et le calendrier étant tous sur le Mac.",
          "**Apple Foundation Models.** Les notes de version de l’éditeur du 21 septembre 2025 décrivent un modèle de 3 milliards de paramètres sur l’appareil, avec une fenêtre de contexte de 4096 jetons et 15 langues.",
          "**Hors ligne.** Les pages d’aide de l’éditeur ne disent rien d’explicite sur l’usage de toute l’appli sans internet ; selon lui, un modèle Ollama traite tout sur le Mac."
        ],
        note: "Savoir si Ollama est lui-même de l’IA locale est une autre question, traitée dans le [test d’Ollama](/fr/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Le plus souvent : sélectionner, raccourci, action.**"
        ],
        items: [
          "Corrigez une réponse Slack avec « Fix spelling and grammar » avant envoi.",
          "Posez une question sur la fenêtre en cours ; en Agentic Mode, l’IA peut la lire après votre autorisation de l’outil.",
          "Demandez une nouvelle action pour vos comptes rendus : la version 2.13.0 la crée après confirmation.",
          "Show Text Difference montre les mots modifiés."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**Elles sont décrites dans les [pages d’aide](https://www.kerlig.com/help/agentic-mode/overview) de l’éditeur.**"
        ],
        items: [
          "Choisir un modèle sans prise en charge des outils : « no tools » s’affiche et il répond sans outils.",
          "Ne pas redémarrer Kerlig après une mise à jour d’Ollama, qui n’est alors pas revérifié.",
          "Laisser Tools désactivé sur un modèle ajouté à la main, par exemple depuis LM Studio.",
          "Connecter de nombreux outils MCP inutiles : leurs descriptions ajoutent des tokens à chaque requête.",
          "Choisir un modèle Ollama trop gros pour la RAM ; l’éditeur cite les repères d’Ollama de 8, 16 et 32 Go pour 7B, 13B et 33B."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Où vont vos données",
        content: [
          "**Selon la politique de confidentialité de l’éditeur, vos clés API, l’historique de chat et les messages sont stockés uniquement sur votre appareil, les messages vont directement de votre appareil au fournisseur choisi avec votre propre clé, et Kerlig ne collecte ni ne stocke de données de chat sur son serveur.**"
        ],
        items: [
          "Avec un fournisseur cloud, celui-ci reçoit vos messages selon l’éditeur ; avec Ollama, tout reste sur votre Mac selon l’éditeur.",
          "L’éditeur dit que les outils de l’Agentic Mode peuvent ajouter aux requêtes du texte de fenêtre, le contenu du presse-papiers, des pages web récupérées ou des extraits de chat, et que chaque outil exige votre accord avant la première utilisation.",
          "L’éditeur dit que les serveurs MCP que vous connectez reçoivent les arguments des appels d’outils du modèle et suivent leurs propres politiques ; les identifiants MCP sont stockés chiffrés sur votre appareil.",
          "L’éditeur dit qu’un achat enregistre votre adresse e-mail et votre clé de licence dans sa base de données, et que l’appli envoie la clé de licence à un serveur de licences pour la valider.",
          "L’éditeur dit que l’appli envoie des événements d’interaction anonymes avec un identifiant d’appareil à sa propre base de données sur des serveurs à Amsterdam, et des rapports de plantage à Sentry avec identifiant d’appareil, type d’appareil et version du système.",
          "Pour les copies achetées via Setapp, l’éditeur dit que les requêtes d’IA faites avec un abonnement Setapp transitent par son serveur et par l’AI Gateway de Setapp, et qu’il n’en stocke pas le contenu."
        ],
        callouts: [
          {
            type: "note",
            text: "Votre responsabilité : si vous dictez, rédigez ou collez du texte concernant d’autres personnes, ou enregistrez ou transcrivez des réunions, vérifiez les règles de consentement et de protection des données qui vous concernent et la façon dont chaque fournisseur traite les données. Tout ce que vous tapez, dites ou sélectionnez dans Kerlig peut parvenir au modèle choisi. Ceci n’est pas un avis juridique."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Licences et prix",
        content: [
          "**Selon la page d’accueil de l’éditeur, Kerlig est un achat unique sans abonnement : 49 $ pour un Mac, 79 $ pour deux Mac et 297 $ pour dix Mac.** Les prix ont été relevés le 24 décembre 2026 et sont indiqués en dollars américains ; l’éditeur dit que la TVA peut s’appliquer."
        ],
        columns: [
          "Licence",
          "Prix (USD)",
          "Inclus"
        ],
        rows: [
          {
            Licence: "Basic",
            "Prix (USD)": "49 $ unique",
            Inclus: "1 Mac ; support e-mail sous 48 h"
          },
          {
            Licence: "Pro",
            "Prix (USD)": "79 $ unique",
            Inclus: "2 Mac ; support e-mail sous 24 h"
          },
          {
            Licence: "Team",
            "Prix (USD)": "297 $ unique",
            Inclus: "10 Mac ; support prioritaire"
          },
          {
            Licence: "Usage d’IA cloud",
            "Prix (USD)": "Facturé par le fournisseur",
            Inclus: "Votre propre clé API"
          }
        ],
        note: "L’éditeur dit que toutes les licences incluent les mises à jour à vie et propose une garantie de remboursement de 14 jours ; sa page de téléchargement mentionne aussi un essai de 7 jours, alors que la page d’accueil n’en nomme aucun. L’éditeur dit que vous payez séparément les fournisseurs d’IA pour les jetons utilisés. Prix en dollars US ; les prix en France peuvent varier. Confirmez les prix et conditions actuels sur la page de l’éditeur avant d’acheter."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui elle s’adresse",
        items: [
          "**Utilisateurs de Mac qui écrivent dans de nombreuses applis** et veulent un outil à raccourci pour corriger, reformuler et discuter, selon la description de l’éditeur.",
          "**Personnes qui mélangent modèles cloud et modèles Ollama ou LM Studio** et veulent un seul sélecteur de modèle, le flux de données dépendant du modèle choisi.",
          "**Personnes qui préfèrent une licence unique à un abonnement**, selon les tarifs de l’éditeur."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kerlig face aux alternatives",
        columns: [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            Appli: "Kerlig",
            Plateformes: "Mac",
            "Prix / licence": "49 $ unique, selon l’éditeur / fermée",
            "Différence clé": "Écriture et chat par raccourci ; Ollama, LM Studio, modèles Apple"
          },
          {
            Appli: "[Raycast](/fr/power-local-llm/raycast-review)",
            Plateformes: "Mac, Windows, iPhone",
            "Prix / licence": "Voir son test",
            "Différence clé": "Lanceur ; modèles Ollama avec Pro"
          },
          {
            Appli: "[Everywhere](/fr/power-local-llm/everywhere-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Voir son test",
            "Différence clé": "Assistant open source qui lit votre fenêtre active à la demande"
          },
          {
            Appli: "[BoltAI](/fr/power-local-llm/boltai-review)",
            Plateformes: "macOS",
            "Prix / licence": "Voir son test",
            "Différence clé": "Client IA natif pour Mac avec prise en charge d’Ollama"
          }
        ],
        note: "Ce sont des voisines plutôt que des remplaçantes directes. Confirmez le prix, la licence et les plateformes de chaque appli sur sa propre page."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Kerlig exécute-t-elle des modèles d’IA sur mon Mac ?",
            a: "Selon l’éditeur, oui : il cite Apple Foundation Models, Ollama et LM Studio comme modèles locaux et indique que leur accès est gratuit. Les fournisseurs cloud auxquels vous accédez avec votre propre clé API tournent ailleurs."
          },
          {
            q: "Mes messages quittent-ils mon Mac ?",
            a: "L’éditeur dit que les messages vont directement de votre appareil au fournisseur choisi, et qu’avec Ollama tout reste sur votre Mac. Il dit aussi ne pas collecter ni stocker de données de chat sur son serveur, mais envoyer des événements d’usage anonymes, des rapports de plantage et des vérifications de licence."
          },
          {
            q: "Kerlig exige-t-elle un abonnement ?",
            a: "Non, selon l’éditeur : il vend des licences uniques à 49 $, 79 $ et 297 $ et dit qu’il n’y a pas d’abonnement. Vous payez séparément les fournisseurs d’IA cloud pour les jetons utilisés ; selon l’éditeur, l’accès aux modèles locaux est gratuit."
          },
          {
            q: "Les modèles locaux peuvent-ils utiliser les outils et les serveurs MCP de Kerlig ?",
            a: "L’éditeur dit oui pour les modèles Ollama qui signalent la prise en charge des outils, et pour les modèles ajoutés à la main, comme ceux de LM Studio, une fois l’option Tools activée ; les modèles marqués « no tools » répondent sans eux."
          },
          {
            q: "Kerlig fonctionne-t-elle hors ligne ?",
            a: "Les pages d’aide de l’éditeur ne disent pas que toute l’appli fonctionne sans internet. Elles disent qu’un modèle d’Ollama sur votre Mac garde son traitement sur le Mac."
          },
          {
            q: "La dictée est-elle traitée sur mon Mac ?",
            a: "Le guide de dictée de l’éditeur dit que Kerlig utilise la dictée native de macOS ; l’endroit où la voix est traitée dépend donc de vos réglages de dictée macOS, que le guide ne traite pas."
          },
          {
            q: "Kerlig est-elle de l’IA locale ?",
            a: "Kerlig n’est pas un modèle d’IA. Selon l’éditeur, elle peut utiliser des modèles d’Apple Foundation Models, d’Ollama et de LM Studio sur votre Mac, ainsi que des fournisseurs cloud avec votre propre clé. C’est donc une appli hybride."
          },
          {
            q: "Kerlig est-elle open source ?",
            a: "Non, l’appli est à code source fermé et sous licence selon le contrat de licence utilisateur final de l’éditeur, qui nomme Jarek Ceborski comme concédant et le droit polonais."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kerlig convient aux utilisateurs de Mac qui veulent un outil à raccourci pour écrire et discuter qui, selon l’éditeur, peut utiliser leurs propres clés API ou des modèles d’Apple Foundation Models, d’Ollama et de LM Studio, pour un prix unique.",
          "Les limites à peser : l’appli est à code source fermé et réservée au Mac, tout ce qui n’est pas un modèle local passe par un fournisseur cloud, les pages de l’éditeur ne disent rien d’explicite sur l’usage hors ligne, et la dictée repose sur la dictée macOS."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page d’accueil de Kerlig](https://www.kerlig.com) — fonctions, fournisseurs, modèles locaux, prix, prérequis.",
          "[Notes de version](https://www.kerlig.com/releases) — version 2.13.0 du 8 décembre 2026 ; entrées sur Ollama, LM Studio et Apple Foundation Models.",
          "[Page de téléchargement](https://www.kerlig.com/download) — installeurs Apple silicon et Intel, formulation sur l’essai.",
          "[Aide sur Ollama](https://www.kerlig.com/help/integrations/ollama/running-local-models) — configuration et ce qui reste sur votre Mac.",
          "[Aide sur l’Agentic Mode](https://www.kerlig.com/help/agentic-mode/overview) et [guide de dictée](https://www.kerlig.com/help/guides/dictation) — outils, MCP, autorisations, dictée.",
          "[Politique de confidentialité](https://www.kerlig.com/privacy) — stockage, télémétrie, vérification de licence, Setapp.",
          "[Conditions de licence (EULA)](https://www.kerlig.com/eula) — concédant, droit applicable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — l’environnement que Kerlig utilise pour les modèles locaux.",
          "[Avis sur Raycast](/fr/power-local-llm/raycast-review) — un lanceur pour Mac avec prise en charge d’Ollama dans son offre Pro.",
          "[Avis sur Everywhere](/fr/power-local-llm/everywhere-review) — un assistant de bureau open source avec prise en charge d’Ollama.",
          "[Avis sur BoltAI](/fr/power-local-llm/boltai-review) — un client IA natif pour Mac.",
          "[Agents IA locaux avec MCP](/fr/power-local-llm/local-ai-agents-with-mcp)",
          "[Répertoire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    },
    originalSource: "https://www.kerlig.com"
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/kerlig-review-hero-ja.webp",
    title: "Kerligレビュー：どのMacアプリでもAIで書ける、ローカル対応",
    seoTitle: "Kerligレビュー：Mac用AI文章作成",
    intro: "Kerligは、ホットキーで任意のアプリからAIに文章を書かせたり質問したりできるMac用アプリです。提供元によると、クラウドサービスには自分のAPIキーを使い、Mac上ではApple Foundation Models、Ollama、LM Studioのモデルを使えます。このレビューでは、Mac上で動くもの、クラウドに送られるもの、導入と価格を整理します。",
    metaDescription: "Kerligレビュー：ホットキーでどのMacアプリでもAIに書かせたり質問したりできます。Ollama、LM Studio、Apple Foundation Models、自分のAPIキーに対応。",
    twitterDescription: "Kerligレビュー：ホットキー型のMac用文章作成・チャットアプリ。Ollama、LM Studio、Apple Foundation Modelsに対応。導入、データの流れ、価格。",
    audience: "複数のアプリで文章を書くMacユーザーのうち、購入前に、提供元の説明でどのKerlig機能がOllama、LM Studio、Apple Foundation Modelsのモデルを使えるのか、何がクラウドに送られるのか、買い切りライセンスがいくらかを知りたい方。",
    readTime: "9分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Kerligレビュー",
    targetKeywords: [
      "kerlig レビュー",
      "kerlig ollama",
      "kerlig lm studio",
      "kerlig mac ai 文章作成",
      "kerlig 価格",
      "kerlig プライバシー"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Kerlig 2.13.0（2026年12月8日）は、ホットキーでどのMacアプリでもAIに文章を書かせたり質問したりできるアプリで、自分のAPIキーか、提供元によるとApple Foundation Models、Ollama、LM Studioのローカルモデルを使います。**提供元は、メッセージは端末から選んだ提供先へ直接送られると述べ、ヘルプページにはOllamaについて「Everything stays on your Mac」とあります。",
    quickAnswerTop: {
      ja: {
        question: "Kerligは自分のMac上で動くAIモデルを使えますか？",
        answer: "提供元によると使えます。ホームページはApple Foundation Models、Ollama、LM Studioをローカルモデルとして挙げ、その利用は無料だと述べています。OpenAI、Anthropic、Googleなどのクラウドサービスを選ぶと、提供元によればメッセージがそのサービスに送られます。",
        bullets: [
          "提供元によると、OllamaがツールをサポートするモデルではKerligのツールとMCPサーバーを使えます。LM Studioなど手動で追加したモデルでは「Tools」オプションをオンにする必要があります。",
          "提供元によると、Apple Foundation ModelsにはmacOS 26が必要です。リリースノートは、端末上で動く30億パラメータ、コンテキスト4,096トークンのモデルと説明しています。",
          "提供元の音声入力ガイドによると、KerligはmacOS標準の音声入力を使います。音声がどこで処理されるかはmacOSの設定次第です。",
          "クラウドサービスやMCPサーバーに送ったデータの扱いはご自身で確認してください。これは法的助言ではありません。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "簡単な答え",
        anchor: "quick-answer"
      },
      {
        label: "Kerligの入手",
        anchor: "get-it"
      },
      {
        label: "Kerligの導入手順",
        anchor: "setup"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "Kerligでできること",
        anchor: "what-is-kerlig"
      },
      {
        label: "必要なもの",
        anchor: "requirements"
      },
      {
        label: "Mac上で動くモデル",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの行き先",
        anchor: "privacy"
      },
      {
        label: "ライセンスと価格",
        anchor: "pricing"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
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
        label: "結論",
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
            text: "Kerligは、提供元によると、クラウドサービスには自分のAPIキーを使い、ローカルモデルの選択肢としてApple Foundation Models、Ollama、LM Studioを挙げる、Mac用の文章作成・チャットアプリです。"
          },
          {
            type: "plain-terms",
            text: "モデルは自分で選びます。提供元によると、メッセージは端末から選んだクラウドサービス、またはMac上のOllama、LM Studio、Apple Foundation Modelsのモデルへ直接送られ、提供元は自社サーバーでチャットデータを収集しないと述べています。"
          }
        ],
        items: [
          "ハイブリッド：提供元によると、ローカルモデルはMac上で、クラウドモデルは各サービス側で動き、チャットごとに選べます。",
          "最新リリース：2.13.0（提供元のリリースノートで2026年12月8日）。アクションやホットキーの設定をKerligに依頼できるようになりました。",
          "ライセンス：アプリはソースコード非公開で、提供元のライセンス条項は許諾者とポーランド法を挙げています。",
          "費用：提供元はMac 1台で一度きりの49ドルを挙げ、サブスクリプションはないとしています。クラウドサービスのAPI利用料は別に請求されます。",
          "クラウドの部分：提供元によると、クラウドサービスを使うとメッセージがそのサービスに送られ、音声入力にはmacOS標準の音声入力を使います。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはKerligをインストール、テスト、監査していません。プライバシー、保存、Macに残るものに関する記載は提供元の説明です。クラウドサービスやMCPサーバーに送ったテキスト、ファイル、画面の内容はそのサービスに届きます。その扱いはご自身で確認してください（法的助言ではありません）。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kerligの入手",
        content: [
          "**Kerligは提供元のサイトからダウンロードするMac用アプリで、Apple SiliconとIntelに別々のインストーラーがあります。アプリはソースコード非公開です。** ローカルモデルを使うには、提供元のヘルプページによると、OllamaまたはLM Studioも別途インストールします。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "サイトと価格",
            "リンク": "[kerlig.com](https://www.kerlig.com)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[kerlig.com/download](https://www.kerlig.com/download)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[kerlig.com/releases](https://www.kerlig.com/releases)"
          },
          {
            "項目": "Ollamaのヘルプ",
            "リンク": "[kerlig.com ヘルプ](https://www.kerlig.com/help/integrations/ollama/running-local-models)"
          },
          {
            "項目": "Agentic Modeのヘルプ",
            "リンク": "[kerlig.com ヘルプ](https://www.kerlig.com/help/agentic-mode/overview)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[kerlig.com/privacy](https://www.kerlig.com/privacy)"
          },
          {
            "項目": "ライセンス条項（EULA）",
            "リンク": "[kerlig.com/eula](https://www.kerlig.com/eula)"
          }
        ],
        note: "確認したバージョン：2.13.0。提供元のリリースノートでは2026年12月8日付で、確認時点の最新エントリーでした。"
      },
      setup: {
        id: "setup",
        title: "Kerligの導入手順",
        content: [
          "**お使いのMac向けの版を入れ、ホットキーを決めてモデルを接続します。** 手順は提供元の[ダウンロードページ](https://www.kerlig.com/download)と[Ollamaヘルプ](https://www.kerlig.com/help/integrations/ollama/running-local-models)に沿っています。"
        ],
        numberedItems: [
          "Apple siliconかIntel向けのインストーラーを入手します。ダウンロードページには7日間の試用ありと記載されています。",
          "ホットキーを決め、クラウドサービスのAPIキーかローカルモデルを追加します。",
          "Ollamaの場合：インストールして起動し、設定のIntegrations、Ollamaでモデルを有効にするとKerligがダウンロードします。",
          "`ollama show <model>` でCapabilitiesに `tools` があればツール対応です。",
          "アプリで文章を選択し、ホットキーを押してアクションを選びます。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "Kerlig"
        ],
        rows: [
          {
            "項目": "バージョン",
            Kerlig: "2.13.0"
          },
          {
            "項目": "最終更新",
            Kerlig: "2026年12月8日のリリースノート"
          },
          {
            "項目": "ライセンス",
            Kerlig: "ソースコード非公開"
          },
          {
            "項目": "対応OS",
            Kerlig: "Mac、macOS 12以降（提供元のホームページ）"
          },
          {
            "項目": "処理場所",
            Kerlig: "ハイブリッド（提供元の説明、データの行き先を参照）"
          },
          {
            "項目": "Mac上のモデル",
            Kerlig: "Apple Foundation Models、Ollama、LM Studio（提供元）"
          },
          {
            "項目": "価格",
            Kerlig: "Mac 1台で$49の買い切り（提供元のページ）"
          },
          {
            "項目": "提供元",
            Kerlig: "許諾者 Jarek Ceborski（ポーランド、EULAによる）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kerlig",
        title: "Kerligでできること",
        content: [
          "**提供元によると、KerligはどのアプリでもMac上で使えるAI文章作成アプリです。テキストを選んでホットキーを押し、スペル修正、翻訳、要約などのアクションを実行するか、チャットで質問します。** 提供元のページには、書類、Webページ、画像とのチャット、プリセット、プロンプトライブラリ、Agentic Modeも挙げられています。",
          "Agentic Modeでは、AIが回答中にツールを使えます。提供元によると、組み込みツールは読み取り専用で、作業中のウィンドウの読み取り、Web検索、リンクの取得、クリップボードの確認、過去のチャットの検索ができ、接続したMCPサーバーが追加のツールを加えます。各ツールには自分で決めるAllow、Ask、Denyのポリシーがあります。",
          "ローカルモデルのほか、提供元は自分のAPIキーで使えるクラウドサービスとして、OpenAI、Anthropic、Google Gemini、Groq、OpenRouter、Perplexity、xAI、Mistral、Amazon Bedrockを挙げています。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要なもの",
        content: [
          "**提供元のホームページによると、KerligはmacOS 12以降のApple SiliconおよびIntel Macで動きます。** 提供元のリリースノートによると、Apple Foundation ModelsにはmacOS 26が必要です。"
        ],
        columns: [
          "項目",
          "提供元の説明"
        ],
        rows: [
          {
            "項目": "Mac",
            "提供元の説明": "macOS 12以降、Apple SiliconとIntel"
          },
          {
            "項目": "Apple Foundation Models",
            "提供元の説明": "macOS 26が必要（リリースノート）"
          },
          {
            "項目": "Ollamaのモデル",
            "提供元の説明": "Ollamaアプリのインストールと起動"
          },
          {
            "項目": "LM Studioのモデル",
            "提供元の説明": "LM Studioの記載あり、ヘルプページは未確認"
          },
          {
            "項目": "クラウドモデル",
            "提供元の説明": "各サービスの自分のAPIキー"
          },
          {
            "項目": "モデル用ハードウェア",
            "提供元の説明": "モデルの大きさ次第、Ollamaの目安を参照"
          }
        ],
        note: "提供元のOllamaヘルプはOllama自身のメモリの目安を示しています。7Bモデルは8 GB以上、13Bモデルは16 GB、33Bモデルは32 GBのRAMです。"
      },
      localModels: {
        id: "local-models",
        title: "Mac上で動くモデル",
        content: [
          "**提供元によると、Kerligはローカルの選択肢としてApple Foundation Models、Ollama、LM Studioの3つを挙げ、その利用は無料だと述べています。クラウドサービスは別枠です。**"
        ],
        columns: [
          "選択肢",
          "提供元の説明"
        ],
        rows: [
          {
            "選択肢": "Apple Foundation Models",
            "提供元の説明": "端末上のモデル、macOS 26が必要（2.5.0）"
          },
          {
            "選択肢": "Ollama",
            "提供元の説明": "Ollamaアプリのモデル、2.10.1からツール対応"
          },
          {
            "選択肢": "LM Studio",
            "提供元の説明": "ローカルとして記載、手動追加モデルでツール利用"
          },
          {
            "選択肢": "クラウドサービス",
            "提供元の説明": "自分のAPIキー、メッセージは提供先へ送信"
          }
        ],
        items: [
          "**Ollamaの設定。** 提供元によると、Ollamaをインストールして起動し、設定の統合でOllamaのモデルをオンにすると、Kerligがダウンロードを始めます。名前を指定して他のモデルも追加できます。",
          "**ローカルモデルでのツール。** 提供元によると、OllamaがツールをサポートするモデルではKerligのツールとMCPサーバーを使え、「no tools」と表示されたモデルはツールなしで回答します。LM Studioなど手動で追加したモデルでは「Tools」オプションをオンにします。",
          "**Macに残るもの。** 提供元のOllamaページには、Ollamaでは「Everything stays on your Mac」とあります。AIシステム向けテキストファイルには、OllamaのモデルがカレンダーについてのMac上の質問に答え、モデル、サーバー、カレンダーがすべてMac上にある例が記されています。",
          "**Apple Foundation Models。** 提供元の2025年9月21日のリリースノートは、端末上の30億パラメータ、コンテキスト4,096トークン、15言語対応のモデルと説明しています。",
          "**オフライン。** 提供元のヘルプページには、アプリ全体をインターネットなしで使えるという明確な記載はありません。提供元によると、Ollamaのモデルの処理はMac上で行われます。"
        ],
        note: "Ollama自体がローカルAIかどうかは別の問題で、[Ollamaレビュー](/ja/power-local-llm/ollama-review)で扱っています。"
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: [
          "**基本は「選択、ホットキー、アクション」です。**"
        ],
        items: [
          "送信前にSlackの返信を「Fix spelling and grammar」で直します。",
          "作業中のウィンドウについて質問します。Agentic Modeではツールを許可するとAIが内容を読めます。",
          "議事録用の新しいアクションを頼むと、2.13.0は確認のうえ作成します。",
          "Show Text Differenceで変更された語を確認します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**提供元の[ヘルプページ](https://www.kerlig.com/help/agentic-mode/overview)に基づく点です。**"
        ],
        items: [
          "ツール非対応のモデルを選ぶ：「no tools」と表示され、ツールなしで答えます。",
          "Ollama更新後にKerligを再起動せず、モデルの対応状況が再確認されない。",
          "LM Studioなど手動追加のモデルでToolsをオフのままにする。",
          "使わないMCPツールを多数接続し、説明文で毎回トークンが増える。",
          "RAMに対して大きすぎるOllamaモデルを選ぶ。提供元はOllamaの目安（7B、13B、33Bで8、16、32 GB）を示しています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの行き先",
        content: [
          "**提供元のプライバシーポリシーによると、APIキー、チャット履歴、チャットメッセージは端末内にのみ保存され、メッセージは自分のキーで端末から選んだ提供先へ直接送られ、Kerligはバックエンドサーバーでチャットデータを収集・保存しません。**"
        ],
        items: [
          "提供元によると、クラウドサービスを使うとそのサービスがメッセージを受け取り、Ollamaを使うとすべてMac上に留まります。",
          "提供元によると、Agentic Modeのツールはウィンドウのテキスト、クリップボードの内容、取得したWebページ、チャットの一部をリクエストに加えることがあり、各ツールは初回使用前に承認が必要です。",
          "提供元によると、接続したMCPサーバーはモデルのツール呼び出しの引数を受け取り、それぞれ独自のポリシーに従います。MCPの認証情報は端末内で暗号化して保存されます。",
          "提供元によると、購入時にメールアドレスとライセンスキーがデータベースに保存され、アプリはライセンスキーをライセンスサーバーに送って検証します。",
          "提供元によると、アプリはデバイス識別子付きの匿名の操作イベントをアムステルダムのサーバー上の自社データベースに、デバイス識別子、デバイス種別、OSバージョン付きのクラッシュレポートをSentryに送ります。",
          "提供元によると、Setapp経由で入手したコピーでは、Setappのサブスクリプションを使ったAIリクエストは同社のサーバーとSetappのAI Gatewayを経由し、その内容は保存しないとのことです。"
        ],
        callouts: [
          {
            type: "note",
            text: "ご自身の責任：他の人に関するテキストを音声入力、入力、貼り付けする場合や、会議を録音・文字起こしする場合は、適用される同意とデータ保護のルール、および各サービスのデータの扱いを確認してください。Kerligで入力、発話、選択した内容は、選んだモデルに届く可能性があります。これは法的助言ではありません。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "ライセンスと価格",
        content: [
          "**提供元のホームページによると、Kerligはサブスクリプションなしの買い切りで、Mac 1台が$49、2台が$79、10台が$297です。** 価格は2026年12月24日に確認した米ドル表記で、提供元は付加価値税が加わる場合があるとしています。"
        ],
        columns: [
          "ライセンス",
          "価格（USD）",
          "内容"
        ],
        rows: [
          {
            "ライセンス": "Basic",
            "価格（USD）": "$49 買い切り",
            "内容": "Mac 1台、メールサポート48時間"
          },
          {
            "ライセンス": "Pro",
            "価格（USD）": "$79 買い切り",
            "内容": "Mac 2台、メールサポート24時間"
          },
          {
            "ライセンス": "Team",
            "価格（USD）": "$297 買い切り",
            "内容": "Mac 10台、優先サポート"
          },
          {
            "ライセンス": "クラウドAIの利用",
            "価格（USD）": "各サービスが請求",
            "内容": "自分のAPIキー"
          }
        ],
        note: "提供元によると、すべてのライセンスにアプリの無期限アップデートが含まれ、14日間の返金保証があります。ダウンロードページには7日間のトライアルが含まれるとありますが、ホームページにトライアルの記載はありません。提供元によると、使ったトークンの料金はAIサービスに別途支払います。購入前に提供元のページで最新の価格と条件を確認してください。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**複数のアプリで文章を書くMacユーザー**で、提供元の説明にある、校正、書き直し、チャットをホットキーで使えるツールが欲しい人。",
          "**クラウドモデルとOllamaやLM Studioのモデルを使い分けたい人**で、モデルの選択画面を一つにしたい人（データの流れは選んだモデルによります）。",
          "**サブスクリプションより買い切りを好む人**（提供元の価格設定による）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kerligと代替アプリの比較",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "Kerlig",
            "対応OS": "Mac",
            "価格／ライセンス": "$49 買い切り（提供元）／非公開",
            "主な違い": "ホットキー型の文章作成とチャット、Ollama、LM Studio、Appleのモデル"
          },
          {
            "アプリ": "[Raycast](/ja/power-local-llm/raycast-review)",
            "対応OS": "Mac、Windows、iPhone",
            "価格／ライセンス": "各レビュー参照",
            "主な違い": "ランチャー、ProでOllamaモデルを利用"
          },
          {
            "アプリ": "[Everywhere](/ja/power-local-llm/everywhere-review)",
            "対応OS": "Windows、macOS、Linux",
            "価格／ライセンス": "各レビュー参照",
            "主な違い": "必要なときだけアクティブなウィンドウを読むオープンソースのアシスタント"
          },
          {
            "アプリ": "[BoltAI](/ja/power-local-llm/boltai-review)",
            "対応OS": "macOS",
            "価格／ライセンス": "各レビュー参照",
            "主な違い": "Ollama対応のMacネイティブAIクライアント"
          }
        ],
        note: "これらは完全な代替ではなく近い存在です。価格、ライセンス、対応OSは各アプリの公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "KerligはMac上でAIモデルを動かしますか？",
            a: "提供元によると動かせます。Apple Foundation Models、Ollama、LM Studioをローカルモデルとして挙げ、その利用は無料だとしています。自分のAPIキーで使うクラウドサービスは別の場所で動きます。"
          },
          {
            q: "メッセージはMacの外に出ますか？",
            a: "提供元によると、メッセージは端末から選んだ提供先へ直接送られ、Ollamaではすべて自分のMac上に留まります。提供元はバックエンドサーバーでチャットデータを収集・保存しないとする一方、匿名の利用イベント、クラッシュレポート、ライセンス確認を送るとも述べています。"
          },
          {
            q: "Kerligにサブスクリプションは必要ですか？",
            a: "提供元によると不要です。$49、$79、$297の買い切りライセンスを販売し、サブスクリプションはないとしています。クラウドのAIサービスには使ったトークンの料金を別に支払います。提供元によると、ローカルモデルの利用は無料です。"
          },
          {
            q: "ローカルモデルはKerligのツールやMCPサーバーを使えますか？",
            a: "提供元によると、ツールのサポートが報告されるOllamaのモデルでは使えます。LM Studioなど手動で追加したモデルでは「Tools」オプションをオンにすると使えます。「no tools」と表示されたモデルはツールなしで回答します。"
          },
          {
            q: "Kerligはオフラインで使えますか？",
            a: "提供元のヘルプページには、アプリ全体がインターネットなしで動くという記載はありません。Mac上のOllamaのモデルでは処理がMac上に留まると述べています。"
          },
          {
            q: "音声入力はMac上で処理されますか？",
            a: "提供元の音声入力ガイドによると、KerligはmacOS標準の音声入力を使います。音声がどこで処理されるかはmacOSの音声入力の設定次第で、ガイドはその点に触れていません。"
          },
          {
            q: "KerligはローカルAIですか？",
            a: "KerligはAIモデルではありません。提供元によると、Mac上のApple Foundation Models、Ollama、LM Studioのモデルのほか、自分のキーでクラウドサービスも使えます。そのためハイブリッド型のアプリです。"
          },
          {
            q: "Kerligはオープンソースですか？",
            a: "いいえ。アプリはソースコード非公開で、提供元のエンドユーザーライセンス契約に基づいて提供され、契約は許諾者としてJarek Ceborskiとポーランド法を挙げています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Kerligは、提供元によると自分のAPIキーやApple Foundation Models、Ollama、LM Studioのモデルを使える、ホットキー型の文章作成・チャットツールを買い切り価格で使いたいMacユーザーに向いています。",
          "検討点：アプリはソースコード非公開でMac専用です。ローカルモデル以外はクラウドサービスに送られ、提供元のページにオフライン利用の明確な記載はなく、音声入力はmacOS標準の音声入力に依存します。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Kerligのホームページ](https://www.kerlig.com) — 機能、対応サービス、ローカルモデル、価格、必要環境。",
          "[リリースノート](https://www.kerlig.com/releases) — 2026年12月8日のバージョン2.13.0、Ollama、LM Studio、Apple Foundation Modelsの記載。",
          "[ダウンロードページ](https://www.kerlig.com/download) — Apple SiliconとIntel用のインストーラー、トライアルの記載。",
          "[Ollamaのヘルプ](https://www.kerlig.com/help/integrations/ollama/running-local-models) — 設定とMacに残るもの。",
          "[Agentic Modeのヘルプ](https://www.kerlig.com/help/agentic-mode/overview)と[音声入力ガイド](https://www.kerlig.com/help/guides/dictation) — ツール、MCP、承認、音声入力。",
          "[プライバシーポリシー](https://www.kerlig.com/privacy) — 保存、テレメトリー、ライセンス確認、Setapp。",
          "[ライセンス条項（EULA）](https://www.kerlig.com/eula) — 許諾者、準拠法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Kerligがローカルモデルに使う実行環境。",
          "[Raycastレビュー](/ja/power-local-llm/raycast-review) — ProプランでOllamaに対応するMac用ランチャー。",
          "[Everywhereレビュー](/ja/power-local-llm/everywhere-review) — Ollama対応のオープンソースのデスクトップアシスタント。",
          "[BoltAIレビュー](/ja/power-local-llm/boltai-review) — MacネイティブのAIクライアント。",
          "[MCPで使うローカルAIエージェント](/ja/power-local-llm/local-ai-agents-with-mcp)",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    },
    originalSource: "https://www.kerlig.com"
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/kerlig-review-hero-pt.webp",
    title: "Análise do Kerlig: escrever com IA em qualquer app do Mac, também local",
    seoTitle: "Kerlig, análise: escrita com IA no Mac",
    intro: "O Kerlig é um app para Mac com o qual você escreve e conversa com IA em qualquer aplicativo por meio de um atalho; segundo o fabricante, você pode usar suas próprias chaves de API de provedores na nuvem ou modelos do Apple Foundation Models, do Ollama e do LM Studio no seu Mac. Esta análise cobre o que roda no Mac, o que vai para a nuvem, a configuração e o preço.",
    metaDescription: "Análise do Kerlig: um atalho para escrever e conversar com IA em qualquer app do Mac, com Ollama, LM Studio, Apple Foundation Models ou suas chaves.",
    twitterDescription: "Análise do Kerlig: app de escrita e chat para Mac com atalho, Ollama, LM Studio e Apple Foundation Models. Configuração, dados e preço.",
    audience: "Usuários de Mac que escrevem em vários apps e querem saber, antes de pagar, quais recursos do Kerlig podem usar modelos do Ollama, do LM Studio ou do Apple Foundation Models segundo o fabricante, o que ainda vai para provedores na nuvem e quanto custa a licença única.",
    readTime: "9 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Análise do Kerlig",
    targetKeywords: [
      "análise kerlig",
      "kerlig ollama",
      "kerlig lm studio",
      "kerlig app de escrita ia mac",
      "kerlig preço",
      "kerlig privacidade"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**O Kerlig 2.13.0 (8 de dezembro de 2026) permite escrever e conversar com IA em qualquer app do Mac por um atalho, com suas chaves de API ou, segundo o fabricante, modelos locais do Apple Foundation Models, Ollama e LM Studio.** O fabricante diz que as mensagens vão direto do seu dispositivo para o provedor que você escolher, e sua página de ajuda afirma que, com o Ollama, \"Everything stays on your Mac\".",
    quickAnswerTop: {
      pt: {
        question: "O Kerlig pode usar modelos de IA que rodam no meu próprio Mac?",
        answer: "Segundo o fabricante, sim: a página inicial lista Apple Foundation Models, Ollama e LM Studio como modelos locais e diz que o acesso a eles é gratuito. Provedores na nuvem como OpenAI, Anthropic e Google recebem suas mensagens quando você os escolhe, segundo o fabricante.",
        bullets: [
          "O fabricante diz que modelos do Ollama podem usar as ferramentas do Kerlig e seus servidores MCP quando o Ollama indica suporte a ferramentas, e que modelos adicionados manualmente, por exemplo do LM Studio, precisam da opção Tools ativada.",
          "O fabricante diz que o Apple Foundation Models exige macOS 26; as notas de versão descrevem um modelo de 3 bilhões de parâmetros no dispositivo, com janela de contexto de 4096 tokens.",
          "O guia de ditado do fabricante diz que o Kerlig usa o ditado nativo do macOS, então onde a fala é processada depende das suas configurações do macOS.",
          "O que um provedor na nuvem ou um servidor MCP faz com os dados que você envia é algo que você deve verificar; isto não é aconselhamento jurídico."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Como obter o Kerlig",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Kerlig",
        anchor: "setup"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Kerlig faz",
        anchor: "what-is-kerlig"
      },
      {
        label: "O que você precisa",
        anchor: "requirements"
      },
      {
        label: "Quais modelos rodam no seu Mac",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Para onde vão seus dados",
        anchor: "privacy"
      },
      {
        label: "Licenças e preços",
        anchor: "pricing"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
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
        label: "Veredicto",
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
            text: "O Kerlig é um app para Mac de escrita e chat com IA que, segundo o fabricante, funciona com suas próprias chaves de API de provedores na nuvem e lista Apple Foundation Models, Ollama e LM Studio como opções de modelos locais."
          },
          {
            type: "plain-terms",
            text: "Você escolhe o modelo: segundo o fabricante, as mensagens vão direto do seu dispositivo para um provedor na nuvem à sua escolha ou para um modelo do Ollama, do LM Studio ou do Apple Foundation Models no seu Mac; o fabricante diz que não coleta dados de chat no próprio servidor."
          }
        ],
        items: [
          "Híbrido: segundo o fabricante, os modelos locais rodam no seu Mac e os modelos na nuvem nos provedores; você escolhe a cada chat.",
          "Versão mais recente: 2.13.0, datada de 8 de dezembro de 2026 nas notas do fabricante; agora você pode pedir ao Kerlig que configure ações e atalhos.",
          "Licença: o app é de código fechado; os termos de licença do fabricante nomeiam o licenciante e a lei polonesa.",
          "Custo: o fabricante lista um preço único de US$ 49 para um Mac, sem assinatura; os provedores na nuvem cobram à parte o seu uso de API.",
          "Partes na nuvem: segundo o fabricante, provedores na nuvem recebem suas mensagens quando você os usa, e o ditado usa o ditado nativo do macOS."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não instalou, testou nem auditou o Kerlig. As afirmações sobre privacidade, armazenamento e o que fica no seu Mac são do fabricante. Textos, arquivos e conteúdo de tela que você envia a um provedor na nuvem ou a um servidor MCP chegam a esse serviço; o que ele faz com eles é algo que você deve verificar (não é aconselhamento jurídico)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter o Kerlig",
        content: [
          "**O Kerlig é um download do site do fabricante para Mac, com instaladores separados para Apple silicon e Intel; o app é de código fechado.** Para os modelos locais você também instala o Ollama ou o LM Studio, segundo as páginas de ajuda do fabricante."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site e preços",
            Link: "[kerlig.com](https://www.kerlig.com)"
          },
          {
            Item: "Download",
            Link: "[kerlig.com/download](https://www.kerlig.com/download)"
          },
          {
            Item: "Notas de versão",
            Link: "[kerlig.com/releases](https://www.kerlig.com/releases)"
          },
          {
            Item: "Ajuda sobre o Ollama",
            Link: "[ajuda do kerlig.com](https://www.kerlig.com/help/integrations/ollama/running-local-models)"
          },
          {
            Item: "Ajuda sobre o Agentic Mode",
            Link: "[ajuda do kerlig.com](https://www.kerlig.com/help/agentic-mode/overview)"
          },
          {
            Item: "Política de privacidade",
            Link: "[kerlig.com/privacy](https://www.kerlig.com/privacy)"
          },
          {
            Item: "Termos de licença (EULA)",
            Link: "[kerlig.com/eula](https://www.kerlig.com/eula)"
          }
        ],
        note: "Versão analisada: 2.13.0, datada de 8 de dezembro de 2026 nas notas de versão do fabricante, a entrada mais recente no momento da verificação."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Kerlig",
        content: [
          "**Baixe a versão do seu Mac, escolha um atalho e conecte um modelo.** Os passos seguem a [página de download](https://www.kerlig.com/download) e a [ajuda do Ollama](https://www.kerlig.com/help/integrations/ollama/running-local-models) do fabricante."
        ],
        numberedItems: [
          "Baixe o instalador para Apple silicon ou Intel. A página de download informa um teste de 7 dias incluído.",
          "Defina um atalho e adicione uma chave de API de um provedor ou um modelo local.",
          "Para o Ollama: instale e abra, depois ative modelos em Ajustes, Integrations, Ollama; o Kerlig os baixa.",
          "Verifique o suporte a ferramentas com `ollama show <model>`: `tools` deve aparecer em Capabilities.",
          "Selecione um texto em qualquer app, pressione o atalho e escolha uma ação."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Kerlig"
        ],
        rows: [
          {
            Atributo: "Versão",
            Kerlig: "2.13.0"
          },
          {
            Atributo: "Última atualização",
            Kerlig: "Entrada das notas de versão de 8 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Kerlig: "Código fechado"
          },
          {
            Atributo: "Plataforma",
            Kerlig: "Mac, macOS 12 ou posterior (página inicial do fabricante)"
          },
          {
            Atributo: "Processamento",
            Kerlig: "Híbrido, segundo o fabricante (veja Para onde vão seus dados)"
          },
          {
            Atributo: "Modelos no seu Mac",
            Kerlig: "Apple Foundation Models, Ollama, LM Studio (fabricante)"
          },
          {
            Atributo: "Preço",
            Kerlig: "US$ 49 únicos por 1 Mac (página do fabricante)"
          },
          {
            Atributo: "Fabricante",
            Kerlig: "Licenciante Jarek Ceborski (Polônia, segundo a EULA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kerlig",
        title: "O que o Kerlig faz",
        content: [
          "**Segundo o fabricante, o Kerlig é um app de escrita com IA para Mac que funciona em qualquer aplicativo: você seleciona um texto, aperta um atalho e executa uma ação como corrigir a ortografia, traduzir ou resumir, ou faz uma pergunta no chat.** As páginas do fabricante também listam chat com documentos, páginas da web e imagens, predefinições, uma biblioteca de prompts e o Agentic Mode.",
          "O Agentic Mode permite que a IA use ferramentas ao responder. O fabricante diz que as ferramentas integradas são somente leitura e abrangem ler a janela em que você trabalha, pesquisar na web, buscar links, consultar a área de transferência e pesquisar chats anteriores, e que os servidores MCP que você conecta acrescentam outras ferramentas, cada uma com uma política Allow, Ask ou Deny que você controla.",
          "Além dos modelos locais, o fabricante lista provedores na nuvem que você acessa com sua própria chave de API: OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, Perplexity, xAI, Mistral e Amazon Bedrock."
        ]
      },
      requirements: {
        id: "requirements",
        title: "O que você precisa",
        content: [
          "**Segundo a página inicial do fabricante, o Kerlig roda no macOS 12 ou posterior, em Macs com Apple silicon e Intel.** As notas de versão do fabricante acrescentam que o Apple Foundation Models exige o macOS 26."
        ],
        columns: [
          "Item",
          "Segundo o fabricante"
        ],
        rows: [
          {
            Item: "Mac",
            "Segundo o fabricante": "macOS 12 ou posterior; Apple silicon e Intel"
          },
          {
            Item: "Apple Foundation Models",
            "Segundo o fabricante": "Exige macOS 26 (notas de versão)"
          },
          {
            Item: "Modelos do Ollama",
            "Segundo o fabricante": "App do Ollama instalado e em execução"
          },
          {
            Item: "Modelos do LM Studio",
            "Segundo o fabricante": "LM Studio citado; sem página de ajuda"
          },
          {
            Item: "Modelos na nuvem",
            "Segundo o fabricante": "Sua própria chave de API de um provedor"
          },
          {
            Item: "Hardware para modelos",
            "Segundo o fabricante": "Depende do tamanho do modelo; veja o Ollama"
          }
        ],
        note: "A página de ajuda do Ollama do fabricante remete à orientação de memória do próprio Ollama: pelo menos 8 GB de RAM para modelos de 7B, 16 GB para 13B e 32 GB para 33B."
      },
      localModels: {
        id: "local-models",
        title: "Quais modelos rodam no seu Mac",
        content: [
          "**Segundo o fabricante, o Kerlig lista três opções locais, Apple Foundation Models, Ollama e LM Studio, e diz que o acesso a elas é gratuito; os provedores na nuvem são separados.**"
        ],
        columns: [
          "Opção",
          "O que o fabricante diz"
        ],
        rows: [
          {
            "Opção": "Apple Foundation Models",
            "O que o fabricante diz": "Modelo no dispositivo, exige macOS 26 (2.5.0)"
          },
          {
            "Opção": "Ollama",
            "O que o fabricante diz": "Modelos do app Ollama; ferramentas desde 2.10.1"
          },
          {
            "Opção": "LM Studio",
            "O que o fabricante diz": "Listado como local; ferramentas em modelos adicionados à mão"
          },
          {
            "Opção": "Provedores na nuvem",
            "O que o fabricante diz": "Sua chave de API; mensagens vão ao provedor"
          }
        ],
        items: [
          "**Configuração com o Ollama.** O fabricante diz que você instala e abre o Ollama e ativa os modelos em Ajustes, Integrações, Ollama; o Kerlig começa a baixá-los, e você pode adicionar outros modelos pelo nome.",
          "**Ferramentas com modelos locais.** O fabricante diz que modelos do Ollama podem usar as ferramentas do Kerlig e seus servidores MCP quando o Ollama indica suporte a ferramentas, e que modelos marcados com \"no tools\" respondem sem elas; modelos adicionados manualmente, por exemplo do LM Studio, precisam da opção Tools ativada.",
          "**Fica no Mac.** A página do Ollama do fabricante diz que, com o Ollama, \"Everything stays on your Mac\", e seu arquivo de texto para sistemas de IA descreve uma pergunta sobre o calendário respondida por um modelo do Ollama, com modelo, servidor e calendário no Mac.",
          "**Apple Foundation Models.** As notas de versão do fabricante de 21 de setembro de 2025 descrevem um modelo de 3 bilhões de parâmetros no dispositivo, com janela de contexto de 4096 tokens e 15 idiomas.",
          "**Offline.** As páginas de ajuda do fabricante não dizem nada explícito sobre usar o app inteiro sem internet; segundo ele, um modelo do Ollama processa no Mac."
        ],
        note: "Se o próprio Ollama é IA local é outra questão, tratada na [análise do Ollama](/pt/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**O comum é: selecionar, atalho, ação.**"
        ],
        items: [
          "Revise uma resposta do Slack com “Fix spelling and grammar” antes de enviar.",
          "Pergunte sobre a janela atual; no Agentic Mode a IA pode lê-la depois que você aprovar a ferramenta.",
          "Peça uma nova ação para suas notas e a versão 2.13.0 a cria depois de perguntar.",
          "Show Text Difference mostra as palavras alteradas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Constam nas [páginas de ajuda](https://www.kerlig.com/help/agentic-mode/overview) do fabricante.**"
        ],
        items: [
          "Escolher um modelo sem suporte a ferramentas: aparece “no tools” e ele responde sem elas.",
          "Não reiniciar o Kerlig após atualizar o Ollama, que assim não é verificado de novo.",
          "Deixar Tools desligado em um modelo adicionado à mão, por exemplo do LM Studio.",
          "Conectar muitas ferramentas MCP sem uso: as descrições somam tokens em cada requisição.",
          "Escolher um modelo do Ollama grande demais para a RAM; o fabricante cita a orientação do Ollama de 8, 16 e 32 GB para 7B, 13B e 33B."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Para onde vão seus dados",
        content: [
          "**Segundo a política de privacidade do fabricante, suas chaves de API, o histórico de chat e as mensagens ficam armazenados apenas no seu dispositivo, as mensagens vão direto do seu dispositivo para o provedor escolhido com sua própria chave, e o Kerlig não coleta nem armazena dados de chat no servidor de back-end.**"
        ],
        items: [
          "Com um provedor na nuvem, segundo o fabricante, ele recebe suas mensagens; com o Ollama, segundo o fabricante, tudo fica no seu Mac.",
          "O fabricante diz que as ferramentas do Agentic Mode podem acrescentar às solicitações texto de janelas, conteúdo da área de transferência, páginas da web buscadas ou trechos de chat, e que cada ferramenta precisa da sua aprovação antes do primeiro uso.",
          "O fabricante diz que os servidores MCP que você conecta recebem os argumentos das chamadas de ferramentas do modelo e seguem suas próprias políticas; as credenciais do MCP ficam armazenadas criptografadas no seu dispositivo.",
          "O fabricante diz que as compras armazenam seu e-mail e sua chave de licença no banco de dados dele, e que o app envia a chave de licença a um servidor de licenças para validá-la.",
          "O fabricante diz que o app envia eventos de interação anônimos com um identificador de dispositivo para o banco de dados próprio em servidores em Amsterdã, e relatórios de falha ao Sentry com identificador de dispositivo, tipo de dispositivo e versão do sistema.",
          "Para cópias compradas pela Setapp, o fabricante diz que as solicitações de IA feitas com uma assinatura da Setapp passam pelo servidor dele e pelo AI Gateway da Setapp, e que ele não armazena o conteúdo."
        ],
        callouts: [
          {
            type: "note",
            text: "Sua responsabilidade: se você ditar, escrever ou colar textos sobre outras pessoas, ou gravar ou transcrever reuniões, verifique as regras de consentimento e de proteção de dados que valem para você e como cada provedor trata os dados. Tudo o que você digita, diz ou seleciona no Kerlig pode chegar ao modelo escolhido. Isto não é aconselhamento jurídico."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Licenças e preços",
        content: [
          "**Segundo a página inicial do fabricante, o Kerlig é uma compra única, sem assinatura: US$ 49 por um Mac, US$ 79 por dois Macs e US$ 297 por dez Macs.** Os preços foram lidos em 24 de dezembro de 2026 e aparecem em dólares americanos; o fabricante diz que pode incidir imposto sobre valor agregado."
        ],
        columns: [
          "Licença",
          "Preço (USD)",
          "Inclui"
        ],
        rows: [
          {
            "Licença": "Basic",
            "Preço (USD)": "US$ 49 únicos",
            Inclui: "1 Mac; suporte por e-mail em 48 h"
          },
          {
            "Licença": "Pro",
            "Preço (USD)": "US$ 79 únicos",
            Inclui: "2 Macs; suporte por e-mail em 24 h"
          },
          {
            "Licença": "Team",
            "Preço (USD)": "US$ 297 únicos",
            Inclui: "10 Macs; suporte prioritário"
          },
          {
            "Licença": "Uso de IA na nuvem",
            "Preço (USD)": "Cobrado pelo provedor",
            Inclui: "Sua própria chave de API"
          }
        ],
        note: "O fabricante diz que todas as licenças incluem atualizações do app vitalícias e oferece garantia de reembolso de 14 dias; a página de download dele também diz que um teste de 7 dias está incluído, enquanto a página inicial não menciona teste. O fabricante diz que você paga à parte aos provedores de IA pelos tokens que usar. Confirme os preços e as condições atuais na página do fabricante antes de comprar. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários de Mac que escrevem em vários apps** e querem uma ferramenta de atalho para revisar, reescrever e conversar, segundo a descrição do fabricante.",
          "**Pessoas que combinam modelos na nuvem com modelos do Ollama ou do LM Studio** e querem um seletor de modelos único, com o fluxo de dados dependendo do modelo escolhido.",
          "**Pessoas que preferem uma licença única a uma assinatura**, segundo os preços do fabricante."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kerlig e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "Kerlig",
            Plataformas: "Mac",
            "Preço / licença": "US$ 49 únicos, segundo o fabricante / fechada",
            "Diferença principal": "Escrita e chat por atalho; Ollama, LM Studio, modelos da Apple"
          },
          {
            App: "[Raycast](/pt/power-local-llm/raycast-review)",
            Plataformas: "Mac, Windows, iPhone",
            "Preço / licença": "Veja a análise",
            "Diferença principal": "Lançador; modelos do Ollama no Pro"
          },
          {
            App: "[Everywhere](/pt/power-local-llm/everywhere-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Veja a análise",
            "Diferença principal": "Assistente de código aberto que lê sua janela ativa sob demanda"
          },
          {
            App: "[BoltAI](/pt/power-local-llm/boltai-review)",
            Plataformas: "macOS",
            "Preço / licença": "Veja a análise",
            "Diferença principal": "Cliente de IA nativo para Mac com suporte ao Ollama"
          }
        ],
        note: "São vizinhos, não substitutos diretos. Confirme preço, licença e plataformas de cada app na página dele."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Kerlig executa modelos de IA no meu Mac?",
            a: "Segundo o fabricante, pode: ele lista Apple Foundation Models, Ollama e LM Studio como modelos locais e diz que o acesso a eles é gratuito. Os provedores na nuvem que você acessa com sua própria chave de API rodam em outro lugar."
          },
          {
            q: "Minhas mensagens saem do meu Mac?",
            a: "O fabricante diz que as mensagens vão direto do seu dispositivo para o provedor escolhido e que, com o Ollama, tudo fica no seu Mac. Ele também diz que não coleta nem armazena dados de chat no servidor de back-end, mas envia eventos de uso anônimos, relatórios de falha e verificações de licença."
          },
          {
            q: "O Kerlig exige assinatura?",
            a: "Segundo o fabricante, não: ele vende licenças únicas de US$ 49, US$ 79 e US$ 297 e diz que não há assinatura. Você paga à parte aos provedores de IA na nuvem pelos tokens usados; segundo o fabricante, o acesso a modelos locais é gratuito."
          },
          {
            q: "Os modelos locais podem usar as ferramentas e os servidores MCP do Kerlig?",
            a: "O fabricante diz que sim para modelos do Ollama que indicam suporte a ferramentas e para modelos adicionados manualmente, como os do LM Studio, depois de ativar a opção Tools; modelos marcados com \"no tools\" respondem sem elas."
          },
          {
            q: "O Kerlig funciona offline?",
            a: "As páginas de ajuda do fabricante não dizem que o app inteiro funciona sem internet. Elas dizem que um modelo do Ollama no seu Mac mantém o processamento no Mac."
          },
          {
            q: "O ditado é processado no meu Mac?",
            a: "O guia de ditado do fabricante diz que o Kerlig usa o ditado nativo do macOS, então onde a fala é processada depende das suas configurações de ditado do macOS, que o guia não aborda."
          },
          {
            q: "O Kerlig é IA local?",
            a: "O Kerlig não é um modelo de IA. Segundo o fabricante, ele pode usar modelos do Apple Foundation Models, do Ollama e do LM Studio no seu Mac, e também provedores na nuvem com sua própria chave. Por isso é um app híbrido."
          },
          {
            q: "O Kerlig é de código aberto?",
            a: "Não, o app é de código fechado e licenciado pelo contrato de licença de usuário final do fabricante, que nomeia Jarek Ceborski como licenciante e a lei polonesa."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "O Kerlig serve para usuários de Mac que querem uma ferramenta de atalho para escrever e conversar que, segundo o fabricante, pode usar suas próprias chaves de API ou modelos do Apple Foundation Models, do Ollama e do LM Studio, por um preço único.",
          "Limites a considerar: o app é de código fechado e só para Mac, tudo o que não é modelo local vai para um provedor na nuvem, as páginas do fabricante não dizem nada explícito sobre uso offline, e o ditado depende do ditado do macOS."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página inicial do Kerlig](https://www.kerlig.com) — recursos, provedores, modelos locais, preços, requisitos.",
          "[Notas de versão](https://www.kerlig.com/releases) — versão 2.13.0 de 8 de dezembro de 2026; entradas sobre Ollama, LM Studio e Apple Foundation Models.",
          "[Página de download](https://www.kerlig.com/download) — instaladores para Apple silicon e Intel, texto sobre o teste.",
          "[Ajuda sobre o Ollama](https://www.kerlig.com/help/integrations/ollama/running-local-models) — configuração e o que fica no seu Mac.",
          "[Ajuda sobre o Agentic Mode](https://www.kerlig.com/help/agentic-mode/overview) e [guia de ditado](https://www.kerlig.com/help/guides/dictation) — ferramentas, MCP, aprovações, ditado.",
          "[Política de privacidade](https://www.kerlig.com/privacy) — armazenamento, telemetria, verificação de licença, Setapp.",
          "[Termos de licença (EULA)](https://www.kerlig.com/eula) — licenciante, lei aplicável."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o ambiente que o Kerlig usa para modelos locais.",
          "[Análise do Raycast](/pt/power-local-llm/raycast-review) — um lançador para Mac com suporte ao Ollama no plano Pro.",
          "[Análise do Everywhere](/pt/power-local-llm/everywhere-review) — um assistente de desktop de código aberto com suporte ao Ollama.",
          "[Análise do BoltAI](/pt/power-local-llm/boltai-review) — um cliente de IA nativo para Mac.",
          "[Agentes de IA locais com MCP](/pt/power-local-llm/local-ai-agents-with-mcp)",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    },
    originalSource: "https://www.kerlig.com"
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/kerlig-review-hero-ar.webp",
    title: "مراجعة Kerlig: كتابة بالذكاء الاصطناعي داخل أي تطبيق Mac مع نماذج محلية",
    seoTitle: "مراجعة Kerlig: كتابة بالذكاء الاصطناعي على Mac",
    intro: "Kerlig تطبيق لنظام Mac تكتب وتدردش به مع الذكاء الاصطناعي داخل أي تطبيق عبر اختصار لوحة المفاتيح؛ وبحسب الشركة المطوّرة يمكنك استخدام مفاتيح API الخاصة بك لمزوّدي السحابة أو نماذج من Apple Foundation Models وOllama وLM Studio على جهاز Mac. تغطي هذه المراجعة ما يعمل على جهاز Mac وما يذهب إلى السحابة والإعداد والسعر.",
    metaDescription: "مراجعة Kerlig: اختصار واحد للكتابة والدردشة بالذكاء الاصطناعي في أي تطبيق Mac مع Ollama وLM Studio وApple Foundation Models أو مفاتيحك.",
    twitterDescription: "مراجعة Kerlig: تطبيق كتابة ودردشة لـ Mac باختصار لوحة المفاتيح مع Ollama وLM Studio وApple Foundation Models. الإعداد والبيانات والسعر.",
    audience: "مستخدمو Mac الذين يكتبون في تطبيقات كثيرة ويريدون أن يعرفوا قبل الدفع أي ميزات في Kerlig تستطيع، بحسب الشركة، استخدام نماذج Ollama أو LM Studio أو Apple Foundation Models، وما الذي يظل يذهب إلى مزوّدي السحابة، وكم تكلّف الرخصة لمرة واحدة.",
    readTime: "9 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Kerlig",
    targetKeywords: [
      "مراجعة kerlig",
      "kerlig ollama",
      "kerlig lm studio",
      "kerlig تطبيق كتابة ذكاء اصطناعي mac",
      "سعر kerlig",
      "kerlig الخصوصية"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**يتيح Kerlig 2.13.0 (8 ديسمبر 2026) الكتابة والدردشة بالذكاء الاصطناعي داخل أي تطبيق Mac باختصار لوحة المفاتيح، بمفاتيح API الخاصة بك أو، بحسب الشركة المطوّرة، بنماذج محلية من Apple Foundation Models وOllama وLM Studio.** تقول الشركة إن الرسائل تنتقل مباشرة من جهازك إلى المزوّد الذي تختاره، وتذكر صفحة المساعدة لديها أنه مع Ollama \"Everything stays on your Mac\".",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع Kerlig استخدام نماذج ذكاء اصطناعي تعمل على جهاز Mac الخاص بي؟",
        answer: "بحسب الشركة نعم: تدرج صفحتها الرئيسية Apple Foundation Models وOllama وLM Studio كنماذج محلية وتقول إن الوصول إليها مجاني. أما مزوّدو السحابة مثل OpenAI وAnthropic وGoogle فيتلقون رسائلك عندما تختارهم، بحسب الشركة.",
        bullets: [
          "تقول الشركة إن نماذج Ollama تستطيع استخدام أدوات Kerlig وخوادم MCP لديك عندما يبلّغ Ollama عن دعم الأدوات، وإن النماذج المضافة يدويًا، مثل نماذج LM Studio، تحتاج إلى تفعيل خيار Tools.",
          "تقول الشركة إن Apple Foundation Models يتطلب macOS 26؛ وتصف ملاحظات الإصدار نموذجًا على الجهاز بثلاثة مليارات معامل ونافذة سياق من 4096 رمزًا.",
          "يقول دليل الإملاء لدى الشركة إن Kerlig يستخدم الإملاء الأصلي في macOS، لذا يعتمد مكان معالجة الكلام على إعدادات macOS لديك.",
          "ما يفعله مزوّد السحابة أو خادم MCP بالبيانات التي ترسلها عليك التحقق منه بنفسك؛ وهذا ليس استشارة قانونية."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Kerlig",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Kerlig",
        anchor: "setup"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل Kerlig",
        anchor: "what-is-kerlig"
      },
      {
        label: "ما تحتاج إليه",
        anchor: "requirements"
      },
      {
        label: "أي النماذج تعمل على جهاز Mac",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "إلى أين تذهب بياناتك",
        anchor: "privacy"
      },
      {
        label: "الرخص والأسعار",
        anchor: "pricing"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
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
            text: "Kerlig تطبيق كتابة ودردشة بالذكاء الاصطناعي لنظام Mac، وبحسب الشركة المطوّرة يعمل مع مفاتيح API الخاصة بك لدى مزوّدي السحابة ويدرج Apple Foundation Models وOllama وLM Studio كخيارات للنماذج المحلية."
          },
          {
            type: "plain-terms",
            text: "أنت تختار النموذج: بحسب الشركة تنتقل الرسائل مباشرة من جهازك إلى مزوّد سحابي تختاره أو إلى نموذج من Ollama أو LM Studio أو Apple Foundation Models على جهاز Mac؛ وتقول الشركة إنها لا تجمع بيانات الدردشة على خادمها."
          }
        ],
        items: [
          "هجين: بحسب الشركة تعمل النماذج المحلية على جهاز Mac وتعمل النماذج السحابية لدى المزوّدين، وتختار في كل محادثة.",
          "أحدث إصدار: 2.13.0 بتاريخ 8 ديسمبر 2026 في ملاحظات إصدار الشركة؛ وصار بإمكانك أن تطلب من Kerlig إعداد الإجراءات والاختصارات.",
          "الرخصة: التطبيق مغلق المصدر؛ وتذكر شروط الترخيص لدى الشركة المرخِّص والقانون البولندي.",
          "التكلفة: تذكر الشركة سعرًا لمرة واحدة قدره 49 دولارًا لجهاز Mac واحد دون اشتراك؛ ويحاسبك مزوّدو السحابة على استخدامك لواجهة API بشكل منفصل.",
          "الأجزاء السحابية: بحسب الشركة يتلقى مزوّدو السحابة رسائلك عند استخدامهم، ويستخدم الإملاء الإملاء الأصلي في macOS."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تثبّت PromptQuorum تطبيق Kerlig ولم تختبره ولم تدقّقه. العبارات المتعلقة بالخصوصية والتخزين وما يبقى على جهاز Mac هي من الشركة نفسها. النصوص والملفات ومحتوى الشاشة التي ترسلها إلى مزوّد سحابي أو خادم MCP تصل إلى تلك الخدمة؛ وما تفعله بها عليك التحقق منه بنفسك (وهذا ليس استشارة قانونية)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Kerlig",
        content: [
          "**Kerlig يُنزَّل من موقع الشركة لنظام Mac، مع مثبّتين منفصلين لمعالجات Apple silicon وIntel؛ والتطبيق مغلق المصدر.** وللنماذج المحلية تثبّت أيضًا Ollama أو LM Studio، بحسب صفحات المساعدة لدى الشركة."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع والأسعار",
            "الرابط": "[kerlig.com](https://www.kerlig.com)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[kerlig.com/download](https://www.kerlig.com/download)"
          },
          {
            "العنصر": "ملاحظات الإصدار",
            "الرابط": "[kerlig.com/releases](https://www.kerlig.com/releases)"
          },
          {
            "العنصر": "صفحة مساعدة Ollama",
            "الرابط": "[مساعدة kerlig.com](https://www.kerlig.com/help/integrations/ollama/running-local-models)"
          },
          {
            "العنصر": "صفحة مساعدة Agentic Mode",
            "الرابط": "[مساعدة kerlig.com](https://www.kerlig.com/help/agentic-mode/overview)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[kerlig.com/privacy](https://www.kerlig.com/privacy)"
          },
          {
            "العنصر": "شروط الترخيص (EULA)",
            "الرابط": "[kerlig.com/eula](https://www.kerlig.com/eula)"
          }
        ],
        note: "الإصدار الذي رُوجع: 2.13.0، بتاريخ 8 ديسمبر 2026 في ملاحظات إصدار الشركة، وهو أحدث إدخال وقت الفحص."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Kerlig",
        content: [
          "**نزّل النسخة المناسبة لجهازك واختر اختصارًا واربط نموذجًا.** تتبع الخطوات [صفحة التنزيل](https://www.kerlig.com/download) و[مساعدة Ollama](https://www.kerlig.com/help/integrations/ollama/running-local-models) لدى الشركة."
        ],
        numberedItems: [
          "نزّل مثبّت Apple silicon أو Intel. تذكر صفحة التنزيل تجربة مدتها 7 أيام.",
          "حدّد اختصارًا ثم أضف مفتاح API من مزوّد أو نموذجًا محليًا.",
          "مع Ollama: ثبّته وشغّله ثم فعّل النماذج من الإعدادات ثم Integrations ثم Ollama؛ ويقوم Kerlig بتنزيلها.",
          "تحقق من دعم الأدوات بالأمر `ollama show <model>`: يجب أن يظهر `tools` ضمن Capabilities.",
          "حدّد نصًا في أي تطبيق واضغط الاختصار واختر إجراءً."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "السمة",
          "Kerlig"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            Kerlig: "2.13.0"
          },
          {
            "السمة": "آخر تحديث",
            Kerlig: "إدخال ملاحظات الإصدار بتاريخ 8 ديسمبر 2026"
          },
          {
            "السمة": "الرخصة",
            Kerlig: "مغلق المصدر"
          },
          {
            "السمة": "المنصة",
            Kerlig: "Mac، macOS 12 أو أحدث (الصفحة الرئيسية للشركة)"
          },
          {
            "السمة": "المعالجة",
            Kerlig: "هجين بحسب الشركة (انظر إلى أين تذهب بياناتك)"
          },
          {
            "السمة": "النماذج على Mac",
            Kerlig: "Apple Foundation Models وOllama وLM Studio (الشركة)"
          },
          {
            "السمة": "السعر",
            Kerlig: "49 دولارًا لمرة واحدة لجهاز Mac واحد (صفحة الشركة)"
          },
          {
            "السمة": "الشركة المطوّرة",
            Kerlig: "المرخِّص Jarek Ceborski (بولندا، بحسب EULA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kerlig",
        title: "ماذا يفعل Kerlig",
        content: [
          "**بحسب الشركة المطوّرة، Kerlig تطبيق كتابة بالذكاء الاصطناعي لنظام Mac يعمل في أي تطبيق: تحدّد نصًا وتضغط اختصارًا وتشغّل إجراءً مثل تصحيح الإملاء أو الترجمة أو التلخيص، أو تطرح سؤالًا في الدردشة.** وتدرج صفحات الشركة أيضًا الدردشة مع المستندات وصفحات الويب والصور، والإعدادات المسبقة، ومكتبة مطالبات، وAgentic Mode.",
          "يتيح Agentic Mode للذكاء الاصطناعي استخدام أدوات أثناء إجابته. تقول الشركة إن الأدوات المدمجة للقراءة فقط وتشمل قراءة النافذة التي تعمل عليها، والبحث في الويب، وجلب الروابط، وفحص الحافظة، والبحث في المحادثات السابقة، وإن خوادم MCP التي توصلها تضيف أدوات أخرى، لكل أداة سياسة Allow أو Ask أو Deny تتحكم بها.",
          "إلى جانب النماذج المحلية، تدرج الشركة مزوّدي سحابة تصل إليهم بمفتاح API الخاص بك: OpenAI وAnthropic وGoogle Gemini وGroq وOpenRouter وPerplexity وxAI وMistral وAmazon Bedrock."
        ]
      },
      requirements: {
        id: "requirements",
        title: "ما تحتاج إليه",
        content: [
          "**بحسب الصفحة الرئيسية للشركة، يعمل Kerlig على macOS 12 أو أحدث، على أجهزة Mac بمعالجات Apple silicon وIntel.** وتضيف ملاحظات إصدار الشركة أن Apple Foundation Models يتطلب macOS 26."
        ],
        columns: [
          "العنصر",
          "بحسب الشركة"
        ],
        rows: [
          {
            "العنصر": "Mac",
            "بحسب الشركة": "macOS 12 أو أحدث؛ Apple silicon وIntel"
          },
          {
            "العنصر": "Apple Foundation Models",
            "بحسب الشركة": "يتطلب macOS 26 (ملاحظات الإصدار)"
          },
          {
            "العنصر": "نماذج Ollama",
            "بحسب الشركة": "تطبيق Ollama مثبّت وقيد التشغيل"
          },
          {
            "العنصر": "نماذج LM Studio",
            "بحسب الشركة": "LM Studio مذكور؛ لا صفحة مساعدة"
          },
          {
            "العنصر": "النماذج السحابية",
            "بحسب الشركة": "مفتاح API الخاص بك من مزوّد"
          },
          {
            "العنصر": "العتاد للنماذج",
            "بحسب الشركة": "يعتمد على حجم النموذج؛ انظر إرشادات Ollama"
          }
        ],
        note: "تشير صفحة مساعدة Ollama لدى الشركة إلى إرشادات الذاكرة من Ollama نفسه: 8 GB من RAM على الأقل لنماذج 7B و16 GB لنماذج 13B و32 GB لنماذج 33B."
      },
      localModels: {
        id: "local-models",
        title: "أي النماذج تعمل على جهاز Mac",
        content: [
          "**بحسب الشركة، يدرج Kerlig ثلاثة خيارات محلية هي Apple Foundation Models وOllama وLM Studio، وتقول إن الوصول إليها مجاني؛ أما مزوّدو السحابة فمنفصلون.**"
        ],
        columns: [
          "الخيار",
          "ما تقوله الشركة"
        ],
        rows: [
          {
            "الخيار": "Apple Foundation Models",
            "ما تقوله الشركة": "نموذج على الجهاز، يتطلب macOS 26 (2.5.0)"
          },
          {
            "الخيار": "Ollama",
            "ما تقوله الشركة": "نماذج من تطبيق Ollama؛ الأدوات منذ 2.10.1"
          },
          {
            "الخيار": "LM Studio",
            "ما تقوله الشركة": "مذكور كمحلي؛ الأدوات في النماذج المضافة يدويًا"
          },
          {
            "الخيار": "مزوّدو السحابة",
            "ما تقوله الشركة": "مفتاح API الخاص بك؛ الرسائل تذهب إلى المزوّد"
          }
        ],
        items: [
          "**الإعداد مع Ollama.** تقول الشركة إنك تثبّت Ollama وتشغّله ثم تفعّل النماذج من الإعدادات ثم التكاملات ثم Ollama؛ فيبدأ Kerlig بتنزيلها، ويمكنك إضافة نماذج أخرى بالاسم.",
          "**الأدوات مع النماذج المحلية.** تقول الشركة إن نماذج Ollama تستطيع استخدام أدوات Kerlig وخوادم MCP لديك عندما يبلّغ Ollama عن دعم الأدوات، وإن النماذج الموسومة \"no tools\" تجيب بدونها؛ والنماذج المضافة يدويًا، مثل نماذج LM Studio، تحتاج إلى تفعيل خيار Tools.",
          "**يبقى على جهاز Mac.** تقول صفحة Ollama لدى الشركة إنه مع Ollama \"Everything stays on your Mac\"، ويصف ملفها النصي لأنظمة الذكاء الاصطناعي سؤالًا عن التقويم يجيب عنه نموذج Ollama مع وجود النموذج والخادم والتقويم كلها على جهاز Mac.",
          "**Apple Foundation Models.** تصف ملاحظات إصدار الشركة بتاريخ 21 سبتمبر 2025 نموذجًا على الجهاز بثلاثة مليارات معامل ونافذة سياق من 4096 رمزًا و15 لغة.",
          "**دون اتصال.** لا تقول صفحات مساعدة الشركة شيئًا صريحًا عن استخدام التطبيق كله دون إنترنت؛ وبحسبها يعالج نموذج Ollama على جهاز Mac."
        ],
        note: "أما هل Ollama نفسه ذكاء اصطناعي محلي فمسألة مستقلة تتناولها [مراجعة Ollama](/ar/power-local-llm/ollama-review)."
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**الغالب: تحديد ثم اختصار ثم إجراء.**"
        ],
        items: [
          "صحّح رد Slack بإجراء «Fix spelling and grammar» قبل إرساله.",
          "اسأل عن النافذة الحالية؛ في Agentic Mode يقرؤها الذكاء الاصطناعي بعد موافقتك على الأداة.",
          "اطلب إجراءً جديدًا لملاحظات الاجتماعات، فينشئه الإصدار 2.13.0 بعد سؤالك.",
          "يعرض Show Text Difference الكلمات التي تغيّرت."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**وردت في [صفحات المساعدة](https://www.kerlig.com/help/agentic-mode/overview) لدى الشركة.**"
        ],
        items: [
          "اختيار نموذج لا يدعم الأدوات: يظهر «no tools» ويجيب دونها.",
          "عدم إعادة تشغيل Kerlig بعد تحديث Ollama فلا يعيد فحص النماذج.",
          "ترك خيار Tools مغلقًا لنموذج أُضيف يدويًا، مثلًا من LM Studio.",
          "ربط أدوات MCP كثيرة لا تستخدمها: أوصافها تزيد الرموز في كل طلب.",
          "اختيار نموذج Ollama أكبر من الذاكرة؛ وتنقل الشركة إرشاد Ollama: 8 و16 و32 غيغابايت لنماذج 7B و13B و33B."
        ]
      },
      privacy: {
        id: "privacy",
        title: "إلى أين تذهب بياناتك",
        content: [
          "**بحسب سياسة الخصوصية لدى الشركة، تُخزَّن مفاتيح API وسجل الدردشة ورسائل الدردشة على جهازك فقط، وتنتقل الرسائل مباشرة من جهازك إلى المزوّد الذي تختاره بمفتاحك الخاص، ولا يجمع Kerlig بيانات الدردشة ولا يخزّنها على خادمه الخلفي.**"
        ],
        items: [
          "مع مزوّد سحابي يتلقى المزوّد رسائلك بحسب الشركة؛ ومع Ollama يبقى كل شيء على جهاز Mac بحسب الشركة.",
          "تقول الشركة إن أدوات Agentic Mode قد تضيف إلى الطلبات نص النوافذ أو محتوى الحافظة أو صفحات ويب مجلوبة أو مقتطفات من الدردشة، وإن كل أداة تحتاج موافقتك قبل أول استخدام.",
          "تقول الشركة إن خوادم MCP التي توصلها تتلقى معاملات استدعاءات الأدوات من النموذج وتتبع سياساتها الخاصة؛ وتُخزَّن بيانات اعتماد MCP مشفّرة على جهازك.",
          "تقول الشركة إن عمليات الشراء تحفظ بريدك الإلكتروني ومفتاح الترخيص في قاعدة بياناتها، وإن التطبيق يرسل مفتاح الترخيص إلى خادم تراخيص للتحقق منه.",
          "تقول الشركة إن التطبيق يرسل أحداث تفاعل مجهولة مع معرّف جهاز إلى قاعدة بياناتها الخاصة على خوادم في أمستردام، وتقارير الأعطال إلى Sentry مع معرّف الجهاز ونوعه وإصدار النظام.",
          "بالنسبة إلى النسخ المشتراة عبر Setapp، تقول الشركة إن طلبات الذكاء الاصطناعي المنفَّذة باشتراك Setapp تمر عبر خادمها وAI Gateway لدى Setapp وإنها لا تخزّن محتواها."
        ],
        callouts: [
          {
            type: "note",
            text: "مسؤوليتك: إذا أمليت أو كتبت أو لصقت نصوصًا عن أشخاص آخرين، أو سجّلت اجتماعات أو فرّغتها نصيًّا، فتحقق من قواعد الموافقة وحماية البيانات المنطبقة عليك ومن طريقة تعامل كل مزوّد مع البيانات. كل ما تكتبه أو تقوله أو تحدده في Kerlig قد يصل إلى النموذج الذي اخترته. وهذا ليس استشارة قانونية."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "الرخص والأسعار",
        content: [
          "**بحسب الصفحة الرئيسية للشركة، Kerlig عملية شراء لمرة واحدة دون اشتراك: 49 دولارًا لجهاز Mac واحد، و79 دولارًا لجهازين، و297 دولارًا لعشرة أجهزة.** قُرئت الأسعار في 24 ديسمبر 2026 وهي بالدولار الأمريكي؛ وتقول الشركة إن ضريبة القيمة المضافة قد تُطبَّق."
        ],
        columns: [
          "الرخصة",
          "السعر (USD)",
          "تشمل"
        ],
        rows: [
          {
            "الرخصة": "Basic",
            "السعر (USD)": "49 دولارًا لمرة واحدة",
            "تشمل": "Mac واحد؛ دعم بالبريد خلال 48 ساعة"
          },
          {
            "الرخصة": "Pro",
            "السعر (USD)": "79 دولارًا لمرة واحدة",
            "تشمل": "جهازا Mac؛ دعم بالبريد خلال 24 ساعة"
          },
          {
            "الرخصة": "Team",
            "السعر (USD)": "297 دولارًا لمرة واحدة",
            "تشمل": "10 أجهزة Mac؛ دعم ذو أولوية"
          },
          {
            "الرخصة": "استخدام الذكاء الاصطناعي السحابي",
            "السعر (USD)": "يحاسب عليه المزوّد",
            "تشمل": "مفتاح API الخاص بك"
          }
        ],
        note: "تقول الشركة إن جميع الرخص تشمل تحديثات التطبيق مدى الحياة وتقدّم ضمان استرداد لمدة 14 يومًا؛ وتذكر صفحة التنزيل لديها أيضًا فترة تجريبية من 7 أيام، بينما لا تذكر الصفحة الرئيسية فترة تجريبية. وتقول الشركة إنك تدفع لمزوّدي الذكاء الاصطناعي بشكل منفصل مقابل الرموز التي تستخدمها. تأكد من الأسعار والشروط الحالية في صفحة الشركة قبل الشراء."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو Mac الذين يكتبون في تطبيقات كثيرة** ويريدون أداة باختصار للتدقيق وإعادة الصياغة والدردشة، بحسب وصف الشركة.",
          "**من يجمعون بين النماذج السحابية ونماذج Ollama أو LM Studio** ويريدون محدّد نماذج واحدًا، مع تدفق بيانات يعتمد على النموذج المختار.",
          "**من يفضّلون رخصة لمرة واحدة على الاشتراك**، بحسب أسعار الشركة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kerlig مقابل البدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "Kerlig",
            "المنصات": "Mac",
            "السعر / الترخيص": "49 دولارًا لمرة واحدة بحسب الشركة / مغلق",
            "الفرق الرئيسي": "كتابة ودردشة باختصار؛ Ollama وLM Studio ونماذج Apple"
          },
          {
            "التطبيق": "[Raycast](/ar/power-local-llm/raycast-review)",
            "المنصات": "Mac وWindows وiPhone",
            "السعر / الترخيص": "انظر مراجعته",
            "الفرق الرئيسي": "مشغّل تطبيقات؛ نماذج Ollama في Pro"
          },
          {
            "التطبيق": "[Everywhere](/ar/power-local-llm/everywhere-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "انظر مراجعته",
            "الفرق الرئيسي": "مساعد مفتوح المصدر يقرأ نافذتك النشطة عند الطلب"
          },
          {
            "التطبيق": "[BoltAI](/ar/power-local-llm/boltai-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "انظر مراجعته",
            "الفرق الرئيسي": "عميل ذكاء اصطناعي أصلي لـ Mac يدعم Ollama"
          }
        ],
        note: "هذه تطبيقات متقاربة وليست بدائل مطابقة. تأكد من السعر والترخيص والمنصات لكل تطبيق في صفحته الخاصة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يشغّل Kerlig نماذج ذكاء اصطناعي على جهاز Mac الخاص بي؟",
            a: "بحسب الشركة يستطيع ذلك: فهي تدرج Apple Foundation Models وOllama وLM Studio كنماذج محلية وتقول إن الوصول إليها مجاني. أما مزوّدو السحابة الذين تصل إليهم بمفتاح API الخاص بك فيعملون في مكان آخر."
          },
          {
            q: "هل تغادر رسائلي جهاز Mac؟",
            a: "تقول الشركة إن الرسائل تنتقل مباشرة من جهازك إلى المزوّد الذي تختاره، وإنه مع Ollama يبقى كل شيء على جهاز Mac. وتقول أيضًا إنها لا تجمع بيانات الدردشة ولا تخزّنها على خادمها الخلفي، لكنها ترسل أحداث استخدام مجهولة وتقارير أعطال وعمليات تحقق من الترخيص."
          },
          {
            q: "هل يحتاج Kerlig إلى اشتراك؟",
            a: "بحسب الشركة لا: فهي تبيع رخصًا لمرة واحدة بسعر 49 و79 و297 دولارًا وتقول إنه لا يوجد اشتراك. تدفع لمزوّدي الذكاء الاصطناعي السحابي بشكل منفصل مقابل الرموز التي تستخدمها؛ وبحسب الشركة الوصول إلى النماذج المحلية مجاني."
          },
          {
            q: "هل تستطيع النماذج المحلية استخدام أدوات Kerlig وخوادم MCP؟",
            a: "تقول الشركة نعم لنماذج Ollama التي تبلّغ عن دعم الأدوات، وللنماذج المضافة يدويًا، مثل نماذج LM Studio، بعد تفعيل خيار Tools؛ أما النماذج الموسومة \"no tools\" فتجيب بدونها."
          },
          {
            q: "هل يعمل Kerlig دون اتصال بالإنترنت؟",
            a: "لا تقول صفحات مساعدة الشركة إن التطبيق كله يعمل دون إنترنت. وهي تقول إن نموذجًا من Ollama على جهاز Mac يُبقي معالجته على الجهاز."
          },
          {
            q: "هل يُعالَج الإملاء على جهاز Mac؟",
            a: "يقول دليل الإملاء لدى الشركة إن Kerlig يستخدم الإملاء الأصلي في macOS، لذا يعتمد مكان معالجة الكلام على إعدادات الإملاء في macOS لديك، وهو ما لا يتناوله الدليل."
          },
          {
            q: "هل Kerlig ذكاء اصطناعي محلي؟",
            a: "Kerlig ليس نموذج ذكاء اصطناعي. بحسب الشركة يستطيع استخدام نماذج من Apple Foundation Models وOllama وLM Studio على جهاز Mac، وكذلك مزوّدي السحابة بمفتاحك الخاص. لذلك فهو تطبيق هجين."
          },
          {
            q: "هل Kerlig مفتوح المصدر؟",
            a: "لا، التطبيق مغلق المصدر ومرخّص بموجب اتفاقية ترخيص المستخدم النهائي لدى الشركة، التي تذكر Jarek Ceborski مرخِّصًا والقانون البولندي."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Kerlig مستخدمي Mac الذين يريدون أداة باختصار للكتابة والدردشة تستطيع، بحسب الشركة، استخدام مفاتيح API الخاصة بهم أو نماذج من Apple Foundation Models وOllama وLM Studio، بسعر لمرة واحدة.",
          "ما ينبغي موازنته: التطبيق مغلق المصدر ولنظام Mac فقط، وكل ما ليس نموذجًا محليًا يذهب إلى مزوّد سحابي، ولا تقول صفحات الشركة شيئًا صريحًا عن الاستخدام دون اتصال، ويعتمد الإملاء على إملاء macOS."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الصفحة الرئيسية لـ Kerlig](https://www.kerlig.com) — الميزات والمزوّدون والنماذج المحلية والأسعار والمتطلبات.",
          "[ملاحظات الإصدار](https://www.kerlig.com/releases) — الإصدار 2.13.0 بتاريخ 8 ديسمبر 2026؛ إدخالات Ollama وLM Studio وApple Foundation Models.",
          "[صفحة التنزيل](https://www.kerlig.com/download) — مثبّتات Apple silicon وIntel وصياغة الفترة التجريبية.",
          "[مساعدة Ollama](https://www.kerlig.com/help/integrations/ollama/running-local-models) — الإعداد وما يبقى على جهاز Mac.",
          "[مساعدة Agentic Mode](https://www.kerlig.com/help/agentic-mode/overview) و[دليل الإملاء](https://www.kerlig.com/help/guides/dictation) — الأدوات وMCP والموافقات والإملاء.",
          "[سياسة الخصوصية](https://www.kerlig.com/privacy) — التخزين والقياس عن بُعد والتحقق من الترخيص وSetapp.",
          "[شروط الترخيص (EULA)](https://www.kerlig.com/eula) — المرخِّص والقانون المطبَّق."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة التشغيل التي يستخدمها Kerlig للنماذج المحلية.",
          "[مراجعة Raycast](/ar/power-local-llm/raycast-review) — مشغّل تطبيقات لـ Mac يدعم Ollama في خطة Pro.",
          "[مراجعة Everywhere](/ar/power-local-llm/everywhere-review) — مساعد سطح مكتب مفتوح المصدر يدعم Ollama.",
          "[مراجعة BoltAI](/ar/power-local-llm/boltai-review) — عميل ذكاء اصطناعي أصلي لـ Mac.",
          "[وكلاء الذكاء الاصطناعي المحلي مع MCP](/ar/power-local-llm/local-ai-agents-with-mcp)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    originalSource: "https://www.kerlig.com"
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/kerlig-review-hero-zh.webp",
    title: "Kerlig 评测：在任意 Mac 应用中用 AI 写作，支持本地模型",
    seoTitle: "Kerlig 评测：Mac AI 写作应用",
    intro: "Kerlig 是一款 Mac 应用，可通过快捷键在任意应用中用 AI 写作和聊天；据开发者介绍，云端模型使用你自己的 API 密钥，本地可使用 Apple Foundation Models、Ollama 和 LM Studio 的模型。本评测介绍哪些在 Mac 上运行、哪些发往云端，以及设置和价格。",
    metaDescription: "Kerlig 评测：按下快捷键即可在任意 Mac 应用中用 AI 写作和聊天，支持 Ollama、LM Studio、Apple Foundation Models 或自己的 API 密钥。",
    twitterDescription: "Kerlig 评测：快捷键式 Mac 写作与聊天应用，支持 Ollama、LM Studio 和 Apple Foundation Models。含设置、数据流向和价格。",
    audience: "在多个应用中写作的 Mac 用户，购买前想知道：据开发者介绍，Kerlig 的哪些功能可使用 Ollama、LM Studio 或 Apple Foundation Models 的模型，哪些内容仍会发往云端服务商，以及一次性授权的费用。",
    readTime: "阅读约9分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Kerlig 评测",
    targetKeywords: [
      "kerlig 评测",
      "kerlig ollama",
      "kerlig lm studio",
      "kerlig mac ai 写作应用",
      "kerlig 价格",
      "kerlig 隐私"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Kerlig 2.13.0（2026年12月8日）可通过快捷键在任意 Mac 应用中用 AI 写作和聊天，使用你自己的 API 密钥，或据开发者介绍使用 Apple Foundation Models、Ollama 和 LM Studio 的本地模型。**开发者称，消息从你的设备直接发往你选择的服务商，其帮助页面写道，使用 Ollama 时“Everything stays on your Mac”。",
    quickAnswerTop: {
      zh: {
        question: "Kerlig 能使用在我自己 Mac 上运行的 AI 模型吗？",
        answer: "据开发者介绍，可以：其首页把 Apple Foundation Models、Ollama 和 LM Studio 列为本地模型，并称使用它们免费。据开发者介绍，选择 OpenAI、Anthropic、Google 等云端服务商时，这些服务商会收到你的消息。",
        bullets: [
          "开发者称，当 Ollama 报告支持工具调用时，Ollama 模型可使用 Kerlig 的工具和你的 MCP 服务器；手动添加的模型（例如来自 LM Studio）需要打开 Tools 选项。",
          "开发者称，Apple Foundation Models 需要 macOS 26；其发行说明描述了一个在设备上运行的 30 亿参数模型，上下文窗口为 4096 个 token。",
          "开发者的听写指南称，Kerlig 使用 macOS 原生听写，因此语音在哪里处理取决于你的 macOS 设置。",
          "云端服务商或 MCP 服务器如何处理你发送的数据，需要你自己核实；这不构成法律建议。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Kerlig",
        anchor: "get-it"
      },
      {
        label: "如何安装并设置 Kerlig",
        anchor: "setup"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "Kerlig 能做什么",
        anchor: "what-is-kerlig"
      },
      {
        label: "你需要什么",
        anchor: "requirements"
      },
      {
        label: "哪些模型在你的 Mac 上运行",
        anchor: "local-models"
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
        label: "你的数据去向",
        anchor: "privacy"
      },
      {
        label: "授权与价格",
        anchor: "pricing"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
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
            text: "Kerlig 是一款 Mac 写作与聊天应用，据开发者介绍，它可配合你自己的云端服务商 API 密钥使用，并把 Apple Foundation Models、Ollama 和 LM Studio 列为本地模型选项。"
          },
          {
            type: "plain-terms",
            text: "模型由你选择：据开发者介绍，消息从你的设备直接发往你选择的云端服务商，或发往你 Mac 上 Ollama、LM Studio、Apple Foundation Models 的模型；开发者称不会在自己的服务器上收集聊天数据。"
          }
        ],
        items: [
          "混合：据开发者介绍，本地模型在你的 Mac 上运行，云端模型在服务商处运行，每次聊天可自行选择。",
          "最新版本：2.13.0，开发者发行说明日期为 2026年12月8日；现在可以让 Kerlig 帮你设置操作和快捷键。",
          "授权：应用闭源；开发者的授权条款写明了许可方和波兰法律。",
          "费用：开发者列出的一次性价格为一台 Mac $49，没有订阅；云端服务商另行按你自己的 API 用量计费。",
          "云端部分：据开发者介绍，使用云端服务商时它们会收到你的消息，听写使用 macOS 原生听写。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 没有安装、测试或审计 Kerlig。关于隐私、存储以及哪些内容留在你的 Mac 上的说法均出自开发者。你发送给云端服务商或 MCP 服务器的文本、文件和屏幕内容会到达该服务；它如何处理需要你自己核实（不构成法律建议）。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Kerlig",
        content: [
          "**Kerlig 从开发者网站下载，适用于 Mac，Apple 芯片和 Intel 有各自的安装包；应用闭源。** 据开发者的帮助页面，使用本地模型还需要另外安装 Ollama 或 LM Studio。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "网站和价格",
            "链接": "[kerlig.com](https://www.kerlig.com)"
          },
          {
            "项目": "下载",
            "链接": "[kerlig.com/download](https://www.kerlig.com/download)"
          },
          {
            "项目": "发行说明",
            "链接": "[kerlig.com/releases](https://www.kerlig.com/releases)"
          },
          {
            "项目": "Ollama 帮助页",
            "链接": "[kerlig.com 帮助](https://www.kerlig.com/help/integrations/ollama/running-local-models)"
          },
          {
            "项目": "Agentic Mode 帮助页",
            "链接": "[kerlig.com 帮助](https://www.kerlig.com/help/agentic-mode/overview)"
          },
          {
            "项目": "隐私政策",
            "链接": "[kerlig.com/privacy](https://www.kerlig.com/privacy)"
          },
          {
            "项目": "授权条款（EULA）",
            "链接": "[kerlig.com/eula](https://www.kerlig.com/eula)"
          }
        ],
        note: "评测版本：2.13.0，开发者发行说明中标注日期为 2026 年 12 月 8 日，是检查时的最新条目。"
      },
      setup: {
        id: "setup",
        title: "如何安装并设置 Kerlig",
        content: [
          "**下载适用于你 Mac 的版本，设定快捷键并接入模型。** 步骤依据开发者的[下载页](https://www.kerlig.com/download)和 [Ollama 帮助页](https://www.kerlig.com/help/integrations/ollama/running-local-models)。"
        ],
        numberedItems: [
          "下载 Apple silicon 或 Intel 安装包。下载页称包含 7 天试用。",
          "设定快捷键，再添加服务商的 API 密钥或本地模型。",
          "使用 Ollama：安装并启动，然后在设置的 Integrations、Ollama 中启用模型，Kerlig 会下载。",
          "用 `ollama show <model>` 检查，Capabilities 中应有 `tools`。",
          "在任意应用中选中文字，按下快捷键并选择操作。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "Kerlig"
        ],
        rows: [
          {
            "属性": "版本",
            Kerlig: "2.13.0"
          },
          {
            "属性": "最后更新",
            Kerlig: "2026 年 12 月 8 日的发行说明条目"
          },
          {
            "属性": "授权",
            Kerlig: "闭源"
          },
          {
            "属性": "平台",
            Kerlig: "Mac，macOS 12 或更高（开发者首页）"
          },
          {
            "属性": "处理方式",
            Kerlig: "混合，据开发者介绍（见“你的数据去向”）"
          },
          {
            "属性": "Mac 上的模型",
            Kerlig: "Apple Foundation Models、Ollama、LM Studio（开发者）"
          },
          {
            "属性": "价格",
            Kerlig: "一台 Mac 一次性 $49（开发者页面）"
          },
          {
            "属性": "开发者",
            Kerlig: "许可方 Jarek Ceborski（波兰，据 EULA）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kerlig",
        title: "Kerlig 能做什么",
        content: [
          "**据开发者介绍，Kerlig 是一款可在任意应用中使用的 Mac AI 写作应用：选中文字，按下快捷键，运行纠正拼写、翻译或总结等操作，或在聊天中提问。** 开发者的页面还列出与文档、网页和图片聊天、预设、提示词库以及 Agentic Mode。",
          "Agentic Mode 让 AI 在回答时使用工具。开发者称，内置工具是只读的，包括读取你正在使用的窗口、搜索网页、获取链接、查看剪贴板和搜索过往聊天；你连接的 MCP 服务器会增加更多工具，每个工具都有由你控制的 Allow、Ask 或 Deny 策略。",
          "除本地模型外，开发者还列出可用你自己的 API 密钥访问的云端服务商：OpenAI、Anthropic、Google Gemini、Groq、OpenRouter、Perplexity、xAI、Mistral 和 Amazon Bedrock。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "你需要什么",
        content: [
          "**据开发者首页，Kerlig 可在 macOS 12 或更高版本上运行，支持 Apple 芯片和 Intel 的 Mac。** 开发者的发行说明补充称，Apple Foundation Models 需要 macOS 26。"
        ],
        columns: [
          "项目",
          "据开发者介绍"
        ],
        rows: [
          {
            "项目": "Mac",
            "据开发者介绍": "macOS 12 或更高；Apple 芯片和 Intel"
          },
          {
            "项目": "Apple Foundation Models",
            "据开发者介绍": "需要 macOS 26（发行说明）"
          },
          {
            "项目": "Ollama 模型",
            "据开发者介绍": "已安装并运行 Ollama 应用"
          },
          {
            "项目": "LM Studio 模型",
            "据开发者介绍": "已列出 LM Studio；未找到帮助页"
          },
          {
            "项目": "云端模型",
            "据开发者介绍": "服务商提供的你自己的 API 密钥"
          },
          {
            "项目": "模型所需硬件",
            "据开发者介绍": "取决于模型大小；参见 Ollama 的说明"
          }
        ],
        note: "开发者的 Ollama 帮助页引用了 Ollama 自己的内存建议：7B 模型至少 8 GB 内存，13B 模型 16 GB，33B 模型 32 GB。"
      },
      localModels: {
        id: "local-models",
        title: "哪些模型在你的 Mac 上运行",
        content: [
          "**据开发者介绍，Kerlig 列出三个本地选项：Apple Foundation Models、Ollama 和 LM Studio，并称使用它们免费；云端服务商另算。**"
        ],
        columns: [
          "选项",
          "开发者的说法"
        ],
        rows: [
          {
            "选项": "Apple Foundation Models",
            "开发者的说法": "设备端模型，需要 macOS 26（2.5.0）"
          },
          {
            "选项": "Ollama",
            "开发者的说法": "Ollama 应用中的模型；2.10.1 起支持工具"
          },
          {
            "选项": "LM Studio",
            "开发者的说法": "列为本地；手动添加的模型可用工具"
          },
          {
            "选项": "云端服务商",
            "开发者的说法": "你的 API 密钥；消息发往服务商"
          }
        ],
        items: [
          "**Ollama 设置。** 开发者称，你先安装并启动 Ollama，再在“设置、集成、Ollama”中打开模型；Kerlig 会开始下载，也可按名称添加其他模型。",
          "**本地模型使用工具。** 开发者称，当 Ollama 报告支持工具时，Ollama 模型可使用 Kerlig 的工具和你的 MCP 服务器，标有“no tools”的模型不使用工具作答；手动添加的模型（例如来自 LM Studio）需要打开 Tools 选项。",
          "**留在 Mac 上。** 开发者的 Ollama 页面称，使用 Ollama 时“Everything stays on your Mac”；其面向 AI 系统的文本文件描述了一个由 Ollama 模型回答日历问题的例子，模型、服务器和日历都在 Mac 上。",
          "**Apple Foundation Models。** 开发者 2025 年 9 月 21 日的发行说明描述了一个在设备上运行的 30 亿参数模型，上下文窗口为 4096 个 token，支持 15 种语言。",
          "**离线。** 开发者的帮助页没有明确说明整个应用可在无网络时使用；据开发者称，Ollama 模型在 Mac 上处理。"
        ],
        note: "Ollama 本身是否属于本地 AI 是另一个问题，见 [Ollama 评测](/zh/power-local-llm/ollama-review)。"
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**常见流程是：选中、快捷键、操作。**"
        ],
        items: [
          "发送前用 “Fix spelling and grammar” 校对 Slack 回复。",
          "就当前窗口提问；在 Agentic Mode 中，批准工具后 AI 可读取它。",
          "输入需求，例如会议记录的新操作，2.13.0 版本会确认后创建。",
          "用 Show Text Difference 查看改动的词。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**以下内容来自开发者的[帮助页](https://www.kerlig.com/help/agentic-mode/overview)。**"
        ],
        items: [
          "选择不支持工具的模型：名称旁显示 “no tools”，回答时不使用工具。",
          "更新 Ollama 后不重启 Kerlig，模型能力不会重新检查。",
          "手动添加的模型（如来自 LM Studio）未打开 Tools。",
          "接入很多不用的 MCP 工具：其说明会让每次请求多耗 token。",
          "选用超出内存的 Ollama 模型；开发者引用了 Ollama 的建议：7B、13B、33B 分别需 8、16、32 GB。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "你的数据去向",
        content: [
          "**据开发者的隐私政策，你的 API 密钥、聊天记录和聊天消息只存储在你的设备上，消息使用你自己的密钥从设备直接发往你选择的服务商，Kerlig 不在其后端服务器上收集或存储聊天数据。**"
        ],
        items: [
          "据开发者介绍，使用云端服务商时该服务商会收到你的消息；使用 Ollama 时，据开发者介绍一切都留在你的 Mac 上。",
          "开发者称，Agentic Mode 的工具可能把窗口文字、剪贴板内容、获取的网页或聊天片段加入请求，每个工具在首次使用前都需要你批准。",
          "开发者称，你连接的 MCP 服务器会收到模型工具调用的参数，并遵循各自的政策；MCP 凭据加密存储在你的设备上。",
          "开发者称，购买时你的邮箱地址和授权密钥会存入其数据库，应用会把授权密钥发送到授权服务器进行验证。",
          "开发者称，应用会把带设备标识符的匿名交互事件发送到其位于阿姆斯特丹服务器上的自有数据库，并把带设备标识符、设备类型和系统版本的崩溃报告发送给 Sentry。",
          "对于通过 Setapp 获得的副本，开发者称，使用 Setapp 订阅发出的 AI 请求会经过其服务器和 Setapp 的 AI Gateway，且不存储其内容。"
        ],
        callouts: [
          {
            type: "note",
            text: "你的责任：如果你听写、撰写或粘贴涉及他人的文字，或录制、转写会议，请核实适用于你的同意与数据保护规则，以及各服务商如何处理数据。你在 Kerlig 中输入、说出或选中的内容都可能到达你选择的模型。这不构成法律建议。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "授权与价格",
        content: [
          "**据开发者首页，Kerlig 是一次性购买、没有订阅：一台 Mac $49，两台 Mac $79，十台 Mac $297。** 价格于 2026 年 12 月 24 日读取，以美元显示；开发者称可能需要加收增值税。"
        ],
        columns: [
          "授权",
          "价格（USD）",
          "包含"
        ],
        rows: [
          {
            "授权": "Basic",
            "价格（USD）": "$49 一次性",
            "包含": "1 台 Mac；48 小时邮件支持"
          },
          {
            "授权": "Pro",
            "价格（USD）": "$79 一次性",
            "包含": "2 台 Mac；24 小时邮件支持"
          },
          {
            "授权": "Team",
            "价格（USD）": "$297 一次性",
            "包含": "10 台 Mac；优先支持"
          },
          {
            "授权": "云端 AI 用量",
            "价格（USD）": "由服务商计费",
            "包含": "你自己的 API 密钥"
          }
        ],
        note: "开发者称，所有授权都包含终身应用更新，并提供 14 天退款保证；其下载页还写明包含 7 天试用，而首页没有提到试用。开发者称，你使用的 token 需另向 AI 服务商付费。购买前请在开发者页面确认当前价格和条款。"
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**在多个应用中写作的 Mac 用户**，想要按开发者描述的那样用一个快捷键工具完成校对、改写和聊天。",
          "**混用云端模型与 Ollama 或 LM Studio 模型的人**，希望只有一个模型选择器，数据流向取决于所选模型。",
          "**更喜欢一次性授权而非订阅的人**，依据开发者的定价。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kerlig 与替代方案对比",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "Kerlig",
            "平台": "Mac",
            "价格 / 许可": "$49 一次性（开发者）/ 闭源",
            "主要区别": "快捷键写作与聊天；Ollama、LM Studio、Apple 模型"
          },
          {
            "应用": "[Raycast](/zh/power-local-llm/raycast-review)",
            "平台": "Mac、Windows、iPhone",
            "价格 / 许可": "见其评测",
            "主要区别": "启动器；Pro 可用 Ollama 模型"
          },
          {
            "应用": "[Everywhere](/zh/power-local-llm/everywhere-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可": "见其评测",
            "主要区别": "开源助手，按需读取你的活动窗口"
          },
          {
            "应用": "[BoltAI](/zh/power-local-llm/boltai-review)",
            "平台": "macOS",
            "价格 / 许可": "见其评测",
            "主要区别": "支持 Ollama 的原生 Mac AI 客户端"
          }
        ],
        note: "这些是相近的应用，而非可直接替换的产品。请在各应用自己的页面确认当前价格、许可和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Kerlig 会在我的 Mac 上运行 AI 模型吗？",
            a: "据开发者介绍，可以：它把 Apple Foundation Models、Ollama 和 LM Studio 列为本地模型，并称使用它们免费。你用自己的 API 密钥访问的云端服务商则在别处运行。"
          },
          {
            q: "我的消息会离开我的 Mac 吗？",
            a: "开发者称，消息从你的设备直接发往你选择的服务商，使用 Ollama 时一切都留在你的 Mac 上。它还称不会在后端服务器上收集或存储聊天数据，但会发送匿名使用事件、崩溃报告和授权检查。"
          },
          {
            q: "Kerlig 需要订阅吗？",
            a: "据开发者介绍，不需要：它出售 $49、$79 和 $297 的一次性授权，并称没有订阅。你使用的 token 需另向云端 AI 服务商付费；据开发者介绍，使用本地模型免费。"
          },
          {
            q: "本地模型能使用 Kerlig 的工具和 MCP 服务器吗？",
            a: "开发者称，报告支持工具的 Ollama 模型可以，手动添加的模型（如来自 LM Studio）在打开 Tools 选项后也可以；标有“no tools”的模型不使用工具作答。"
          },
          {
            q: "Kerlig 可以离线使用吗？",
            a: "开发者的帮助页没有说明整个应用可在无网络时工作。帮助页称，使用你 Mac 上 Ollama 的模型时，处理保留在 Mac 上。"
          },
          {
            q: "听写是在我的 Mac 上处理的吗？",
            a: "开发者的听写指南称，Kerlig 使用 macOS 原生听写，因此语音在哪里处理取决于你的 macOS 听写设置，指南没有涉及这一点。"
          },
          {
            q: "Kerlig 是本地 AI 吗？",
            a: "Kerlig 不是 AI 模型。据开发者介绍，它可以使用你 Mac 上 Apple Foundation Models、Ollama 和 LM Studio 的模型，也可以用你自己的密钥访问云端服务商。因此它属于混合型应用。"
          },
          {
            q: "Kerlig 是开源的吗？",
            a: "不是，应用闭源，按开发者的最终用户许可协议授权，协议写明许可方为 Jarek Ceborski，适用波兰法律。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Kerlig 适合想用一个快捷键工具写作和聊天的 Mac 用户：据开发者介绍，它可使用他们自己的 API 密钥，或 Apple Foundation Models、Ollama 和 LM Studio 的模型，且为一次性价格。",
          "需要权衡的是：应用闭源且仅限 Mac，凡不是本地模型的内容都会发往云端服务商，开发者的页面没有明确说明离线使用，听写依赖 macOS 听写。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Kerlig 首页](https://www.kerlig.com) — 功能、服务商、本地模型、价格、系统要求。",
          "[发行说明](https://www.kerlig.com/releases) — 2026 年 12 月 8 日的版本 2.13.0；Ollama、LM Studio 和 Apple Foundation Models 条目。",
          "[下载页](https://www.kerlig.com/download) — Apple 芯片和 Intel 安装包、试用表述。",
          "[Ollama 帮助页](https://www.kerlig.com/help/integrations/ollama/running-local-models) — 设置以及哪些内容留在你的 Mac 上。",
          "[Agentic Mode 帮助页](https://www.kerlig.com/help/agentic-mode/overview)和[听写指南](https://www.kerlig.com/help/guides/dictation) — 工具、MCP、批准、听写。",
          "[隐私政策](https://www.kerlig.com/privacy) — 存储、遥测、授权检查、Setapp。",
          "[授权条款（EULA）](https://www.kerlig.com/eula) — 许可方、适用法律。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Kerlig 用于本地模型的运行环境。",
          "[Raycast 评测](/zh/power-local-llm/raycast-review) — Pro 方案支持 Ollama 的 Mac 启动器。",
          "[Everywhere 评测](/zh/power-local-llm/everywhere-review) — 支持 Ollama 的开源桌面助手。",
          "[BoltAI 评测](/zh/power-local-llm/boltai-review) — 原生 Mac AI 客户端。",
          "[配合 MCP 的本地 AI 智能体](/zh/power-local-llm/local-ai-agents-with-mcp)",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    },
    originalSource: "https://www.kerlig.com"
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/kerlig-review-hero-ko.webp",
    title: "Kerlig 리뷰: 어떤 Mac 앱에서든 AI로 글쓰기, 로컬 모델 지원",
    seoTitle: "Kerlig 리뷰: Mac AI 글쓰기 앱",
    intro: "Kerlig는 단축키로 어떤 앱에서든 AI와 글을 쓰고 대화할 수 있는 Mac 앱입니다. 개발사에 따르면 클라우드 서비스에는 본인의 API 키를 쓰고, Mac에서는 Apple Foundation Models, Ollama, LM Studio의 모델을 사용할 수 있습니다. 이 리뷰는 Mac에서 실행되는 것, 클라우드로 가는 것, 설정과 가격을 정리합니다.",
    metaDescription: "Kerlig 리뷰: 단축키로 어떤 Mac 앱에서든 AI와 글을 쓰고 대화합니다. Ollama, LM Studio, Apple Foundation Models, 본인 API 키를 지원합니다.",
    twitterDescription: "Kerlig 리뷰: 단축키 방식의 Mac 글쓰기·채팅 앱. Ollama, LM Studio, Apple Foundation Models 지원. 설정, 데이터 흐름, 가격.",
    audience: "여러 앱에서 글을 쓰는 Mac 사용자 가운데, 결제 전에 개발사 설명으로 어떤 Kerlig 기능이 Ollama, LM Studio, Apple Foundation Models의 모델을 쓸 수 있는지, 무엇이 여전히 클라우드 서비스로 가는지, 1회 라이선스가 얼마인지 알고 싶은 분.",
    readTime: "9분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Kerlig 리뷰",
    targetKeywords: [
      "kerlig 리뷰",
      "kerlig ollama",
      "kerlig lm studio",
      "kerlig mac ai 글쓰기 앱",
      "kerlig 가격",
      "kerlig 개인정보"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Kerlig 2.13.0(2026년 12월 8일)은 단축키로 어떤 Mac 앱에서든 AI와 글을 쓰고 대화하게 해 주며, 본인의 API 키 또는 개발사에 따르면 Apple Foundation Models, Ollama, LM Studio의 로컬 모델을 씁니다.** 개발사는 메시지가 기기에서 선택한 서비스로 직접 전송된다고 밝히며, 도움말 페이지에는 Ollama 사용 시 \"Everything stays on your Mac\"이라고 되어 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "Kerlig는 제 Mac에서 실행되는 AI 모델을 사용할 수 있습니까?",
        answer: "개발사에 따르면 가능합니다. 홈페이지는 Apple Foundation Models, Ollama, LM Studio를 로컬 모델로 제시하고 이용이 무료라고 밝힙니다. OpenAI, Anthropic, Google 같은 클라우드 서비스를 고르면 개발사에 따라 해당 서비스가 메시지를 받습니다.",
        bullets: [
          "개발사에 따르면 Ollama가 도구 지원을 알려 주는 모델은 Kerlig의 도구와 MCP 서버를 쓸 수 있고, LM Studio 등에서 수동으로 추가한 모델은 Tools 옵션을 켜야 합니다.",
          "개발사에 따르면 Apple Foundation Models에는 macOS 26이 필요하며, 릴리스 노트는 기기에서 실행되는 30억 파라미터, 컨텍스트 4,096토큰 모델로 설명합니다.",
          "개발사의 받아쓰기 안내에 따르면 Kerlig는 macOS 기본 받아쓰기를 사용하므로 음성이 어디서 처리되는지는 macOS 설정에 달려 있습니다.",
          "클라우드 서비스나 MCP 서버가 보낸 데이터를 어떻게 다루는지는 직접 확인해야 하며, 이는 법률 자문이 아닙니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Kerlig 받기",
        anchor: "get-it"
      },
      {
        label: "Kerlig 설치 및 설정 방법",
        anchor: "setup"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Kerlig가 하는 일",
        anchor: "what-is-kerlig"
      },
      {
        label: "필요한 것",
        anchor: "requirements"
      },
      {
        label: "Mac에서 실행되는 모델",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터가 가는 곳",
        anchor: "privacy"
      },
      {
        label: "라이선스와 가격",
        anchor: "pricing"
      },
      {
        label: "이런 분께 맞습니다",
        anchor: "who-should-use"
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
            text: "Kerlig는 개발사에 따르면 클라우드 서비스에는 본인의 API 키를 쓰고, 로컬 모델 옵션으로 Apple Foundation Models, Ollama, LM Studio를 제시하는 Mac용 글쓰기·채팅 앱입니다."
          },
          {
            type: "plain-terms",
            text: "모델은 직접 고릅니다. 개발사에 따르면 메시지는 기기에서 선택한 클라우드 서비스, 또는 Mac의 Ollama, LM Studio, Apple Foundation Models 모델로 직접 전송되며, 개발사는 자사 서버에서 채팅 데이터를 수집하지 않는다고 밝힙니다."
          }
        ],
        items: [
          "하이브리드: 개발사에 따르면 로컬 모델은 Mac에서, 클라우드 모델은 각 서비스에서 실행되며 채팅마다 선택할 수 있습니다.",
          "최신 릴리스: 2.13.0, 개발사 릴리스 노트상 2026년 12월 8일. 이제 Kerlig에게 작업과 단축키 설정을 요청할 수 있습니다.",
          "라이선스: 앱은 소스 코드가 공개되지 않았으며, 개발사의 라이선스 약관은 허락자와 폴란드 법을 명시합니다.",
          "비용: 개발사는 Mac 1대에 1회 49달러를 제시하며 구독은 없다고 밝힙니다. 클라우드 서비스는 본인의 API 사용량을 별도로 청구합니다.",
          "클라우드 부분: 개발사에 따르면 클라우드 서비스를 쓰면 해당 서비스가 메시지를 받고, 받아쓰기는 macOS 기본 받아쓰기를 사용합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Kerlig를 설치, 테스트, 감사하지 않았습니다. 개인정보, 저장, Mac에 남는 것에 대한 설명은 개발사의 주장입니다. 클라우드 서비스나 MCP 서버로 보낸 텍스트, 파일, 화면 내용은 해당 서비스에 도달하며, 그 처리 방식은 직접 확인하셔야 합니다(법률 자문 아님)."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kerlig 받기",
        content: [
          "**Kerlig는 개발사 웹사이트에서 내려받는 Mac용 앱이며, Apple silicon용과 Intel용 설치 파일이 따로 있습니다. 앱은 소스 코드가 공개되지 않았습니다.** 개발사 도움말 페이지에 따르면 로컬 모델을 쓰려면 Ollama 또는 LM Studio를 따로 설치합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트와 가격",
            "링크": "[kerlig.com](https://www.kerlig.com)"
          },
          {
            "항목": "다운로드",
            "링크": "[kerlig.com/download](https://www.kerlig.com/download)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[kerlig.com/releases](https://www.kerlig.com/releases)"
          },
          {
            "항목": "Ollama 도움말",
            "링크": "[kerlig.com 도움말](https://www.kerlig.com/help/integrations/ollama/running-local-models)"
          },
          {
            "항목": "Agentic Mode 도움말",
            "링크": "[kerlig.com 도움말](https://www.kerlig.com/help/agentic-mode/overview)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[kerlig.com/privacy](https://www.kerlig.com/privacy)"
          },
          {
            "항목": "라이선스 약관(EULA)",
            "링크": "[kerlig.com/eula](https://www.kerlig.com/eula)"
          }
        ],
        note: "확인한 버전: 2.13.0. 개발사 릴리스 노트에 2026년 12월 8일자로 기재되어 있고 확인 시점의 최신 항목이었습니다."
      },
      setup: {
        id: "setup",
        title: "Kerlig 설치 및 설정 방법",
        content: [
          "**Mac에 맞는 버전을 내려받고 단축키를 정한 뒤 모델을 연결합니다.** 단계는 개발사의 [다운로드 페이지](https://www.kerlig.com/download)와 [Ollama 도움말](https://www.kerlig.com/help/integrations/ollama/running-local-models)을 따릅니다."
        ],
        numberedItems: [
          "Apple silicon 또는 Intel 설치 파일을 받습니다. 다운로드 페이지에는 7일 체험이 포함된다고 되어 있습니다.",
          "단축키를 정하고 서비스의 API 키나 로컬 모델을 추가합니다.",
          "Ollama: 설치해 실행한 뒤 설정의 Integrations, Ollama에서 모델을 켜면 Kerlig가 내려받습니다.",
          "`ollama show <model>`의 Capabilities에 `tools`가 있으면 도구를 지원합니다.",
          "아무 앱에서 텍스트를 선택하고 단축키를 눌러 작업을 고릅니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Kerlig"
        ],
        rows: [
          {
            "항목": "버전",
            Kerlig: "2.13.0"
          },
          {
            "항목": "최근 업데이트",
            Kerlig: "2026년 12월 8일 릴리스 노트 항목"
          },
          {
            "항목": "라이선스",
            Kerlig: "소스 코드 비공개"
          },
          {
            "항목": "플랫폼",
            Kerlig: "Mac, macOS 12 이상(개발사 홈페이지)"
          },
          {
            "항목": "처리 방식",
            Kerlig: "하이브리드, 개발사 설명(데이터가 가는 곳 참조)"
          },
          {
            "항목": "Mac의 모델",
            Kerlig: "Apple Foundation Models, Ollama, LM Studio(개발사)"
          },
          {
            "항목": "가격",
            Kerlig: "Mac 1대 1회 $49(개발사 페이지)"
          },
          {
            "항목": "개발사",
            Kerlig: "허락자 Jarek Ceborski(폴란드, EULA 기준)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kerlig",
        title: "Kerlig가 하는 일",
        content: [
          "**개발사에 따르면 Kerlig는 어떤 앱에서든 쓸 수 있는 Mac용 AI 글쓰기 앱입니다. 텍스트를 선택하고 단축키를 눌러 맞춤법 수정, 번역, 요약 같은 동작을 실행하거나 채팅으로 질문합니다.** 개발사 페이지는 문서, 웹페이지, 이미지와의 채팅, 프리셋, 프롬프트 라이브러리, Agentic Mode도 소개합니다.",
          "Agentic Mode에서는 AI가 답하는 동안 도구를 쓸 수 있습니다. 개발사에 따르면 기본 도구는 읽기 전용이며 작업 중인 창 읽기, 웹 검색, 링크 가져오기, 클립보드 확인, 지난 채팅 검색을 포함하고, 연결한 MCP 서버가 도구를 더하며, 각 도구에는 직접 정하는 Allow, Ask, Deny 정책이 있습니다.",
          "로컬 모델 외에 개발사는 본인의 API 키로 쓰는 클라우드 서비스로 OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, Perplexity, xAI, Mistral, Amazon Bedrock을 제시합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "필요한 것",
        content: [
          "**개발사 홈페이지에 따르면 Kerlig는 macOS 12 이상의 Apple silicon 및 Intel Mac에서 실행됩니다.** 개발사 릴리스 노트에 따르면 Apple Foundation Models에는 macOS 26이 필요합니다."
        ],
        columns: [
          "항목",
          "개발사 설명"
        ],
        rows: [
          {
            "항목": "Mac",
            "개발사 설명": "macOS 12 이상, Apple silicon과 Intel"
          },
          {
            "항목": "Apple Foundation Models",
            "개발사 설명": "macOS 26 필요(릴리스 노트)"
          },
          {
            "항목": "Ollama 모델",
            "개발사 설명": "Ollama 앱 설치 및 실행"
          },
          {
            "항목": "LM Studio 모델",
            "개발사 설명": "LM Studio 명시, 도움말 페이지 없음"
          },
          {
            "항목": "클라우드 모델",
            "개발사 설명": "서비스에서 받은 본인의 API 키"
          },
          {
            "항목": "모델용 하드웨어",
            "개발사 설명": "모델 크기에 따라 다름, Ollama 안내 참조"
          }
        ],
        note: "개발사의 Ollama 도움말은 Ollama 자체의 메모리 안내를 따르도록 합니다. 7B 모델은 RAM 8 GB 이상, 13B는 16 GB, 33B는 32 GB입니다."
      },
      localModels: {
        id: "local-models",
        title: "Mac에서 실행되는 모델",
        content: [
          "**개발사에 따르면 Kerlig는 로컬 옵션으로 Apple Foundation Models, Ollama, LM Studio 세 가지를 제시하고 이용이 무료라고 밝힙니다. 클라우드 서비스는 별도입니다.**"
        ],
        columns: [
          "옵션",
          "개발사 설명"
        ],
        rows: [
          {
            "옵션": "Apple Foundation Models",
            "개발사 설명": "기기 내 모델, macOS 26 필요(2.5.0)"
          },
          {
            "옵션": "Ollama",
            "개발사 설명": "Ollama 앱의 모델, 2.10.1부터 도구 지원"
          },
          {
            "옵션": "LM Studio",
            "개발사 설명": "로컬로 명시, 수동 추가 모델에서 도구 사용"
          },
          {
            "옵션": "클라우드 서비스",
            "개발사 설명": "본인 API 키, 메시지는 서비스로 전송"
          }
        ],
        items: [
          "**Ollama 설정.** 개발사에 따르면 Ollama를 설치해 실행한 뒤 설정, 통합, Ollama에서 모델을 켜면 Kerlig가 내려받기를 시작하며, 이름으로 다른 모델도 추가할 수 있습니다.",
          "**로컬 모델과 도구.** 개발사에 따르면 Ollama가 도구 지원을 알려 주는 모델은 Kerlig의 도구와 MCP 서버를 쓸 수 있고, \"no tools\"로 표시된 모델은 도구 없이 답합니다. LM Studio 등에서 수동으로 추가한 모델은 Tools 옵션을 켜야 합니다.",
          "**Mac에 남는 것.** 개발사의 Ollama 페이지는 Ollama 사용 시 \"Everything stays on your Mac\"이라고 하며, AI 시스템용 텍스트 파일은 Ollama 모델이 캘린더 질문에 답하고 모델, 서버, 캘린더가 모두 Mac에 있는 예를 설명합니다.",
          "**Apple Foundation Models.** 개발사의 2025년 9월 21일 릴리스 노트는 기기 내 30억 파라미터, 컨텍스트 4,096토큰, 15개 언어 모델로 설명합니다.",
          "**오프라인.** 개발사 도움말에는 앱 전체를 인터넷 없이 쓸 수 있다는 명시적 설명이 없습니다. 개발사에 따르면 Ollama 모델의 처리는 Mac에서 이뤄집니다."
        ],
        note: "Ollama 자체가 로컬 AI인지는 별개의 문제로 [Ollama 리뷰](/ko/power-local-llm/ollama-review)에서 다룹니다."
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**대개 선택, 단축키, 작업 순서입니다.**"
        ],
        items: [
          "보내기 전에 Slack 답장을 “Fix spelling and grammar”로 다듬습니다.",
          "작업 중인 창에 대해 묻습니다. Agentic Mode에서는 도구를 허용하면 AI가 읽습니다.",
          "회의록용 새 작업을 요청하면 2.13.0이 확인 후 만듭니다.",
          "Show Text Difference로 바뀐 단어를 확인합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**개발사 [도움말](https://www.kerlig.com/help/agentic-mode/overview)에 나오는 항목입니다.**"
        ],
        items: [
          "도구를 지원하지 않는 모델 선택: “no tools”가 표시되고 도구 없이 답합니다.",
          "Ollama 업데이트 후 Kerlig를 재시작하지 않아 모델을 다시 확인하지 않음.",
          "LM Studio처럼 직접 추가한 모델에서 Tools를 끈 채 두기.",
          "쓰지 않는 MCP 도구를 많이 연결해 요청마다 토큰이 늘어남.",
          "RAM에 비해 큰 Ollama 모델 선택. 개발사는 Ollama의 7B, 13B, 33B용 8, 16, 32 GB 기준을 인용합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터가 가는 곳",
        content: [
          "**개발사의 개인정보 처리방침에 따르면 API 키, 채팅 기록, 채팅 메시지는 기기에만 저장되고, 메시지는 본인의 키로 기기에서 선택한 서비스로 직접 전송되며, Kerlig는 백엔드 서버에서 채팅 데이터를 수집하거나 저장하지 않습니다.**"
        ],
        items: [
          "개발사에 따르면 클라우드 서비스를 쓰면 해당 서비스가 메시지를 받고, Ollama를 쓰면 모든 것이 Mac에 남습니다.",
          "개발사에 따르면 Agentic Mode 도구는 창 텍스트, 클립보드 내용, 가져온 웹페이지, 채팅 일부를 요청에 추가할 수 있으며, 각 도구는 처음 사용하기 전에 승인이 필요합니다.",
          "개발사에 따르면 연결한 MCP 서버는 모델의 도구 호출 인자를 받고 각자의 정책을 따르며, MCP 자격 증명은 기기에 암호화되어 저장됩니다.",
          "개발사에 따르면 구매 시 이메일 주소와 라이선스 키가 개발사 데이터베이스에 저장되고, 앱은 라이선스 키를 라이선스 서버로 보내 검증합니다.",
          "개발사에 따르면 앱은 기기 식별자가 붙은 익명 상호작용 이벤트를 암스테르담 서버의 자체 데이터베이스로, 기기 식별자, 기기 종류, OS 버전이 붙은 충돌 보고서를 Sentry로 보냅니다.",
          "Setapp으로 받은 사본의 경우 개발사에 따르면 Setapp 구독으로 한 AI 요청은 개발사 서버와 Setapp의 AI Gateway를 거치며 내용은 저장하지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "본인의 책임: 다른 사람에 관한 텍스트를 받아쓰기, 입력, 붙여넣기 하거나 회의를 녹음·전사하는 경우, 적용되는 동의 및 개인정보 보호 규정과 각 서비스의 데이터 처리 방식을 확인하십시오. Kerlig에서 입력하거나 말하거나 선택한 내용은 선택한 모델에 도달할 수 있습니다. 이는 법률 자문이 아닙니다."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "라이선스와 가격",
        content: [
          "**개발사 홈페이지에 따르면 Kerlig는 구독 없이 1회 결제하며, Mac 1대 $49, 2대 $79, 10대 $297입니다.** 가격은 2026년 12월 24일에 확인한 미국 달러 기준이며, 개발사는 부가가치세가 붙을 수 있다고 밝힙니다."
        ],
        columns: [
          "라이선스",
          "가격(USD)",
          "포함 내용"
        ],
        rows: [
          {
            "라이선스": "Basic",
            "가격(USD)": "$49 1회",
            "포함 내용": "Mac 1대, 이메일 지원 48시간"
          },
          {
            "라이선스": "Pro",
            "가격(USD)": "$79 1회",
            "포함 내용": "Mac 2대, 이메일 지원 24시간"
          },
          {
            "라이선스": "Team",
            "가격(USD)": "$297 1회",
            "포함 내용": "Mac 10대, 우선 지원"
          },
          {
            "라이선스": "클라우드 AI 사용",
            "가격(USD)": "서비스가 청구",
            "포함 내용": "본인의 API 키"
          }
        ],
        note: "개발사에 따르면 모든 라이선스에 앱 평생 업데이트가 포함되고 14일 환불 보장이 있습니다. 다운로드 페이지에는 7일 체험이 포함된다고 되어 있으나 홈페이지에는 체험이 언급되지 않습니다. 개발사에 따르면 사용한 토큰 비용은 AI 서비스에 별도로 지불합니다. 구매 전에 개발사 페이지에서 최신 가격과 조건을 확인하십시오. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 맞습니다",
        items: [
          "**여러 앱에서 글을 쓰는 Mac 사용자**로, 개발사 설명대로 교정, 다시 쓰기, 채팅을 단축키 하나로 하고 싶은 분.",
          "**클라우드 모델과 Ollama 또는 LM Studio 모델을 섞어 쓰는 분**으로, 모델 선택기를 하나로 두고 싶은 분(데이터 흐름은 선택한 모델에 따라 달라집니다).",
          "**구독보다 1회 라이선스를 선호하는 분**(개발사의 가격 정책 기준)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kerlig와 대안 비교",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "Kerlig",
            "플랫폼": "Mac",
            "가격 / 라이선스": "$49 1회(개발사) / 비공개",
            "핵심 차이": "단축키형 글쓰기·채팅, Ollama, LM Studio, Apple 모델"
          },
          {
            "앱": "[Raycast](/ko/power-local-llm/raycast-review)",
            "플랫폼": "Mac, Windows, iPhone",
            "가격 / 라이선스": "해당 리뷰 참조",
            "핵심 차이": "런처, Pro에서 Ollama 모델 사용"
          },
          {
            "앱": "[Everywhere](/ko/power-local-llm/everywhere-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "해당 리뷰 참조",
            "핵심 차이": "필요할 때 활성 창을 읽는 오픈 소스 어시스턴트"
          },
          {
            "앱": "[BoltAI](/ko/power-local-llm/boltai-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "해당 리뷰 참조",
            "핵심 차이": "Ollama를 지원하는 Mac 네이티브 AI 클라이언트"
          }
        ],
        note: "이들은 서로 완전한 대체재가 아니라 이웃 격의 앱입니다. 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Kerlig는 제 Mac에서 AI 모델을 실행합니까?",
            a: "개발사에 따르면 가능합니다. Apple Foundation Models, Ollama, LM Studio를 로컬 모델로 제시하고 이용이 무료라고 밝힙니다. 본인의 API 키로 쓰는 클라우드 서비스는 다른 곳에서 실행됩니다."
          },
          {
            q: "메시지가 Mac 밖으로 나갑니까?",
            a: "개발사는 메시지가 기기에서 선택한 서비스로 직접 전송되고 Ollama를 쓰면 모든 것이 Mac에 남는다고 밝힙니다. 또한 백엔드 서버에서 채팅 데이터를 수집하거나 저장하지 않지만 익명 사용 이벤트, 충돌 보고서, 라이선스 확인은 전송한다고 밝힙니다."
          },
          {
            q: "Kerlig에 구독이 필요합니까?",
            a: "개발사에 따르면 필요하지 않습니다. $49, $79, $297의 1회 라이선스를 판매하며 구독은 없다고 밝힙니다. 클라우드 AI 서비스에는 사용한 토큰 비용을 별도로 지불하며, 개발사에 따르면 로컬 모델 이용은 무료입니다."
          },
          {
            q: "로컬 모델이 Kerlig의 도구와 MCP 서버를 쓸 수 있습니까?",
            a: "개발사는 도구 지원을 알려 주는 Ollama 모델과, LM Studio 등에서 수동으로 추가해 Tools 옵션을 켠 모델은 가능하다고 밝힙니다. \"no tools\"로 표시된 모델은 도구 없이 답합니다."
          },
          {
            q: "Kerlig는 오프라인에서 동작합니까?",
            a: "개발사 도움말 페이지에는 앱 전체가 인터넷 없이 동작한다는 설명이 없습니다. Mac의 Ollama 모델은 처리가 Mac에 남는다고 설명합니다."
          },
          {
            q: "받아쓰기는 제 Mac에서 처리됩니까?",
            a: "개발사의 받아쓰기 안내에 따르면 Kerlig는 macOS 기본 받아쓰기를 사용하므로 음성이 어디서 처리되는지는 macOS 받아쓰기 설정에 달려 있으며, 안내는 이를 다루지 않습니다."
          },
          {
            q: "Kerlig는 로컬 AI입니까?",
            a: "Kerlig는 AI 모델이 아닙니다. 개발사에 따르면 Mac의 Apple Foundation Models, Ollama, LM Studio 모델과 본인의 키로 쓰는 클라우드 서비스를 모두 사용할 수 있습니다. 그래서 하이브리드 앱입니다."
          },
          {
            q: "Kerlig는 오픈 소스입니까?",
            a: "아닙니다. 앱은 소스 코드가 공개되지 않았고 개발사의 최종 사용자 라이선스 계약에 따라 제공되며, 계약은 허락자로 Jarek Ceborski와 폴란드 법을 명시합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Kerlig는 개발사에 따르면 본인의 API 키나 Apple Foundation Models, Ollama, LM Studio의 모델을 쓸 수 있는 단축키형 글쓰기·채팅 도구를 1회 결제로 쓰고 싶은 Mac 사용자에게 맞습니다.",
          "고려할 점: 앱은 소스 코드가 공개되지 않은 Mac 전용이며, 로컬 모델이 아닌 것은 모두 클라우드 서비스로 가고, 개발사 페이지에 오프라인 사용에 대한 명시적 설명이 없으며, 받아쓰기는 macOS 받아쓰기에 의존합니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Kerlig 홈페이지](https://www.kerlig.com) — 기능, 서비스, 로컬 모델, 가격, 요구 사항.",
          "[릴리스 노트](https://www.kerlig.com/releases) — 2026년 12월 8일 버전 2.13.0, Ollama, LM Studio, Apple Foundation Models 항목.",
          "[다운로드 페이지](https://www.kerlig.com/download) — Apple silicon과 Intel 설치 파일, 체험 관련 문구.",
          "[Ollama 도움말](https://www.kerlig.com/help/integrations/ollama/running-local-models) — 설정과 Mac에 남는 것.",
          "[Agentic Mode 도움말](https://www.kerlig.com/help/agentic-mode/overview)과 [받아쓰기 안내](https://www.kerlig.com/help/guides/dictation) — 도구, MCP, 승인, 받아쓰기.",
          "[개인정보 처리방침](https://www.kerlig.com/privacy) — 저장, 텔레메트리, 라이선스 확인, Setapp.",
          "[라이선스 약관(EULA)](https://www.kerlig.com/eula) — 허락자, 준거법."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Kerlig가 로컬 모델에 쓰는 실행 환경.",
          "[Raycast 리뷰](/ko/power-local-llm/raycast-review) — Pro 요금제에서 Ollama를 지원하는 Mac 런처.",
          "[Everywhere 리뷰](/ko/power-local-llm/everywhere-review) — Ollama를 지원하는 오픈 소스 데스크톱 어시스턴트.",
          "[BoltAI 리뷰](/ko/power-local-llm/boltai-review) — Mac 네이티브 AI 클라이언트.",
          "[MCP로 쓰는 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp)",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    },
    originalSource: "https://www.kerlig.com"
  }
}
