// ChatWise Review: a desktop chat client (Mac, Windows and Linux) that connects to AI providers the user adds; the maker documents an Ollama provider and a custom OpenAI-compatible provider with an LM Studio preset (hybrid, bring your own model or key)
// Slug: chatwise-review
// Companion to: witsy-review, msty-review, jan-review, lm-studio-review, ollama-review
// Sources: the maker's own pages, all read 2026-12-24: chatwise.app (home), /privacy, /legal/dpa, docs.chatwise.app (Getting Started, Ollama, Custom Provider, Migrate to v26, Backup and Export, Proxy),
// GitHub API and README of egoist/chatwise-releases (releases and README only; v0.10.8 published 2026-03-19). NOT hands-on tested: PromptQuorum did not install or run the product.
// Official website: chatwise.app. Update 2027-01-01: the maker's release feed (releases.chatwise.app/releases) lists 26.9.1 of 2026-09-23 with macOS, Windows and Linux files; warning ON (more than 3 months).
// Price: the maker's pricing page (chatwise.app/pricing) returned a server error on 2026-12-24, so NO price is stated in any locale; readers are sent to the page. No dollar amounts appear, so no local-currency allowlist entry is needed.
// Scope: the desktop app's chat features and which parts can use a model on the user's own machine; account, sync and licence features are outside the review.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    originalSource: "https://chatwise.app",
    next_refresh_due: "2027-06-24",
    theme: "Easiest Desktop Apps",
    heroImage: "/images/chatwise-review-hero-en.webp",
    title: "ChatWise Review: API Keys, Copilot and Ollama in One App",
    seoTitle: "ChatWise Review: API Keys, Copilot and Ollama in One App",
    intro: "ChatWise is a desktop chat app that brings your own API keys, existing subscriptions and local model servers into one window. This review covers setup, local models, usage, common mistakes, privacy, price and alternatives, based on the maker’s website, docs and release feed.",
    metaDescription: "ChatWise review: desktop chat for your own API keys, GitHub Copilot, Ollama and LM Studio, with chats stored locally per the maker. Setup and privacy.",
    twitterDescription: "ChatWise review: desktop chat for your own API keys, GitHub Copilot, Ollama and LM Studio, with chats stored locally per the maker. Setup and privacy.",
    audience: "People who want one desktop chat app for several AI providers and want to know before installing which parts of ChatWise, according to its maker, stay on the device, which send requests to a provider, and how a model on their own machine can be connected.",
    readTime: "9 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "ChatWise review",
    targetKeywords: [
      "chatwise review",
      "chatwise ollama",
      "chatwise lm studio",
      "chatwise privacy",
      "chatwise local models",
      "chatwise custom provider"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ChatWise is a desktop chat app for Mac, Windows and Linux that puts your own API keys, GitHub Copilot, Ollama and LM Studio in one window.** According to the maker, chats are stored on your computer and only chat requests go to the provider you pick. The newest release is 26.9.1 of 23 September 2026.",
    quickAnswerTop: {
      en: {
        question: "Can ChatWise chat with a model that runs on my own computer?",
        answer: "Yes, per the maker’s docs: through its Ollama provider, or through a custom provider, which has an LM Studio preset.",
        bullets: [
          "The model runs in Ollama or LM Studio, not in ChatWise, so install one of them first.",
          "The maker says data stays on your device except for requests to your provider.",
          "Anonymous usage statistics are on until you opt out in App Settings.",
          "A cloud model receives what you send it; check the provider’s terms. This is not legal advice."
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
        label: "Get ChatWise",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What ChatWise Does",
        anchor: "what-is-chatwise"
      },
      {
        label: "Install and Set Up ChatWise",
        anchor: "setup"
      },
      {
        label: "System Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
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
        label: "Plans and Prices",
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
            text: "ChatWise is a desktop chat app for Mac, Windows and Linux that connects your API keys, GitHub Copilot, Ollama and LM Studio and, per its maker, keeps your chats on your device."
          },
          {
            type: "plain-terms",
            text: "ChatWise does not include a model. The maker says you add your own API keys or existing subscriptions, or point it at a local server such as Ollama or LM Studio, and that your chats stay in a database on your computer."
          }
        ],
        items: [
          "Standout: one app for your own API keys, GitHub Copilot, Ollama and any OpenAI- or Anthropic-compatible server.",
          "Features: chat with PDFs, images, audio and text files, web search, artifacts, MCP tools and an agent mode.",
          "Platforms: macOS, Windows and Linux files in the maker’s release feed.",
          "Release: 26.9.1 of 23 September 2026 in the release feed; the home page button still showed 26.4.0.",
          "Licence: closed source; the maker’s GitHub repository holds releases and a README.",
          "Price: no figure here, because the maker’s pricing page returned a server error."
        ],
        callouts: [
          {
            type: "warning",
            text: "No release since 23 September 2026: the newest build in the maker’s release feed, 26.9.1, is more than three months old. Check for a newer build before you rely on it."
          },
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run ChatWise. Statements about storage and privacy are the maker’s own."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get ChatWise",
        content: [
          "**ChatWise is a desktop download for macOS, Windows and Linux.** For local models you also install Ollama or LM Studio."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[chatwise.app](https://chatwise.app)"
          },
          {
            Item: "Docs",
            Link: "[docs.chatwise.app](https://docs.chatwise.app)"
          },
          {
            Item: "Ollama provider page",
            Link: "[docs](https://docs.chatwise.app/ollama)"
          },
          {
            Item: "Custom provider page",
            Link: "[docs](https://docs.chatwise.app/custom-provider)"
          },
          {
            Item: "Release feed",
            Link: "[releases.chatwise.app](https://releases.chatwise.app/releases)"
          },
          {
            Item: "Privacy policy",
            Link: "[privacy policy](https://chatwise.app/privacy)"
          },
          {
            Item: "Data processing agreement",
            Link: "[DPA](https://chatwise.app/legal/dpa)"
          },
          {
            Item: "Pricing",
            Link: "[chatwise.app/pricing](https://chatwise.app/pricing)"
          }
        ],
        note: "The home page button showed 26.4.0 on 1 January 2027, while the [release feed](https://releases.chatwise.app/releases) listed 26.9.1 of 23 September 2026. Homebrew offers the same build as the [chatwise cask](https://formulae.brew.sh/cask/chatwise)."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "ChatWise"
        ],
        rows: [
          {
            Attribute: "Version",
            ChatWise: "26.9.1 (release feed)"
          },
          {
            Attribute: "Last updated",
            ChatWise: "23 September 2026"
          },
          {
            Attribute: "Licence",
            ChatWise: "Closed source"
          },
          {
            Attribute: "Platforms",
            ChatWise: "macOS, Windows, Linux"
          },
          {
            Attribute: "Processing",
            ChatWise: "Hybrid: local or cloud models"
          },
          {
            Attribute: "Local models",
            ChatWise: "Ollama provider, LM Studio preset"
          },
          {
            Attribute: "Price",
            ChatWise: "Not readable on 1 January 2027"
          },
          {
            Attribute: "Maker",
            ChatWise: "Umida Inc., Delaware (per the DPA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-chatwise",
        title: "What ChatWise Does",
        content: [
          "**ChatWise is a chat client: it connects to models and does not ship one.** The maker’s home page names GPT-4, Claude and Gemini as examples and lists chat with audio, PDF, images and text files, web search through Tavily or a local browser, artifacts and MCP tools.",
          "Since version 26.3.0 the desktop app is built on Electron and uses year.month.build version numbers ([migration page](https://docs.chatwise.app/migrate-to-v26)). An [agent mode](https://docs.chatwise.app/agent) adds tools to read, write and edit files and run commands.",
          "This review covers the chat features and what can run against a model on your own computer. Account and licence features are outside its scope."
        ]
      },
      setup: {
        id: "setup",
        title: "Install and Set Up ChatWise",
        content: "**Install the app, add a provider, then pick a model.**",
        numberedItems: [
          "Download ChatWise from [chatwise.app](https://chatwise.app), or on macOS run `brew install --cask chatwise`.",
          "Open Settings, then Providers, click the plus and choose a preset or a custom provider ([guide](https://docs.chatwise.app/custom-provider)).",
          "Enter the API key and endpoint, then fetch the model list or add models by hand.",
          "For a local model, install Ollama, run `ollama pull deepseek-r1` or another model, and use the [Ollama provider](https://docs.chatwise.app/ollama).",
          "To stop usage statistics, open App Settings, Advanced, Privacy and opt out."
        ]
      },
      requirements: {
        id: "requirements",
        title: "System Requirements",
        content: "**ChatWise runs on macOS, Windows and Linux; the maker states no hardware minimum.**",
        items: [
          "**macOS:** the Homebrew cask requires macOS Monterey (12) or later.",
          "**Windows:** an installer (setup.exe) is in the release feed.",
          "**Linux:** AppImage, deb and rpm files are in the release feed.",
          "**Account:** upgrading from the old v0 line requires signing in again ([migration page](https://docs.chatwise.app/migrate-to-v26)).",
          "**Local models:** memory and graphics needs depend on the model you load in Ollama or LM Studio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Two documented routes use your own computer: the Ollama provider and a custom provider with an LM Studio preset.**",
        items: [
          "**Ollama:** install it, pull a model, then select the provider in ChatWise.",
          "**LM Studio:** choose the built-in preset and start the LM Studio server.",
          "**Other servers:** any OpenAI- or Anthropic-compatible endpoint can be added; Responses API support for custom providers came in 26.5.2.",
          "**Tools:** the [MCP page](https://docs.chatwise.app/tools) says tool use is not yet optimized for Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Summarize a PDF:** drag it into the chat; for models without native PDF input, ChatWise [extracts the text](https://docs.chatwise.app/documents) and sends it.",
          "**Compare providers:** switch the model in the selector between a cloud key, Copilot and a local model.",
          "**Research with web search:** turn on web search with Tavily or a local browser.",
          "**Connect tools:** add [MCP servers](https://docs.chatwise.app/tools) for browsers, databases or Notion.",
          "**Work on a folder:** set a work directory in [agent mode](https://docs.chatwise.app/agent) and mention files with @."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Signing in with a Claude Pro or Max plan:** ChatWise offers it, but [Anthropic says](https://code.claude.com/docs/en/legal-and-compliance) third-party developers may not route requests through those plans. Use an API key for Claude.",
          "**Expecting a built-in model:** install Ollama or LM Studio and download a model first.",
          "**MCP command not found:** enter the full path to the command ([known issues](https://docs.chatwise.app/tools)).",
          "**Running agent mode on an important folder:** it can run commands and edit files, so work on a copy first.",
          "**Backing up only app.db:** copy app.db, app.db-shm, app.db-wal and the files folder ([backup docs](https://docs.chatwise.app/backup-and-export))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Where Your Data Goes",
        content: [
          "**According to the maker, your data stays on your device apart from chat requests to your model provider.**"
        ],
        items: [
          "API keys are kept in a local SQLite database; the [privacy policy](https://chatwise.app/privacy) says they are hashed but not encrypted, and sent only to the AI provider.",
          "Anonymous usage statistics, such as model name, screen size and device language, are sent unless you opt out ([privacy policy](https://chatwise.app/privacy)).",
          "Account, payment and licence data are processed on the maker’s servers, per the [DPA](https://chatwise.app/legal/dpa), which names Umida Inc., a Delaware corporation.",
          "An optional forwarding address at ai-proxy.chatwise.app passes requests to some providers; the [proxy page](https://docs.chatwise.app/proxy) says it collects no data."
        ],
        callouts: [
          {
            type: "note",
            text: "Your responsibility: chats and files can contain other people’s personal data, and a cloud provider processes what you send under its own terms. This is not legal advice."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Plans and Prices",
        content: [
          "**The maker’s [pricing page](https://chatwise.app/pricing) returned a server error on 1 January 2027, so this review states no price.**"
        ],
        items: [
          "The [DPA](https://chatwise.app/legal/dpa) lists licence keys, subscription status and Stripe payment data, which points to a paid licence or subscription.",
          "Model use with your own API key is billed by that provider, not by ChatWise.",
          "Check the pricing page for plans, trial and refund terms before you buy."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**People who use several AI providers** and want one desktop app for them, with their own API keys or existing subscriptions, according to the maker.",
          "**People who already run Ollama or LM Studio** and want to try a chat app on top of it through the documented providers.",
          "**People who care where chats are stored** and accept the maker's statement that chat data stays on the device, with the caveats above."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "ChatWise vs. Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "ChatWise",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Price not readable / closed source",
            "Key difference": "Your keys, Copilot, Ollama, custom providers"
          },
          {
            App: "[Witsy](/power-local-llm/witsy-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Listed as free / AGPL 3.0",
            "Key difference": "Open-source client for Ollama, LM Studio and cloud providers"
          },
          {
            App: "[Msty](/power-local-llm/msty-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Listed as freemium / closed",
            "Key difference": "Desktop chat with its own engine and external providers"
          },
          {
            App: "[Jan](/power-local-llm/jan-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Listed as free / Apache 2.0 (variant)",
            "Key difference": "Open-source chat app with built-in engine"
          },
          {
            App: "[LM Studio](/power-local-llm/lm-studio-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Listed as free / proprietary",
            "Key difference": "Model browser, chat and local server in one app"
          }
        ],
        note: "These apps overlap but differ in engine, licence and platforms, so they are neighbours rather than drop-in replacements. Confirm each one's current price, licence and platforms on its own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does ChatWise run models itself?",
            a: "No, it is a chat client. The model runs in Ollama, LM Studio or a cloud provider that you connect."
          },
          {
            q: "How do I use Ollama with ChatWise?",
            a: "Install Ollama, pull a model such as deepseek-r1, then select the Ollama provider in ChatWise."
          },
          {
            q: "Where is my chat history stored?",
            a: "On a Mac under Library/Application Support/app.chatwise and on Windows under %APPDATA%\\app.chatwise, per the maker’s backup docs."
          },
          {
            q: "Does ChatWise send data to its maker?",
            a: "Anonymous usage statistics are sent unless you opt out, and account and licence data are processed on the maker’s servers. Chat requests go to the provider you choose."
          },
          {
            q: "What does ChatWise cost?",
            a: "The pricing page returned a server error on 1 January 2027, so check it before you buy. Cloud model use is billed by the provider."
          },
          {
            q: "Is ChatWise open source?",
            a: "No. The maker’s GitHub repository holds releases and a README, without source code."
          },
          {
            q: "Is ChatWise still updated?",
            a: "The newest release in the maker’s feed is 26.9.1 of 23 September 2026, more than three months old. Check the feed for a newer build."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "ChatWise is a good fit if you want one desktop app for several AI providers and a local model next to them. Its strongest point is the range of ways to connect: your own keys, GitHub Copilot, Ollama, LM Studio and compatible servers.",
          "Weigh these points: it includes no model, it is closed source, no price could be read, stored keys are not encrypted per the privacy policy, and the newest release is from 23 September 2026."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[ChatWise home page](https://chatwise.app) — features and storage statement.",
          "[Release feed](https://releases.chatwise.app/releases) — version 26.9.1, dates, changelog and download files.",
          "[Ollama](https://docs.chatwise.app/ollama) and [Custom Provider](https://docs.chatwise.app/custom-provider) docs — local routes.",
          "[MCP tools](https://docs.chatwise.app/tools), [Agent](https://docs.chatwise.app/agent) and [Documents](https://docs.chatwise.app/documents) docs — features and limits.",
          "[Backup](https://docs.chatwise.app/backup-and-export), [Proxy](https://docs.chatwise.app/proxy) and [Migrate to v26](https://docs.chatwise.app/migrate-to-v26) docs — data folders and versions.",
          "[Privacy policy](https://chatwise.app/privacy) and [DPA](https://chatwise.app/legal/dpa) — keys, statistics and operator.",
          "[Homebrew cask](https://formulae.brew.sh/cask/chatwise) — macOS requirement.",
          "[Anthropic legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) — use of Claude plans in third-party apps.",
          "[Pricing page](https://chatwise.app/pricing) — server error on 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Ollama Review](/power-local-llm/ollama-review) — the runtime the maker's docs connect to.",
          "[Witsy Review](/power-local-llm/witsy-review) — an open-source desktop client for Ollama and cloud providers.",
          "[Msty Review](/power-local-llm/msty-review) — a desktop chat app with its own engine.",
          "[LM Studio Review](/power-local-llm/lm-studio-review) — the app behind the preset on the Custom Provider page.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "ChatWise Review: API Keys, Copilot and Ollama in One App",
      description: "ChatWise review: desktop chat for your own API keys, GitHub Copilot, Ollama and LM Studio, with chats stored locally per the maker. Setup and privacy.",
      url: "https://www.promptquorum.com/power-local-llm/chatwise-review",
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
        audienceType: "People who use a desktop chat app with several AI providers and want to know what runs on their own device"
      },
      about: [
        {
          "@type": "Thing",
          name: "ChatWise"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        },
        {
          "@type": "Thing",
          name: "Desktop chat client"
        },
        {
          "@type": "Thing",
          name: "Model Context Protocol"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/chatwise-review"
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
          name: "ChatWise Review",
          item: "https://www.promptquorum.com/power-local-llm/chatwise-review"
        }
      ]
    },
    nugget: {
      angle: "own API keys, Copilot and Ollama in one desktop chat app",
      fact: "Per its maker, ChatWise connects your own API keys and an existing GitHub Copilot subscription, and its docs describe Ollama and an LM Studio preset.",
      sourceUrl: "https://chatwise.app",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Easiest Desktop Apps",
    heroImage: "/images/chatwise-review-hero-de.webp",
    title: "ChatWise-Rezension: API-Schlüssel, Copilot & Ollama",
    seoTitle: "ChatWise-Rezension: API-Schlüssel, Copilot und Ollama",
    intro: "ChatWise ist eine Desktop-Chat-App, die eigene API-Schlüssel, vorhandene Abos und lokale Modellserver in einem Fenster bündelt. Diese Rezension behandelt Einrichtung, lokale Modelle, Nutzung, häufige Fehler, Datenschutz, Preis und Alternativen anhand von Website, Dokumentation und Release-Feed des Herstellers.",
    metaDescription: "ChatWise-Rezension: Desktop-Chat für eigene API-Schlüssel, GitHub Copilot, Ollama und LM Studio, Chats laut Hersteller lokal. Einrichtung und Datenschutz.",
    twitterDescription: "ChatWise-Rezension: Desktop-Chat für eigene API-Schlüssel, GitHub Copilot, Ollama und LM Studio, Chats laut Hersteller lokal. Einrichtung und Datenschutz.",
    audience: "Menschen, die eine Desktop-Chat-App für mehrere KI-Anbieter suchen und vor der Installation wissen möchten, welche Teile von ChatWise laut Hersteller auf dem Gerät bleiben, welche Anfragen an einen Anbieter senden und wie sich ein Modell auf dem eigenen Rechner anbinden lässt.",
    readTime: "9 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "ChatWise Rezension",
    targetKeywords: [
      "chatwise rezension",
      "chatwise ollama",
      "chatwise lm studio",
      "chatwise datenschutz",
      "chatwise lokale modelle",
      "chatwise eigener anbieter"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ChatWise ist eine Desktop-Chat-App für Mac, Windows und Linux, die eigene API-Schlüssel, GitHub Copilot, Ollama und LM Studio in einem Fenster vereint.** Laut Hersteller bleiben Chats auf Ihrem Rechner, und nur Chat-Anfragen gehen an den gewählten Anbieter. Neueste Version ist 26.9.1 vom 23. September 2026.",
    quickAnswerTop: {
      de: {
        question: "Kann ChatWise mit einem Modell auf meinem eigenen Rechner chatten?",
        answer: "Ja, laut Herstellerdokumentation: über den Ollama-Anbieter oder über einen eigenen Anbieter mit LM-Studio-Preset.",
        bullets: [
          "Das Modell läuft in Ollama oder LM Studio, nicht in ChatWise; installieren Sie also zuerst eines davon.",
          "Laut Hersteller bleiben die Daten auf dem Gerät, außer den Anfragen an Ihren Anbieter.",
          "Anonyme Nutzungsstatistiken sind aktiv, bis Sie sie in den Einstellungen abschalten.",
          "Ein Cloud-Modell erhält, was Sie senden; prüfen Sie dessen Bedingungen. Dies ist keine Rechtsberatung."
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
        label: "ChatWise beziehen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was ChatWise leistet",
        anchor: "what-is-chatwise"
      },
      {
        label: "ChatWise installieren und einrichten",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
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
        label: "Tarife und Preise",
        anchor: "pricing"
      },
      {
        label: "Für wen es sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Alternativen",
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
        label: "Weiterführende Artikel",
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
            text: "ChatWise ist eine Desktop-Chat-App für Mac, Windows und Linux, die API-Schlüssel, GitHub Copilot, Ollama und LM Studio verbindet und Chats laut Hersteller auf Ihrem Gerät speichert."
          },
          {
            type: "plain-terms",
            text: "ChatWise bringt kein Modell mit. Laut Hersteller tragen Sie eigene API-Schlüssel oder bestehende Abonnements ein oder richten die App auf einen lokalen Server wie Ollama oder LM Studio, und Ihre Chats bleiben in einer Datenbank auf Ihrem Computer."
          }
        ],
        items: [
          "Besonderheit: eine App für eigene API-Schlüssel, GitHub Copilot, Ollama und jeden OpenAI- oder Anthropic-kompatiblen Server.",
          "Funktionen: Chat mit PDFs, Bildern, Audio und Textdateien, Websuche, Artefakte, MCP-Werkzeuge und ein Agentenmodus.",
          "Plattformen: Dateien für macOS, Windows und Linux im Release-Feed des Herstellers.",
          "Version: 26.9.1 vom 23. September 2026 im Release-Feed; der Button auf der Startseite zeigte noch 26.4.0.",
          "Lizenz: Closed Source; das GitHub-Repository enthält Releases und eine README.",
          "Preis: hier keine Zahl, weil die Preisseite des Herstellers einen Serverfehler lieferte."
        ],
        callouts: [
          {
            type: "warning",
            text: "Keine Version seit dem 23. September 2026: Der neueste Build im Release-Feed, 26.9.1, ist älter als drei Monate. Prüfen Sie, ob es einen neueren gibt, bevor Sie sich darauf verlassen."
          },
          {
            type: "note",
            text: "Nicht selbst getestet: PromptQuorum hat ChatWise weder installiert noch ausgeführt. Angaben zu Speicherung und Datenschutz stammen vom Hersteller."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "ChatWise beziehen",
        content: [
          "**ChatWise ist ein Desktop-Download für macOS, Windows und Linux.** Für lokale Modelle installieren Sie zusätzlich Ollama oder LM Studio."
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Website",
            Link: "[chatwise.app](https://chatwise.app)"
          },
          {
            Eintrag: "Doku",
            Link: "[docs.chatwise.app](https://docs.chatwise.app)"
          },
          {
            Eintrag: "Seite zum Ollama-Anbieter",
            Link: "[Doku](https://docs.chatwise.app/ollama)"
          },
          {
            Eintrag: "Seite „Custom Provider“",
            Link: "[Doku](https://docs.chatwise.app/custom-provider)"
          },
          {
            Eintrag: "Release-Feed",
            Link: "[releases.chatwise.app](https://releases.chatwise.app/releases)"
          },
          {
            Eintrag: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung](https://chatwise.app/privacy)"
          },
          {
            Eintrag: "Auftragsverarbeitungsvertrag",
            Link: "[DPA](https://chatwise.app/legal/dpa)"
          },
          {
            Eintrag: "Preise",
            Link: "[chatwise.app/pricing](https://chatwise.app/pricing)"
          }
        ],
        note: "Der Button auf der Startseite zeigte am 1. Januar 2027 Version 26.4.0, der [Release-Feed](https://releases.chatwise.app/releases) dagegen 26.9.1 vom 23. September 2026. Homebrew bietet denselben Build als [Cask chatwise](https://formulae.brew.sh/cask/chatwise) an."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "ChatWise"
        ],
        rows: [
          {
            Merkmal: "Version",
            ChatWise: "26.9.1 (Release-Feed)"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            ChatWise: "23. September 2026"
          },
          {
            Merkmal: "Lizenz",
            ChatWise: "Closed Source"
          },
          {
            Merkmal: "Plattformen",
            ChatWise: "macOS, Windows, Linux"
          },
          {
            Merkmal: "Verarbeitung",
            ChatWise: "Hybrid: lokale oder Cloud-Modelle"
          },
          {
            Merkmal: "Lokale Modelle",
            ChatWise: "Ollama-Anbieter, LM-Studio-Preset"
          },
          {
            Merkmal: "Preis",
            ChatWise: "Am 1. Januar 2027 nicht lesbar"
          },
          {
            Merkmal: "Hersteller",
            ChatWise: "Umida Inc., Delaware (laut DPA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-chatwise",
        title: "Was ChatWise leistet",
        content: [
          "**ChatWise ist ein Chat-Client: Es verbindet sich mit Modellen und bringt keines mit.** Die Startseite nennt GPT-4, Claude und Gemini als Beispiele und führt Chat mit Audio, PDF, Bildern und Textdateien, Websuche über Tavily oder einen lokalen Browser, Artefakte und MCP-Werkzeuge auf.",
          "Seit Version 26.3.0 basiert die Desktop-App auf Electron und nutzt Versionsnummern der Form Jahr.Monat.Build ([Migrationsseite](https://docs.chatwise.app/migrate-to-v26)). Ein [Agentenmodus](https://docs.chatwise.app/agent) ergänzt Werkzeuge zum Lesen, Schreiben und Bearbeiten von Dateien und zum Ausführen von Befehlen.",
          "Diese Rezension behandelt die Chat-Funktionen und die Nutzung mit Modellen auf dem eigenen Rechner. Konto- und Lizenzfunktionen sind nicht Teil davon."
        ]
      },
      setup: {
        id: "setup",
        title: "ChatWise installieren und einrichten",
        content: "**Installieren Sie die App, fügen Sie einen Anbieter hinzu und wählen Sie ein Modell.**",
        numberedItems: [
          "Laden Sie ChatWise von [chatwise.app](https://chatwise.app) oder führen Sie unter macOS `brew install --cask chatwise` aus.",
          "Öffnen Sie Settings, dann Providers, klicken Sie auf das Plus und wählen Sie ein Preset oder einen eigenen Anbieter ([Anleitung](https://docs.chatwise.app/custom-provider)).",
          "Tragen Sie API-Schlüssel und Endpunkt ein und rufen Sie die Modellliste ab oder ergänzen Sie Modelle von Hand.",
          "Für ein lokales Modell Ollama installieren, `ollama pull deepseek-r1` oder ein anderes Modell ausführen und den [Ollama-Anbieter](https://docs.chatwise.app/ollama) nutzen.",
          "Um die Nutzungsstatistik abzuschalten, öffnen Sie App Settings, Advanced, Privacy."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Systemanforderungen",
        content: "**ChatWise läuft unter macOS, Windows und Linux; eine Mindesthardware nennt der Hersteller nicht.**",
        items: [
          "**macOS:** Das Homebrew-Cask verlangt macOS Monterey (12) oder neuer.",
          "**Windows:** Im Release-Feed liegt ein Installer (setup.exe).",
          "**Linux:** Im Release-Feed liegen AppImage-, deb- und rpm-Dateien.",
          "**Konto:** Beim Umstieg von der alten v0-Linie müssen Sie sich neu anmelden ([Migrationsseite](https://docs.chatwise.app/migrate-to-v26)).",
          "**Lokale Modelle:** Speicher- und Grafikbedarf hängen vom Modell ab, das Sie in Ollama oder LM Studio laden."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Zwei dokumentierte Wege nutzen den eigenen Rechner: der Ollama-Anbieter und ein eigener Anbieter mit LM-Studio-Preset.**",
        items: [
          "**Ollama:** installieren, Modell laden, dann den Anbieter in ChatWise wählen.",
          "**LM Studio:** das eingebaute Preset wählen und den LM-Studio-Server starten.",
          "**Andere Server:** Jeder OpenAI- oder Anthropic-kompatible Endpunkt lässt sich ergänzen; Responses-API für eigene Anbieter kam mit 26.5.2.",
          "**Werkzeuge:** Laut [MCP-Seite](https://docs.chatwise.app/tools) ist die Werkzeugnutzung noch nicht für Ollama optimiert."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**PDF zusammenfassen:** in den Chat ziehen; bei Modellen ohne eigene PDF-Eingabe [extrahiert ChatWise den Text](https://docs.chatwise.app/documents) und sendet ihn.",
          "**Anbieter vergleichen:** im Modellmenü zwischen Cloud-Schlüssel, Copilot und lokalem Modell wechseln.",
          "**Recherche mit Websuche:** Websuche mit Tavily oder lokalem Browser einschalten.",
          "**Werkzeuge anbinden:** [MCP-Server](https://docs.chatwise.app/tools) für Browser, Datenbanken oder Notion hinzufügen.",
          "**Mit einem Ordner arbeiten:** im [Agentenmodus](https://docs.chatwise.app/agent) ein Arbeitsverzeichnis setzen und Dateien mit @ nennen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Anmeldung mit Claude Pro oder Max:** ChatWise bietet sie an, doch [laut Anthropic](https://code.claude.com/docs/en/legal-and-compliance) dürfen Drittentwickler keine Anfragen über diese Tarife leiten. Nutzen Sie für Claude einen API-Schlüssel.",
          "**Ein eingebautes Modell erwarten:** Installieren Sie zuerst Ollama oder LM Studio und laden Sie ein Modell.",
          "**MCP-Befehl nicht gefunden:** den vollständigen Pfad zum Befehl angeben ([bekannte Probleme](https://docs.chatwise.app/tools)).",
          "**Agentenmodus auf wichtige Ordner loslassen:** Er kann Befehle ausführen und Dateien ändern; arbeiten Sie zuerst auf einer Kopie.",
          "**Nur app.db sichern:** app.db, app.db-shm, app.db-wal und den Ordner files kopieren ([Backup-Doku](https://docs.chatwise.app/backup-and-export))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Wohin Ihre Daten gehen",
        content: [
          "**Laut Hersteller bleiben Ihre Daten auf dem Gerät, abgesehen von Chat-Anfragen an Ihren Modellanbieter.**"
        ],
        items: [
          "API-Schlüssel liegen in einer lokalen SQLite-Datenbank; laut [Datenschutzerklärung](https://chatwise.app/privacy) sind sie gehasht, aber nicht verschlüsselt und gehen nur an den KI-Anbieter.",
          "Anonyme Nutzungsstatistiken wie Modellname, Bildschirmgröße und Gerätesprache werden gesendet, sofern Sie nicht widersprechen ([Datenschutzerklärung](https://chatwise.app/privacy)).",
          "Konto-, Zahlungs- und Lizenzdaten werden laut [DPA](https://chatwise.app/legal/dpa) auf Servern des Herstellers verarbeitet; dort ist Umida Inc. aus Delaware genannt.",
          "Eine optionale Weiterleitungsadresse unter ai-proxy.chatwise.app reicht Anfragen an einige Anbieter durch; laut [Proxy-Seite](https://docs.chatwise.app/proxy) sammelt sie keine Daten."
        ],
        callouts: [
          {
            type: "note",
            text: "Ihre Verantwortung: Chats und Dateien können personenbezogene Daten anderer enthalten, und ein Cloud-Anbieter verarbeitet Gesendetes nach eigenen Bedingungen. Dies ist keine Rechtsberatung."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Tarife und Preise",
        content: [
          "**Die [Preisseite](https://chatwise.app/pricing) des Herstellers lieferte am 1. Januar 2027 einen Serverfehler, daher nennt diese Rezension keinen Preis.**"
        ],
        items: [
          "Die [DPA](https://chatwise.app/legal/dpa) führt Lizenzschlüssel, Abostatus und Stripe-Zahlungsdaten auf, was auf eine kostenpflichtige Lizenz oder ein Abo hindeutet.",
          "Die Modellnutzung mit eigenem API-Schlüssel rechnet der jeweilige Anbieter ab, nicht ChatWise.",
          "Prüfen Sie vor dem Kauf Tarife, Testphase und Erstattung auf der Preisseite."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es sich eignet",
        items: [
          "**Menschen, die mehrere KI-Anbieter nutzen** und eine Desktop-App dafür möchten, mit eigenen API-Schlüsseln oder bestehenden Abonnements, laut Hersteller.",
          "**Menschen, die bereits Ollama oder LM Studio betreiben** und über die dokumentierten Anbieter eine Chat-App darauf ausprobieren möchten.",
          "**Menschen, denen der Speicherort ihrer Chats wichtig ist** und die die Aussage des Herstellers akzeptieren, dass Chatdaten auf dem Gerät bleiben, mit den genannten Vorbehalten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "ChatWise im Vergleich zu Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "ChatWise",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Preis nicht lesbar / Closed Source",
            Hauptunterschied: "Eigene Schlüssel, Copilot, Ollama, eigene Anbieter"
          },
          {
            App: "[Witsy](/de/power-local-llm/witsy-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Als kostenlos gelistet / AGPL 3.0",
            Hauptunterschied: "Quelloffener Client für Ollama, LM Studio, Cloud-Anbieter"
          },
          {
            App: "[Msty](/de/power-local-llm/msty-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Als Freemium gelistet / geschlossen",
            Hauptunterschied: "Desktop-Chat mit eigener Engine und externen Anbietern"
          },
          {
            App: "[Jan](/de/power-local-llm/jan-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Als kostenlos gelistet / Apache 2.0 (Variante)",
            Hauptunterschied: "Quelloffene Chat-App mit eingebauter Engine"
          },
          {
            App: "[LM Studio](/de/power-local-llm/lm-studio-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Als kostenlos gelistet / proprietär",
            Hauptunterschied: "Modellsuche, Chat und lokaler Server in einer App"
          }
        ],
        note: "Diese Apps überschneiden sich, unterscheiden sich aber in Engine, Lizenz und Plattformen; sie sind Nachbarn, keine Ersatzlösungen. Prüfen Sie Preis, Lizenz und Plattformen jeweils auf der eigenen Seite."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Führt ChatWise selbst Modelle aus?",
            a: "Nein, es ist ein Chat-Client. Das Modell läuft in Ollama, LM Studio oder bei einem Cloud-Anbieter, den Sie verbinden."
          },
          {
            q: "Wie nutze ich Ollama mit ChatWise?",
            a: "Ollama installieren, ein Modell wie deepseek-r1 laden und in ChatWise den Ollama-Anbieter wählen."
          },
          {
            q: "Wo liegt mein Chatverlauf?",
            a: "Laut Backup-Doku am Mac unter Library/Application Support/app.chatwise, unter Windows in %APPDATA%\\app.chatwise."
          },
          {
            q: "Sendet ChatWise Daten an den Hersteller?",
            a: "Anonyme Nutzungsstatistiken, solange Sie nicht widersprechen; Konto- und Lizenzdaten werden auf Herstellerservern verarbeitet. Chat-Anfragen gehen an Ihren Anbieter."
          },
          {
            q: "Was kostet ChatWise?",
            a: "Die Preisseite lieferte am 1. Januar 2027 einen Serverfehler; prüfen Sie sie vor dem Kauf. Cloud-Modelle rechnet der Anbieter ab."
          },
          {
            q: "Ist ChatWise Open Source?",
            a: "Nein. Das GitHub-Repository des Herstellers enthält Releases und eine README, aber keinen Quellcode."
          },
          {
            q: "Wird ChatWise noch aktualisiert?",
            a: "Die neueste Version im Feed ist 26.9.1 vom 23. September 2026, älter als drei Monate. Prüfen Sie den Feed auf neuere Builds."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "ChatWise passt, wenn Sie eine Desktop-App für mehrere KI-Anbieter und daneben ein lokales Modell möchten. Die größte Stärke sind die vielen Anschlusswege: eigene Schlüssel, GitHub Copilot, Ollama, LM Studio und kompatible Server.",
          "Abzuwägen ist: Es bringt kein Modell mit, ist Closed Source, ein Preis war nicht lesbar, gespeicherte Schlüssel sind laut Datenschutzerklärung nicht verschlüsselt, und die neueste Version stammt vom 23. September 2026."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Startseite von ChatWise](https://chatwise.app) — Funktionen und Speicherangabe.",
          "[Release-Feed](https://releases.chatwise.app/releases) — Version 26.9.1, Daten, Änderungen und Dateien.",
          "Doku zu [Ollama](https://docs.chatwise.app/ollama) und [Custom Provider](https://docs.chatwise.app/custom-provider) — lokale Wege.",
          "Doku zu [MCP](https://docs.chatwise.app/tools), [Agent](https://docs.chatwise.app/agent) und [Dokumenten](https://docs.chatwise.app/documents) — Funktionen und Grenzen.",
          "Doku zu [Backup](https://docs.chatwise.app/backup-and-export), [Proxy](https://docs.chatwise.app/proxy) und [v26](https://docs.chatwise.app/migrate-to-v26) — Datenordner und Versionen.",
          "[Datenschutzerklärung](https://chatwise.app/privacy) und [DPA](https://chatwise.app/legal/dpa) — Schlüssel, Statistik, Betreiber.",
          "[Homebrew-Cask](https://formulae.brew.sh/cask/chatwise) — macOS-Anforderung.",
          "[Anthropic: Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) — Claude-Tarife in Drittanbieter-Apps.",
          "[Preisseite](https://chatwise.app/pricing) — Serverfehler am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — die Laufzeitumgebung, mit der die Doku des Herstellers verbindet.",
          "[Witsy-Rezension](/de/power-local-llm/witsy-review) — ein quelloffener Desktop-Client für Ollama und Cloud-Anbieter.",
          "[Msty-Rezension](/de/power-local-llm/msty-review) — eine Desktop-Chat-App mit eigener Engine.",
          "[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — die App hinter dem Preset auf der Seite „Custom Provider“.",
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
    theme: "Easiest Desktop Apps",
    heroImage: "/images/chatwise-review-hero-es.webp",
    title: "Reseña de ChatWise: claves API, Copilot y Ollama juntos",
    seoTitle: "Reseña de ChatWise: claves API, Copilot y Ollama",
    intro: "ChatWise es una app de chat de escritorio que reúne en una ventana tus claves API, tus suscripciones y servidores de modelos locales. Esta reseña cubre instalación, modelos locales, uso, errores comunes, privacidad, precio y alternativas, a partir del sitio, la documentación y el canal de versiones del desarrollador.",
    metaDescription: "Reseña de ChatWise: chat de escritorio con tus claves API, GitHub Copilot, Ollama y LM Studio, con chats en tu equipo según el desarrollador.",
    twitterDescription: "Reseña de ChatWise: chat de escritorio con tus claves API, GitHub Copilot, Ollama y LM Studio, con chats en tu equipo según el desarrollador.",
    audience: "Personas que quieren una app de chat de escritorio para varios proveedores de IA y desean saber antes de instalar qué partes de ChatWise, según su fabricante, se quedan en el dispositivo, cuáles envían solicitudes a un proveedor y cómo se conecta un modelo de su propio equipo.",
    readTime: "9 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Reseña de ChatWise",
    targetKeywords: [
      "reseña chatwise",
      "chatwise ollama",
      "chatwise lm studio",
      "chatwise privacidad",
      "chatwise modelos locales",
      "chatwise proveedor personalizado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ChatWise es una app de chat de escritorio para Mac, Windows y Linux que reúne tus claves API, GitHub Copilot, Ollama y LM Studio en una sola ventana.** Según el desarrollador, los chats se guardan en tu equipo y solo las peticiones de chat van al proveedor que elijas. La versión más reciente es la 26.9.1 del 23 de septiembre de 2026.",
    quickAnswerTop: {
      es: {
        question: "¿Puede ChatWise chatear con un modelo que corre en mi propio equipo?",
        answer: "Sí, según la documentación del desarrollador: con el proveedor Ollama o con un proveedor personalizado que trae un preajuste de LM Studio.",
        bullets: [
          "El modelo se ejecuta en Ollama o LM Studio, no en ChatWise; instala antes uno de ellos.",
          "Según el desarrollador, los datos se quedan en el equipo salvo las peticiones a tu proveedor.",
          "Las estadísticas de uso anónimas están activas hasta que las desactives.",
          "Un modelo en la nube recibe lo que envías; revisa sus condiciones. Esto no es asesoramiento legal."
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
        label: "Conseguir ChatWise",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace ChatWise",
        anchor: "what-is-chatwise"
      },
      {
        label: "Instalar y configurar ChatWise",
        anchor: "setup"
      },
      {
        label: "Requisitos del sistema",
        anchor: "requirements"
      },
      {
        label: "Soporte de modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ChatWise es una app de chat de escritorio para Mac, Windows y Linux que conecta tus claves API, GitHub Copilot, Ollama y LM Studio y, según el desarrollador, guarda los chats en tu equipo."
          },
          {
            type: "plain-terms",
            text: "ChatWise no incluye ningún modelo. Según el fabricante, añades tus propias claves API o suscripciones existentes, o la apuntas a un servidor local como Ollama o LM Studio, y tus chats quedan en una base de datos de tu ordenador."
          }
        ],
        items: [
          "Lo destacado: una app para tus claves API, GitHub Copilot, Ollama y cualquier servidor compatible con OpenAI o Anthropic.",
          "Funciones: chat con PDF, imágenes, audio y texto, búsqueda web, artefactos, herramientas MCP y modo agente.",
          "Plataformas: el canal de versiones incluye archivos para macOS, Windows y Linux.",
          "Versión: 26.9.1 del 23 de septiembre de 2026 en el canal; el botón de la portada aún mostraba 26.4.0.",
          "Licencia: código cerrado; el repositorio de GitHub contiene versiones y un README.",
          "Precio: sin cifra, porque la página de precios devolvía un error del servidor."
        ],
        callouts: [
          {
            type: "warning",
            text: "Sin versiones desde el 23 de septiembre de 2026: la más reciente del canal, la 26.9.1, tiene más de tres meses. Comprueba si hay una más nueva antes de depender de ella."
          },
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado ChatWise. Lo dicho sobre almacenamiento y privacidad es afirmación del desarrollador."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir ChatWise",
        content: [
          "**ChatWise se descarga para escritorio en macOS, Windows y Linux.** Para modelos locales instala además Ollama o LM Studio."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[chatwise.app](https://chatwise.app)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[docs.chatwise.app](https://docs.chatwise.app)"
          },
          {
            Elemento: "Página del proveedor Ollama",
            Enlace: "[documentación](https://docs.chatwise.app/ollama)"
          },
          {
            Elemento: "Página Custom Provider",
            Enlace: "[documentación](https://docs.chatwise.app/custom-provider)"
          },
          {
            Elemento: "Canal de versiones",
            Enlace: "[releases.chatwise.app](https://releases.chatwise.app/releases)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[política de privacidad](https://chatwise.app/privacy)"
          },
          {
            Elemento: "Acuerdo de tratamiento de datos",
            Enlace: "[DPA](https://chatwise.app/legal/dpa)"
          },
          {
            Elemento: "Precios",
            Enlace: "[chatwise.app/pricing](https://chatwise.app/pricing)"
          }
        ],
        note: "El 1 de enero de 2027 el botón de la portada mostraba 26.4.0, mientras el [canal de versiones](https://releases.chatwise.app/releases) listaba la 26.9.1 del 23 de septiembre de 2026. Homebrew ofrece esa misma versión con el [cask chatwise](https://formulae.brew.sh/cask/chatwise)."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "ChatWise"
        ],
        rows: [
          {
            Atributo: "Versión",
            ChatWise: "26.9.1 (canal de versiones)"
          },
          {
            Atributo: "Última actualización",
            ChatWise: "23 de septiembre de 2026"
          },
          {
            Atributo: "Licencia",
            ChatWise: "Código cerrado"
          },
          {
            Atributo: "Plataformas",
            ChatWise: "macOS, Windows, Linux"
          },
          {
            Atributo: "Procesamiento",
            ChatWise: "Híbrido: modelos locales o en la nube"
          },
          {
            Atributo: "Modelos locales",
            ChatWise: "Proveedor Ollama, preajuste LM Studio"
          },
          {
            Atributo: "Precio",
            ChatWise: "No legible el 1 de enero de 2027"
          },
          {
            Atributo: "Fabricante",
            ChatWise: "Umida Inc., Delaware (según el DPA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-chatwise",
        title: "Qué hace ChatWise",
        content: [
          "**ChatWise es un cliente de chat: se conecta a modelos y no incluye ninguno.** La portada cita GPT-4, Claude y Gemini y menciona chat con audio, PDF, imágenes y texto, búsqueda web con Tavily o un navegador local, artefactos y herramientas MCP.",
          "Desde la versión 26.3.0 la app de escritorio usa Electron y numera las versiones como año.mes.compilación ([página de migración](https://docs.chatwise.app/migrate-to-v26)). Un [modo agente](https://docs.chatwise.app/agent) añade herramientas para leer, escribir y editar archivos y ejecutar comandos.",
          "Esta reseña trata las funciones de chat y lo que puede usar un modelo en tu equipo. La cuenta y la licencia quedan fuera."
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar ChatWise",
        content: "**Instala la app, añade un proveedor y elige un modelo.**",
        numberedItems: [
          "Descarga ChatWise de [chatwise.app](https://chatwise.app) o, en macOS, ejecuta `brew install --cask chatwise`.",
          "Abre Settings, luego Providers, pulsa el signo más y elige un preajuste o un proveedor personalizado ([guía](https://docs.chatwise.app/custom-provider)).",
          "Introduce la clave API y la dirección, y obtén la lista de modelos o añádelos a mano.",
          "Para un modelo local, instala Ollama, ejecuta `ollama pull deepseek-r1` u otro modelo y usa el [proveedor Ollama](https://docs.chatwise.app/ollama).",
          "Para quitar las estadísticas de uso, abre App Settings, Advanced, Privacy."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos del sistema",
        content: "**ChatWise funciona en macOS, Windows y Linux; el desarrollador no indica un mínimo de hardware.**",
        items: [
          "**macOS:** el cask de Homebrew exige macOS Monterey (12) o posterior.",
          "**Windows:** el canal de versiones incluye un instalador (setup.exe).",
          "**Linux:** el canal incluye archivos AppImage, deb y rpm.",
          "**Cuenta:** al pasar desde la antigua línea v0 hay que iniciar sesión de nuevo ([migración](https://docs.chatwise.app/migrate-to-v26)).",
          "**Modelos locales:** la memoria y la gráfica necesarias dependen del modelo que cargues en Ollama o LM Studio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Soporte de modelos locales",
        content: "**Dos vías documentadas usan tu equipo: el proveedor Ollama y un proveedor personalizado con preajuste de LM Studio.**",
        items: [
          "**Ollama:** instálalo, descarga un modelo y elige el proveedor en ChatWise.",
          "**LM Studio:** elige el preajuste incluido y arranca el servidor de LM Studio.",
          "**Otros servidores:** se puede añadir cualquier dirección compatible con OpenAI o Anthropic; la API Responses para proveedores personalizados llegó en 26.5.2.",
          "**Herramientas:** según la [página MCP](https://docs.chatwise.app/tools), el uso de herramientas aún no está optimizado para Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Resumir un PDF:** arrástralo al chat; con modelos sin lectura de PDF nativa, ChatWise [extrae el texto](https://docs.chatwise.app/documents) y lo envía.",
          "**Comparar proveedores:** cambia en el selector entre una clave en la nube, Copilot y un modelo local.",
          "**Investigar en la web:** activa la búsqueda con Tavily o un navegador local.",
          "**Conectar herramientas:** añade [servidores MCP](https://docs.chatwise.app/tools) para navegadores, bases de datos o Notion.",
          "**Trabajar con una carpeta:** fija un directorio en [modo agente](https://docs.chatwise.app/agent) y menciona archivos con @."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Entrar con un plan Claude Pro o Max:** ChatWise lo ofrece, pero [según Anthropic](https://code.claude.com/docs/en/legal-and-compliance) los desarrolladores externos no pueden enviar peticiones por esos planes. Usa una clave API para Claude.",
          "**Esperar un modelo incluido:** instala antes Ollama o LM Studio y descarga un modelo.",
          "**Comando MCP no encontrado:** indica la ruta completa ([problemas conocidos](https://docs.chatwise.app/tools)).",
          "**Usar el modo agente en una carpeta importante:** puede ejecutar comandos y cambiar archivos; trabaja antes sobre una copia.",
          "**Copiar solo app.db:** copia app.db, app.db-shm, app.db-wal y la carpeta files ([documentación](https://docs.chatwise.app/backup-and-export))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Adónde van tus datos",
        content: [
          "**Según el desarrollador, tus datos se quedan en tu equipo, salvo las peticiones de chat a tu proveedor de modelos.**"
        ],
        items: [
          "Las claves API se guardan en una base SQLite local; según la [política de privacidad](https://chatwise.app/privacy) están con hash pero sin cifrar, y solo se envían al proveedor de IA.",
          "Se envían estadísticas anónimas (nombre del modelo, tamaño de pantalla, idioma del equipo) salvo que las desactives ([política](https://chatwise.app/privacy)).",
          "Los datos de cuenta, pago y licencia se tratan en servidores del desarrollador según el [DPA](https://chatwise.app/legal/dpa), que nombra a Umida Inc., de Delaware.",
          "Una dirección de reenvío opcional, ai-proxy.chatwise.app, pasa peticiones a algunos proveedores; la [página del proxy](https://docs.chatwise.app/proxy) dice que no recoge datos."
        ],
        callouts: [
          {
            type: "note",
            text: "Tu responsabilidad: los chats y archivos pueden contener datos personales de otros, y un proveedor en la nube trata lo que envías según sus condiciones. Esto no es asesoramiento legal."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Planes y precios",
        content: [
          "**La [página de precios](https://chatwise.app/pricing) devolvía un error del servidor el 1 de enero de 2027, así que esta reseña no da precios.**"
        ],
        items: [
          "El [DPA](https://chatwise.app/legal/dpa) menciona claves de licencia, estado de suscripción y datos de pago de Stripe, lo que apunta a una licencia o suscripción de pago.",
          "El uso de un modelo con tu clave API lo cobra ese proveedor, no ChatWise.",
          "Revisa planes, prueba y reembolsos en la página de precios antes de comprar."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Personas que usan varios proveedores de IA** y quieren una sola app de escritorio para ellos, con sus propias claves API o suscripciones existentes, según el fabricante.",
          "**Personas que ya usan Ollama o LM Studio** y quieren probar una app de chat encima mediante los proveedores documentados.",
          "**Personas a las que les importa dónde se guardan los chats** y aceptan la afirmación del fabricante de que los datos de chat se quedan en el dispositivo, con las salvedades indicadas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "ChatWise frente a alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "ChatWise",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Precio no legible / código cerrado",
            "Diferencia clave": "Tus claves, Copilot, Ollama, proveedores propios"
          },
          {
            App: "[Witsy](/es/power-local-llm/witsy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Listado como gratis / AGPL 3.0",
            "Diferencia clave": "Cliente de código abierto para Ollama, LM Studio y la nube"
          },
          {
            App: "[Msty](/es/power-local-llm/msty-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Listado como freemium / cerrado",
            "Diferencia clave": "Chat de escritorio con motor propio y proveedores externos"
          },
          {
            App: "[Jan](/es/power-local-llm/jan-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Listado como gratis / Apache 2.0 (variante)",
            "Diferencia clave": "App de chat de código abierto con motor integrado"
          },
          {
            App: "[LM Studio](/es/power-local-llm/lm-studio-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Listado como gratis / propietario",
            "Diferencia clave": "Explorador de modelos, chat y servidor local en una app"
          }
        ],
        note: "Estas apps se solapan, pero difieren en motor, licencia y plataformas, así que son vecinas y no sustitutas directas. Comprueba el precio, la licencia y las plataformas actuales de cada una en su propia página."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿ChatWise ejecuta modelos por sí mismo?",
            a: "No, es un cliente de chat. El modelo corre en Ollama, LM Studio o en el proveedor en la nube que conectes."
          },
          {
            q: "¿Cómo uso Ollama con ChatWise?",
            a: "Instala Ollama, descarga un modelo como deepseek-r1 y elige el proveedor Ollama en ChatWise."
          },
          {
            q: "¿Dónde se guarda mi historial?",
            a: "Según la documentación de copias: en Mac en Library/Application Support/app.chatwise y en Windows en %APPDATA%\\app.chatwise."
          },
          {
            q: "¿ChatWise envía datos al desarrollador?",
            a: "Estadísticas anónimas salvo que las desactives; los datos de cuenta y licencia se tratan en sus servidores. Las peticiones de chat van al proveedor que elijas."
          },
          {
            q: "¿Cuánto cuesta ChatWise?",
            a: "La página de precios daba un error el 1 de enero de 2027; revísala antes de comprar. Los modelos en la nube los cobra su proveedor."
          },
          {
            q: "¿ChatWise es de código abierto?",
            a: "No. El repositorio de GitHub contiene versiones y un README, sin código fuente."
          },
          {
            q: "¿ChatWise se sigue actualizando?",
            a: "La versión más reciente del canal es la 26.9.1 del 23 de septiembre de 2026, con más de tres meses. Consulta el canal por si hay otra."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "ChatWise encaja si quieres una app de escritorio para varios proveedores de IA y un modelo local junto a ellos. Su punto fuerte es la variedad de conexiones: tus claves, GitHub Copilot, Ollama, LM Studio y servidores compatibles.",
          "A sopesar: no incluye modelo, es de código cerrado, no se pudo leer el precio, las claves guardadas no van cifradas según la política de privacidad y la última versión es del 23 de septiembre de 2026."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Portada de ChatWise](https://chatwise.app) — funciones y almacenamiento.",
          "[Canal de versiones](https://releases.chatwise.app/releases) — versión 26.9.1, fechas, cambios y archivos.",
          "Documentación de [Ollama](https://docs.chatwise.app/ollama) y [Custom Provider](https://docs.chatwise.app/custom-provider) — vías locales.",
          "Documentación de [MCP](https://docs.chatwise.app/tools), [Agent](https://docs.chatwise.app/agent) y [Documentos](https://docs.chatwise.app/documents) — funciones y límites.",
          "Documentación de [copias](https://docs.chatwise.app/backup-and-export), [proxy](https://docs.chatwise.app/proxy) y [v26](https://docs.chatwise.app/migrate-to-v26) — carpetas y versiones.",
          "[Privacidad](https://chatwise.app/privacy) y [DPA](https://chatwise.app/legal/dpa) — claves, estadísticas y operador.",
          "[Cask de Homebrew](https://formulae.brew.sh/cask/chatwise) — requisito de macOS.",
          "[Anthropic: Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) — planes Claude en apps de terceros.",
          "[Página de precios](https://chatwise.app/pricing) — error del servidor el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el entorno al que se conecta la documentación del fabricante.",
          "[Reseña de Witsy](/es/power-local-llm/witsy-review) — un cliente de escritorio de código abierto para Ollama y proveedores en la nube.",
          "[Reseña de Msty](/es/power-local-llm/msty-review) — una app de chat de escritorio con motor propio.",
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — la app detrás del preajuste de la página Custom Provider.",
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
    theme: "Easiest Desktop Apps",
    heroImage: "/images/chatwise-review-hero-fr.webp",
    title: "Avis ChatWise : clés API, Copilot et Ollama dans une appli",
    seoTitle: "Avis ChatWise : clés API, Copilot et Ollama réunis",
    intro: "ChatWise est une application de chat de bureau qui réunit vos clés API, vos abonnements et des serveurs de modèles locaux dans une fenêtre. Cet avis couvre l’installation, les modèles locaux, l’usage, les erreurs courantes, la confidentialité, le prix et les alternatives, d’après le site, la documentation et le flux de versions de l’éditeur.",
    metaDescription: "Avis ChatWise : chat de bureau avec vos clés API, GitHub Copilot, Ollama et LM Studio, discussions stockées en local selon l’éditeur. Installation.",
    twitterDescription: "Avis ChatWise : chat de bureau avec vos clés API, GitHub Copilot, Ollama et LM Studio, discussions stockées en local selon l’éditeur. Installation.",
    audience: "Personnes qui veulent une application de chat de bureau pour plusieurs fournisseurs d’IA et souhaitent savoir avant l’installation quelles parties de ChatWise, selon son éditeur, restent sur l’appareil, lesquelles envoient des requêtes à un fournisseur, et comment connecter un modèle de leur propre machine.",
    readTime: "9 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Test de ChatWise",
    targetKeywords: [
      "test chatwise",
      "chatwise ollama",
      "chatwise lm studio",
      "chatwise confidentialité",
      "chatwise modèles locaux",
      "chatwise fournisseur personnalisé"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ChatWise est une application de chat de bureau pour Mac, Windows et Linux qui réunit vos clés API, GitHub Copilot, Ollama et LM Studio dans une seule fenêtre.** Selon l’éditeur, les discussions restent sur votre ordinateur et seules les requêtes de chat vont au fournisseur choisi. La version la plus récente est la 26.9.1 du 23 septembre 2026.",
    quickAnswerTop: {
      fr: {
        question: "ChatWise peut-il discuter avec un modèle qui tourne sur mon ordinateur ?",
        answer: "Oui, selon la documentation de l’éditeur : via le fournisseur Ollama ou un fournisseur personnalisé doté d’un préréglage LM Studio.",
        bullets: [
          "Le modèle tourne dans Ollama ou LM Studio, pas dans ChatWise : installez d’abord l’un des deux.",
          "Selon l’éditeur, les données restent sur l’appareil, hormis les requêtes à votre fournisseur.",
          "Les statistiques d’usage anonymes sont actives tant que vous ne les désactivez pas.",
          "Un modèle cloud reçoit ce que vous lui envoyez ; lisez ses conditions. Ceci n’est pas un conseil juridique."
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
        label: "Obtenir ChatWise",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait ChatWise",
        anchor: "what-is-chatwise"
      },
      {
        label: "Installer et configurer ChatWise",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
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
        label: "Pour qui",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ChatWise est une appli de chat de bureau pour Mac, Windows et Linux qui relie vos clés API, GitHub Copilot, Ollama et LM Studio et garde, selon l’éditeur, vos discussions sur l’appareil."
          },
          {
            type: "plain-terms",
            text: "ChatWise n’inclut aucun modèle. Selon l’éditeur, vous ajoutez vos propres clés API ou abonnements existants, ou vous la dirigez vers un serveur local comme Ollama ou LM Studio, et vos chats restent dans une base de données sur votre ordinateur."
          }
        ],
        items: [
          "Point fort : une seule appli pour vos clés API, GitHub Copilot, Ollama et tout serveur compatible OpenAI ou Anthropic.",
          "Fonctions : chat avec PDF, images, audio et fichiers texte, recherche web, artefacts, outils MCP et mode agent.",
          "Plateformes : des fichiers macOS, Windows et Linux figurent dans le flux de versions.",
          "Version : 26.9.1 du 23 septembre 2026 dans le flux ; le bouton de la page d’accueil affichait encore 26.4.0.",
          "Licence : code fermé ; le dépôt GitHub contient les versions et un README.",
          "Prix : aucun chiffre ici, la page tarifaire renvoyant une erreur serveur."
        ],
        callouts: [
          {
            type: "warning",
            text: "Aucune version depuis le 23 septembre 2026 : la plus récente du flux, la 26.9.1, date de plus de trois mois. Vérifiez s’il en existe une plus récente avant de vous y fier."
          },
          {
            type: "note",
            text: "Non testé par nous : PromptQuorum n’a ni installé ni exécuté ChatWise. Les affirmations sur le stockage et la confidentialité sont celles de l’éditeur."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir ChatWise",
        content: [
          "**ChatWise se télécharge sur ordinateur, pour macOS, Windows et Linux.** Pour les modèles locaux, installez aussi Ollama ou LM Studio."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[chatwise.app](https://chatwise.app)"
          },
          {
            "Élément": "Documentation",
            Lien: "[docs.chatwise.app](https://docs.chatwise.app)"
          },
          {
            "Élément": "Page du fournisseur Ollama",
            Lien: "[documentation](https://docs.chatwise.app/ollama)"
          },
          {
            "Élément": "Page Custom Provider",
            Lien: "[documentation](https://docs.chatwise.app/custom-provider)"
          },
          {
            "Élément": "Flux de versions",
            Lien: "[releases.chatwise.app](https://releases.chatwise.app/releases)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[politique de confidentialité](https://chatwise.app/privacy)"
          },
          {
            "Élément": "Accord de traitement des données",
            Lien: "[DPA](https://chatwise.app/legal/dpa)"
          },
          {
            "Élément": "Tarifs",
            Lien: "[chatwise.app/pricing](https://chatwise.app/pricing)"
          }
        ],
        note: "Le 1er janvier 2027, le bouton de la page d’accueil affichait 26.4.0, alors que le [flux de versions](https://releases.chatwise.app/releases) listait la 26.9.1 du 23 septembre 2026. Homebrew propose la même version avec le [cask chatwise](https://formulae.brew.sh/cask/chatwise)."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "ChatWise"
        ],
        rows: [
          {
            Attribut: "Version",
            ChatWise: "26.9.1 (flux de versions)"
          },
          {
            Attribut: "Dernière mise à jour",
            ChatWise: "23 septembre 2026"
          },
          {
            Attribut: "Licence",
            ChatWise: "Code fermé"
          },
          {
            Attribut: "Plateformes",
            ChatWise: "macOS, Windows, Linux"
          },
          {
            Attribut: "Traitement",
            ChatWise: "Hybride : modèles locaux ou cloud"
          },
          {
            Attribut: "Modèles locaux",
            ChatWise: "Fournisseur Ollama, préréglage LM Studio"
          },
          {
            Attribut: "Prix",
            ChatWise: "Illisible le 1er janvier 2027"
          },
          {
            Attribut: "Éditeur",
            ChatWise: "Umida Inc., Delaware (selon le DPA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-chatwise",
        title: "Ce que fait ChatWise",
        content: [
          "**ChatWise est un client de chat : il se connecte à des modèles et n’en fournit aucun.** La page d’accueil cite GPT-4, Claude et Gemini et mentionne le chat avec audio, PDF, images et textes, la recherche web via Tavily ou un navigateur local, des artefacts et des outils MCP.",
          "Depuis la version 26.3.0, l’application de bureau repose sur Electron et utilise des numéros année.mois.build ([page de migration](https://docs.chatwise.app/migrate-to-v26)). Un [mode agent](https://docs.chatwise.app/agent) ajoute des outils pour lire, écrire et modifier des fichiers et lancer des commandes.",
          "Cet avis porte sur le chat et sur ce qui peut fonctionner avec un modèle sur votre ordinateur. Les fonctions de compte et de licence sont hors sujet."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer ChatWise",
        content: "**Installez l’application, ajoutez un fournisseur, puis choisissez un modèle.**",
        numberedItems: [
          "Téléchargez ChatWise sur [chatwise.app](https://chatwise.app) ou, sous macOS, lancez `brew install --cask chatwise`.",
          "Ouvrez Settings, puis Providers, cliquez sur le plus et choisissez un préréglage ou un fournisseur personnalisé ([guide](https://docs.chatwise.app/custom-provider)).",
          "Saisissez la clé API et l’adresse, puis récupérez la liste des modèles ou ajoutez-les à la main.",
          "Pour un modèle local, installez Ollama, lancez `ollama pull deepseek-r1` ou un autre modèle, puis utilisez le [fournisseur Ollama](https://docs.chatwise.app/ollama).",
          "Pour couper les statistiques d’usage, ouvrez App Settings, Advanced, Privacy."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        content: "**ChatWise fonctionne sous macOS, Windows et Linux ; l’éditeur n’indique aucun minimum matériel.**",
        items: [
          "**macOS :** le cask Homebrew exige macOS Monterey (12) ou ultérieur.",
          "**Windows :** un installateur (setup.exe) figure dans le flux de versions.",
          "**Linux :** des fichiers AppImage, deb et rpm figurent dans le flux.",
          "**Compte :** le passage depuis l’ancienne ligne v0 oblige à se reconnecter ([page de migration](https://docs.chatwise.app/migrate-to-v26)).",
          "**Modèles locaux :** les besoins en mémoire et en carte graphique dépendent du modèle chargé dans Ollama ou LM Studio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**Deux voies documentées utilisent votre ordinateur : le fournisseur Ollama et un fournisseur personnalisé avec préréglage LM Studio.**",
        items: [
          "**Ollama :** installez-le, téléchargez un modèle, puis choisissez le fournisseur dans ChatWise.",
          "**LM Studio :** choisissez le préréglage intégré et démarrez le serveur LM Studio.",
          "**Autres serveurs :** toute adresse compatible OpenAI ou Anthropic peut être ajoutée ; l’API Responses pour les fournisseurs personnalisés est arrivée en 26.5.2.",
          "**Outils :** selon la [page MCP](https://docs.chatwise.app/tools), l’usage des outils n’est pas encore optimisé pour Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Résumer un PDF :** glissez-le dans le chat ; pour les modèles sans lecture PDF native, ChatWise [extrait le texte](https://docs.chatwise.app/documents) et l’envoie.",
          "**Comparer des fournisseurs :** passez d’une clé cloud à Copilot ou à un modèle local dans le sélecteur.",
          "**Chercher sur le web :** activez la recherche avec Tavily ou un navigateur local.",
          "**Relier des outils :** ajoutez des [serveurs MCP](https://docs.chatwise.app/tools) pour navigateurs, bases de données ou Notion.",
          "**Travailler sur un dossier :** définissez un répertoire en [mode agent](https://docs.chatwise.app/agent) et citez les fichiers avec @."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Se connecter avec un abonnement Claude Pro ou Max :** ChatWise le propose, mais [Anthropic indique](https://code.claude.com/docs/en/legal-and-compliance) que des développeurs tiers ne peuvent pas faire passer des requêtes par ces abonnements. Utilisez une clé API pour Claude.",
          "**Attendre un modèle intégré :** installez d’abord Ollama ou LM Studio et téléchargez un modèle.",
          "**Commande MCP introuvable :** indiquez le chemin complet ([problèmes connus](https://docs.chatwise.app/tools)).",
          "**Lancer le mode agent sur un dossier important :** il peut exécuter des commandes et modifier des fichiers ; travaillez d’abord sur une copie.",
          "**Ne sauvegarder que app.db :** copiez app.db, app.db-shm, app.db-wal et le dossier files ([documentation](https://docs.chatwise.app/backup-and-export))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Où vont vos données",
        content: [
          "**Selon l’éditeur, vos données restent sur votre appareil, hormis les requêtes de chat vers votre fournisseur de modèle.**"
        ],
        items: [
          "Les clés API sont dans une base SQLite locale ; d’après la [politique de confidentialité](https://chatwise.app/privacy), elles sont hachées mais non chiffrées, et envoyées au seul fournisseur d’IA.",
          "Des statistiques anonymes (nom du modèle, taille d’écran, langue de l’appareil) sont envoyées sauf opposition ([politique](https://chatwise.app/privacy)).",
          "Les données de compte, de paiement et de licence sont traitées sur les serveurs de l’éditeur selon le [DPA](https://chatwise.app/legal/dpa), qui nomme Umida Inc., société du Delaware.",
          "Une adresse de relais facultative, ai-proxy.chatwise.app, transmet les requêtes à certains fournisseurs ; la [page proxy](https://docs.chatwise.app/proxy) dit qu’elle ne collecte rien."
        ],
        callouts: [
          {
            type: "note",
            text: "Votre responsabilité : discussions et fichiers peuvent contenir des données personnelles de tiers, et un fournisseur cloud traite ce que vous envoyez selon ses conditions. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Offres et prix",
        content: [
          "**La [page tarifaire](https://chatwise.app/pricing) renvoyait une erreur serveur le 1er janvier 2027 : cet avis ne donne donc aucun prix.**"
        ],
        items: [
          "Le [DPA](https://chatwise.app/legal/dpa) mentionne clés de licence, statut d’abonnement et données de paiement Stripe, ce qui suggère une licence ou un abonnement payant.",
          "L’usage d’un modèle avec votre clé API est facturé par ce fournisseur, pas par ChatWise.",
          "Vérifiez offres, essai et remboursement sur la page tarifaire avant d’acheter."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les personnes qui utilisent plusieurs fournisseurs d’IA** et veulent une seule application de bureau pour eux, avec leurs propres clés API ou abonnements existants, selon l’éditeur.",
          "**Les personnes qui font déjà tourner Ollama ou LM Studio** et veulent essayer une application de chat par-dessus via les fournisseurs documentés.",
          "**Les personnes soucieuses du lieu de stockage de leurs chats** et qui acceptent l’affirmation de l’éditeur selon laquelle les données de chat restent sur l’appareil, avec les réserves ci-dessus."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "ChatWise face aux alternatives",
        columns: [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            App: "ChatWise",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Prix illisible / code fermé",
            "Différence clé": "Vos clés, Copilot, Ollama, fournisseurs perso"
          },
          {
            App: "[Witsy](/fr/power-local-llm/witsy-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Listé gratuit / AGPL 3.0",
            "Différence clé": "Client open source pour Ollama, LM Studio et le cloud"
          },
          {
            App: "[Msty](/fr/power-local-llm/msty-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Listé freemium / fermé",
            "Différence clé": "Chat de bureau avec moteur propre et fournisseurs externes"
          },
          {
            App: "[Jan](/fr/power-local-llm/jan-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Listé gratuit / Apache 2.0 (variante)",
            "Différence clé": "Appli de chat open source avec moteur intégré"
          },
          {
            App: "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Listé gratuit / propriétaire",
            "Différence clé": "Navigateur de modèles, chat et serveur local en un"
          }
        ],
        note: "Ces applications se recoupent mais diffèrent par le moteur, la licence et les plateformes ; ce sont des voisines plutôt que des remplaçantes directes. Vérifiez le prix, la licence et les plateformes actuels de chacune sur sa propre page."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "ChatWise exécute-t-il lui-même des modèles ?",
            a: "Non, c’est un client de chat. Le modèle tourne dans Ollama, LM Studio ou chez le fournisseur cloud que vous connectez."
          },
          {
            q: "Comment utiliser Ollama avec ChatWise ?",
            a: "Installez Ollama, téléchargez un modèle comme deepseek-r1, puis choisissez le fournisseur Ollama dans ChatWise."
          },
          {
            q: "Où est stocké mon historique ?",
            a: "Selon la documentation de sauvegarde : sur Mac dans Library/Application Support/app.chatwise, sous Windows dans %APPDATA%\\app.chatwise."
          },
          {
            q: "ChatWise envoie-t-il des données à l’éditeur ?",
            a: "Des statistiques anonymes sauf opposition ; les données de compte et de licence sont traitées sur ses serveurs. Les requêtes de chat vont au fournisseur choisi."
          },
          {
            q: "Combien coûte ChatWise ?",
            a: "La page tarifaire renvoyait une erreur le 1er janvier 2027 ; vérifiez-la avant d’acheter. Les modèles cloud sont facturés par leur fournisseur."
          },
          {
            q: "ChatWise est-il open source ?",
            a: "Non. Le dépôt GitHub de l’éditeur contient les versions et un README, sans code source."
          },
          {
            q: "ChatWise est-il encore mis à jour ?",
            a: "La version la plus récente du flux est la 26.9.1 du 23 septembre 2026, soit plus de trois mois. Consultez le flux pour une version plus récente."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "ChatWise convient si vous voulez une appli de bureau pour plusieurs fournisseurs d’IA, avec un modèle local à côté. Son atout est la variété des connexions : vos clés, GitHub Copilot, Ollama, LM Studio et serveurs compatibles.",
          "À peser : aucun modèle inclus, code fermé, prix illisible, clés stockées non chiffrées selon la politique de confidentialité, et dernière version datée du 23 septembre 2026."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page d’accueil ChatWise](https://chatwise.app) — fonctions et stockage.",
          "[Flux de versions](https://releases.chatwise.app/releases) — version 26.9.1, dates, changements et fichiers.",
          "Docs [Ollama](https://docs.chatwise.app/ollama) et [Custom Provider](https://docs.chatwise.app/custom-provider) — voies locales.",
          "Docs [MCP](https://docs.chatwise.app/tools), [Agent](https://docs.chatwise.app/agent) et [Documents](https://docs.chatwise.app/documents) — fonctions et limites.",
          "Docs [Sauvegarde](https://docs.chatwise.app/backup-and-export), [Proxy](https://docs.chatwise.app/proxy) et [v26](https://docs.chatwise.app/migrate-to-v26) — dossiers et versions.",
          "[Confidentialité](https://chatwise.app/privacy) et [DPA](https://chatwise.app/legal/dpa) — clés, statistiques, exploitant.",
          "[Cask Homebrew](https://formulae.brew.sh/cask/chatwise) — exigence macOS.",
          "[Anthropic : Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) — abonnements Claude dans des apps tierces.",
          "[Page tarifaire](https://chatwise.app/pricing) — erreur serveur le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — l’environnement d’exécution auquel la documentation de l’éditeur se connecte.",
          "[Test de Witsy](/fr/power-local-llm/witsy-review) — un client de bureau open source pour Ollama et les fournisseurs cloud.",
          "[Test de Msty](/fr/power-local-llm/msty-review) — une application de chat de bureau avec son propre moteur.",
          "[Test de LM Studio](/fr/power-local-llm/lm-studio-review) — l’application derrière le préréglage de la page Custom Provider.",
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
    theme: "Easiest Desktop Apps",
    heroImage: "/images/chatwise-review-hero-ja.webp",
    title: "ChatWiseレビュー：APIキーとOllamaを1つに",
    seoTitle: "ChatWiseレビュー：APIキーとOllamaを1つに",
    intro: "ChatWiseは、自分のAPIキー、契約中のサブスクリプション、ローカルモデルサーバーを1つのウィンドウにまとめるデスクトップ向けチャットアプリです。このレビューでは、提供元のサイト、ドキュメント、リリース配信をもとに、導入、ローカルモデル、使い方、よくある失敗、プライバシー、料金、代替アプリを扱います。",
    metaDescription: "ChatWiseレビュー。自分のAPIキー、GitHub Copilot、Ollama、LM Studioを1つにまとめるデスクトップチャット。導入手順、ローカルモデル、プライバシーを解説します。",
    twitterDescription: "ChatWiseレビュー。自分のAPIキー、GitHub Copilot、Ollama、LM Studioを1つにまとめるデスクトップチャット。導入手順、ローカルモデル、プライバシーを解説します。",
    audience: "複数のAIプロバイダー向けにデスクトップチャットアプリを探していて、インストール前に、提供元の説明でChatWiseのどの部分が端末内にとどまり、どの部分がプロバイダーへリクエストを送り、自分のマシン上のモデルをどう接続できるのかを知りたい方。",
    readTime: "9分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "ChatWiseレビュー",
    targetKeywords: [
      "chatwise レビュー",
      "chatwise ollama",
      "chatwise lm studio",
      "chatwise プライバシー",
      "chatwise ローカルモデル",
      "chatwise カスタムプロバイダー"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ChatWiseはMac・Windows・Linux向けのデスクトップチャットアプリで、自分のAPIキー、GitHub Copilot、Ollama、LM Studioを1つの画面で使えます。** 提供元によると、チャットは端末に保存され、送信されるのは選んだプロバイダーへのチャット要求だけです。最新版は2026年9月23日の26.9.1です。",
    quickAnswerTop: {
      ja: {
        question: "ChatWiseは自分のパソコンで動くモデルと会話できますか？",
        answer: "はい。提供元のドキュメントによると、Ollamaプロバイダー、またはLM Studioのプリセットがあるカスタムプロバイダーを使います。",
        bullets: [
          "モデルを動かすのはOllamaやLM Studioで、ChatWiseではありません。先にどちらかを入れてください。",
          "提供元によると、プロバイダーへの要求を除きデータは端末に残ります。",
          "匿名の利用統計は、設定で無効にするまで送信されます。",
          "クラウドモデルは送った内容を受け取ります。規約を確認してください。これは法的助言ではありません。"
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
        label: "ChatWiseの入手",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "ChatWiseでできること",
        anchor: "what-is-chatwise"
      },
      {
        label: "ChatWiseの導入と設定",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "requirements"
      },
      {
        label: "ローカルモデルへの対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの送信先",
        anchor: "privacy"
      },
      {
        label: "プランと料金",
        anchor: "pricing"
      },
      {
        label: "こんな人に向いています",
        anchor: "who-should-use"
      },
      {
        label: "他の選択肢",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ChatWiseはMac・Windows・Linux向けのデスクトップチャットアプリで、APIキー、GitHub Copilot、Ollama、LM Studioに接続でき、提供元によるとチャットは端末に保存されます。"
          },
          {
            type: "plain-terms",
            text: "ChatWiseにモデルは含まれません。提供元によると、自分のAPIキーや既存のサブスクリプションを追加するか、OllamaやLM Studioなどのローカルサーバーを指定し、チャットはお使いのパソコン内のデータベースに残ります。"
          }
        ],
        items: [
          "特長：自分のAPIキー、GitHub Copilot、Ollama、OpenAI・Anthropic互換サーバーを1つのアプリで使えます。",
          "機能：PDF・画像・音声・テキストとの対話、Web検索、アーティファクト、MCPツール、エージェントモード。",
          "対応OS：提供元のリリース配信にmacOS・Windows・Linux用のファイルがあります。",
          "バージョン：リリース配信では2026年9月23日の26.9.1。トップページのボタンはまだ26.4.0でした。",
          "ライセンス：クローズドソース。GitHubのリポジトリにはリリースとREADMEがあります。",
          "料金：料金ページがサーバーエラーだったため、金額は記載しません。"
        ],
        callouts: [
          {
            type: "warning",
            text: "2026年9月23日以降のリリースがありません。配信にある最新の26.9.1は3か月以上前のものです。頼りにする前に、新しい版がないか確認してください。"
          },
          {
            type: "note",
            text: "実機テストは行っていません。PromptQuorumはChatWiseをインストールも実行もしていません。保存やプライバシーの説明は提供元の主張です。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "ChatWiseの入手",
        content: [
          "**ChatWiseはmacOS・Windows・Linux向けのデスクトップアプリとしてダウンロードします。** ローカルモデルにはOllamaかLM Studioも必要です。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "ウェブサイト",
            "リンク": "[chatwise.app](https://chatwise.app)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[docs.chatwise.app](https://docs.chatwise.app)"
          },
          {
            "項目": "Ollamaプロバイダーのページ",
            "リンク": "[ドキュメント](https://docs.chatwise.app/ollama)"
          },
          {
            "項目": "Custom Providerのページ",
            "リンク": "[ドキュメント](https://docs.chatwise.app/custom-provider)"
          },
          {
            "項目": "リリース配信",
            "リンク": "[releases.chatwise.app](https://releases.chatwise.app/releases)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://chatwise.app/privacy)"
          },
          {
            "項目": "データ処理契約",
            "リンク": "[DPA](https://chatwise.app/legal/dpa)"
          },
          {
            "項目": "料金",
            "リンク": "[chatwise.app/pricing](https://chatwise.app/pricing)"
          }
        ],
        note: "2027年1月1日、トップページのボタンは26.4.0でしたが、[リリース配信](https://releases.chatwise.app/releases)には2026年9月23日の26.9.1がありました。Homebrewの[chatwise cask](https://formulae.brew.sh/cask/chatwise)も同じ版です。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "ChatWise"
        ],
        rows: [
          {
            "項目": "バージョン",
            ChatWise: "26.9.1（リリース配信）"
          },
          {
            "項目": "最終更新",
            ChatWise: "2026年9月23日"
          },
          {
            "項目": "ライセンス",
            ChatWise: "クローズドソース"
          },
          {
            "項目": "プラットフォーム",
            ChatWise: "macOS、Windows、Linux"
          },
          {
            "項目": "処理",
            ChatWise: "ハイブリッド：ローカルかクラウド"
          },
          {
            "項目": "ローカルモデル",
            ChatWise: "Ollamaプロバイダー、LM Studioプリセット"
          },
          {
            "項目": "価格",
            ChatWise: "2027年1月1日は閲覧不可"
          },
          {
            "項目": "提供元",
            ChatWise: "Umida Inc.、デラウェア州（DPAによる）"
          }
        ]
      },
      whatIs: {
        id: "what-is-chatwise",
        title: "ChatWiseでできること",
        content: [
          "**ChatWiseはチャットクライアントで、モデルに接続して使います。モデルは同梱されません。** トップページはGPT-4、Claude、Geminiを例に挙げ、音声・PDF・画像・テキストとの対話、TavilyやローカルブラウザによるWeb検索、アーティファクト、MCPツールを掲載しています。",
          "26.3.0からデスクトップ版はElectronベースになり、版番号は年.月.ビルド形式です（[移行ページ](https://docs.chatwise.app/migrate-to-v26)）。[エージェントモード](https://docs.chatwise.app/agent)では、ファイルの読み書きや編集、コマンド実行のツールが使えます。",
          "このレビューはチャット機能と、自分のパソコンのモデルで使える範囲を扱います。アカウントやライセンス機能は対象外です。"
        ]
      },
      setup: {
        id: "setup",
        title: "ChatWiseの導入と設定",
        content: "**アプリを入れ、プロバイダーを追加してモデルを選びます。**",
        numberedItems: [
          "[chatwise.app](https://chatwise.app)からダウンロードするか、macOSでは `brew install --cask chatwise` を実行します。",
          "Settingsの「Providers」を開き、＋を押してプリセットかカスタムプロバイダーを選びます（[手順](https://docs.chatwise.app/custom-provider)）。",
          "APIキーと接続先を入力し、モデル一覧を取得するか手動で追加します。",
          "ローカルモデルはOllamaを入れて `ollama pull deepseek-r1` などで取得し、[Ollamaプロバイダー](https://docs.chatwise.app/ollama)を使います。",
          "利用統計を止めるには、App SettingsのAdvanced、Privacyでオプトアウトします。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作環境",
        content: "**macOS・Windows・Linuxで動作します。提供元は最低ハードウェアを示していません。**",
        items: [
          "**macOS：** HomebrewのcaskはmacOS Monterey（12）以降が条件です。",
          "**Windows：** リリース配信にインストーラー（setup.exe）があります。",
          "**Linux：** 配信にAppImage、deb、rpmがあります。",
          "**アカウント：** 旧v0系から移行する場合は再ログインが必要です（[移行ページ](https://docs.chatwise.app/migrate-to-v26)）。",
          "**ローカルモデル：** 必要なメモリやGPUは、OllamaやLM Studioに読み込むモデル次第です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルへの対応",
        content: "**自分のパソコンを使う方法は2つあります。Ollamaプロバイダーと、LM Studioプリセット付きのカスタムプロバイダーです。**",
        items: [
          "**Ollama：** 導入してモデルを取得し、ChatWiseでプロバイダーを選びます。",
          "**LM Studio：** 内蔵プリセットを選び、LM Studioのサーバーを起動します。",
          "**その他のサーバー：** OpenAIやAnthropic互換の接続先を追加できます。カスタムプロバイダーのResponses API対応は26.5.2からです。",
          "**ツール：** [MCPのページ](https://docs.chatwise.app/tools)によると、ツール利用はまだOllama向けに最適化されていません。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**PDFの要約：** ドラッグして質問します。PDFを直接読めないモデルには、ChatWiseが[テキストを抽出して](https://docs.chatwise.app/documents)送ります。",
          "**プロバイダーの比較：** モデル選択でクラウドのキー、Copilot、ローカルモデルを切り替えます。",
          "**Web調査：** TavilyかローカルブラウザでWeb検索を有効にします。",
          "**ツール連携：** ブラウザ、データベース、Notion向けの[MCPサーバー](https://docs.chatwise.app/tools)を追加します。",
          "**フォルダーでの作業：** [エージェントモード](https://docs.chatwise.app/agent)で作業ディレクトリを指定し、@でファイルを指定します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Claude ProやMaxでログインする：** ChatWiseは対応をうたいますが、[Anthropicは](https://code.claude.com/docs/en/legal-and-compliance)第三者の開発者がこれらのプランを通じて要求を送ることは認めていないと記しています。ClaudeはAPIキーで使ってください。",
          "**モデルが同梱されていると思う：** 先にOllamaかLM Studioを入れてモデルを取得します。",
          "**MCPで「コマンドが見つかりません」：** コマンドのフルパスを指定します（[既知の問題](https://docs.chatwise.app/tools)）。",
          "**大事なフォルダーでエージェントモードを使う：** コマンド実行やファイル変更ができるため、まずコピーで試してください。",
          "**app.dbだけを保存する：** app.db、app.db-shm、app.db-wal、filesフォルダーをコピーします（[バックアップ手順](https://docs.chatwise.app/backup-and-export)）。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの送信先",
        content: [
          "**提供元によると、モデル提供者へのチャット要求を除き、データは端末に残ります。**"
        ],
        items: [
          "APIキーはローカルのSQLiteに保存されます。[プライバシーポリシー](https://chatwise.app/privacy)は、ハッシュ化されているが暗号化はされておらず、AIプロバイダーにのみ送られると説明しています。",
          "モデル名、画面サイズ、端末の言語などの匿名統計は、オプトアウトしない限り送信されます（[ポリシー](https://chatwise.app/privacy)）。",
          "[DPA](https://chatwise.app/legal/dpa)によると、アカウント・支払い・ライセンスのデータは提供元のサーバーで処理されます。運営者はデラウェア州のUmida Inc.です。",
          "任意の中継先ai-proxy.chatwise.appは一部プロバイダーへ要求を転送します。[プロキシのページ](https://docs.chatwise.app/proxy)はデータを収集しないとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "利用者の責任：チャットやファイルには他人の個人情報が含まれることがあり、クラウド提供者は自社の条件で処理します。これは法的助言ではありません。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "プランと料金",
        content: [
          "**2027年1月1日、提供元の[料金ページ](https://chatwise.app/pricing)はサーバーエラーだったため、料金は記載しません。**"
        ],
        items: [
          "[DPA](https://chatwise.app/legal/dpa)にはライセンスキー、契約状況、Stripeの支払いデータが挙げられており、有料のライセンスか定期契約があると考えられます。",
          "自分のAPIキーでのモデル利用料は、ChatWiseではなくそのプロバイダーが請求します。",
          "購入前に料金ページでプラン、試用、返金の条件を確認してください。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "こんな人に向いています",
        items: [
          "**複数のAIプロバイダーを使う人。** 提供元によると、自分のAPIキーや既存のサブスクリプションで使えるデスクトップアプリを1つにまとめたい場合に向いています。",
          "**すでにOllamaやLM Studioを動かしている人。** 文書化されたプロバイダー経由で、その上にチャットアプリを試したい場合に向いています。",
          "**チャットの保存場所を重視する人。** チャットデータは端末にとどまるという提供元の説明を、上記の留保付きで受け入れられる場合に向いています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "ChatWiseと他の選択肢",
        columns: [
          "アプリ",
          "プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "ChatWise",
            "プラットフォーム": "macOS, Windows, Linux",
            "価格／ライセンス": "料金は未確認／非公開コード",
            "主な違い": "自分のキー、Copilot、Ollama、独自接続"
          },
          {
            "アプリ": "[Witsy](/ja/power-local-llm/witsy-review)",
            "プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料と掲載／AGPL 3.0",
            "主な違い": "Ollama、LM Studio、クラウド用のオープンソースクライアント"
          },
          {
            "アプリ": "[Msty](/ja/power-local-llm/msty-review)",
            "プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアムと掲載／クローズド",
            "主な違い": "独自エンジンと外部プロバイダーを使うデスクトップチャット"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料と掲載／Apache 2.0（派生）",
            "主な違い": "エンジン内蔵のオープンソースチャットアプリ"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料と掲載／独自",
            "主な違い": "モデル検索、チャット、ローカルサーバーを1つに"
          }
        ],
        note: "これらのアプリは重なる部分がありますが、エンジン、ライセンス、プラットフォームが異なるため、そのまま置き換えられるものではなく隣接する選択肢です。最新の価格、ライセンス、プラットフォームは各アプリの公式ページでご確認ください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "ChatWise自体はモデルを実行しますか？",
            a: "いいえ、チャットクライアントです。モデルはOllama、LM Studio、または接続したクラウド提供者で動きます。"
          },
          {
            q: "ChatWiseでOllamaを使うには？",
            a: "Ollamaを入れてdeepseek-r1などを取得し、ChatWiseでOllamaプロバイダーを選びます。"
          },
          {
            q: "会話履歴はどこに保存されますか？",
            a: "バックアップの説明によると、MacではLibrary/Application Support/app.chatwise、Windowsでは%APPDATA%\\app.chatwiseです。"
          },
          {
            q: "提供元にデータは送られますか？",
            a: "オプトアウトしない限り匿名統計が送られ、アカウントとライセンスのデータは提供元のサーバーで処理されます。チャット要求は選んだプロバイダーに送られます。"
          },
          {
            q: "料金はいくらですか？",
            a: "2027年1月1日は料金ページがエラーでした。購入前に確認してください。クラウドモデルは提供者が請求します。"
          },
          {
            q: "ChatWiseはオープンソースですか？",
            a: "いいえ。GitHubのリポジトリにはリリースとREADMEがあり、ソースコードはありません。"
          },
          {
            q: "今も更新されていますか？",
            a: "配信の最新版は2026年9月23日の26.9.1で、3か月以上前です。新しい版がないか配信を確認してください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "複数のAIプロバイダーとローカルモデルを1つのデスクトップアプリで使いたい人に向いています。自分のキー、GitHub Copilot、Ollama、LM Studio、互換サーバーという接続方法の多さが強みです。",
          "検討すべき点は、モデルが同梱されないこと、クローズドソース、料金が確認できなかったこと、ポリシー上は保存キーが暗号化されていないこと、最新版が2026年9月23日であることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[ChatWiseトップページ](https://chatwise.app) — 機能と保存の説明。",
          "[リリース配信](https://releases.chatwise.app/releases) — 26.9.1、日付、変更点、ファイル。",
          "[Ollama](https://docs.chatwise.app/ollama)と[Custom Provider](https://docs.chatwise.app/custom-provider)のドキュメント — ローカル接続。",
          "[MCP](https://docs.chatwise.app/tools)、[Agent](https://docs.chatwise.app/agent)、[Documents](https://docs.chatwise.app/documents) — 機能と制限。",
          "[バックアップ](https://docs.chatwise.app/backup-and-export)、[プロキシ](https://docs.chatwise.app/proxy)、[v26](https://docs.chatwise.app/migrate-to-v26) — 保存先と版番号。",
          "[プライバシーポリシー](https://chatwise.app/privacy)と[DPA](https://chatwise.app/legal/dpa) — キー、統計、運営者。",
          "[Homebrew cask](https://formulae.brew.sh/cask/chatwise) — macOSの条件。",
          "[Anthropic: Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) — 他社アプリでのClaudeプラン利用。",
          "[料金ページ](https://chatwise.app/pricing) — 2027年1月1日はサーバーエラー。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 提供元のドキュメントが接続するランタイム。",
          "[Witsyレビュー](/ja/power-local-llm/witsy-review) — Ollamaとクラウドのプロバイダー向けオープンソースのデスクトップクライアント。",
          "[Mstyレビュー](/ja/power-local-llm/msty-review) — 独自エンジンを持つデスクトップチャットアプリ。",
          "[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — Custom Providerページのプリセットの元になるアプリ。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    theme: "Easiest Desktop Apps",
    heroImage: "/images/chatwise-review-hero-zh.webp",
    title: "ChatWise 评测：API 密钥与本地模型",
    seoTitle: "ChatWise 评测：API 密钥与本地模型",
    intro: "ChatWise 是一款桌面聊天应用，把你自己的 API 密钥、现有订阅和本地模型服务器整合在一个窗口里。本评测依据开发者的网站、文档和版本发布源，介绍安装、本地模型、用法、常见错误、隐私、价格和替代方案。",
    metaDescription: "ChatWise 评测：一款把自有 API 密钥、GitHub Copilot、Ollama 和 LM Studio 整合起来的桌面聊天应用，开发者称聊天记录存在本机。介绍安装、本地模型与隐私。",
    twitterDescription: "ChatWise 评测：一款把自有 API 密钥、GitHub Copilot、Ollama 和 LM Studio 整合起来的桌面聊天应用，开发者称聊天记录存在本机。介绍安装、本地模型与隐私。",
    audience: "想用一个桌面聊天应用连接多个 AI 提供商，并希望在安装前了解以下问题的人：据开发者介绍，ChatWise 的哪些部分留在设备上，哪些会向提供商发送请求，以及如何接入自己电脑上的模型。",
    readTime: "阅读约9分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "ChatWise 评测",
    targetKeywords: [
      "chatwise 评测",
      "chatwise ollama",
      "chatwise lm studio",
      "chatwise 隐私",
      "chatwise 本地模型",
      "chatwise 自定义提供商"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ChatWise 是面向 Mac、Windows 和 Linux 的桌面聊天应用，可在一个窗口中使用自己的 API 密钥、GitHub Copilot、Ollama 和 LM Studio。** 开发者称聊天记录保存在你的电脑上，只有聊天请求会发给你选择的服务商。最新版本是 2026 年 9 月 23 日的 26.9.1。",
    quickAnswerTop: {
      zh: {
        question: "ChatWise 能和我电脑上运行的模型聊天吗？",
        answer: "能。据开发者文档，可以使用 Ollama 提供商，或带 LM Studio 预设的自定义提供商。",
        bullets: [
          "模型运行在 Ollama 或 LM Studio 中，而不是 ChatWise 里，请先安装其一。",
          "开发者称，除发给服务商的请求外，数据留在本机。",
          "匿名使用统计默认发送，需在设置中关闭。",
          "云端模型会收到你发送的内容，请查看其条款。本文不构成法律建议。"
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
        label: "获取 ChatWise",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "ChatWise 能做什么",
        anchor: "what-is-chatwise"
      },
      {
        label: "安装并设置 ChatWise",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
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
        label: "套餐与价格",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ChatWise 是面向 Mac、Windows 和 Linux 的桌面聊天应用，可连接 API 密钥、GitHub Copilot、Ollama 和 LM Studio，开发者称聊天记录保存在本机。"
          },
          {
            type: "plain-terms",
            text: "ChatWise 不自带模型。据开发者介绍，你添加自己的 API 密钥或现有订阅，或让它指向 Ollama、LM Studio 等本地服务器，聊天记录保存在你电脑上的数据库中。"
          }
        ],
        items: [
          "亮点：一个应用即可使用自有 API 密钥、GitHub Copilot、Ollama 以及任何兼容 OpenAI 或 Anthropic 的服务器。",
          "功能：与 PDF、图片、音频和文本对话，联网搜索、Artifacts、MCP 工具和智能体模式。",
          "平台：开发者的发布源提供 macOS、Windows 和 Linux 安装文件。",
          "版本：发布源中为 2026 年 9 月 23 日的 26.9.1；首页按钮仍显示 26.4.0。",
          "许可：闭源；GitHub 仓库中有发布版本和 README。",
          "价格：价格页面返回服务器错误，本文不列数字。"
        ],
        callouts: [
          {
            type: "warning",
            text: "自 2026 年 9 月 23 日以来没有新版本：发布源中最新的 26.9.1 已超过三个月。依赖它之前请确认是否有更新版本。"
          },
          {
            type: "note",
            text: "未经实测：PromptQuorum 没有安装或运行过 ChatWise。关于存储和隐私的说法均来自开发者。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 ChatWise",
        content: [
          "**ChatWise 是可下载的桌面应用，支持 macOS、Windows 和 Linux。** 使用本地模型还需安装 Ollama 或 LM Studio。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "网站",
            "链接": "[chatwise.app](https://chatwise.app)"
          },
          {
            "项目": "文档",
            "链接": "[docs.chatwise.app](https://docs.chatwise.app)"
          },
          {
            "项目": "Ollama 提供商页面",
            "链接": "[文档](https://docs.chatwise.app/ollama)"
          },
          {
            "项目": "Custom Provider 页面",
            "链接": "[文档](https://docs.chatwise.app/custom-provider)"
          },
          {
            "项目": "版本发布源",
            "链接": "[releases.chatwise.app](https://releases.chatwise.app/releases)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://chatwise.app/privacy)"
          },
          {
            "项目": "数据处理协议",
            "链接": "[DPA](https://chatwise.app/legal/dpa)"
          },
          {
            "项目": "价格",
            "链接": "[chatwise.app/pricing](https://chatwise.app/pricing)"
          }
        ],
        note: "2027 年 1 月 1 日首页按钮显示 26.4.0，而[发布源](https://releases.chatwise.app/releases)列出了 2026 年 9 月 23 日的 26.9.1。Homebrew 的 [chatwise cask](https://formulae.brew.sh/cask/chatwise) 提供同一版本。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "ChatWise"
        ],
        rows: [
          {
            "属性": "版本",
            ChatWise: "26.9.1（发布源）"
          },
          {
            "属性": "最近更新",
            ChatWise: "2026 年 9 月 23 日"
          },
          {
            "属性": "许可证",
            ChatWise: "闭源"
          },
          {
            "属性": "平台",
            ChatWise: "macOS、Windows、Linux"
          },
          {
            "属性": "处理方式",
            ChatWise: "混合：本地或云端模型"
          },
          {
            "属性": "本地模型",
            ChatWise: "Ollama 提供商、LM Studio 预设"
          },
          {
            "属性": "价格",
            ChatWise: "2027 年 1 月 1 日无法读取"
          },
          {
            "属性": "开发者",
            ChatWise: "Umida Inc.，特拉华州（据 DPA）"
          }
        ]
      },
      whatIs: {
        id: "what-is-chatwise",
        title: "ChatWise 能做什么",
        content: [
          "**ChatWise 是聊天客户端：连接各种模型，本身不带模型。** 首页以 GPT-4、Claude 和 Gemini 为例，并列出与音频、PDF、图片和文本对话，通过 Tavily 或本地浏览器联网搜索、Artifacts 和 MCP 工具。",
          "自 26.3.0 起桌面版基于 Electron，版本号采用年.月.构建号格式（[迁移页面](https://docs.chatwise.app/migrate-to-v26)）。[智能体模式](https://docs.chatwise.app/agent)增加了读取、写入、编辑文件和运行命令的工具。",
          "本评测关注聊天功能以及哪些可以使用你电脑上的模型，账户与授权功能不在范围内。"
        ]
      },
      setup: {
        id: "setup",
        title: "安装并设置 ChatWise",
        content: "**安装应用、添加服务商，然后选择模型。**",
        numberedItems: [
          "从 [chatwise.app](https://chatwise.app) 下载，或在 macOS 上运行 `brew install --cask chatwise`。",
          "打开 Settings 中的 Providers，点击加号，选择预设或自定义提供商（[指南](https://docs.chatwise.app/custom-provider)）。",
          "填写 API 密钥和接口地址，然后拉取模型列表或手动添加。",
          "使用本地模型时先安装 Ollama，运行 `ollama pull deepseek-r1` 或其他模型，再使用 [Ollama 提供商](https://docs.chatwise.app/ollama)。",
          "如需关闭使用统计，进入 App Settings 的 Advanced、Privacy 中选择退出。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: "**ChatWise 支持 macOS、Windows 和 Linux，开发者未给出最低硬件要求。**",
        items: [
          "**macOS：** Homebrew cask 要求 macOS Monterey（12）或更高版本。",
          "**Windows：** 发布源提供安装程序（setup.exe）。",
          "**Linux：** 发布源提供 AppImage、deb 和 rpm 文件。",
          "**账户：** 从旧的 v0 版本升级后需要重新登录（[迁移页面](https://docs.chatwise.app/migrate-to-v26)）。",
          "**本地模型：** 所需内存和显卡取决于在 Ollama 或 LM Studio 中加载的模型。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**使用本机有两种有文档的方式：Ollama 提供商，以及带 LM Studio 预设的自定义提供商。**",
        items: [
          "**Ollama：** 安装后下载模型，再在 ChatWise 中选择该提供商。",
          "**LM Studio：** 选择内置预设并启动 LM Studio 服务器。",
          "**其他服务器：** 可添加任何兼容 OpenAI 或 Anthropic 的接口；自定义提供商从 26.5.2 起支持 Responses API。",
          "**工具：** [MCP 页面](https://docs.chatwise.app/tools)称工具调用尚未针对 Ollama 优化。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**总结 PDF：** 拖入聊天窗口；对不支持原生 PDF 的模型，ChatWise 会[提取文本](https://docs.chatwise.app/documents)后发送。",
          "**比较服务商：** 在模型选择器中切换云端密钥、Copilot 和本地模型。",
          "**联网查资料：** 开启基于 Tavily 或本地浏览器的搜索。",
          "**连接工具：** 添加用于浏览器、数据库或 Notion 的 [MCP 服务器](https://docs.chatwise.app/tools)。",
          "**处理文件夹：** 在[智能体模式](https://docs.chatwise.app/agent)中设置工作目录，用 @ 引用文件。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**用 Claude Pro 或 Max 订阅登录：** ChatWise 提供此功能，但 [Anthropic 称](https://code.claude.com/docs/en/legal-and-compliance)第三方开发者不得通过这些订阅转发请求。使用 Claude 请用 API 密钥。",
          "**以为自带模型：** 请先安装 Ollama 或 LM Studio 并下载模型。",
          "**MCP 提示找不到命令：** 填写命令的完整路径（[已知问题](https://docs.chatwise.app/tools)）。",
          "**在重要文件夹上运行智能体模式：** 它能执行命令、修改文件，请先在副本上操作。",
          "**只备份 app.db：** 应一并复制 app.db、app.db-shm、app.db-wal 和 files 文件夹（[备份说明](https://docs.chatwise.app/backup-and-export)）。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "你的数据去向",
        content: [
          "**开发者称，除发给模型服务商的聊天请求外，数据留在你的设备上。**"
        ],
        items: [
          "API 密钥保存在本地 SQLite 数据库中；[隐私政策](https://chatwise.app/privacy)称它们经过哈希处理但未加密，且只发送给 AI 服务商。",
          "模型名称、屏幕尺寸、设备语言等匿名统计会发送，除非你选择退出（[政策](https://chatwise.app/privacy)）。",
          "[DPA](https://chatwise.app/legal/dpa) 称账户、支付和授权数据在开发者服务器上处理，运营方为特拉华州的 Umida Inc.。",
          "可选的转发地址 ai-proxy.chatwise.app 会把请求转给部分服务商；[代理页面](https://docs.chatwise.app/proxy)称不收集数据。"
        ],
        callouts: [
          {
            type: "note",
            text: "使用者责任：聊天和文件可能含有他人的个人信息，云端服务商按其条款处理你发送的内容。本文不构成法律建议。"
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "套餐与价格",
        content: [
          "**开发者的[价格页面](https://chatwise.app/pricing)在 2027 年 1 月 1 日返回服务器错误，本文因此不列价格。**"
        ],
        items: [
          "[DPA](https://chatwise.app/legal/dpa) 提到授权密钥、订阅状态和 Stripe 支付数据，说明存在付费授权或订阅。",
          "用自己的 API 密钥调用模型，费用由该服务商收取，而不是 ChatWise。",
          "购买前请在价格页面确认套餐、试用和退款条款。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**使用多个 AI 提供商的人。** 据开发者介绍，他们希望用一个桌面应用搭配自己的 API 密钥或现有订阅。",
          "**已在运行 Ollama 或 LM Studio 的人。** 他们想通过文档介绍的提供商，在其之上试用一款聊天应用。",
          "**在意聊天存储位置的人。** 他们接受开发者所称聊天数据留在设备上的说法，同时留意上述保留意见。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "ChatWise 与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "ChatWise",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可证": "价格无法读取 / 闭源",
            "主要区别": "自有密钥、Copilot、Ollama、自定义提供商"
          },
          {
            "应用": "[Witsy](/zh/power-local-llm/witsy-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "标为免费 / AGPL 3.0",
            "主要区别": "面向 Ollama、LM Studio 和云端的开源客户端"
          },
          {
            "应用": "[Msty](/zh/power-local-llm/msty-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "标为免费增值 / 闭源",
            "主要区别": "自带引擎并可用外部提供商的桌面聊天"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "标为免费 / Apache 2.0（变体）",
            "主要区别": "内置引擎的开源聊天应用"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "标为免费 / 专有",
            "主要区别": "模型浏览、聊天和本地服务器合一"
          }
        ],
        note: "这些应用有重叠，但在引擎、许可证和平台上各不相同，彼此是相邻选项，而非直接替代品。请在各自页面上核实当前价格、许可证和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "ChatWise 自己运行模型吗？",
            a: "不，它是聊天客户端。模型运行在 Ollama、LM Studio 或你连接的云端服务商处。"
          },
          {
            q: "如何在 ChatWise 中使用 Ollama？",
            a: "安装 Ollama，下载如 deepseek-r1 的模型，然后在 ChatWise 中选择 Ollama 提供商。"
          },
          {
            q: "聊天记录保存在哪里？",
            a: "据备份说明，Mac 上位于 Library/Application Support/app.chatwise，Windows 上位于 %APPDATA%\\app.chatwise。"
          },
          {
            q: "ChatWise 会向开发者发送数据吗？",
            a: "除非退出，否则会发送匿名统计；账户和授权数据在开发者服务器处理。聊天请求发给你选择的服务商。"
          },
          {
            q: "ChatWise 多少钱？",
            a: "价格页面在 2027 年 1 月 1 日出错，购买前请查看。云端模型费用由服务商收取。"
          },
          {
            q: "ChatWise 开源吗？",
            a: "不开源。GitHub 仓库只有发布版本和 README，没有源代码。"
          },
          {
            q: "ChatWise 还在更新吗？",
            a: "发布源中最新版是 2026 年 9 月 23 日的 26.9.1，已超过三个月。请查看发布源是否有新版本。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "如果你想用一款桌面应用管理多个 AI 服务商，并同时使用本地模型，ChatWise 很合适。它的长处是连接方式多：自有密钥、GitHub Copilot、Ollama、LM Studio 和兼容服务器。",
          "需要权衡：不带模型、闭源、价格无法读取、隐私政策称保存的密钥未加密，最新版本为 2026 年 9 月 23 日。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[ChatWise 首页](https://chatwise.app) — 功能与存储说明。",
          "[版本发布源](https://releases.chatwise.app/releases) — 26.9.1、日期、更新内容与文件。",
          "[Ollama](https://docs.chatwise.app/ollama) 与 [Custom Provider](https://docs.chatwise.app/custom-provider) 文档 — 本地连接方式。",
          "[MCP](https://docs.chatwise.app/tools)、[Agent](https://docs.chatwise.app/agent) 与[文档](https://docs.chatwise.app/documents)页面 — 功能与限制。",
          "[备份](https://docs.chatwise.app/backup-and-export)、[代理](https://docs.chatwise.app/proxy)与 [v26](https://docs.chatwise.app/migrate-to-v26) 页面 — 数据目录与版本。",
          "[隐私政策](https://chatwise.app/privacy)与 [DPA](https://chatwise.app/legal/dpa) — 密钥、统计与运营方。",
          "[Homebrew cask](https://formulae.brew.sh/cask/chatwise) — macOS 要求。",
          "[Anthropic：Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) — 第三方应用使用 Claude 订阅。",
          "[价格页面](https://chatwise.app/pricing) — 2027 年 1 月 1 日服务器错误。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 开发者文档所连接的运行环境。",
          "[Witsy 评测](/zh/power-local-llm/witsy-review) — 面向 Ollama 和云端提供商的开源桌面客户端。",
          "[Msty 评测](/zh/power-local-llm/msty-review) — 自带引擎的桌面聊天应用。",
          "[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — Custom Provider 页面预设背后的应用。",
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
    theme: "Easiest Desktop Apps",
    heroImage: "/images/chatwise-review-hero-pt.webp",
    title: "Análise do ChatWise: chaves API, Copilot e Ollama num app",
    seoTitle: "Análise do ChatWise: chaves de API, Copilot e Ollama",
    intro: "ChatWise é um app de chat para desktop que reúne numa janela suas chaves de API, assinaturas e servidores de modelos locais. Esta análise cobre instalação, modelos locais, uso, erros comuns, privacidade, preço e alternativas, com base no site, na documentação e no canal de versões do fabricante.",
    metaDescription: "Análise do ChatWise: chat para desktop com suas chaves de API, GitHub Copilot, Ollama e LM Studio, com chats no seu computador segundo o fabricante.",
    twitterDescription: "Análise do ChatWise: chat para desktop com suas chaves de API, GitHub Copilot, Ollama e LM Studio, com chats no seu computador segundo o fabricante.",
    audience: "Pessoas que querem um app de chat para desktop com vários provedores de IA e desejam saber, antes de instalar, quais partes do ChatWise, segundo o fabricante, ficam no dispositivo, quais enviam solicitações a um provedor e como conectar um modelo da própria máquina.",
    readTime: "9 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Análise do ChatWise",
    targetKeywords: [
      "análise chatwise",
      "chatwise ollama",
      "chatwise lm studio",
      "chatwise privacidade",
      "chatwise modelos locais",
      "chatwise provedor personalizado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ChatWise é um app de chat para Mac, Windows e Linux que reúne suas chaves de API, GitHub Copilot, Ollama e LM Studio em uma só janela.** Segundo o fabricante, os chats ficam no seu computador e só os pedidos de chat vão para o provedor escolhido. A versão mais recente é a 26.9.1 de 23 de setembro de 2026.",
    quickAnswerTop: {
      pt: {
        question: "O ChatWise conversa com um modelo que roda no meu próprio computador?",
        answer: "Sim, segundo a documentação do fabricante: pelo provedor Ollama ou por um provedor personalizado com predefinição do LM Studio.",
        bullets: [
          "O modelo roda no Ollama ou no LM Studio, não no ChatWise; instale um deles antes.",
          "Segundo o fabricante, os dados ficam no aparelho, exceto os pedidos ao seu provedor.",
          "As estatísticas de uso anônimas ficam ativas até você desativá-las.",
          "Um modelo na nuvem recebe o que você envia; leia os termos. Isto não é aconselhamento jurídico."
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
        label: "Obter o ChatWise",
        anchor: "get-it"
      },
      {
        label: "Resumo rápido",
        anchor: "at-a-glance"
      },
      {
        label: "O que o ChatWise faz",
        anchor: "what-is-chatwise"
      },
      {
        label: "Instalar e configurar o ChatWise",
        anchor: "setup"
      },
      {
        label: "Requisitos de sistema",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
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
        label: "Planos e preços",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O ChatWise é um app de chat para Mac, Windows e Linux que conecta suas chaves de API, GitHub Copilot, Ollama e LM Studio e, segundo o fabricante, mantém os chats no seu aparelho."
          },
          {
            type: "plain-terms",
            text: "O ChatWise não inclui modelo. Segundo o fabricante, você adiciona suas próprias chaves de API ou assinaturas existentes, ou o aponta para um servidor local como Ollama ou LM Studio, e seus chats ficam em um banco de dados no seu computador."
          }
        ],
        items: [
          "Destaque: um app para suas chaves de API, GitHub Copilot, Ollama e qualquer servidor compatível com OpenAI ou Anthropic.",
          "Recursos: chat com PDF, imagens, áudio e texto, busca na web, artefatos, ferramentas MCP e modo agente.",
          "Plataformas: o canal de versões traz arquivos para macOS, Windows e Linux.",
          "Versão: 26.9.1 de 23 de setembro de 2026 no canal; o botão da página inicial ainda mostrava 26.4.0.",
          "Licença: código fechado; o repositório no GitHub tem versões e um README.",
          "Preço: sem valor aqui, porque a página de preços retornava erro no servidor."
        ],
        callouts: [
          {
            type: "warning",
            text: "Sem versões desde 23 de setembro de 2026: a mais recente do canal, a 26.9.1, tem mais de três meses. Verifique se há outra mais nova antes de depender dela."
          },
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum não instalou nem executou o ChatWise. O que se diz sobre armazenamento e privacidade é afirmação do fabricante."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o ChatWise",
        content: [
          "**O ChatWise é um download para desktop em macOS, Windows e Linux.** Para modelos locais, instale também o Ollama ou o LM Studio."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[chatwise.app](https://chatwise.app)"
          },
          {
            Item: "Documentação",
            Link: "[docs.chatwise.app](https://docs.chatwise.app)"
          },
          {
            Item: "Página do provedor Ollama",
            Link: "[documentação](https://docs.chatwise.app/ollama)"
          },
          {
            Item: "Página Custom Provider",
            Link: "[documentação](https://docs.chatwise.app/custom-provider)"
          },
          {
            Item: "Canal de versões",
            Link: "[releases.chatwise.app](https://releases.chatwise.app/releases)"
          },
          {
            Item: "Política de privacidade",
            Link: "[política de privacidade](https://chatwise.app/privacy)"
          },
          {
            Item: "Acordo de processamento de dados",
            Link: "[DPA](https://chatwise.app/legal/dpa)"
          },
          {
            Item: "Preços",
            Link: "[chatwise.app/pricing](https://chatwise.app/pricing)"
          }
        ],
        note: "Em 1º de janeiro de 2027 o botão da página inicial mostrava 26.4.0, enquanto o [canal de versões](https://releases.chatwise.app/releases) listava a 26.9.1 de 23 de setembro de 2026. O Homebrew oferece a mesma versão pelo [cask chatwise](https://formulae.brew.sh/cask/chatwise)."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Resumo rápido",
        columns: [
          "Atributo",
          "ChatWise"
        ],
        rows: [
          {
            Atributo: "Versão",
            ChatWise: "26.9.1 (canal de versões)"
          },
          {
            Atributo: "Última atualização",
            ChatWise: "23 de setembro de 2026"
          },
          {
            Atributo: "Licença",
            ChatWise: "Código fechado"
          },
          {
            Atributo: "Plataformas",
            ChatWise: "macOS, Windows, Linux"
          },
          {
            Atributo: "Processamento",
            ChatWise: "Híbrido: modelos locais ou na nuvem"
          },
          {
            Atributo: "Modelos locais",
            ChatWise: "Provedor Ollama, predefinição LM Studio"
          },
          {
            Atributo: "Preço",
            ChatWise: "Ilegível em 1º de janeiro de 2027"
          },
          {
            Atributo: "Fabricante",
            ChatWise: "Umida Inc., Delaware (segundo o DPA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-chatwise",
        title: "O que o ChatWise faz",
        content: [
          "**O ChatWise é um cliente de chat: conecta-se a modelos e não traz nenhum.** A página inicial cita GPT-4, Claude e Gemini e lista chat com áudio, PDF, imagens e texto, busca na web via Tavily ou navegador local, artefatos e ferramentas MCP.",
          "Desde a versão 26.3.0 o app de desktop usa Electron e numera as versões como ano.mês.build ([página de migração](https://docs.chatwise.app/migrate-to-v26)). Um [modo agente](https://docs.chatwise.app/agent) acrescenta ferramentas para ler, gravar e editar arquivos e executar comandos.",
          "Esta análise trata dos recursos de chat e do que pode usar um modelo no seu computador. Conta e licença ficam fora."
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o ChatWise",
        content: "**Instale o app, adicione um provedor e escolha um modelo.**",
        numberedItems: [
          "Baixe o ChatWise em [chatwise.app](https://chatwise.app) ou, no macOS, execute `brew install --cask chatwise`.",
          "Abra Settings, depois Providers, clique no mais e escolha uma predefinição ou um provedor personalizado ([guia](https://docs.chatwise.app/custom-provider)).",
          "Informe a chave de API e o endereço e busque a lista de modelos ou adicione à mão.",
          "Para um modelo local, instale o Ollama, execute `ollama pull deepseek-r1` ou outro modelo e use o [provedor Ollama](https://docs.chatwise.app/ollama).",
          "Para desligar as estatísticas de uso, abra App Settings, Advanced, Privacy."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de sistema",
        content: "**O ChatWise roda em macOS, Windows e Linux; o fabricante não indica hardware mínimo.**",
        items: [
          "**macOS:** o cask do Homebrew exige macOS Monterey (12) ou mais recente.",
          "**Windows:** o canal de versões traz um instalador (setup.exe).",
          "**Linux:** o canal traz arquivos AppImage, deb e rpm.",
          "**Conta:** ao sair da antiga linha v0 é preciso entrar de novo ([migração](https://docs.chatwise.app/migrate-to-v26)).",
          "**Modelos locais:** a memória e a placa de vídeo necessárias dependem do modelo carregado no Ollama ou no LM Studio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**Dois caminhos documentados usam o seu computador: o provedor Ollama e um provedor personalizado com predefinição do LM Studio.**",
        items: [
          "**Ollama:** instale, baixe um modelo e escolha o provedor no ChatWise.",
          "**LM Studio:** escolha a predefinição embutida e inicie o servidor do LM Studio.",
          "**Outros servidores:** qualquer endereço compatível com OpenAI ou Anthropic pode ser adicionado; a API Responses para provedores personalizados chegou na 26.5.2.",
          "**Ferramentas:** segundo a [página de MCP](https://docs.chatwise.app/tools), o uso de ferramentas ainda não está otimizado para o Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Resumir um PDF:** arraste para o chat; em modelos sem leitura nativa de PDF, o ChatWise [extrai o texto](https://docs.chatwise.app/documents) e o envia.",
          "**Comparar provedores:** alterne no seletor entre chave na nuvem, Copilot e modelo local.",
          "**Pesquisar na web:** ative a busca com Tavily ou navegador local.",
          "**Conectar ferramentas:** adicione [servidores MCP](https://docs.chatwise.app/tools) para navegadores, bancos de dados ou Notion.",
          "**Trabalhar numa pasta:** defina um diretório no [modo agente](https://docs.chatwise.app/agent) e cite arquivos com @."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Entrar com plano Claude Pro ou Max:** o ChatWise oferece, mas [segundo a Anthropic](https://code.claude.com/docs/en/legal-and-compliance) desenvolvedores terceiros não podem enviar pedidos por esses planos. Use uma chave de API para o Claude.",
          "**Esperar um modelo embutido:** instale antes o Ollama ou o LM Studio e baixe um modelo.",
          "**Comando MCP não encontrado:** informe o caminho completo ([problemas conhecidos](https://docs.chatwise.app/tools)).",
          "**Usar o modo agente em pasta importante:** ele pode executar comandos e alterar arquivos; trabalhe antes numa cópia.",
          "**Fazer backup só do app.db:** copie app.db, app.db-shm, app.db-wal e a pasta files ([documentação](https://docs.chatwise.app/backup-and-export))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Para onde vão seus dados",
        content: [
          "**Segundo o fabricante, seus dados ficam no aparelho, exceto os pedidos de chat ao provedor do modelo.**"
        ],
        items: [
          "As chaves de API ficam num banco SQLite local; a [política de privacidade](https://chatwise.app/privacy) diz que são armazenadas com hash, mas sem criptografia, e enviadas apenas ao provedor de IA.",
          "Estatísticas anônimas (nome do modelo, tamanho da tela, idioma do aparelho) são enviadas a menos que você desative ([política](https://chatwise.app/privacy)).",
          "Dados de conta, pagamento e licença são tratados nos servidores do fabricante segundo o [DPA](https://chatwise.app/legal/dpa), que nomeia a Umida Inc., de Delaware.",
          "Um endereço opcional de repasse, ai-proxy.chatwise.app, encaminha pedidos a alguns provedores; a [página do proxy](https://docs.chatwise.app/proxy) diz que não coleta dados."
        ],
        callouts: [
          {
            type: "note",
            text: "Sua responsabilidade: chats e arquivos podem conter dados pessoais de terceiros, e um provedor na nuvem trata o que você envia conforme os próprios termos. Isto não é aconselhamento jurídico."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "Planos e preços",
        content: [
          "**A [página de preços](https://chatwise.app/pricing) retornava erro no servidor em 1º de janeiro de 2027, por isso esta análise não cita preço.**"
        ],
        items: [
          "O [DPA](https://chatwise.app/legal/dpa) menciona chaves de licença, status de assinatura e dados de pagamento da Stripe, o que sugere licença ou assinatura paga.",
          "O uso de modelo com sua chave de API é cobrado por esse provedor, não pelo ChatWise.",
          "Confira planos, teste e reembolso na página de preços antes de comprar."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Pessoas que usam vários provedores de IA** e querem um único app de desktop para eles, com suas próprias chaves de API ou assinaturas existentes, segundo o fabricante.",
          "**Pessoas que já usam Ollama ou LM Studio** e querem experimentar um app de chat por cima, pelos provedores documentados.",
          "**Pessoas que se importam com onde os chats ficam guardados** e aceitam a afirmação do fabricante de que os dados de chat ficam no dispositivo, com as ressalvas acima."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "ChatWise versus alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "ChatWise",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Preço ilegível / código fechado",
            "Diferença principal": "Suas chaves, Copilot, Ollama, provedores próprios"
          },
          {
            App: "[Witsy](/pt/power-local-llm/witsy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Listado como grátis / AGPL 3.0",
            "Diferença principal": "Cliente de código aberto para Ollama, LM Studio e nuvem"
          },
          {
            App: "[Msty](/pt/power-local-llm/msty-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Listado como freemium / fechado",
            "Diferença principal": "Chat de desktop com motor próprio e provedores externos"
          },
          {
            App: "[Jan](/pt/power-local-llm/jan-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Listado como grátis / Apache 2.0 (variante)",
            "Diferença principal": "App de chat de código aberto com motor integrado"
          },
          {
            App: "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Listado como grátis / proprietário",
            "Diferença principal": "Navegador de modelos, chat e servidor local em um app"
          }
        ],
        note: "Esses apps se sobrepõem, mas diferem em motor, licença e plataformas, então são vizinhos e não substitutos diretos. Confirme o preço, a licença e as plataformas atuais de cada um na página própria."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O ChatWise executa modelos sozinho?",
            a: "Não, é um cliente de chat. O modelo roda no Ollama, no LM Studio ou no provedor em nuvem que você conectar."
          },
          {
            q: "Como usar o Ollama com o ChatWise?",
            a: "Instale o Ollama, baixe um modelo como o deepseek-r1 e escolha o provedor Ollama no ChatWise."
          },
          {
            q: "Onde fica o histórico de conversas?",
            a: "Segundo a documentação de backup: no Mac em Library/Application Support/app.chatwise e no Windows em %APPDATA%\\app.chatwise."
          },
          {
            q: "O ChatWise envia dados ao fabricante?",
            a: "Estatísticas anônimas, se você não desativar; dados de conta e licença são tratados nos servidores dele. Os pedidos de chat vão ao provedor escolhido."
          },
          {
            q: "Quanto custa o ChatWise?",
            a: "A página de preços dava erro em 1º de janeiro de 2027; confira antes de comprar. Modelos na nuvem são cobrados pelo provedor."
          },
          {
            q: "O ChatWise é de código aberto?",
            a: "Não. O repositório no GitHub tem versões e um README, sem código-fonte."
          },
          {
            q: "O ChatWise ainda é atualizado?",
            a: "A versão mais recente do canal é a 26.9.1 de 23 de setembro de 2026, com mais de três meses. Consulte o canal para ver se há outra."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O ChatWise serve a quem quer um app de desktop para vários provedores de IA e um modelo local ao lado. O ponto forte é a variedade de conexões: suas chaves, GitHub Copilot, Ollama, LM Studio e servidores compatíveis.",
          "Pese o seguinte: não traz modelo, tem código fechado, o preço não pôde ser lido, as chaves guardadas não são criptografadas segundo a política de privacidade e a versão mais recente é de 23 de setembro de 2026."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página inicial do ChatWise](https://chatwise.app) — recursos e armazenamento.",
          "[Canal de versões](https://releases.chatwise.app/releases) — versão 26.9.1, datas, mudanças e arquivos.",
          "Documentação de [Ollama](https://docs.chatwise.app/ollama) e [Custom Provider](https://docs.chatwise.app/custom-provider) — caminhos locais.",
          "Documentação de [MCP](https://docs.chatwise.app/tools), [Agent](https://docs.chatwise.app/agent) e [Documentos](https://docs.chatwise.app/documents) — recursos e limites.",
          "Documentação de [backup](https://docs.chatwise.app/backup-and-export), [proxy](https://docs.chatwise.app/proxy) e [v26](https://docs.chatwise.app/migrate-to-v26) — pastas e versões.",
          "[Privacidade](https://chatwise.app/privacy) e [DPA](https://chatwise.app/legal/dpa) — chaves, estatísticas e operador.",
          "[Cask do Homebrew](https://formulae.brew.sh/cask/chatwise) — requisito de macOS.",
          "[Anthropic: Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) — planos Claude em apps de terceiros.",
          "[Página de preços](https://chatwise.app/pricing) — erro no servidor em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o ambiente de execução ao qual a documentação do fabricante se conecta.",
          "[Análise do Witsy](/pt/power-local-llm/witsy-review) — um cliente de desktop de código aberto para Ollama e provedores em nuvem.",
          "[Análise do Msty](/pt/power-local-llm/msty-review) — um app de chat de desktop com motor próprio.",
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — o app por trás da predefinição da página Custom Provider.",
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
    theme: "Easiest Desktop Apps",
    heroImage: "/images/chatwise-review-hero-ar.webp",
    title: "مراجعة ChatWise: مفاتيح API وCopilot وOllama معًا",
    seoTitle: "مراجعة ChatWise: مفاتيح API وCopilot وOllama",
    intro: "ChatWise تطبيق دردشة لسطح المكتب يجمع في نافذة واحدة مفاتيح API الخاصة بك واشتراكاتك وخوادم النماذج المحلية. تتناول هذه المراجعة التثبيت والنماذج المحلية والاستخدام والأخطاء الشائعة والخصوصية والسعر والبدائل، اعتمادًا على موقع المطوّر ووثائقه وقناة إصداراته.",
    metaDescription: "مراجعة ChatWise: دردشة لسطح المكتب تجمع مفاتيح API وGitHub Copilot وOllama وLM Studio، والمحادثات محفوظة على جهازك بحسب المطوّر. الإعداد والخصوصية.",
    twitterDescription: "مراجعة ChatWise: دردشة لسطح المكتب تجمع مفاتيح API وGitHub Copilot وOllama وLM Studio، والمحادثات محفوظة على جهازك بحسب المطوّر. الإعداد والخصوصية.",
    audience: "من يريد تطبيق دردشة لسطح المكتب لعدة مزوّدي ذكاء اصطناعي ويرغب قبل التثبيت في معرفة أي أجزاء من ChatWise تبقى على الجهاز بحسب الشركة، وأيها يرسل طلبات إلى مزوّد، وكيف يمكن ربط نموذج على جهازه الخاص.",
    readTime: "9 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة ChatWise",
    targetKeywords: [
      "مراجعة chatwise",
      "chatwise ollama",
      "chatwise lm studio",
      "خصوصية chatwise",
      "نماذج chatwise المحلية",
      "مزوّد مخصّص chatwise"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ChatWise تطبيق دردشة لأجهزة Mac وWindows وLinux يجمع مفاتيح API الخاصة بك وGitHub Copilot وOllama وLM Studio في نافذة واحدة.** بحسب المطوّر تُحفظ المحادثات على حاسوبك ولا يُرسَل إلا طلب الدردشة إلى المزوّد الذي تختاره. أحدث إصدار هو 26.9.1 بتاريخ 23 سبتمبر 2026.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع ChatWise الدردشة مع نموذج يعمل على حاسوبي؟",
        answer: "نعم، بحسب وثائق المطوّر: عبر مزوّد Ollama أو مزوّد مخصّص يتضمن إعدادًا جاهزًا لـ LM Studio.",
        bullets: [
          "النموذج يعمل داخل Ollama أو LM Studio لا داخل ChatWise، فثبّت أحدهما أولًا.",
          "بحسب المطوّر تبقى البيانات على الجهاز باستثناء الطلبات المرسلة إلى مزوّدك.",
          "إحصاءات الاستخدام المجهولة مفعّلة إلى أن توقفها.",
          "يتلقى النموذج السحابي ما ترسله؛ راجع شروطه. هذا ليس استشارة قانونية."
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
        label: "الحصول على ChatWise",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل ChatWise",
        anchor: "what-is-chatwise"
      },
      {
        label: "تثبيت ChatWise وإعداده",
        anchor: "setup"
      },
      {
        label: "متطلبات النظام",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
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
        label: "أين تذهب بياناتك",
        anchor: "privacy"
      },
      {
        label: "الخطط والأسعار",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ChatWise تطبيق دردشة لسطح المكتب على Mac وWindows وLinux يربط مفاتيح API وGitHub Copilot وOllama وLM Studio، ويحفظ محادثاتك على جهازك بحسب المطوّر."
          },
          {
            type: "plain-terms",
            text: "لا يتضمن ChatWise نموذجًا. بحسب الشركة، تضيف مفاتيح API الخاصة بك أو اشتراكاتك الحالية، أو توجّهه إلى خادم محلي مثل Ollama أو LM Studio، وتبقى دردشاتك في قاعدة بيانات على حاسوبك."
          }
        ],
        items: [
          "أبرز ما فيه: تطبيق واحد لمفاتيح API وGitHub Copilot وOllama وأي خادم متوافق مع OpenAI أو Anthropic.",
          "الميزات: دردشة مع ملفات PDF والصور والصوت والنصوص، وبحث في الويب، وArtifacts، وأدوات MCP، ووضع الوكيل.",
          "المنصات: تتضمن قناة الإصدارات ملفات لأنظمة macOS وWindows وLinux.",
          "الإصدار: 26.9.1 بتاريخ 23 سبتمبر 2026 في القناة، بينما كان زر الصفحة الرئيسية يعرض 26.4.0.",
          "الترخيص: مغلق المصدر؛ يضم مستودع GitHub الإصدارات وملف README.",
          "السعر: لا رقم هنا لأن صفحة الأسعار أعادت خطأ في الخادم."
        ],
        callouts: [
          {
            type: "warning",
            text: "لا إصدار منذ 23 سبتمبر 2026: أحدث نسخة في القناة، 26.9.1، مضى عليها أكثر من ثلاثة أشهر. تحقّق من وجود نسخة أحدث قبل الاعتماد عليه."
          },
          {
            type: "note",
            text: "لم نختبره عمليًا: لم تثبّت PromptQuorum تطبيق ChatWise ولم تشغّله. ما يرد عن التخزين والخصوصية هو كلام المطوّر."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على ChatWise",
        content: [
          "**ChatWise تطبيق تنزّله على سطح المكتب لأنظمة macOS وWindows وLinux.** وللنماذج المحلية تثبّت أيضًا Ollama أو LM Studio."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع",
            "الرابط": "[chatwise.app](https://chatwise.app)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[docs.chatwise.app](https://docs.chatwise.app)"
          },
          {
            "العنصر": "صفحة مزوّد Ollama",
            "الرابط": "[الوثائق](https://docs.chatwise.app/ollama)"
          },
          {
            "العنصر": "صفحة Custom Provider",
            "الرابط": "[الوثائق](https://docs.chatwise.app/custom-provider)"
          },
          {
            "العنصر": "قناة الإصدارات",
            "الرابط": "[releases.chatwise.app](https://releases.chatwise.app/releases)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://chatwise.app/privacy)"
          },
          {
            "العنصر": "اتفاق معالجة البيانات",
            "الرابط": "[DPA](https://chatwise.app/legal/dpa)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[chatwise.app/pricing](https://chatwise.app/pricing)"
          }
        ],
        note: "في 1 يناير 2027 كان زر الصفحة الرئيسية يعرض 26.4.0، بينما تسرد [قناة الإصدارات](https://releases.chatwise.app/releases) النسخة 26.9.1 بتاريخ 23 سبتمبر 2026. ويوفّر Homebrew النسخة نفسها عبر [cask chatwise](https://formulae.brew.sh/cask/chatwise)."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "السمة",
          "ChatWise"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            ChatWise: "26.9.1 (قناة الإصدارات)"
          },
          {
            "السمة": "آخر تحديث",
            ChatWise: "23 سبتمبر 2026"
          },
          {
            "السمة": "الترخيص",
            ChatWise: "مغلق المصدر"
          },
          {
            "السمة": "المنصات",
            ChatWise: "macOS وWindows وLinux"
          },
          {
            "السمة": "المعالجة",
            ChatWise: "هجين: نماذج محلية أو سحابية"
          },
          {
            "السمة": "النماذج المحلية",
            ChatWise: "مزوّد Ollama وإعداد LM Studio"
          },
          {
            "السمة": "السعر",
            ChatWise: "تعذّرت قراءته في 1 يناير 2027"
          },
          {
            "السمة": "الشركة",
            ChatWise: "Umida Inc.، ديلاوير (بحسب DPA)"
          }
        ]
      },
      whatIs: {
        id: "what-is-chatwise",
        title: "ماذا يفعل ChatWise",
        content: [
          "**ChatWise عميل دردشة: يتصل بالنماذج ولا يأتي بأي منها.** تذكر الصفحة الرئيسية GPT-4 وClaude وGemini أمثلة، وتعدّد الدردشة مع الصوت وPDF والصور والنصوص، والبحث عبر Tavily أو متصفح محلي، وArtifacts وأدوات MCP.",
          "منذ الإصدار 26.3.0 يعتمد تطبيق سطح المكتب على Electron وترقيم سنة.شهر.بناء ([صفحة الانتقال](https://docs.chatwise.app/migrate-to-v26)). ويضيف [وضع الوكيل](https://docs.chatwise.app/agent) أدوات لقراءة الملفات وكتابتها وتعديلها وتشغيل الأوامر.",
          "تتناول المراجعة ميزات الدردشة وما يمكنه استخدام نموذج على حاسوبك، أما الحساب والترخيص فخارج نطاقها."
        ]
      },
      setup: {
        id: "setup",
        title: "تثبيت ChatWise وإعداده",
        content: "**ثبّت التطبيق، ثم أضف مزوّدًا واختر نموذجًا.**",
        numberedItems: [
          "نزّل ChatWise من [chatwise.app](https://chatwise.app) أو نفّذ على macOS الأمر `brew install --cask chatwise`.",
          "افتح Settings ثم Providers واضغط علامة الزائد واختر إعدادًا جاهزًا أو مزوّدًا مخصّصًا ([الدليل](https://docs.chatwise.app/custom-provider)).",
          "أدخل مفتاح API وعنوان الواجهة، ثم اجلب قائمة النماذج أو أضفها يدويًا.",
          "للنموذج المحلي ثبّت Ollama ونفّذ `ollama pull deepseek-r1` أو نموذجًا آخر ثم استخدم [مزوّد Ollama](https://docs.chatwise.app/ollama).",
          "لإيقاف إحصاءات الاستخدام افتح App Settings ثم Advanced ثم Privacy."
        ]
      },
      requirements: {
        id: "requirements",
        title: "متطلبات النظام",
        content: "**يعمل ChatWise على macOS وWindows وLinux، ولا يذكر المطوّر حدًا أدنى للعتاد.**",
        items: [
          "**macOS:** يشترط cask في Homebrew نظام macOS Monterey (12) أو أحدث.",
          "**Windows:** تتضمن قناة الإصدارات مثبّتًا (setup.exe).",
          "**Linux:** تتضمن القناة ملفات AppImage وdeb وrpm.",
          "**الحساب:** الانتقال من خط v0 القديم يتطلب تسجيل الدخول من جديد ([صفحة الانتقال](https://docs.chatwise.app/migrate-to-v26)).",
          "**النماذج المحلية:** تعتمد الذاكرة وبطاقة الرسوميات المطلوبة على النموذج المحمّل في Ollama أو LM Studio."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**هناك طريقتان موثّقتان تستخدمان حاسوبك: مزوّد Ollama ومزوّد مخصّص بإعداد LM Studio.**",
        items: [
          "**Ollama:** ثبّته ونزّل نموذجًا ثم اختر المزوّد في ChatWise.",
          "**LM Studio:** اختر الإعداد المدمج وشغّل خادم LM Studio.",
          "**خوادم أخرى:** يمكن إضافة أي واجهة متوافقة مع OpenAI أو Anthropic؛ وأُضيف دعم Responses API للمزوّدين المخصّصين في 26.5.2.",
          "**الأدوات:** تقول [صفحة MCP](https://docs.chatwise.app/tools) إن استخدام الأدوات لم يُحسَّن بعد لـ Ollama."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**تلخيص ملف PDF:** اسحبه إلى الدردشة؛ وللنماذج التي لا تقرأ PDF مباشرةً [يستخرج ChatWise النص](https://docs.chatwise.app/documents) ويرسله.",
          "**مقارنة المزوّدين:** بدّل في قائمة النماذج بين مفتاح سحابي وCopilot ونموذج محلي.",
          "**البحث في الويب:** فعّل البحث عبر Tavily أو متصفح محلي.",
          "**ربط الأدوات:** أضف [خوادم MCP](https://docs.chatwise.app/tools) للمتصفحات وقواعد البيانات أو Notion.",
          "**العمل على مجلد:** حدّد مجلد عمل في [وضع الوكيل](https://docs.chatwise.app/agent) وأشر إلى الملفات بعلامة @."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**الدخول باشتراك Claude Pro أو Max:** يعرض ChatWise ذلك، لكن [Anthropic تقول](https://code.claude.com/docs/en/legal-and-compliance) إنه لا يجوز للمطوّرين الخارجيين تمرير الطلبات عبر هذه الاشتراكات. استخدم مفتاح API مع Claude.",
          "**توقّع وجود نموذج مدمج:** ثبّت Ollama أو LM Studio ونزّل نموذجًا أولًا.",
          "**أمر MCP غير موجود:** أدخل المسار الكامل للأمر ([مشكلات معروفة](https://docs.chatwise.app/tools)).",
          "**تشغيل وضع الوكيل على مجلد مهم:** يمكنه تنفيذ الأوامر وتعديل الملفات، فاعمل على نسخة أولًا.",
          "**نسخ app.db وحده احتياطيًا:** انسخ app.db وapp.db-shm وapp.db-wal ومجلد files ([وثائق النسخ](https://docs.chatwise.app/backup-and-export))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "أين تذهب بياناتك",
        content: [
          "**بحسب المطوّر تبقى بياناتك على جهازك، باستثناء طلبات الدردشة إلى مزوّد النموذج.**"
        ],
        items: [
          "تُحفظ مفاتيح API في قاعدة SQLite محلية؛ وتقول [سياسة الخصوصية](https://chatwise.app/privacy) إنها مُجزّأة (hash) لكن غير مشفّرة، ولا تُرسل إلا إلى مزوّد الذكاء الاصطناعي.",
          "تُرسل إحصاءات مجهولة مثل اسم النموذج وحجم الشاشة ولغة الجهاز ما لم توقفها ([السياسة](https://chatwise.app/privacy)).",
          "بحسب [DPA](https://chatwise.app/legal/dpa) تُعالَج بيانات الحساب والدفع والترخيص على خوادم المطوّر، والمشغّل هو Umida Inc. في ديلاوير.",
          "عنوان تمرير اختياري ai-proxy.chatwise.app يحيل الطلبات إلى بعض المزوّدين، وتقول [صفحة الوكيل](https://docs.chatwise.app/proxy) إنه لا يجمع بيانات."
        ],
        callouts: [
          {
            type: "note",
            text: "مسؤوليتك: قد تحتوي المحادثات والملفات على بيانات شخصية لآخرين، ويعالج المزوّد السحابي ما ترسله وفق شروطه. هذا ليس استشارة قانونية."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "الخطط والأسعار",
        content: [
          "**أعادت [صفحة أسعار](https://chatwise.app/pricing) المطوّر خطأ في الخادم في 1 يناير 2027، لذا لا تذكر المراجعة سعرًا.**"
        ],
        items: [
          "تذكر [DPA](https://chatwise.app/legal/dpa) مفاتيح الترخيص وحالة الاشتراك وبيانات الدفع عبر Stripe، ما يشير إلى ترخيص أو اشتراك مدفوع.",
          "استخدام النموذج بمفتاح API الخاص بك يحاسبك عليه مزوّده لا ChatWise.",
          "تحقّق من الخطط والتجربة والاسترداد في صفحة الأسعار قبل الشراء."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**من يستخدمون عدة مزوّدين للذكاء الاصطناعي** ويريدون تطبيقًا واحدًا لسطح المكتب لهم، بمفاتيح API الخاصة بهم أو اشتراكاتهم الحالية، بحسب الشركة.",
          "**من يشغّلون Ollama أو LM Studio بالفعل** ويريدون تجربة تطبيق دردشة فوقهما عبر المزوّدين الموثّقين.",
          "**من يهتمون بمكان تخزين دردشاتهم** ويقبلون قول الشركة إن بيانات الدردشة تبقى على الجهاز، مع التحفظات المذكورة أعلاه."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "ChatWise مقابل البدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "ChatWise",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "السعر غير مقروء / مغلق المصدر",
            "الفرق الرئيسي": "مفاتيحك وCopilot وOllama ومزوّدون مخصّصون"
          },
          {
            "التطبيق": "[Witsy](/ar/power-local-llm/witsy-review)",
            "المنصات": "Mac، Windows، Linux",
            "السعر / الترخيص": "مدرج كمجاني / AGPL 3.0",
            "الفرق الرئيسي": "عميل مفتوح المصدر لـ Ollama وLM Studio والسحابة"
          },
          {
            "التطبيق": "[Msty](/ar/power-local-llm/msty-review)",
            "المنصات": "Mac، Windows، Linux",
            "السعر / الترخيص": "مدرج كمجاني جزئيًا / مغلق",
            "الفرق الرئيسي": "دردشة سطح مكتب بمحرك خاص ومزوّدين خارجيين"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "Mac، Windows، Linux",
            "السعر / الترخيص": "مدرج كمجاني / Apache 2.0 (نسخة معدّلة)",
            "الفرق الرئيسي": "تطبيق دردشة مفتوح المصدر بمحرك مدمج"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "Mac، Windows، Linux",
            "السعر / الترخيص": "مدرج كمجاني / ملكي",
            "الفرق الرئيسي": "متصفح نماذج ودردشة وخادم محلي في تطبيق واحد"
          }
        ],
        note: "تتداخل هذه التطبيقات لكنها تختلف في المحرك والترخيص والمنصات، فهي بدائل مجاورة لا بدائل مباشرة. تحقق من السعر والترخيص والمنصات الحالية لكل منها في صفحته."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يشغّل ChatWise النماذج بنفسه؟",
            a: "لا، هو عميل دردشة. يعمل النموذج في Ollama أو LM Studio أو لدى المزوّد السحابي الذي تربطه."
          },
          {
            q: "كيف أستخدم Ollama مع ChatWise؟",
            a: "ثبّت Ollama ونزّل نموذجًا مثل deepseek-r1 ثم اختر مزوّد Ollama في ChatWise."
          },
          {
            q: "أين يُحفظ سجل المحادثات؟",
            a: "بحسب وثائق النسخ الاحتياطي: على Mac في Library/Application Support/app.chatwise وعلى Windows في %APPDATA%\\app.chatwise."
          },
          {
            q: "هل يرسل ChatWise بيانات إلى المطوّر؟",
            a: "إحصاءات مجهولة ما لم توقفها، وتُعالَج بيانات الحساب والترخيص على خوادمه. أما طلبات الدردشة فتذهب إلى المزوّد الذي تختاره."
          },
          {
            q: "كم يكلّف ChatWise؟",
            a: "أعادت صفحة الأسعار خطأ في 1 يناير 2027، فراجعها قبل الشراء. النماذج السحابية يحاسبك عليها مزوّدها."
          },
          {
            q: "هل ChatWise مفتوح المصدر؟",
            a: "لا. يضم مستودع GitHub الإصدارات وملف README دون الشيفرة المصدرية."
          },
          {
            q: "هل ما زال ChatWise يُحدَّث؟",
            a: "أحدث إصدار في القناة هو 26.9.1 بتاريخ 23 سبتمبر 2026، أي قبل أكثر من ثلاثة أشهر. راجع القناة بحثًا عن نسخة أحدث."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب ChatWise من يريد تطبيقًا واحدًا لعدة مزوّدين مع نموذج محلي إلى جانبهم. وقوّته في تعدد طرق الاتصال: مفاتيحك وGitHub Copilot وOllama وLM Studio والخوادم المتوافقة.",
          "مما يجب وزنه: لا يتضمن نموذجًا، وهو مغلق المصدر، ولم تتسنَّ قراءة السعر، والمفاتيح المحفوظة غير مشفّرة بحسب سياسة الخصوصية، وأحدث إصدار بتاريخ 23 سبتمبر 2026."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الصفحة الرئيسية لـ ChatWise](https://chatwise.app) — الميزات والتخزين.",
          "[قناة الإصدارات](https://releases.chatwise.app/releases) — النسخة 26.9.1 والتواريخ والتغييرات والملفات.",
          "وثائق [Ollama](https://docs.chatwise.app/ollama) و[Custom Provider](https://docs.chatwise.app/custom-provider) — الاتصال المحلي.",
          "وثائق [MCP](https://docs.chatwise.app/tools) و[Agent](https://docs.chatwise.app/agent) و[المستندات](https://docs.chatwise.app/documents) — الميزات والقيود.",
          "وثائق [النسخ](https://docs.chatwise.app/backup-and-export) و[الوكيل](https://docs.chatwise.app/proxy) و[v26](https://docs.chatwise.app/migrate-to-v26) — المجلدات والإصدارات.",
          "[سياسة الخصوصية](https://chatwise.app/privacy) و[DPA](https://chatwise.app/legal/dpa) — المفاتيح والإحصاءات والمشغّل.",
          "[Homebrew cask](https://formulae.brew.sh/cask/chatwise) — متطلب macOS.",
          "[Anthropic: Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) — اشتراكات Claude في تطبيقات الغير.",
          "[صفحة الأسعار](https://chatwise.app/pricing) — خطأ في الخادم في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة التشغيل التي تتصل بها وثائق الشركة.",
          "[مراجعة Witsy](/ar/power-local-llm/witsy-review) — عميل مفتوح المصدر لسطح المكتب لـ Ollama والمزوّدين السحابيين.",
          "[مراجعة Msty](/ar/power-local-llm/msty-review) — تطبيق دردشة لسطح المكتب بمحرك خاص.",
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — التطبيق الذي يقف وراء الإعداد الجاهز في صفحة Custom Provider.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    theme: "Easiest Desktop Apps",
    heroImage: "/images/chatwise-review-hero-ko.webp",
    title: "ChatWise 리뷰: API 키·Copilot·Ollama",
    seoTitle: "ChatWise 리뷰: API 키·Copilot·Ollama",
    intro: "ChatWise는 내 API 키, 기존 구독, 로컬 모델 서버를 한 창에 모으는 데스크톱 채팅 앱입니다. 이 리뷰는 개발자의 웹사이트, 문서, 릴리스 피드를 바탕으로 설치, 로컬 모델, 사용법, 흔한 실수, 개인정보, 가격, 대안을 다룹니다.",
    metaDescription: "ChatWise 리뷰: 내 API 키, GitHub Copilot, Ollama, LM Studio를 한 곳에 모은 데스크톱 채팅 앱입니다. 개발자에 따르면 대화는 내 컴퓨터에 저장됩니다.",
    twitterDescription: "ChatWise 리뷰: 내 API 키, GitHub Copilot, Ollama, LM Studio를 한 곳에 모은 데스크톱 채팅 앱입니다. 개발자에 따르면 대화는 내 컴퓨터에 저장됩니다.",
    audience: "여러 AI 제공자를 쓰는 데스크톱 채팅 앱을 찾으면서, 설치 전에 개발사 설명 기준으로 ChatWise의 어떤 부분이 기기에 남고 어떤 부분이 제공자로 요청을 보내는지, 내 컴퓨터의 모델을 어떻게 연결할 수 있는지 알고 싶은 분.",
    readTime: "9분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "ChatWise 리뷰",
    targetKeywords: [
      "chatwise 리뷰",
      "chatwise ollama",
      "chatwise lm studio",
      "chatwise 개인정보",
      "chatwise 로컬 모델",
      "chatwise 맞춤 제공자"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ChatWise는 Mac, Windows, Linux용 데스크톱 채팅 앱으로, 내 API 키와 GitHub Copilot, Ollama, LM Studio를 한 창에서 씁니다.** 개발자에 따르면 대화는 내 컴퓨터에 저장되고 선택한 제공업체에는 채팅 요청만 전송됩니다. 최신 버전은 2026년 9월 23일의 26.9.1입니다.",
    quickAnswerTop: {
      ko: {
        question: "ChatWise로 내 컴퓨터에서 실행되는 모델과 대화할 수 있나요?",
        answer: "네. 개발자 문서에 따르면 Ollama 제공자나 LM Studio 프리셋이 있는 맞춤 제공자를 사용합니다.",
        bullets: [
          "모델은 ChatWise가 아니라 Ollama나 LM Studio에서 실행되므로 먼저 하나를 설치하십시오.",
          "개발자에 따르면 제공업체 요청을 제외한 데이터는 기기에 남습니다.",
          "익명 사용 통계는 설정에서 끌 때까지 전송됩니다.",
          "클라우드 모델은 보낸 내용을 받습니다. 약관을 확인하십시오. 법률 자문이 아닙니다."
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
        label: "ChatWise 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "ChatWise가 하는 일",
        anchor: "what-is-chatwise"
      },
      {
        label: "ChatWise 설치와 설정",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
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
        label: "이런 분께 적합합니다",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ChatWise는 Mac, Windows, Linux용 데스크톱 채팅 앱으로 API 키, GitHub Copilot, Ollama, LM Studio를 연결하며, 개발자에 따르면 대화는 기기에 저장됩니다."
          },
          {
            type: "plain-terms",
            text: "ChatWise에는 모델이 포함되어 있지 않습니다. 개발사에 따르면 자신의 API 키나 기존 구독을 추가하거나 Ollama·LM Studio 같은 로컬 서버를 지정해 사용하며, 채팅은 내 컴퓨터의 데이터베이스에 남습니다."
          }
        ],
        items: [
          "특징: 내 API 키, GitHub Copilot, Ollama, OpenAI·Anthropic 호환 서버를 앱 하나로 씁니다.",
          "기능: PDF·이미지·음성·텍스트 파일 대화, 웹 검색, 아티팩트, MCP 도구, 에이전트 모드.",
          "플랫폼: 개발자의 릴리스 피드에 macOS, Windows, Linux 파일이 있습니다.",
          "버전: 릴리스 피드에는 2026년 9월 23일의 26.9.1이 있고, 홈페이지 버튼은 아직 26.4.0이었습니다.",
          "라이선스: 비공개 소스이며 GitHub 저장소에는 릴리스와 README가 있습니다.",
          "가격: 가격 페이지가 서버 오류를 반환해 금액은 적지 않습니다."
        ],
        callouts: [
          {
            type: "warning",
            text: "2026년 9월 23일 이후 릴리스가 없습니다. 피드의 최신 빌드 26.9.1은 3개월 넘게 지났습니다. 의존하기 전에 더 새 버전이 있는지 확인하십시오."
          },
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. PromptQuorum은 ChatWise를 설치하거나 실행하지 않았습니다. 저장과 개인정보에 관한 설명은 개발자의 주장입니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "ChatWise 받기",
        content: [
          "**ChatWise는 macOS, Windows, Linux용 데스크톱 앱으로 내려받습니다.** 로컬 모델에는 Ollama나 LM Studio도 필요합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[chatwise.app](https://chatwise.app)"
          },
          {
            "항목": "문서",
            "링크": "[docs.chatwise.app](https://docs.chatwise.app)"
          },
          {
            "항목": "Ollama 제공자 페이지",
            "링크": "[문서](https://docs.chatwise.app/ollama)"
          },
          {
            "항목": "Custom Provider 페이지",
            "링크": "[문서](https://docs.chatwise.app/custom-provider)"
          },
          {
            "항목": "릴리스 피드",
            "링크": "[releases.chatwise.app](https://releases.chatwise.app/releases)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://chatwise.app/privacy)"
          },
          {
            "항목": "데이터 처리 계약",
            "링크": "[DPA](https://chatwise.app/legal/dpa)"
          },
          {
            "항목": "가격",
            "링크": "[chatwise.app/pricing](https://chatwise.app/pricing)"
          }
        ],
        note: "2027년 1월 1일 홈페이지 버튼은 26.4.0이었지만 [릴리스 피드](https://releases.chatwise.app/releases)에는 2026년 9월 23일의 26.9.1이 있었습니다. Homebrew의 [chatwise cask](https://formulae.brew.sh/cask/chatwise)도 같은 버전을 제공합니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "속성",
          "ChatWise"
        ],
        rows: [
          {
            "속성": "버전",
            ChatWise: "26.9.1(릴리스 피드)"
          },
          {
            "속성": "마지막 업데이트",
            ChatWise: "2026년 9월 23일"
          },
          {
            "속성": "라이선스",
            ChatWise: "비공개 소스"
          },
          {
            "속성": "플랫폼",
            ChatWise: "macOS, Windows, Linux"
          },
          {
            "속성": "처리 방식",
            ChatWise: "하이브리드: 로컬 또는 클라우드 모델"
          },
          {
            "속성": "로컬 모델",
            ChatWise: "Ollama 제공자, LM Studio 프리셋"
          },
          {
            "속성": "가격",
            ChatWise: "2027년 1월 1일 확인 불가"
          },
          {
            "속성": "개발사",
            ChatWise: "Umida Inc., 델라웨어(DPA 기준)"
          }
        ]
      },
      whatIs: {
        id: "what-is-chatwise",
        title: "ChatWise가 하는 일",
        content: [
          "**ChatWise는 채팅 클라이언트로, 모델에 연결할 뿐 모델을 포함하지 않습니다.** 홈페이지는 GPT-4, Claude, Gemini를 예로 들고 음성·PDF·이미지·텍스트 파일 대화, Tavily나 로컬 브라우저를 통한 웹 검색, 아티팩트, MCP 도구를 안내합니다.",
          "26.3.0부터 데스크톱 앱은 Electron 기반이며 버전 번호는 연.월.빌드 형식입니다([이전 안내](https://docs.chatwise.app/migrate-to-v26)). [에이전트 모드](https://docs.chatwise.app/agent)에는 파일을 읽고 쓰고 수정하며 명령을 실행하는 도구가 있습니다.",
          "이 리뷰는 채팅 기능과 내 컴퓨터의 모델로 쓸 수 있는 부분을 다룹니다. 계정과 라이선스 기능은 범위 밖입니다."
        ]
      },
      setup: {
        id: "setup",
        title: "ChatWise 설치와 설정",
        content: "**앱을 설치하고 제공자를 추가한 뒤 모델을 고릅니다.**",
        numberedItems: [
          "[chatwise.app](https://chatwise.app)에서 내려받거나 macOS에서 `brew install --cask chatwise`를 실행합니다.",
          "Settings의 Providers를 열고 + 버튼을 눌러 프리셋이나 맞춤 제공자를 선택합니다([안내](https://docs.chatwise.app/custom-provider)).",
          "API 키와 엔드포인트를 입력한 뒤 모델 목록을 가져오거나 직접 추가합니다.",
          "로컬 모델은 Ollama를 설치하고 `ollama pull deepseek-r1` 등으로 받은 뒤 [Ollama 제공자](https://docs.chatwise.app/ollama)를 사용합니다.",
          "사용 통계를 끄려면 App Settings의 Advanced, Privacy에서 거부합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "시스템 요구 사항",
        content: "**ChatWise는 macOS, Windows, Linux에서 실행되며 개발자는 최소 하드웨어를 밝히지 않았습니다.**",
        items: [
          "**macOS:** Homebrew cask는 macOS Monterey(12) 이상을 요구합니다.",
          "**Windows:** 릴리스 피드에 설치 프로그램(setup.exe)이 있습니다.",
          "**Linux:** 피드에 AppImage, deb, rpm 파일이 있습니다.",
          "**계정:** 이전 v0 버전에서 옮기면 다시 로그인해야 합니다([이전 안내](https://docs.chatwise.app/migrate-to-v26)).",
          "**로컬 모델:** 필요한 메모리와 그래픽 성능은 Ollama나 LM Studio에 올리는 모델에 따라 다릅니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**내 컴퓨터를 쓰는 문서화된 방법은 두 가지입니다. Ollama 제공자와 LM Studio 프리셋이 있는 맞춤 제공자입니다.**",
        items: [
          "**Ollama:** 설치하고 모델을 받은 뒤 ChatWise에서 제공자를 선택합니다.",
          "**LM Studio:** 내장 프리셋을 고르고 LM Studio 서버를 시작합니다.",
          "**다른 서버:** OpenAI나 Anthropic 호환 엔드포인트를 추가할 수 있으며, 맞춤 제공자의 Responses API 지원은 26.5.2에 추가됐습니다.",
          "**도구:** [MCP 문서](https://docs.chatwise.app/tools)에 따르면 도구 사용은 아직 Ollama에 최적화되어 있지 않습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**PDF 요약:** 채팅창에 끌어다 놓습니다. PDF를 직접 못 읽는 모델에는 ChatWise가 [텍스트를 추출해](https://docs.chatwise.app/documents) 보냅니다.",
          "**제공업체 비교:** 모델 선택에서 클라우드 키, Copilot, 로컬 모델을 바꿔 가며 씁니다.",
          "**웹 조사:** Tavily나 로컬 브라우저 검색을 켭니다.",
          "**도구 연결:** 브라우저, 데이터베이스, Notion용 [MCP 서버](https://docs.chatwise.app/tools)를 추가합니다.",
          "**폴더 작업:** [에이전트 모드](https://docs.chatwise.app/agent)에서 작업 폴더를 정하고 @로 파일을 지정합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Claude Pro나 Max 구독으로 로그인:** ChatWise가 지원하지만 [Anthropic은](https://code.claude.com/docs/en/legal-and-compliance) 제3자 개발자가 이 요금제로 요청을 전달할 수 없다고 밝힙니다. Claude는 API 키로 사용하십시오.",
          "**내장 모델이 있다고 기대:** 먼저 Ollama나 LM Studio를 설치하고 모델을 받으십시오.",
          "**MCP 명령을 찾을 수 없음:** 명령의 전체 경로를 입력하십시오([알려진 문제](https://docs.chatwise.app/tools)).",
          "**중요한 폴더에서 에이전트 모드 실행:** 명령 실행과 파일 수정이 가능하므로 먼저 복사본에서 작업하십시오.",
          "**app.db만 백업:** app.db, app.db-shm, app.db-wal, files 폴더를 함께 복사하십시오([백업 문서](https://docs.chatwise.app/backup-and-export))."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터가 가는 곳",
        content: [
          "**개발자에 따르면 모델 제공업체로 보내는 채팅 요청을 제외하면 데이터는 기기에 남습니다.**"
        ],
        items: [
          "API 키는 로컬 SQLite 데이터베이스에 저장됩니다. [개인정보처리방침](https://chatwise.app/privacy)은 해시 처리되지만 암호화되지는 않으며 AI 제공업체에만 전송된다고 설명합니다.",
          "모델 이름, 화면 크기, 기기 언어 같은 익명 통계는 거부하지 않으면 전송됩니다([방침](https://chatwise.app/privacy)).",
          "[DPA](https://chatwise.app/legal/dpa)에 따르면 계정·결제·라이선스 데이터는 개발자 서버에서 처리되며 운영사는 델라웨어의 Umida Inc.입니다.",
          "선택 사항인 중계 주소 ai-proxy.chatwise.app은 일부 제공업체로 요청을 전달하며, [프록시 문서](https://docs.chatwise.app/proxy)는 데이터를 수집하지 않는다고 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "사용자의 책임: 대화와 파일에는 타인의 개인정보가 담길 수 있고, 클라우드 제공업체는 자체 약관에 따라 처리합니다. 법률 자문이 아닙니다."
          }
        ]
      },
      pricing: {
        id: "pricing",
        title: "요금제와 가격",
        content: [
          "**개발자의 [가격 페이지](https://chatwise.app/pricing)가 2027년 1월 1일에 서버 오류를 반환해 가격을 적지 않습니다.**"
        ],
        items: [
          "[DPA](https://chatwise.app/legal/dpa)에는 라이선스 키, 구독 상태, Stripe 결제 데이터가 나와 있어 유료 라이선스나 구독이 있는 것으로 보입니다.",
          "내 API 키로 쓰는 모델 요금은 ChatWise가 아니라 해당 제공업체가 청구합니다.",
          "구매 전에 가격 페이지에서 요금제, 체험, 환불 조건을 확인하십시오."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**여러 AI 제공자를 쓰는 분.** 개발사 설명 기준으로 자신의 API 키나 기존 구독과 함께 하나의 데스크톱 앱으로 쓰고 싶은 경우입니다.",
          "**이미 Ollama나 LM Studio를 쓰는 분.** 문서화된 제공자를 통해 그 위에 채팅 앱을 얹어 보고 싶은 경우입니다.",
          "**채팅 저장 위치를 중요하게 보는 분.** 채팅 데이터가 기기에 남는다는 개발사 설명을 위의 단서와 함께 받아들이는 경우입니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "ChatWise와 대안 비교",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "ChatWise",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "가격 확인 불가 / 비공개 소스",
            "핵심 차이": "내 키, Copilot, Ollama, 맞춤 제공자"
          },
          {
            "앱": "[Witsy](/ko/power-local-llm/witsy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료로 표기 / AGPL 3.0",
            "핵심 차이": "Ollama, LM Studio, 클라우드용 오픈소스 클라이언트"
          },
          {
            "앱": "[Msty](/ko/power-local-llm/msty-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "프리미엄으로 표기 / 비공개",
            "핵심 차이": "자체 엔진과 외부 제공자를 쓰는 데스크톱 채팅"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료로 표기 / Apache 2.0(변형)",
            "핵심 차이": "엔진 내장 오픈소스 채팅 앱"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료로 표기 / 독점",
            "핵심 차이": "모델 탐색, 채팅, 로컬 서버를 한 앱에"
          }
        ],
        note: "이 앱들은 겹치는 부분이 있지만 엔진, 라이선스, 플랫폼이 달라 그대로 대체되는 관계가 아니라 이웃 선택지입니다. 최신 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "ChatWise가 직접 모델을 실행하나요?",
            a: "아니요, 채팅 클라이언트입니다. 모델은 Ollama, LM Studio 또는 연결한 클라우드 제공업체에서 실행됩니다."
          },
          {
            q: "ChatWise에서 Ollama를 어떻게 쓰나요?",
            a: "Ollama를 설치하고 deepseek-r1 같은 모델을 받은 뒤 ChatWise에서 Ollama 제공자를 선택합니다."
          },
          {
            q: "대화 기록은 어디에 저장되나요?",
            a: "백업 문서에 따르면 Mac은 Library/Application Support/app.chatwise, Windows는 %APPDATA%\\app.chatwise입니다."
          },
          {
            q: "개발자에게 데이터를 보내나요?",
            a: "거부하지 않으면 익명 통계를 보내며 계정과 라이선스 데이터는 개발자 서버에서 처리됩니다. 채팅 요청은 선택한 제공업체로 갑니다."
          },
          {
            q: "ChatWise는 얼마인가요?",
            a: "2027년 1월 1일에 가격 페이지가 오류였으니 구매 전에 확인하십시오. 클라우드 모델은 제공업체가 청구합니다."
          },
          {
            q: "ChatWise는 오픈소스인가요?",
            a: "아니요. GitHub 저장소에는 릴리스와 README만 있고 소스 코드는 없습니다."
          },
          {
            q: "아직 업데이트되나요?",
            a: "피드의 최신 버전은 2026년 9월 23일의 26.9.1로 3개월이 넘었습니다. 더 새 버전이 있는지 피드를 확인하십시오."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "여러 AI 제공업체와 로컬 모델을 데스크톱 앱 하나에서 쓰고 싶다면 잘 맞습니다. 내 키, GitHub Copilot, Ollama, LM Studio, 호환 서버까지 연결 방법이 다양한 것이 강점입니다.",
          "따져 볼 점은 모델이 포함되지 않고 비공개 소스이며, 가격을 확인하지 못했고, 개인정보처리방침상 저장된 키가 암호화되지 않으며, 최신 버전이 2026년 9월 23일이라는 점입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[ChatWise 홈페이지](https://chatwise.app) — 기능과 저장 설명.",
          "[릴리스 피드](https://releases.chatwise.app/releases) — 26.9.1, 날짜, 변경 사항, 파일.",
          "[Ollama](https://docs.chatwise.app/ollama)·[Custom Provider](https://docs.chatwise.app/custom-provider) 문서 — 로컬 연결.",
          "[MCP](https://docs.chatwise.app/tools)·[Agent](https://docs.chatwise.app/agent)·[Documents](https://docs.chatwise.app/documents) 문서 — 기능과 제한.",
          "[백업](https://docs.chatwise.app/backup-and-export)·[프록시](https://docs.chatwise.app/proxy)·[v26](https://docs.chatwise.app/migrate-to-v26) 문서 — 데이터 폴더와 버전.",
          "[개인정보처리방침](https://chatwise.app/privacy)과 [DPA](https://chatwise.app/legal/dpa) — 키, 통계, 운영사.",
          "[Homebrew cask](https://formulae.brew.sh/cask/chatwise) — macOS 요건.",
          "[Anthropic: Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) — 타사 앱의 Claude 요금제 사용.",
          "[가격 페이지](https://chatwise.app/pricing) — 2027년 1월 1일 서버 오류."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 개발사 문서가 연결하는 실행 환경.",
          "[Witsy 리뷰](/ko/power-local-llm/witsy-review) — Ollama와 클라우드 제공자용 오픈소스 데스크톱 클라이언트.",
          "[Msty 리뷰](/ko/power-local-llm/msty-review) — 자체 엔진을 갖춘 데스크톱 채팅 앱.",
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — Custom Provider 페이지 프리셋의 바탕이 되는 앱.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
